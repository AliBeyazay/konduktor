# Kondüktör (eski adı Avrupa Rayları) – çevrimiçi kurulum

- Canlı adres: https://konduktor-mauve.vercel.app/ (GitHub `konduktor` deposu → Vercel, 1 Ekim 2026). Kullanıcının bilgisayarından açıldı; Firebase bağlantısı ve veritabanı yazma/okuma doğrulandı. QR kod bu adrese gidiyor.
- Güncelleme: GitHub'daki `index.html` değiştirilir, Vercel otomatik yayınlar.
- Vercel bağlantısının (connector) bu takımda proje oluşturma yetkisi yok; proje kullanıcı tarafından panelden oluşturuldu.
- Oyunun adı "Kondüktör" (tüm dillerde; deste amblemi "K").
- Netlify (`tickettoridee.netlify.app`) Türkiye'de açılmıyor (BTK, 21 Şubat 2025'te tüm netlify.app alan adını engelledi). vercel.app 2023'te engellenmişti; şimdilik açık görünüyor, mobil veriyle de test edilmeli. Kalıcı çözüm: kendi alan adı.
- Firebase projesi: `avrupa-raylari` (Spark / ücretsiz plan, Analytics ve Gemini kapalı)
- Realtime Database: https://avrupa-raylari-default-rtdb.europe-west1.firebasedatabase.app (Belçika)
- Kurallar: yalnızca `games/<4 büyük harf>` okunur/yazılır; geri kalan her şey kapalı.
- Web uygulaması: `avrupa-raylari-web`. Ayar kodu (`window.FIREBASE_CONFIG`) ve Firebase compat SDK 10.12.2 oyunun `index.html` dosyasına eklendi.

## Davet bağlantısı (2 Ekim 2026)
- Lobide "Arkadaşlarını davet et" kutusu: QR kod + "Paylaş" (telefonun kendi paylaş menüsü; yoksa kopyalar) + "Bağlantıyı kopyala" + bağlantının kendisi. Bağlantı biçimi: `https://konduktor-mauve.vercel.app/?oda=ABCD`.
- Bağlantıyla gelen: kurulum ekranı doğrudan Online sekmesinde açılır, harita seçimi gizlenir, "ABCD odasına davet edildin" kutusu, oda kodu dolu, imleç ad alanında; ad yazıp Enter/Katıl yeterli. Lobiye girince adres çubuğundaki `?oda=` temizlenir.
- Kutu yalnızca Firebase'li sürümde (Vercel `index.html`) ve http(s) adresinde görünür; claude.ai önizlemesinde bağlantı işe yaramayacağı için gizli, orada oda kodu eskisi gibi.
- QR üretici: qrcode-generator 1.4.4 (Kazuhiko Arase, MIT), küçültülmüş hâli (~20 KB) dosyaya gömülü; dış bağlantı yok. Üretilen QR bağımsız bir okuyucuyla (OpenCV) doğru bağlantıya çözüldü.
- Test: `ux/fakefb.js` (sahte Firebase, tarayıcı deposu üzerinde) + `ux/step6.py` (masaüstü) ve `ux/step6b.py` (yatay telefonda ev sahibi, dikey telefonda misafir; paylaş, katıl, oyunu başlat).

- Google Play notu: mekanikler serbest ama harita/şehir ağı ve isim izleri Ticket to Ride'dan ayrıştırılmalı; yeni hesaplarda 12 test kullanıcısı × 14 gün kapalı test gerekiyor.
