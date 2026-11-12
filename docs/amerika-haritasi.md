# Kondüktör – Kuzey Amerika haritası (2 Ekim 2026, kıta kapsamlı sürüm)

Ali'nin paylaştığı Wikipedia "Location North America" küresine göre kapsam: Alaska, Arktik adalar dahil tüm Kanada, ABD, Meksika, Orta Amerika (Panama'ya kadar) ve Karayipler. Grönland dahil değil. İç harita kimliği `us` olarak kaldı (kayıtlı seçim ve çevrimiçi odalar bozulmasın diye). Başlangıç ekranında: "Kuzey Amerika · Alaska'dan Panama'ya · 49 şehir".

## Ekran düzeni (büyütme: "oranlar güzel ama ekrana göre küçük")
- Asya'daki gibi haritaya özel uzun kâğıt: **1160 × 1127** (`MAPS.us.sheet`), `MAPUI.us.fitw`.
- Ölçek eskisinin **1,52 katı** (km500 = 72 px). Hat uzunlukları birebir aynı kaldı (piksel / 42,69), bot sonuçları geçerli.
- Masaüstünde harita ekranı kaplar, açılışta şehirler paneller arasına sığacak genişlikte açılır; Alaska ya da Orta Amerika (ekran oranına göre) sürükleyerek görülür. Dikey tablette tamamı görünür.

## Ağ
- 49 şehir, 80 hat (21'i çift hat), 48 bilet.
- Alaska ve Kuzey: Anchorage, Fairbanks, Whitehorse, Yellowknife, Prince Rupert, Churchill, Iqaluit.
- Kanada: Vancouver, Edmonton, Saskatoon, Winnipeg, Thunder Bay, Val-d'Or, Toronto, Montreal, Halifax, Goose Bay, St. John's.
- ABD: Portland, San Francisco, Los Angeles, Phoenix, Salt Lake City, Denver, Billings, El Paso, Minneapolis, Kansas City, Dallas, Houston, New Orleans, St. Louis, Chicago, Atlanta, Miami, Washington, New York.
- Meksika, Orta Amerika: Hermosillo, Monterrey, Guadalajara, Meksiko, Mérida, Guatemala, Managua, Panama.
- Karayipler: Havana, Kingston, Santo Domingo, San Juan.
- Deniz hatları: Anchorage–Prince Rupert, Churchill–Iqaluit, Iqaluit–Goose Bay, Goose Bay–St. John's, St. John's–Halifax, Miami–Havana, Havana–Mérida, Havana–Kingston, Panama–Kingston, Kingston–Santo Domingo, Santo Domingo–San Juan.
- 1 vagon ≈ 300 km, uzunluk 1–6, sabitlenmiş.

## Bot testleri (zor bot, 2–5 oyuncu, 160 oyun)
| Sürüm | Rekabet (overlap) | Bilet tamamlama | 5 kişide tamamlama |
|---|---|---|---|
| İlk ağ | 3,77 | %58 | %42 (çok sert) |
| Yalnız çift hat (C) | 2,66 | %78 | %74 (rekabet düşük) |
| Seçilen (M) | 3,58 | %76 | %70 |
| M, 2. tohum | 3,45 | %74 | %67 |
| Avrupa (karşılaştırma) | 3,44 | %77–80 | %67–68 |

- 21 çift hat: Ovalar (Kansas City–St. Louis/Dallas/Denver/Minneapolis), Kanada çayır hattı (Edmonton–Saskatoon–Winnipeg–Minneapolis, Thunder Bay–Winnipeg), Chicago–St. Louis/Toronto/Minneapolis, Teksas–Monterrey–Meksiko, Anchorage–Fairbanks, Val-d'Or–Montreal, Washington–New York, Miami–Havana vb.
- Az kullanılan paralel hatlar kaldırıldı (Halifax–New York, Portland–Billings, San Francisco–Salt Lake City).
- Kesişen hat veya şehrin üstünden geçen hat yok.

## Teknik
- Projeksiyon: Lambert azimutal eşit alan, merkez 100°B / 45°K, genişliğe göre sığdırma (sol 28, sağ 165 birim kenar).
- Harita verisi: Natural Earth world_50m + north-america_50m (ABD eyaletleri, Kanada eyaletleri).
- Tasarım araçları: `nadesign2/` (design.py, pipe.py, runv.py, net_final.json, integrate.py; proj.py → nageo3.json). Kod bloğu `/*@@US_BEGIN@@*/ … /*@@US_END@@*/`.
- Önceki sürümler: yalnız ABD (40 şehir), sonra ABD+Kanada+Meksika+Küba (50 şehir, konik projeksiyon, `nadesign/`).
