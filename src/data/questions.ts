export type ClassId = '10/C' | '10/A' | '10/D' | '10/G' | '10/B' | '10/F';

export type QuestionCategory =
  | 'Döngüler'
  | 'Koşul İfadeleri'
  | 'Temel Girdi/Çıktı ve Operatörler'
  | 'Temel Girdi/Çıktı ve Bilişim';

export interface QuizQuestion {
  id: number;
  author: string;
  category: QuestionCategory;
  prompt: string;
  code?: string;
  options: string[];
  correctIndex: number;
  isCodeOptions?: boolean;
  explanation: string;
}

export interface ClassMeta {
  id: ClassId;
  label: string;
  subtitle: string;
  categories: QuestionCategory[];
}

export const CLASS_LIST: ClassMeta[] = [
  {
    id: '10/C',
    label: '10/C Sınıfı',
    subtitle: '27 Soru · Koşullar, Döngüler ve Temel Python',
    categories: ['Koşul İfadeleri', 'Döngüler', 'Temel Girdi/Çıktı ve Operatörler'],
  },
  {
    id: '10/A',
    label: '10/A Sınıfı',
    subtitle: '24 Soru · Döngüler, Koşullar ve Temel Python',
    categories: ['Döngüler', 'Koşul İfadeleri', 'Temel Girdi/Çıktı ve Operatörler'],
  },
  {
    id: '10/D',
    label: '10/D Sınıfı',
    subtitle: '24 Soru · Döngüler, Koşullar ve Temel Python',
    categories: ['Döngüler', 'Koşul İfadeleri', 'Temel Girdi/Çıktı ve Operatörler'],
  },
  {
    id: '10/G',
    label: '10/G Sınıfı',
    subtitle: '36 Soru · Koşullar, Döngüler ve Temel Operatörler',
    categories: ['Koşul İfadeleri', 'Döngüler', 'Temel Girdi/Çıktı ve Operatörler'],
  },
  {
    id: '10/B',
    label: '10/B Sınıfı',
    subtitle: '33 Soru · Koşullar, Döngüler ve Temel Bilişim',
    categories: ['Koşul İfadeleri', 'Döngüler', 'Temel Girdi/Çıktı ve Bilişim'],
  },
  {
    id: '10/F',
    label: '10/F Sınıfı',
    subtitle: '33 Soru · Döngüler, Koşullar ve Temel Python',
    categories: ['Döngüler', 'Koşul İfadeleri', 'Temel Girdi/Çıktı ve Operatörler'],
  },
];

export const QUESTIONS_10F: QuizQuestion[] = [
  {
    id: 1,
    author: 'Hüseyin Gedik (10/F 874)',
    category: 'Döngüler',
    prompt:
      'Python’da range() fonksiyonu 2 sayıdan oluşuyorsa bu değerler sırasıyla neyi ifade eder?',
    code: 'range(baslangic, bitis)',
    options: [
      'Başlangıç ve artış miktarı',
      'Başlangıç ve bitiş',
      'Bitiş ve artış miktarı',
      'Toplam ve ortalama',
    ],
    correctIndex: 1,
    explanation:
      'range(a, b) iki parametre aldığında ilk değer başlangıç (dahil), ikinci değer ise bitiş (hariç) değeridir.',
  },
  {
    id: 2,
    author: 'Hüseyin Gedik (10/F 874)',
    category: 'Döngüler',
    prompt: 'Aşağıdaki Python kodu çalıştırıldığında ne yapar?',
    code: 'for k in range(0, 100, 2):\n    print(k)',
    options: [
      '0’dan 100’e kadar olan çift sayıları ekrana yazar',
      '1’den 100’e kadar olan tek sayıları ekrana yazar',
      '0’dan 100’e kadar tüm sayıları tek tek yazar',
      'Sadece 0, 100 ve 2 sayılarını ekrana yazar',
    ],
    correctIndex: 0,
    explanation:
      '0’dan başlayıp 2’şer artarak 100’e kadar (100 hariç) ilerlediği için 0, 2, 4, ..., 98 çift sayılarını ekrana yazdırır.',
  },
  {
    id: 3,
    author: 'Hüseyin Gedik (10/F 874)',
    category: 'Döngüler',
    prompt: 'Ekrana while döngüsü ile 10 defa "Merhaba" yazdıracak doğru kod hangisidir?',
    options: [
      'k = 10\nwhile k < 10:\n    print("Merhaba")\n    k += 1',
      'k = 0\nwhile k > 10:\n    print("Merhaba")\n    k += 1',
      'k = 0\nwhile k < 10:\n    print("Merhaba")\n    k += 1',
      'while k in range(10):\n    print("Merhaba")',
    ],
    correctIndex: 2,
    isCodeOptions: true,
    explanation:
      'k = 0 ile başlanıp k < 10 koşulu sağlanırken her adımda k += 1 ile sayaç artırıldığında tam 10 kez "Merhaba" yazdırılır.',
  },
  {
    id: 4,
    author: 'Kerem Talha Temur',
    category: 'Koşul İfadeleri',
    prompt:
      'Aşağıdaki kodda ortalaması 50’nin altında olan öğrenci için boş bırakılan yere hangisi gelmelidir?',
    code: 'if ortalama < 50:\n    print(.......)',
    options: ['"geçti"', '"takdir aldı"', '"teşekkür aldı"', '"kaldı"'],
    correctIndex: 3,
    isCodeOptions: true,
    explanation:
      'Ortalama 50’den küçük olduğunda öğrencinin dersten kaldığını belirtmek için print("kaldı") yazılır.',
  },
  {
    id: 5,
    author: 'Kerem Talha Temur',
    category: 'Temel Girdi/Çıktı ve Operatörler',
    prompt:
      'Verilen değişken değerlerine göre sırasıyla a * b + c, c % d, b ** a ve d == a işlemlerinin sonuçları nedir?',
    code: 'a = 5\nb = 3\nc = 10\nd = 7\n\n# İşlemler:\n# 1) a * b + c\n# 2) c % d\n# 3) b ** a\n# 4) d == a',
    options: [
      '25, 3, 243, False',
      '25, 1, 15, False',
      '40, 3, 243, True',
      '18, 3, 125, False',
    ],
    correctIndex: 0,
    explanation:
      'a*b+c = 25; c%d = 3; b**a = 243; d==a = False.',
  },
  {
    id: 6,
    author: 'Kerem Talha Temur',
    category: 'Koşul İfadeleri',
    prompt:
      'Kullanıcıdan sıcaklık derecesi alındıktan sonra bu değeri koşula göre kontrol eden doğru yapı hangisidir?',
    code: 'derece = int(input("sıcaklık derecesini giriniz."))',
    options: [
      'for derece < 0:\n    print("hava çok soğuk.")',
      'if derece < 0:\n    print("hava çok soğuk.")\nif derece > 0 and derece < 20:\n    print("hava ılık.")',
      'while derece = 0:\n    print("hava çok soğuk.")',
      'print(if derece < 0: "hava çok soğuk.")',
    ],
    correctIndex: 1,
    isCodeOptions: true,
    explanation:
      'Sayısal bir koşulu kontrol etmek için if anahtar kelimesi ve ardından karşılaştırma operatörü (<, >, and) kullanılır.',
  },
  {
    id: 7,
    author: 'Aras (10/F)',
    category: 'Döngüler',
    prompt: '1’den 100’e kadar olan tek sayıları for döngüsüyle ekrana yazdıran doğru kod hangisidir?',
    options: [
      'for k in range(0, 100, 2):\n    print(k)',
      'for k in range(1, 100, 1):\n    print(k)',
      'for k in range(1, 100, 2):\n    print(k)',
      'for k in range(100, 1, 2):\n    print(k)',
    ],
    correctIndex: 2,
    isCodeOptions: true,
    explanation:
      '1’den başlayıp 2’şer artırarak ilerleyen range(1, 100, 2) ifadesi 1, 3, 5, ..., 99 tek sayılarını üretir.',
  },
  {
    id: 8,
    author: 'Aras (10/F)',
    category: 'Temel Girdi/Çıktı ve Operatörler',
    prompt:
      'Kullanıcıdan yaş bilgisini alıp tam sayıya çeviren ve ekrana yazdıran doğru program hangisidir?',
    options: [
      'yas = print("yaşınızı giriniz")\nsonuc = str(yas)\ninput(sonuc)',
      'yas = int("yaşınızı giriniz")\nprint(yas)',
      'input = yas("yaşınızı giriniz")\nprint(int)',
      'yas = input("yaşınızı giriniz")\nsonuc = int(yas)\nprint(sonuc)',
    ],
    correctIndex: 3,
    isCodeOptions: true,
    explanation:
      'Önce input() ile kullanıcıdan metin olarak veri alınır, int() ile tam sayıya dönüştürülür ve print() ile ekrana yazdırılır.',
  },
  {
    id: 9,
    author: 'Aras (10/F)',
    category: 'Döngüler',
    prompt: 'while döngüsünün koşul kısmına ............ yazarak sonsuz döngü elde ederiz.',
    code: 'while ............:\n    print("Döngü devam ediyor")',
    options: ['True', 'False', '0', 'break'],
    correctIndex: 0,
    isCodeOptions: true,
    explanation:
      'while True: koşulu her zaman doğru kalacağı için döngü dışarıdan kesilene (break) kadar sonsuz kez çalışır.',
  },
  {
    id: 10,
    author: 'Hazal / Azra',
    category: 'Temel Girdi/Çıktı ve Operatörler',
    prompt:
      'Aşağıdaki yaşa göre ücret hesaplayan kodda noktalı bölüme hangi fonksiyon yazılmalıdır?',
    code: 'yas = int(..............("yasınızı giriniz"))\nif yas <= 18 and yas > 0:\n    print("ücret 100 tl")\nelif yas <= 50:\n    print("ücret 300 tl")\nelif yas > 50:\n    print("ücret 200 tl")\nelse:\n    print("hatalı giriş yaptınız")',
    options: ['print', 'input', 'range', 'while'],
    correctIndex: 1,
    isCodeOptions: true,
    explanation:
      'Kullanıcıdan yaş bilgisini almak için int() fonksiyonunun içine input("yasınızı giriniz") yazılır.',
  },
  {
    id: 11,
    author: 'Hazal / Azra',
    category: 'Temel Girdi/Çıktı ve Operatörler',
    prompt:
      'Cumhuriyetin kuruluşu üzerinden kaç yıl geçtiğini hesaplayan bu kodda kullanıcı 2026 girdiğinde ekranda ne görünür?',
    code: "yil = input('yılı giriniz')\nsonuc = int(yil) - 1923\nprint(sonuc, 'yıl geçmiştir')",
    options: [
      '100 yıl geçmiştir',
      '1923 yıl geçmiştir',
      '103 yıl geçmiştir',
      '2026 yıl geçmiştir',
    ],
    correctIndex: 2,
    explanation: '2026 - 1923 = 103 olduğundan ekrana "103 yıl geçmiştir" yazdırılır.',
  },
  {
    id: 12,
    author: 'Hazal / Azra',
    category: 'Temel Girdi/Çıktı ve Operatörler',
    prompt: 'Ekrana "merhaba dünya" yazdırmak için print komutundaki boşluğa hangisi yazılır?',
    code: 'print(".............................")',
    options: ['input()', 'range(10)', 'int(merhaba)', 'merhaba dünya'],
    correctIndex: 3,
    isCodeOptions: true,
    explanation:
      'Tırnak işaretlerinin içine yazılan metin (string) print() fonksiyonu tarafından doğrudan ekrana basılır.',
  },
  {
    id: 13,
    author: 'Ali Altun, Eyüb Kerem Kopan',
    category: 'Koşul İfadeleri',
    prompt: 'Aşağıdaki kod çalıştırıldığında ekrana ne yazdırılır?',
    code: 'yas = 15\nif yas >= 18:\n    print("Ehliyet alabilirsin")\nelse:\n    print("Ehliyet alamazsın")',
    options: [
      'Ehliyet alamazsın',
      'Ehliyet alabilirsin',
      '15',
      'Program hata verir',
    ],
    correctIndex: 0,
    explanation:
      'yas değeri 15 olduğu için yas >= 18 koşulu False döner ve else bloğundaki "Ehliyet alamazsın" ifadesi çalışır.',
  },
  {
    id: 14,
    author: 'Ali Altun, Eyüb Kerem Kopan',
    category: 'Temel Girdi/Çıktı ve Operatörler',
    prompt:
      'Python programlama dilinde kullanıcıdan klavye yoluyla veri (girdi) almak için hangi fonksiyon kullanılır?',
    options: ['print()', 'input()', 'len()', 'type()'],
    correctIndex: 1,
    isCodeOptions: true,
    explanation: 'Python’da kullanıcıdan klavye girdisi almak için input() fonksiyonu kullanılır.',
  },
  {
    id: 15,
    author: 'Ali Altun, Eyüb Kerem Kopan',
    category: 'Döngüler',
    prompt: 'Aşağıdaki Python kodunun ekran çıktısı nedir?',
    code: 'sayac = 1\nwhile sayac <= 3:\n    print(sayac)\n    sayac = sayac + 1',
    options: [
      '1, 2 (alt alta)',
      '0, 1, 2, 3 (alt alta)',
      '1, 2, 3 (alt alta)',
      '3, 2, 1 (alt alta)',
    ],
    correctIndex: 2,
    explanation:
      'sayac 1’den başlar; 1, 2 ve 3 değerlerinde sayac <= 3 koşulu sağlandığı için bu üç sayı alt alta yazdırılır.',
  },
  {
    id: 16,
    author: 'Alya Kaplan, Simla Paycu',
    category: 'Temel Girdi/Çıktı ve Operatörler',
    prompt: 'Aşağıdaki programda kullanıcı yıl olarak 1923 girdiğinde ekran çıktısı ne olur?',
    code: 'yil = input("yılı giriniz")\nsonuc = int(yil) - 1923\nprint(sonuc, "yıl geçmiştir")',
    options: [
      '1 yıl geçmiştir',
      '1923 yıl geçmiştir',
      '-1923 yıl geçmiştir',
      '0 yıl geçmiştir',
    ],
    correctIndex: 3,
    explanation: '1923 - 1923 = 0 olduğundan ekrana "0 yıl geçmiştir" yazdırılır.',
  },
  {
    id: 17,
    author: 'Alya Kaplan, Simla Paycu',
    category: 'Koşul İfadeleri',
    prompt: 'Yaş grubunu belirleyen aşağıdaki kodda ..... yazan boşluğa hangi fonksiyon yazılacaktır?',
    code: 'yas = int(.....("yasınızı giriniz"))\nif yas < 7:\n    print("çocuk")\nif yas > 7 and yas < 18:\n    print("genç")\nif yas > 18 and yas < 60:\n    print("yetişkin")',
    options: ['input', 'print', 'float', 'elif'],
    correctIndex: 0,
    isCodeOptions: true,
    explanation:
      'Kullanıcıdan yaş bilgisini istemek için input fonksiyonu kullanılır; ardından int() ile sayıya çevrilir.',
  },
  {
    id: 18,
    author: 'Alya Kaplan, Simla Paycu',
    category: 'Döngüler',
    prompt:
      'Metinsel ifadenin karakterlerini for döngüsü ile tek tek ekrana yazan bu kodun çıktısı nedir?',
    code: 'for harfler in "hamza":\n    print(harfler)',
    options: [
      'Tek satırda: hamza',
      'Alt alta: h, a, m, z, a',
      'Sadece 5 sayısı',
      'Alt alta: a, z, m, a, h',
    ],
    correctIndex: 1,
    explanation:
      'for döngüsü metin (string) üzerinde gezerken her turda bir karakter alır ve print() her karakteri yeni satıra yazar.',
  },
  {
    id: 19,
    author: 'Gökçe',
    category: 'Döngüler',
    prompt: '1’den 100’e kadar (100 dahil) tüm sayıları while döngüsüyle ekrana yazdıran kod hangisidir?',
    options: [
      'k = 1\nwhile k < 100:\n    print(k)\n    k += 1',
      'k = 100\nwhile k < 101:\n    print(k)\n    k += 1',
      'k = 1\nwhile k < 101:\n    print(k)\n    k += 1',
      'k = 1\nwhile k > 101:\n    print(k)\n    k -= 1',
    ],
    correctIndex: 2,
    isCodeOptions: true,
    explanation:
      'k = 1 ile başlayıp k < 101 (veya k <= 100) koşulu ile 1’er artırıldığında 1’den 100’e kadar tüm sayılar yazdırılır.',
  },
  {
    id: 20,
    author: 'Gökçe',
    category: 'Temel Girdi/Çıktı ve Operatörler',
    prompt:
      'Aşağıdakilerden hangisi en çok kullanılan Python IDE ve kod geliştirme ortamları arasında yer alır?',
    options: [
      'Microsoft Word, PowerPoint, Paint, Not Defteri',
      'Photoshop, Illustrator, Premiere Pro, After Effects',
      'Chrome, Safari, Firefox, Opera',
      'Visual Studio Code, Microsoft Visual Studio, IntelliJ IDEA, Cursor, Eclipse',
    ],
    correctIndex: 3,
    explanation:
      'Visual Studio Code, PyCharm, IntelliJ IDEA, Cursor, Visual Studio ve Eclipse yazılım geliştirme için kullanılan başlıca IDE/editörlerdir.',
  },
  {
    id: 21,
    author: 'Gökçe',
    category: 'Koşul İfadeleri',
    prompt:
      'Sıcaklık değerine göre ekranda "hava çok soğuk", "hava çok ılık" veya "hava çok sıcak" yazdıran programın doğru devamı hangisidir?',
    code: 'if derece < 0:\n    ...',
    options: [
      '    print("hava çok soğuk")\nif derece > 0 and derece < 20:\n    print("hava çok ılık")\nif derece > 20:\n    print("hava çok sıcak")',
      '    input("hava çok soğuk")\nfor derece > 0:\n    print("hava çok ılık")',
      '    print("hava çok sıcak")\nif derece > 20:\n    print("hava çok soğuk")',
      '    while derece < 0:\n        print("hava çok soğuk")',
    ],
    correctIndex: 0,
    isCodeOptions: true,
    explanation:
      '0’dan küçükse "hava çok soğuk", 0 ile 20 arasındaysa "hava çok ılık", 20’den büyükse "hava çok sıcak" yazdırılır.',
  },
  {
    id: 22,
    author: 'Eren',
    category: 'Döngüler',
    prompt: 'Aşağıdaki for döngüsü çalıştırıldığında ekrana hangi sayılar alt alta yazdırılır?',
    code: 'for k in "2468":\n    print(int(k))',
    options: ['1, 3, 5, 7, 9', '2, 4, 6, 8', '2468', '1, 2, 3, 4'],
    correctIndex: 1,
    explanation:
      'Döngü "2468" metnindeki her karakteri tek tek tam sayıya çevirerek alt alta 2, 4, 6 ve 8 sayılarını yazdırır.',
  },
  {
    id: 23,
    author: 'Eren',
    category: 'Döngüler',
    prompt:
      '0’dan 9’a kadar sayıları ekrana yazdıran aşağıdaki range() kullanımlarından hangisi diğerlerinden FARKLI bir çıktı verir?',
    options: [
      'for k in range(10):\n    print(k)',
      'for k in range(0, 10):\n    print(k)',
      'for k in range(1, 10, 2):\n    print(k)',
      'for k in range(0, 10, 1):\n    print(k)',
    ],
    correctIndex: 2,
    isCodeOptions: true,
    explanation:
      'range(10), range(0, 10) ve range(0, 10, 1) aynı şekilde 0’dan 9’a kadar tüm sayıları üretir. range(1, 10, 2) ise sadece 1, 3, 5, 7, 9 tek sayılarını üretir.',
  },
  {
    id: 24,
    author: 'Eren',
    category: 'Döngüler',
    prompt: 'Klavyeden girilen 5 sayıyı toplayıp sonucu ekrana yazdıran doğru while döngüsü hangisidir?',
    options: [
      'k = 1\ntoplam = 0\nwhile k < 5:\n    k += 1\n    sayi = int(input("sayıyı giriniz"))\n    toplam += sayi\nprint(toplam)',
      'k = 1\nwhile k < 6:\n    toplam = 0\n    k += 1\n    sayi = int(input("sayıyı giriniz"))\n    toplam += sayi\nprint(toplam)',
      'k = 1\ntoplam = 0\nwhile k < 6:\n    sayi = int(input("sayıyı giriniz"))\n    print(toplam)',
      'k = 1\ntoplam = 0\nwhile k < 6:\n    k += 1\n    sayi = int(input("sayıyı giriniz"))\n    toplam += sayi\nprint(toplam)',
    ],
    correctIndex: 3,
    isCodeOptions: true,
    explanation:
      'k=1’den başlayıp k<6 koşuluyla dönüldüğünde döngü 5 kez (1, 2, 3, 4, 5) çalışır ve her girilen sayı toplam değişkenine eklenir.',
  },
  {
    id: 25,
    author: 'Arda Alp, Cesur Yabaş',
    category: 'Koşul İfadeleri',
    prompt:
      'Aşağıdaki koşulun olumsuz durumunu (ortalama 50’den küçükse "kaldı" yazdırma) hangi kod ifade eder?',
    code: 'if ortalama > 50:\n    print("geçti")',
    options: [
      'if ortalama < 50:\n    print("kaldı")',
      'if ortalama > 50:\n    print("kaldı")',
      'while ortalama < 50:\n    print("kaldı")',
      'for ortalama < 50:\n    print("kaldı")',
    ],
    correctIndex: 0,
    isCodeOptions: true,
    explanation:
      'Ortalama 50’den küçükse (ortalama < 50) koşulu ile öğrencinin kaldığı ekrana yazdırılır.',
  },
  {
    id: 26,
    author: 'Arda Alp, Cesur Yabaş',
    category: 'Koşul İfadeleri',
    prompt: 'Aşağıdaki kodda noktalı boşluklara hangi komut gelmelidir?',
    code: 'yas = int(input("yaşını giriniz"))\nif yas < 7:\n    ..........("çocuk")\nif yas > 7 and yas < 18:\n    ..........("genç")',
    options: ['input', 'print', 'elif', 'range'],
    correctIndex: 1,
    isCodeOptions: true,
    explanation:
      'Ekrana "çocuk" ve "genç" metinlerini yazdırmak için print() fonksiyonu kullanılır.',
  },
  {
    id: 27,
    author: 'Arda Alp, Cesur Yabaş',
    category: 'Temel Girdi/Çıktı ve Operatörler',
    prompt:
      'Kullanıcının girdiği iki sınav notunun ortalamasını ekrana yazdırmak için boş satır nasıl tamamlanır?',
    code: 'sinavnotu1 = input("birinci notu gir")\nsinavnotu2 = input("ikinci notu gir")\ntoplam = int(sinavnotu1) + int(sinavnotu2)\n.......................................',
    options: [
      'print(toplam * 2)',
      'print(toplam - 2)',
      'print(toplam / 2)',
      'input(toplam / 2)',
    ],
    correctIndex: 2,
    isCodeOptions: true,
    explanation:
      'İki sınav notunun ortalaması, notların toplamının 2’ye bölünmesiyle bulunur: print(toplam / 2).',
  },
  {
    id: 28,
    author: 'Hanife Ela Zeynep',
    category: 'Koşul İfadeleri',
    prompt:
      'Yaş aralıklarını sıralı biçimde tamamlayan aşağıdaki kodda boşluklara sırasıyla hangileri gelmelidir?',
    code: 'yas = int(input("yaşınızı giriniz"))\nif yas >= 7 and yas <= 15:\n    print("çocuk")\nif yas >= ....... and yas <= .......:\n    print(".........")\nif yas >= 26 and yas <= 35:\n    print("yetişkin")\nif yas >= 36 and yas <= 80:\n    print("yaşlı")',
    options: ['10, 20, bebek', '30, 40, genç', '26, 35, çocuk', '16, 25, genç'],
    correctIndex: 3,
    explanation:
      '7–15 çocuk ve 26–35 yetişkin aralıkları arasındaki boş dilim 16–25 aralığı olup "genç" kategorisine karşılık gelir.',
  },
  {
    id: 29,
    author: 'Hanife Ela Zeynep',
    category: 'Koşul İfadeleri',
    prompt:
      'Sıcaklık 0 ile 20 derece arasındayken ekrana yazılacak uygun ifade aşağıdakilerden hangisidir?',
    code: 'derece = int(input("sıcaklık derecesini giriniz"))\nif derece < 0:\n    print("hava çok soğuk")\nif derece > 0 and derece < 20:\n    print("..............")\nif derece > 25:\n    print("hava çok sıcak")',
    options: ['hava ılık', 'hava dondurucu', 'hava çok sıcak', 'hava karlı'],
    correctIndex: 0,
    explanation:
      '0’dan küçük değerler için "hava çok soğuk", 25’ten büyük değerler için "hava çok sıcak" yazıldığına göre 0–20 aralığı "hava ılık" olmalıdır.',
  },
  {
    id: 30,
    author: 'Hanife Ela Zeynep',
    category: 'Temel Girdi/Çıktı ve Operatörler',
    prompt: 'Aşağıdaki Python kodu çalıştırıldığında ekranda ne görünür?',
    code: 'a = 10\nb = 3\nprint("toplam", a + b)',
    options: ['toplam 103', 'toplam 13', 'toplam 7', 'toplam 30'],
    correctIndex: 1,
    explanation:
      'a + b işlemi 10 + 3 = 13 sonucunu üretir. print() araya bir boşluk koyarak "toplam 13" yazar.',
  },
  {
    id: 31,
    author: 'Tuğba Tusem',
    category: 'Temel Girdi/Çıktı ve Operatörler',
    prompt:
      'Yukarıdaki koda göre kullanıcı yılı 2026 girdiğinde ekrana tam olarak ne yazdırılır?',
    code: 'yil = input(\'yılı giriniz\')\nsonuç = int(yil) - 1923\nprint(sonuç, "yilgeçmiştir")',
    options: [
      '2026 yilgeçmiştir',
      '1923 yilgeçmiştir',
      '103 yilgeçmiştir',
      '100 yilgeçmiştir',
    ],
    correctIndex: 2,
    explanation:
      '2026 - 1923 = 103 hesaplanır ve print() fonksiyonu iki değeri boşlukla ayırarak "103 yilgeçmiştir" çıktısını verir.',
  },
  {
    id: 32,
    author: 'Tuğba Tusem',
    category: 'Koşul İfadeleri',
    prompt: 'Aşağıdaki koda göre ortalaması 55 olan bir öğrenci ekranda ne görür?',
    code: 'ortalama = int(input("ortalama değerini giriniz "))\nif ortalama < 50:\n    print(\'kaldı\')\nif ortalama > 50 and ortalama < 85:\n    print(\'geçti\')\nif ortalama > 75 and ortalama < 85:\n    print("teşekkür aldı")\n    if ortalama > 85:\n        print("takdir aldı")',
    options: ['kaldı', 'teşekkür aldı', 'takdir aldı', 'geçti'],
    correctIndex: 3,
    explanation:
      '55 sayısı 50’den büyük ve 85’ten küçük olduğu için yalnızca ikinci if koşulu sağlanır ve ekranda "geçti" görünür.',
  },
  {
    id: 33,
    author: 'Tuğba Tusem',
    category: 'Döngüler',
    prompt:
      '1’den 10’a kadar olan çift sayıları hedefleyen bu sorunun cevabı hangi seçenekte doğru verilmiştir?',
    code: "# for döngüsü ile 1'den 10'a kadar çift sayıları ekrana yazma\nfor sayilar in range(2, 11, 2):\n    print(sayilar)",
    options: ['2, 4, 6, 8, 10', '1, 3, 5, 7, 9', '0, 1, 2, 3, 4', '2, 4, 6, 8'],
    correctIndex: 0,
    explanation:
      '1’den 10’a kadar (10 dahil) çift sayılar 2, 4, 6, 8 ve 10’dur.',
  },
];

