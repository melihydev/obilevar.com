<?php
declare(strict_types=1);

const EPOSTA = 'info@obilevar.com';
const KOK = __DIR__ . '/..';

// Sayfa anahtarı => [Türkçe adres, İngilizce adres]
const SAYFALAR = [
    'ana'        => ['', 'en'],
    'urunler'    => ['urunler', 'en/products'],
    'simulasyon' => ['simulasyon', 'en/simulation'],
    'aydinlatma' => ['aydinlatma', 'en/lighting'],
    'hakkimizda' => ['hakkimizda', 'en/about'],
    'iletisim'   => ['iletisim', 'en/contact'],
    'gizlilik'   => ['gizlilik', 'en/privacy'],
];
const MENU = ['ana', 'urunler', 'simulasyon', 'aydinlatma', 'hakkimizda', 'iletisim'];

function ayar(?string $ad = null): mixed
{
    static $a = null;
    $a ??= is_file(__DIR__ . '/config.php') ? require __DIR__ . '/config.php' : [];
    return $ad === null ? $a : ($a[$ad] ?? null);
}

function site(): string
{
    return rtrim((string) (ayar('site') ?: 'https://obilevar.com'), '/');
}

function dil(?string $yeni = null): string
{
    static $dil = 'tr';
    if ($yeni !== null) {
        $dil = $yeni;
    }
    return $dil;
}

/** Metni aktif dilde getirir: t('ana.baslik') */
function t(string $yol): mixed
{
    static $metin = [];
    $metin[dil()] ??= require __DIR__ . '/dil/' . dil() . '.php';
    $d = $metin[dil()];
    foreach (explode('.', $yol) as $p) {
        $d = $d[$p] ?? throw new RuntimeException("Metin yok: $yol");
    }
    return $d;
}

function e(string|int|null $m): string
{
    return htmlspecialchars((string) $m, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function adres(string $sayfa, ?string $dil = null): string
{
    return '/' . SAYFALAR[$sayfa][($dil ?? dil()) === 'en' ? 1 : 0];
}

/** Dosya değişince adresi de değişir, tarayıcı eskisini göstermez. */
function dosya(string $yol): string
{
    $tam = KOK . $yol;
    return $yol . (is_file($tam) ? '?v=' . filemtime($tam) : '');
}

function parca(string $parca_, array $veri_ = []): void
{
    extract($veri_, EXTR_SKIP);
    require __DIR__ . "/parca/$parca_.php";
}

function buton(string $metin, string $href, string $tur = 'birincil'): string
{
    return '<a class="buton ' . e($tur) . '" href="' . e($href) . '">' . e($metin) . '</a>';
}

function git(string $adres): never
{
    header('Location: ' . $adres, true, 303);
    exit;
}

function sayfaYaz(string $sayfa, array $veri = [], int $kod = 200): never
{
    http_response_code($kod);
    $veri['sayfa'] = $sayfa;
    ob_start();
    (static function (string $dosya_, array $veri): void {
        extract($veri, EXTR_SKIP);
        require $dosya_;
    })(__DIR__ . "/sayfa/$sayfa.php", $veri);
    $veri['icerik'] = ob_get_clean();
    parca('kabuk', $veri);
    exit;
}
