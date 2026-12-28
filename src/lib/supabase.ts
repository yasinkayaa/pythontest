import { createClient, type SupabaseClient } from '@supabase/supabase-js';

export type DifficultyRating = 'kolay' | 'orta' | 'zor';

export const DIFFICULTY_LABELS: Record<DifficultyRating, string> = {
  kolay: 'Kolay',
  orta: 'Orta',
  zor: 'Zor',
};

export interface QuestionResponseInput {
  questionId: number;
  questionCategory: string;
  selectedOptionIndex: number | null;
  selectedAnswerText: string | null;
  correctOptionIndex: number;
  correctAnswerText: string;
  isCorrect: boolean;
  difficultyRating: DifficultyRating;
}

export interface QuizSubmissionPayload {
  studentName: string;
  scopeLabel: string;
  score: number;
  correctCount: number;
  wrongCount: number;
  blankCount: number;
  totalQuestions: number;
  durationSec: number;
  responses: QuestionResponseInput[];
}

export interface StoredAttemptRow {
  id: string;
  student_name: string;
  scope_label: string;
  score: number;
  correct_count: number;
  wrong_count: number;
  blank_count: number;
  total_questions: number;
  duration_sec: number;
  created_at: string;
}

export interface StoredResponseRow {
  id: string;
  attempt_id: string;
  question_id: number;
  question_category: string;
  selected_option_index: number | null;
  selected_answer_text: string | null;
  correct_option_index: number;
  correct_answer_text: string;
  is_correct: boolean;
  difficulty_rating: DifficultyRating;
  created_at: string;
}

export type AdminAnalyticsResult =
  | {
      ok: true;
      attempts: StoredAttemptRow[];
      responses: StoredResponseRow[];
    }
  | {
      ok: false;
      reason: 'not_configured' | 'unauthenticated' | 'error';
      message: string;
    };