export const QUESTIONS_10B: QuizQuestion[] = [
  {
    id: 1,
    author: 'Zeynep Gülen (10/B 1248)',
    category: 'Temel Girdi/Çıktı ve Bilişim',
    prompt: 'Bilgisayarın temel donanım birimlerine aşağıdakilerden hangisi 3 doğru örnektir?',
    options: [
      'Windows, Word, Chrome',
      'İşlemci (CPU), Anakart, Bellek (RAM)',
      'Python, Java, C++',
      'E-posta, Sosyal Medya, Bulut Depolama',
    ],
    correctIndex: 1,
    explanation:
      'Donanım, bilgisayarın fiziksel parçalarıdır. İşlemci (CPU), anakart, RAM, sabit disk (SSD/HDD) ve ekran kartı temel donanım birimleridir.',
  },
  {
    id: 2,
    author: 'Zeynep Gülen (10/B 1248)',
    category: 'Temel Girdi/Çıktı ve Bilişim',
    prompt: 'Yazılım nedir ve temel yazılım türlerinden iki tanesi hangileridir?',
    options: [
      'Donanımı yöneten ve görevleri yerine getiren programlardır; Sistem Yazılımları ve Uygulama Yazılımları',
      'Bilgisayarın kablolarıdır; Klavye ve Fare',
      'Sadece internet tarayıcılarıdır; Modem ve Router',
      'Elektrik güç kaynaklarıdır; Anakart ve Ekran Kartı',
    ],
    correctIndex: 0,
    explanation:
      'Yazılım, donanımın çalışmasını sağlayan kod ve programlar bütünüdür. Başlıca iki türü sistem yazılımları (işletim sistemleri vb.) ve uygulama yazılımlarıdır.',
  },
  {
    id: 3,
    author: 'Zeynep Gülen (10/B 1248)',
    category: 'Temel Girdi/Çıktı ve Bilişim',
    prompt:
      'İnternet güvenliği nedir ve internette güvenli kalmak için aşağıdakilerden hangisine dikkat edilmelidir?',
    options: [
      'Tüm hesaplarda aynı kolay parolayı kullanmak',
      'Bilinmeyen kaynaklardan gelen bağlantılara hemen tıklamak',
      'Kişisel verileri tehditlerden korumak için güçlü parola kullanmak, şüpheli bağlantılardan kaçınmak ve güncellemeleri yapmak',
      'Kişisel bilgileri herkesle açık şekilde paylaşmak',
    ],
    correctIndex: 2,
    explanation:
      'İnternet güvenliği; kişisel bilgi ve cihazları çevrimiçi tehditlerden korumaktır. Güçlü parolalar, iki faktörlü doğrulama ve güvenilir siteler kullanmak temel önlemlerdir.',
  },
  {
    id: 4,
    author: 'Caner Koçer',
    category: 'Koşul İfadeleri',
    prompt:
      'Sipariş tutarına göre kargo ücretini hesaplayan bu kodda kullanıcı 750 TL girdiğinde ekrana ne yazdırılır?',
    code: "ucret = int(input('ücreti giriniz'))\nif ucret > 1000:\n    kargo_ucreti = 0\nelif ucret >= 500:\n    kargo_ucreti = 50\nelif ucret > 0:\n    kargo_ucreti = 100\nelse:\n    print(\"Geçersiz sipariş tutarı girdiniz.\")\n    exit()\n\ntoplam_tutar = ucret + kargo_ucreti\nif kargo_ucreti == 0:\n    print(\"Kargo ücretsiz! Toplam tutar:\", toplam_tutar, \"TL\")\nelse:\n    print(\"Kargo ücreti:\", kargo_ucreti, \"TL\")\n    print(\"Toplam tutar:\", toplam_tutar, \"TL\")",
    options: [
      'Kargo ücretsiz! Toplam tutar: 750 TL',
      'Kargo ücreti: 100 TL / Toplam tutar: 850 TL',
      'Geçersiz sipariş tutarı girdiniz.',
      'Kargo ücreti: 50 TL / Toplam tutar: 800 TL',
    ],
    correctIndex: 3,
    explanation:
      '750 değeri 1000’den büyük olmadığı için ilk if atlanır; 500’den büyük veya eşit olduğundan kargo_ucreti = 50 olur ve toplam_tutar = 750 + 50 = 800 TL yazdırılır.',
  },
  {
    id: 5,
    author: 'Caner Koçer',
    category: 'Koşul İfadeleri',
    prompt:
      'Kullanıcının girdiği yaşa göre bilet fiyatını belirleyen bu kodda kullanıcı 35 girerse ekranda ne görünür?',
    code: "yas = int(input('yaşınızı giriniz'))\nif yas > 0 and yas < 18:\n    print('genç ücreti 30 tl')\nelif yas >= 18 and yas <= 50:\n    print('yetişkin ücreti 80 tl')\nelif yas > 50 and yas < 200:\n    print('yaşlı ücreti 50 tl')\nelse:\n    print('hatalı giriniz')",
    options: [
      'yetişkin ücreti 80 tl',
      'genç ücreti 30 tl',
      'yaşlı ücreti 50 tl',
      'hatalı giriniz',
    ],
    correctIndex: 0,
    explanation:
      '35 sayısı 18 ile 50 aralığında yer aldığı için ilk elif bloğu çalışır ve "yetişkin ücreti 80 tl" yazdırılır.',
  },
  {
    id: 6,
    author: 'Caner Koçer',
    category: 'Döngüler',
    prompt: 'Ekrana while döngüsü ile 10 kere "berat" yazdıran doğru Python kodu hangisidir?',
    options: [
      "k = 10\nwhile k < 10:\n    print('berat')\n    k += 1",
      "k = 0\nwhile k < 10:\n    print('berat')\n    k += 1",
      "k = 0\nwhile k > 10:\n    print('berat')\n    k += 1",
      "while k in range(10):\n    print('berat')",
    ],
    correctIndex: 1,
    isCodeOptions: true,
    explanation:
      'k = 0 ile başlanıp k < 10 koşulu sağlanırken her turda print(\'berat\') çalıştırılıp k += 1 ile sayaç artırıldığında isim tam 10 kez yazdırılır.',
  },
  {
    id: 7,
    author: 'Şevin Belinay',
    category: 'Temel Girdi/Çıktı ve Bilişim',
    prompt:
      'Girilen iki sayının çarpımını ekrana yazan aşağıdaki kodda kullanıcı 6 ve 7 sayılarını girerse sonuç ne olur?',
    code: 'sayi1 = input("birinci sayıyı giriniz ")\nsayi2 = input("ikinci sayıyı giriniz ")\ncarpim = int(sayi1) * int(sayi2)\nprint(carpim)',
    options: ['13', '67', '42', '1'],
    correctIndex: 2,
    explanation:
      'input() ile alınan metinler int() ile tam sayıya çevrilir ve 6 * 7 = 42 sonucu ekrana yazdırılır.',
  },
  {
    id: 8,
    author: 'Şevin Belinay',
    category: 'Koşul İfadeleri',
    prompt:
      'Kullanıcının girdiği sıcaklık derecesine göre hava durumunu yazdıran bu kodda derece 15 girilirse ekrana ne yazdırılır?',
    code: 'derece = int(input("sıcaklık derecesini giriniz"))\nif derece < 0:\n    print("hava soguk")\nif derece > 0 and derece < 20:\n    print("hava ılık")\nif derece > 20:\n    print("hava sıcak")',
    options: ['hava soguk', 'hava sıcak', 'Hiçbir şey yazmaz', 'hava ılık'],
    correctIndex: 3,
    explanation:
      '15 sayısı 0’dan büyük ve 20’den küçük olduğu için ikinci if koşulu sağlanır ve "hava ılık" yazdırılır.',
  },
  {
    id: 9,
    author: 'Şevin Belinay',
    category: 'Döngüler',
    prompt:
      'Aşağıdaki for döngülerinden hangisi 1’den 10’a kadar olan tek sayıları alt alta ekrana yazdırır?',
    options: [
      'for k in "13579":\n    print(int(k))',
      'for k in "2468":\n    print(int(k))',
      'for harfler in "şevin belinay":\n    print(harfler)',
      'for k in range(1, 10, 1):\n    print(k)',
    ],
    correctIndex: 0,
    isCodeOptions: true,
    explanation:
      '"13579" metninin her karakteri sırayla tam sayıya dönüştürülüp yazdırıldığında 1, 3, 5, 7 ve 9 tek sayıları ekrana çıkar.',
  },
  {
    id: 10,
    author: 'Hayrunnisa Aksu / Helin',
    category: 'Döngüler',
    prompt:
      'Klavyeden girilen 5 sayıyı toplayan aşağıdaki kodda boş bırakılan yere hangisi gelmelidir?',
    code: 'k = 0\ntoplam = 0\nwhile k < 5:\n    k += 1\n    sayi = .......(input("sayi giriniz"))\n    toplam += sayi\nprint(toplam)',
    options: ['print', 'int', 'str', 'range'],
    correctIndex: 1,
    isCodeOptions: true,
    explanation:
      'input() fonksiyonu veriyi metin (string) olarak döndürür. Toplama işlemi yapabilmek için int() ile tam sayıya çevrilmelidir.',
  },
  {
    id: 11,
    author: 'Hayrunnisa Aksu / Helin',
    category: 'Koşul İfadeleri',
    prompt: 'Aşağıdaki ehliyet kontrol programında boş bırakılan yere hangi komut gelmelidir?',
    code: 'yas = int(input("yasinizi giriniz"))\nif yas >= 18:\n    ..........("ehliyet alabilirsin")\nelse:\n    print("ehliyet alamazsin")',
    options: ['input', 'while', 'print', 'elif'],
    correctIndex: 2,
    isCodeOptions: true,
    explanation:
      'Ekrana "ehliyet alabilirsin" mesajını yazdırmak için print komutu kullanılır.',
  },
  {
    id: 12,
    author: 'Hayrunnisa Aksu / Helin',
    category: 'Temel Girdi/Çıktı ve Bilişim',
    prompt:
      'İki sınav ve iki sözlü notunun ortalamasını hesaplayan bu kodda boş bırakılan yere hangi değişken adı gelmelidir?',
    code: 'sinav1 = input("1 sinavi giriniz")\nsinav2 = input("2 sinavi giriniz")\nsozlu1 = input("1 sözlü giriniz")\nsozlu2 = input("2 sözlü giriniz")\n.......... = int(sinav1) + int(sinav2) + int(sozlu1) + int(sozlu2)\nprint(toplam / 4)',
    options: ['ortalama', 'sonuc', 'notlar', 'toplam'],
    correctIndex: 3,
    isCodeOptions: true,
    explanation:
      'Son satırda print(toplam / 4) kullanıldığı için bir önceki satırda tanımlanan değişkenin adı toplam olmalıdır.',
  },
  {
    id: 13,
    author: 'Furkan Yunus',
    category: 'Döngüler',
    prompt:
      '1’den 100’e kadar olan çift sayıları ekrana yazan aşağıdaki döngüde boş bırakılan yere ne yazılmalıdır?',
    code: 'for k in ...............(2, 100, 2):\n    print(k)',
    options: ['range', 'input', 'while', 'print'],
    correctIndex: 0,
    isCodeOptions: true,
    explanation:
      'for döngüsünde belirli bir başlangıç, bitiş ve artış miktarıyla sayı dizisi oluşturmak için range() fonksiyonu kullanılır.',
  },
  {
    id: 14,
    author: 'Furkan Yunus',
    category: 'Temel Girdi/Çıktı ve Bilişim',
    prompt:
      'Kullanıcının girdiği doğum yılına göre yaşını hesaplayan aşağıdaki kodda boş bırakılan yere hangisi yazılmalıdır?',
    code: "simdiki_yil = input('simdiki yili giriniz')\ndogum_yili = ..............('dogum yilini giriniz')\nyas = int(simdiki_yil) - int(dogum_yili)\nprint(yas)",
    options: ['print', 'input', 'int', 'range'],
    correctIndex: 1,
    isCodeOptions: true,
    explanation:
      'Kullanıcıdan klavye yoluyla doğum yılı bilgisini almak için input fonksiyonu kullanılır.',
  },
  {
    id: 15,
    author: 'Furkan Yunus',
    category: 'Koşul İfadeleri',
    prompt:
      'Kullanıcının girdiği yaş bilgisine göre ehliyet alıp alamayacağını yazdıran kodda boş bırakılan yere ne gelmelidir?',
    code: 'yas = int(input("yaşınızı giriniz"))\n... yas >= 18:\n    print("ehliyet alabilirsin")\nelse:\n    print("ehliyet alamazsın")',
    options: ['for', 'while', 'if', 'else'],
    correctIndex: 2,
    isCodeOptions: true,
    explanation:
      'Koşullu dallanmayı başlatmak için ilk satırda if anahtar kelimesi kullanılır.',
  },
  {
    id: 16,
    author: 'Kübra ve Şevval',
    category: 'Döngüler',
    prompt: 'Aşağıdaki for döngülerinde boş bırakılan yerlere hangi fonksiyon yazılmalıdır?',
    code: 'for k in ..............(10):\n    print(k)\nfor k in ..............(1, 10):\n    print(k)\nfor k in ..............(1, 10, 1):\n    print(k)',
    options: ['print', 'input', 'while', 'range'],
    correctIndex: 3,
    isCodeOptions: true,
    explanation:
      'range() fonksiyonu 1, 2 veya 3 parametre alarak for döngüsünün tekrar edeceği sayı aralığını üretir.',
  },
  {
    id: 17,
    author: 'Kübra ve Şevval',
    category: 'Koşul İfadeleri',
    prompt: 'Aşağıdaki Python kodu ne işe yaramaktadır?',
    code: 'if yas < 18:\n    print("çocuk")\nif yas > 17 and yas < 25:\n    print("genç")\nif yas > 24 and yas < 50:\n    print("yetişkin")\nif yas > 50:\n    print("yaşlı")',
    options: [
      'Yaş değerine göre kişinin çocuk, genç, yetişkin veya yaşlı olduğunu belirtir',
      'Kullanıcının doğum yılını hesaplar',
      '1’den 50’ye kadar olan sayıları ekrana yazar',
      'Sınav notuna göre teşekkür veya takdir hesaplar',
    ],
    correctIndex: 0,
    explanation:
      'Kod, girilen yaş değerinin hangi aralığa düştüğünü kontrol ederek ilgili yaş grubunu ekrana yazdırır.',
  },
  {
    id: 18,
    author: 'Kübra ve Şevval',
    category: 'Koşul İfadeleri',
    prompt: 'Aşağıdaki Python kodu ne işe yaramaktadır?',
    code: 'yas = int(input("yasınızı giriniz"))\nif yas >= 18:\n    print("ehliyet alabilirsin")\nelse:\n    print("ehliyet alamazsın")',
    options: [
      'Kullanıcının kaç yıl sonra emekli olacağını hesaplar',
      'Girilen yaş bilgisine göre kişinin ehliyet alıp alamayacağını belirtir',
      '18’e kadar olan sayıları ekrana yazar',
      'Yaş değerini metne çevirerek kargo ücreti hesaplar',
    ],
    correctIndex: 1,
    explanation:
      'yas >= 18 koşulu sağlanırsa "ehliyet alabilirsin", sağlanmazsa "ehliyet alamazsın" çıktısı verilir.',
  },
  {
    id: 19,
    author: 'Nisa Sudem (10/B)',
    category: 'Döngüler',
    prompt: '1’den 100’e kadar tek sayıları yazdıran bu döngüde boşluğa ne gelmelidir?',
    code: 'for k in .........(1, 100, 2):\n    print(k)',
    options: ['input', 'while', 'range', 'print'],
    correctIndex: 2,
    isCodeOptions: true,
    explanation:
      'range(1, 100, 2) ifadesi 1’den başlayıp 2’şer artarak 99’a kadar tüm tek sayıları üretir.',
  },
  {
    id: 20,
    author: 'Nisa Sudem (10/B)',
    category: 'Döngüler',
    prompt: 'Aşağıdaki while döngüsünün yazılma amacı nedir?',
    code: 'k = 2\nwhile k < 100:\n    print(k)\n    k += 2',
    options: [
      '1 ile 100 arasındaki tek sayıları ekrana yazmak',
      '1’den 100’e kadar tüm sayıları toplamak',
      'Sadece 2 ve 100 sayılarını ekrana yazmak',
      '1 ile 100 arasındaki çift sayıları ekrana yazmak',
    ],
    correctIndex: 3,
    explanation:
      'k = 2 ile başlayıp k < 100 boyunca 2’şer artarak (k += 2) ilerlediği için 2, 4, 6, ..., 98 çift sayılarını ekrana yazdırır.',
  },
  {
    id: 21,
    author: 'Nisa Sudem (10/B)',
    category: 'Koşul İfadeleri',
    prompt:
      'Aşağıdaki kodun kullanılma amacı nedir ve kullanıcı yaş olarak 18 girerse ekranda ne görünür?',
    code: 'yas = int(input("yaşınızı giriniz"))\nif yas >= 18:\n    print("ehliyet alabilirsin")\nelse:\n    print("ehliyet alamazsın")',
    options: [
      'Yaşa göre ehliyet durumunu kontrol eder; 18 girildiğinde "ehliyet alabilirsin" yazar',
      'Yaşa göre bilet ücreti hesaplar; 18 girildiğinde "ehliyet alamazsın" yazar',
      'Sadece 18’den büyükleri kabul eder; 18 girildiğinde "ehliyet alamazsın" yazar',
      'Kullanıcının doğum yılını bulur; ekrana 18 yazar',
    ],
    correctIndex: 0,
    explanation:
      'Koşulda >= (büyük veya eşit) operatörü kullanıldığı için 18 yaşındaki kullanıcı da "ehliyet alabilirsin" çıktısını alır.',
  },
  {
    id: 22,
    author: 'Yusuf',
    category: 'Koşul İfadeleri',
    prompt:
      'Aşağıdaki kargo hesaplama koduna göre sipariş ücreti 100 TL ise kargo ücreti ne kadardır?',
    code: 'ucret = int(input("ücreti giriniz"))\nif ucret > 1000:\n    print("ücretsiz kargo ücreti")\nelif ucret >= 500 and ucret <= 1000:\n    print("50 tl")\nelif ucret > 0 and ucret < 500:\n    print("kargo ücreti 100 tl")',
    options: [
      'ücretsiz kargo ücreti',
      'kargo ücreti 100 tl',
      '50 tl',
      'Hata verir',
    ],
    correctIndex: 1,
    explanation:
      '100 değeri 0’dan büyük ve 500’den küçük olduğu için son elif bloğu çalışır ve "kargo ücreti 100 tl" yazdırılır.',
  },
  {
    id: 23,
    author: 'Yusuf',
    category: 'Koşul İfadeleri',
    prompt: 'Aşağıdaki kodda parola 2345 olarak girilirse ekrana ne yansır?',
    code: 'parola = int(input("parolanızı giriniz"))\nif parola == 4232:\n    print("başarılı")\nelse:\n    print("başarısız")',
    options: ['başarılı', '4232', 'başarısız', '2345'],
    correctIndex: 2,
    explanation:
      'Girilen 2345 değeri beklenen 4232 parolasına eşit olmadığından else bloğu çalışır ve "başarısız" yazdırılır.',
  },
  {
    id: 24,
    author: 'Yusuf',
    category: 'Temel Girdi/Çıktı ve Bilişim',
    prompt: 'Boşluğa hangi komut gelirse ekrana "merhaba dünya" yazdırılır?',
    code: '.................("merhaba dünya")',
    options: ['input', 'int', 'range', 'print'],
    correctIndex: 3,
    isCodeOptions: true,
    explanation:
      'Python’da ekrana metin veya değer yazdırmak için print() fonksiyonu kullanılır.',
  },
  {
    id: 25,
    author: 'Ufuk İkisivri',
    category: 'Koşul İfadeleri',
    prompt: 'Aşağıdaki koda göre ortalaması 72 olan bir öğrencinin belgesi ne olur?',
    code: 'if ortalama < 50:\n    print("kaldı")\nif ortalama > 50 and ortalama < 70:\n    print("düz geçti")\nif ortalama > 70 and ortalama < 85:\n    print("teşekkür aldı")\nif ortalama > 85:\n    print("takdir aldı")',
    options: ['teşekkür aldı', 'düz geçti', 'takdir aldı', 'kaldı'],
    correctIndex: 0,
    explanation:
      '72 sayısı 70’ten büyük ve 85’ten küçük olduğundan üçüncü if koşulu sağlanır ve "teşekkür aldı" yazdırılır.',
  },
  {
    id: 26,
    author: 'Ufuk İkisivri',
    category: 'Koşul İfadeleri',
    prompt:
      'Aşağıdaki yaş sınıflandırma koduna göre 29 yaşında olan bir kişi hangi kategoriye girer?',
    code: 'if yas > 0 and yas < 18:\n    print("çocuk")\nif yas >= 18 and yas <= 28:\n    print("genç")\nif yas > 28 and yas <= 50:\n    print("yetişkin")\nif yas > 50:\n    print("yaşlı")',
    options: ['genç', 'yetişkin', 'çocuk', 'yaşlı'],
    correctIndex: 1,
    explanation:
      '29 yaşı 28’den büyük ve 50’den küçük veya eşit olduğu için "yetişkin" kategorisine girer.',
  },
  {
    id: 27,
    author: 'Ufuk İkisivri',
    category: 'Koşul İfadeleri',
    prompt: 'Aşağıdaki kodda 3535 şifresini giren bir kullanıcı ekranda ne görür?',
    code: 'if parola == 3360:\n    print("başarılı")\nelse:\n    print("başarısız")',
    options: ['başarılı', '3360', 'başarısız', '3535'],
    correctIndex: 2,
    explanation:
      '3535 == 3360 koşulu False olduğu için else bloğundaki "başarısız" metni ekrana yazdırılır.',
  },
  {
    id: 28,
    author: 'Ecrin Özen - Azra Altek',
    category: 'Koşul İfadeleri',
    prompt: 'Aşağıdaki kodda boş bırakılan yere hangisi gelmelidir ve bu kod ne işe yarar?',
    code: 'parola = int(input("parolayı giriniz"))\nif parola == 1234:\n    print("parola doğru")\n.......\n    print("parola yanlış")',
    options: [
      'if: gelir; her iki satırı aynı anda ekrana yazar',
      'while: gelir; parolayı sonsuz kez sorar',
      'for: gelir; 1234’e kadar sayıları yazar',
      'else: gelir; parola doğruysa "parola doğru", yanlışsa "parola yanlış" yazdırır',
    ],
    correctIndex: 3,
    explanation:
      'if koşulu sağlanmadığında çalışacak alternatif blok else: ile tanımlanır. Böylece parola 1234 dışında bir değerse "parola yanlış" yazdırılır.',
  },
  {
    id: 29,
    author: 'Ecrin Özen - Azra Altek',
    category: 'Koşul İfadeleri',
    prompt: 'Aşağıdaki kodda kullanıcı şifre olarak "1234" girerse ekrana ne yazdırılır?',
    code: 'sifre = input("Parolanızı girin: ")\nif sifre == "1234":\n    print("Giriş Başarılı")\nelse:\n    print("Hatalı")',
    options: ['Giriş Başarılı', 'Hatalı', '1234', 'Hiçbir şey yazmaz'],
    correctIndex: 0,
    explanation:
      'input() metin döndürdüğü için girilen "1234" değeri "1234" ile eşleşir ve "Giriş Başarılı" yazdırılır.',
  },
  {
    id: 30,
    author: 'Ecrin Özen - Azra Altek',
    category: 'Koşul İfadeleri',
    prompt: 'Aşağıdaki kodda kullanıcı sipariş ücreti olarak 1200 girerse ekrana ne yazdırılır?',
    code: 'ucret = int(input("Sipariş ücretini giriniz: "))\nif ucret > 500:\n    print("kargo ücreti 50 tl")\nelif ucret > 1000:\n    print("kargo ücretsiz")\nelif ucret > 0 and ucret < 500:\n    print("kargo ücreti 100 tl")\nelse:\n    print("hatalı giriş")',
    options: [
      'kargo ücretsiz',
      'kargo ücreti 50 tl',
      'kargo ücreti 100 tl',
      'hatalı giriş',
    ],
    correctIndex: 1,
    explanation:
      'İlk satırdaki 1200 > 500 şartı doğru çıktığı için Python "kargo ücreti 50 tl" yazar ve alt satırdaki elif ucret > 1000 kontrolüne hiç bakmaz.',
  },
  {
    id: 31,
    author: 'Ecrin Nur / Elifsu',
    category: 'Koşul İfadeleri',
    prompt:
      'Kullanıcının girdiği not ortalamasına göre belge durumunu gösteren bu kodda ortalaması 90 olan bir öğrenci ekranda ne görür?',
    code: 'ortalama = int(input("not ortalamasını giriniz"))\nif ortalama < 50:\n    print("kaldı")\nif ortalama > 50 and ortalama < 70:\n    print("düz geçti")\nif ortalama > 70 and ortalama < 85:\n    print("teşekkür aldı")\nif ortalama > 85:\n    print("takdir aldı")',
    options: ['kaldı', 'düz geçti', 'takdir aldı', 'teşekkür aldı'],
    correctIndex: 2,
    explanation:
      '90 sayısı 85’ten büyük olduğu için son if koşulu sağlanır ve ekranda "takdir aldı" görünür.',
  },
  {
    id: 32,
    author: 'Ecrin Nur / Elifsu',
    category: 'Koşul İfadeleri',
    prompt: 'Aşağıdaki kodun kullanılma amacı nedir?',
    code: 'yas = int(input("yaşınızı giriniz"))\nif yas >= 18:\n    print("ehliyet alabilirsin")\nelse:\n    print("ehliyet alamazsın")',
    options: [
      'Kullanıcının girdiği iki sayıyı çarpmak',
      '1’den 18’e kadar olan sayıları ekrana yazdırmak',
      'Sıcaklık değerine göre hava durumunu belirlemek',
      'Kullanıcının girdiği yaş bilgisine göre ehliyet alıp alamayacağını ekrana yazdırmak',
    ],
    correctIndex: 3,
    explanation:
      'Kod, kullanıcıdan aldığı yaş değerini 18 ile karşılaştırarak ehliyet alma şartını sağlayıp sağlamadığını ekrana yazar.',
  },
  {
    id: 33,
    author: 'Ecrin Nur / Elifsu',
    category: 'Temel Girdi/Çıktı ve Bilişim',
    prompt:
      'Sıcaklık derecesine göre hava durumunu yazdıran aşağıdaki kodda boşluğa hangi komut gelmelidir?',
    code: 'derece = int(input("sıcaklık derecesi giriniz"))\nif derece < 0:\n    print("hava soğuk")\nif derece > 0 and derece < 20:\n    print("hava ılık")\nif derece > 20:\n    ........("hava sıcak")',
    options: ['print', 'input', 'if', 'range'],
    correctIndex: 0,
    isCodeOptions: true,
    explanation:
      'Sıcaklık 20’den büyük olduğunda ekrana "hava sıcak" yazdırabilmek için boşluğa print komutu gelmelidir.',
  },
];

