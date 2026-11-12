# Ana menü, giriş ve profil (sürüm 1.4, sw v14)

## Akış
Açılış ekranı → (hesap yoksa) giriş ekranı → ana menü. Davet bağlantısı (?oda=XXXX) girişi atlar, misafir olarak doğrudan online kuruluma gider.

- Giriş: "Google ile giriş yap" (Firebase Auth, önce popup, engellenirse redirect) ve "Misafir olarak oyna". claude.ai önizlemesinde ve file:// altında yalnızca misafir görünür.
- Ana menü: üstte avatar, ad, galibiyet sayısı, ayarlar; ortada logo; kayıtlı oyun varsa "Kaldığın oyun" kartı; büyük OYNA (yerel kurulum), Online oyna (kurulumun online sekmesi); Profil / Nasıl oynanır / Ayarlar kutuları.
- Profil: düzenlenebilir oyuncu adı (yerel oyunda 1. oyuncunun varsayılan adı olur), hesap durumu, Google bağla / çıkış, istatistikler (oyun, galibiyet, oran, en yüksek puan, tamamlanan bilet, kurulan hat) ve harita bazında tablo, sıfırlama (iki dokunuş).
- Ayarlar: dil, ses, bot hızı, ana ekrana ekle, hesap, sürüm.
- Android geri tuşu profil/ayarlardan ana menüye döner.
- Oyundan çıkış (kaydet/kaydetmeden) ve sonuç ekranındaki "Ana menü" düğmesi ana menüye döner. Kurulum ekranında oyun yokken "‹ Ana menü" düğmesi var.

## İstatistik
- Oyun bitince sonuç penceresi açılırken kaydedilir. "Ben" = yerelde ilk insan oyuncu, online'da uid===ME. Aynı oyun (gid) iki kez sayılmaz. Beraberlik galibiyet sayılır.
- Misafir: localStorage `ar-stats`. Google: `ar-stats-<uid>` önbelleği + RTDB `users/<uid>/stats`.
- İlk Google girişinde misafir istatistikleri hesaba eklenir (bir kez, `ar-merged-<uid>`).
- RTDB kuralı yoksa veya yazma reddedilirse istatistik cihazda kalır, profilde "şimdilik bu cihazda" yazar.

## Firebase konsolunda yapılacaklar
1. Authentication → Sign-in method → Google'ı etkinleştir.
2. Authentication → Settings → Authorized domains → `konduktor-mauve.vercel.app` ekle.
3. Realtime Database → Rules, mevcut kurallara ekle:
   `"users": {"$uid": {".read": "auth != null && auth.uid == $uid", ".write": "auth != null && auth.uid == $uid"}}`

## Dil
Çince (简体) eklendi: arayüz, şehir adları, bot adları, CJK yazı tipi yedekleri. Eksik anahtar Türkçe dışı dillerde İngilizceye düşer.

## Bilinen sınırlar
- Oyun içi ekran değişmedi; yenilik menü katmanında.
- Redirect girişi bazı tarayıcılarda (üçüncü taraf depolama engeli) çalışmayabilir; popup birincil yol.
- Play Store paketi (TWA/Bubblewrap) ayrı adım.

Dosyalar: `hm/hm.js`, `hm/hm.css`, `hm/i18n.json` (base.html'e gömülü). Testler: `ux/hm1.py`, `ux/hm2.py` (sahte Firebase ile), `ux/hm3.py`.
