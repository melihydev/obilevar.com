<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title><?= e($baslik) ?>: obilevar yönetim</title>
<link rel="icon" href="/gorsel/simge.svg" type="image/svg+xml">
<link rel="stylesheet" href="<?= dosya('/css/stil.css') ?>">
<link rel="stylesheet" href="<?= dosya('/css/yonetim.css') ?>">
<script src="<?= dosya('/js/yonetim.js') ?>" defer></script>
</head>
<body class="yonetim">
<header class="y-ust"><div class="sar">
  <a class="logo" href="/yonetim"><img src="<?= dosya('/gorsel/logo.svg') ?>" alt="obilevar yönetim" width="162" height="28"></a>
<?php if (isset($_SESSION['yonetici'])): ?>
  <nav aria-label="Yönetim menüsü">
    <a href="/yonetim/urunler"<?= in_array($gorunum, ['urunler', 'urun'], true) ? ' aria-current="page"' : '' ?>>Ürünler</a>
    <a href="/yonetim/mesajlar"<?= $gorunum === 'mesajlar' ? ' aria-current="page"' : '' ?>>Mesajlar<?php if ($okunmamis): ?> <span class="sayi"><?= $okunmamis ?><span class="gizli"> okunmamış</span></span><?php endif; ?></a>
    <a href="/">Siteyi aç</a>
    <form method="post" action="/yonetim/cikis"><?= gizliAlan() ?><button type="submit">Çıkış</button></form>
  </nav>
<?php endif; ?>
</div></header>
<main class="sar">
<?php if ($bildirim): ?><p class="bildirim" role="status"><?= e($bildirim) ?></p><?php endif; ?>
<?php require __DIR__ . "/$gorunum.php"; ?>
</main>
</body>
</html>
