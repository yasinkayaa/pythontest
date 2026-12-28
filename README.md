# Python 10/F Değerlendirme Testi

10/F sınıfı soru toplama tablosundaki 33 Python sorusunun tek tek çözülebileceği ve test sonunda doğru, yanlış ve boş yanıtların ayrıntılı olarak gösterildiği web uygulaması.

## Özellikler

- **Tek tek soru çözme ekranı:** Soru haritası, süre sayacı, klavye kısayolları (`A–D` / `1–4` ve yön tuşları) ve kod renklendirme.
- **Konu ve sıra seçenekleri:** Tüm sorular (33) veya konu bazlı (*Döngüler*, *Koşul İfadeleri*, *Temel Girdi/Çıktı ve Operatörler*) seçim, soru ve şık karıştırma.
- **Test sonu analiz karnesi:** 100 üzerinden puan, doğru/yanlış/boş dağılımı, konu bazlı başarı yüzdeleri, soru bazlı çözüm açıklamaları, yalnızca yanlışları tekrar çözme ve yazdırma desteği.
- **Soru havuzu görünümü:** Öğretmen ve öğrenciler için cevapları açıp kapatarak tüm soruları inceleme imkânı.

## Yerel Geliştirme

```bash
npm install
npm run dev
```

Üretim derlemesi için:

```bash
npm run build
npm run preview
```

## GitHub Üzerinden Vercel'de Yayınlama

Proje doğrudan Vercel üzerinde statik Vite uygulaması olarak yayınlanacak şekilde (`vercel.json` dâhil) yapılandırılmıştır. Ek ortam değişkeni (API anahtarı veya veritabanı) gerektirmez.

1. Projeyi GitHub deponuza gönderin:
   ```bash
   git init
   git add .
   git commit -m "Python 10/F sınav uygulaması"
   git branch -M main
   git remote add origin https://github.com/KULLANICI_ADINIZ/DEPO_ADINIZ.git
   git push -u origin main
   ```
2. [vercel.com](https://vercel.com) adresinde GitHub hesabınızla oturum açın ve **Add New → Project** seçeneğine tıklayın.
3. GitHub deponuzu seçip **Import** butonuna basın.
4. Vercel, `vercel.json` dosyasını otomatik olarak algılayacaktır:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. **Deploy** butonuna tıklayın; birkaç saniye içinde öğrencilerle paylaşabileceğiniz canlı URL oluşturulur.