export const QUESTIONS_10G: QuizQuestion[] = [
  {
    id: 1,
    author: 'Berra, Belo, Ceylin',
    category: 'Koşul İfadeleri',
    prompt: 'Aşağıdaki koda göre sıcaklık derecesi 17 girilirse ekrana ne yazdırılır?',
    code: 'derece = int(input("sıcaklık derecesi giriniz"))\nif derece < 0:\n    print("hava soğuk")\nif derece > 0 and derece < 20:\n    print("hava ılık")\nif derece > 20:\n    print("hava sıcak")',
    options: ['hava soğuk', 'hava ılık', 'hava sıcak', 'Hiçbir şey yazmaz'],
    correctIndex: 1,
    explanation:
      '17 değeri 0’dan büyük ve 20’den küçük olduğu için ikinci if koşulu sağlanır ve ekrana "hava ılık" yazdırılır.',
  },
  {
    id: 2,
    author: 'Berra, Belo, Ceylin',
    category: 'Koşul İfadeleri',
    prompt: 'Aşağıdaki kodda ortalaması 9 olan bir öğrenci için ekrana ne yazdırılır?',
    code: 'ortalama = int(input("ortalamayı giriniz"))\nif ortalama < 50:\n    print("kaldı")\nif ortalama > 50 and ortalama < 70:\n    print("düz geçti")\nif ortalama > 70 and ortalama < 85:\n    print("teşekkürle geçti")\nif ortalama > 85:\n    print("takdirle geçti")',
    options: ['düz geçti', 'teşekkürle geçti', 'kaldı', 'takdirle geçti'],
    correctIndex: 2,
    explanation:
      '9 değeri 50’den küçük olduğu için ilk if koşulu (ortalama < 50) sağlanır ve ekrana "kaldı" yazdırılır.',
  },
  {
    id: 3,
    author: 'Berra, Belo, Ceylin',
    category: 'Koşul İfadeleri',
    prompt: 'Aşağıdaki kodda parola olarak 19 girilirse ekrana ne yazdırılır?',
    code: 'parola = int(input("parolayı giriniz"))\nif parola == 59:\n    print("parola dogru")\nelse:\n    print("parola yanlıs")',
    options: ['parola dogru', '59', '19', 'parola yanlıs'],
    correctIndex: 3,
    explanation:
      'Girilen 19 değeri beklenen 59 parolasına eşit olmadığı için else bloğu çalışır ve "parola yanlıs" yazdırılır.',
  },
  {
    id: 4,
    author: 'Hasan ve Umut',
    category: 'Temel Girdi/Çıktı ve Operatörler',
    prompt:
      'Aşağıdaki programda birinci sayı olarak 9, ikinci sayı olarak 11 girilirse ekrana ne yazdırılır?',
    code: 'sayi1 = input("birinci sayıyı giriniz")\nsayi2 = input("ikinci sayıyı giriniz")\ncarpim = int(sayi1) * int(sayi2)\nprint("çarpım", carpim)',
    options: ['çarpım 99', 'çarpım 20', 'çarpım 911', 'çarpım 88'],
    correctIndex: 0,
    explanation:
      'int() ile tam sayıya çevrilen 9 ve 11 çarpılır (9 × 11 = 99) ve ekrana "çarpım 99" yazdırılır.',
  },
  {
    id: 5,
    author: 'Hasan ve Umut',
    category: 'Koşul İfadeleri',
    prompt: 'Aşağıdaki kodda sıcaklık derecesi 22 girilirse ekrana ne yazdırılır?',
    code: 'derece = int(input("sıcaklık derecesi giriniz"))\nif derece < 0:\n    print("hava soguk")\nif derece > 0 and derece < 20:\n    print("hava ılık")\nif derece > 20:\n    print("hava sıcaktır")',
    options: ['hava soguk', 'hava sıcaktır', 'hava ılık', '22'],
    correctIndex: 1,
    explanation:
      '22 sayısı 20’den büyük olduğu için son if bloğu çalışır ve ekrana "hava sıcaktır" yazdırılır.',
  },
  {
    id: 6,
    author: 'Hasan ve Umut',
    category: 'Döngüler',
    prompt: 'Aşağıdaki döngüde noktalı yere yazılması gereken Python fonksiyonu hangisidir?',
    code: 'for k in ............(0, 100, 4):\n    print(k)',
    options: ['print', 'input', 'range', 'while'],
    correctIndex: 2,
    isCodeOptions: true,
    explanation:
      'for döngüsünde belirli başlangıç, bitiş ve artış adımıyla sayı dizisi üretmek için range() fonksiyonu kullanılır.',
  },
  {
    id: 7,
    author: 'Kuzey G, Ali G',
    category: 'Temel Girdi/Çıktı ve Operatörler',
    prompt:
      'Aşağıdaki programda kullanıcı sırasıyla 4 ve 7 sayılarını girerse ekrana ne yazdırılır?',
    code: 'sayi1 = input("1. sayıyı giriniz")\nsayi2 = input("2. sayıyı giriniz")\ncarpim = int(sayi1) * int(sayi2)\nprint("çarpım", carpim)',
    options: ['çarpım 11', 'çarpım 47', 'çarpım 21', 'çarpım 28'],
    correctIndex: 3,
    explanation:
      '4 ile 7 sayılarının çarpımı 28 olduğu için print("çarpım", carpim) ifadesi ekrana "çarpım 28" yazar.',
  },
  {
    id: 8,
    author: 'Kuzey G, Ali G',
    category: 'Koşul İfadeleri',
    prompt: 'Aşağıdaki kodda derece 24 girilirse ekrana ne yazdırılır?',
    code: 'derece = int(input("sıcaklık derecesi giriniz"))\nif derece < 0:\n    print("hava soğuk")\nif derece > 0 and derece < 20:\n    print("hava ılık")\nif derece > 20:\n    print("hava sıcak")',
    options: ['hava sıcak', 'hava ılık', 'hava soğuk', 'Hata verir'],
    correctIndex: 0,
    explanation:
      '24 > 20 koşulu doğru olduğundan ekrana "hava sıcak" yazdırılır.',
  },
  {
    id: 9,
    author: 'Kuzey G, Ali G',
    category: 'Temel Girdi/Çıktı ve Operatörler',
    prompt:
      'Aşağıdaki programa sırasıyla 45, 77, 47 ve 69 sayıları girildiğinde ekrana ne yazdırılır?',
    code: 'sayi1 = input("1. sayıyı giriniz")\nsayi2 = input("2. sayıyı giriniz")\nsayi3 = input("3. sayıyı giriniz")\nsayi4 = input("4. sayıyı giriniz")\nortalama = (int(sayi1) + int(sayi2) + int(sayi3) + int(sayi4)) / int(4)\nprint("ortalama", ortalama)',
    options: ['ortalama 58.5', 'ortalama 59.5', 'ortalama 60.0', 'ortalama 238'],
    correctIndex: 1,
    explanation:
      '45 + 77 + 47 + 69 = 238 eder. 238 / 4 işleminin sonucu 59.5 olduğundan ekrana "ortalama 59.5" yazdırılır.',
  },
  {
    id: 10,
    author: 'Emir, M.Emin, Baran Kılıç',
    category: 'Temel Girdi/Çıktı ve Operatörler',
    prompt: 'Ekrana "hoş geldin" yazdırmak için boşluğa hangi komut gelmelidir?',
    code: '........("hoş geldin")',
    options: ['input', 'range', 'print', 'int'],
    correctIndex: 2,
    isCodeOptions: true,
    explanation:
      'Python’da ekrana metin veya değişken değeri yazdırmak için print() fonksiyonu kullanılır.',
  },
  {
    id: 11,
    author: 'Emir, M.Emin, Baran Kılıç',
    category: 'Döngüler',
    prompt: 'Aşağıdaki döngü ekrana kaç defa "muhammet emir baran" yazdırır?',
    code: 'while True:\n    print("muhammet emir baran")',
    options: [
      '1 defa',
      '10 defa',
      'Hiç yazdırmaz',
      'Sonsuz defa (program durdurulana kadar)',
    ],
    correctIndex: 3,
    explanation:
      'while True koşulu her zaman doğru kalacağı için döngü durdurulana kadar sonsuz kez tekrarlanır.',
  },
  {
    id: 12,
    author: 'Emir, M.Emin, Baran Kılıç',
    category: 'Döngüler',
    prompt: 'Aşağıdaki for döngüsü hangi sayının katlarıyla ilerler?',
    code: 'for k in range(0, 100, 4):\n    print(k)',
    options: ['4', '2', '10', '100'],
    correctIndex: 0,
    explanation:
      'range(0, 100, 4) ifadesindeki 3. parametre olan 4 artış miktarını belirler; döngü 0, 4, 8, ... şeklinde 4’ün katlarıyla ilerler.',
  },
  {
    id: 13,
    author: 'Ecrin ve Lina',
    category: 'Temel Girdi/Çıktı ve Operatörler',
    prompt:
      'Kullanıcının girdiği iki sayının toplamını hesaplayıp ekrana yazdıran doğru Python kodu hangisidir?',
    options: [
      'sayi1 = input("birinci sayıyı giriniz")\nsayi2 = input("ikinci sayıyı giriniz")\ntoplam = sayi1 + sayi2\nprint(toplam)',
      'sayi1 = input("birinci sayıyı giriniz")\nsayi2 = input("ikinci sayıyı giriniz")\ntoplam = int(sayi1) + int(sayi2)\nprint(toplam)',
      'sayi1 = print("birinci sayıyı giriniz")\nsayi2 = print("ikinci sayıyı giriniz")\ntoplam = int(sayi1) + int(sayi2)\ninput(toplam)',
      'sayi1 = input("birinci sayıyı giriniz")\nsayi2 = input("ikinci sayıyı giriniz")\ntoplam = int(sayi1) * int(sayi2)\nprint(toplam)',
    ],
    correctIndex: 1,
    isCodeOptions: true,
    explanation:
      'input() ile alınan metin değerleri int() ile tam sayıya dönüştürülüp toplandıktan sonra print() ile ekrana yazdırılır.',
  },
  {
    id: 14,
    author: 'Ecrin ve Lina',
    category: 'Temel Girdi/Çıktı ve Operatörler',
    prompt:
      'Python programlama dilindeki temel veri türleri aşağıdaki seçeneklerin hangisinde doğru listelenmiştir?',
    options: [
      'Yalnızca tam sayı ve metin',
      'if, elif, else, while, for, range',
      'Sayısal, Metinsel, Mantıksal, Sıralama, Küme ve Sözlük veri türleri',
      'Toplama, Çıkarma, Çarpma, Bölme, Mod ve Üs alma',
    ],
    correctIndex: 2,
    explanation:
      'Python’da veriler sayısal (int, float), metinsel (str), mantıksal (bool), sıralama (list, tuple, range), küme (set) ve sözlük (dict) türlerinde saklanır.',
  },
  {
    id: 15,
    author: 'Ecrin ve Lina',
    category: 'Temel Girdi/Çıktı ve Operatörler',
    prompt:
      'Aşağıdaki aritmetik operatör örneklerinde sırasıyla a + b, a // b, a % b ve a ** b işlemlerinin sonuçları nelerdir?',
    code: 'a = 10\nb = 3\nprint("toplam=", a + b)\nprint("çıkarma=", a - b)\nprint("çarpma=", a * b)\nprint("tam bölme=", a // b)\nprint("mod alma=", a % b)\nprint("üs alma=", a ** b)',
    options: [
      '13, 3.33, 3, 30',
      '13, 3, 0, 100',
      '7, 3, 1, 30',
      '13, 3, 1, 1000',
    ],
    correctIndex: 3,
    explanation:
      '10 + 3 = 13, tam bölme 10 // 3 = 3, mod alma (kalan) 10 % 3 = 1 ve üs alma 10 ** 3 = 1000 sonuçlarını verir.',
  },
  {
    id: 16,
    author: 'Ahmed Kadir',
    category: 'Koşul İfadeleri',
    prompt:
      'Hava 18 derece olduğuna göre aşağıdaki kod çalıştırıldığında ekrana ne yazdırılır?',
    code: 'derece = int(input("sıcaklık derecesi giriniz"))\nif derece < 0:\n    print("hava soğuk")\nif derece > 0 and derece < 20:\n    print("hava ılık")\nif derece > 20:\n    print("hava sıcak")',
    options: ['hava ılık', 'hava soğuk', 'hava sıcak', '18'],
    correctIndex: 0,
    explanation:
      '18 değeri 0 ile 20 arasında yer aldığı için ikinci if koşulu sağlanır ve "hava ılık" yazdırılır.',
  },
  {
    id: 17,
    author: 'Ahmed Kadir',
    category: 'Temel Girdi/Çıktı ve Operatörler',
    prompt:
      'Aşağıdaki kodda ilk sayı 6, ikinci sayı 5 olarak girilirse ekrana ne yazdırılır?',
    code: 'sayi1 = input("birinci sayiyi giriniz")\nsayi2 = input("ikinci sayiyi giriniz")\ncarpim = int(sayi1) * int(sayi2)\nprint("çarpım", carpim)',
    options: ['çarpım 11', 'çarpım 30', 'çarpım 65', 'çarpım 1'],
    correctIndex: 1,
    explanation:
      '6 ve 5 tam sayıya çevrilip çarpıldığında sonuç 30 olur ve ekrana "çarpım 30" yazdırılır.',
  },
  {
    id: 18,
    author: 'Ahmed Kadir',
    category: 'Temel Girdi/Çıktı ve Operatörler',
    prompt:
      'Aşağıdaki kodda birinci sayı 40, ikinci sayı 68 olarak girildiğinde ekrana hangi değer yazdırılır?',
    code: 'sayi1 = input("birinci sayıyı giriniz")\nsayi2 = input("ikinci sayıyı giriniz")\ntoplam = int(sayi1) + int(sayi2)\nprint(toplam)',
    options: ['4068', '28', '108', '2720'],
    correctIndex: 2,
    explanation:
      'int(40) + int(68) = 108 olduğundan ekrana 108 yazdırılır.',
  },
  {
    id: 19,
    author: 'Barana, Elifsu',
    category: 'Koşul İfadeleri',
    prompt: 'Not ortalaması 80 olan bir öğrenci aşağıdaki programa göre hangi çıktıyı alır?',
    code: 'if ortalama < 50:\n    print("Sınıfta Kaldınız")\nif ortalama >= 50 and ortalama < 75:\n    print("Düz Geçti")\nif ortalama > 75 and ortalama < 85:\n    print("Teşekkür Aldınız")\nif ortalama > 85:\n    print("Takdir Aldınız")',
    options: [
      'Sınıfta Kaldınız',
      'Düz Geçti',
      'Takdir Aldınız',
      'Teşekkür Aldınız',
    ],
    correctIndex: 3,
    explanation:
      '80 ortalaması 75’ten büyük ve 85’ten küçük olduğu için üçüncü if koşulu sağlanır ve "Teşekkür Aldınız" yazdırılır.',
  },
  {
    id: 20,
    author: 'Barana, Elifsu',
    category: 'Döngüler',
    prompt: 'Aşağıdaki program ekrana hangi sayıları yazdırır?',
    code: 'for k in range(101, 200, 2):\n    print(k)',
    options: [
      '101’den 200’e kadar olan tek sayıları (101, 103, 105 ... 199)',
      '100’den 200’e kadar olan çift sayıları (100, 102, 104 ... 200)',
      '101’den 200’e kadar tüm tam sayıları birer birer',
      'Sadece 101 ve 200 sayılarını',
    ],
    correctIndex: 0,
    explanation:
      'range(101, 200, 2) ifadesi 101’den başlayıp 2’şer artarak 200’den küçük tek sayıları (199’a kadar) yazdırır.',
  },
  {
    id: 21,
    author: 'Barana, Elifsu',
    category: 'Koşul İfadeleri',
    prompt: 'Aşağıdaki programa göre yaş olarak 35 girildiğinde ekrana ne yazdırılır?',
    code: 'yas = int(input("yaşı giriniz"))\nif yas < 50:\n    print("yetişkin")\nif yas >= 50:\n    print("Yaşlı")\nif yas < 18:\n    print("Çocuk")\nif yas > 18 and yas < 30:\n    print("genç")',
    options: ['genç', 'yetişkin', 'Yaşlı', 'Çocuk'],
    correctIndex: 1,
    explanation:
      '35 değeri yalnızca yas < 50 koşulunu sağlar (35 < 30 yanlış olduğu için "genç" bloğu çalışmaz) ve ekrana "yetişkin" yazdırılır.',
  },
  {
    id: 22,
    author: 'Barbod',
    category: 'Temel Girdi/Çıktı ve Operatörler',
    prompt: 'Aşağıdaki kod çalıştırıldığında ekranda hangi çıktı görünür?',
    code: 'A = 10\nB = 3\nprint("toplam = ", A + B)',
    options: ['toplam =  103', 'toplam =  7', 'toplam =  13', 'toplam =  30'],
    correctIndex: 2,
    explanation:
      'A + B işlemi 10 + 3 = 13 sonucunu verir ve print ifadesi bunu "toplam =  13" şeklinde ekrana yazar.',
  },
  {
    id: 23,
    author: 'Barbod',
    category: 'Temel Girdi/Çıktı ve Operatörler',
    prompt: 'Aşağıdaki mantıksal karşılaştırma işleminin sonucu True mu yoksa False mı olur?',
    code: 'A = 10\nB = 5\nC = 7\nD = 8\nprint("soru.3", 10 == 5 or 7 == 8)',
    options: ['True', '10', '5', 'False'],
    correctIndex: 3,
    explanation:
      '10 == 5 ifadesi False, 7 == 8 ifadesi de False’tur. İki tarafı da False olan "or" işleminin sonucu False olur.',
  },
  {
    id: 24,
    author: 'Barbod',
    category: 'Döngüler',
    prompt: '0 ile 100 arasındaki 3’ün katlarını ekrana yazdıran for döngüsü hangisidir?',
    options: [
      'for A in range(0, 100, 3):\n    print(A)',
      'for A in range(0, 3, 100):\n    print(A)',
      'for A in range(1, 100, 1):\n    print(A)',
      'while A in range(0, 100, 3):\n    print(A)',
    ],
    correctIndex: 0,
    isCodeOptions: true,
    explanation:
      'range(0, 100, 3) 0’dan başlayıp 3’er artarak 100’den küçük tüm 3’ün katlarını üretir ve print(A) ile ekrana yazar.',
  },
  {
    id: 25,
    author: 'DİVALAR',
    category: 'Döngüler',
    prompt:
      'Kullanıcıdan 5 sayı alıp toplamını bulan bu döngüde boşluğa hangi komut gelmelidir?',
    code: 'toplam = 0\nk = 0\nwhile k < 5:\n    sayi = int(..................("sayı giriniz"))\n    toplam += sayi\n    k += 1\nprint(toplam)',
    options: ['print', 'input', 'range', 'while'],
    correctIndex: 1,
    isCodeOptions: true,
    explanation:
      'Klavyeden kullanıcı girişi almak için input() fonksiyonu kullanılır; alınan değer int() ile sayıya çevrilir.',
  },
  {
    id: 26,
    author: 'DİVALAR',
    category: 'Temel Girdi/Çıktı ve Operatörler',
    prompt:
      'Python’da birden fazla satırlık bir kod veya açıklama bloğunu yorum haline getirip kapatmak için başına ve sonuna hangi işaret konulur?',
    code: '"""\nyas = int(input("yaşı giriniz"))\nif yas < 18:\n    print("çocuk")\n...\n"""',
    options: [
      'İki nokta üst üste (:)',
      'Noktalı virgül (;)',
      'Üç tırnak (""" veya \'\'\')',
      'Süslü parantez ({ })',
    ],
    correctIndex: 2,
    explanation:
      'Python’da çok satırlı açıklama veya geçici olarak devre dışı bırakılan kod blokları üç tırnak (""" ... """ veya \'\'\' ... \'\'\') ile açılıp kapatılır.',
  },
  {
    id: 27,
    author: 'DİVALAR',
    category: 'Döngüler',
    prompt:
      '0 ile 100 arasındaki 4’ün katlarını ekrana yazdırmak için range parantezinin içine hangi değerler gelmelidir?',
    code: 'for k in range(.................):\n    print(k)',
    options: ['4, 100, 1', '0, 4, 100', '1, 100, 4', '0, 100, 4'],
    correctIndex: 3,
    isCodeOptions: true,
    explanation:
      'range(başlangıç, bitiş, artış) yapısına göre 0’dan başlayıp 100’e kadar 4’er artmak için (0, 100, 4) yazılmalıdır.',
  },
  {
    id: 28,
    author: 'Tuana Altuntaş, Aleyna Demirel',
    category: 'Koşul İfadeleri',
    prompt:
      'Kullanıcının girdiği sıcaklık derecesine göre "hava soğuk", "hava ılık" veya "hava sıcak" yazdıran doğru Python kodu hangisidir?',
    options: [
      'derece = int(input("sıcaklık derecesi giriniz"))\nif derece < 0:\n    print("hava soğuk")\nif derece > 0 and derece < 20:\n    print("hava ılık")\nif derece > 20:\n    print("hava sıcak")',
      'derece = input("sıcaklık derecesi giriniz")\nif derece < 0:\n    print("hava sıcak")\nif derece > 20:\n    print("hava soğuk")',
      'for derece in range(0, 20):\n    print("hava soğuk")\n    print("hava sıcak")',
      'derece = int(input("sıcaklık derecesi giriniz"))\nif derece > 0:\n    print("hava soğuk")\nif derece < 0:\n    print("hava sıcak")',
    ],
    correctIndex: 0,
    isCodeOptions: true,
    explanation:
      'Girilen derece int() ile sayıya dönüştürülür; 0’dan küçükse soğuk, 0–20 arasındaysa ılık, 20’den büyükse sıcak yazdırılır.',
  },
  {
    id: 29,
    author: 'Tuana Altuntaş, Aleyna Demirel',
    category: 'Koşul İfadeleri',
    prompt:
      'Kullanıcının girdiği ortalamaya göre "kaldı", "düz geçti", "teşekkürle geçti" veya "takdirle geçti" yazdıran doğru Python kodu hangisidir?',
    options: [
      'ortalama = int(input("ortalamayı giriniz"))\nif ortalama > 50:\n    print("kaldı")\nif ortalama < 50:\n    print("takdirle geçti")',
      'ortalama = int(input("ortalamayı giriniz"))\nif ortalama < 50:\n    print("kaldı")\nif ortalama > 50 and ortalama < 70:\n    print("düz geçti")\nif ortalama > 70 and ortalama < 85:\n    print("teşekkürle geçti")\nif ortalama > 85:\n    print("takdirle geçti")',
      'for ortalama in range(50, 85):\n    print("takdirle geçti")',
      'ortalama = print("ortalamayı giriniz")\nif ortalama == 100:\n    input("kaldı")',
    ],
    correctIndex: 1,
    isCodeOptions: true,
    explanation:
      'Not aralıkları (< 50, 50–70, 70–85 ve > 85) doğru karşılaştırma operatörleri ve and bağlacı ile kontrol edilmelidir.',
  },
  {
    id: 30,
    author: 'Tuana Altuntaş, Aleyna Demirel',
    category: 'Koşul İfadeleri',
    prompt:
      'Kullanıcının girdiği yaşa göre çocuk, genç, yetişkin veya yaşlı bilgisini ekrana yazdıran doğru Python kodu hangisidir?',
    options: [
      'yas = int(input("yaşı giriniz"))\nif yas > 65:\n    print("o çocuk")\nif yas < 16:\n    print("o yaşlı")',
      'for yas in range(16, 65):\n    print("o genç")',
      'yas = int(input("yaşı giriniz"))\nif yas < 16:\n    print("o çocuk")\nif yas > 16 and yas < 24:\n    print("o genç")\nif yas > 25 and yas < 65:\n    print("o yetişkin")\nif yas > 65:\n    print("o yaşlı")',
      'yas = input("yaşı giriniz")\nwhile yas < 16:\n    print("o yetişkin")',
    ],
    correctIndex: 2,
    isCodeOptions: true,
    explanation:
      'Yaş değeri int(input(...)) ile alındıktan sonra her yaş aralığı ayrı if koşullarıyla doğru gruba eşlenir.',
  },
  {
    id: 31,
    author: 'Ebrar, Cemre',
    category: 'Döngüler',
    prompt:
      'Aşağıdaki range(5, ..., 3) ifadesinde ortadaki boşluk hangi parametreyi temsil eder ve döngünün en az bir sayı yazdırması için buraya hangisi yazılabilir?',
    code: 'for k in range(5, ..., 3):\n    print(k)',
    options: [
      'Artış miktarını temsil eder; 4 yazılabilir',
      'Başlangıç değerini temsil eder; 0 yazılabilir',
      'Döngü değişkenini temsil eder; k yazılabilir',
      'Bitiş değerini temsil eder; 5’ten büyük bir sayı (örneğin 15) yazılabilir',
    ],
    correctIndex: 3,
    explanation:
      'range(başlangıç, bitiş, artış) yapısında ikinci parametre bitiş değeridir. Artış (+3) pozitif olduğu için döngünün çalışması adına bitiş değeri başlangıçtan (5) büyük olmalıdır.',
  },
  {
    id: 32,
    author: 'Ebrar, Cemre',
    category: 'Koşul İfadeleri',
    prompt: 'Yukarıdaki kodda numaralandırılmış 4 boşluğa sırasıyla hangi ifadeler gelmelidir?',
    code: 'ortalama = int(input("ortalamayı giriniz"))\nif ortalama < 50:\n    print("...(1)...")\nif ortalama > 50 and ortalama < 70:\n    print("...(2)...")\nif ortalama > 70 and ortalama < 85:\n    print("...(3)...")\nif ortalama > 85:\n    print("...(4)...")',
    options: [
      '1: kaldı · 2: düz geçti · 3: teşekkür aldı · 4: takdir aldı',
      '1: takdir aldı · 2: teşekkür aldı · 3: düz geçti · 4: kaldı',
      '1: düz geçti · 2: kaldı · 3: takdir aldı · 4: teşekkür aldı',
      '1: kaldı · 2: teşekkür aldı · 3: düz geçti · 4: takdir aldı',
    ],
    correctIndex: 0,
    explanation:
      'Ortalamalar küçükten büyüğe sıralandığı için 50 altı "kaldı", 50–70 "düz geçti", 70–85 "teşekkür aldı" ve 85 üstü "takdir aldı" şeklinde doldurulur.',
  },
  {
    id: 33,
    author: 'Ebrar, Cemre',
    category: 'Temel Girdi/Çıktı ve Operatörler',
    prompt:
      'Doğum yılı 2010 ve şimdiki yıl 2026 olarak girildiğinde kullanıcının yaşını hesaplayan bu kod ekrana kaç yazdırır?',
    code: 'dogum_yili = int(input("Doğum yılınızı giriniz: "))\nsimdiki_yil = int(input("Şimdiki yılı giriniz: "))\nyas = simdiki_yil - dogum_yili\nprint(yas)',
    options: ['14', '16', '18', '20'],
    correctIndex: 1,
    explanation:
      '2026 - 2010 = 16 işlemi yapıldığı için ekrana 16 yazdırılır.',
  },
  {
    id: 34,
    author: 'Nisa ve Rasta',
    category: 'Koşul İfadeleri',
    prompt: 'Yukarıdaki koda göre yaş 22 girilirse ekranda ne yazar?',
    code: 'yas = int(input("yaşınızı giriniz "))\nif yas >= 18:\n    print("oy kullanılabilir")\nelse:\n    print("oy kullanılamaz")',
    options: ['oy kullanılamaz', '22', 'oy kullanılabilir', '18'],
    correctIndex: 2,
    explanation:
      '22 >= 18 koşulu True olduğundan if bloğu çalışır ve ekranda "oy kullanılabilir" yazar.',
  },
  {
    id: 35,
    author: 'Nisa ve Rasta',
    category: 'Döngüler',
    prompt:
      '1’den 100’e kadar olan sayıların toplamını bulan bu kodda boş bırakılan yere hangi ifade gelmelidir?',
    code: 'toplam = 0\nfor k in ........(1, 101, 1):\n    toplam = toplam + k\nprint(toplam)',
    options: ['print', 'input', 'while', 'range'],
    correctIndex: 3,
    isCodeOptions: true,
    explanation:
      '1’den 100’e kadar (101 hariç) birer birer artan sayıları üretmek için for döngüsünde range(1, 101, 1) kullanılır.',
  },
  {
    id: 36,
    author: 'Nisa ve Rasta',
    category: 'Döngüler',
    prompt:
      '0 ile 100 arasındaki 3’ün katlarını ekrana yazdırmak için noktalı yere hangi rakam yazılmalıdır?',
    code: 'for k in range(0, 100, .....):\n    print(k)',
    options: ['3', '1', '0', '100'],
    correctIndex: 0,
    explanation:
      'range() fonksiyonunun üçüncü parametresi adım (artış) değeridir; 3’ün katları için bu değer 3 olmalıdır.',
  },
];

