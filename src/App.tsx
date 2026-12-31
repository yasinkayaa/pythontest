import { useCallback, useEffect, useState } from 'react';
import {
  CLASS_LIST,
  getQuestionsForClass,
  type ClassId,
  type QuestionCategory,
  type QuizQuestion,
} from './data/questions';
import { StartScreen, type QuizConfig } from './components/StartScreen';
import { QuizStage, type ActiveQuizItem } from './components/QuizStage';
import { ResultsReport, type SaveStatus } from './components/ResultsReport';
import { QuestionBankView } from './components/QuestionBankView';
import { StudyGuideView } from './components/StudyGuideView';
import { AdminDashboard } from './components/AdminDashboard';
import {
  saveQuizSubmission,
  type DifficultyRating,
  type QuizSubmissionPayload,
} from './lib/supabase';

type AppView = 'start' | 'quiz' | 'results' | 'bank' | 'guide' | 'admin';

const STORAGE_KEY_STUDENT = 'python_10f_student_name_v1';
const STORAGE_KEY_CLASS = 'python_selected_class_v1';

function randomIndex(maxExclusive: number): number {
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    const arr = new Uint32Array(1);
    crypto.getRandomValues(arr);
    return arr[0] % maxExclusive;
  }
  return Math.floor(Math.random() * maxExclusive);
}

function shuffleArray<T>(list: T[]): T[] {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = randomIndex(i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildActiveItems(questions: QuizQuestion[]): ActiveQuizItem[] {
  const orderedQuestions = shuffleArray(questions);
  return orderedQuestions.map((question) => {
    const indices = question.options.map((_, i) => i);
    return {
      question,
      optionOrder: shuffleArray(indices),
    };
  });
}

function loadStudentName(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY_STUDENT) || '';
  } catch {
    return '';
  }
}

function loadSelectedClass(): ClassId {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY_CLASS);
    if (
      saved === '10/C' ||
      saved === '10/A' ||
      saved === '10/D' ||
      saved === '10/G' ||
      saved === '10/F' ||
      saved === '10/B'
    ) {
      return saved;
    }
  } catch {
    // Ignore storage errors
  }
  return '10/C';
}

function isAdminPath(): boolean {
  const path = window.location.pathname.replace(/\/+$/, '').toLowerCase();
  return path === '/yonetici' || path === '/admin';
}

function isGuidePath(): boolean {
  const path = window.location.pathname.replace(/\/+$/, '').toLowerCase();
  return path === '/konu-ozeti' || path === '/ozet';
}

