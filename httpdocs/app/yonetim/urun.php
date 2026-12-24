<?php
declare(strict_types=1);

$kid = is_string($_GET['id'] ?? null) ? $_GET['id'] : '';
$eski = $kid !== '' ? sorgu('SELECT * FROM urunler WHERE id = ?', [$kid])->fetch() : null;
if ($kid !== '' && !$eski) {
    http_response_code(404);
    panel('hata', ['baslik' => 'Ürün yok', 'metin' => 'Bu ürün silinmiş olabilir.']);
}
$kategoriler = array_column(katalog()['kategoriler'], 'ad', 'id');
$ozellikler = katalog()['ozellikler'];
$d = $eski ?: ['kategori' => 'lamba', 'gorsel' => '', 'ad_tr' => '', 'ad_en' => '', 'aciklama_tr' => '', 'aciklama_en' => '', 'ozellikler' => '', 'yayinda' => 1];
$hata = [];
if ($post) {
    foreach (['ad_tr' => 80, 'ad_en' => 80, 'aciklama_tr' => 200, 'aciklama_en' => 200] as $k => $n) {
        $d[$k] = gelen($k, $n);
        if ($d[$k] === '') $hata[$k] = 'Bu alanı doldur.';
    }
    $d['kategori'] = gelen('kategori', 20);
    if (!isset($kategoriler[$d['kategori']])) $hata['kategori'] = 'Bir tür seç.';
    $d['ozellikler'] = implode(' ', array_intersect(array_keys($ozellikler), is_array($_POST['ozellikler'] ?? null) ? $_POST['ozellikler'] : []));
    $d['yayinda'] = isset($_POST['yayinda']) ? 1 : 0;
    $dosya = $_FILES['gorsel'] ?? null;
    $varMi = is_array($dosya) && !is_array($dosya['error']) && $dosya['error'] !== UPLOAD_ERR_NO_FILE;
    if (!$varMi && !$eski) $hata['gorsel'] = 'Yeni ürün için bir görsel seç.';
    $yeni = null;
    if (!$hata && $varMi && ($h = resimKaydet($dosya, $yeni))) $hata['gorsel'] = $h;
    if (!$hata) {
        $deger = [$d['kategori'], $yeni ?? $d['gorsel'], $d['ad_tr'], $d['ad_en'], $d['aciklama_tr'], $d['aciklama_en'], $d['ozellikler'], $d['yayinda']];
        if ($eski) {
            sorgu('UPDATE urunler SET kategori=?, gorsel=?, ad_tr=?, ad_en=?, aciklama_tr=?, aciklama_en=?, ozellikler=?, yayinda=? WHERE id=?', [...$deger, $eski['id']]);
            if ($yeni) resimSil($eski['gorsel']);
        } else {
            $id = $kok = kisaAd($d['ad_tr']);
            for ($n = 2; sorgu('SELECT 1 FROM urunler WHERE id = ?', [$id])->fetchColumn(); $n++) $id = "$kok-$n";
            $sira = (int) sorgu('SELECT COALESCE(MAX(sira), 0) + 10 FROM urunler')->fetchColumn();
            sorgu('INSERT INTO urunler (kategori, gorsel, ad_tr, ad_en, aciklama_tr, aciklama_en, ozellikler, yayinda, id, sira) VALUES (?,?,?,?,?,?,?,?,?,?)', [...$deger, $id, $sira]);
        }
        bildir("“{$d['ad_tr']}” kaydedildi.");
        git('/yonetim/urunler');
    }
    http_response_code(422);
}
panel('urun', ['baslik' => $eski ? 'Ürünü düzenle' : 'Yeni ürün', 'd' => $d, 'eski' => $eski, 'hata' => $hata, 'kategoriler' => $kategoriler, 'ozellikler' => $ozellikler]);