function cleanEnvValue(raw: string | undefined): string | undefined {
  if (!raw) return undefined;
  return raw.trim().replace(/^["']+|["']+$/g, '').trim();
}

function generateUuidV4(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  const bytes = new Uint8Array(16);
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < 16; i++) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

const rawSupabaseUrl = cleanEnvValue(import.meta.env.VITE_SUPABASE_URL as string | undefined);
const supabaseUrl = rawSupabaseUrl?.replace(/\/+$/, '');
const supabaseAnonKey = cleanEnvValue(
  import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined
);

const isValidHttpUrl = Boolean(
  supabaseUrl && /^https?:\/\/[^\s/$.?#].[^\s]*$/i.test(supabaseUrl)
);

const hasValidConfig =
  isValidHttpUrl &&
  Boolean(supabaseAnonKey) &&
  !supabaseUrl?.includes('YOUR_PROJECT_REF') &&
  !supabaseAnonKey?.includes('YOUR_SUPABASE_ANON_PUBLIC_KEY');

// Keep admin session strictly in memory so shared classroom browsers never persist admin tokens
const supabaseClient: SupabaseClient | null = hasValidConfig
  ? createClient(supabaseUrl!, supabaseAnonKey!, {
      auth: {
        persistSession: false,
        autoRefreshToken: true,
        detectSessionInUrl: false,
      },
    })
  : null;

export function isSupabaseConfigured(): boolean {
  return supabaseClient !== null;
}

function formatSupabaseErrorMessage(err: unknown): string {
  const errorObj = err as {
    code?: string;
    message?: string;
    status?: number;
  } | null;

  const code = errorObj?.code ?? '';
  const msg = (errorObj?.message ?? '').toLowerCase();

  if (supabaseUrl?.includes('supabase.com/dashboard')) {
    return 'VITE_SUPABASE_URL değeri panel (dashboard) adresi olarak girilmiş. Supabase Settings → API bölümündeki "Project URL" (https://xxxx.supabase.co) adresini kullanın.';
  }

  if (
    code === '42P01' ||
    code === 'PGRST205' ||
    msg.includes('does not exist') ||
    msg.includes('could not find the table')
  ) {
    return 'Veritabanı tabloları henüz oluşturulmamış. Supabase SQL Editor ekranında supabase/schema.sql dosyasını çalıştırıp tekrar deneyin.';
  }

  if (
    code === '42501' ||
    msg.includes('row-level security') ||
    msg.includes('permission denied')
  ) {
    return 'Supabase tablo yazma veya okuma izni (RLS politikası) eksik. supabase/schema.sql dosyasındaki policy ve grant komutlarını SQL Editor’de çalıştırın.';
  }

  if (
    errorObj?.status === 401 ||
    msg.includes('invalid api key') ||
    msg.includes('jwt')
  ) {
    return 'Supabase API anahtarı geçersiz görünüyor. Vercel Environment Variables içindeki VITE_SUPABASE_ANON_KEY değerini kontrol edip yeniden yayınlayın.';
  }

  if (msg.includes('failed to fetch') || msg.includes('networkerror')) {
    return 'Supabase sunucusuna ulaşılamadı. VITE_SUPABASE_URL adresinin (https://xxxx.supabase.co) doğru olduğundan ve projenin aktif olduğundan emin olun.';
  }

  if (code === '23514' || msg.includes('check constraint')) {
    return 'Gönderilen veriler tablo kısıtlamalarıyla uyuşmadı. Lütfen ad-soyad ve soru değerlendirmelerini kontrol edip tekrar deneyin.';
  }

  const detailCode = code ? ` (Kod: ${code})` : '';
  return `Supabase veritabanı işlemi sırasında bir hata oluştu${detailCode}. Bağlantıyı ve izinleri kontrol edip tekrar deneyin.`;
}

export async function getCurrentAdminEmail(): Promise<string | null> {
  if (!supabaseClient) return null;
  try {
    const { data } = await supabaseClient.auth.getSession();
    return data.session?.user?.email ?? null;
  } catch {
    return null;
  }
}

export async function signInAdmin(
  email: string,
  password: string
): Promise<{ ok: true; email: string } | { ok: false; message: string }> {
  if (!supabaseClient) {
    return {
      ok: false,
      message:
        'Supabase ortam değişkenleri (VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY) yapılandırılmamış.',
    };
  }

  const cleanEmail = email.trim();
  if (!cleanEmail || !password) {
    return { ok: false, message: 'Lütfen e-posta ve şifre bilgilerinizi girin.' };
  }

  try {
    const { data, error } = await supabaseClient.auth.signInWithPassword({
      email: cleanEmail,
      password,
    });

    if (error || !data.session?.user?.email) {
      const errMsg = (error?.message ?? '').toLowerCase();
      if (errMsg.includes('invalid login credentials')) {
        return { ok: false, message: 'E-posta veya şifre hatalı.' };
      }
      if (errMsg.includes('email not confirmed')) {
        return {
          ok: false,
          message:
            'Hesap e-postası henüz onaylanmamış. Supabase Authentication → Users bölümünden kullanıcıyı onaylayın.',
        };
      }
      return {
        ok: false,
        message: 'Giriş yapılamadı. E-posta ve şifrenizi kontrol edip tekrar deneyin.',
      };
    }

    return { ok: true, email: data.session.user.email };
  } catch {
    return {
      ok: false,
      message: 'Supabase kimlik doğrulama sunucusuna bağlanılamadı.',
    };
  }
}

export async function signOutAdmin(): Promise<void> {
  if (!supabaseClient) return;
  try {
    await supabaseClient.auth.signOut();
  } catch {
    // Ignore sign-out errors
  }
}

export async function saveQuizSubmission(
  payload: QuizSubmissionPayload
): Promise<
  | { ok: true; attemptId: string }
  | { ok: false; reason: 'not_configured' | 'error'; message: string }
> {
  if (!supabaseClient) {
    if (rawSupabaseUrl && !isValidHttpUrl) {
      return {
        ok: false,
        reason: 'error',
        message:
          'VITE_SUPABASE_URL geçerli bir adres değil. Örnek format: https://proje-id.supabase.co',
      };
    }

    return {
      ok: false,
      reason: 'not_configured',
      message:
        'Supabase ortam değişkenleri (VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY) tanımlanmadığı için sonuç veritabanına gönderilemedi.',
    };
  }

  const trimmedName = payload.studentName.trim();
  if (trimmedName.length < 2 || trimmedName.length > 80) {
    return {
      ok: false,
      reason: 'error',
      message: 'Geçerli bir öğrenci adı girilmelidir (2–80 karakter).',
    };
  }

  try {
    const attemptId = generateUuidV4();

    const { error: attemptError } = await supabaseClient.from('quiz_attempts').insert({
      id: attemptId,
      student_name: trimmedName,
      scope_label: payload.scopeLabel,
      score: payload.score,
      correct_count: payload.correctCount,
      wrong_count: payload.wrongCount,
      blank_count: payload.blankCount,
      total_questions: payload.totalQuestions,
      duration_sec: payload.durationSec,
    });

    if (attemptError) {
      throw attemptError;
    }

    const responseRows = payload.responses.map((item) => ({
      attempt_id: attemptId,
      question_id: item.questionId,
      question_category: item.questionCategory,
      selected_option_index: item.selectedOptionIndex,
      selected_answer_text: item.selectedAnswerText,
      correct_option_index: item.correctOptionIndex,
      correct_answer_text: item.correctAnswerText,
      is_correct: item.isCorrect,
      difficulty_rating: item.difficultyRating,
    }));

    const { error: responsesError } = await supabaseClient
      .from('question_responses')
      .insert(responseRows);

    if (responsesError) {
      throw responsesError;
    }

    return { ok: true, attemptId };
  } catch (err) {
    console.error('Supabase kayıt hatası:', err);
    return {
      ok: false,
      reason: 'error',
      message: formatSupabaseErrorMessage(err),
    };
  }
}

export async function fetchAdminAnalytics(): Promise<AdminAnalyticsResult> {
  if (!supabaseClient) {
    return {
      ok: false,
      reason: 'not_configured',
      message:
        'Supabase ortam değişkenleri (VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY) tanımlanmadığı için veritabanı verileri çekilemiyor.',
    };
  }

  const { data: sessionData } = await supabaseClient.auth.getSession();
  if (!sessionData.session) {
    return {
      ok: false,
      reason: 'unauthenticated',
      message: 'Bu verilere erişmek için yönetici girişi yapmanız gerekir.',
    };
  }

  try {
    const { data: attemptsData, error: attemptsError } = await supabaseClient
      .from('quiz_attempts')
      .select(
        'id, student_name, scope_label, score, correct_count, wrong_count, blank_count, total_questions, duration_sec, created_at'
      )
      .order('created_at', { ascending: false })
      .limit(1000);

    if (attemptsError) {
      throw attemptsError;
    }

    const allResponses: StoredResponseRow[] = [];
    const pageSize = 1000;
    const maxPages = 10;

    for (let page = 0; page < maxPages; page++) {
      const from = page * pageSize;
      const to = from + pageSize - 1;
      const { data: pageData, error: pageError } = await supabaseClient
        .from('question_responses')
        .select(
          'id, attempt_id, question_id, question_category, selected_option_index, selected_answer_text, correct_option_index, correct_answer_text, is_correct, difficulty_rating, created_at'
        )
        .order('created_at', { ascending: false })
        .range(from, to);

      if (pageError) {
        throw pageError;
      }

      const batch = (pageData ?? []) as StoredResponseRow[];
      allResponses.push(...batch);
      if (batch.length < pageSize) {
        break;
      }
    }

    return {
      ok: true,
      attempts: (attemptsData ?? []) as StoredAttemptRow[],
      responses: allResponses,
    };
  } catch (err) {
    console.error('Supabase yönetici analizi hatası:', err);
    return {
      ok: false,
      reason: 'error',
      message: formatSupabaseErrorMessage(err),
    };
  }
}
