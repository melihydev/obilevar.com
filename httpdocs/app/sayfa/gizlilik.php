<section class="bolum duz"><div class="sar">
  <h1><?= e(t('gizlilik.baslik')) ?></h1>
<?php foreach (t('gizlilik.bolum') as [$b, $m]): ?>
  <h2><?= e($b) ?></h2><p><?= e($m) ?></p>
<?php endforeach; ?>
</div></section>
