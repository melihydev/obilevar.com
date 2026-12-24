<?php
$u = t('urunler'); $hepsi = urunler(); $gruplar = [];
foreach (katalog()['kategoriler'] as $k) {
    $l = array_values(array_filter($hepsi, fn($x) => $x['kategori'] === $k['id']));
    if ($l) $gruplar[] = ['id' => $k['id'], 'ad' => $k['ad'][dil()], 'urunler' => $l];
}
?>
<section class="tepe">
  <div class="sar"><h1><?= e($u['baslik'][0]) ?><br><span><?= e($u['baslik'][1]) ?></span></h1><p><?= e($u['metin']) ?></p></div>
</section>
<?php if (!$gruplar): ?>
<p class="sar bolum"><?= e($u['bos']) ?></p>
<?php else: ?>
<nav class="suzgec" aria-label="<?= e($u['tur']) ?>">
  <div class="sar">
    <a href="#liste" data-id="hepsi" aria-current="true"><?= e($u['hepsi']) ?> <span><?= count($hepsi) ?></span></a>
<?php foreach ($gruplar as $g): ?>
    <a href="#<?= e($g['id']) ?>" data-id="<?= e($g['id']) ?>"><?= e($g['ad']) ?> <span><?= count($g['urunler']) ?></span></a>
<?php endforeach; ?>
  </div>
</nav>
<div id="liste" class="sar urun-liste">
  <p class="gizli" role="status" data-kalip="<?= e($u['durum']) ?>"></p>
<?php foreach ($gruplar as $n => $g): ?>
  <section class="grup" id="<?= e($g['id']) ?>" aria-labelledby="<?= e($g['id']) ?>-baslik">
    <h2 id="<?= e($g['id']) ?>-baslik"><?= e($g['ad']) ?></h2>
    <ul class="urun-izgara">
<?php foreach ($g['urunler'] as $i => $x) parca('urun-kart', ['urun' => $x, 'ilk' => $n === 0 && $i < 4]); ?>
    </ul>
  </section>
<?php endforeach; ?>
</div>
<?php endif; ?>