export const QUESTIONS_10D: QuizQuestion[] = [
  {
    id: 1,
    author: 'Ezgi ve Yağmur',
    category: 'Döngüler',
    prompt:
      'Klavyeden 0 girilene kadar girilen bütün sayıları while döngüsü ile toplayan doğru Python kodu hangisidir?',
    options: [
      'toplam = 0\nsayi = int(input("sayı giriniz"))\nwhile sayi != 0:\n    toplam += sayi\n    sayi = int(input("sayı giriniz"))\nprint(toplam)',
      'toplam = 0\nsayi = int(input("sayı giriniz"))\nwhile sayi == 0:\n    toplam += sayi\nprint(toplam)',
      'for sayi in range(0, 100):\n    toplam = sayi\nprint(toplam)',
      'toplam = 0\nwhile True:\n    sayi = int(input("sayı giriniz"))\n    print(sayi)',
    ],
    correctIndex: 0,
    isCodeOptions: true,
    explanation:
      'sayi != 0 koşulu kullanıcı 0 girene kadar döngünün çalışmasını sağlar; her adımda girilen sayı toplama eklenir ve yeni sayı istenir.',
  },
  {
    id: 2,
    author: 'Ezgi ve Yağmur',
    category: 'Döngüler',
    prompt:
      '1’den 100’e kadar (100 hariç) sayıları while döngüsü ile ekrana yazdıran doğru Python kodu hangisidir?',
    options: [
      'k = 1\nwhile k > 100:\n    print(k)\n    k += 1',
      'k = 1\nwhile k < 100:\n    print(k)\n    k += 1',
      'k = 1\nwhile k < 100:\n    print(k)',
      'k = 100\nwhile k < 1:\n    print(k)\n    k += 1',
    ],
    correctIndex: 1,
    isCodeOptions: true,
    explanation:
      'k = 1 ile başlayıp k < 100 koşulu sağlandığı sürece k yazdırılır ve her adımda k += 1 ile 1 artırılır.',
  },
  {
    id: 3,
    author: 'Ezgi ve Yağmur',
    category: 'Döngüler',
    prompt:
      '1 ile 100 arasındaki çift sayıları while döngüsü ile ekrana yazdıran doğru Python kodu hangisidir?',
    options: [
      'k = 1\nwhile k < 100:\n    print(k)\n    k += 2',
      'k = 2\nwhile k > 100:\n    print(k)\n    k += 2',
      'k = 2\nwhile k < 100:\n    print(k)\n    k += 2',
      'k = 2\nwhile k < 100:\n    print(k)\n    k += 1',
    ],
    correctIndex: 2,
    isCodeOptions: true,
    explanation:
      'İlk çift sayı olan 2’den başlayarak her adımda k += 2 ile 2 artırıldığında 1 ile 100 arasındaki çift sayılar yazdırılır.',
  },
  {
    id: 4,
    author: 'Ozan Aykut',
    category: 'Temel Girdi/Çıktı ve Operatörler',
    prompt: 'Python’da input() komutu ne işe yarar?',
    options: [
      'Ekrana metin veya değişken değeri yazdırmak için kullanılır',
      'Bir kod bloğunu belirli sayıda tekrarlamak için kullanılır',
      'Bir sayıyı ondalıklı sayıya dönüştürmek için kullanılır',
      'Kullanıcıdan klavye aracılığıyla veri almak için kullanılır',
    ],
    correctIndex: 3,
    explanation:
      'input() fonksiyonu program çalışırken kullanıcıdan klavye yoluyla veri girişi almak için kullanılır.',
  },
  {
    id: 5,
    author: 'Ozan Aykut',
    category: 'Temel Girdi/Çıktı ve Operatörler',
    prompt:
      'En çok kullanılan Python geliştirme ortamları (IDE) aşağıdaki seçeneklerin hangisinde doğru verilmiştir?',
    options: [
      'Thonny, Spyder, Jupyter Notebook, Visual Studio Code ve PyCharm',
      'Excel, Word, PowerPoint, Paint ve Notepad',
      'Chrome, Safari, Firefox, Edge ve Opera',
      'Windows, Linux, macOS, Android ve iOS',
    ],
    correctIndex: 0,
    explanation:
      'Thonny, Spyder, Jupyter Notebook, Visual Studio Code ve PyCharm Python kodu yazmak ve çalıştırmak için en yaygın kullanılan IDE ve editörlerdir.',
  },
  {
    id: 6,
    author: 'Ozan Aykut',
    category: 'Döngüler',
    prompt:
      'range() fonksiyonunun içine tek bir sayı yazıldığında döngü varsayılan olarak hangi sayıdan başlar?',
    code: 'for k in range(10):\n    print(k)',
    options: ['1', '0', '10', '-1'],
    correctIndex: 1,
    explanation:
      'range(n) tek parametreyle kullanıldığında varsayılan başlangıç değeri 0’dır ve n - 1’e kadar birer birer artar.',
  },
  {
    id: 7,
    author: 'Begüm Naz',
    category: 'Döngüler',
    prompt:
      'Doğru parola (1234) girilene kadar kullanıcıdan tekrar parola girişi isteyen doğru Python kodu hangisidir?',
    options: [
      'parola = int(input("parola giriniz"))\nif parola != 1234:\n    print("doğru")',
      'parola = int(input("parola giriniz"))\nwhile parola == 1234:\n    print("hatalı parola")\n    parola = int(input("parola giriniz"))\nprint("doğru")',
      'parola = int(input("parola giriniz"))\nwhile parola != 1234:\n    print("hatalı parola")\n    parola = int(input("parola giriniz"))\nprint("doğru")',
      'for parola in range(1234):\n    print("hatalı parola")',
    ],
    correctIndex: 2,
    isCodeOptions: true,
    explanation:
      'parola != 1234 koşulu parola yanlış olduğu sürece kullanıcıyı uyarıp yeniden giriş ister; 1234 girildiğinde döngü biter ve "doğru" yazdırılır.',
  },
  {
    id: 8,
    author: 'Begüm Naz',
    category: 'Temel Girdi/Çıktı ve Operatörler',
    prompt: 'Python programlama dili hakkında aşağıdaki tanımlardan hangisi doğrudur?',
    options: [
      'Sadece mobil oyun yapmak için kullanılan ücretli bir işletim sistemidir',
      'Yalnızca donanım parçalarını birbirine bağlayan bir kablo standardıdır',
      'Sadece web tarayıcılarında resim düzenlemeye yarayan bir eklentidir',
      'Web geliştirme, veri bilimi, yapay zeka ve otomasyon gibi pek çok alanda kullanılan, ücretsiz ve açık kaynaklı, yüksek seviyeli bir programlama dilidir',
    ],
    correctIndex: 3,
    explanation:
      'Python; web geliştirme, veri bilimi, yapay zeka ve otomasyon dahil pek çok alanda kullanılan, açık kaynaklı ve yüksek seviyeli bir programlama dilidir.',
  },
  {
    id: 9,
    author: 'Begüm Naz',
    category: 'Döngüler',
    prompt:
      '1 ile 100 arasındaki çift sayıları while döngüsü ile ekrana yazdırmak için noktalı yere hangi artış değeri yazılmalıdır?',
    code: 'k = 2\nwhile k < 100:\n    print(k)\n    k += ...',
    options: ['2', '1', '3', '10'],
    correctIndex: 0,
    explanation:
      '2’den başlayan k değişkeni her adımda 2 artırıldığında (k += 2) sırasıyla 2, 4, 6, ..., 98 çift sayıları ekrana yazdırılır.',
  },
  {
    id: 10,
    author: 'Zümra Nur Görgün',
    category: 'Temel Girdi/Çıktı ve Operatörler',
    prompt:
      'Python’daki temel veri türleri aşağıdaki seçeneklerin hangisinde doğru olarak sıralanmıştır?',
    options: [
      'Toplama, Çıkarma, Çarpma, Bölme, Mod ve Üs alma',
      'Sayısal, Metinsel, Mantıksal, Sıralama, Küme ve Sözlük veri türleri',
      'if, elif, else, while, for ve range',
      'print, input, int, float, len ve type',
    ],
    correctIndex: 1,
    explanation:
      'Python’da veriler Sayısal, Metinsel, Mantıksal, Sıralama, Küme ve Sözlük olmak üzere 6 temel veri türü grubunda toplanır.',
  },
  {
    id: 11,
    author: 'Zümra Nur Görgün',
    category: 'Koşul İfadeleri',
    prompt:
      'Kullanıcının girdiği yaşa göre ekrana "oy kullanabilirsiniz" veya "oy kullanamazsın" yazan doğru Python kodu hangisidir?',
    options: [
      'yas = int(input("yaşınızı giriniz"))\nif yas < 18:\n    print("oy kullanabilirsiniz")\nelse:\n    print("oy kullanamazsın")',
      'yas = input("yaşınızı giriniz")\nwhile yas >= 18:\n    print("oy kullanabilirsiniz")',
      'yas = int(input("yaşınızı giriniz"))\nif yas >= 18:\n    print("oy kullanabilirsiniz")\nelse:\n    print("oy kullanamazsın")',
      'for yas in range(18):\n    print("oy kullanabilirsiniz")',
    ],
    correctIndex: 2,
    isCodeOptions: true,
    explanation:
      'Yaş değeri int() ile tam sayıya çevrildikten sonra yas >= 18 koşulu kontrol edilir; şart sağlanıyorsa "oy kullanabilirsiniz", aksi halde "oy kullanamazsın" yazdırılır.',
  },
  {
    id: 12,
    author: 'Zümra Nur Görgün',
    category: 'Döngüler',
    prompt:
      'for döngüsü ile 1’den 10’a kadar olan tek sayıları (1, 3, 5, 7, 9) ekrana yazdıran kod hangisidir?',
    options: [
      'for k in "02468":\n    print(k)',
      'for k in range(2, 10, 2):\n    print(k)',
      'for k in "12345":\n    print(k)',
      'for k in "13579":\n    print(k)',
    ],
    correctIndex: 3,
    isCodeOptions: true,
    explanation:
      'for k in "13579" ifadesi metnin her karakterini sırayla (1, 3, 5, 7, 9) k değişkenine atar ve ekrana yazdırır.',
  },
  {
    id: 13,
    author: 'İrem Kübra (Divalar)',
    category: 'Döngüler',
    prompt:
      'Doğru parola (1234) girilene kadar kullanıcıdan parola istemeye devam eden bu kodda boşluğa hangi koşul gelmelidir?',
    code: 'parola = int(input("parola giriniz"))\nwhile ............:\n    print("hatalı parola")\n    parola = int(input("parolayı giriniz"))\nprint("doğru parola")\nprint("başarılı giriş")',
    options: ['parola != 1234', 'parola == 1234', 'parola > 1234', 'parola < 1234'],
    correctIndex: 0,
    isCodeOptions: true,
    explanation:
      'Döngünün yalnızca girilen parola 1234’e eşit olmadığı sürece tekrar etmesi için != (eşit değil) operatörü kullanılmalıdır.',
  },
  {
    id: 14,
    author: 'İrem Kübra (Divalar)',
    category: 'Döngüler',
    prompt: 'Aşağıdaki Python kodu ne iş yapmaktadır?',
    code: 'toplam = 0\nsayi = int(input("sayı giriniz"))\nwhile sayi != 0:\n    toplam += sayi\n    sayi = int(input("sayı giriniz"))\nprint(toplam)',
    options: [
      'Klavyeden girilen ilk iki sayıyı çarpar',
      'Klavyeden 0 girilene kadar girilen bütün sayıları while döngüsü ile toplar',
      '0’dan 100’e kadar olan sayıları ekrana yazdırır',
      'Yalnızca 0 sayısını ekrana yazdırır',
    ],
    correctIndex: 1,
    explanation:
      'Kullanıcı 0 girene kadar her yeni sayı toplam değişkenine eklenir; 0 girildiğinde döngü sonlanır ve toplam ekrana yazdırılır.',
  },
  {
    id: 15,
    author: 'İrem Kübra (Divalar)',
    category: 'Döngüler',
    prompt: 'Aşağıdaki while döngüsü ne iş yapmaktadır?',
    code: 'k = 0\ntoplam = 0\nwhile k < 5:\n    k += 1\n    sayi = int(input("sayı giriniz"))\n    toplam += sayi\nprint(toplam)',
    options: [
      '1’den 5’e kadar olan sayıları ekrana yazdırır',
      'Kullanıcı 5 girene kadar döngüyü sürdürür',
      'Klavyeden girilen 5 sayıyı while döngüsü ile toplar ve sonucu yazdırır',
      'Klavyeden girilen 5 sayının en büyüğünü bulur',
    ],
    correctIndex: 2,
    explanation:
      'k değişkeni 0’dan 5’e kadar 5 kez döner; her adımda kullanıcıdan bir sayı alıp toplam değişkenine ekler ve sonunda toplamı yazdırır.',
  },
  {
    id: 16,
    author: 'Elif Kaya',
    category: 'Temel Girdi/Çıktı ve Operatörler',
    prompt:
      'Aşağıdaki satır çalıştırıldığında kullanıcı klavyeden 15 girerse derece değişkeninin değeri ve veri türü ne olur?',
    code: 'derece = int(input("sıcaklık derecesi giriniz"))',
    options: [
      '"15" (metinsel / str)',
      '15.0 (ondalıklı / float)',
      'True (mantıksal / bool)',
      '15 (tam sayı / int)',
    ],
    correctIndex: 3,
    explanation:
      'input() ile metin olarak alınan "15" değeri int() fonksiyonuyla tam sayıya dönüştürülür ve derece değişkeni int türünde 15 değerini alır.',
  },
  {
    id: 17,
    author: 'Elif Kaya',
    category: 'Döngüler',
    prompt: 'Python’da for döngüsü ne işe yarar?',
    options: [
      'Bir kod bloğunu belirli bir sayıda veya bir dizi/liste üzerindeki elemanlar boyunca tekrar çalıştırmak için kullanılan kontrol yapısıdır',
      'Yalnızca kullanıcıdan metin girişi almak için kullanılan bir komuttur',
      'Sadece iki sayıyı bir kez karşılaştırıp programı sonlandıran yapıdır',
      'Programdaki tüm değişkenleri silmek için kullanılan fonksiyondur',
    ],
    correctIndex: 0,
    explanation:
      'for döngüsü, bir kod bloğunu belirli sayıda (ör. range ile) veya bir koleksiyonun tüm elemanları üzerinde sırayla tekrarlamak için kullanılır.',
  },
  {
    id: 18,
    author: 'Elif Kaya',
    category: 'Temel Girdi/Çıktı ve Operatörler',
    prompt:
      'Kullanıcıdan alınan metin değerini tam sayıya dönüştürmek için aşağıdaki boşluğa hangi komut gelmelidir?',
    code: 'sayi = ........(input("parolayı giriniz"))',
    options: ['print', 'int', 'while', 'range'],
    correctIndex: 1,
    isCodeOptions: true,
    explanation:
      'input() her zaman metin (str) döndürür; girilen değeri tam sayıya çevirmek için boşluğa int yazılmalıdır.',
  },
  {
    id: 19,
    author: 'Azra Yağmur',
    category: 'Koşul İfadeleri',
    prompt:
      'Kullanıcının girdiği sıcaklık bilgisine göre ekranda "hava soğuk", "hava ılık" veya "hava sıcak" yazan doğru Python kodu hangisidir?',
    options: [
      'derece = input("sıcaklık derecesi giriniz")\nif derece < 0:\n    print("hava sıcak")\nif derece > 20:\n    print("hava soğuk")',
      'for derece in range(0, 20):\n    print("hava ılık")',
      'derece = int(input("sıcaklık derecesi giriniz"))\nif derece < 0:\n    print("hava soğuk")\nif derece > 0 and derece < 20:\n    print("hava ılık")\nif derece > 20:\n    print("hava sıcak")',
      'derece = int(input("sıcaklık derecesi giriniz"))\nwhile derece < 0:\n    print("hava soğuk")',
    ],
    correctIndex: 2,
    isCodeOptions: true,
    explanation:
      'Sıcaklık int() ile sayıya çevrildikten sonra 0’dan küçükse "hava soğuk", 0 ile 20 arasındaysa "hava ılık", 20’den büyükse "hava sıcak" yazdırılır.',
  },
  {
    id: 20,
    author: 'Azra Yağmur',
    category: 'Koşul İfadeleri',
    prompt:
      'Kullanıcının girdiği ortalamaya göre "takdir aldı", "teşekkür aldı", "düz geçti" veya "kaldı" yazan doğru Python kodu hangisidir?',
    options: [
      'ortalama = int(input("ortalama giriniz"))\nif ortalama > 85:\n    print("kaldı")\nif ortalama < 50:\n    print("takdir aldı")',
      'ortalama = int(input("ortalama giriniz"))\nif ortalama < 85 and ortalama < 70:\n    print("takdir aldı")',
      'for ortalama in range(50, 85):\n    print("düz geçti")',
      'ortalama = int(input("ortalama giriniz"))\nif ortalama > 85:\n    print("takdir aldı")\nif ortalama >= 70 and ortalama <= 85:\n    print("teşekkür aldı")\nif ortalama >= 50 and ortalama < 70:\n    print("düz geçti")\nif ortalama < 50:\n    print("kaldı")',
    ],
    correctIndex: 3,
    isCodeOptions: true,
    explanation:
      'Her başarı aralığı (> 85, 70–85, 50–70 ve < 50) çakışmayacak şekilde doğru karşılaştırma operatörleri ile kontrol edilmelidir.',
  },
  {
    id: 21,
    author: 'Azra Yağmur',
    category: 'Döngüler',
    prompt:
      '0 ile 10 arasındaki sayıları while döngüsü ile ekrana yazdıran doğru Python kodu hangisidir?',
    options: [
      'k = 0\nwhile k <= 10:\n    print(k)\n    k += 1',
      'k = 0\nwhile True:\n    print(k)',
      'k = 0\nwhile k > 10:\n    print(k)\n    k += 1',
      'k = 10\nwhile k <= 10:\n    print(k)\n    k += 1',
    ],
    correctIndex: 0,
    isCodeOptions: true,
    explanation:
      'k = 0’dan başlayarak k <= 10 koşulu sağlandığı sürece k yazdırılır ve k += 1 ile artırılır; böylece 0’dan 10’a kadar sayılar yazdırılıp döngü sonlanır.',
  },
  {
    id: 22,
    author: 'Erke Luka',
    category: 'Döngüler',
    prompt:
      'Klavyeden girilen 5 sayıyı while döngüsü ile toplamak için aşağıdaki boşluklara sırasıyla hangi sayılar gelmelidir?',
    code: 'k = ...(1)...\ntoplam = ...(2)...\nwhile k < 5:\n    k += ...(3)...\n    sayi = int(input("sayıyı giriniz"))\n    toplam += sayi\nprint(toplam)',
    options: ['1, 1, 5', '0, 0, 1', '5, 0, 1', '0, 5, 2'],
    correctIndex: 1,
    explanation:
      'Sayaç k = 0 ve toplam = 0 olarak başlatılır; döngünün tam 5 kez dönmesi için her adımda k += 1 artırılır.',
  },
  {
    id: 23,
    author: 'Erke Luka',
    category: 'Temel Girdi/Çıktı ve Operatörler',
    prompt: 'Aşağıdakilerden hangisi mantıksal operatörlerle (and) ilgilidir?',
    options: [
      'Değişkenin veri türünü gösterir',
      'Kullanıcıdan veri almak için kullandığımız komuttur',
      'İki koşulun da True olması durumunda sonuç True olur, diğer durumlarda sonuç False olur',
      'Ekrana bir şeyler yazdırmak için kullandığımız komuttur',
    ],
    correctIndex: 2,
    explanation:
      'Mantıksal "and" operatörü yalnızca her iki koşul da True olduğunda True sonucunu üretir; diğer tüm durumlarda False döner.',
  },
  {
    id: 24,
    author: 'Erke Luka',
    category: 'Temel Girdi/Çıktı ve Operatörler',
    prompt: 'Aşağıdakilerden hangisi Python’daki temel veri türlerinden biri DEĞİLDİR?',
    options: [
      'Sayısal veri',
      'Metinsel veri',
      'Mantıksal veri',
      'Fonksiyonel veri',
    ],
    correctIndex: 3,
    explanation:
      'Sayısal, metinsel ve mantıksal veriler Python’ın temel veri türleri arasındadır; "fonksiyonel veri" diye bir temel veri türü grubu yoktur.',
  },
];