export default function App() {
  const [view, setView] = useState<AppView>(() => {
    if (isAdminPath()) return 'admin';
    if (isGuidePath()) return 'guide';
    return 'start';
  });
  const [selectedClass, setSelectedClass] = useState<ClassId>(() => loadSelectedClass());
  const [studentName, setStudentName] = useState<string>(() => loadStudentName());
  const [externalNameError, setExternalNameError] = useState<string | null>(null);

  const [activeClass, setActiveClass] = useState<ClassId>(selectedClass);
  const [activeItems, setActiveItems] = useState<ActiveQuizItem[]>([]);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [ratings, setRatings] = useState<Record<number, DifficultyRating>>({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [scopeLabel, setScopeLabel] = useState('10/C · Tüm Sorular');
  const [hasCompletedSession, setHasCompletedSession] = useState(false);

  const [saveStatus, setSaveStatus] = useState<SaveStatus>({ state: 'idle' });
  const [lastPayload, setLastPayload] = useState<QuizSubmissionPayload | null>(null);

  const navigateView = useCallback((nextView: AppView) => {
    setView(nextView);
    const targetPath =
      nextView === 'admin'
        ? '/yonetici'
        : nextView === 'guide'
          ? '/konu-ozeti'
          : '/';
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      if (isAdminPath()) {
        setView('admin');
      } else if (isGuidePath()) {
        setView('guide');
      } else {
        setView((prev) => (prev === 'admin' || prev === 'guide' ? 'start' : prev));
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleSelectClass = (cls: ClassId) => {
    setSelectedClass(cls);
    try {
      window.localStorage.setItem(STORAGE_KEY_CLASS, cls);
    } catch {
      // Ignore storage errors
    }
  };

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
      classId: ClassId;
      name: string;
      label: string;
    }
  ) => {
    const cleanName = options.name.trim();
    if (cleanName.length < 2) {
      setExternalNameError(
        'Teste başlamak için adınızı ve soyadınızı girmeniz zorunludur.'
      );
      navigateView('start');
      return;
    }

    setExternalNameError(null);
    setStudentName(cleanName);
    setActiveClass(options.classId);
    try {
      window.localStorage.setItem(STORAGE_KEY_STUDENT, cleanName);
    } catch {
      // Ignore storage quota errors
    }

    const built = buildActiveItems(questions);
    setActiveItems(built);
    setAnswers({});
    setRatings({});
    setCurrentIndex(0);
    setElapsedSec(0);
    setScopeLabel(`${options.classId} · ${options.label}`);
    setHasCompletedSession(false);
    setSaveStatus({ state: 'idle' });
    setLastPayload(null);
    navigateView('quiz');
  };

  const handleStartFromConfig = (config: QuizConfig) => {
    const classBank = getQuestionsForClass(config.classId);
    const filtered =
      config.category === 'Tümü'
        ? classBank
        : classBank.filter((q) => q.category === config.category);

    startQuizSession(filtered, {
      classId: config.classId,
      name: config.studentName,
      label: config.category === 'Tümü' ? 'Tüm Sorular' : config.category,
    });
  };

  const handleStartFromCategory = (
    classId: ClassId,
    category: QuestionCategory | 'Tümü'
  ) => {
    const classBank = getQuestionsForClass(classId);
    const filtered =
      category === 'Tümü'
        ? classBank
        : classBank.filter((q) => q.category === category);

    startQuizSession(filtered, {
      classId,
      name: studentName,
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

  const persistSubmission = useCallback(async (payload: QuizSubmissionPayload) => {
    setSaveStatus({ state: 'saving' });
    const result = await saveQuizSubmission(payload);
    if (result.ok) {
      setSaveStatus({ state: 'saved' });
    } else if (result.reason === 'not_configured') {
      setSaveStatus({ state: 'not_configured', message: result.message });
    } else {
      setSaveStatus({ state: 'error', message: result.message });
    }
  }, []);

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
    navigateView('results');

    void persistSubmission(submissionPayload);
  };

  const handleRetrySave = () => {
    if (lastPayload) {
      void persistSubmission(lastPayload);
    }
  };

  const handleRetryMissed = (missedQuestions: QuizQuestion[]) => {
    startQuizSession(missedQuestions, {
      classId: activeClass,
      name: studentName,
      label: `Tekrar (${missedQuestions.length} Soru)`,
    });
  };

  const handlePrimaryHeaderAction = () => {
    if (view === 'quiz' || view === 'admin') {
      navigateView('start');
    } else {
      handleStartFromCategory(selectedClass, 'Tümü');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
      {/* 3-Zone Top Navigation Bar (Student-facing) */}
      <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-xs border-b border-slate-200 no-print">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => navigateView('start')}
            className="font-display text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer hover:text-sky-800 transition-colors"
          >
            Python Sınavı Çalışma Platformu
          </button>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav
            aria-label="Ana gezinme"
            className="flex items-center gap-5 sm:gap-6 text-xs sm:text-sm font-medium text-slate-600"
          >
            <button
              type="button"
              onClick={() => navigateView('start')}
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
              onClick={() => navigateView('guide')}
              className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer py-1 ${
                view === 'guide'
                  ? 'text-slate-900 underline underline-offset-8 decoration-2 decoration-sky-700'
                  : 'hover:text-slate-900'
              }`}
            >
              Konu Özeti
            </button>
            <button
              type="button"
              onClick={() => navigateView('bank')}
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
                onClick={() => navigateView(hasCompletedSession ? 'results' : 'quiz')}
                className={`hidden md:inline-block whitespace-nowrap shrink-0 transition-colors cursor-pointer py-1 ${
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
              className="px-3.5 sm:px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {view === 'quiz'
                ? 'Sınavdan Çık'
                : view === 'admin'
                  ? 'Öğrenci Ekranı'
                  : 'Hızlı Başla'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1">
        {view === 'start' && (
          <StartScreen
            selectedClass={selectedClass}
            onSelectClass={handleSelectClass}
            initialStudentName={studentName}
            externalNameError={externalNameError}
            onStart={handleStartFromConfig}
            onOpenBank={() => navigateView('bank')}
            onOpenGuide={() => navigateView('guide')}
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
            studentName={`${studentName} (${activeClass})`}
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
            studentName={`${studentName} (${activeClass})`}
            durationSec={elapsedSec}
            saveStatus={saveStatus}
            onRetrySave={handleRetrySave}
            onRestartAll={() => navigateView('start')}
            onRetryMissed={handleRetryMissed}
          />
        )}

        {view === 'bank' && (
          <QuestionBankView
            selectedClass={selectedClass}
            onSelectClass={handleSelectClass}
            onStartWithCategory={handleStartFromCategory}
          />
        )}

        {view === 'guide' && (
          <StudyGuideView onStartQuiz={() => navigateView('start')} />
        )}

        {view === 'admin' && <AdminDashboard />}
      </main>

      {/* Quiet Footer with Discreet Teacher Access */}
      <footer className="border-t border-slate-200 bg-white mt-12 no-print">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>Python Sınavı Çalışma Platformu</span>
          <div className="flex items-center gap-3">
            <span className="tabular-nums">
              {CLASS_LIST.length} Sınıf ·{' '}
              {CLASS_LIST.reduce(
                (sum, cls) => sum + getQuestionsForClass(cls.id).length,
                0
              )}{' '}
              Soru
            </span>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => navigateView('admin')}
              className="text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
            >
              Yönetici
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
