# Kondüktör – Arayüz ve kullanıcı deneyimi incelemesi (2 Ekim 2026)

Test edilen ekranlar: masaüstü 1440×900, telefon yatay 844×390, telefon dikey 390×844, tablet dikey 820×1180. Akış: kurulum → bilet seçimi → oyun → hatta dokunma → menü. Ölçümler Playwright ile alındı (`ux/capture.py`, `ux/measure.json`, ekran görüntüleri `ux/`).

## Durum
- **1. adım tamamlandı (2 Ekim 2026):** Pencerelerde ana düğme alt kenara yapışık (`.acts`, tüm cihazlarda). Kısa yatay ekranlarda kurulum iki sütun, bilet seçimi yan yana kartlar, daha sıkı boşluklar. Testler: `ux/step1.py`.
- **2. adım tamamlandı (2 Ekim 2026):** `pickRoute()` parmağa en yakın hattı bulur (dokunmatik 26 px, fare 10 px). Belirsizse "Hangi hat?" listesi. Testler: `ux/step2.py`.
- **3. adım tamamlandı (2 Ekim 2026):** Yerel oyun her hamlede `ar-save`'e kaydedilir; kurulum ekranının en üstünde "Kaldığın oyun" kartı. Testler: `ux/step3.py`.
- **4. adım tamamlandı (2 Ekim 2026):** Dikey telefona özel sıkı düzen, büyük sürüklenebilir harita (390×844'te 278 → 628 px), "yan çevir" ekranı kaldırıldı. Testler: `ux/step4.py`.
- **5. adım tamamlandı (2 Ekim 2026):** Son hamleler akışı (3 satır, kart çekişleri dahil), yeni hatta oyuncu renginde parlayan hale, bot hızı Yavaş/Normal/Hızlı (kurulumda ve Ayarlar'da). Testler: `ux/step5.py`.
- **6. adım tamamlandı (2 Ekim 2026):** Lobide QR kod + "Paylaş" + "Bağlantıyı kopyala"; bağlantı `?oda=ABCD`. Ayrıntılar `cevrimici-kurulum.md`'de. Testler: `ux/step6.py`, `ux/step6b.py`.
- **7. adım tamamlandı (2 Ekim 2026):** Uygulama olarak yüklenebilir (PWA). **Artık GitHub deposunda `index.html`'in yanında başka dosyalar da var:** `manifest.json`, `sw.js`, `icons/` (icon-192, icon-512, maskable-512, apple-touch-icon 180, favicon-32). Hepsi `konduktor-site.zip` içinde.
  - Manifest: ad "Kondüktör", tam ekran (`display: fullscreen`, yedek standalone), yön serbest, koyu ahşap tema rengi `#2b1d13`.
  - Simge: deste arkasındaki "K" amblemi; Android için ayrı "maskable" sürüm. Üretici: `pwa/icon.py`.
  - Çevrimdışı çalışan (`sw.js`): sayfa önce ağdan (5 sn), ağ yoksa önbellekten. İnternetsiz açılır, bilgisayara karşı oynanır.
  - Kurulum ekranında ve Menü → Ayarlar'da "📲 Uygulama olarak yükle"; iPhone'da adım adım yönerge.
  - Testler: `ux/step7.py` (yerel sunucu).
- **8. adım (renk körlüğü) atlandı**, **9. adım (bilet paneli) kullanıcı isteğiyle iptal edildi** (2 Ekim 2026).
- **Geçiş efektleri (2 Ekim 2026):**
  - Harita seçimi hızlandı: arka plan dokusundaki pahalı bulanıklıklar düşük çözünürlükte çiziliyor, resimler eşzamansız (`toBlob`) üretiliyor ve her harita için önbellekte tutuluyor (`BASECACHE`). Test ortamında ilk açılış ~7,7 sn → ~1,1 sn; daha önce açılmış haritaya dönüş ~0,15 sn. Görüntü öncekiyle aynı.
  - Seçilen harita düğmesi anında işaretlenir, dönen çark + "Harita hazırlanıyor…" yazısı çıkar; harita solup yenisi belirerek gelir, doku yumuşakça yerleşir.
  - Pencereler ve menü sayfası açılırken kısa kayarak belirme animasyonu.
  - Oda kurarken "Oda kuruluyor…" bekleme kutusu (raylarda giden vagonlar); "Katıl" düğmesi beklerken çarkla kilitlenir.
  - "Hareketi azalt" ayarı açık cihazlarda animasyonlar kapalı.
  - Testler: `ux/fx1.py`; adım 1–7 testleri tekrar geçti.
- **8 oyuncu (3 Ekim 2026):** Tüm modlarda (yerel ve çevrimiçi) üst sınır 5 → 8 (`MAXP=8`; kullanıcı "sınırsız" yerine 8'i seçti).
  - Renk paleti 9 renge çıktı (yeni: Lacivert `#3a4aa8`, Lila `#b07fe0`); bot adları 8'e çıktı (tr: Mert, Elif, Can eklendi).
  - Kalabalık oyunda harita dolmasın diye vagon sayısı 6+ kişide orantılı azalır: `wagonsFor(n)=round(taban×5/n)`. Avrupa/K. Amerika/Afrika/G. Amerika 40 → 33/29/25, Asya 50 → 42/36/31. 2–5 kişide değişiklik yok. Kurallar metni güncellendi.
  - Bot simülasyonu (zor bot, 6 ve 8 kişi): vagon azaltmasıyla 8 kişide bilet tamamlama Avrupa %26 → %33, Asya %35 → %54, G. Amerika %30 → %44; zaman aşımı 0. 6–8 kişide oyun doğal olarak daha sıkışık (5 kişide ~%70–75).
  - 6+ oyuncuda soldaki oyuncu listesi sıkı satırlara geçer (`.lschips.many`); dikey telefonda yatay kayar.
  - `sw.js` önbellek adı `konduktor-v3`. Testler: `ux/p8.py`, `ux/p8lobby.py`; adım 1, 3, 5 testleri tekrar geçti.

## Bulgular
| # | Bulgu | Cihaz | Önem |
|---|---|---|---|
| 1 | ~~Kurulum ve bilet seçme pencereleri ekrana sığmıyor~~ — düzeltildi | Telefon yatay | Yüksek |
| 2 | ~~Hatlara dokunma alanı çok dar~~ — düzeltildi | Telefon | Yüksek |
| 3 | ~~Dikey telefonda harita küçük, sürekli kaydırma~~ — düzeltildi | Telefon dikey | Yüksek |
| 4 | ~~Oyun yenilenince yerel oyun kayboluyor~~ — düzeltildi | Hepsi | Yüksek |
| 5 | ~~Bot hamleleri zor takip ediliyor; bot hızı ayarlanamıyor~~ — düzeltildi | Hepsi | Orta |
| 6 | El kartları haritanın alt-ortasını kaplıyor; genişliğe sığan haritalarda haritanın devamı olduğu belli değil | Masaüstü/telefon | Orta |
| 7 | ~~Çevrimiçi davet yalnız oda koduyla~~ — düzeltildi | Hepsi | Orta |
| 8 | ~~Ana ekrana eklenemiyor, çevrimdışı oynanamıyor~~ — düzeltildi | Telefon | Orta |
| 9 | Hat renkleri yalnızca renkle ayırt ediliyor; renk körlüğü modu yok (atlandı) | Hepsi | Orta |
| 10 | Bilet ilerlemesi zayıf görünüyor (iptal edildi) | Hepsi | Orta |
| 11 | Dokunsal geri bildirim (titreşim) ve ekranın açık kalması (Wake Lock) yok | Telefon | Düşük |
| 12 | Nasıl oynanır yalnız metin; ilk oyunda adım adım ipucu yok | Hepsi | Düşük |
| 13 | ~~Harita seçerken bekleme, geri bildirim yok~~ — düzeltildi | Hepsi | Orta |

## Kalan öneriler
10. El kartlarını küçültme / harita kenarında "devamı var" göstergesi.
11. Titreşim + Wake Lock.
12. İlk oyunda adım adım ipuçları.
