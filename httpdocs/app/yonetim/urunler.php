<?php
declare(strict_types=1);

if ($post) {
    $u = sorgu('SELECT * FROM urunler WHERE id = ?', [gelen('id', 80)])->fetch();
    if ($u && gelen('is', 10) === 'sil') {
        sorgu('DELETE FROM urunler WHERE id = ?', [$u['id']]);
        resimSil($u['gorsel']);
        bildir("“{$u['ad_tr']}” silindi.");
    } elseif ($u && gelen('is', 10) === 'yayin') {
        sorgu('UPDATE urunler SET yayinda = 1 - yayinda WHERE id = ?', [$u['id']]);
        bildir("“{$u['ad_tr']}” " . ($u['yayinda'] ? 'siteden gizlendi.' : 'yeniden yayında.'));
    }
    git('/yonetim/urunler');
}
panel('urunler', ['baslik' => 'Ürünler', 'urunler' => array_map(satirdanUrun(...), sorgu('SELECT * FROM urunler ORDER BY sira, id')->fetchAll())]);
