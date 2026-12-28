export type QuestionCategory =
  | 'Koşul İfadeleri'
  | 'Döngüler'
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

export const CATEGORIES: QuestionCategory[] = [
  'Koşul İfadeleri',
  'Döngüler',
  'Temel Girdi/Çıktı ve Bilişim',
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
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
    prompt: 'Aşağıdaki yaş sınıflandırma koduna göre 29 yaşında olan bir kişi hangi kategoriye girer?',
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
      'İlk satırdaki 1200 > 500 şartı doğru çıktığı için Python "kargo ücreti 50 tl" yazar ve alt satırdaki elif ucret > 1000 kontrolüne hiç bakmaz. (Doğru sıralamada önce 1000 kontrol edilmelidir.)',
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
