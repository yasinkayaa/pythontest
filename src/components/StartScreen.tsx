import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Shuffle,
  ListOrdered,
  History,
  Trash2,
  AlertCircle,
} from 'lucide-react';
import { CATEGORIES, QUIZ_QUESTIONS, type QuestionCategory } from '../data/questions';

export interface SavedAttempt {
  id: string;
  studentName: string;
  completedAt: string;
  score: number;
  correct: number;
  wrong: number;
  blank: number;
  total: number;
  durationSec: number;
  scopeLabel: string;
  source?: 'supabase' | 'local';
}

export interface QuizConfig {
  studentName: string;
  category: QuestionCategory | 'Tümü';
  shuffleQuestions: boolean;
  shuffleOptions: boolean;
}

interface StartScreenProps {
  initialStudentName: string;
  externalNameError?: string | null;
  history: SavedAttempt[];
  isRemoteHistory: boolean;
  onStart: (config: QuizConfig) => void;
  onClearHistory: () => void;
  onOpenBank: () => void;
  onClearExternalError?: () => void;
}

function formatDuration(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m} dk ${s.toString().padStart(2, '0')} sn`;
}

export function StartScreen({
  initialStudentName,
  externalNameError,
  history,
  isRemoteHistory,
  onStart,
  onClearHistory,
  onOpenBank,
  onClearExternalError,
}: StartScreenProps) {
  const [studentName, setStudentName] = useState(initialStudentName);
  const [nameError, setNameError] = useState<string | null>(null);
  const [category, setCategory] = useState<QuestionCategory | 'Tümü'>('Tümü');
  const [shuffleQuestions, setShuffleQuestions] = useState(false);
  const [shuffleOptions, setShuffleOptions] = useState(true);
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (externalNameError) {
      setNameError(externalNameError);
      nameInputRef.current?.focus();
    }
  }, [externalNameError]);

  const selectedCount =
    category === 'Tümü'
      ? QUIZ_QUESTIONS.length
      : QUIZ_QUESTIONS.filter((q) => q.category === category).length;

  const categoryCounts = CATEGORIES.map((cat) => ({
    name: cat,
    count: QUIZ_QUESTIONS.filter((q) => q.category === cat).length,
  }));

  const uniqueAuthors = Array.from(new Set(QUIZ_QUESTIONS.map((q) => q.author))).length;

  const handleNameChange = (value: string) => {
    setStudentName(value);
    if (nameError && value.trim().length >= 2) {
      setNameError(null);
      onClearExternalError?.();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = studentName.trim();
    if (trimmed.length < 2) {
      setNameError('Teste başlamak için adınızı ve soyadınızı girmeniz zorunludur.');
      nameInputRef.current?.focus();
      return;
    }

    setNameError(null);
    onClearExternalError?.();
    onStart({
      studentName: trimmed,
      category,
      shuffleQuestions,
      shuffleOptions,
    });
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Main Configuration Column */}
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs text-slate-500 font-medium mb-3">
            <span>Python Programlama</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{QUIZ_QUESTIONS.length} Soru</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{uniqueAuthors} Öğrenci Grubu</span>
          </div>

          <h1
            className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-tight mb-3"
            style={{ textWrap: 'balance' }}
          >
            10/F Python Değerlendirme Testi
          </h1>

          <p className="text-slate-600 text-[15px] sm:text-base leading-relaxed max-w-2xl mb-8">
            Sınıf soru toplama tablosundaki soruları tek tek çözün ve her soru için{' '}
            <strong className="font-semibold text-slate-800">Kolay / Orta / Zor</strong>{' '}
            değerlendirmesi yapın. Test bitiminde cevaplarınız, puanınız ve soru
            değerlendirmeleriniz kaydedilir.
          </p>

          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            <div>
              <label
                htmlFor="student-name"
                className="block text-sm font-semibold text-slate-800 mb-2"
              >
                Ad Soyad ve Sınıf <span className="text-red-600">*</span>
              </label>
              <input
                ref={nameInputRef}
                id="student-name"
                type="text"
                required
                aria-required="true"
                aria-invalid={Boolean(nameError)}
                aria-describedby={nameError ? 'student-name-error' : 'student-name-hint'}
                value={studentName}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="Örn: Ali Yılmaz — 10/F"
                maxLength={80}
                className={`w-full rounded-lg border bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-colors ${
                  nameError
                    ? 'border-red-500 focus:ring-red-500 focus:border-red-500'
                    : 'border-slate-300 focus:ring-sky-600 focus:border-sky-600'
                }`}
              />
              {nameError ? (
                <p
                  id="student-name-error"
                  role="alert"
                  className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-red-700"
                >
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{nameError}</span>
                </p>
              ) : (
                <p id="student-name-hint" className="mt-1.5 text-xs text-slate-500">
                  Zorunlu alan — sonuçlarınız ve soru değerlendirmeleriniz bu isimle
                  kaydedilir.
                </p>
              )}
            </div>

            <div>
              <span className="block text-sm font-semibold text-slate-800 mb-2">
                Konu Kapsamı
              </span>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setCategory('Tümü')}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    category === 'Tümü'
                      ? 'bg-sky-700 text-white border-sky-700'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  Tüm Sorular ({QUIZ_QUESTIONS.length})
                </button>
                {categoryCounts.map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setCategory(item.name)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      category === item.name
                        ? 'bg-sky-700 text-white border-sky-700'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {item.name} ({item.count})
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setShuffleQuestions((prev) => !prev)}
                className={`flex items-center justify-between px-4 py-3 rounded-lg border text-left transition-colors cursor-pointer ${
                  shuffleQuestions
                    ? 'border-sky-600 bg-sky-50/60 text-slate-900'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span className="flex items-center gap-2.5 text-sm font-medium">
                  {shuffleQuestions ? (
                    <Shuffle className="w-4 h-4 text-sky-700 shrink-0" />
                  ) : (
                    <ListOrdered className="w-4 h-4 text-slate-500 shrink-0" />
                  )}
                  <span>Soru Sırası</span>
                </span>
                <span className="text-xs font-semibold text-slate-600 whitespace-nowrap">
                  {shuffleQuestions ? 'Karışık' : 'Tablo Sırası'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setShuffleOptions((prev) => !prev)}
                className={`flex items-center justify-between px-4 py-3 rounded-lg border text-left transition-colors cursor-pointer ${
                  shuffleOptions
                    ? 'border-sky-600 bg-sky-50/60 text-slate-900'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span className="flex items-center gap-2.5 text-sm font-medium">
                  <Shuffle
                    className={`w-4 h-4 shrink-0 ${
                      shuffleOptions ? 'text-sky-700' : 'text-slate-500'
                    }`}
                  />
                  <span>Şıkları Karıştır</span>
                </span>
                <span className="text-xs font-semibold text-slate-600 whitespace-nowrap">
                  {shuffleOptions ? 'Açık' : 'Kapalı'}
                </span>
              </button>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2 whitespace-nowrap cursor-pointer"
              >
                <span>Teste Başla ({selectedCount} Soru)</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onOpenBank}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-slate-500" />
                <span>Soru Havuzunu İncele</span>
              </button>
            </div>
          </form>
        </section>

        {/* Right Syllabus & Previous Results Deck */}
        <aside className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-1">
              Sınav Konu Dağılımı
            </h2>
            <p className="text-xs text-slate-500 mb-5">
              Öğrenciler tarafından gönderilen sorular 3 temel başlıkta derlenmiştir.
            </p>

            <div className="divide-y divide-slate-100">
              {categoryCounts.map((item) => {
                const pct = Math.round((item.count / QUIZ_QUESTIONS.length) * 100);
                return (
                  <div key={item.name} className="py-3.5 first:pt-0 last:pb-0">
                    <div className="flex items-center justify-between text-sm mb-1.5">
                      <span className="font-medium text-slate-800">{item.name}</span>
                      <span className="font-mono text-xs text-slate-600 tabular-nums">
                        {item.count} soru · %{pct}
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-sky-700"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 pt-4 border-t border-slate-100 text-xs text-slate-500 leading-relaxed">
              Her soruda cevabınızı seçtikten sonra sorunun zorluk derecesini (Kolay, Orta
              veya Zor) işaretlemeniz gerekir.
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <History className="w-4 h-4 text-slate-500" />
                <h2 className="text-base font-semibold text-slate-900">
                  {isRemoteHistory ? 'Son Sınav Kayıtları' : 'Son Denemeler'}
                </h2>
              </div>
              {!isRemoteHistory && history.length > 0 && (
                <button
                  type="button"
                  onClick={onClearHistory}
                  className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-red-600 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Temizle</span>
                </button>
              )}
            </div>

            {history.length === 0 ? (
              <p className="text-sm text-slate-500 leading-relaxed">
                Henüz tamamlanmış bir sınav kaydı bulunmuyor. Testi bitirdiğinizde
                puanınız, cevaplarınız ve soru zorluk değerlendirmeleriniz kaydedilir.
              </p>
            ) : (
              <div className="divide-y divide-slate-100">
                {history.slice(0, 6).map((attempt) => (
                  <div
                    key={attempt.id}
                    className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-slate-800 truncate">
                        {attempt.studentName}
                      </p>
                      <p className="text-xs text-slate-500 tabular-nums">
                        {attempt.scopeLabel} · {formatDuration(attempt.durationSec)} ·{' '}
                        {attempt.completedAt}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                        {attempt.score} / 100
                      </p>
                      <p className="text-xs text-slate-500 tabular-nums">
                        <span className="text-emerald-700 font-medium">
                          {attempt.correct}D
                        </span>{' '}
                        ·{' '}
                        <span className="text-red-600 font-medium">{attempt.wrong}Y</span>
                        {attempt.blank > 0 && (
                          <>
                            {' '}
                            · <span>{attempt.blank}B</span>
                          </>
                        )}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
