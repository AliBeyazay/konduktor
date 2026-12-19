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

## Güvenlik kuralları (sürüm 1.8)

Kaynak: depodaki `database.rules.json`. **Sıra önemli**, yanlış sırada çevrimiçi oyun durur:

1. Firebase konsolu → `avrupa-raylari` → Authentication → Sign-in method → **Anonymous** → Enable → Save. (Önce yapılabilir, eski sürümü etkilemez.)
2. 1.8 yayınlanır. Canlı sitede Ayarlar'ın altında "Kondüktör 1.8" yazdığı ve Online sekmesinde "Açık odalar" bölümünün çıktığı görülür (çıkmıyorsa anonim giriş kapalıdır, 3. adıma geçme).
3. Realtime Database → Rules → eskisini bir yere kopyala, `database.rules.json` içeriğini yapıştır → Publish.
4. İki cihazla bir oda kur, katıl, birkaç hamle yap. Sorun olursa eski kuralları geri yapıştır.

3. adımdan sonra 1.7 ve öncesinde kalan cihazlar, sayfayı yenileyene kadar çevrimiçi oynayamaz. 3. adım yapılana kadar açık oda listesi ve sıralama "kullanılamıyor" der; odalar kodla çalışır.

Kuralların sağladığı:
- Oda: herkes yeni oda açabilir; lobideki odayı kodu bilen görür; başlamış oyunu yalnız üyeleri okur ve yazar. Ev sahipliği çalınamaz. Tüm odalar listelenemez.
- Sohbet: başkasının adına mesaj yazılamaz, mesaj en çok 200 karakter.
- `lobbies`: yalnız odanın ev sahibi ilan verir. `lb`: herkes yalnız kendi satırını yazar, oyun başına en çok 32 derece / 3 hafta puanı artar.
- `users`: yalnız hesabın sahibi.
- İki günden eski odaların üstüne yazılabilir; oyun da kendi kurduğu odaları bir gün sonra siler.

Sağlamadığı: oyun durumu oyuncuların cihazında hesaplanır. Odadaki bir oyuncu, tarayıcı araçlarıyla rakiplerin elini görebilir ya da geçersiz hamle yazabilir; sıralama puanı da cihazdan bildirilir. Bunu kapatmak için hamleleri sunucuda doğrulayan Cloud Functions (ücretli Blaze planı) gerekir.

Test: kurallar `targaryen` ile 47 örnekte ve oyunun sahte veritabanına yaptığı gerçek yazmalarla denendi; gerçek Firebase'de 4. adımla doğrulanmalı.
