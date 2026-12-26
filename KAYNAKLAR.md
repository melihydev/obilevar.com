# obilevar: kaynaklar ve yapay zekâ kullanımı

Rapora aktarılacak liste.

## Yapay zekâ ile üretilen görseller

Hepsi Antigravity CLI (`agy` 1.6.1) içindeki görsel üretme aracıyla yapıldı. Aracın bildirdiği model: Nano Banana (tam sürüm adı verilmiyor). Ölçü: 1344x756.

| Dosya | İçerik | Kullanıldığı yer |
|---|---|---|
| salon-soguk.jpg | Klima kapalı, buzlu cam, büzülmüş kedi (ilk salon görseli düzenlendi) | Ana sayfa, prototip |
| salon-aksam.jpg | Klima açık, sıcak oda (salon-soguk düzenlendi) | Ana sayfa, Aydınlatma, prototip |
| salon-sabah.jpg | Aynı oda, sabah (salon-soguk düzenlendi) | Ana sayfa, Aydınlatma, prototip |
| salon-film.jpg | Aynı oda, film gecesi (salon-soguk düzenlendi) | Ana sayfa, Aydınlatma, prototip |
| salon-evdeyokum.jpg | Aynı oda, boş ev (salon-soguk düzenlendi) | Ana sayfa, prototip |
| turuncu-kedi/salon-*.jpg | Aynı beş sahnenin turuncu kedili önceki hâli | Kullanılmıyor, son görsellerin temeli |
| ilk-surum/salon-*.jpg | Klimasız ilk salon görselleri | Kullanılmıyor, yeni oda ilk akşam görselinden türetildi |
| isitma.jpg | Kalorifer ve yün çorap | Ana sayfa |
| guvenlik.jpg | Akıllı kilitli kapı | Ana sayfa |
| aydinlatma.jpg | Küre lamba | Aydınlatma |
| hikaye.jpg | Kurgusal aile, gerçek kişiler değil | Hakkımızda |
| isik/isik-*.jpg (4 dosya) | Penceresiz salonun aynı karesi: iki lamba açık, yalnız sol, yalnız sağ, ikisi kapalı (salon-aksam referans verildi) | Ana sayfadaki ışık simülasyonu |
| mockup/masa-laptop.jpg, masa-telefon.jpg | Ahşap masada boş ekranlı laptop ve üç telefon. Yeşil ekranın masaya vuran yansıması kodla temizlendi | Mockup görselleri |
| urunler/*.jpg (60 dosya) | Hayali ürünlerin stüdyo görselleri. Altışarlı 10 sayfa olarak üretildi, `ffmpeg` ile tek tek kesildi | Ürünler |

Beş salon görselindeki kedi, öğrencinin kendi kedisidir. Öğrencinin çektiği fotoğraflar referans verilerek Antigravity ile çizildi, `ffmpeg` ile yalnız kedinin olduğu bölge görsele yerleştirildi (Claude). Klimanın ekran camı da aynı aşamada eklendi. Referans fotoğraflar depoda yok.

## Yapay zekâ ile hazırlanan diğer işler

- `web.psd` taslağının yerleşimi, bileşenleri ve metinleri: Claude (Claude Code), Photoshop 2027'de script ile.
- Logo (`logo.psd`, SVG dosyaları ve denenen üç yön): Claude (Claude Code), Photoshop 2027'de script ile vektör olarak çizildi. Harfler Archivo Black'ten yola çevrildi, görsel üretme aracı kullanılmadı.
- Klima animasyonu (HTML, CSS, JavaScript): Claude (Claude Code). "O harfi anahtar olsun, basınca klima animasyonla açılsın" fikri öğrenciye ait.
- Klimanın dijital ekranı ve duvara yansıyan derece: Claude (Claude Code), kodla ve Photoshop'ta vektör olarak çizildi. "Derece klimada yazsın, duvara da duvarın açısıyla hologram gibi yansısın" fikri öğrenciye ait.
- Işık simülasyonu (WebGL, JavaScript, CSS): Claude (Claude Code). Lambaların ışığı fotoğraflardan kodla ayrıldı, tarayıcıda seçilen renkle toplanıyor. "Solda ve sağda iki RGB ışık olsun, Philips Hue gibi arka planı aydınlatsın" fikri öğrenciye ait.
- Üç boyutlu ev ve tablet (three.js, JavaScript, CSS): Claude (Claude Code). Ev, dokular ve eşyalar kodla çizildi, görsel üretme aracı kullanılmadı. Oda yerleşimi öğrencinin Google Görseller'de bulduğu kat planından alındı: Villa Dizayn, [2+1 prefabrik ev 72 m²](https://www.villadizayn.net/u-2-1-prefabrik-ev-72-m). Hakları sitenin sahibindedir; planın kendisi sitede ve depoda yok. "Ev 3 boyutlu olsun, akıllı cihazlar eklensin, altında obilevar logolu tablet olsun ve ev oradan da yönetilsin" fikri öğrenciye ait.
- three.js r188 (MIT lisansı): https://threejs.org
- Ürünler sayfası (PSD ve prototip), ürün adları, açıklamaları ve İngilizce çevirileri: Claude (Claude Code). "Her türden 6 ile 12 arasında, sayısı değişen ürün olsun" fikri öğrenciye ait.
- Araştırma sayfası, site haritası, moodboard ve wireframe: Claude (Claude Code). Moodboard ve wireframe Photoshop 2027'de script ile.
- Rakip ekran görüntüleri: philips-hue.com, aqara.com, homey.app (24 Aralık 2026). Hakları sitelerin sahiplerindedir, yalnız inceleme için kullanıldı.
- Kolon yapısı: [960 Grid System](https://960.gs) (Nathan Smith, MIT/GPL) 12 kolonlu şablonu örnek alındı, 1440 px genişliğe göre kolonlar 78 px, boşluklar 24 px yapıldı.
- Mobil ekranlar (`mobil.psd`) ve akış görseli: Claude (Claude Code); ekranlar Photoshop 2027'de script ile.
- Mockup'lar (`mockup-web.psd`, `mockup-mobil.psd`): Claude (Claude Code); ekranlar Photoshop 2027'de Smart Object olarak yerleştirildi.
- Stil rehberi (`stil_rehberi.psd`): Claude (Claude Code), Photoshop 2027'de script ile.
- Elle çizilen eskizin yerleşim örneği: Claude (Claude Code), 960.gs kâğıdının ölçülerine göre hazırladı. Eskizi kâğıda öğrenci çiziyor.
- Sunum videoları ([web](https://youtu.be/0vVK34ATEWc), [arayüz tasarımı](https://youtu.be/4jbY7udrW6s)): metin, ekran kaydı ve montaj Claude (Claude Code) ile; seslendirme ElevenLabs ile (Eleven v4 modeli, hazır "Ege" sesi).
- Site kodu, yönetim paneli, Türkçe ve İngilizce sayfa metinleri: Claude (Claude Code). Yönetim paneli ve Simülasyon sayfası fikri öğrenciye ait.

## Fontlar

- Archivo Black: Google Fonts, SIL Open Font License
- Open Sans: Google Fonts, SIL Open Font License

## Renkler

| Ad | HEX |
|---|---|
| Lacivert | #0F1B2D |
| Sarı | #FFB938 |
| Krem | #F6F0E4 |
| Kahve | #8F4E24 |
| Metin grisi | #4A5565 |
| Açık gri | #B9C3D0 |
| Sarı hover | #FFD27A |
| Gece | #1A2C46 |
| Çizgi | #D9CFBC |
| Hata | #A32A1D |
