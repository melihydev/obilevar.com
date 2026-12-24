<?php
declare(strict_types=1);

function anahtar(): string
{
    return $_SESSION['anahtar'] ??= bin2hex(random_bytes(32));
}

function gizliAlan(): string
{
    return '<input type="hidden" name="anahtar" value="' . e(anahtar()) . '">';
}

function gelen(string $ad, int $enCok): string
{
    $d = $_POST[$ad] ?? '';
    return is_string($d) && mb_check_encoding($d, 'UTF-8') ? mb_substr(trim($d), 0, $enCok) : '';
}

function bildir(string $metin): void
{
    $_SESSION['bildirim'] = $metin;
}

function cikis(): never
{
    $_SESSION = [];
    session_destroy();
    git('/yonetim/giris');
}

function panel(string $gorunum, array $veri): never
{
    $bildirim = $_SESSION['bildirim'] ?? null;
    unset($_SESSION['bildirim']);
    $okunmamis = isset($_SESSION['yonetici']) ? (int) sorgu('SELECT COUNT(*) FROM mesajlar WHERE okundu = 0')->fetchColumn() : 0;
    extract($veri, EXTR_SKIP);
    require __DIR__ . '/gorunum/kabuk.php';
    exit;
}

function kisaAd(string $m): string
{
    $m = strtr($m, ['ç' => 'c', 'Ç' => 'c', 'ğ' => 'g', 'Ğ' => 'g', 'ı' => 'i', 'I' => 'i', 'İ' => 'i', 'ö' => 'o', 'Ö' => 'o', 'ş' => 's', 'Ş' => 's', 'ü' => 'u', 'Ü' => 'u', 'â' => 'a']);
    return substr(trim((string) preg_replace('/[^a-z0-9]+/', '-', strtolower($m)), '-'), 0, 60) ?: 'urun';
}

/** Yüklenen resmi yeniden çizip WebP olarak kaydeder. Hata olursa açıklama döner. */
function resimKaydet(array $d, ?string &$ad): ?string
{
    if ($d['error'] === UPLOAD_ERR_INI_SIZE || $d['error'] === UPLOAD_ERR_FORM_SIZE || $d['size'] > 8 * 1024 * 1024) return 'Görsel en çok 8 MB olabilir.';
    if ($d['error'] !== UPLOAD_ERR_OK || !is_uploaded_file($d['tmp_name'])) return 'Görsel yüklenemedi, yeniden dene.';
    $b = @getimagesize($d['tmp_name']);
    if (!$b || !in_array($b[2], [IMAGETYPE_JPEG, IMAGETYPE_PNG, IMAGETYPE_WEBP], true)) return 'Görsel JPG, PNG ya da WebP olmalı.';
    if ($b[0] * $b[1] > 40_000_000) return 'Görselin ölçüsü çok büyük.';
    $k = @imagecreatefromstring((string) file_get_contents($d['tmp_name']));
    if (!$k) return 'Görsel okunamadı.';
    // Kart oranına (32:27) ortadan kırp.
    $w = imagesx($k); $h = imagesy($k);
    $kw = min($w, (int) round($h * 32 / 27)); $kh = min($h, (int) round($w * 27 / 32));
    $hw = min(896, $kw); $hh = (int) round($hw * 27 / 32);
    $y = imagecreatetruecolor($hw, $hh);
    imagefill($y, 0, 0, imagecolorallocate($y, 0xEF, 0xE7, 0xD8));
    imagecopyresampled($y, $k, 0, 0, intdiv($w - $kw, 2), intdiv($h - $kh, 2), $hw, $hh, $kw, $kh);
    $ad = 'y-' . bin2hex(random_bytes(8)) . '.webp';
    return imagewebp($y, KOK . "/gorsel/urunler/$ad", 82) ? null : 'Görsel sunucuya yazılamadı. gorsel/urunler klasörünün yazma iznine bak.';
}

/** Yalnız panelden yüklenen görseli siler; ilk ürünlerin görselleri kalır. */
function resimSil(string $ad): void
{
    if (preg_match('/^y-[0-9a-f]{16}\.webp$/', $ad)) @unlink(KOK . "/gorsel/urunler/$ad");
}
