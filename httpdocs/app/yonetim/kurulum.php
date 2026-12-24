<?php
declare(strict_types=1);

$hata = null;
$beklenen = (string) (ayar('kurulum_anahtari') ?? '');
if (strlen($beklenen) < 24) {
    http_response_code(503);
    panel('hata', ['baslik' => 'Önce ayar dosyası', 'metin' => 'app/config.php dosyasını hazırla ve kurulum_anahtari alanına en az 24 karakterlik rastgele bir yazı koy.']);
}
if (!db()) {
    http_response_code(503);
    panel('hata', ['baslik' => 'Veritabanına ulaşılamıyor', 'metin' => 'app/config.php içindeki veritabanı adını, kullanıcısını ve şifresini kontrol et.']);
}
$kullanici = '';
if ($post) {
    $kullanici = gelen('kullanici', 40);
    $sifre = is_string($_POST['sifre'] ?? null) ? $_POST['sifre'] : '';
    if (!hash_equals($beklenen, gelen('kurulum_anahtari', 200))) {
        sleep(1);
        $hata = 'Kurulum anahtarı yanlış.';
    } elseif (!preg_match('/^[a-zA-Z0-9._-]{3,40}$/', $kullanici)) {
        $hata = 'Kullanıcı adı 3-40 karakter olsun; harf, rakam, nokta ve çizgi kullan.';
    } elseif (mb_strlen($sifre) < 12 || strlen($sifre) > 72) {
        $hata = 'Şifre en az 12 karakter olsun.';
    } elseif ($sifre !== ($_POST['sifre2'] ?? null)) {
        $hata = 'İki şifre aynı değil.';
    } else {
        $son = ' ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci';
        db()->exec('CREATE TABLE IF NOT EXISTS urunler (id VARCHAR(80) PRIMARY KEY, kategori VARCHAR(20) NOT NULL, gorsel VARCHAR(120) NOT NULL, ad_tr VARCHAR(80) NOT NULL, ad_en VARCHAR(80) NOT NULL, aciklama_tr VARCHAR(200) NOT NULL, aciklama_en VARCHAR(200) NOT NULL, ozellikler VARCHAR(200) NOT NULL, yayinda TINYINT NOT NULL DEFAULT 1, sira INT NOT NULL DEFAULT 0)' . $son);
        db()->exec('CREATE TABLE IF NOT EXISTS mesajlar (id INT AUTO_INCREMENT PRIMARY KEY, ad VARCHAR(80) NOT NULL, eposta VARCHAR(190) NOT NULL, konu VARCHAR(120) NOT NULL, mesaj TEXT NOT NULL, dil CHAR(2) NOT NULL, okundu TINYINT NOT NULL DEFAULT 0, zaman INT UNSIGNED NOT NULL)' . $son);
        db()->exec('CREATE TABLE IF NOT EXISTS denemeler (id INT AUTO_INCREMENT PRIMARY KEY, tur VARCHAR(10) NOT NULL, iz CHAR(64) NOT NULL, zaman INT UNSIGNED NOT NULL, KEY ara (tur, iz, zaman))' . $son);
        db()->exec('CREATE TABLE IF NOT EXISTS yonetici (id TINYINT PRIMARY KEY, kullanici VARCHAR(40) NOT NULL, sifre VARCHAR(255) NOT NULL)' . $son);
        db()->beginTransaction();
        if (!sorgu('SELECT 1 FROM urunler LIMIT 1')->fetchColumn()) {
            foreach (katalog()['urunler'] as $i => $u) {
                sorgu('INSERT INTO urunler (id, kategori, gorsel, ad_tr, ad_en, aciklama_tr, aciklama_en, ozellikler, yayinda, sira) VALUES (?,?,?,?,?,?,?,?,1,?)',
                    [$u['id'], $u['kategori'], $u['gorsel'], $u['ad']['tr'], $u['ad']['en'], $u['aciklama']['tr'], $u['aciklama']['en'], implode(' ', $u['ozellikler']), ($i + 1) * 10]);
            }
        }
        // id = 1 sabit: aynı anda iki kurulum yapılamaz.
        sorgu('INSERT INTO yonetici (id, kullanici, sifre) VALUES (1, ?, ?)', [$kullanici, password_hash($sifre, PASSWORD_DEFAULT)]);
        db()->commit();
        bildir('Kurulum tamam. Belirlediğin bilgilerle giriş yap.');
        git('/yonetim/giris');
    }
}
panel('kurulum', ['baslik' => 'Kurulum', 'hata' => $hata, 'kullanici' => $kullanici]);
