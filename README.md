# Python 10/F Değerlendirme Testi

10/F sınıfı soru toplama tablosundaki 33 Python sorusunun tek tek çözülebileceği, her soru için **Kolay / Orta / Zor** değerlendirmesi alınabilen ve sonuçların **Supabase** veritabanına kaydedildiği web uygulaması.

## Özellikler

- **Zorunlu öğrenci adı girişi:** Öğrenciler ad-soyad girmeden teste başlayamaz.
- **Tek tek soru çözme ve zorluk oylaması:** Her soruda şık seçimi yanında **Kolay / Orta / Zor** zorluk derecesi seçimi zorunludur.
- **Test sonu analiz karnesi:** 100 üzerinden puan, doğru/yanlış/boş dağılımı, konu bazlı başarı yüzdeleri, soru bazlı çözüm açıklamaları, zorluk değerlendirme özeti ve yazdırma desteği.
- **Supabase veritabanı kaydı:** Öğrenci adı, toplam puan, doğru/yanlış/boş sayıları, süre, her soruya verilen cevap ve zorluk değerlendirmesi `quiz_attempts` ve `question_responses` tablolarına kaydedilir.

## Supabase Kurulumu

1. [supabase.com](https://supabase.com) üzerinde yeni bir proje oluşturun.
2. **SQL Editor** ekranını açın ve bu projedeki [`supabase/schema.sql`](supabase/schema.sql) dosyasının içeriğini yapıştırıp **Run** butonuna basın.
   - Bu komut `quiz_attempts` ve `question_responses` tablolarını, veri doğrulama kurallarını ve Row Level Security (RLS) politikalarını oluşturur.
3. **Project Settings → API** bölümünden şu iki değeri kopyalayın:
   - `Project URL` → `VITE_SUPABASE_URL`
   - `anon public` key → `VITE_SUPABASE_ANON_KEY`

## Yerel Geliştirme

`.env.example` dosyasını `.env` olarak kopyalayıp Supabase bilgilerinizi girin, ardından çalıştırın:

```bash
npm install
npm run dev
```

## GitHub Üzerinden Vercel'de Yayınlama

1. Değişiklikleri GitHub deponuza gönderin.
2. Vercel projenizde **Settings → Environment Variables** bölümüne şu iki değişkeni ekleyin:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
3. **Deployments** ekranından yeniden dağıtım (**Redeploy**) yapın.
