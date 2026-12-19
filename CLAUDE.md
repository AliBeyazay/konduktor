# Kondüktör

Ticket to Ride mantığında, tarayıcıda oynanan demiryolu oyunu. Botlara karşı yerel oyun veya Firebase üzerinden arkadaşlarla çevrimiçi oyun. Sahibi: Ali Beyazay. Türkçe yaz; kod içi yorumlar da Türkçe.

- Canlı: https://konduktor-mauve.vercel.app/ (bu depo → Vercel; `main`'e push otomatik yayınlar)
- Haritalar: Avrupa (`eu`), Kuzey Amerika (`us`), Asya (`as`), Afrika (`af`), Güney Amerika (`sa`), Dünya (`wd`)
- Diller: tr, en, de, es, it, zh. Eksik anahtar Türkçe dışında İngilizceye düşer.
- 2–8 oyuncu (`MAXP=8`); 6+ oyuncuda vagon `wagonsFor(n)=round(taban×5/n)`.

## Dosyalar

| Dosya | İçerik |
|---|---|
| `index.html` | Oyunun tamamı tek dosyada (~950 KB): CSS, SVG simgeler, oyun mantığı, botlar, harita verisi, i18n, Firebase ağ katmanı, menü |
| `sw.js` | Çevrimdışı çalışan (sayfa önce ağdan, 5 sn sonra önbellek) |
| `manifest.json`, `icons/` | PWA |
| `docs/` | Tasarım notları ve bot test sonuçları (haritalar, arayüz, çevrimiçi kurulum, menü) |
| `tools/check.mjs` | Sözdizimi ve tutarlılık kontrolü |
| `tools/sim.mjs` | Bot simülasyonu: `node tools/sim.mjs 150 eu expert,hard,hard,hard` |
| `database.rules.json` | Firebase güvenlik kuralları (kaynak burada, konsola Ali yapıştırır) |

`.vercelignore` `docs/`, `tools/`, `CLAUDE.md`, `database.rules.json` dosyalarını yayından hariç tutar.

## index.html'de yön bulma

Dosya büyük; tamamını okuma. Satır numaraları kayar, `Grep` ile aşağıdaki işaretleri ara.

- Satır ~8–922: CSS (bölümler `/* harita */`, `/* pencereler */`, `/* dikey telefon … */` gibi yorumlarla ayrılmış)
- `const I18N=` (satır ~1010) ve `CITYN`: arayüz metinleri ve şehir adları, her dil için. Yeni metin eklerken tüm dillere ekle.
- `window.FIREBASE_CONFIG`: Firebase istemci ayarı (gizli değil, istemci anahtarı)
- `/* S: oyunun tüm durumu …*/`: tek durum nesnesi `S`; düz JSON, çevrimiçi modda aynen paylaşılır. Cihaza özel şeyleri `S`'ye koyma.
- Harita blokları: `/*@@US_BEGIN@@*/…/*@@US_END@@*/`, `AS`, `AF`, `SA`, `WD`. İçlerinde `CITY_xx` (ad, enlem, boylam, x, y), `RDEF_xx` (hatlar), `TPAIRS_xx` (biletler). Bu işaretler eski üretici betiklerin değiştirdiği yerlerdir; silme.
- `const MAPS={…}` ve hemen altında `MERC`/`MERC_CROP`: tüm haritalar Mercator, 1 radyan = 1250 birim, merkez 10°D; kıta modları dünya haritasının kesitleri.
- `function useMap`: seçili haritanın ağını kurar.
- `/* hamleler */`, `/* bilgisayar oyuncu */` (`botTurn`), `/* sıradaki işi kim yapacak */`
- `var GEO_M=`, `LAND_D_WD`, `BORDER_D_WD`, `RIVER_D_WD`, `LAKE_D_WD` (satır ~2666–2670): tek satırlık dev SVG yol verisi (~500 KB). Bu satırları okuma ya da elle düzenleme; `Grep` çıktısı bunlara takılırsa `-o` ile kısa parça al.
- `/* Ağ katmanı …*/`: Firebase Realtime Database (`fbNet`). Başkasından gelen veri `safeNet` ile temizlenir. Kimlik `authME`: Google ya da anonim Firebase oturumu; anonim giriş kapalıysa `localME`.
- `OPT0`/`normOpts` (özel kurallar, `S.opts`), `/* tur süresi */`, `REPLAY` (tekrar izleme, `S.hist`), `ACHS` (rozetler), `rateGame` (sıralama), `lobbySync` (açık odalar).
- `/* davet bağlantısı: ?oda=ABCD */`, `/* ana ekrana ekleme (PWA) */`, `/* hesap */`, `/* istatistik */`, `/* Google girişi */`

## Değişiklik yaparken

- Yayına giden her değişiklikte `sw.js` içindeki `const V='konduktor-vN'` sayısını bir artır (yoksa telefonlar eski sürümde kalır). Kullanıcıya görünen sürüm `APPV='x.y'`; anlamlı sürümlerde onu da artır.
- Değişiklikten sonra `node tools/check.mjs` çalıştır.
- Oyun verisini (hat uzunlukları, vagon sayıları, bilet puanları) değiştirmek bot dengesini bozar; `docs/` altındaki test tablolarına bak, değiştirmeden önce Ali'ye sor.
- Hat çizerken kesişen hat ya da şehrin üstünden geçen hat olmamalı.
- Çevrimiçi kurallar: `database.rules.json`. Yollar `games`, `lobbies`, `lb`, `users`. Yeni veri yolu ya da alan gerekiyorsa dosyayı güncelle; konsola Ali yapıştırır (`docs/cevrimici-kurulum.md`).
- Arayüz dört boyutta denenir: masaüstü 1440×900, telefon yatay 844×390, telefon dikey 390×844, tablet dikey 820×1180.
- Yerelde çalıştırma: `python3 -m http.server 8000` (service worker http(s) ister; `file://` ile Firebase ve PWA kapalı kalır).
- `main`'e doğrudan push canlıya çıkar. Büyük değişiklikleri dalda yap, Vercel'in önizleme adresinde dene.

## Elde olmayanlar

Eski tasarım araçları bu depoda yok: kaynak `base.html` ve `hm/` dosyaları, harita üretim betikleri (`nadesign2/`, `afdesign/`, `sadesign/`, `as3design/`, `wddesign/`), bot simülasyonu (`runv.py`), Playwright testleri (`ux/`). `docs/` bunlardan söz eder ama dosyalar Cowork oturumlarında kaldı. Bundan sonra `index.html` doğrudan düzenlenen kaynak dosyadır.
