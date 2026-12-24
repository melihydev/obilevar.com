<?php $a = t('aydinlatma'); ?>
<section class="isik-tepe">
  <?php parca('gorsel', ['ad' => 'aydinlatma', 'alt' => '', 'sizes' => '100vw', 'ozellik' => 'fetchpriority="high"']); ?>
  <div class="sar"><h1><?= implode('<br>', array_map(e(...), $a['baslik'])) ?></h1><p><?= e($a['metin']) ?></p><?= buton($a['dene'], adres('ana') . '#isik') ?></div>
</section>
<section class="bolum koyu">
  <div class="sar">
    <h2><?= e($a['gun']) ?></h2>
    <ul class="gun">
<?php foreach ($a['saat'] as [$g, $saat, $m, $alt]): ?>
      <li><img src="<?= dosya("/gorsel/salon-$g.webp") ?>" alt="<?= e($alt) ?>" width="1344" height="756" loading="lazy"><h3><?= e($saat) ?></h3><p><?= e($m) ?></p></li>
<?php endforeach; ?>
    </ul>
  </div>
</section>
<?php parca('cagri', ['baslik' => $a['cagri'][0], 'metin' => $a['cagri'][1]]); ?>
