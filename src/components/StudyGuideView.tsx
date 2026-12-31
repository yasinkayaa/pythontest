import { Printer, ArrowRight, AlertTriangle } from 'lucide-react';
import { CodeBlock } from './CodeBlock';

interface StudyGuideViewProps {
  onStartQuiz: () => void;
}

interface TopicAnchor {
  id: string;
  label: string;
}

const TOPIC_ANCHORS: TopicAnchor[] = [
  { id: 'python-ide', label: '1. Python & Bilişim' },
  { id: 'veri-turleri', label: '2. Veri Türleri' },
  { id: 'girdi-cikti', label: '3. Girdi / Çıktı' },
  { id: 'operatorler', label: '4. Operatörler' },
  { id: 'kosullar', label: '5. Koşul İfadeleri' },
  { id: 'for-dongusu', label: '6. for & range()' },
  { id: 'while-dongusu', label: '7. while Döngüsü' },
];

export function StudyGuideView({ onStartQuiz }: StudyGuideViewProps) {
  const handlePrintPdf = () => {
    window.print();
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10 space-y-6 print:max-w-none print:px-0 print:py-0 print:space-y-4">
      {/* Print-only Textbook Header */}
      <div className="hidden print:block border-b-2 border-slate-900 pb-3 mb-4">
        <div className="flex items-baseline justify-between gap-4">
          <h1 className="text-xl font-bold text-slate-900">
            Python Sınavı Çalışma Platformu — Konu Özeti
          </h1>
          <span className="text-xs text-slate-600 font-medium">
            10. Sınıf Python Programlama
          </span>
        </div>
        <p className="text-xs text-slate-600 mt-1">
          Sınav sorularında yer alan temel kavramlar, operatörler, koşul yapıları ve döngü
          kalıplarının kısa çalışma özeti.
        </p>
      </div>

      {/* Screen Header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 pb-6 border-b border-slate-200 no-print">
        <div>
          <div className="text-xs text-slate-500 font-medium mb-1.5">
            Hızlı Tekrar Rehberi · 7 Temel Başlık
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Python Konu Özeti
          </h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            Tüm sınıfların sınav sorularında geçen konuları kısa açıklamalar ve kod
            örnekleriyle tekrar edin; isterseniz tek tıkla PDF olarak kaydedin.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handlePrintPdf}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>PDF Olarak Kaydet / Yazdır</span>
          </button>

          <button
            type="button"
            onClick={onStartQuiz}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
          >
            <span>Teste Geç</span>
            <ArrowRight className="w-4 h-4 text-slate-500" />
          </button>
        </div>
      </div>

      {/* Quick Jump Navigation (Screen only) */}
      <nav
        aria-label="Konu başlıkları"
        className="flex flex-wrap items-center gap-2 no-print"
      >
        {TOPIC_ANCHORS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => scrollToSection(item.id)}
            className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-sky-50 hover:border-sky-300 hover:text-sky-900 text-xs font-medium text-slate-700 transition-colors cursor-pointer"
          >
            {item.label}
          </button>
        ))}
      </nav>

      {/* SECTION 1: Python, IDE & Temel Bilişim */}
      <section
        id="python-ide"
        className="scroll-mt-20 bg-white border border-slate-200 rounded-xl p-6 print:p-4 print:rounded-lg print-avoid-break space-y-4"
      >
        <div className="flex items-baseline gap-2.5 border-b border-slate-100 pb-3">
          <span className="font-mono text-xs font-semibold text-sky-700">01</span>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900">
            Python, Geliştirme Ortamları (IDE) ve Temel Bilişim
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-700 leading-relaxed">
          <div className="space-y-2.5">
            <p>
              <strong className="text-slate-900">Python nedir?</strong> Web geliştirme, veri
              bilimi, yapay zeka ve otomasyon gibi pek çok alanda kullanılan, ücretsiz, açık
              kaynaklı ve yüksek seviyeli bir programlama dilidir.
            </p>
            <p>
              <strong className="text-slate-900">Yaygın Python IDE’leri:</strong> Thonny,
              PyCharm, Visual Studio Code, Spyder ve Jupyter Notebook.
            </p>
            <p>
              <strong className="text-slate-900">Yorum satırları:</strong> Tek satırlık
              açıklama için <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">#</code>,
              çok satırlı açıklama veya kod bloğunu kapatmak için üç tırnak{' '}
              <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">""" ... """</code>{' '}
              kullanılır.
            </p>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4 print:bg-white">
            <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500 mb-2.5">
              Temel Bilişim Kısaltmaları
            </h3>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs">
              <div>
                <dt className="inline font-mono font-semibold text-slate-900">CPU:</dt>{' '}
                <dd className="inline text-slate-600">Merkezi İşlem Birimi (İşlemci)</dd>
              </div>
              <div>
                <dt className="inline font-mono font-semibold text-slate-900">RAM:</dt>{' '}
                <dd className="inline text-slate-600">Geçici bellek (Rastgele Erişimli)</dd>
              </div>
              <div>
                <dt className="inline font-mono font-semibold text-slate-900">SSD:</dt>{' '}
                <dd className="inline text-slate-600">Hızlı kalıcı depolama sürücüsü</dd>
              </div>
              <div>
                <dt className="inline font-mono font-semibold text-slate-900">URL:</dt>{' '}
                <dd className="inline text-slate-600">İnternet sayfası / kaynak adresi</dd>
              </div>
              <div>
                <dt className="inline font-mono font-semibold text-slate-900">HTML:</dt>{' '}
                <dd className="inline text-slate-600">Web sayfalarını oluşturan işaretleme dili</dd>
              </div>
              <div>
                <dt className="inline font-mono font-semibold text-slate-900">Wi-Fi:</dt>{' '}
                <dd className="inline text-slate-600">Kablosuz ağ bağlantı teknolojisi</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* SECTION 2: Temel Veri Türleri */}
      <section
        id="veri-turleri"
        className="scroll-mt-20 bg-white border border-slate-200 rounded-xl p-6 print:p-4 print:rounded-lg print-avoid-break space-y-4"
      >
        <div className="flex items-baseline gap-2.5 border-b border-slate-100 pb-3">
          <span className="font-mono text-xs font-semibold text-sky-700">02</span>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900">
            Python Temel Veri Türleri
          </h2>
        </div>

        <p className="text-sm text-slate-600">
          Python’da veriler 6 temel grupta toplanır. Bir değişkenin veri türünü öğrenmek için{' '}
          <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded text-slate-900">
            type(degisken)
          </code>{' '}
          komutu kullanılır.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs sm:text-sm">
          {[
            {
              title: '1. Sayısal Veri',
              types: 'int, float',
              example: 'yas = 16, ort = 59.5',
            },
            {
              title: '2. Metinsel Veri',
              types: 'str',
              example: 'ad = "Python"',
            },
            {
              title: '3. Mantıksal Veri',
              types: 'bool',
              example: 'durum = True / False',
            },
            {
              title: '4. Sıralama Veri Türü',
              types: 'list, tuple, range',
              example: 'range(0, 10)',
            },
            {
              title: '5. Küme Veri Türü',
              types: 'set',
              example: '{1, 2, 3}',
            },
            {
              title: '6. Sözlük Veri Türü',
              types: 'dict',
              example: '{"ad": "Ali"}',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-lg border border-slate-200 bg-slate-50/60 p-3.5 print:bg-white"
            >
              <div className="font-semibold text-slate-900">{item.title}</div>
              <div className="font-mono text-xs text-sky-800 mt-0.5">{item.types}</div>
              <div className="font-mono text-xs text-slate-600 mt-1.5">{item.example}</div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: Girdi / Çıktı ve Tür Dönüşümü */}
      <section
        id="girdi-cikti"
        className="scroll-mt-20 bg-white border border-slate-200 rounded-xl p-6 print:p-4 print:rounded-lg print-avoid-break space-y-4"
      >
        <div className="flex items-baseline gap-2.5 border-b border-slate-100 pb-3">
          <span className="font-mono text-xs font-semibold text-sky-700">03</span>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900">
            Girdi / Çıktı ve Tür Dönüşümü (print, input, int)
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
          <div className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
            <ul className="space-y-2 list-disc list-inside">
              <li>
                <code className="font-mono text-xs font-semibold text-slate-900">print()</code>:
                Ekrana metin veya işlem sonucu yazdırır.
              </li>
              <li>
                <code className="font-mono text-xs font-semibold text-slate-900">input()</code>:
                Kullanıcıdan klavye ile veri alır ve <strong>her zaman metin (str)</strong>{' '}
                olarak döndürür.
              </li>
              <li>
                <code className="font-mono text-xs font-semibold text-slate-900">int()</code>:
                Alınan metni matematiksel işlem yapılabilmesi için tam sayıya çevirir.
              </li>
            </ul>

            <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-3 flex items-start gap-2 text-xs text-amber-950 print:bg-white print:border-slate-300">
              <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5 print:text-slate-700" />
              <span>
                <strong>Sınavda Dikkat:</strong> <code className="font-mono">int()</code>{' '}
                kullanılmazsa <code className="font-mono">"40" + "68"</code> metin birleştirme
                yapar ve sonuç <code className="font-mono">108</code> değil{' '}
                <code className="font-mono">"4068"</code> olur. Ayrıca{' '}
                <code className="font-mono">print:("...")</code> şeklinde iki nokta koymak yazım
                hatasıdır.
              </span>
            </div>
          </div>

          <div className="space-y-2.5">
            <CodeBlock
              compact
              code={`not1 = int(input("1. notu giriniz: "))\nnot2 = int(input("2. notu giriniz: "))\nortalama = (not1 + not2) / 2\nprint("Ortalama:", ortalama)`}
            />
          </div>
        </div>
      </section>

      {/* SECTION 4: Operatörler */}
      <section
        id="operatorler"
        className="scroll-mt-20 bg-white border border-slate-200 rounded-xl p-6 print:p-4 print:rounded-lg print-avoid-break space-y-4"
      >
        <div className="flex items-baseline gap-2.5 border-b border-slate-100 pb-3">
          <span className="font-mono text-xs font-semibold text-sky-700">04</span>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900">
            Aritmetiksel, Karşılaştırma ve Mantıksal Operatörler
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Arithmetic Table */}
          <div className="overflow-x-auto rounded-lg border border-slate-200">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                  <th className="px-3 py-2 font-semibold">Operatör</th>
                  <th className="px-3 py-2 font-semibold">Görev</th>
                  <th className="px-3 py-2 font-semibold">Örnek (a=10, b=3)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  ['+', 'Toplama', '10 + 3 = 13'],
                  ['-', 'Çıkarma', '10 - 3 = 7'],
                  ['*', 'Çarpma', '10 * 3 = 30'],
                  ['/', 'Virgüllü bölme (float)', '10 / 2 = 5.0'],
                  ['//', 'Tam bölme (kesirsiz)', '10 // 3 = 3'],
                  ['%', 'Mod alma (kalan)', '10 % 3 = 1'],
                  ['**', 'Üs alma', '10 ** 3 = 1000'],
                ].map(([op, desc, ex]) => (
                  <tr key={op}>
                    <td className="px-3 py-1.5 font-mono font-bold text-sky-800">{op}</td>
                    <td className="px-3 py-1.5 text-slate-700">{desc}</td>
                    <td className="px-3 py-1.5 font-mono text-slate-600">{ex}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Comparison & Logical */}
          <div className="space-y-3 text-xs sm:text-sm">
            <div className="rounded-lg border border-slate-200 p-4 space-y-2">
              <h3 className="font-semibold text-slate-900">Karşılaştırma Operatörleri</h3>
              <div className="grid grid-cols-2 gap-1.5 font-mono text-xs text-slate-700">
                <span>== : Eşit mi?</span>
                <span>!= : Eşit değil mi?</span>
                <span>&gt; : Büyük mü?</span>
                <span>&gt;= : Büyük veya eşit mi?</span>
                <span>&lt; : Küçük mü?</span>
                <span>&lt;= : Küçük veya eşit mi?</span>
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 p-4 space-y-2">
              <h3 className="font-semibold text-slate-900">Mantıksal Operatörler</h3>
              <ul className="space-y-1.5 text-xs text-slate-700 leading-relaxed">
                <li>
                  <code className="font-mono font-bold text-sky-800">and</code>: İki koşul da{' '}
                  <strong>True</strong> ise sonuç <strong>True</strong> olur, diğer durumlarda{' '}
                  <strong>False</strong> döner.
                </li>
                <li>
                  <code className="font-mono font-bold text-sky-800">or</code>: Koşullardan en
                  az biri <strong>True</strong> ise <strong>True</strong>, ikisi de{' '}
                  <strong>False</strong> ise <strong>False</strong> olur (ör.{' '}
                  <code className="font-mono">10 == 5 or 7 == 8</code> →{' '}
                  <code className="font-mono">False</code>).
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: Koşul İfadeleri */}
      <section
        id="kosullar"
        className="scroll-mt-20 bg-white border border-slate-200 rounded-xl p-6 print:p-4 print:rounded-lg print-avoid-break space-y-4"
      >
        <div className="flex items-baseline gap-2.5 border-b border-slate-100 pb-3">
          <span className="font-mono text-xs font-semibold text-sky-700">05</span>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900">
            Koşul İfadeleri (if, elif, else)
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
          <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
            <ul className="space-y-1.5 list-disc list-inside">
              <li>
                Karar yapıları <code className="font-mono font-semibold text-slate-900">if</code>{' '}
                ile başlar; her koşul satırının sonuna iki nokta (
                <code className="font-mono font-semibold text-slate-900">:</code>) konur ve alt
                satır girintili (4 boşluk) yazılır.
              </li>
              <li>
                Ek koşullar için{' '}
                <code className="font-mono font-semibold text-slate-900">elif</code>, yukarıdaki
                koşulların hiçbiri sağlanmadığında çalışacak blok için{' '}
                <code className="font-mono font-semibold text-slate-900">else:</code> kullanılır.
              </li>
              <li>
                Sınavda en sık çıkan kalıplar: <strong>yaş / ehliyet / oy kullanma</strong> (
                <code className="font-mono text-xs">yas &gt;= 18</code>),{' '}
                <strong>parola kontrolü</strong>, <strong>hava sıcaklığı</strong>,{' '}
                <strong>not ortalaması</strong> ve <strong>bilet / kargo ücreti</strong>.
              </li>
            </ul>

            <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-3 flex items-start gap-2 text-xs text-amber-950 print:bg-white print:border-slate-300">
              <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5 print:text-slate-700" />
              <span>
                <strong>Sıra Tuzağı:</strong> <code className="font-mono">if / elif</code>{' '}
                zincirinde ilk doğru koşul çalışır ve diğerlerine hiç bakılmaz! Örneğin{' '}
                <code className="font-mono">if ucret &gt; 500:</code> üstteyse{' '}
                <code className="font-mono">1200</code> değeri için alttaki{' '}
                <code className="font-mono">elif ucret &gt; 1000:</code> satırı çalışmaz.
              </span>
            </div>
          </div>

          <div className="space-y-3">
            <CodeBlock
              compact
              code={`ortalama = int(input("Ortalama: "))\nif ortalama < 50:\n    print("Kaldı")\nelif ortalama < 70:\n    print("Düz geçti")\nelif ortalama < 85:\n    print("Teşekkür aldı")\nelse:\n    print("Takdir aldı")`}
            />
          </div>
        </div>
      </section>

      {/* SECTION 6: for Döngüsü ve range() */}
      <section
        id="for-dongusu"
        className="scroll-mt-20 bg-white border border-slate-200 rounded-xl p-6 print:p-4 print:rounded-lg print-avoid-break space-y-4"
      >
        <div className="flex items-baseline gap-2.5 border-b border-slate-100 pb-3">
          <span className="font-mono text-xs font-semibold text-sky-700">06</span>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900">
            for Döngüsü ve range() Fonksiyonu
          </h2>
        </div>

        <p className="text-sm text-slate-700 leading-relaxed">
          <code className="font-mono font-semibold text-slate-900">for</code> döngüsü, bir kod
          bloğunu belirli sayıda veya bir metin/dizi elemanları boyunca tekrarlamak için
          kullanılır. <code className="font-mono font-semibold text-slate-900">range()</code>{' '}
          fonksiyonunda <strong>bitiş değeri her zaman hariçtir</strong>.
        </p>

        <div className="overflow-x-auto rounded-lg border border-slate-200">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                <th className="px-3 py-2 font-semibold">Kullanım</th>
                <th className="px-3 py-2 font-semibold">Açıklama</th>
                <th className="px-3 py-2 font-semibold">Ürettiği Sayılar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="px-3 py-2 font-mono font-semibold text-sky-800">range(5)</td>
                <td className="px-3 py-2 text-slate-700">
                  Tek parametre: <strong>0’dan başlar</strong>, 5’e kadar (5 kez)
                </td>
                <td className="px-3 py-2 font-mono text-slate-600">0, 1, 2, 3, 4</td>
              </tr>
              <tr>
                <td className="px-3 py-2 font-mono font-semibold text-sky-800">range(5, 10)</td>
                <td className="px-3 py-2 text-slate-700">
                  İki parametre: <strong>başlangıç</strong> ve <strong>bitiş</strong>
                </td>
                <td className="px-3 py-2 font-mono text-slate-600">5, 6, 7, 8, 9</td>
              </tr>
              <tr>
                <td className="px-3 py-2 font-mono font-semibold text-sky-800">
                  range(0, 100, 4)
                </td>
                <td className="px-3 py-2 text-slate-700">
                  Üç parametre: başlangıç, bitiş, <strong>artış (4’ün katları)</strong>
                </td>
                <td className="px-3 py-2 font-mono text-slate-600">0, 4, 8, ..., 96</td>
              </tr>
              <tr>
                <td className="px-3 py-2 font-mono font-semibold text-sky-800">
                  range(1, 100, 2)
                </td>
                <td className="px-3 py-2 text-slate-700">1 ile 100 arası tek sayılar</td>
                <td className="px-3 py-2 font-mono text-slate-600">1, 3, 5, ..., 99</td>
              </tr>
              <tr>
                <td className="px-3 py-2 font-mono font-semibold text-sky-800">
                  range(300, 0, -1)
                </td>
                <td className="px-3 py-2 text-slate-700">
                  Negatif artış: 300’den 1’e geriye sayma
                </td>
                <td className="px-3 py-2 font-mono text-slate-600">300, 299, ..., 1</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <span className="text-xs font-semibold text-slate-700 block">
              Metin karakterlerini tek tek yazdırma
            </span>
            <CodeBlock
              compact
              code={`for harf in "dede":\n    print(harf)\n# Çıktı: alt alta d, e, d, e`}
            />
          </div>
          <div className="space-y-1.5">
            <span className="text-xs font-semibold text-slate-700 block">
              1’den 100’e kadar sayıların toplamı
            </span>
            <CodeBlock
              compact
              code={`toplam = 0\nfor k in range(1, 101, 1):\n    toplam += k\nprint(toplam)`}
            />
          </div>
        </div>
      </section>

      {/* SECTION 7: while Döngüsü */}
      <section
        id="while-dongusu"
        className="scroll-mt-20 bg-white border border-slate-200 rounded-xl p-6 print:p-4 print:rounded-lg print-avoid-break space-y-4"
      >
        <div className="flex items-baseline gap-2.5 border-b border-slate-100 pb-3">
          <span className="font-mono text-xs font-semibold text-sky-700">07</span>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900">
            while Döngüsü ve 4 Klasik Sınav Kalıbı
          </h2>
        </div>

        <p className="text-sm text-slate-700 leading-relaxed">
          <code className="font-mono font-semibold text-slate-900">while</code> döngüsü,
          verilen koşul <strong>True</strong> olduğu sürece çalışır. Sayaç artırılmazsa veya{' '}
          <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">
            while True:
          </code>{' '}
          yazılırsa döngü durdurulana kadar <strong>sonsuz kez</strong> tekrarlanır.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <span className="text-xs font-semibold text-slate-800 block">
              1. 1–100 arası çift sayıları yazdırma
            </span>
            <CodeBlock
              compact
              code={`k = 2\nwhile k <= 100:\n    print(k)\n    k += 2`}
            />
          </div>

          <div className="space-y-1.5">
            <span className="text-xs font-semibold text-slate-800 block">
              2. Klavyeden girilen 5 sayıyı toplama
            </span>
            <CodeBlock
              compact
              code={`k = 0\ntoplam = 0\nwhile k < 5:\n    sayi = int(input("Sayı: "))\n    toplam += sayi\n    k += 1\nprint(toplam)`}
            />
          </div>

          <div className="space-y-1.5">
            <span className="text-xs font-semibold text-slate-800 block">
              3. 0 girilene kadar sayıları toplama
            </span>
            <CodeBlock
              compact
              code={`toplam = 0\nsayi = int(input("Sayı: "))\nwhile sayi != 0:\n    toplam += sayi\n    sayi = int(input("Sayı: "))\nprint(toplam)`}
            />
          </div>

          <div className="space-y-1.5">
            <span className="text-xs font-semibold text-slate-800 block">
              4. Doğru parola girilene kadar sorma
            </span>
            <CodeBlock
              compact
              code={`parola = int(input("Parola: "))\nwhile parola != 1234:\n    print("Hatalı parola")\n    parola = int(input("Parola: "))\nprint("Giriş başarılı")`}
            />
          </div>
        </div>
      </section>

      {/* Bottom Action Bar (Screen only) */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 no-print">
        <p className="text-xs text-slate-500">
          İpucu: PDF kaydetmek için yazdır penceresinde hedef olarak{' '}
          <strong className="text-slate-700">“PDF olarak kaydet”</strong> seçeneğini seçin.
        </p>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handlePrintPdf}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-medium transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4 text-slate-500" />
            <span>PDF Olarak Kaydet</span>
          </button>
          <button
            type="button"
            onClick={onStartQuiz}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
          >
            <span>Sınav Girişine Dön</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