export const QUESTIONS_10A: QuizQuestion[] = [
  {
    id: 1,
    author: 'Elif & Onur',
    category: 'Koşul İfadeleri',
    prompt:
      'Kullanıcının girdiği parola "1234" değerine eşitse "doğru", değilse "yanlış" yazdıran doğru Python kodu hangisidir?',
    options: [
      'parola = input("parolayı giriniz")\nif parola == "1234":\n    print("doğru")\nelse:\n    print("yanlış")',
      'parola = input("parolayı giriniz")\nif parola != "1234":\n    print("doğru")\nelse:\n    print("yanlış")',
      'parola = print("parolayı giriniz")\nif parola == "1234":\n    input("doğru")',
      'for parola in range(1234):\n    print("doğru")',
    ],
    correctIndex: 0,
    isCodeOptions: true,
    explanation:
      'input() ile metin olarak alınan parola "1234" ile == operatörüyle karşılaştırılır; eşitse "doğru", aksi durumda else bloğunda "yanlış" yazdırılır.',
  },
  {
    id: 2,
    author: 'Elif & Onur',
    category: 'Koşul İfadeleri',
    prompt:
      'Kullanıcının girdiği yaşa göre oy kullanabilme durumunu yazdıran aşağıdaki kodda boş bırakılan yere hangisi gelmelidir?',
    code: 'yas = int(input("yaşınızı giriniz"))\nif yas >= 18:\n    print(".........")\nelse:\n    print("oy kullanamaz")',
    options: ['oy kullanamaz', 'oy kullanabilir', 'yaşınız 18’den küçük', 'hatalı giriş'],
    correctIndex: 1,
    explanation:
      'yas >= 18 koşulu sağlandığında kişi oy kullanma yaşına ulaşmış demektir; bu yüzden if bloğunda "oy kullanabilir" yazdırılmalıdır.',
  },
  {
    id: 3,
    author: 'Elif & Onur',
    category: 'Koşul İfadeleri',
    prompt:
      'Aşağıdaki parola kontrol kodunda kullanıcı "4321" girerse ekrana ne yazdırılır?',
    code: 'parola = input("parolayı giriniz")\nif parola == "1234":\n    print("doğru")\nelse:\n    print("yanlış")',
    options: ['doğru', '1234', 'yanlış', '4321'],
    correctIndex: 2,
    explanation:
      'Girilen "4321" değeri "1234" ile eşleşmediği için if koşulu False olur ve else bloğundaki "yanlış" çıktısı verilir.',
  },
  {
    id: 4,
    author: 'Asya, Eda, Dağhan',
    category: 'Koşul İfadeleri',
    prompt: 'Aşağıdaki kargo ücreti hesaplama kodunda boş bırakılan yere hangi komut gelmelidir?',
    code: 'siparis_tutari = int(input("sipariş tutarını giriniz"))\nif siparis_tutari <= 500:\n    print("kargo ücreti 120tl")\nelif siparis_tutari <= 1000:\n    ..............("kargo ücreti 60tl")\nelse:\n    print("kargo ücreti 0")',
    options: ['input', 'int', 'range', 'print'],
    correctIndex: 3,
    isCodeOptions: true,
    explanation:
      'Koşul sağlandığında "kargo ücreti 60tl" mesajını ekrana yazdırmak için boşluğa print komutu yazılmalıdır.',
  },
  {
    id: 5,
    author: 'Asya, Eda, Dağhan',
    category: 'Temel Girdi/Çıktı ve Operatörler',
    prompt:
      'Python programlama dilindeki temel veri türleri aşağıdaki seçeneklerin hangisinde eksiksiz verilmiştir?',
    options: [
      'Sayısal, Metinsel, Mantıksal, Sıralama, Küme ve Sözlük veri türleri',
      'Sadece tam sayı ve ondalıklı sayı',
      'if, elif, else, while, for ve range',
      'Toplama, Çıkarma, Çarpma, Bölme, Mod ve Üs alma',
    ],
    correctIndex: 0,
    explanation:
      'Python’da temel veri türleri Sayısal, Metinsel, Mantıksal, Sıralama, Küme ve Sözlük olmak üzere 6 grupta incelenir.',
  },
  {
    id: 6,
    author: 'Asya, Eda, Dağhan',
    category: 'Temel Girdi/Çıktı ve Operatörler',
    prompt: 'Aşağıdaki Python kodunun ekrana yazdırdığı sonuç kaçtır?',
    code: 'a = 5\nb = 15\nprint(a + b)',
    options: ['515', '20', '10', '75'],
    correctIndex: 1,
    explanation:
      'a = 5 ve b = 15 sayısal değerleri toplandığında 5 + 15 = 20 sonucu elde edilir.',
  },
  {
    id: 7,
    author: 'Zephyr',
    category: 'Döngüler',
    prompt:
      '1 ile 100 arasındaki çift sayıları for döngüsü ile ekrana yazdıran kod hangisidir?',
    options: [
      'for k in range(1, 100, 2):\n    print(k)',
      'for k in range(2, 2, 100):\n    print(k)',
      'for k in range(2, 100, 2):\n    print(k)',
      'for k in range(100, 2, 2):\n    print(k)',
    ],
    correctIndex: 2,
    isCodeOptions: true,
    explanation:
      'range(2, 100, 2) ifadesi 2’den başlayıp 2’şer artarak 100’den küçük tüm çift sayıları üretir ve ekrana yazar.',
  },
  {
    id: 8,
    author: 'Zephyr',
    category: 'Döngüler',
    prompt: 'Aşağıdaki for döngüsünde boş bırakılan yere hangi fonksiyon gelmelidir?',
    code: 'for k in ........(1, 100, 2):\n    print(k)',
    options: ['print', 'input', 'while', 'range'],
    correctIndex: 3,
    isCodeOptions: true,
    explanation:
      'for döngüsünde belirli başlangıç, bitiş ve adım değeriyle sayı dizisi oluşturmak için range() fonksiyonu kullanılır.',
  },
  {
    id: 9,
    author: 'Zephyr',
    category: 'Döngüler',
    prompt:
      '0’dan 100’e kadar (100 dahil) tüm sayıları while döngüsü ile ekrana yazdıran doğru Python kodu hangisidir?',
    options: [
      'k = 0\nwhile k <= 100:\n    print(k)\n    k += 1',
      'k = 0\nwhile k >= 100:\n    print(k)\n    k += 1',
      'k = 0\nwhile k <= 100:\n    print(k)',
      'k = 100\nwhile k <= 0:\n    print(k)\n    k += 1',
    ],
    correctIndex: 0,
    isCodeOptions: true,
    explanation:
      'k = 0 ile başlayıp k <= 100 koşulu sürdükçe k ekrana yazdırılır ve her turda k += 1 ile 1 artırılır.',
  },
  {
    id: 10,
    author: 'Onur Alp Bay',
    category: 'Temel Girdi/Çıktı ve Operatörler',
    prompt:
      'Kullanıcının girdiği iki sayının toplamını ekrana yazdıran doğru Python kodu hangisidir?',
    options: [
      'sayi1 = input("birinci sayıyı giriniz")\nsayi2 = input("ikinci sayıyı giriniz")\ntoplam = sayi1 + sayi2\nprint(toplam)',
      'sayi1 = input("birinci sayıyı giriniz")\nsayi2 = input("ikinci sayıyı giriniz")\ntoplam = int(sayi1) + int(sayi2)\nprint(toplam)',
      'sayi1 = input("birinci sayıyı giriniz")\nsayi2 = input("ikinci sayıyı giriniz")\ntoplam = int(sayi1) * int(sayi2)\nprint(toplam)',
      'sayi1 = print("birinci sayıyı giriniz")\nsayi2 = print("ikinci sayıyı giriniz")\ninput(sayi1 + sayi2)',
    ],
    correctIndex: 1,
    isCodeOptions: true,
    explanation:
      'input() ile metin olarak alınan değerler int() ile tam sayıya dönüştürülüp toplandıktan sonra print() ile ekrana yazdırılır.',
  },
  {
    id: 11,
    author: 'Onur Alp Bay',
    category: 'Temel Girdi/Çıktı ve Operatörler',
    prompt:
      'Aşağıdaki seçeneklerden hangisinde Python’daki temel veri türlerinden 3 tanesi doğru olarak bir arada verilmiştir?',
    options: [
      'print, input, range',
      'while, for, if',
      'Sayısal veri, Metinsel veri, Mantıksal veri',
      'Toplama, Mod alma, Üs alma',
    ],
    correctIndex: 2,
    explanation:
      'Sayısal (int/float), Metinsel (str) ve Mantıksal (bool) veriler Python’ın temel veri türlerindendir.',
  },
  {
    id: 12,
    author: 'Onur Alp Bay',
    category: 'Temel Girdi/Çıktı ve Operatörler',
    prompt:
      'Python’daki aritmetiksel operatörlerden //, % ve ** sırasıyla hangi işlemleri yapar?',
    options: [
      'Virgüllü bölme, çarpma, toplama',
      'Üs alma, tam bölme, mod alma',
      'Çıkarma, yüzde hesaplama, iki kez çarpma',
      'Tam bölme, mod alma (kalan), üs alma',
    ],
    correctIndex: 3,
    explanation:
      'Python’da // tam bölme, % bölümden kalanı bulma (mod alma) ve ** üs alma işlemlerini gerçekleştirir.',
  },
  {
    id: 13,
    author: 'Ada Sağdıç, Muhammet Can Deligöz',
    category: 'Döngüler',
    prompt:
      '0 girilene kadar klavyeden girilen bütün sayıları toplayıp ekrana yazdıran doğru Python kodu hangisidir?',
    options: [
      'toplam = 0\nsayi = int(input("sayı giriniz"))\nwhile sayi != 0:\n    toplam += sayi\n    sayi = int(input("sayıyı giriniz"))\nprint(toplam)',
      'toplam = 0\nsayi = int(input("sayı giriniz"))\nwhile sayi == 0:\n    toplam += sayi\nprint(toplam)',
      'for k in range(0, 10):\n    print(k)',
      'toplam = 0\nsayi = int(input("sayı giriniz"))\nif sayi != 0:\n    print(sayi)',
    ],
    correctIndex: 0,
    isCodeOptions: true,
    explanation:
      'while sayi != 0 döngüsü kullanıcı 0 girene kadar her yeni sayıyı toplam değişkenine ekler ve döngü bitince toplamı ekrana yazar.',
  },
  {
    id: 14,
    author: 'Ada Sağdıç, Muhammet Can Deligöz',
    category: 'Döngüler',
    prompt:
      'Doğru parola (34) girilene kadar kullanıcıya tekrar parola sormaya devam eden doğru Python kodu hangisidir?',
    options: [
      'girilen_parola = int(input("parolayı giriniz"))\nwhile girilen_parola == 34:\n    girilen_parola = int(input("yanlış parola girdiniz tekrar deneyiniz"))\nprint(girilen_parola)',
      'girilen_parola = int(input("parolayı giriniz"))\nwhile girilen_parola != 34:\n    girilen_parola = int(input("yanlış parola girdiniz tekrar deneyiniz"))\nprint(girilen_parola)',
      'girilen_parola = int(input("parolayı giriniz"))\nif girilen_parola != 34:\n    print(34)',
      'for girilen_parola in range(34):\n    print("yanlış parola")',
    ],
    correctIndex: 1,
    isCodeOptions: true,
    explanation:
      'girilen_parola != 34 koşulu parola yanlış olduğu sürece kullanıcıdan tekrar parola ister; 34 girilince döngü sonlanır.',
  },
  {
    id: 15,
    author: 'Ada Sağdıç, Muhammet Can Deligöz',
    category: 'Döngüler',
    prompt:
      '1 ile 100 arasındaki çift sayıları (100 dahil) while döngüsü ile ekrana yazdıran doğru Python kodu hangisidir?',
    options: [
      'k = 1\nwhile k <= 100:\n    print(k)\n    k += 2',
      'k = 2\nwhile k >= 100:\n    print(k)\n    k += 2',
      'k = 2\nwhile k <= 100:\n    print(k)\n    k += 2',
      'k = 2\nwhile k <= 100:\n    print(k)\n    k += 1',
    ],
    correctIndex: 2,
    isCodeOptions: true,
    explanation:
      'k = 2 başlangıç değeri ve k += 2 artışı ile k <= 100 koşulu altında 2’den 100’e kadar tüm çift sayılar yazdırılır.',
  },
  {
    id: 16,
    author: 'Nisa Ela',
    category: 'Döngüler',
    prompt:
      '1 ile 100 arasındaki 3’ün katlarını ekrana yazdıran doğru for döngüsü hangisidir?',
    options: [
      'for k in range(3, 3, 100):\n    print(k)',
      'for k in range(1, 100, 3):\n    print(k)',
      'for k in range(1, 100, 1):\n    print(k)',
      'for k in range(3, 100, 3):\n    print(k)',
    ],
    correctIndex: 3,
    isCodeOptions: true,
    explanation:
      'range(3, 100, 3) 3’ten başlayarak 3’er artar ve 3, 6, 9, ..., 99 şeklinde 1 ile 100 arasındaki tüm 3’ün katlarını yazdırır.',
  },
  {
    id: 17,
    author: 'Nisa Ela',
    category: 'Döngüler',
    prompt: 'Ekrana 100 kere "nisaela" yazdıran doğru Python kodu hangisidir?',
    options: [
      'for k in range(100):\n    print("nisaela")',
      'for k in range(10):\n    print("nisaela")',
      'if k == 100:\n    print("nisaela")',
      'while True:\n    print("nisaela")',
    ],
    correctIndex: 0,
    isCodeOptions: true,
    explanation:
      'range(100) 0’dan 99’a kadar toplam 100 değer üretir; bu nedenle print("nisaela") satırı tam 100 kez çalışır.',
  },
  {
    id: 18,
    author: 'Nisa Ela',
    category: 'Temel Girdi/Çıktı ve Operatörler',
    prompt:
      '456 ile 210 sayılarını toplayıp ekrana yazdıran aşağıdaki kodun çıktısı nedir?',
    code: 'sayi1 = "456"\nsayi2 = "210"\ntoplam = int(sayi1) + int(sayi2)\nprint(toplam)',
    options: ['456210', '666', '246', '656'],
    correctIndex: 1,
    explanation:
      'int("456") + int("210") işlemi 456 + 210 = 666 sonucunu verir ve ekrana 666 yazdırılır.',
  },
  {
    id: 19,
    author: 'Asmin, Sahra',
    category: 'Döngüler',
    prompt: 'Aşağıdaki while döngüsü ekrana hangi sayıları yazdırır?',
    code: 'k = 2\nwhile k <= 100:\n    print(k)\n    k += 2',
    options: [
      '1’den 100’e kadar tüm tek sayıları',
      '1’den 100’e kadar tüm sayıları birer birer',
      '2’den 100’e kadar (100 dahil) olan çift sayıları',
      'Sadece 2 ve 100 sayılarını',
    ],
    correctIndex: 2,
    explanation:
      '2’den başlayıp her adımda 2 artarak 100’e kadar (<= 100 olduğu için 100 dahil) tüm çift sayılar ekrana yazdırılır.',
  },
  {
    id: 20,
    author: 'Asmin, Sahra',
    category: 'Döngüler',
    prompt:
      'Kullanıcıdan alınan sayıları tam sayıya çevirip toplayan bu döngüde boşluğa hangi fonksiyon gelmelidir?',
    code: 'toplam = 0\nk = 0\nwhile k < 5:\n    sayi = ..........(input("lütfen sayı giriniz"))\n    toplam += sayi\n    k += 1\nprint(toplam)',
    options: ['print', 'range', 'while', 'int'],
    correctIndex: 3,
    isCodeOptions: true,
    explanation:
      'input() ile gelen metin değerinin sayısal toplama işlemine girebilmesi için int() ile tam sayıya dönüştürülmesi gerekir.',
  },
  {
    id: 21,
    author: 'Asmin, Sahra',
    category: 'Döngüler',
    prompt:
      'Ekrana tam 100 kere "sahra" yazdırmak için range parantezinin içine hangi sayı yazılmalıdır?',
    code: 'for k in range(.....):\n    print("sahra")',
    options: ['100', '10', '99', '1'],
    correctIndex: 0,
    explanation:
      'range(100) ifadesi 0’dan 99’a kadar tam 100 tekrar yapar ve "sahra" metnini 100 kez ekrana yazdırır.',
  },
  {
    id: 22,
    author: 'Tuana, Berat (Divalar)',
    category: 'Koşul İfadeleri',
    prompt:
      'Kullanıcının girdiği yaşa göre yaş grubunu belirleyen aşağıdaki kodda 35 girildiğinde ekrana ne yazdırılır?',
    code: 'yas = int(input("Yaşı giriniz"))\nif yas <= 12:\n    print("çocuk")\nif yas > 12 and yas < 20:\n    print("genç")\nif yas >= 20 and yas <= 50:\n    print("yetişkin")\nif yas > 50:\n    print("yaşlı")',
    options: ['genç', 'yetişkin', 'çocuk', 'yaşlı'],
    correctIndex: 1,
    explanation:
      '35 değeri 20 ile 50 aralığında (yas >= 20 and yas <= 50) bulunduğu için ekrana "yetişkin" yazdırılır.',
  },
  {
    id: 23,
    author: 'Tuana, Berat (Divalar)',
    category: 'Döngüler',
    prompt:
      'Klavyeden girilen 5 sayıyı toplayan bu kodda noktalı yere hangi anahtar kelime gelmelidir?',
    code: 'toplam = 0\nk = 0\n....... k < 5:\n    sayi = int(input("lütfen sayı giriniz"))\n    toplam += sayi\n    k += 1\nprint(toplam)',
    options: ['if', 'for', 'while', 'else'],
    correctIndex: 2,
    isCodeOptions: true,
    explanation:
      'k < 5 koşulu doğru olduğu sürece bloğu tekrar çalıştıran döngü yapısı while anahtar kelimesiyle kurulur.',
  },
  {
    id: 24,
    author: 'Tuana, Berat (Divalar)',
    category: 'Döngüler',
    prompt: 'Aşağıdaki while döngüsünün ekrana yazdıracağı ilk 5 sayı hangisidir?',
    code: 'k = 2\nwhile k <= 100:\n    print(k)\n    k += 2',
    options: ['1, 2, 3, 4, 5', '0, 2, 4, 6, 8', '1, 3, 5, 7, 9', '2, 4, 6, 8, 10'],
    correctIndex: 3,
    explanation:
      'k = 2 ile başlayıp her turda 2 arttığı için ekrana yazdırılan ilk 5 sayı sırasıyla 2, 4, 6, 8, 10 olur.',
  },
];

