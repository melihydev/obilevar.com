<?php
declare(strict_types=1);

$yol = trim(rawurldecode(parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/'), '/');
// Yalnız geliştirme sunucusu (php -S) için: gerçek dosyaları sunucu kendisi verir.
if (PHP_SAPI === 'cli-server' && $yol !== '' && !str_starts_with($yol, 'app') && !str_contains($yol, '..') && is_file(__DIR__ . '/' . $yol) && !str_ends_with($yol, '.php')) {
    return false;
}

require __DIR__ . '/app/temel.php';
require __DIR__ . '/app/db.php';

ini_set('display_errors', '0');
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: DENY');
header('Referrer-Policy: strict-origin-when-cross-origin');
header("Content-Security-Policy: default-src 'self'; img-src 'self' data: blob:; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'");

if ($yol === 'yonetim' || str_starts_with($yol, 'yonetim/') || $yol === 'kurulum') {
    require __DIR__ . '/app/yonetim/yonlendir.php';
    exit;
}
if ($yol === 'sitemap.xml') {
    require __DIR__ . '/app/parca/sitemap.php';
    exit;
}

dil($yol === 'en' || str_starts_with($yol, 'en/') ? 'en' : 'tr');
foreach (SAYFALAR as $sayfa => $adresler) {
    if ($yol === $adresler[dil() === 'en' ? 1 : 0]) {
        if ($sayfa === 'iletisim') {
            require __DIR__ . '/app/iletisim.php';
        }
        sayfaYaz($sayfa);
    }
}
sayfaYaz('404', [], 404);
