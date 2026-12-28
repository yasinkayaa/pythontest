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

const supabaseClient: SupabaseClient | null = hasValidConfig
  ? createClient(supabaseUrl!, supabaseAnonKey!, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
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
    details?: string;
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
    return 'Supabase tablo yazma izni (RLS politikası) eksik. supabase/schema.sql dosyasındaki policy ve grant komutlarını SQL Editor’de çalıştırın.';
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
  return `Sonuçlar Supabase veritabanına kaydedilirken bir hata oluştu${detailCode}. Supabase SQL şemasını ve ortam değişkenlerini kontrol edip tekrar deneyin.`;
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
        'Supabase ortam değişkenleri (VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY) tanımlanmadığı için kayıt yalnızca bu tarayıcıda tutuldu.',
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

export async function fetchRecentAttempts(limit = 8): Promise<StoredAttemptRow[] | null> {
  if (!supabaseClient) return null;

  try {
    const { data, error } = await supabaseClient
      .from('quiz_attempts')
      .select(
        'id, student_name, scope_label, score, correct_count, wrong_count, blank_count, total_questions, duration_sec, created_at'
      )
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error || !data) {
      return null;
    }

    return data as StoredAttemptRow[];
  } catch {
    return null;
  }
}
