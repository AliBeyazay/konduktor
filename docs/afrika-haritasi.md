# Afrika haritası (Kondüktör)

**Durum:** Oyuna eklendi (2 Ekim 2026). Başlangıç ekranında 4. harita seçeneği: "Afrika · Dakar'dan Cape Town'a · 49 şehir".

## Ekran düzeni (büyütme, Asya ve Kuzey Amerika ile aynı yöntem)
- Haritaya özel uzun kâğıt **1160 × 1085** (`MAPS.af.sheet`), `MAPUI.af.fitw`; ölçek eskisinin **1,54 katı** (km500 = 66 px).
- Hat uzunlukları birebir aynı (piksel / 53,6); bot sonuçları geçerli.
- Masaüstünde harita ekranı kaplar, açılışta şehirler sol paneller ile sağ buton sütunu arasına sığar; Kuzey Afrika kıyısı ve Cape Town ekran oranına göre sürükleyerek görülür.

## Ağ
- 49 şehir, 86 hat (21'i çift hat), 48 bilet.
- Deniz hatları: Antananarivo–Beira, Antananarivo–Darüsselam, Antananarivo–Maputo.
- Ana koridorlar: Sahel hattı (Dakar–Bamako–Niamey–Kano–Encamena–El Faşir–Hartum), Nil hattı (Kahire–Asvan–Hartum), Orta Afrika (Bangui–Kisangani–Kampala), Güney (Lubumbashi–Lusaka–Harare–Johannesburg–Cape Town).
- Elenen şehirler (çok yakın veya fazla): İskenderiye, Fas, Marakeş, Gaborone, Mombasa, Mwanza, Lilongwe, Benguela, Port Elizabeth, Kimberley.

## Bot testleri (160 oyun, zor bot)
| Sürüm | Rekabet (overlap) | Bilet tamamlama | 5 kişide tamamlama |
|---|---|---|---|
| İlk ağ | 5,32 | %59 | %39 (çok sert) |
| Çift hat eklenmiş (seçilen, F2) | 3,84 | %78 | %73 |
| Avrupa (karşılaştırma) | 3,44 | – | – |

- İlk ağda hat kapasitesi azdı (208 vagon; 5 oyuncu × 40 = 200). Sahel ve Orta Afrika darboğazlarına 16 çift hat eklendi, kullanılmayan Durban–Cape Town kaldırıldı.
- 4–5 kişilik oyunlarda kazanma farkı ortalama 13–15 puan.

## Teknik
- Projeksiyon: Lambert azimutal eşit alan, merkez 18°D / 2°K, genişliğe göre sığdırma (sol 28, sağ 165 birim kenar). Geo: `af4geo.json`.
- Kod: `/*@@AF_BEGIN@@*/ … /*@@AF_END@@*/` bloğu, `MAPUI.af`, `MAPS.af`. Etiket kaydırma `MU.lbl` (Maputo, Bamako, Abidjan).
- Güney enlemleri "30°G / 30°S" olarak yazılır.
- Tasarım araçları: `afdesign/` (design.py, pipe.py, runv.py, net_final.json); ölçek uygulama betiği `apply_fitw.py`.
