<footer class="alt">
  <div class="sar izgara">
    <div class="alt-marka">
      <img src="<?= dosya('/gorsel/logo.svg') ?>" alt="obilevar" width="174" height="30" loading="lazy">
      <p><?= e(t('genel.slogan')) ?></p>
    </div>
    <nav class="alt-menu" aria-label="<?= e(t('genel.alt_menu')) ?>">
      <ul>
<?php foreach (['ana', 'urunler', 'simulasyon', 'aydinlatma'] as $m): ?>
        <li><a href="<?= adres($m) ?>"><?= e(t("menu.$m")) ?></a></li>
<?php endforeach; ?>
      </ul>
      <ul>
        <li><a href="<?= adres('hakkimizda') ?>"><?= e(t('menu.hakkimizda')) ?></a></li>
        <li><a href="<?= adres('iletisim') ?>"><?= e(t('menu.iletisim')) ?></a></li>
        <li><a href="<?= adres('hakkimizda') ?>#sss"><?= e(t('genel.sss')) ?></a></li>
        <li><a href="<?= adres('gizlilik') ?>"><?= e(t('menu.gizlilik')) ?></a></li>
      </ul>
    </nav>
    <p class="alt-eposta"><a href="mailto:<?= EPOSTA ?>"><?= EPOSTA ?></a></p>
    <p class="alt-not"><?= e(t('genel.not')) ?></p>
  </div>
</footer>
