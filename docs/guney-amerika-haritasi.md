# Güney Amerika haritası (Kondüktör)

**Durum:** Oyuna eklendi (2 Ekim 2026). Başlangıç ekranında 5. harita: "Güney Amerika · Karakas'tan Ushuaia'ya · 46 şehir" (son satırda tam genişlik).

## Ekran düzeni (büyütme, Asya ve Kuzey Amerika ile aynı yöntem)
- Haritaya özel uzun kâğıt **1160 × 1458** (`MAPS.sa.sheet`), `MAPUI.sa.fitw`; ölçek eskisinin **1,83 katı** (km500 = 94 px). Kıta en uzun şekilli olduğu için en çok büyüyen harita bu.
- Hat uzunlukları birebir aynı (piksel / 58,6); bot sonuçları geçerli.
- Masaüstünde harita ekran genişliğine sığar; Karayip kıyısı ve Patagonya sürükleyerek görülür. Dikey tablette de genişliğe sığar.

## Ağ
- 46 şehir, 75 hat (21'i çift hat), 48 bilet. Deniz hattı: Puerto Montt–Punta Arenas.
- Kuzey: Cartagena, Maracaibo, Karakas, Ciudad Bolívar, Georgetown, Cayenne, Bogota, Cali, Kito.
- Amazon ve Brezilya: Iquitos, Manaus, Santarém, Belém, Porto Velho, Imperatriz, Teresina, Fortaleza, Recife, Salvador, Brasília, Cuiabá, Campo Grande, Belo Horizonte, Rio de Janeiro, São Paulo, Curitiba, Porto Alegre.
- And ülkeleri: Trujillo, Lima, Cusco, La Paz, Santa Cruz, Iquique, Antofagasta, Santiago, Concepción, Puerto Montt.
- Güney Konisi: Asunción, Tucumán, Córdoba, Buenos Aires, Bahía Blanca, Neuquén, Comodoro Rivadavia, Punta Arenas, Ushuaia.
- Çok yakın düştüğü için elenenler: Montevideo, Mendoza, Bariloche, Medellín, Guayaquil, Arequipa, Paramaribo, Resistencia, Río Gallegos.

## Bot testleri (zor bot, 2–5 oyuncu, 160 oyun)
| Sürüm | Rekabet (overlap) | Bilet tamamlama | 5 kişide tamamlama |
|---|---|---|---|
| İlk ağ (1 vagon ≈ 280 km) | 3,43 | %56 | %43 |
| Kısa hat + 21 çift (seçilen H) | 3,39 | %74 | %67 |
| H, 2. tohum | 3,47 | %74 | %67 |
| Avrupa (karşılaştırma) | 3,44 | %77–80 | %67–68 |

- Asıl darboğaz Pasifik koridoru (Bogota–Cali–Kito–Trujillo–Lima) ve Amazon bağlantıları (Manaus–Porto Velho, Manaus–Santarém–Belém) çıktı; çift hatlar oraya taşındı.
- 1 vagon ≈ 320 km, uzunluk 1–6, sabitlenmiş.

## Teknik
- Projeksiyon: Lambert azimutal eşit alan, merkez 62°B / 20°G, genişliğe göre sığdırma (sol 28, sağ 165 birim kenar). Geo: `sa4geo.json`.
- Kod: `/*@@SA_BEGIN@@*/ … /*@@SA_END@@*/`, `MAPS.sa`, `MAPUI.sa`. Araçlar: `sadesign/`; ölçek uygulama betiği `apply_fitw.py`.
- Ortak ekran kodu: geniş haritalarda yatay kaydırma payı %40 (`clampAx`), açılış görünümü `fitContent()` paneller ve kart şeridi hesaba katılarak hesaplanır.
