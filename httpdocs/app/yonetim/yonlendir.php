<?php
declare(strict_types=1);
/** @var string $yol */
require __DIR__ . '/yardim.php';

header('Cache-Control: no-store');
header('X-Robots-Tag: noindex, nofollow');
$https = ($_SERVER['HTTPS'] ?? 'off') !== 'off' || ($_SERVER['SERVER_PORT'] ?? '') === '443';
session_name('obilevar_yonetim');
session_set_cookie_params(['lifetime' => 0, 'path' => '/', 'secure' => $https, 'httponly' => true, 'samesite' => 'Strict']);
ini_set('session.use_strict_mode', '1');
session_start();

$post = $_SERVER['REQUEST_METHOD'] === 'POST';
if ($post && !hash_equals(anahtar(), (string) (is_string($_POST['anahtar'] ?? null) ? $_POST['anahtar'] : ''))) {
    http_response_code(400);
    panel('hata', ['baslik' => 'Oturum yenilendi', 'metin' => 'Sayfa uzun süre açık kalmış ya da yüklenen dosya çok büyük. Geri dönüp yeniden dene.']);
}

if ($yol === 'kurulum') {
    // Yönetici varsa bu sayfa yokmuş gibi davranır.
    if (kuruluMu()) sayfaYaz('404', [], 404);
    require __DIR__ . '/kurulum.php';
    exit;
}
if (!kuruluMu()) {
    http_response_code(503);
    panel('hata', ['baslik' => 'Panel hazır değil', 'metin' => 'Veritabanına ulaşılamıyor ya da kurulum yapılmadı. Kurulum için /kurulum sayfasını aç.']);
}

// İki saat işlem yapılmazsa oturum kapanır.
if (isset($_SESSION['yonetici']) && time() - ($_SESSION['son'] ?? 0) > 7200) {
    $_SESSION = [];
    session_regenerate_id(true);
}
$is = substr($yol, strlen('yonetim'));
if (!isset($_SESSION['yonetici'])) {
    if ($is !== '/giris') git('/yonetim/giris');
    require __DIR__ . '/giris.php';
    exit;
}
$_SESSION['son'] = time();

match ($is) {
    '', '/giris'  => git('/yonetim/urunler'),
    '/urunler', '/urun', '/mesajlar' => require __DIR__ . $is . '.php',
    '/cikis'      => $post ? cikis() : git('/yonetim/urunler'),
    default       => (function () { http_response_code(404); panel('hata', ['baslik' => 'Sayfa yok', 'metin' => 'Böyle bir yönetim sayfası yok.']); })(),
};
