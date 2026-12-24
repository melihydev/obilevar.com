<?php $a = t('aydinlatma'); ?>
<section class="isik-tepe">
  <?php parca('gorsel', ['ad' => 'aydinlatma', 'alt' => '', 'sizes' => '100vw', 'ozellik' => 'fetchpriority="high"']); ?>
  <div class="sar"><h1><?= implode('<br>', array_map(e(...), $a['baslik'])) ?></h1><p><?= e($a['metin']) ?></p><?= buton($a['dene'], '#dene') ?></div>
</section>
<section class="bolum" id="dene">
  <div class="sar izgara kisma">
    <div class="kisma-oda"><img src="<?= dosya('/gorsel/salon-aksam.webp') ?>" alt="<?= e($a['gorsel']) ?>" width="1344" height="756" loading="lazy"></div>
    <div class="kisma-ayar">
      <label for="isik"><?= e($a['lamba']) ?></label>
      <output for="isik">%40</output>
      <input type="range" id="isik" min="0" max="100" value="40" data-kaydedildi="<?= e($a['kaydedildi']) ?>" data-sifirlandi="<?= e($a['sifirlandi']) ?>">
      <p><?= e($a['aciklama']) ?></p>
      <div class="butonlar"><button class="buton koyu" type="button" data-is="kaydet"><?= e($a['kaydet']) ?></button><button class="buton ikincil" type="button" data-is="sifirla"><?= e($a['sifirla']) ?></button></div>
      <p class="durum" role="status"></p>
    </div>
  </div>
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
