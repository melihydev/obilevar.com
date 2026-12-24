<?php
declare(strict_types=1);

if ($post) {
    $id = (int) gelen('id', 12);
    if (gelen('is', 10) === 'sil') {
        sorgu('DELETE FROM mesajlar WHERE id = ?', [$id]);
        bildir('Mesaj silindi.');
    } else {
        sorgu('UPDATE mesajlar SET okundu = 1 - okundu WHERE id = ?', [$id]);
    }
    git('/yonetim/mesajlar');
}
$sayfaNo = max(1, (int) (is_string($_GET['s'] ?? null) ? $_GET['s'] : 1));
$toplam = (int) sorgu('SELECT COUNT(*) FROM mesajlar')->fetchColumn();
$satirlar = sorgu('SELECT * FROM mesajlar ORDER BY okundu, zaman DESC, id DESC LIMIT 30 OFFSET ' . (min($sayfaNo, 100000) - 1) * 30)->fetchAll();
panel('mesajlar', ['baslik' => 'Mesajlar', 'mesajlar' => $satirlar, 'sayfaNo' => $sayfaNo, 'sonSayfa' => max(1, (int) ceil($toplam / 30))]);
