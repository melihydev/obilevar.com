<?php $y = t('404'); ?>
<section class="yok">
  <img src="<?= dosya('/gorsel/salon-evdeyokum.webp') ?>" alt="" width="1344" height="756">
  <div class="sar"><p class="kod">404</p><h1><?= e($y['baslik'][0]) ?><br><span><?= e($y['baslik'][1]) ?></span></h1><p><?= e($y['metin']) ?></p><?= buton($y['don'], adres('ana')) ?></div>
</section>
