# Kondüktör – Dünya modu ve ortak harita ölçeği (5 Ekim 2026, 7. sürüm)

## Ortak ölçek (tüm modlar)
- Kullanıcı isteği: dünya modundaki ve normal kıta modlarındaki harita aynı boyut ve ölçekte olsun ("Normal Asya modunda haritayı Mercator boyutuna getir… böylece tüm oyunlarda aynı harita boyutu ve ölçeği kullanılmış olur"); ölçek olarak **Avrupa modunun boyutu** seçildi; vagon sayıları aynı kalacak.
- Tüm haritalar: **Mercator, 1 radyan = 1250 birim, merkez 10°D**. Her kıta modu, dünya haritasının o kıtayı kesen parçası (`MERC_CROP`: [x0, y0, genişlik, yükseklik]): Avrupa 1221×984, K. Amerika 2321×1899, Asya 3030×2658, Afrika 1619×1873, G. Amerika 1164×1890, Dünya 7854×4947.
- Kara, sınır, göl ve nehir yolları her mod için aynı Mercator verisinden kesildi (`wddesign/mg_*.json`, scratchpad `geo_crop.mjs`). Asya modundaki gri "Asya dışı kara" kaldırıldı.
- Kıta modlarında oyun verisi değişmedi (hatlar, vagon sayıları, bilet puanları doğrulandı). Avrupa hat uzunlukları eski Avrupa haritasındaki değerlere sabitlendi.

## Dünya modu haritası
- Mercator 82°K–58°G; Grönland, Kanada adaları, Svalbard, Avustralya ve Yeni Zelanda dahil. Bering Boğazı ve Pasifik hatları harita kenarından sarmalanır. Ölçek çubuğu gizli.
- Kara hatlarında vagonlar hattı boydan boya doldurur; deniz hatlarında vagon en fazla 46 birim, arada boşluk.

## İzlanda, Grönland ve Yeni Gine (7. sürüm, yalnız dünya modunda)
- Yeni 14 şehir: Reykjavík, Akureyri; Nuuk, Kangerlussuaq, Ilulissat, Tasiilaq; Sorong, Timika, Jayapura, Merauke, Wewak, Lae, Port Moresby, Rabaul. Ülke etiketleri: İzlanda, Papua, Papua Yeni Gine.
- İç hatlar: Reykjavík–Akureyri (2), Reykjavík–Tasiilaq (3, deniz), Tasiilaq–Nuuk (4), Tasiilaq–Ilulissat (5), Nuuk–Kangerlussuaq (2), Kangerlussuaq–Ilulissat (2); Sorong–Timika (3), Timika–Jayapura (2), Timika–Merauke (2), Jayapura–Merauke (3), Jayapura–Wewak (2), Wewak–Lae (2), Lae–Port Moresby (1, çift), Merauke–Port Moresby (3, deniz), Lae–Rabaul (2, deniz). Renkler, renk sayılarını dengeleyecek şekilde otomatik atandı.
- Yeni kıtalar arası hatlar: Edinburg–Reykjavík (4), Nuuk–Iqaluit (3), Port Moresby–Cairns (3), Sorong–Makassar (4), Darwin–Sorong (4), Sorong–Davao (4). Darwin–Davao, Sorong–Makassar ile kesiştiği için kaldırıldı (yerine Darwin–Sorong–Davao).
- Biletler: 8 yeni bölge bileti (ör. Reykjavík–Ilulissat, Sorong–Port Moresby) + yeni sabit kıtalararası biletler: Oslo–Ilulissat, Londra–Nuuk, Ilulissat–Chicago, Akureyri–Montreal, Sorong–Sydney, Port Moresby–Singapur.
- Ağ: 319 şehir, 646 hat (528 bağlantı), 1520 vagon; 284 kıta içi + 40 kıtalararası bilet.

## Bot testi (7. sürüm, 120 oyun, zor bot)
| Oyuncu | Kıta içi bilet | Kıtalararası tutulan | Kıtalararası tamamlanan | Tur |
|---|---|---|---|---|
| 2 | %88 | %88 | %63 | 49 |
| 3 | %83 | %87 | %79 | 48 |
| 4 | %82 | %79 | %75 | 48 |
| 5 | %82 | %81 | %84 | 48 |
| 6 | %81 | %69 | %72 | 44 |
| 8 | %81 | %40 | %81 | 37 |
- Kıtalar arası hatların kullanımı %1–59. Grönland yolu (Nuuk–Iqaluit) %27, Edinburg–Reykjavík %21, Darwin–Sorong %18. Port Moresby–Cairns ve Napoli–Tunus çok az kullanılıyor (%1).

## Not: dosyada yabancı değişiklik
- 5 Ekim'de `base.html` ve `wddesign/emit5.py` içine (bu oturumda yapılmamış) dünya modunda şehir/vagonlara enleme göre küçültme katsayısı eklenmişti. Kullanıcının onayıyla kaldırıldı; o hâli `base_unknown_F_edits.html` olarak yedekte.

## Teknik
- `MERC`/`MERC_CROP` bloğu `useMap` tanımının hemen önünde. Harita verisi `GEO_M` (kıtalar) ve `*_D_WD` (dünya).
- Araçlar: `wddesign/mercall.py`, `mercinst.py`, `emit5.py` (`SETF=setJ.json SCALE=1250 GEO=mg_wd.json`), `oc.py` (Avustralya + `EX_*` İzlanda/Grönland/Yeni Gine), `build.py`, `emit.py` (FORCED biletler). Yedekler: `base_pre_ex.html` (6. sürüm), `base_pre_merc.html`, `base_preboards.html`, `base_preblend.html`, `base_v7blend.html`.
- `sw.js` önbellek adı `konduktor-v10`.