export const QUESTIONS_10C: QuizQuestion[] = [
  {
    id: 1,
    author: 'Ege Ariel',
    category: 'Temel Girdi/Çıktı ve Operatörler',
    prompt:
      'Kullanıcının girdiği iki notun ortalamasını hesaplayıp ekrana yazdıran doğru Python kodu hangisidir?',
    options: [
      'not1 = int(input("öğrencinin birinci notu giriniz:"))\nnot2 = int(input("öğrencinin ikinci notu giriniz:"))\nortalama = (not1 + not2) / 2\nprint(ortalama)',
      'not1 = input("öğrencinin birinci notu giriniz:")\nnot2 = input("öğrencinin ikinci notu giriniz:")\nortalama = not1 + not2 / 2\nprint(ortalama)',
      'not1 = int(input("öğrencinin birinci notu giriniz:"))\nnot2 = int(input("öğrencinin ikinci notu giriniz:"))\nortalama = (not1 * not2) / 2\nprint(ortalama)',
      'not1 = print("öğrencinin birinci notu giriniz:")\nnot2 = print("öğrencinin ikinci notu giriniz:")\nprint(not1 + not2)',
    ],
    correctIndex: 0,
    isCodeOptions: true,
    explanation:
      'İki not int(input(...)) ile tam sayı olarak alınır, parantez içinde toplanıp 2’ye bölünür ve ortalama print() ile ekrana yazdırılır.',
  },
  {
    id: 2,
    author: 'Ege Ariel',
    category: 'Döngüler',
    prompt:
      '1 ile 100 arasındaki tek sayıları for döngüsü ile ekrana yazdıran doğru Python kodu hangisidir?',
    options: [
      'for k in range(2, 100, 2):\n    print(k)',
      'for k in range(1, 100, 2):\n    print(k)',
      'for k in range(1, 100, 1):\n    print(k)',
      'for k in range(100, 1, 2):\n    print(k)',
    ],
    correctIndex: 1,
    isCodeOptions: true,
    explanation:
      'range(1, 100, 2) 1’den başlayıp 2’şer artarak 1, 3, 5, ..., 99 şeklinde 1 ile 100 arasındaki tüm tek sayıları üretir.',
  },
  {
    id: 3,
    author: 'Ege Ariel',
    category: 'Döngüler',
    prompt:
      '0 girilene kadar girilen tüm sayıları toplayan aşağıdaki while döngüsünde boşluğa hangi ifade gelmelidir?',
    code: 'toplam = 0\nsayi = int(input("sayı giriniz"))\nwhile sayi != 0:\n    ..................\n    sayi = int(input("sayı giriniz"))\nprint(toplam)',
    options: ['toplam = sayi', 'sayi += 1', 'toplam += sayi', 'toplam -= sayi'],
    correctIndex: 2,
    isCodeOptions: true,
    explanation:
      'Girilen her sayıyı önceki toplama eklemek için toplam += sayi (yani toplam = toplam + sayi) ifadesi kullanılır.',
  },
  {
    id: 4,
    author: 'Ozan ve Kaan',
    category: 'Koşul İfadeleri',
    prompt:
      'Sipariş tutarına göre kargo ücreti belirleyen aşağıdaki kodda boşluğa hangi anahtar kelime gelmelidir?',
    code: 'ucret = int(input("sipariş tutarını giriniz"))\nif ucret > 0 and ucret <= 500:\n    print("kargo ücreti 120TL")\n.... ucret > 500 and ucret <= 1000:\n    print("kargo ücreti 60TL")\nelif ucret > 1000:\n    print("kargo ücretsiz")',
    options: ['else', 'while', 'for', 'elif'],
    correctIndex: 3,
    isCodeOptions: true,
    explanation:
      'İlk if koşulu sağlanmadığında yeni bir koşul kontrolü yapmak için elif anahtar kelimesi kullanılır.',
  },
  {
    id: 5,
    author: 'Ozan ve Kaan',
    category: 'Döngüler',
    prompt: 'Aşağıdaki for döngüsünün doğru çalışması için noktalı yere hangi değişken adı gelmelidir?',
    code: 'for .... in range(5, 10):\n    print(k)',
    options: ['k', 'range', 'print', '10'],
    correctIndex: 0,
    isCodeOptions: true,
    explanation:
      'Döngü gövdesinde print(k) yazıldığı için for döngüsünün sayaç değişkeni de k olmalıdır.',
  },
  {
    id: 6,
    author: 'Ozan ve Kaan',
    category: 'Döngüler',
    prompt:
      '0 girilene kadar klavyeden girilen tüm sayıları while döngüsü ile toplayan doğru Python kodu hangisidir?',
    options: [
      'toplam = 0\nsayi = int(input("sayı giriniz"))\nwhile sayi == 0:\n    toplam += sayi\nprint(toplam)',
      'toplam = 0\nsayi = int(input("sayı giriniz"))\nwhile sayi != 0:\n    toplam += sayi\n    sayi = int(input("sayı giriniz"))\nprint(toplam)',
      'for sayi in range(0, 10):\n    toplam = sayi\nprint(toplam)',
      'toplam = 0\nwhile True:\n    sayi = int(input("sayı giriniz"))\n    print(sayi)',
    ],
    correctIndex: 1,
    isCodeOptions: true,
    explanation:
      'sayi != 0 koşulu kullanıcı 0 girene kadar her sayıyı toplam değişkenine ekler ve 0 girildiğinde döngüyü bitirip toplamı yazar.',
  },
  {
    id: 7,
    author: 'Azra Alsaç',
    category: 'Temel Girdi/Çıktı ve Operatörler',
    prompt:
      'İki sayının toplamını hesaplayıp ekrana yazdıran aşağıdaki kodda boşluk yerine hangi satır gelmelidir?',
    code: 'sayi1 = int(input("birinci sayıyı giriniz"))\nsayi2 = int(input("ikinci sayıyı giriniz"))\n...........................\nprint(toplam)',
    options: [
      'toplam = sayi1 * sayi2',
      'toplam = sayi1 - sayi2',
      'toplam = sayi1 + sayi2',
      'sayi1 = sayi2',
    ],
    correctIndex: 2,
    isCodeOptions: true,
    explanation:
      'print(toplam) satırının iki sayının toplamını gösterebilmesi için önce toplam = sayi1 + sayi2 işlemi yapılmalıdır.',
  },
  {
    id: 8,
    author: 'Azra Alsaç',
    category: 'Koşul İfadeleri',
    prompt: 'Aşağıdaki bilet fiyatı hesaplama koduna göre Elif’in yaşı 19 ise ekrana ne yazdırılır?',
    code: 'yas = int(input("yaşınızı giriniz"))\nif yas > 0 and yas <= 18:\n    print("bilet fiyatınız 50tl")\nelif yas > 18 and yas <= 50:\n    print("bilet fiyatı 100tl")\nelif yas > 50:\n    print("bilet fiyatı 75tl")',
    options: [
      'bilet fiyatınız 50tl',
      'bilet fiyatı 75tl',
      'Hiçbir şey yazmaz',
      'bilet fiyatı 100tl',
    ],
    correctIndex: 3,
    explanation:
      '19 yaşı 18’den büyük ve 50’den küçük-eşit olduğu için elif yas > 18 and yas <= 50 bloğu çalışır ve "bilet fiyatı 100tl" yazdırılır.',
  },
  {
    id: 9,
    author: 'Azra Alsaç',
    category: 'Döngüler',
    prompt:
      '2’den 100’e kadar olan çift sayıları ekrana yazdırmak için aşağıdaki boşluğa ne gelmelidir?',
    code: 'for k in range(2, 100, 2):\n    print(...)',
    options: ['k', '2', '100', 'range'],
    correctIndex: 0,
    isCodeOptions: true,
    explanation:
      'Her adımda değişen döngü değerini ekrana yazdırmak için print() içine döngü değişkeni olan k yazılmalıdır.',
  },
  {
    id: 10,
    author: 'Hafsa, Duygu ve Ecrin',
    category: 'Temel Girdi/Çıktı ve Operatörler',
    prompt:
      'İki notun ortalamasını bulan aşağıdaki kodda birinci not 70, ikinci not 90 girilirse ekrana kaç yazdırılır?',
    code: 'not1 = int(input("birinci notu giriniz:"))\nnot2 = int(input("ikinci notu giriniz:"))\nortalama = (not1 + not2) / 2\nprint(ortalama)',
    options: ['160', '80.0', '75.0', '85.0'],
    correctIndex: 1,
    explanation:
      '(70 + 90) / 2 = 160 / 2 = 80.0 sonucunu verir; Python’da / operatörü ondalıklı (float) sonuç döndürür.',
  },
  {
    id: 11,
    author: 'Hafsa, Duygu ve Ecrin',
    category: 'Koşul İfadeleri',
    prompt:
      'Aşağıdaki kargo hesaplama kodunda boş bırakılan noktalı yere hangi ifade yazılmalıdır?',
    code: 'siparis_tutari = int(input("sipariş tutarını giriniz:"))\nif siparis_tutari >= 0 and siparis_tutari <= 500:\n    print("kargo ücretiniz 120 TL")\nelif siparis_tutari >= 501 and siparis_tutari <= 999:\n    print("kargo ücretiniz 60 TL")\n........... siparis_tutari >= 1000:\n    print("kargo ücretsiz")',
    options: ['else', 'while', 'elif', 'for'],
    correctIndex: 2,
    isCodeOptions: true,
    explanation:
      'Yanında siparis_tutari >= 1000 koşulu bulunduğu için else değil elif kullanılmalıdır.',
  },
  {
    id: 12,
    author: 'Hafsa, Duygu ve Ecrin',
    category: 'Döngüler',
    prompt: 'Aşağıdaki Python kodundaki yazım hatası nedir?',
    code: 'parola = int(input("parolayı giriniz"))\nwhile parola != 231111:\n    print("yanlış tekrar dene")\n    parola = int(input("parolayı giriniz"))\nprint:("giriş başarılı")',
    options: [
      'while satırının sonunda iki nokta (:) olmamalıdır',
      'int(input(...)) ifadesi hatalıdır',
      '!= operatörü Python’da kullanılmaz',
      'Son satırdaki print kelimesinin yanında fazladan iki nokta (:) vardır',
    ],
    correctIndex: 3,
    explanation:
      'Fonksiyon çağrısında fonksiyon adı ile parantez arasına : konulmaz; son satır print("giriş başarılı") şeklinde düzeltilmelidir.',
  },
  {
    id: 13,
    author: 'Asya İpek',
    category: 'Koşul İfadeleri',
    prompt: 'Aşağıdaki bilet fiyatı koduna göre yaş 40 girilirse ekranda ne gösterilir?',
    code: 'yas = int(input("yaşınızı giriniz"))\nif yas > 0 and yas <= 18:\n    print("bilet fiyatınız 50tl")\nelif yas > 18 and yas <= 50:\n    print("bilet fiyatı 100tl")\nelif yas > 50:\n    print("bilet fiyatı 75tl")',
    options: [
      'bilet fiyatı 100tl',
      'bilet fiyatınız 50tl',
      'bilet fiyatı 75tl',
      '40',
    ],
    correctIndex: 0,
    explanation:
      '40 değeri 18’den büyük ve 50’den küçük-eşit olduğu için ikinci blok çalışır ve "bilet fiyatı 100tl" yazdırılır.',
  },
  {
    id: 14,
    author: 'Asya İpek',
    category: 'Koşul İfadeleri',
    prompt:
      'Kullanıcının girdiği yaşa göre ekrana "oy kullanabilir" veya "oy kullanamazsın" yazan doğru Python kodu hangisidir?',
    options: [
      'yas = int(input("yaşınızı giriniz."))\nif yas < 18:\n    print("oy kullanabilir")\nelse:\n    print("oy kullanamazsın")',
      'yas = int(input("yaşınızı giriniz."))\nif yas >= 18:\n    print("oy kullanabilir")\nelse:\n    print("oy kullanamazsın")',
      'yas = input("yaşınızı giriniz.")\nwhile yas >= 18:\n    print("oy kullanabilir")',
      'for yas in range(18):\n    print("oy kullanabilir")',
    ],
    correctIndex: 1,
    isCodeOptions: true,
    explanation:
      'Yaş int() ile sayıya dönüştürülür; 18 ve üzeri için if yas >= 18 bloğu, 18 altı için else bloğu çalışır.',
  },
  {
    id: 15,
    author: 'Asya İpek',
    category: 'Döngüler',
    prompt:
      '1 ile 100 arasındaki çift sayıları while döngüsü ile yazdırmak için yazılan aşağıdaki hatalı kod nasıl düzeltilmelidir?',
    code: 'k = 1\nwhile k <= 100:\n    print(k)\n    k += 1',
    options: [
      'while k >= 100 yapılmalıdır',
      'k = 1 kalmalı ve k += 2 yapılmalıdır',
      'k = 2 ile başlamalı ve artış k += 2 olmalıdır',
      'print(k) satırı döngünün dışına alınmalıdır',
    ],
    correctIndex: 2,
    explanation:
      'Mevcut kod 1’den 100’e kadar tüm sayıları yazdırır; yalnızca çift sayılar için k = 2 başlangıç değeri ve k += 2 artışı kullanılmalıdır.',
  },
  {
    id: 16,
    author: 'Hüseyin Buğra Yerlikaya, Atmaca',
    category: 'Koşul İfadeleri',
    prompt: 'Aşağıdaki Python kodu ne iş yapmaktadır?',
    code: 'yas = int(input("yaşınızı giriniz"))\nif yas > 0 and yas <= 18:\n    print("bilet fiyatınız 50 tl")\nelif yas > 18 and yas <= 50:\n    print("bilet fiyatı 100 tl")\nelif yas > 50:\n    print("bilet fiyatı 75 tl")',
    options: [
      'Kullanıcının doğum yılını hesaplayıp ekrana yazar',
      '1’den 50’ye kadar olan sayıları toplar',
      'Kullanıcının oy kullanıp kullanamayacağını kontrol eder',
      'Kullanıcının girdiği yaş aralığına göre ödeyeceği bilet fiyatını (50 TL, 100 TL veya 75 TL) ekrana yazar',
    ],
    correctIndex: 3,
    explanation:
      'Kod, girilen yaşa göre 1–18 yaş için 50 TL, 19–50 yaş için 100 TL ve 50 yaş üzeri için 75 TL bilet ücretini ekrana yazdırır.',
  },
  {
    id: 17,
    author: 'Hüseyin Buğra Yerlikaya, Atmaca',
    category: 'Koşul İfadeleri',
    prompt: 'Aşağıdaki Python kodunun amacı nedir?',
    code: 'ort = int(input("ortalamayı giriniz"))\nif ort < 50:\n    print("kaldı")\nif ort >= 50 and ort < 70:\n    print("düz geçti")\nif ort >= 70 and ort < 85:\n    print("teşekkür aldı")\nif ort >= 85 and ort <= 100:\n    print("takdir aldı")',
    options: [
      'Kullanıcının girdiği not ortalamasına göre kaldı, düz geçti, teşekkür aldı veya takdir aldı durumunu ekrana yazdırmak',
      'Kullanıcının girdiği 4 sayının ortalamasını hesaplamak',
      '50’den 100’e kadar tüm sayıları ekrana yazdırmak',
      'Kullanıcının kargo ücretini hesaplamak',
    ],
    correctIndex: 0,
    explanation:
      'Kod, girilen ortalamayı dört farklı aralıkta kontrol ederek öğrencinin geçme ve belge durumunu ekrana yazar.',
  },
  {
    id: 18,
    author: 'Hüseyin Buğra Yerlikaya, Atmaca',
    category: 'Koşul İfadeleri',
    prompt: 'Aşağıdaki kod ne yapmayı amaçlamıştır?',
    code: 'yas = int(input("yaşınızı giriniz"))\nif yas >= 18:\n    print("oy kullanabilirsin")\nelse:\n    print("oy kullanamazsın")',
    options: [
      'Kullanıcının 18 yaşına kaç yıl kaldığını hesaplamak',
      'Kullanıcının girdiği yaşa göre oy kullanabilir veya oy kullanamaz bilgisini ekrana yazdırmak',
      '18 kişiden yaş bilgisi alıp toplamak',
      'Kullanıcının bilet fiyatını hesaplamak',
    ],
    correctIndex: 1,
    explanation:
      'Girilen yaş 18 veya üzerindeyse "oy kullanabilirsin", 18’den küçükse "oy kullanamazsın" çıktısını üretir.',
  },
  {
    id: 19,
    author: 'Ali Yiğit Öztürk - Rüzgar Erdal Boyoğlu',
    category: 'Koşul İfadeleri',
    prompt:
      'Bilet almak isteyen kişi 25 yaşında ise aşağıdaki kod ekrana ne yazdırır?',
    code: 'yas = int(input("yaşınızı giriniz"))\nif yas > 0 and yas <= 18:\n    print("bilet fiyatınız 50 türk lirası")\nelif yas > 18 and yas <= 50:\n    print("bilet fiyatınız 100 türk lirası")\nelif yas > 50:\n    print("bilet fiyatınız 75 türk lirası")',
    options: [
      'bilet fiyatınız 50 türk lirası',
      'bilet fiyatınız 75 türk lirası',
      'bilet fiyatınız 100 türk lirası',
      '25',
    ],
    correctIndex: 2,
    explanation:
      '25 yaşı 18 < 25 <= 50 aralığında yer aldığı için ikinci blok çalışır ve "bilet fiyatınız 100 türk lirası" yazdırılır.',
  },
  {
    id: 20,
    author: 'Ali Yiğit Öztürk - Rüzgar Erdal Boyoğlu',
    category: 'Döngüler',
    prompt:
      'Girilen 5 notu döngü ile toplayan aşağıdaki kodda boşluğa hangi anahtar kelime yazılmalıdır?',
    code: 'toplam = 0\nk = 0\n......... k < 5:\n    sayi = int(input("notu giriniz"))\n    toplam += sayi\n    k += 1\nprint(toplam)',
    options: ['if', 'for', 'elif', 'while'],
    correctIndex: 3,
    isCodeOptions: true,
    explanation:
      'k < 5 koşulu doğru olduğu sürece döngüyü tekrar eden yapı while anahtar kelimesi ile yazılır.',
  },
  {
    id: 21,
    author: 'Ali Yiğit Öztürk - Rüzgar Erdal Boyoğlu',
    category: 'Koşul İfadeleri',
    prompt:
      'Havanın sıcaklığı 30 derece olarak girildiğinde aşağıdaki kod ekrana ne yazdırır?',
    code: 'derece = int(input("sıcaklık derecesini giriniz"))\nif derece < 10:\n    print("hava soğuk")\nif derece >= 10 and derece < 25:\n    print("hava ılık")\nif derece >= 25:\n    print("hava sıcak")',
    options: ['hava sıcak', 'hava ılık', 'hava soğuk', '30'],
    correctIndex: 0,
    explanation:
      '30 >= 25 koşulu doğru olduğundan son if bloğu çalışır ve ekrana "hava sıcak" yazdırılır.',
  },
  {
    id: 22,
    author: 'Berra Bayrak, Medine Yurt',
    category: 'Koşul İfadeleri',
    prompt: 'Aşağıdaki kodda boşluk bırakılan yere hangi ifade gelmelidir?',
    code: 'yas = int(input("yaşınızı giriniz"))\n.... yas > 0 and yas <= 18:\n    print("bilet fiyatı 50 TL")\nelif yas > 18 and yas <= 50:\n    print("bilet fiyatı 100 TL")\nelif yas > 50:\n    print("bilet fiyatı 75 TL")',
    options: ['elif', 'if', 'else', 'while'],
    correctIndex: 1,
    isCodeOptions: true,
    explanation:
      'Koşullu karar yapıları her zaman if anahtar kelimesiyle başlar; sonraki alternatif koşullar elif ile yazılır.',
  },
  {
    id: 23,
    author: 'Berra Bayrak, Medine Yurt',
    category: 'Döngüler',
    prompt: 'Aşağıdaki for döngüsü çalıştırıldığında ekrana sırasıyla ne yazdırılır?',
    code: 'for harfler in "dede":\n    print(harfler)',
    options: [
      '4 defa "dede"',
      'Yalnızca "d"',
      'Alt alta d, e, d, e harfleri',
      '1, 2, 3, 4 sayıları',
    ],
    correctIndex: 2,
    explanation:
      'for döngüsü "dede" metninin her karakterini tek tek harfler değişkenine atar ve her adımda bir harf (d, e, d, e) yazdırır.',
  },
  {
    id: 24,
    author: 'Berra Bayrak, Medine Yurt',
    category: 'Döngüler',
    prompt:
      '1 ile 100 arasındaki 3’ün katlarını for döngüsü ile ekrana yazdıran kod hangisidir?',
    options: [
      'for c in range(1, 100, 3):\n    print(c)',
      'for c in range(3, 3, 100):\n    print(c)',
      'for c in range(0, 3, 1):\n    print(c)',
      'for c in range(3, 100, 3):\n    print(c)',
    ],
    correctIndex: 3,
    isCodeOptions: true,
    explanation:
      'range(3, 100, 3) 3’ten başlayıp 3’er artarak 3, 6, 9, ..., 99 şeklinde 1 ile 100 arasındaki 3’ün katlarını yazdırır.',
  },
  {
    id: 25,
    author: 'Mina / Pelin',
    category: 'Koşul İfadeleri',
    prompt:
      'Aşağıdaki koda göre yaş 18’den küçük (örneğin 15) girilirse bilet fiyatı kaç TL olur?',
    code: 'yas = int(input("yaşınızı giriniz"))\nif yas > 0 and yas <= 18:\n    print("bilet fiyatınız 50 tl")\nelif yas > 18 and yas <= 50:\n    print("bilet fiyatı 100 tl")\nelif yas > 50:\n    print("bilet fiyatı 75 tl")',
    options: ['50 TL', '100 TL', '75 TL', 'Ücretsiz'],
    correctIndex: 0,
    explanation:
      '0 < yaş <= 18 aralığındaki tüm yaşlar için ilk if bloğu çalışır ve bilet fiyatı 50 TL olarak yazdırılır.',
  },
  {
    id: 26,
    author: 'Mina / Pelin',
    category: 'Koşul İfadeleri',
    prompt: 'Aşağıdaki kodda yaş olarak 23 girilirse ekranda ne yazar?',
    code: 'yas = int(input("yaşınızı giriniz"))\nif yas >= 18:\n    print("oy kullanabilirsin")\nelse:\n    print("oy kullanamazsın")',
    options: ['oy kullanamazsın', 'oy kullanabilirsin', '23', '18'],
    correctIndex: 1,
    explanation:
      '23 >= 18 koşulu doğru olduğu için if bloğu çalışır ve ekranda "oy kullanabilirsin" yazar.',
  },
  {
    id: 27,
    author: 'Mina / Pelin',
    category: 'Döngüler',
    prompt:
      '300’den 1’e kadar geriye doğru tüm sayıları for döngüsüyle ekrana yazdıran doğru Python kodu hangisidir?',
    options: [
      'for k in range(1, 300, -1):\n    print(k)',
      'for k in range(300, 0, 1):\n    print(k)',
      'for k in range(300, 0, -1):\n    print(k)',
      'for k in range(300, 1, 1):\n    print(k)',
    ],
    correctIndex: 2,
    isCodeOptions: true,
    explanation:
      'Geriye doğru saymak için başlangıç 300, bitiş 0 (1 dahil olsun diye) ve artış adımı -1 olmalıdır: range(300, 0, -1).',
  },
];

