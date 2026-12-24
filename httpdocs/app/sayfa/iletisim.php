<?php
$i = t('iletisim');
$alan = static function (string $ad, string $giris) use ($i, $form, $hata): void { ?>
  <div class="alan">
    <label for="<?= $ad ?>"><?= e($i[$ad]) ?><?php if ($ad === 'konu'): ?> <span>(<?= e($i['konu_ipucu']) ?>)</span><?php endif; ?></label>
<?php $ortak = 'id="' . $ad . '" name="' . $ad . '" data-hata="' . e($i["hata_$ad"]) . '" aria-describedby="' . $ad . '-hata"' . (isset($hata[$ad]) ? ' aria-invalid="true"' : '') . ' ' . $giris; ?>
<?php if ($ad === 'mesaj'): ?>
    <textarea <?= $ortak ?>><?= e($form[$ad]) ?></textarea>
<?php else: ?>
    <input <?= $ortak ?> value="<?= e($form[$ad]) ?>">
<?php endif; ?>
    <p class="hata" id="<?= $ad ?>-hata"><?= e($hata[$ad] ?? '') ?></p>
  </div>
<?php }; ?>
<section class="bolum">
  <div class="sar izgara">
    <div class="iletisim-sol">
      <h1><?= implode('<br>', array_map(e(...), $i['baslik'])) ?></h1>
      <p><?= e($i['metin']) ?></p>
      <p><?= e($i['eposta_ya']) ?><br><a href="mailto:<?= EPOSTA ?>"><?= EPOSTA ?></a></p>
    </div>
    <div class="iletisim-sag">
<?php if ($tamam && !$genel): ?>
      <div class="tamam" role="status"><h2><?= e($i['tamam']) ?></h2><p><?= e($i['tamam_metin']) ?></p><?= buton($i['yeni'], adres('iletisim'), 'ikincil') ?></div>
<?php else: ?>
      <form method="post" action="<?= adres('iletisim') ?>" data-iletisim>
<?php if ($genel): ?>
        <p class="kutu" role="alert" tabindex="-1"><?= e($genel) ?></p>
<?php endif;
        $alan('ad', 'type="text" autocomplete="name" maxlength="80" required');
        $alan('eposta', 'type="email" autocomplete="email" maxlength="190" required');
        $alan('konu', 'type="text" maxlength="120"');
        $alan('mesaj', 'rows="6" minlength="10" maxlength="4000" required'); ?>
        <p class="tuzak" aria-hidden="true"><label for="web"><?= e($i['bos_birak']) ?></label><input id="web" name="web" tabindex="-1" autocomplete="off"></p>
        <button class="buton birincil" type="submit"><?= e($i['gonder']) ?></button>
        <p class="ince"><?= e($i['gizlilik']) ?> <a href="<?= adres('gizlilik') ?>"><?= e($i['gizlilik_link']) ?></a></p>
      </form>
<?php endif; ?>
    </div>
  </div>
</section>
