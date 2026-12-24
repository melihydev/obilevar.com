<?php $h = t('hakkimizda'); ?>
<section class="hikaye">
  <div class="sar">
    <h1><?= implode('<br>', array_map(e(...), $h['baslik'])) ?></h1>
    <?php parca('gorsel', ['ad' => 'hikaye', 'alt' => $h['gorsel'], 'ozellik' => 'fetchpriority="high"']); ?>
    <h2><?= e($h['alt']) ?></h2>
    <div class="iki"><?php foreach ($h['p'] as $p): ?><p><?= e($p) ?></p><?php endforeach; ?></div>
  </div>
</section>
<section class="bolum koyu" id="sss">
  <div class="sar izgara">
    <h2 class="sss-baslik"><?= implode('<br>', array_map(e(...), $h['sss'])) ?></h2>
    <div class="sss">
<?php foreach ($h['soru'] as $i => [$s, $c]): ?>
      <details<?= $i ? '' : ' open' ?>><summary><?= e($s) ?></summary><p><?= e($c) ?></p></details>
<?php endforeach; ?>
    </div>
  </div>
</section>
<?php parca('cagri', ['baslik' => $h['cagri'][0], 'metin' => $h['cagri'][1]]); ?>
