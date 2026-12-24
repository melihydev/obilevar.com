<img src="tasarim/logo/logo-acik-zemin.svg" alt="obilevar logosu" width="320">

# obilevar

**O bile var.** Işığı, ısıyı ve güvenliği tek uygulamadan yöneten hayali bir akıllı ev sisteminin tanıtım sitesi.

Web Tasarımının Temelleri dersi final projesidir. Arayüz, Grafik Animasyon 1 dersinde Photoshop ile tasarlanır ve burada koda aktarılır.

> Durum: Proje başlangıç aşamasında, henüz yayında değil.

## Planlanan kapsam

- Ana sayfa ve dört sahneli oda demosu (Akşam, Sabah, Film gecesi, Evde yokum)
- Ürünler: 8 türde 60 hayali ürün, türe göre süzme
- Simülasyon: akıllı ev arayüzlü ev modeli (içeriği hazırlanıyor)
- Aydınlatma, Hakkımızda, iletişim formu ve özel 404 sayfası
- Yönetim paneli: ürün ekleme ve kaldırma, gelen iletişim mesajlarını görme
- Türkçe ve İngilizce sürüm
- Mobile first tasarım: 390, 768 ve 1440 px
- Erişilebilirlik, performans ve SEO çalışmaları

## Tasarım

Masaüstü tasarım taslağı `tasarim/masaustu` klasöründedir: ana sayfa, Ürünler, Aydınlatma, Hakkımızda ve ana sayfanın beş durumu (klima kapalı, klima açık, Sabah, Film gecesi, Evde yokum). PSD dosyası boyutu nedeniyle depoda tutulmaz.

| Klima kapalı | Klima açık |
|---|---|
| ![Klima kapalı, oda soğuk](tasarim/masaustu/web-anasayfa-durum1-klima-kapali.jpg) | ![Klima açık, oda sıcak](tasarim/masaustu/web-anasayfa-durum2-klima-acik.jpg) |

### Klima animasyonu

"O bile var" yazısındaki O harfi bir anahtardır. Basınca klimanın kapağı açılır, sıcaklık odaya yayılır ve derece 11'den 23'e çıkar. Derece hem klimanın ekranında hem de duvara vuran ışıkta yazar; rakamlar odanın perspektifiyle hesaplanır (`prototip/derece.js`). Çalışan prototip `prototip` klasöründedir; klavyeyle de kullanılır ve `prefers-reduced-motion` ayarına uyar.

```bash
python3 -m http.server 8000
```

Sonra tarayıcıda `http://localhost:8000/prototip/` adresini aç.

### Ürünler

Ürünler `veri/urunler.json` dosyasında Türkçe ve İngilizce tutulur, sayfa bu dosyadan çizilir. Çalışan prototip: `prototip/urunler.html`. PSD'de ilk iki tür çizildi, diğer türler aynı kart bileşeniyle devam eder.

![Ürünler sayfası](tasarim/masaustu/web-icsayfa3.jpg)

### Logo

"O" harfi aynı zamanda ışığı yanan bir evdir. Koyu zemin, açık zemin ve tek renk sürümleri ile uygulama simgesi `tasarim/logo` klasöründedir.

![Logo sürümleri](tasarim/logo/logo.jpg)

## Teknolojiler

Henüz seçilmedi, kurulumla birlikte eklenecek.

## Canlı site

Yayına alınınca eklenecek.

## Kurulum

```bash
git clone https://github.com/melihydev/obilevar.com.git
cd obilevar.com
```

Çalıştırma adımları teknoloji seçilince eklenecek.

## Yapay zekâ kullanımı

Projenin geliştirilmesinde yapay zekâdan (Claude) yararlanılmaktadır. Yapay zekâ ile üretilen görseller, fontlar ve renkler [KAYNAKLAR.md](KAYNAKLAR.md) dosyasında listelenir.
