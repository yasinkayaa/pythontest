import { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  MinusCircle,
  RotateCcw,
  Printer,
  RefreshCw,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { CodeBlock } from './CodeBlock';
import { type QuizQuestion } from '../data/questions';
import { DIFFICULTY_LABELS, type DifficultyRating } from '../lib/supabase';
import type { ActiveQuizItem } from './QuizStage';

type ReviewFilter = 'all' | 'wrong' | 'correct' | 'blank';

export type SaveStatus =
  | { state: 'idle' }
  | { state: 'saving' }
  | { state: 'saved' }
  | { state: 'not_configured'; message: string }
  | { state: 'error'; message: string };

interface ResultsReportProps {
  items: ActiveQuizItem[];
  answers: Record<number, number>;
  ratings: Record<number, DifficultyRating>;
  studentName: string;
  durationSec: number;
  saveStatus: SaveStatus;
  onRetrySave: () => void;
  onRestartAll: () => void;
  onRetryMissed: (missedQuestions: QuizQuestion[]) => void;
}

function formatDuration(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m} dk ${s.toString().padStart(2, '0')} sn`;
}

export function ResultsReport({
  items,
  answers,
  ratings,
  studentName,
  durationSec,
  saveStatus,
  onRetrySave,
  onRestartAll,
  onRetryMissed,
}: ResultsReportProps) {
  const [filter, setFilter] = useState<ReviewFilter>('all');

  const evaluated = items.map((item, idx) => {
    const selectedIdx = answers[item.question.id];
    const isBlank = selectedIdx === undefined;
    const isCorrect = !isBlank && selectedIdx === item.question.correctIndex;
    const status: 'correct' | 'wrong' | 'blank' = isBlank
      ? 'blank'
      : isCorrect
        ? 'correct'
        : 'wrong';
    const rating: DifficultyRating = ratings[item.question.id] ?? 'orta';

    return {
      orderNumber: idx + 1,
      question: item.question,
      selectedIdx,
      status,
      rating,
    };
  });

  const total = evaluated.length;
  const correctCount = evaluated.filter((e) => e.status === 'correct').length;
  const wrongCount = evaluated.filter((e) => e.status === 'wrong').length;
  const blankCount = evaluated.filter((e) => e.status === 'blank').length;
  const score = total > 0 ? Math.round((correctCount / total) * 100) : 0;

  const kolayCount = evaluated.filter((e) => e.rating === 'kolay').length;
  const ortaCount = evaluated.filter((e) => e.rating === 'orta').length;
  const zorCount = evaluated.filter((e) => e.rating === 'zor').length;

  const missedQuestions = evaluated
    .filter((e) => e.status !== 'correct')
    .map((e) => e.question);

  const filteredItems = evaluated.filter((item) => {
    if (filter === 'all') return true;
    return item.status === filter;
  });

  const activeCategories = Array.from(
    new Set(evaluated.map((e) => e.question.category))
  );

  const categoryStats = activeCategories.map((cat) => {
    const catItems = evaluated.filter((e) => e.question.category === cat);
    const catCorrect = catItems.filter((e) => e.status === 'correct').length;
    return {
      category: cat,
      total: catItems.length,
      correct: catCorrect,
      pct: catItems.length > 0 ? Math.round((catCorrect / catItems.length) * 100) : 0,
    };
  });

  let evaluationSummary = 'Konu tekrarı yaparak yanlış sorulara göz atmanız faydalı olur.';
  if (score >= 85) {
    evaluationSummary =
      'Tebrikler! Python temel konularında çok güçlü bir performans gösterdiniz.';
  } else if (score >= 65) {
    evaluationSummary =
      'İyi bir sonuç! Eksik kaldığınız birkaç soruyu inceleyerek pekiştirebilirsiniz.';
  }

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10 space-y-8">
      {/* Top Score & Summary Card */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 pb-6 border-b border-slate-100">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span>Test Sonucu</span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-slate-700">{studentName}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">Süre: {formatDuration(durationSec)}</span>
            </div>
            <h1
              className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
              style={{ textWrap: 'balance' }}
            >
              Sınav Tamamlandı
            </h1>
            <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
              {evaluationSummary}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 no-print shrink-0">
            {missedQuestions.length > 0 && (
              <button
                type="button"
                onClick={() => onRetryMissed(missedQuestions)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Yanlış ve Boşları Tekrar Çöz ({missedQuestions.length})</span>
              </button>
            )}
            <button
              type="button"
              onClick={onRestartAll}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 text-slate-500" />
              <span>Yeni Test</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
            >
              <Printer className="w-4 h-4 text-slate-500" />
              <span>Yazdır</span>
            </button>
          </div>
        </div>

        {/* Submission Persistence Feedback Banner */}
        {saveStatus.state !== 'idle' && (
          <div className="mt-5 no-print">
            {saveStatus.state === 'saving' && (
              <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 flex items-center gap-2.5 text-xs sm:text-sm text-slate-700">
                <Loader2 className="w-4 h-4 animate-spin text-sky-700 shrink-0" />
                <span>
                  Cevaplarınız, puanınız ve zorluk değerlendirmeleriniz veritabanına
                  kaydediliyor...
                </span>
              </div>
            )}
            {saveStatus.state === 'saved' && (
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 px-4 py-3 flex items-center gap-2.5 text-xs sm:text-sm text-emerald-900">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>
                  Sonuçlarınız, tüm cevaplarınız ve soru zorluk değerlendirmeleriniz
                  veritabanına başarıyla kaydedildi.
                </span>
              </div>
            )}
            {saveStatus.state === 'not_configured' && (
              <div className="rounded-lg border border-amber-200 bg-amber-50/70 px-4 py-3 flex items-start gap-2.5 text-xs sm:text-sm text-amber-900">
                <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <span>{saveStatus.message}</span>
              </div>
            )}
            {saveStatus.state === 'error' && (
              <div className="rounded-lg border border-red-200 bg-red-50/70 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-red-900">
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
                  <span>{saveStatus.message}</span>
                </div>
                <button
                  type="button"
                  onClick={onRetrySave}
                  className="px-3 py-1.5 rounded-md bg-red-700 hover:bg-red-800 text-white text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors"
                >
                  Tekrar Kaydet
                </button>
              </div>
            )}
          </div>
        )}

        {/* 4-Column KPI Summary Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 py-6 border-b border-slate-100">
          <div className="p-4 rounded-lg bg-slate-50 border border-slate-100">
            <span className="text-xs font-medium text-slate-500 block mb-1">
              Başarı Puanı
            </span>
            <span className="font-mono text-3xl font-bold text-slate-900 tabular-nums">
              {score}
              <span className="text-base font-normal text-slate-400"> / 100</span>
            </span>
          </div>

          <div className="p-4 rounded-lg bg-emerald-50/60 border border-emerald-200/70">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 mb-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              Doğru Sayısı
            </span>
            <span className="block font-mono text-3xl font-bold text-emerald-800 tabular-nums">
              {correctCount}
              <span className="text-base font-normal text-emerald-700/70">
                {' '}
                / {total}
              </span>
            </span>
          </div>

          <div className="p-4 rounded-lg bg-red-50/60 border border-red-200/70">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-800 mb-1">
              <XCircle className="w-3.5 h-3.5 text-red-600" />
              Yanlış Sayısı
            </span>
            <span className="block font-mono text-3xl font-bold text-red-800 tabular-nums">
              {wrongCount}
              <span className="text-base font-normal text-red-700/70"> / {total}</span>
            </span>
          </div>

          <div className="p-4 rounded-lg bg-slate-50 border border-slate-200/70">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 mb-1">
              <MinusCircle className="w-3.5 h-3.5 text-slate-500" />
              Boş Bırakılan
            </span>
            <span className="block font-mono text-3xl font-bold text-slate-800 tabular-nums">
              {blankCount}
              <span className="text-base font-normal text-slate-400"> / {total}</span>
            </span>
          </div>
        </div>

        {/* Category Performance & Difficulty Ratings Summary */}
        <div className="pt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8">
            <h2 className="text-sm font-semibold text-slate-900 mb-4">
              Konu Bazlı Başarı Dağılımı
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {categoryStats.map((stat) => (
                <div key={stat.category} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-800 truncate pr-2">
                      {stat.category}
                    </span>
                    <span className="font-mono text-slate-600 tabular-nums shrink-0">
                      {stat.correct}/{stat.total} (%{stat.pct})
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        stat.pct >= 70
                          ? 'bg-emerald-600'
                          : stat.pct >= 45
                            ? 'bg-amber-500'
                            : 'bg-red-600'
                      }`}
                      style={{ width: `${stat.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 lg:border-l lg:border-slate-100 lg:pl-6">
            <h2 className="text-sm font-semibold text-slate-900 mb-3">
              Zorluk Değerlendirmelerin
            </h2>
            <div className="flex items-center gap-4 text-sm tabular-nums">
              <div>
                <span className="block text-xs text-slate-500">Kolay</span>
                <span className="font-mono font-semibold text-emerald-700">
                  {kolayCount} soru
                </span>
              </div>
              <span aria-hidden="true" className="text-slate-300">
                /
              </span>
              <div>
                <span className="block text-xs text-slate-500">Orta</span>
                <span className="font-mono font-semibold text-amber-700">
                  {ortaCount} soru
                </span>
              </div>
              <span aria-hidden="true" className="text-slate-300">
                /
              </span>
              <div>
                <span className="block text-xs text-slate-500">Zor</span>
                <span className="font-mono font-semibold text-red-700">
                  {zorCount} soru
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Question-by-Question Review List */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Doğru ve Yanlış Cevap Analizi
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Her soru için verdiğiniz cevap, doğru cevap, zorluk değerlendirmeniz ve kısa
              çözüm notu aşağıda yer alır.
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start no-print">
            {(
              [
                { id: 'all', label: `Tümü (${total})` },
                { id: 'wrong', label: `Yanlışlar (${wrongCount})` },
                { id: 'correct', label: `Doğrular (${correctCount})` },
                { id: 'blank', label: `Boşlar (${blankCount})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === tab.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {filteredItems.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-8 text-center text-sm text-slate-500">
            Bu filtrede gösterilecek soru bulunmuyor.
          </div>
        ) : (
          <div className="space-y-4">
            {filteredItems.map(({ orderNumber, question, selectedIdx, status, rating }) => {
              const userOptionText =
                selectedIdx !== undefined ? question.options[selectedIdx] : null;
              const correctOptionText = question.options[question.correctIndex];

              return (
                <article
                  key={question.id}
                  className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 break-inside-avoid"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-slate-100">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono font-semibold text-slate-800 tabular-nums">
                        Soru {orderNumber}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{question.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        Değerlendirmen:{' '}
                        <strong className="text-slate-800 font-semibold">
                          {DIFFICULTY_LABELS[rating]}
                        </strong>
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>Hazırlayan: {question.author}</span>
                    </div>

                    {status === 'correct' && (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                        <CheckCircle2 className="w-4 h-4" />
                        Doğru
                      </span>
                    )}
                    {status === 'wrong' && (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-700">
                        <XCircle className="w-4 h-4" />
                        Yanlış
                      </span>
                    )}
                    {status === 'blank' && (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                        <MinusCircle className="w-4 h-4" />
                        Boş Bırakıldı
                      </span>
                    )}
                  </div>

                  <h3 className="text-base sm:text-lg font-semibold text-slate-900 mb-3 leading-snug">
                    {question.prompt}
                  </h3>

                  {question.code && (
                    <div className="mb-4">
                      <CodeBlock code={question.code} compact />
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                    <div
                      className={`rounded-lg border p-3.5 ${
                        status === 'correct'
                          ? 'border-emerald-200 bg-emerald-50/50'
                          : status === 'wrong'
                            ? 'border-red-200 bg-red-50/50'
                            : 'border-slate-200 bg-slate-50'
                      }`}
                    >
                      <span className="block text-xs font-semibold text-slate-600 mb-1.5">
                        Senin Cevabın
                      </span>
                      {userOptionText === null ? (
                        <span className="text-sm text-slate-500 italic">
                          Cevap verilmedi
                        </span>
                      ) : question.isCodeOptions ? (
                        <pre className="font-mono text-xs sm:text-[13px] text-slate-900 whitespace-pre-wrap break-words m-0">
                          {userOptionText}
                        </pre>
                      ) : (
                        <span className="text-sm text-slate-900">{userOptionText}</span>
                      )}
                    </div>

                    <div className="rounded-lg border border-emerald-200 bg-emerald-50/50 p-3.5">
                      <span className="block text-xs font-semibold text-emerald-800 mb-1.5">
                        Doğru Cevap
                      </span>
                      {question.isCodeOptions ? (
                        <pre className="font-mono text-xs sm:text-[13px] text-slate-900 whitespace-pre-wrap break-words m-0">
                          {correctOptionText}
                        </pre>
                      ) : (
                        <span className="text-sm font-medium text-slate-900">
                          {correctOptionText}
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-2 border-t border-slate-100">
                    <strong className="text-slate-800 font-semibold">Açıklama: </strong>
                    {question.explanation}
                  </p>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
