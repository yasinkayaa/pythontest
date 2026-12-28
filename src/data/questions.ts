export type QuestionCategory =
  | 'Döngüler'
  | 'Koşul İfadeleri'
  | 'Temel Girdi/Çıktı ve Operatörler';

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

export const CATEGORIES: QuestionCategory[] = [
  'Döngüler',
  'Koşul İfadeleri',
  'Temel Girdi/Çıktı ve Operatörler',
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    author: 'Hüseyin Gedik (10/F 874)',
    category: 'Döngüler',
    prompt: 'Python’da range() fonksiyonu 2 sayıdan oluşuyorsa bu değerler sırasıyla neyi ifade eder?',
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
      'k = 0 ile başlanıp k < 10 koşulu sağlanırken her adımda k += 1 ile sayaç artırıldığında tam 10 kez "Merhaba" yazdırılır. Sayaç artırılmazsa sonsuz döngü oluşur.',
  },
  {
    id: 4,
    author: 'Kerem Talha Temur',
    category: 'Koşul İfadeleri',
    prompt: 'Aşağıdaki kodda ortalaması 50’nin altında olan öğrenci için boş bırakılan yere hangisi gelmelidir?',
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
      'a*b+c = 5*3+10 = 25; c%d = 10%7 = 3 (kalan); b**a = 3^5 = 243; d==a (7==5) = False. (Ayrıca not a-b>d -> True ve b*c>a*d or a>b -> True olur.)',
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
      '1’den başlayıp 2’şer artırarak ilerleyen range(1, 100, 2) ifadesi 1, 3, 5, ..., 99 tek sayılarını üretir. Artış 1 olursa tüm sayılar yazdırılır.',
  },
  {
    id: 8,
    author: 'Aras (10/F)',
    category: 'Temel Girdi/Çıktı ve Operatörler',
    prompt: 'Kullanıcıdan yaş bilgisini alıp tam sayıya çeviren ve ekrana yazdıran doğru program hangisidir?',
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
    prompt: 'Aşağıdaki yaşa göre ücret hesaplayan kodda noktalı bölüme hangi fonksiyon yazılmalıdır?',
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
    prompt: 'Python programlama dilinde kullanıcıdan klavye yoluyla veri (girdi) almak için hangi fonksiyon kullanılır?',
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
      'sayac 1’den başlar; 1, 2 ve 3 değerlerinde sayac <= 3 koşulu sağlandığı için bu üç sayı alt alta yazdırılır. 4 olunca döngü biter.',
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
    prompt: 'Metinsel ifadenin karakterlerini for döngüsü ile tek tek ekrana yazan bu kodun çıktısı nedir?',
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
    prompt: 'Aşağıdakilerden hangisi en çok kullanılan Python IDE ve kod geliştirme ortamları arasında yer alır?',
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
    prompt: 'Aşağıdaki koşulun olumsuz durumunu (ortalama 50’den küçükse "kaldı" yazdırma) hangi kod ifade eder?',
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
    explanation: 'Ekrana "çocuk" ve "genç" metinlerini yazdırmak için print() fonksiyonu kullanılır.',
  },
  {
    id: 27,
    author: 'Arda Alp, Cesur Yabaş',
    category: 'Temel Girdi/Çıktı ve Operatörler',
    prompt: 'Kullanıcının girdiği iki sınav notunun ortalamasını ekrana yazdırmak için boş satır nasıl tamamlanır?',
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
    prompt: 'Yaş aralıklarını sıralı biçimde tamamlayan aşağıdaki kodda boşluklara sırasıyla hangileri gelmelidir?',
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
    prompt: 'Sıcaklık 0 ile 20 derece arasındayken ekrana yazılacak uygun ifade aşağıdakilerden hangisidir?',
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
    prompt: 'Yukarıdaki koda göre kullanıcı yılı 2026 girdiğinde ekrana tam olarak ne yazdırılır?',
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
    prompt: '1’den 10’a kadar olan çift sayıları hedefleyen bu sorunun cevabı hangi seçenekte doğru verilmiştir?',
    code: "# for döngüsü ile 1'den 10'a kadar çift sayıları ekrana yazma\nfor sayilar in range(2, 11, 2):\n    print(sayilar)",
    options: ['2, 4, 6, 8, 10', '1, 3, 5, 7, 9', '0, 1, 2, 3, 4', '2, 4, 6, 8'],
    correctIndex: 0,
    explanation:
      '1’den 10’a kadar (10 dahil) çift sayılar 2, 4, 6, 8 ve 10’dur. İpucu: Metin olarak "246810" üzerinde dönülürse 1 ve 0 ayrı basamak olarak yazılır; bu nedenle range(2, 11, 2) kullanmak doğrudur.',
  },
];
