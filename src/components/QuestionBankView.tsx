import { useEffect, useState } from 'react';
import { Eye, EyeOff, ArrowRight } from 'lucide-react';
import {
  CLASS_LIST,
  getCategoriesForClass,
  getQuestionsForClass,
  type ClassId,
  type QuestionCategory,
} from '../data/questions';
import { CodeBlock } from './CodeBlock';

interface QuestionBankViewProps {
  selectedClass: ClassId;
  onSelectClass: (classId: ClassId) => void;
  onStartWithCategory: (classId: ClassId, category: QuestionCategory | 'Tümü') => void;
}

export function QuestionBankView({
  selectedClass,
  onSelectClass,
  onStartWithCategory,
}: QuestionBankViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<QuestionCategory | 'Tümü'>(
    'Tümü'
  );
  const [showAnswers, setShowAnswers] = useState(false);

  const classQuestions = getQuestionsForClass(selectedClass);
  const classCategories = getCategoriesForClass(selectedClass);

  useEffect(() => {
    setSelectedCategory('Tümü');
  }, [selectedClass]);

  const visibleQuestions =
    selectedCategory === 'Tümü'
      ? classQuestions
      : classQuestions.filter((q) => q.category === selectedCategory);

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10 space-y-6">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <div className="text-xs text-slate-500 font-medium mb-1.5">
            Soru Havuzu · {selectedClass} · Toplam {classQuestions.length} Soru
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            {selectedClass} Tablosundaki Sorular
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Tüm sınıfların gönderdiği soruları sınıf ve konu bazlı inceleyebilirsiniz.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setShowAnswers((prev) => !prev)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
          >
            {showAnswers ? (
              <>
                <EyeOff className="w-4 h-4 text-slate-500" />
                <span>Cevapları Gizle</span>
              </>
            ) : (
              <>
                <Eye className="w-4 h-4 text-slate-500" />
                <span>Cevapları Göster</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onStartWithCategory(selectedClass, selectedCategory)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
          >
            <span>Bu Sorularla Teste Başla</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Class + Category Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start">
          {CLASS_LIST.map((cls) => (
            <button
              key={cls.id}
              type="button"
              onClick={() => onSelectClass(cls.id)}
              className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedClass === cls.id
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {cls.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory('Tümü')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedCategory === 'Tümü'
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            Tümü ({classQuestions.length})
          </button>
          {classCategories.map((cat) => {
            const count = classQuestions.filter((q) => q.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-4">
        {visibleQuestions.map((question) => (
          <article
            key={`${selectedClass}-${question.id}`}
            className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6"
          >
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-2.5">
              <span className="font-mono font-semibold text-slate-800 tabular-nums">
                {selectedClass} · #{question.id}
              </span>
              <span aria-hidden="true">·</span>
              <span>{question.category}</span>
              <span aria-hidden="true">·</span>
              <span>Hazırlayan: {question.author}</span>
            </div>

            <h2 className="text-base sm:text-lg font-semibold text-slate-900 mb-3 leading-snug">
              {question.prompt}
            </h2>

            {question.code && (
              <div className="mb-4">
                <CodeBlock code={question.code} compact />
              </div>
            )}

            {showAnswers && (
              <div className="mt-4 pt-4 border-t border-slate-100 space-y-2">
                <div className="text-xs font-semibold text-emerald-800">Doğru Cevap</div>
                {question.isCodeOptions ? (
                  <pre className="font-mono text-xs sm:text-[13px] bg-emerald-50 border border-emerald-200 rounded-lg p-3 text-slate-900 whitespace-pre-wrap break-words m-0">
                    {question.options[question.correctIndex]}
                  </pre>
                ) : (
                  <p className="text-sm font-medium text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-lg px-3.5 py-2.5">
                    {question.options[question.correctIndex]}
                  </p>
                )}
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {question.explanation}
                </p>
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
