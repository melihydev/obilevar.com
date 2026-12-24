<header class="ust">
  <div class="sar">
    <a class="logo" href="<?= adres('ana') ?>"><img src="<?= dosya('/gorsel/logo.svg') ?>" alt="<?= e(t('genel.logo')) ?>" width="162" height="28"></a>
    <button class="menu-ac" type="button" aria-expanded="false" aria-controls="menu"><span class="cizgi" aria-hidden="true"></span><span class="gizli"><?= e(t('genel.menu')) ?></span></button>
    <div class="menu" id="menu">
      <nav aria-label="<?= e(t('genel.ana_menu')) ?>">
<?php foreach (MENU as $m): ?>
        <a href="<?= adres($m) ?>"<?= $m === $sayfa ? ' aria-current="page"' : '' ?>><?= e(t("menu.$m")) ?></a>
<?php endforeach; ?>
      </nav>
      <div class="dil" role="group" aria-label="<?= e(t('genel.dil')) ?>">
<?php foreach (['tr' => 'Türkçe', 'en' => 'English'] as $d => $ad): $hedef = isset(SAYFALAR[$sayfa]) ? $sayfa : 'ana'; ?>
        <a href="<?= adres($hedef, $d) ?>" lang="<?= $d ?>" hreflang="<?= $d ?>" aria-label="<?= strtoupper($d) . ', ' . $ad ?>"<?= $d === dil() ? ' aria-current="true"' : '' ?>><?= strtoupper($d) ?></a>
<?php endforeach; ?>
      </div>
    </div>
  </div>
</header>
