<section class="cagri<?= empty($buyuk) ? '' : ' buyuk' ?>">
  <div class="sar izgara">
    <h2><?= implode('<br>', array_map(e(...), $baslik)) ?></h2>
    <div><p><?= e($metin) ?></p><?= buton(t('genel.yaz'), adres('iletisim'), 'koyu') ?></div>
  </div>
</section>
