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

const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim();
const supabaseAnonKey = (
  import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined
)?.trim();

const hasValidConfig =
  Boolean(supabaseUrl) &&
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

export async function saveQuizSubmission(
  payload: QuizSubmissionPayload
): Promise<{ ok: true; attemptId: string } | { ok: false; reason: 'not_configured' | 'error'; message: string }> {
  if (!supabaseClient) {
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
    const { data: attemptData, error: attemptError } = await supabaseClient
      .from('quiz_attempts')
      .insert({
        student_name: trimmedName,
        scope_label: payload.scopeLabel,
        score: payload.score,
        correct_count: payload.correctCount,
        wrong_count: payload.wrongCount,
        blank_count: payload.blankCount,
        total_questions: payload.totalQuestions,
        duration_sec: payload.durationSec,
      })
      .select('id')
      .single();

    if (attemptError || !attemptData?.id) {
      throw attemptError ?? new Error('Sınav kaydı oluşturulamadı.');
    }

    const attemptId: string = attemptData.id;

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
      message:
        'Sonuçlar Supabase veritabanına kaydedilirken bir hata oluştu. Bağlantıyı ve tablo izinlerini kontrol edip tekrar deneyebilirsiniz.',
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
