import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  RefreshCw,
  Download,
  Search,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  XCircle,
  MinusCircle,
  AlertCircle,
  Lock,
  LogOut,
  Loader2,
} from 'lucide-react';
import {
  CLASS_LIST,
  getQuestionsForClass,
  inferClassId,
  type ClassId,
} from '../data/questions';
import {
  DIFFICULTY_LABELS,
  fetchAdminAnalytics,
  getCurrentAdminEmail,
  isSupabaseConfigured,
  signInAdmin,
  signOutAdmin,
  type DifficultyRating,
  type StoredAttemptRow,
  type StoredResponseRow,
} from '../lib/supabase';
import { CodeBlock } from './CodeBlock';

type AdminTab = 'classes' | 'students' | 'questions';
type StudentSort = 'newest' | 'score_desc' | 'score_asc' | 'name_asc';
type QuestionSort = 'hardest_accuracy' | 'most_zor' | 'id_asc' | 'easiest_accuracy';

interface EnrichedAttempt extends StoredAttemptRow {
  classId: ClassId;
  responses: StoredResponseRow[];
  kolayCount: number;
  ortaCount: number;
  zorCount: number;
}

function formatDuration(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m} dk ${s.toString().padStart(2, '0')} sn`;
}

function formatDateTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('tr-TR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function escapeCsvCell(val: string | number): string {
  const str = String(val ?? '');
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function AdminDashboard() {
  const [authChecking, setAuthChecking] = useState(true);
  const [adminEmail, setAdminEmail] = useState<string | null>(null);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [signingIn, setSigningIn] = useState(false);

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [attempts, setAttempts] = useState<StoredAttemptRow[]>([]);
  const [responses, setResponses] = useState<StoredResponseRow[]>([]);

  const [activeTab, setActiveTab] = useState<AdminTab>('classes');
  const [classFilter, setClassFilter] = useState<ClassId | 'Tümü'>('Tümü');
  const [questionClass, setQuestionClass] = useState<ClassId>('10/C');

  const [searchQuery, setSearchQuery] = useState('');
  const [studentSort, setStudentSort] = useState<StudentSort>('newest');
  const [expandedAttemptId, setExpandedAttemptId] = useState<string | null>(null);

  const [questionSort, setQuestionSort] = useState<QuestionSort>('hardest_accuracy');
  const [expandedQuestionId, setExpandedQuestionId] = useState<number | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setErrorMsg(null);

    const res = await fetchAdminAnalytics();
    if (res.ok) {
      setAttempts(res.attempts);
      setResponses(res.responses);
    } else if (res.reason === 'unauthenticated') {
      setAdminEmail(null);
      setAttempts([]);
      setResponses([]);
    } else {
      setErrorMsg(res.message);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    let active = true;
    (async () => {
      const email = await getCurrentAdminEmail();
      if (!active) return;
      setAdminEmail(email);
      setAuthChecking(false);
      if (email) {
        void loadData();
      }
    })();
    return () => {
      active = false;
    };
  }, [loadData]);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setSigningIn(true);

    const result = await signInAdmin(loginEmail, loginPassword);
    setSigningIn(false);

    if (!result.ok) {
      setLoginError(result.message);
      return;
    }

    setLoginPassword('');
    setAdminEmail(result.email);
    void loadData();
  };

  const handleSignOut = async () => {
    await signOutAdmin();
    setAdminEmail(null);
    setAttempts([]);
    setResponses([]);
    setErrorMsg(null);
    setExpandedAttemptId(null);
    setExpandedQuestionId(null);
  };

  // Group responses by attempt_id and enrich every attempt with inferred classId
  const enrichedAttempts = useMemo<EnrichedAttempt[]>(() => {
    const byAttempt = new Map<string, StoredResponseRow[]>();
    for (const r of responses) {
      const list = byAttempt.get(r.attempt_id) ?? [];
      list.push(r);
      byAttempt.set(r.attempt_id, list);
    }

    return attempts.map((a) => {
      const attResponses = (byAttempt.get(a.id) ?? []).sort(
        (x, y) => x.question_id - y.question_id
      );
      const classId = inferClassId(
        a.scope_label,
        a.student_name,
        attResponses.map((r) => r.question_category)
      );

      let kolayCount = 0;
      let ortaCount = 0;
      let zorCount = 0;
      for (const r of attResponses) {
        if (r.difficulty_rating === 'kolay') kolayCount += 1;
        else if (r.difficulty_rating === 'orta') ortaCount += 1;
        else if (r.difficulty_rating === 'zor') zorCount += 1;
      }

      return {
        ...a,
        classId,
        responses: attResponses,
        kolayCount,
        ortaCount,
        zorCount,
      };
    });
  }, [attempts, responses]);

  useEffect(() => {
    if (enrichedAttempts.length === 0) return;
    const hasCurrent = enrichedAttempts.some((a) => a.classId === questionClass);
    if (!hasCurrent) {
      setQuestionClass(enrichedAttempts[0].classId);
    }
  }, [enrichedAttempts, questionClass]);

  const filteredAttempts = useMemo(() => {
    if (classFilter === 'Tümü') return enrichedAttempts;
    return enrichedAttempts.filter((a) => a.classId === classFilter);
  }, [classFilter, enrichedAttempts]);

  const kpi = useMemo(() => {
    const totalAttempts = filteredAttempts.length;
    const uniqueStudents = new Set(
      filteredAttempts.map((a) => a.student_name.trim().toLowerCase())
    ).size;
    const avgScore =
      totalAttempts > 0
        ? Math.round(
            filteredAttempts.reduce((acc, a) => acc + a.score, 0) / totalAttempts
          )
        : 0;

    let totalResp = 0;
    let totalCorrect = 0;
    let kolay = 0;
    let orta = 0;
    let zor = 0;

    for (const a of filteredAttempts) {
      totalResp += a.responses.length;
      for (const r of a.responses) {
        if (r.is_correct) totalCorrect += 1;
        if (r.difficulty_rating === 'kolay') kolay += 1;
        else if (r.difficulty_rating === 'orta') orta += 1;
        else if (r.difficulty_rating === 'zor') zor += 1;
      }
    }

    const accuracyPct = totalResp > 0 ? Math.round((totalCorrect / totalResp) * 100) : 0;

    return {
      totalAttempts,
      uniqueStudents,
      avgScore,
      accuracyPct,
      totalResp,
      kolay,
      orta,
      zor,
    };
  }, [filteredAttempts]);

  const classSummaries = useMemo(() => {
    return CLASS_LIST.map((cls) => {
      const clsAttempts = enrichedAttempts.filter((a) => a.classId === cls.id);
      const count = clsAttempts.length;
      const uniqueCount = new Set(
        clsAttempts.map((a) => a.student_name.trim().toLowerCase())
      ).size;
      const avgScore =
        count > 0
          ? Math.round(clsAttempts.reduce((acc, a) => acc + a.score, 0) / count)
          : 0;
      const maxScore = count > 0 ? Math.max(...clsAttempts.map((a) => a.score)) : 0;
      const minScore = count > 0 ? Math.min(...clsAttempts.map((a) => a.score)) : 0;
      const avgDuration =
        count > 0
          ? Math.round(clsAttempts.reduce((acc, a) => acc + a.duration_sec, 0) / count)
          : 0;

      let kolay = 0;
      let orta = 0;
      let zor = 0;
      const categoryTotals = new Map<string, { correct: number; total: number }>();

      for (const a of clsAttempts) {
        for (const r of a.responses) {
          if (r.difficulty_rating === 'kolay') kolay += 1;
          else if (r.difficulty_rating === 'orta') orta += 1;
          else if (r.difficulty_rating === 'zor') zor += 1;

          const entry = categoryTotals.get(r.question_category) ?? {
            correct: 0,
            total: 0,
          };
          entry.total += 1;
          if (r.is_correct) entry.correct += 1;
          categoryTotals.set(r.question_category, entry);
        }
      }

      const totalRatings = kolay + orta + zor;
      const categoryBreakdown = Array.from(categoryTotals.entries()).map(
        ([category, stats]) => ({
          category,
          correct: stats.correct,
          total: stats.total,
          pct: stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0,
        })
      );

      return {
        meta: cls,
        count,
        uniqueCount,
        avgScore,
        maxScore,
        minScore,
        avgDuration,
        kolay,
        orta,
        zor,
        totalRatings,
        categoryBreakdown,
      };
    });
  }, [enrichedAttempts]);

  const visibleStudents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = q
      ? filteredAttempts.filter(
          (a) =>
            a.student_name.toLowerCase().includes(q) ||
            a.scope_label.toLowerCase().includes(q)
        )
      : [...filteredAttempts];

    list.sort((a, b) => {
      if (studentSort === 'score_desc') return b.score - a.score;
      if (studentSort === 'score_asc') return a.score - b.score;
      if (studentSort === 'name_asc') {
        return a.student_name.localeCompare(b.student_name, 'tr');
      }
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });

    return list;
  }, [filteredAttempts, searchQuery, studentSort]);

  const questionAnalytics = useMemo(() => {
    const bank = getQuestionsForClass(questionClass);
    const classResponses = enrichedAttempts
      .filter((a) => a.classId === questionClass)
      .flatMap((a) => a.responses);

    const byQuestionId = new Map<number, StoredResponseRow[]>();
    for (const r of classResponses) {
      const list = byQuestionId.get(r.question_id) ?? [];
      list.push(r);
      byQuestionId.set(r.question_id, list);
    }

    const stats = bank.map((question) => {
      const qResponses = byQuestionId.get(question.id) ?? [];
      const total = qResponses.length;
      let correct = 0;
      let wrong = 0;
      let blank = 0;
      let kolay = 0;
      let orta = 0;
      let zor = 0;
      const optionCounts = [0, 0, 0, 0];

      for (const r of qResponses) {
        if (r.selected_option_index === null) {
          blank += 1;
        } else {
          if (r.selected_option_index >= 0 && r.selected_option_index < 4) {
            optionCounts[r.selected_option_index] += 1;
          }
          if (r.is_correct) correct += 1;
          else wrong += 1;
        }

        if (r.difficulty_rating === 'kolay') kolay += 1;
        else if (r.difficulty_rating === 'orta') orta += 1;
        else if (r.difficulty_rating === 'zor') zor += 1;
      }

      const accuracyPct = total > 0 ? Math.round((correct / total) * 100) : -1;
      const zorPct = total > 0 ? Math.round((zor / total) * 100) : 0;

      let dominantRating: DifficultyRating | null = null;
      if (total > 0) {
        if (zor >= orta && zor >= kolay) dominantRating = 'zor';
        else if (orta >= kolay && orta >= zor) dominantRating = 'orta';
        else dominantRating = 'kolay';
      }

      return {
        question,
        total,
        correct,
        wrong,
        blank,
        kolay,
        orta,
        zor,
        accuracyPct,
        zorPct,
        dominantRating,
        optionCounts,
      };
    });

    stats.sort((a, b) => {
      if (questionSort === 'id_asc') return a.question.id - b.question.id;
      if (questionSort === 'hardest_accuracy') {
        if (a.total === 0 && b.total === 0) return a.question.id - b.question.id;
        if (a.total === 0) return 1;
        if (b.total === 0) return -1;
        return a.accuracyPct - b.accuracyPct;
      }
      if (questionSort === 'easiest_accuracy') {
        if (a.total === 0 && b.total === 0) return a.question.id - b.question.id;
        if (a.total === 0) return 1;
        if (b.total === 0) return -1;
        return b.accuracyPct - a.accuracyPct;
      }
      if (b.zorPct !== a.zorPct) return b.zorPct - a.zorPct;
      return b.zor - a.zor;
    });

    return stats;
  }, [enrichedAttempts, questionClass, questionSort]);

  const handleExportCsv = () => {
    const header = [
      'Öğrenci Adı',
      'Sınıf',
      'Kapsam',
      'Puan',
      'Doğru',
      'Yanlış',
      'Boş',
      'Toplam Soru',
      'Kolay Oyu',
      'Orta Oyu',
      'Zor Oyu',
      'Süre (sn)',
      'Tarih',
    ];
    const rows = visibleStudents.map((s) => [
      s.student_name,
      s.classId,
      s.scope_label,
      s.score,
      s.correct_count,
      s.wrong_count,
      s.blank_count,
      s.total_questions,
      s.kolayCount,
      s.ortaCount,
      s.zorCount,
      s.duration_sec,
      formatDateTime(s.created_at),
    ]);

    const csvContent =
      '\uFEFF' +
      [header, ...rows].map((row) => row.map(escapeCsvCell).join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `sinav-sonuclari-${classFilter === 'Tümü' ? 'tum-siniflar' : classFilter.replace('/', '-')}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  if (authChecking) {
    return (
      <div className="max-w-[460px] mx-auto px-4 py-16 text-center text-sm text-slate-500 flex items-center justify-center gap-2">
        <Loader2 className="w-4 h-4 animate-spin text-sky-700" />
        <span>Oturum kontrol ediliyor...</span>
      </div>
    );
  }

  // Protected Login Gate — No student data is ever fetched or shown before Supabase Auth verifies the teacher
  if (!adminEmail) {
    const configured = isSupabaseConfigured();

    return (
      <div className="max-w-[480px] mx-auto px-4 sm:px-6 py-12 lg:py-16">
        <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
          <div className="flex items-center gap-2.5 text-slate-900 mb-2">
            <Lock className="w-5 h-5 text-sky-700 shrink-0" />
            <h1 className="text-2xl font-bold tracking-tight">Yönetici Girişi</h1>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed mb-6">
            Sınıf durumları, öğrenci sonuçları ve soru analizleri yalnızca yetkili
            öğretmen hesabıyla görüntülenebilir.
          </p>

          {!configured && (
            <div className="mb-5 rounded-lg border border-amber-200 bg-amber-50/70 p-4 flex items-start gap-2.5 text-xs text-amber-950 leading-relaxed">
              <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <span>
                Supabase ortam değişkenleri (<code>VITE_SUPABASE_URL</code>,{' '}
                <code>VITE_SUPABASE_ANON_KEY</code>) henüz tanımlanmamış.
              </span>
            </div>
          )}

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="block text-sm font-semibold text-slate-800 mb-1.5"
              >
                Öğretmen E-posta Adresi
              </label>
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="username"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="ornek@okul.edu.tr"
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-600 focus:border-sky-600"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-sm font-semibold text-slate-800 mb-1.5"
              >
                Şifre
              </label>
              <input
                id="admin-password"
                type="password"
                required
                autoComplete="current-password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-600 focus:border-sky-600"
              />
            </div>

            {loginError && (
              <div
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50/70 px-3.5 py-2.5 flex items-start gap-2 text-xs text-red-900"
              >
                <AlertCircle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
                <span>{loginError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={signingIn || !configured}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-sky-700 hover:bg-sky-800 disabled:opacity-50 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              {signingIn && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>{signingIn ? 'Giriş yapılıyor...' : 'Giriş Yap'}</span>
            </button>
          </form>

          <p className="mt-5 pt-4 border-t border-slate-100 text-xs text-slate-500 leading-relaxed">
            Yönetici hesabı yalnızca Supabase Dashboard → <strong>Authentication → Users</strong>{' '}
            bölümünden oluşturulur; öğrencilerin kayıt olma yetkisi yoktur.
          </p>
        </section>
      </div>
    );
  }

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10 space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-medium mb-1">
            <span>Öğretmen Görünümü</span>
            <span aria-hidden="true">·</span>
            <span>{adminEmail}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Yönetici Paneli
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            10/C, 10/A, 10/D, 10/G, 10/B ve 10/F sınıflarının sınav sonuçlarını, öğrenci bazlı cevaplarını ve soru
            zorluk analizlerini inceleyin.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {visibleStudents.length > 0 && (
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
            >
              <Download className="w-4 h-4 text-slate-500" />
              <span>CSV İndir</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => void loadData()}
            disabled={loading}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            <span>Yenile</span>
          </button>
          <button
            type="button"
            onClick={() => void handleSignOut()}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-200 bg-white hover:bg-red-50 hover:text-red-700 hover:border-red-200 text-slate-700 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Çıkış Yap</span>
          </button>
        </div>
      </div>

      {errorMsg && (
        <div className="rounded-xl border border-red-200 bg-red-50/70 p-5 flex items-start gap-3 text-sm text-red-950">
          <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold mb-1">Veriler Yüklenemedi</p>
            <p className="text-red-900 text-xs sm:text-sm leading-relaxed">{errorMsg}</p>
          </div>
        </div>
      )}

      {/* Filter & Sub-Navigation Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start">
          {(
            [
              { id: 'classes', label: 'Sınıf Durumu' },
              { id: 'students', label: `Öğrenciler (${filteredAttempts.length})` },
              { id: 'questions', label: 'Soru Analizleri' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab !== 'questions' ? (
          <div className="flex flex-wrap items-center gap-1.5">
            {(['Tümü', ...CLASS_LIST.map((c) => c.id)] as const).map((cls) => (
              <button
                key={cls}
                type="button"
                onClick={() => setClassFilter(cls)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  classFilter === cls
                    ? 'bg-sky-700 text-white border-sky-700'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {cls === 'Tümü' ? 'Tüm Sınıflar' : cls}
              </button>
            ))}
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs text-slate-500 mr-1">Sınıf soru seti:</span>
            {CLASS_LIST.map((c) => c.id).map((cls) => (
              <button
                key={cls}
                type="button"
                onClick={() => {
                  setQuestionClass(cls);
                  setExpandedQuestionId(null);
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  questionClass === cls
                    ? 'bg-sky-700 text-white border-sky-700'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {cls} Soruları
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Top 4-Column KPI Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <span className="text-xs font-medium text-slate-500 block mb-1">
            Toplam Katılım
          </span>
          <div className="font-mono text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">
            {loading ? '—' : kpi.totalAttempts}
          </div>
          <span className="text-xs text-slate-500 mt-1 block tabular-nums">
            {loading ? 'Yükleniyor...' : `${kpi.uniqueStudents} farklı öğrenci`}
          </span>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <span className="text-xs font-medium text-slate-500 block mb-1">
            Ortalama Puan
          </span>
          <div className="font-mono text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">
            {loading ? '—' : kpi.avgScore}
            <span className="text-sm font-normal text-slate-400"> / 100</span>
          </div>
          <span className="text-xs text-slate-500 mt-1 block">
            {classFilter === 'Tümü' ? 'Tüm sınıflar ortalaması' : `${classFilter} ortalaması`}
          </span>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <span className="text-xs font-medium text-slate-500 block mb-1">
            Genel Doğruluk Oranı
          </span>
          <div className="font-mono text-2xl sm:text-3xl font-bold text-emerald-700 tabular-nums">
            {loading ? '—' : `%${kpi.accuracyPct}`}
          </div>
          <span className="text-xs text-slate-500 mt-1 block tabular-nums">
            {loading ? 'Yükleniyor...' : `${kpi.totalResp} kayıtlı soru yanıtı`}
          </span>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <span className="text-xs font-medium text-slate-500 block mb-1">
            Zorluk Oylaması Dağılımı
          </span>
          {loading ? (
            <div className="font-mono text-2xl font-bold text-slate-400">—</div>
          ) : (
            <div className="flex items-baseline gap-2.5 font-mono text-base sm:text-lg font-bold tabular-nums mt-1">
              <span className="text-emerald-700">{kpi.kolay}K</span>
              <span className="text-slate-300">/</span>
              <span className="text-amber-700">{kpi.orta}O</span>
              <span className="text-slate-300">/</span>
              <span className="text-red-700">{kpi.zor}Z</span>
            </div>
          )}
          <span className="text-xs text-slate-500 mt-1.5 block">
            K: Kolay · O: Orta · Z: Zor
          </span>
        </div>
      </section>

      {loading && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
          {[1, 2, 3, 4].map((row) => (
            <div key={row} className="h-10 rounded-md bg-slate-100 animate-pulse" />
          ))}
        </div>
      )}

      {/* TAB 1: CLASS OVERVIEW */}
      {!loading && activeTab === 'classes' && (
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {classSummaries
            .filter((s) => classFilter === 'Tümü' || s.meta.id === classFilter)
            .map((summary) => {
              const kolayPct =
                summary.totalRatings > 0
                  ? Math.round((summary.kolay / summary.totalRatings) * 100)
                  : 0;
              const ortaPct =
                summary.totalRatings > 0
                  ? Math.round((summary.orta / summary.totalRatings) * 100)
                  : 0;
              const zorPct =
                summary.totalRatings > 0
                  ? Math.round((summary.zor / summary.totalRatings) * 100)
                  : 0;

              return (
                <article
                  key={summary.meta.id}
                  className="bg-white border border-slate-200 rounded-xl p-6 space-y-5"
                >
                  <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-100">
                    <div>
                      <h2 className="text-xl font-bold text-slate-900">
                        {summary.meta.label}
                      </h2>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {summary.meta.subtitle}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="font-mono text-2xl font-bold text-slate-900 tabular-nums">
                        {summary.avgScore}
                      </span>
                      <span className="block text-[11px] text-slate-500">
                        Ortalama Puan
                      </span>
                    </div>
                  </div>

                  {summary.count === 0 ? (
                    <div className="py-6 text-center text-sm text-slate-500">
                      Bu sınıf için henüz tamamlanmış sınav kaydı bulunmuyor.
                    </div>
                  ) : (
                    <>
                      <div className="grid grid-cols-3 gap-3 text-center">
                        <div className="rounded-lg bg-slate-50 border border-slate-100 p-3">
                          <span className="block text-[11px] text-slate-500">Katılım</span>
                          <span className="font-mono text-base font-semibold text-slate-900 tabular-nums">
                            {summary.count} ({summary.uniqueCount} kişi)
                          </span>
                        </div>
                        <div className="rounded-lg bg-slate-50 border border-slate-100 p-3">
                          <span className="block text-[11px] text-slate-500">
                            Min / Maks
                          </span>
                          <span className="font-mono text-base font-semibold text-slate-900 tabular-nums">
                            {summary.minScore} / {summary.maxScore}
                          </span>
                        </div>
                        <div className="rounded-lg bg-slate-50 border border-slate-100 p-3">
                          <span className="block text-[11px] text-slate-500">
                            Ort. Süre
                          </span>
                          <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                            {formatDuration(summary.avgDuration)}
                          </span>
                        </div>
                      </div>

                      <div className="space-y-2.5">
                        <h3 className="text-xs font-semibold text-slate-700">
                          Konu Bazlı Başarı
                        </h3>
                        {summary.categoryBreakdown.map((cat) => (
                          <div key={cat.category} className="space-y-1">
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-slate-700 truncate pr-2">
                                {cat.category}
                              </span>
                              <span className="font-mono text-slate-600 tabular-nums shrink-0">
                                {cat.correct}/{cat.total} (%{cat.pct})
                              </span>
                            </div>
                            <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                              <div
                                className={`h-full rounded-full ${
                                  cat.pct >= 70
                                    ? 'bg-emerald-600'
                                    : cat.pct >= 45
                                      ? 'bg-amber-500'
                                      : 'bg-red-600'
                                }`}
                                style={{ width: `${cat.pct}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 tabular-nums">
                        <span>
                          Zorluk oyları:{' '}
                          <strong className="text-emerald-700">%{kolayPct} Kolay</strong> ·{' '}
                          <strong className="text-amber-700">%{ortaPct} Orta</strong> ·{' '}
                          <strong className="text-red-700">%{zorPct} Zor</strong>
                        </span>
                      </div>
                    </>
                  )}

                  <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setClassFilter(summary.meta.id);
                        setActiveTab('students');
                      }}
                      className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-800 transition-colors cursor-pointer"
                    >
                      Öğrencileri Gör
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setQuestionClass(summary.meta.id);
                        setActiveTab('questions');
                      }}
                      className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-800 transition-colors cursor-pointer"
                    >
                      Soru Analizini Aç
                    </button>
                  </div>
                </article>
              );
            })}
        </section>
      )}

      {/* TAB 2: STUDENT RESULTS TABLE */}
      {!loading && activeTab === 'students' && (
        <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-sm">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Öğrenci adı ara..."
                aria-label="Öğrenci adı ara"
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-600 focus:border-sky-600"
              />
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="student-sort" className="text-xs text-slate-500">
                Sırala:
              </label>
              <select
                id="student-sort"
                value={studentSort}
                onChange={(e) => setStudentSort(e.target.value as StudentSort)}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-600"
              >
                <option value="newest">En Yeni</option>
                <option value="score_desc">Puan (Yüksek → Düşük)</option>
                <option value="score_asc">Puan (Düşük → Yüksek)</option>
                <option value="name_asc">İsme Göre (A–Z)</option>
              </select>
            </div>
          </div>

          {visibleStudents.length === 0 ? (
            <div className="p-10 text-center text-sm text-slate-500">
              Kriterlere uygun öğrenci kaydı bulunamadı.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold text-slate-600">
                    <th className="py-3 px-4">Öğrenci</th>
                    <th className="py-3 px-3">Sınıf</th>
                    <th className="py-3 px-3 text-right">Puan</th>
                    <th className="py-3 px-3 text-right">D / Y / B</th>
                    <th className="py-3 px-3 text-right">Zorluk Oyu (K/O/Z)</th>
                    <th className="py-3 px-3 text-right">Süre</th>
                    <th className="py-3 px-4 text-right">Tarih</th>
                    <th className="py-3 px-3 w-10" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {visibleStudents.map((attempt) => {
                    const isExpanded = expandedAttemptId === attempt.id;
                    const classBank = getQuestionsForClass(attempt.classId);

                    return (
                      <tr key={attempt.id} className="group">
                        <td colSpan={8} className="p-0">
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedAttemptId(isExpanded ? null : attempt.id)
                            }
                            className="w-full text-left hover:bg-slate-50/80 transition-colors cursor-pointer"
                          >
                            <div className="grid grid-cols-12 items-center py-3 px-4 gap-2">
                              <div className="col-span-4 sm:col-span-3 min-w-0">
                                <span className="font-medium text-slate-900 block truncate">
                                  {attempt.student_name}
                                </span>
                                <span className="text-[11px] text-slate-500 block truncate">
                                  {attempt.scope_label}
                                </span>
                              </div>
                              <div className="col-span-2 sm:col-span-1 font-mono text-xs font-semibold text-slate-700">
                                {attempt.classId}
                              </div>
                              <div className="col-span-2 sm:col-span-1 text-right font-mono font-bold tabular-nums text-slate-900">
                                {attempt.score}
                              </div>
                              <div className="col-span-3 sm:col-span-2 text-right font-mono text-xs tabular-nums">
                                <span className="text-emerald-700 font-semibold">
                                  {attempt.correct_count}D
                                </span>{' '}
                                ·{' '}
                                <span className="text-red-600 font-semibold">
                                  {attempt.wrong_count}Y
                                </span>{' '}
                                ·{' '}
                                <span className="text-slate-500">
                                  {attempt.blank_count}B
                                </span>
                              </div>
                              <div className="hidden sm:block sm:col-span-2 text-right font-mono text-xs text-slate-600 tabular-nums">
                                {attempt.kolayCount}K / {attempt.ortaCount}O /{' '}
                                {attempt.zorCount}Z
                              </div>
                              <div className="hidden sm:block sm:col-span-1 text-right font-mono text-xs text-slate-600 tabular-nums">
                                {formatDuration(attempt.duration_sec)}
                              </div>
                              <div className="hidden sm:block sm:col-span-1 text-right text-xs text-slate-500 tabular-nums">
                                {formatDateTime(attempt.created_at).split(' ')[0]}
                              </div>
                              <div className="col-span-1 flex justify-end text-slate-400">
                                {isExpanded ? (
                                  <ChevronUp className="w-4 h-4" />
                                ) : (
                                  <ChevronDown className="w-4 h-4" />
                                )}
                              </div>
                            </div>
                          </button>

                          {isExpanded && (
                            <div className="bg-slate-50/70 border-t border-slate-100 px-4 sm:px-6 py-4 space-y-3">
                              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                                <span>
                                  <strong>{attempt.student_name}</strong> ·{' '}
                                  {attempt.classId} · {formatDateTime(attempt.created_at)}
                                </span>
                                <span className="font-mono tabular-nums">
                                  {attempt.responses.length} soru yanıtı kayıtlı
                                </span>
                              </div>

                              {attempt.responses.length === 0 ? (
                                <p className="text-xs text-slate-500">
                                  Bu oturuma ait ayrıntılı soru yanıtı bulunamadı.
                                </p>
                              ) : (
                                <div className="divide-y divide-slate-200/70 bg-white border border-slate-200 rounded-lg overflow-hidden">
                                  {attempt.responses.map((resp) => {
                                    const matchedQ = classBank.find(
                                      (q) => q.id === resp.question_id
                                    );
                                    const isBlank = resp.selected_option_index === null;

                                    return (
                                      <div
                                        key={resp.id}
                                        className="px-4 py-3 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                                      >
                                        <div className="min-w-0 flex-1">
                                          <div className="flex flex-wrap items-center gap-2 text-slate-500 mb-0.5">
                                            <span className="font-mono font-semibold text-slate-800">
                                              Soru #{resp.question_id}
                                            </span>
                                            <span aria-hidden="true">·</span>
                                            <span>{resp.question_category}</span>
                                            <span aria-hidden="true">·</span>
                                            <span>
                                              Zorluk:{' '}
                                              <strong className="text-slate-800">
                                                {DIFFICULTY_LABELS[resp.difficulty_rating]}
                                              </strong>
                                            </span>
                                          </div>
                                          {matchedQ && (
                                            <p className="text-slate-800 font-medium truncate">
                                              {matchedQ.prompt}
                                            </p>
                                          )}
                                          <p className="text-slate-600 mt-0.5">
                                            Verilen:{' '}
                                            <span className="font-mono text-slate-800">
                                              {resp.selected_answer_text ?? 'Boş'}
                                            </span>
                                            {!resp.is_correct && (
                                              <>
                                                {' '}
                                                · Doğru:{' '}
                                                <span className="font-mono text-emerald-700">
                                                  {resp.correct_answer_text}
                                                </span>
                                              </>
                                            )}
                                          </p>
                                        </div>

                                        <div className="shrink-0">
                                          {isBlank ? (
                                            <span className="inline-flex items-center gap-1 font-semibold text-slate-500">
                                              <MinusCircle className="w-3.5 h-3.5" />
                                              Boş
                                            </span>
                                          ) : resp.is_correct ? (
                                            <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                                              <CheckCircle2 className="w-3.5 h-3.5" />
                                              Doğru
                                            </span>
                                          ) : (
                                            <span className="inline-flex items-center gap-1 font-semibold text-red-700">
                                              <XCircle className="w-3.5 h-3.5" />
                                              Yanlış
                                            </span>
                                          )}
                                        </div>
                                      </div>
                                    );
                                  })}
                                </div>
                              )}
                            </div>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}

      {/* TAB 3: QUESTION ANALYTICS */}
      {!loading && activeTab === 'questions' && (
        <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                {questionClass} Soru Bazlı Başarı ve Zorluk Analizi
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Detaylı şık dağılımını görmek için herhangi bir soruya tıklayın.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="question-sort" className="text-xs text-slate-500">
                Sırala:
              </label>
              <select
                id="question-sort"
                value={questionSort}
                onChange={(e) => setQuestionSort(e.target.value as QuestionSort)}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-600"
              >
                <option value="hardest_accuracy">En Çok Yanlış Yapılan</option>
                <option value="most_zor">En Zor Oylanan</option>
                <option value="id_asc">Soru Numarasına Göre</option>
                <option value="easiest_accuracy">En Yüksek Başarı</option>
              </select>
            </div>
          </div>

          <div className="divide-y divide-slate-100">
            {questionAnalytics.map((item) => {
              const isExpanded = expandedQuestionId === item.question.id;
              return (
                <div key={item.question.id}>
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedQuestionId(isExpanded ? null : item.question.id)
                    }
                    className="w-full text-left px-4 sm:px-5 py-3.5 hover:bg-slate-50/80 transition-colors cursor-pointer"
                  >
                    <div className="grid grid-cols-12 items-center gap-3">
                      <div className="col-span-12 sm:col-span-6 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-0.5">
                          <span className="font-mono font-semibold text-slate-900">
                            #{item.question.id}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{item.question.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{item.question.author}</span>
                        </div>
                        <p className="text-sm font-medium text-slate-900 truncate">
                          {item.question.prompt}
                        </p>
                      </div>

                      <div className="col-span-5 sm:col-span-2">
                        {item.total === 0 ? (
                          <span className="text-xs text-slate-400">Veri yok</span>
                        ) : (
                          <div>
                            <div className="flex items-center justify-between text-xs mb-1 tabular-nums">
                              <span className="text-slate-500">Doğruluk</span>
                              <span
                                className={`font-mono font-semibold ${
                                  item.accuracyPct >= 70
                                    ? 'text-emerald-700'
                                    : item.accuracyPct >= 45
                                      ? 'text-amber-700'
                                      : 'text-red-700'
                                }`}
                              >
                                %{item.accuracyPct}
                              </span>
                            </div>
                            <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                              <div
                                className={`h-full rounded-full ${
                                  item.accuracyPct >= 70
                                    ? 'bg-emerald-600'
                                    : item.accuracyPct >= 45
                                      ? 'bg-amber-500'
                                      : 'bg-red-600'
                                }`}
                                style={{ width: `${item.accuracyPct}%` }}
                              />
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="col-span-3 sm:col-span-1 text-right font-mono text-xs tabular-nums text-slate-700">
                        {item.total > 0 ? (
                          <>
                            <span className="text-emerald-700">{item.correct}D</span> /{' '}
                            <span className="text-red-600">{item.wrong}Y</span>
                          </>
                        ) : (
                          '—'
                        )}
                      </div>

                      <div className="col-span-3 sm:col-span-2 text-right font-mono text-xs tabular-nums">
                        {item.total > 0 ? (
                          <div>
                            <span className="text-emerald-700">{item.kolay}K</span> ·{' '}
                            <span className="text-amber-700">{item.orta}O</span> ·{' '}
                            <span className="text-red-700">{item.zor}Z</span>
                            {item.dominantRating && (
                              <span className="block text-[11px] font-sans text-slate-500">
                                Baskın: {DIFFICULTY_LABELS[item.dominantRating]}
                              </span>
                            )}
                          </div>
                        ) : (
                          <span className="text-slate-400">—</span>
                        )}
                      </div>

                      <div className="col-span-1 flex justify-end text-slate-400">
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </div>
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="bg-slate-50/70 border-t border-slate-100 px-4 sm:px-6 py-4 space-y-4">
                      <p className="text-sm font-semibold text-slate-900">
                        {item.question.prompt}
                      </p>

                      {item.question.code && (
                        <CodeBlock code={item.question.code} compact />
                      )}

                      <div className="space-y-2">
                        <span className="text-xs font-semibold text-slate-700 block">
                          Şık Seçim Dağılımı ({item.total} yanıt, {item.blank} boş)
                        </span>
                        {item.question.options.map((optText, idx) => {
                          const count = item.optionCounts[idx];
                          const pct =
                            item.total > 0 ? Math.round((count / item.total) * 100) : 0;
                          const isCorrectOpt = idx === item.question.correctIndex;

                          return (
                            <div
                              key={idx}
                              className={`rounded-lg border p-3 text-xs ${
                                isCorrectOpt
                                  ? 'border-emerald-200 bg-emerald-50/60'
                                  : 'border-slate-200 bg-white'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-3 mb-1.5">
                                <span className="font-medium text-slate-900 whitespace-pre-wrap break-words">
                                  {isCorrectOpt ? '✓ ' : ''}
                                  {optText}
                                </span>
                                <span className="font-mono text-slate-700 tabular-nums shrink-0">
                                  {count} kişi (%{pct})
                                </span>
                              </div>
                              <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                                <div
                                  className={`h-full rounded-full ${
                                    isCorrectOpt ? 'bg-emerald-600' : 'bg-slate-400'
                                  }`}
                                  style={{ width: `${pct}%` }}
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
