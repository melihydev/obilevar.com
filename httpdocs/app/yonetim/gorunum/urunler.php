<div class="y-baslik"><h1>Ürünler <span><?= count($urunler) ?></span></h1><a class="buton birincil" href="/yonetim/urun">Yeni ürün</a></div>
<?php foreach (katalog()['kategoriler'] as $k): $l = array_filter($urunler, fn($u) => $u['kategori'] === $k['id']); if (!$l) continue; ?>
<h2><?= e($k['ad']['tr']) ?> <span><?= count($l) ?></span></h2>
<ul class="y-liste">
<?php foreach ($l as $u): ?>
  <li<?= $u['yayinda'] ? '' : ' class="gizlenen"' ?>>
    <img src="<?= dosya('/gorsel/urunler/' . rawurlencode($u['gorsel'])) ?>" alt="" width="96" height="81" loading="lazy">
    <div><strong><?= e($u['ad']['tr']) ?></strong><?= $u['yayinda'] ? '' : ' <em>Gizli</em>' ?><p><?= e($u['aciklama']['tr']) ?></p></div>
    <form class="y-is" method="post" action="/yonetim/urunler"><?= gizliAlan() ?><input type="hidden" name="id" value="<?= e($u['id']) ?>">
      <a href="/yonetim/urun?id=<?= rawurlencode($u['id']) ?>" aria-label="<?= e($u['ad']['tr']) ?>: düzenle">Düzenle</a>
      <button name="is" value="yayin" aria-label="<?= e($u['ad']['tr']) ?>: <?= $u['yayinda'] ? 'gizle' : 'yayınla' ?>"><?= $u['yayinda'] ? 'Gizle' : 'Yayınla' ?></button>
      <button class="sil" name="is" value="sil" data-onay="“<?= e($u['ad']['tr']) ?>” kalıcı olarak silinsin mi?" aria-label="<?= e($u['ad']['tr']) ?>: sil">Sil</button>
    </form>
  </li>
<?php endforeach; ?>
</ul>
<?php endforeach; if (!$urunler): ?><p>Henüz ürün yok. İlkini “Yeni ürün” ile ekle.</p><?php endif; ?>
