<?php
declare(strict_types=1);

/** Mesaj panele kaydedildikten sonra haber verir. Sunucuda mail() kapalı olabilir; bildirim gitmese de form başarılı sayılır. */
function mesajBildir(array $form): void
{
    $alici = (string) ayar('bildirim');
    if ($alici === '' || !function_exists('mail')) {
        return;
    }
    $alan = parse_url(site(), PHP_URL_HOST) ?: 'obilevar.com';
    $gitti = @mail($alici, '=?UTF-8?B?' . base64_encode('obilevar: yeni mesaj, ' . mb_substr($form['ad'], 0, 40)) . '?=',
        "Ad: {$form['ad']}\nE-posta: {$form['eposta']}\nKonu: {$form['konu']}\n\n{$form['mesaj']}\n\nPanel: " . site() . "/yonetim/mesajlar\n",
        ['From' => "obilevar <info@$alan>", 'Reply-To' => $form['eposta'], 'Content-Type' => 'text/plain; charset=UTF-8']);
    if (!$gitti) {
        error_log('obilevar iletisim: bildirim e-postası gönderilemedi');
    }
}

$form = ['ad' => '', 'eposta' => '', 'konu' => '', 'mesaj' => ''];
$hata = [];
$genel = null;

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    foreach ($form as $k => $_) {
        $d = $_POST[$k] ?? '';
        $form[$k] = is_string($d) && mb_check_encoding($d, 'UTF-8') ? trim($d) : '';
    }
    // Başlıklar tek satır olur; satır sonu e-posta başlığına sızamaz.
    foreach (['ad', 'eposta', 'konu'] as $k) {
        $form[$k] = trim((string) preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $form[$k]));
    }
    if ($form['ad'] === '' || mb_strlen($form['ad']) > 80) $hata['ad'] = t('iletisim.hata_ad');
    if (!filter_var($form['eposta'], FILTER_VALIDATE_EMAIL) || strlen($form['eposta']) > 190) $hata['eposta'] = t('iletisim.hata_eposta');
    if (mb_strlen($form['konu']) > 120) $hata['konu'] = t('iletisim.hata_konu');
    if (mb_strlen($form['mesaj']) < 10 || mb_strlen($form['mesaj']) > 4000) $hata['mesaj'] = t('iletisim.hata_mesaj');

    if ($hata) {
        $genel = t('iletisim.hata_ozet');
    } elseif (($_POST['web'] ?? '') !== '') {
        git(adres('iletisim') . '?gonderildi=1'); // Gizli alanı yalnız botlar doldurur; mesaj kaydedilmez.
    } else {
        try {
            if (!kuruluMu()) throw new RuntimeException('Site kurulmamış');
            if (sinirDoldu('mesaj', 5, 3600)) {
                $genel = t('iletisim.hata_sinir');
            } else {
                sorgu('INSERT INTO mesajlar (ad, eposta, konu, mesaj, dil, okundu, zaman) VALUES (?, ?, ?, ?, ?, 0, ?)', [$form['ad'], $form['eposta'], $form['konu'], $form['mesaj'], dil(), time()]);
                denemeYaz('mesaj');
                mesajBildir($form);
                git(adres('iletisim') . '?gonderildi=1');
            }
        } catch (Throwable $h) {
            error_log('obilevar iletisim: ' . $h->getMessage());
            $genel = t('iletisim.hata_sistem');
        }
    }
} elseif (is_string($_GET['urun'] ?? null)) {
    foreach (urunler() as $u) {
        if ($u['id'] === $_GET['urun']) $form['konu'] = $u['ad'][dil()];
    }
}
sayfaYaz('iletisim', ['form' => $form, 'hata' => $hata, 'genel' => $genel, 'tamam' => isset($_GET['gonderildi'])], $hata || $genel ? 422 : 200);
