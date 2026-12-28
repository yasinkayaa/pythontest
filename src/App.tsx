import { useEffect, useState } from 'react';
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
import { ResultsReport } from './components/ResultsReport';
import { QuestionBankView } from './components/QuestionBankView';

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
  const [history, setHistory] = useState<SavedAttempt[]>(() => loadHistory());

  const [activeItems, setActiveItems] = useState<ActiveQuizItem[]>([]);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [scopeLabel, setScopeLabel] = useState('Tüm Sorular');
  const [hasCompletedSession, setHasCompletedSession] = useState(false);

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
    setCurrentIndex(0);
    setElapsedSec(0);
    setScopeLabel(options.label);
    setHasCompletedSession(false);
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

  const handleClearAnswer = (questionId: number) => {
    setAnswers((prev) => {
      const next = { ...prev };
      delete next[questionId];
      return next;
    });
  };

  const handleFinishQuiz = () => {
    const total = activeItems.length;
    let correct = 0;
    let wrong = 0;
    let blank = 0;

    for (const item of activeItems) {
      const selected = answers[item.question.id];
      if (selected === undefined) {
        blank += 1;
      } else if (selected === item.question.correctIndex) {
        correct += 1;
      } else {
        wrong += 1;
      }
    }

    const score = total > 0 ? Math.round((correct / total) * 100) : 0;
    const now = new Date();
    const formattedDate = now.toLocaleDateString('tr-TR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    const newAttempt: SavedAttempt = {
      id: `${Date.now()}`,
      studentName,
      completedAt: formattedDate,
      score,
      correct,
      wrong,
      blank,
      total,
      durationSec: elapsedSec,
      scopeLabel,
    };

    const updatedHistory = [newAttempt, ...history].slice(0, 20);
    setHistory(updatedHistory);
    try {
      window.localStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify(updatedHistory));
    } catch {
      // Ignore storage quota errors
    }

    setHasCompletedSession(true);
    setView('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleClearHistory = () => {
    setHistory([]);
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
            Python 10/F Sınavı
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
            history={history}
            onStart={handleStartFromConfig}
            onClearHistory={handleClearHistory}
            onOpenBank={() => setView('bank')}
          />
        )}

        {view === 'quiz' && activeItems.length > 0 && (
          <QuizStage
            items={activeItems}
            answers={answers}
            currentIndex={currentIndex}
            elapsedSec={elapsedSec}
            studentName={studentName}
            onSelectAnswer={handleSelectAnswer}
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
            studentName={studentName}
            durationSec={elapsedSec}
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
          <span>Python 10/F Öğrenci Soru Toplama Formu Değerlendirme Testi</span>
          <span className="tabular-nums">33 Soru · Döngüler, Koşullar ve Temel Python</span>
        </div>
      </footer>
    </div>
  );
}
