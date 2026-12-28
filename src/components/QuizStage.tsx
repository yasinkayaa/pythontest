import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Flag,
  RotateCcw,
  AlertCircle,
} from 'lucide-react';
import { CodeBlock } from './CodeBlock';
import type { QuizQuestion } from '../data/questions';

export interface ActiveQuizItem {
  question: QuizQuestion;
  optionOrder: number[]; // maps displayed index (0..3) -> original option index
}

interface QuizStageProps {
  items: ActiveQuizItem[];
  answers: Record<number, number>; // question.id -> selected original option index
  currentIndex: number;
  elapsedSec: number;
  studentName: string;
  onSelectAnswer: (questionId: number, originalOptionIndex: number) => void;
  onClearAnswer: (questionId: number) => void;
  onNavigate: (index: number) => void;
  onFinish: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

function formatClock(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

export function QuizStage({
  items,
  answers,
  currentIndex,
  elapsedSec,
  studentName,
  onSelectAnswer,
  onClearAnswer,
  onNavigate,
  onFinish,
}: QuizStageProps) {
  const [confirmingFinish, setConfirmingFinish] = useState(false);

  const currentItem = items[currentIndex];
  const { question, optionOrder } = currentItem;
  const selectedOriginalIdx = answers[question.id];
  const answeredCount = items.reduce(
    (acc, item) => (answers[item.question.id] !== undefined ? acc + 1 : acc),
    0
  );
  const unansweredCount = items.length - answeredCount;
  const progressPct = Math.round((answeredCount / items.length) * 100);
  const isLast = currentIndex === items.length - 1;

  // Keyboard shortcuts: 1-4 / A-D to pick option, Left/Right arrows to move
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (confirmingFinish) {
        if (e.key === 'Escape') {
          setConfirmingFinish(false);
        }
        return;
      }

      const key = e.key.toLowerCase();
      const optionKeyMap: Record<string, number> = {
        '1': 0,
        a: 0,
        '2': 1,
        b: 1,
        '3': 2,
        c: 2,
        '4': 3,
        d: 3,
      };

      if (key in optionKeyMap) {
        const displayIdx = optionKeyMap[key];
        const origIdx = optionOrder[displayIdx];
        if (origIdx !== undefined) {
          onSelectAnswer(question.id, origIdx);
        }
      } else if (e.key === 'ArrowRight' && currentIndex < items.length - 1) {
        onNavigate(currentIndex + 1);
      } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
        onNavigate(currentIndex - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    confirmingFinish,
    currentIndex,
    items.length,
    onNavigate,
    onSelectAnswer,
    optionOrder,
    question.id,
  ]);

  const handleFinishClick = () => {
    if (unansweredCount > 0) {
      setConfirmingFinish(true);
    } else {
      onFinish();
    }
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main Single-Question Stage */}
        <section className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 mb-4 pb-4 border-b border-slate-100">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono font-semibold text-slate-800 tabular-nums">
                Soru {currentIndex + 1} / {items.length}
              </span>
              <span aria-hidden="true">·</span>
              <span>{question.category}</span>
              <span aria-hidden="true">·</span>
              <span>Hazırlayan: {question.author}</span>
            </div>
            {selectedOriginalIdx !== undefined && (
              <button
                type="button"
                onClick={() => onClearAnswer(question.id)}
                className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Seçimi Temizle</span>
              </button>
            )}
          </div>

          <h2
            className="text-xl sm:text-2xl font-semibold text-slate-900 leading-snug mb-5"
            style={{ textWrap: 'balance' }}
          >
            {question.prompt}
          </h2>

          {question.code && (
            <div className="mb-6">
              <CodeBlock code={question.code} />
            </div>
          )}

          <div
            role="radiogroup"
            aria-label={`Soru ${currentIndex + 1} seçenekleri`}
            className="space-y-3"
          >
            {optionOrder.map((origIdx, displayIdx) => {
              const optionText = question.options[origIdx];
              const isSelected = selectedOriginalIdx === origIdx;
              const isMultilineCode = question.isCodeOptions && optionText.includes('\n');

              return (
                <button
                  key={origIdx}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => onSelectAnswer(question.id, origIdx)}
                  className={`w-full text-left rounded-lg border p-4 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-1 cursor-pointer flex items-start gap-3.5 ${
                    isSelected
                      ? 'border-sky-700 bg-sky-50/70 text-slate-900'
                      : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/70 text-slate-800'
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-md font-mono text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                      isSelected
                        ? 'bg-sky-700 text-white'
                        : 'bg-slate-100 text-slate-600 border border-slate-200'
                    }`}
                  >
                    {isSelected ? <Check className="w-4 h-4" /> : OPTION_LETTERS[displayIdx]}
                  </span>

                  <div className="min-w-0 flex-1">
                    {isMultilineCode ? (
                      <pre className="font-mono text-xs sm:text-[13px] leading-relaxed whitespace-pre-wrap break-words text-slate-800 m-0">
                        {optionText}
                      </pre>
                    ) : question.isCodeOptions ? (
                      <code className="font-mono text-sm text-slate-900 break-words">
                        {optionText}
                      </code>
                    ) : (
                      <span className="text-[15px] leading-relaxed block">
                        {optionText}
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-8 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onNavigate(Math.max(0, currentIndex - 1))}
              disabled={currentIndex === 0}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Önceki Soru</span>
            </button>

            <span className="hidden sm:inline text-xs text-slate-400">
              Klavye: A-D seç · ← / → gezin
            </span>

            {isLast ? (
              <button
                type="button"
                onClick={handleFinishClick}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
              >
                <Flag className="w-4 h-4" />
                <span>Testi Bitir</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onNavigate(Math.min(items.length - 1, currentIndex + 1))}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Sonraki Soru</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </section>

        {/* Right Progress & Question Map Deck */}
        <aside className="lg:col-span-4 space-y-5">
          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <div className="flex items-center justify-between text-sm mb-3">
              <span className="font-semibold text-slate-900 truncate">
                {studentName || 'Sınav Oturumu'}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-600 tabular-nums shrink-0">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                {formatClock(elapsedSec)}
              </span>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-600 mb-2 tabular-nums">
              <span>
                {answeredCount} / {items.length} cevaplandı
              </span>
              <span className="font-semibold text-slate-900">%{progressPct}</span>
            </div>
            <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden mb-5">
              <div
                className="h-full rounded-full bg-sky-700 transition-all duration-200"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-xs font-semibold text-slate-700">Soru Haritası</h3>
              <span className="text-xs text-slate-500 tabular-nums">
                {unansweredCount} boş
              </span>
            </div>

            <div className="grid grid-cols-6 sm:grid-cols-9 lg:grid-cols-6 gap-1.5 mb-5">
              {items.map((item, idx) => {
                const isCurrent = idx === currentIndex;
                const isAnswered = answers[item.question.id] !== undefined;

                let btnStyle =
                  'bg-white text-slate-600 border-slate-200 hover:border-slate-400';
                if (isCurrent) {
                  btnStyle =
                    'bg-sky-700 text-white border-sky-700 ring-2 ring-sky-200 font-semibold';
                } else if (isAnswered) {
                  btnStyle =
                    'bg-slate-900 text-white border-slate-900 hover:bg-slate-800';
                }

                return (
                  <button
                    key={item.question.id}
                    type="button"
                    onClick={() => {
                      setConfirmingFinish(false);
                      onNavigate(idx);
                    }}
                    aria-label={`Soru ${idx + 1}${isAnswered ? ' (Cevaplandı)' : ' (Boş)'}`}
                    aria-current={isCurrent ? 'step' : undefined}
                    className={`h-9 rounded-md border font-mono text-xs tabular-nums transition-colors cursor-pointer ${btnStyle}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-4 text-[11px] text-slate-500 pb-4 mb-4 border-b border-slate-100">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-sky-700 inline-block" />
                Aktif
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-slate-900 inline-block" />
                Cevaplı
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm border border-slate-300 bg-white inline-block" />
                Boş
              </span>
            </div>

            {!confirmingFinish ? (
              <button
                type="button"
                onClick={handleFinishClick}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-900 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
              >
                <Flag className="w-4 h-4 text-slate-600" />
                <span>Testi Bitir ve Sonuçları Gör</span>
              </button>
            ) : (
              <div className="rounded-lg border border-amber-300 bg-amber-50/70 p-4 space-y-3">
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                  <p className="text-xs text-slate-800 leading-relaxed">
                    Henüz cevaplanmamış{' '}
                    <strong className="tabular-nums">{unansweredCount}</strong> soru var.
                    Yine de testi bitirmek istiyor musunuz?
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onFinish}
                    className="flex-1 px-3 py-2 rounded-md bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Evet, Bitir
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmingFinish(false)}
                    className="flex-1 px-3 py-2 rounded-md border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-medium transition-colors cursor-pointer"
                  >
                    Devam Et
                  </button>
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
