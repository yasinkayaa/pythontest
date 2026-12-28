import { useCallback, useEffect, useState } from 'react';
import {
  QUIZ_QUESTIONS,
  type QuestionCategory,
  type QuizQuestion,
} from './data/questions';
import {
  StartScreen,
  type QuizConfig,
  type SavedAttempt,
} from './components/StartScreen';
import { QuizStage, type ActiveQuizItem } from './components/QuizStage';
import { ResultsReport, type SaveStatus } from './components/ResultsReport';
import { QuestionBankView } from './components/QuestionBankView';
import {
  fetchRecentAttempts,
  isSupabaseConfigured,
  saveQuizSubmission,
  type DifficultyRating,
  type QuizSubmissionPayload,
} from './lib/supabase';

type AppView = 'start' | 'quiz' | 'results' | 'bank';

const STORAGE_KEY_HISTORY = 'python_10f_quiz_history_v1';
const STORAGE_KEY_STUDENT = 'python_10f_student_name_v1';

function shuffleArray<T>(list: T[]): T[] {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildActiveItems(
  questions: QuizQuestion[],
  shuffleQuestions: boolean,
  shuffleOptions: boolean
): ActiveQuizItem[] {
  const orderedQuestions = shuffleQuestions ? shuffleArray(questions) : [...questions];
  return orderedQuestions.map((question) => {
    const indices = question.options.map((_, i) => i);
    return {
      question,
      optionOrder: shuffleOptions ? shuffleArray(indices) : indices,
    };
  });
}

function formatDateTime(dateInput: Date | string): string {
  const d = typeof dateInput === 'string' ? new Date(dateInput) : dateInput;
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('tr-TR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function loadHistory(): SavedAttempt[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_HISTORY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadStudentName(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY_STUDENT) || '';
  } catch {
    return '';
  }
}

export default function App() {
  const [view, setView] = useState<AppView>('start');
  const [studentName, setStudentName] = useState<string>(() => loadStudentName());
  const [externalNameError, setExternalNameError] = useState<string | null>(null);

  const [localHistory, setLocalHistory] = useState<SavedAttempt[]>(() => loadHistory());
  const [remoteHistory, setRemoteHistory] = useState<SavedAttempt[] | null>(null);

  const [activeItems, setActiveItems] = useState<ActiveQuizItem[]>([]);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [ratings, setRatings] = useState<Record<number, DifficultyRating>>({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [scopeLabel, setScopeLabel] = useState('Tüm Sorular');
  const [hasCompletedSession, setHasCompletedSession] = useState(false);

  const [saveStatus, setSaveStatus] = useState<SaveStatus>({ state: 'idle' });
  const [lastPayload, setLastPayload] = useState<QuizSubmissionPayload | null>(null);

  const refreshRemoteHistory = useCallback(async () => {
    if (!isSupabaseConfigured()) return;
    const rows = await fetchRecentAttempts(8);
    if (rows) {
      setRemoteHistory(
        rows.map((row) => ({
          id: row.id,
          studentName: row.student_name,
          completedAt: formatDateTime(row.created_at),
          score: row.score,
          correct: row.correct_count,
          wrong: row.wrong_count,
          blank: row.blank_count,
          total: row.total_questions,
          durationSec: row.duration_sec,
          scopeLabel: row.scope_label,
          source: 'supabase',
        }))
      );
    }
  }, []);

  useEffect(() => {
    void refreshRemoteHistory();
  }, [refreshRemoteHistory]);

  // Live timer while quiz is active
  useEffect(() => {
    if (view !== 'quiz') return;
    const timer = window.setInterval(() => {
      setElapsedSec((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [view]);

  const startQuizSession = (
    questions: QuizQuestion[],
    options: {
      name: string;
      shuffleQuestions: boolean;
      shuffleOptions: boolean;
      label: string;
    }
  ) => {
    const cleanName = options.name.trim();
    if (cleanName.length < 2) {
      setExternalNameError(
        'Teste başlamak için adınızı ve soyadınızı girmeniz zorunludur.'
      );
      setView('start');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setExternalNameError(null);
    setStudentName(cleanName);
    try {
      window.localStorage.setItem(STORAGE_KEY_STUDENT, cleanName);
    } catch {
      // Ignore storage quota errors
    }

    const built = buildActiveItems(
      questions,
      options.shuffleQuestions,
      options.shuffleOptions
    );
    setActiveItems(built);
    setAnswers({});
    setRatings({});
    setCurrentIndex(0);
    setElapsedSec(0);
    setScopeLabel(options.label);
    setHasCompletedSession(false);
    setSaveStatus({ state: 'idle' });
    setLastPayload(null);
    setView('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartFromConfig = (config: QuizConfig) => {
    const filtered =
      config.category === 'Tümü'
        ? QUIZ_QUESTIONS
        : QUIZ_QUESTIONS.filter((q) => q.category === config.category);

    startQuizSession(filtered, {
      name: config.studentName,
      shuffleQuestions: config.shuffleQuestions,
      shuffleOptions: config.shuffleOptions,
      label: config.category === 'Tümü' ? 'Tüm Sorular' : config.category,
    });
  };

  const handleStartFromCategory = (category: QuestionCategory | 'Tümü') => {
    const filtered =
      category === 'Tümü'
        ? QUIZ_QUESTIONS
        : QUIZ_QUESTIONS.filter((q) => q.category === category);

    startQuizSession(filtered, {
      name: studentName,
      shuffleQuestions: false,
      shuffleOptions: true,
      label: category === 'Tümü' ? 'Tüm Sorular' : category,
    });
  };

  const handleSelectAnswer = (questionId: number, originalOptionIndex: number) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: originalOptionIndex,
    }));
  };

  const handleSelectRating = (questionId: number, rating: DifficultyRating) => {
    setRatings((prev) => ({
      ...prev,
      [questionId]: rating,
    }));
  };

  const handleClearAnswer = (questionId: number) => {
    setAnswers((prev) => {
      const next = { ...prev };
      delete next[questionId];
      return next;
    });
  };

  const persistSubmission = useCallback(
    async (payload: QuizSubmissionPayload) => {
      setSaveStatus({ state: 'saving' });
      const result = await saveQuizSubmission(payload);
      if (result.ok) {
        setSaveStatus({ state: 'saved' });
        void refreshRemoteHistory();
      } else if (result.reason === 'not_configured') {
        setSaveStatus({ state: 'not_configured', message: result.message });
      } else {
        setSaveStatus({ state: 'error', message: result.message });
      }
    },
    [refreshRemoteHistory]
  );

  const handleFinishQuiz = () => {
    const total = activeItems.length;
    let correct = 0;
    let wrong = 0;
    let blank = 0;

    const responses = activeItems.map((item) => {
      const q = item.question;
      const selected = answers[q.id];
      const isBlank = selected === undefined;
      const isCorrect = !isBlank && selected === q.correctIndex;

      if (isBlank) {
        blank += 1;
      } else if (isCorrect) {
        correct += 1;
      } else {
        wrong += 1;
      }

      return {
        questionId: q.id,
        questionCategory: q.category,
        selectedOptionIndex: isBlank ? null : selected,
        selectedAnswerText: isBlank ? null : q.options[selected],
        correctOptionIndex: q.correctIndex,
        correctAnswerText: q.options[q.correctIndex],
        isCorrect,
        difficultyRating: ratings[q.id] ?? 'orta',
      };
    });

    const score = total > 0 ? Math.round((correct / total) * 100) : 0;

    const newLocalAttempt: SavedAttempt = {
      id: `${Date.now()}`,
      studentName,
      completedAt: formatDateTime(new Date()),
      score,
      correct,
      wrong,
      blank,
      total,
      durationSec: elapsedSec,
      scopeLabel,
      source: 'local',
    };

    const updatedLocal = [newLocalAttempt, ...localHistory].slice(0, 20);
    setLocalHistory(updatedLocal);
    try {
      window.localStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify(updatedLocal));
    } catch {
      // Ignore storage quota errors
    }

    const submissionPayload: QuizSubmissionPayload = {
      studentName,
      scopeLabel,
      score,
      correctCount: correct,
      wrongCount: wrong,
      blankCount: blank,
      totalQuestions: total,
      durationSec: elapsedSec,
      responses,
    };

    setLastPayload(submissionPayload);
    setHasCompletedSession(true);
    setView('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    void persistSubmission(submissionPayload);
  };

  const handleRetrySave = () => {
    if (lastPayload) {
      void persistSubmission(lastPayload);
    }
  };

  const handleClearHistory = () => {
    setLocalHistory([]);
    try {
      window.localStorage.removeItem(STORAGE_KEY_HISTORY);
    } catch {
      // Ignore storage errors
    }
  };

  const handleRetryMissed = (missedQuestions: QuizQuestion[]) => {
    startQuizSession(missedQuestions, {
      name: studentName,
      shuffleQuestions: false,
      shuffleOptions: true,
      label: `Tekrar (${missedQuestions.length} Soru)`,
    });
  };

  const handlePrimaryHeaderAction = () => {
    if (view === 'quiz') {
      setView('start');
    } else {
      handleStartFromCategory('Tümü');
    }
  };

  const displayedHistory = remoteHistory !== null ? remoteHistory : localHistory;
  const isRemoteHistory = remoteHistory !== null;

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
      {/* 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-xs border-b border-slate-200 no-print">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => setView('start')}
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer hover:text-sky-800 transition-colors"
          >
            Python 10/B Sınavı
          </button>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav
            aria-label="Ana gezinme"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <button
              type="button"
              onClick={() => setView('start')}
              className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer py-1 ${
                view === 'start'
                  ? 'text-slate-900 underline underline-offset-8 decoration-2 decoration-sky-700'
                  : 'hover:text-slate-900'
              }`}
            >
              Sınav Girişi
            </button>
            <button
              type="button"
              onClick={() => setView('bank')}
              className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer py-1 ${
                view === 'bank'
                  ? 'text-slate-900 underline underline-offset-8 decoration-2 decoration-sky-700'
                  : 'hover:text-slate-900'
              }`}
            >
              Soru Havuzu
            </button>
            {activeItems.length > 0 && (
              <button
                type="button"
                onClick={() => setView(hasCompletedSession ? 'results' : 'quiz')}
                className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer py-1 ${
                  view === 'quiz' || view === 'results'
                    ? 'text-slate-900 underline underline-offset-8 decoration-2 decoration-sky-700'
                    : 'hover:text-slate-900'
                }`}
              >
                {hasCompletedSession ? 'Sonuç Raporu' : 'Aktif Sınav'}
              </button>
            )}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={handlePrimaryHeaderAction}
              className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {view === 'quiz' ? 'Sınavdan Çık' : 'Hızlı Başla'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1">
        {view === 'start' && (
          <StartScreen
            initialStudentName={studentName}
            externalNameError={externalNameError}
            history={displayedHistory}
            isRemoteHistory={isRemoteHistory}
            onStart={handleStartFromConfig}
            onClearHistory={handleClearHistory}
            onOpenBank={() => setView('bank')}
            onClearExternalError={() => setExternalNameError(null)}
          />
        )}

        {view === 'quiz' && activeItems.length > 0 && (
          <QuizStage
            items={activeItems}
            answers={answers}
            ratings={ratings}
            currentIndex={currentIndex}
            elapsedSec={elapsedSec}
            studentName={studentName}
            onSelectAnswer={handleSelectAnswer}
            onSelectRating={handleSelectRating}
            onClearAnswer={handleClearAnswer}
            onNavigate={(idx) => {
              setCurrentIndex(idx);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onFinish={handleFinishQuiz}
          />
        )}

        {view === 'results' && activeItems.length > 0 && (
          <ResultsReport
            items={activeItems}
            answers={answers}
            ratings={ratings}
            studentName={studentName}
            durationSec={elapsedSec}
            saveStatus={saveStatus}
            onRetrySave={handleRetrySave}
            onRestartAll={() => setView('start')}
            onRetryMissed={handleRetryMissed}
          />
        )}

        {view === 'bank' && (
          <QuestionBankView onStartWithCategory={handleStartFromCategory} />
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-white mt-12 no-print">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>Python 10/B Öğrenci Soru Toplama Formu Değerlendirme Testi</span>
          <span className="tabular-nums">33 Soru · Koşullar, Döngüler ve Temel Bilişim</span>
        </div>
      </footer>
    </div>
  );
}
