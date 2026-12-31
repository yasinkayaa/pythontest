# Python 10/A, 10/B, 10/C, 10/D, 10/F & 10/G Değerlendirme Platformu

10/C (27 soru), 10/A (24 soru), 10/D (24 soru), 10/G (36 soru), 10/B (33 soru) ve 10/F (33 soru) sınıflarının soru toplama tablolarındaki soruların tek tek çözülebileceği, her soru için **Kolay / Orta / Zor** değerlendirmesi alınabilen, sonuçların **Supabase** veritabanına kaydedildiği ve yalnızca yetkili öğretmenin erişebildiği **Yönetici Paneli** içeren web uygulaması.

## Özellikler

- **Çoklu sınıf desteği:** 10/C (27 soru), 10/A (24 soru), 10/D (24 soru), 10/G (36 soru), 10/B (33 soru) ve 10/F (33 soru) sınıfları için ayrı soru havuzları.
- **Zorunlu öğrenci adı ve zorluk oylaması:** Öğrenciler ad-soyad girmeden başlayamaz ve her soruyu **Kolay / Orta / Zor** olarak değerlendirir.
- **Korumalı Yönetici Paneli (`/yonetici`):** Yalnızca Supabase Authentication ile oluşturulan öğretmen hesabıyla giriş yapılarak sınıf durumları, öğrenci sonuçları ve soru bazlı doğruluk/zorluk analizleri görüntülenebilir.

## Supabase Kurulumu ve Yönetici Hesabı

1. **Veritabanı ve RLS kuralları:** Supabase Dashboard → **SQL Editor** ekranında [`supabase/schema.sql`](supabase/schema.sql) dosyasını çalıştırın.
   - Bu şema öğrencilerin (`anon`) yalnızca yeni sınav sonucu eklemesine (`INSERT`) izin verir; diğer öğrencilerin sonuçlarını okumalarını engeller.
   - Yalnızca giriş yapmış öğretmen (`authenticated`) kayıtları okuyabilir (`SELECT`).
2. **Yönetici hesabı oluşturma:**
   - Supabase Dashboard → **Authentication → Users → Add user → Create new user** yolunu izleyin.
   - Kendi e-posta adresinizi ve şifrenizi girin, **Auto Confirm User** seçeneğini işaretleyip kaydedin.
   - Uygulamada kayıt (sign-up) ekranı kapalıdır; bu nedenle sizden başka kimse yönetici hesabı oluşturamaz.
3. **Ortam değişkenleri (Vercel):**
   - **Project Settings → API** bölümünden `Project URL` ve `anon public` anahtarını alıp Vercel **Environment Variables** bölümüne `VITE_SUPABASE_URL` ve `VITE_SUPABASE_ANON_KEY` olarak ekleyin.

## Yönetici Paneline Erişim

- Doğrudan `https://siteniz.vercel.app/yonetici` adresine giderek veya sayfa altındaki **Yönetici** bağlantısına tıklayarak öğretmen e-postanız ve şifrenizle giriş yapabilirsiniz.
