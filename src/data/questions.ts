export type ClassId = '10/B' | '10/F';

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

export const QUESTIONS_BY_CLASS: Record<ClassId, QuizQuestion[]> = {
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
  if (/\b10[\s/-]*b\b/.test(name)) return '10/B';
  if (/\b10[\s/-]*f\b/.test(name)) return '10/F';

  // Earlier submissions before multi-class tagging belonged to 10/F
  return '10/F';
}
