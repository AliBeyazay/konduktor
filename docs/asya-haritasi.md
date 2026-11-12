# Kondüktör – Asya haritası (2 Ekim 2026, kıta kapsamlı sürüm)

Ali'nin paylaştığı siyasi Asya haritasına göre kapsam: Türkiye ve Orta Doğu (Arap Yarımadası dahil), Kafkasya, Rusya/Sibirya (Moskova'dan Kamçatka'ya), Orta Asya, Güney Asya (Sri Lanka dahil), Güneydoğu Asya (Endonezya, Filipinler), Çin, Moğolistan, Kore, Japonya, Tayvan. Oyunun en büyük modu. Başlangıç ekranında: "Asya · İstanbul'dan Kamçatka'ya · 78 şehir".

## Projeksiyon ve görünüm (3. tur: "Anadolu düz görünmüyor, Avrupa'yı çıkar")
- Eski azimutal projeksiyon (merkez 92°D) Türkiye'yi ~40° döndürüyordu. Yeni projeksiyon: **konik eşit alan, standart paraleller 10°/40°, merkez meridyen 72°D**. Türkiye'nin eğikliği ~16°'ye indi, şekli doğru (oran ~1,0); Japonya ve Kamçatka eğikliği eskisiyle aynı ya da daha az; Sibirya yatayda bir miktar geniş.
- **Asya dışı kara** (Avrupa, Afrika, Okyanusya) gri "harita dışı" katman olarak çizilir: sınır, nehir ve etiket yok (`OUTLAND_AS`, `MAPUI.as.out`, CSS `.outland`). Rusya, Türkiye, Kafkasya, Kıbrıs ve Orta Doğu Asya içinde sayılır.
- Kâğıt **1160 × 945** (`MAPS.as.sheet`); 1440×900 ekranda Asya'nın tamamı tek görünümde sığar, daha geniş ekranlarda daha büyük görünür.
- Yalnız projeksiyon değişti: şehirler, hatlar, vagon sayıları (sabit uzunluklar) ve biletler aynı; bot test sonuçları geçerli. Yeni konumlarda kesişen hat ya da şehrin üstünden geçen hat yok.
- Ekran düzeni: harita ekran genişliğine sığar (`MAPUI.as.fitw`), açılış görünümü paneller ve kart şeridi hesaba katılarak hesaplanır (`fitContent()`).

## Kurallar (yalnız Asya)
- Her oyuncu **50 vagonla** başlar (diğer haritalarda 40). `MAPS.as.wagons = WAGONS_AS`; oyuncu kurulumunda `MAPS[MAP_ID].wagons || WAGONS`.
- 60 bilet (diğerlerinde 48). Kural metni "40 vagon (Asya'da 50)" olarak güncellendi.

## Ağ
- 78 şehir, 114 hat (30'u çift hat), toplam 315 vagonluk ray.
- Orta Doğu: İstanbul, Tiflis, Bakü, Şam, Bağdat, Basra, Tahran, Şiraz, Meşhed, Medine, Riyad, Sana, Dubai.
- Rusya: Moskova, Arhangelsk, Kazan, Volgograd, Yekaterinburg, Vorkuta, Omsk, Novosibirsk, Krasnoyarsk, Norilsk, İrkutsk, Çita, Yakutsk, Tiksi, Habarovsk, Vladivostok, Magadan, Petropavlovsk.
- Orta Asya: Atırav, Astana, Taşkent, Almatı, Kabil, Kaşgar.
- Güney Asya: Karaçi, Lahor, Delhi, Katmandu, Mumbai, Haydarabad, Chennai, Kalküta, Kolombo.
- Doğu Asya: Urumçi, Hami, Lhasa, Lanzhou, Xi'an, Chengdu, Kunming, Wuhan, Pekin, Şanghay, Hong Kong, Shenyang, Harbin, Ulan Batur, Seul, Fukuoka, Tokyo, Sapporo, Taipei.
- Güneydoğu Asya: Yangon, Bangkok, Hanoi, Ho Chi Minh, Medan, Singapur, Cakarta, Surabaya, Kuching, Kota Kinabalu, Makassar, Manila, Davao.
- 24 deniz hattı: Hazar (Bakü–Atırav), Hürmüz, Arap Denizi, Kuzey Buz Denizi rotası (Vorkuta–Norilsk–Tiksi–Yakutsk), Ohotsk, Japon Denizi, Tayvan, Filipinler, Malakka, Cava, Borneo, Bengal, Sri Lanka.
- 1 vagon ≈ 380 km, uzunluk 1–6 (sabit).

## Bot testleri (zor bot, 2–5 oyuncu)
| Sürüm | Rekabet | Bilet tamamlama | 5 kişide | Not |
|---|---|---|---|---|
| İlk ağ (40 vagon) | 1,53 | %63 | %58 | çok dağınık |
| 45 vagon + budama | 4,24 | %63 | %50 | 5 kişide sert |
| 50 vagon + 30 çift (seçilen) | 3,54 | %79 | %73 | 160 oyun |
| Aynısı, 2. tohum | 3,97 | %76 | %69 | 160 oyun |
| Avrupa (karşılaştırma) | 3,44 | %77–80 | %67–68 | |

- Ortalama oyun 47 tur (Avrupa ~38); en uzun ve en kapsamlı mod.
- Çift hatlar: Bağdat–Basra/Şam, Bakü–Tahran/Tiflis, Lahor–Delhi, Almatı–Urumçi/Kaşgar, Taşkent hattı, Sibirya demiryolu (Yekaterinburg–Omsk, Krasnoyarsk–İrkutsk), İrkutsk–Ulan Batur–Pekin, Kunming–Hanoi/Yangon, Kalküta–Yangon vb.
- Kaldırılan az kullanılan hatlar: Delhi–Haydarabad, Vladivostok–Harbin, Hong Kong–Manila, Pekin–Wuhan, Kota Kinabalu–Makassar.

## Teknik
- Geo: `as5geo.json` (konik, genişliğe göre sığdırma; sol 28, sağ 165 birim kenar). Üretici betik: scratchpad `geo_as5.mjs` (IN kümesi = Asya sayılan ülkeler, ISO3).
- Şehir kimlikleri diğer haritalarla çakışmayacak şekilde seçildi (örn. İstanbul `xst`).
- Araçlar: `as3design/` (design.py, pipe.py, runv.py, integrate.py, net_final.json). Kod bloğu `/*@@AS_BEGIN@@*/ … /*@@AS_END@@*/`; `proj_AS` konik formül.
- Önceki sürümler: 45 şehir Tahran'dan Tokyo'ya (konik, `asdesign/`); 78 şehir azimutal (as3geo/as4geo).
