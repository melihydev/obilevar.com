# Siteyi sunucuya yükleme (FTP)

Gerekenler: PHP 8.1 ya da üstü (`pdo_mysql`, `mbstring`, `gd`), MySQL ya da MariaDB, `.htaccess` destekleyen sunucu (Apache ya da LiteSpeed).

## İlk kurulum

1. **Veritabanı:** Plesk'te Veritabanları bölümünden boş bir veritabanı ve kullanıcı oluştur.
2. **Ayar dosyası:** `httpdocs/app/config.ornek.php` dosyasını `config.php` adıyla kopyala. Veritabanı adını, kullanıcısını ve şifresini yaz. `kurulum_anahtari` alanına en az 24 karakterlik rastgele bir yazı koy.
3. **Yükleme:** FileZilla'da bu depodaki `httpdocs` klasörünün **içindekileri** sunucudaki `httpdocs` klasörüne at. Sunucuda hazır gelen `index.html` varsa sil. `.htaccess` dosyalarının da gittiğini kontrol et.
4. **SSL:** Plesk'te Let's Encrypt sertifikasını kur, `www` adresini de ekle ve HTTP'den HTTPS'e yönlendirmeyi aç. Kurulumdan önce yap; şifren düz bağlantıyla gitmesin.
5. **Kurulum:** `https://obilevar.com/kurulum` sayfasını aç, kurulum anahtarını gir, yönetici adını ve şifreni belirle. Tablolar ve ilk ürünler oluşur, sayfa kendini kapatır.
6. **Kontrol:** `https://obilevar.com/app/config.php` adresi 403 vermeli. İletişim formundan bir deneme mesajı gönder, `/yonetim/mesajlar` sayfasında gör.

Site boş bir 500 hatası veriyorsa PHP sürümü 8.1'in altındadır. Plesk'te 8.3 seç; eklentilerde `mbstring`, `gd` ve `nd_pdo_mysql` (yoksa `pdo_mysql`) işaretli olsun.

Panelden görsel yüklenmiyorsa sunucuda `gorsel/urunler` klasörüne yazma izni ver.

## Güncelleme

Değişen dosyaları aynı yere at. Sunucudaki `app/config.php` dosyasını ve `gorsel/urunler` içindeki `y-` ile başlayan görselleri silme; bunlar yalnız sunucuda durur. İlk kurulumdan sonra ürünler veritabanından gelir, `app/veri/urunler.json` içindeki ürünleri değiştirmek siteyi etkilemez.

## Yönetici şifresi unutulursa

phpMyAdmin'de `yonetici` tablosundaki satırı sil ve `/kurulum` sayfasını yeniden aç. Ürünler ve mesajlar yerinde kalır.