export const QUESTIONS_BY_CLASS: Record<ClassId, QuizQuestion[]> = {
  '10/C': QUESTIONS_10C,
  '10/A': QUESTIONS_10A,
  '10/D': QUESTIONS_10D,
  '10/G': QUESTIONS_10G,
  '10/B': QUESTIONS_10B,
  '10/F': QUESTIONS_10F,
};

export function getQuestionsForClass(classId: ClassId): QuizQuestion[] {
  return QUESTIONS_BY_CLASS[classId];
}

export function getCategoriesForClass(classId: ClassId): QuestionCategory[] {
  const meta = CLASS_LIST.find((c) => c.id === classId);
  return meta ? meta.categories : CLASS_LIST[0].categories;
}

export function inferClassId(
  scopeLabel: string,
  studentName: string,
  responseCategories?: string[]
): ClassId {
  const scope = scopeLabel.toLowerCase();
  if (scope.startsWith('10/c') || scope.startsWith('10-c')) return '10/C';
  if (scope.startsWith('10/a') || scope.startsWith('10-a')) return '10/A';
  if (scope.startsWith('10/d') || scope.startsWith('10-d')) return '10/D';
  if (scope.startsWith('10/g') || scope.startsWith('10-g')) return '10/G';
  if (scope.startsWith('10/b') || scope.startsWith('10-b')) return '10/B';
  if (scope.startsWith('10/f') || scope.startsWith('10-f')) return '10/F';

  if (responseCategories && responseCategories.length > 0) {
    if (responseCategories.some((c) => c === 'Temel Girdi/Çıktı ve Bilişim')) {
      return '10/B';
    }
    if (responseCategories.some((c) => c === 'Temel Girdi/Çıktı ve Operatörler')) {
      return '10/F';
    }
  }

  const name = studentName.toLowerCase();
  if (/\b10[\s/-]*c\b/.test(name)) return '10/C';
  if (/\b10[\s/-]*a\b/.test(name)) return '10/A';
  if (/\b10[\s/-]*d\b/.test(name)) return '10/D';
  if (/\b10[\s/-]*g\b/.test(name)) return '10/G';
  if (/\b10[\s/-]*b\b/.test(name)) return '10/B';
  if (/\b10[\s/-]*f\b/.test(name)) return '10/F';

  // Earlier submissions before multi-class tagging belonged to 10/F
  return '10/F';
}
