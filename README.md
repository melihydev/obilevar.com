<img src="tasarim/logo/logo-acik-zemin.svg" alt="obilevar logosu" width="320">

# obilevar

**O bile var.** Işığı, ısıyı ve güvenliği tek uygulamadan yöneten hayali bir akıllı ev sisteminin tanıtım sitesi.

Web Tasarımının Temelleri dersi final projesidir. Arayüz, Grafik Animasyon 1 dersinde Photoshop ile tasarlanır ve burada koda aktarılır.

> Durum: Site yayında: https://obilevar.com

Sunum videoları: [web sitesi](https://youtu.be/0vVK34ATEWc) · [arayüz tasarımı](https://youtu.be/4jbY7udrW6s)

## Kapsam

- Ana sayfa ve dört sahneli oda demosu (Akşam, Sabah, Film gecesi, Evde yokum)
- Ürünler: 8 türde 60 hayali ürün, türe göre süzme
- Simülasyon: 22 akıllı cihazlı üç boyutlu ev ve onu yöneten tablet
- Aydınlatma, Hakkımızda, iletişim formu ve özel 404 sayfası
- Yönetim paneli: ürün ekleme ve kaldırma, gelen iletişim mesajlarını görme
- Türkçe ve İngilizce sürüm
- Mobile first tasarım: 390, 768 ve 1440 px
- Erişilebilirlik, performans ve SEO çalışmaları

## Tasarım

### Araştırma ve wireframe

Üç rakip site (Philips Hue, Aqara, Homey) incelendi, moodboard ve site haritası çıkarıldı, sonra gri wireframe çizildi. Dosyalar `tasarim/arastirma` ve `tasarim/wireframe` klasörlerindedir.

![Site haritası](tasarim/wireframe/site_haritasi.jpg)

![Masaüstü ve mobil wireframe](tasarim/wireframe/wireframe.jpg)

### Masaüstü

Masaüstü tasarımı `tasarim/masaustu` klasöründedir: ana sayfa, Ürünler, Simülasyon, Aydınlatma, Hakkımızda, İletişim ve 404. Ana sayfanın klima ve sahne durumları, ışık simülasyonunun durumları, Simülasyon sayfasının dört durumu ve formun hata durumu da çizildi. PSD dosyası boyutu nedeniyle depoda tutulmaz.

| Klima kapalı | Klima açık |
|---|---|
| ![Klima kapalı, oda soğuk](tasarim/masaustu/web-anasayfa-durum1-klima-kapali.jpg) | ![Klima açık, oda sıcak](tasarim/masaustu/web-anasayfa-durum2-klima-acik.jpg) |

![Simülasyon sayfasının tasarımı](tasarim/masaustu/web-icsayfa4.jpg)

### Mobil

Sekiz ekran 390 × 844 px ölçüsünde çizildi: ana sayfa, açık menü, Aydınlatma, ana sayfadaki ışık simülasyonu, Ürünler, İletişim, Simülasyon ve Simülasyon’da salon. Dokunma alanları en az 44 px. Ekranlar `tasarim/mobil` klasöründedir.

![Mobil akış](tasarim/mobil/mobil-akis.jpg)

### Sunum

![Laptopta ana sayfa](tasarim/sunum/mockup-web.jpg)

![Telefonlarda mobil ekranlar](tasarim/sunum/mockup-mobil.jpg)

### Klima animasyonu

"O bile var" yazısındaki O harfi bir anahtardır. Basınca klimanın kapağı açılır, sıcaklık odaya yayılır ve derece 11'den 23'e çıkar. Derece hem klimanın ekranında hem de duvara vuran ışıkta yazar; rakamlar odanın perspektifiyle hesaplanır (`httpdocs/js/derece.js`). Klavyeyle de kullanılır ve `prefers-reduced-motion` ayarına uyar.

## Işık simülasyonu

Ana sayfada iki lambanın rengi ve parlaklığı ayrı ayrı seçilir. Odanın üç karesi vardır: ışıksız, yalnız sol lamba, yalnız sağ lamba. Tarayıcı bunları WebGL ile ışık uzayında toplar (ortam + sol × renk + sağ × renk), bu yüzden renkler duvarda ve eşyalarda gerçekteki gibi karışır (`httpdocs/js/isik.js`). Topuzlar klavyeyle de çalışır: sağ/sol ok renk, yukarı/aşağı ok canlılık. WebGL yoksa yerinde görsel kalır.

## Üç boyutlu ev

![Akşam sahnesinde üç boyutlu ev](httpdocs/gorsel/ev.webp)

Simülasyon sayfasındaki ev, bir kat planının ölçüleriyle kodla kurulur: duvarlar, kapılar, pencereler ve eşyalar plandaki yerlerindedir, hazır model dosyası yoktur. Cihazlar evin üstünden de alttaki tabletten de açılıp kapanır; ikisi aynı durumu paylaşır (`httpdocs/js/ev.js`).

- 22 cihaz: ışıklar, renkli şerit, klima, perdeler, televizyon, hoparlör, robot süpürge, yerden ısıtma, sensörler, kapı kilidi ve görüntüsü tablette canlı görünen kapı kamerası
- Dört hazır sahne ve günün saati: güneş, gölgeler ve gökyüzü saate göre değişir
- Lambalar için ev tepeden bir "yükseklik haritası"na çizilir, her piksel lambaya doğru bu haritada yürür. Işık duvardan geçmez, açık kapıdan taşar (`httpdocs/js/ev-model.js`)
- Yalnız bir şey değişirken çizilir. Klavyeyle tabletten kullanılır, `prefers-reduced-motion` ayarına uyar

### Ürünler

Ürünler Türkçe ve İngilizce olarak veritabanında durur, yönetim panelinden eklenip kaldırılır. İlk ürünler `httpdocs/app/veri/urunler.json` dosyasından yüklenir. PSD'de ilk iki tür çizildi, diğer türler aynı kart bileşeniyle devam eder.

![Ürünler sayfası](tasarim/masaustu/web-icsayfa3.jpg)

### Kolon yapısı

Masaüstü tasarımı 12 kolona oturur. 960.gs şablonunun mantığı 1440 px genişliğe taşındı: 78 px kolon, 24 px boşluk, 1200 px içerik alanı. Mobilde 4 kolon var. Kodda aynı yapı `.izgara` sınıfıyla kurulur.

![Ana sayfa, 12 kolon üzerinde](tasarim/masaustu/web-anasayfa-izgara.jpg)

### Stil rehberi

Renkler, yazılar, butonların dört durumu, form elemanları, ikonlar ve ızgara. Aynı değerler kodda `httpdocs/css/stil.css` dosyasının başındadır.

![Stil rehberi](tasarim/stil-rehberi/stil_rehberi.jpg)

### Logo

"O" harfi aynı zamanda ışığı yanan bir evdir. Koyu zemin, açık zemin ve tek renk sürümleri ile uygulama simgesi `tasarim/logo` klasöründedir.

![Logo sürümleri](tasarim/logo/logo.jpg)

## Teknolojiler

- PHP 8 (çerçeve yok) ve MySQL / MariaDB
- HTML, CSS, JavaScript (derleme adımı yok)
- [three.js](https://threejs.org) r188, yalnız Simülasyon sayfasında (`araclar/three-giris.js` ile küçültüldü)
- Kendi sunucusundan verilen Archivo Black ve Open Sans fontları
- Apache / LiteSpeed `.htaccess` yönlendirmesi

| Yer | İçerik |
|---|---|
| `httpdocs/css/stil.css` | Renk, yazı ve ölçü değişkenleri, butonlar, ortak bileşenler |
| `httpdocs/app/parca` | Üst menü, alt bilgi, çağrı bölümü, ürün kartı |
| `httpdocs/app/sayfa` | Sayfa şablonları |
| `httpdocs/app/dil` | Türkçe ve İngilizce metinler |
| `httpdocs/app/yonetim` | Yönetim paneli |

## Canlı site

https://obilevar.com

## Kurulum

```bash
git clone https://github.com/melihydev/obilevar.com.git
cd obilevar.com
```

Sayfaları görmek için yalnızca PHP yeter:

```bash
php -S localhost:8000 -t httpdocs httpdocs/index.php
```

İletişim formu ve yönetim paneli için veritabanı gerekir. Adımlar: [docs/YUKLEME.md](docs/YUKLEME.md)

## Yapay zekâ kullanımı

Projenin geliştirilmesinde yapay zekâdan (Claude) yararlanılmaktadır. Yapay zekâ ile üretilen görseller, fontlar ve renkler [KAYNAKLAR.md](KAYNAKLAR.md) dosyasında listelenir.
