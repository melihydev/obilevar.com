<?php
/** @var string $sayfa @var string $icerik */
$meta = t("meta.$sayfa");
$gercek = isset(SAYFALAR[$sayfa]);
$url = $gercek ? site() . adres($sayfa) : null;
$css = ['stil'];
if ($sayfa === 'ana') array_push($css, 'klima', 'salter', 'isik');
if ($sayfa === 'simulasyon') array_push($css, 'salter', 'ev');
$js = ['menu', ...(['ana' => ['derece', 'klima', 'isik'], 'urunler' => ['urunler'], 'iletisim' => ['form'], 'simulasyon' => ['ev']][$sayfa] ?? [])];
$bayrak = JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_HEX_TAG;
?>
<!DOCTYPE html>
<html lang="<?= dil() ?>">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title><?= e($meta[0]) ?></title>
<meta name="description" content="<?= e($meta[1]) ?>">
<?php if (!$gercek): ?>
<meta name="robots" content="noindex">
<?php endif; if ($gercek): ?>
<link rel="canonical" href="<?= e($url) ?>">
<link rel="alternate" hreflang="tr" href="<?= e(site() . adres($sayfa, 'tr')) ?>">
<link rel="alternate" hreflang="en" href="<?= e(site() . adres($sayfa, 'en')) ?>">
<link rel="alternate" hreflang="x-default" href="<?= e(site() . adres($sayfa, 'tr')) ?>">
<meta property="og:url" content="<?= e($url) ?>">
<?php endif; ?>
<meta property="og:type" content="website">
<meta property="og:site_name" content="obilevar">
<meta property="og:locale" content="<?= dil() === 'en' ? 'en_US' : 'tr_TR' ?>">
<meta property="og:title" content="<?= e($meta[0]) ?>">
<meta property="og:description" content="<?= e($meta[1]) ?>">
<meta property="og:image" content="<?= e(site()) ?>/gorsel/paylasim.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0F1B2D">
<link rel="icon" href="<?= dosya('/gorsel/simge.svg') ?>" type="image/svg+xml">
<link rel="preload" href="/font/archivo-black.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/font/open-sans-400.woff2" as="font" type="font/woff2" crossorigin>
<?php if ($sayfa === 'ana'): ?>
<link rel="preload" href="<?= dosya('/gorsel/salon-soguk.webp') ?>" as="image" fetchpriority="high">
<?php endif; foreach ($css as $c): ?>
<link rel="stylesheet" href="<?= dosya("/css/$c.css") ?>">
<?php endforeach; if ($sayfa === 'ana'): ?>
<script type="application/ld+json"><?= json_encode(['@context' => 'https://schema.org', '@graph' => [
    ['@type' => 'Organization', '@id' => site() . '/#kurum', 'name' => 'obilevar', 'url' => site(), 'logo' => site() . '/gorsel/simge.svg', 'email' => EPOSTA, 'description' => t('genel.not')],
    ['@type' => 'WebSite', 'name' => 'obilevar', 'url' => site(), 'inLanguage' => ['tr', 'en'], 'publisher' => ['@id' => site() . '/#kurum']],
]], $bayrak) ?></script>
<?php elseif ($sayfa === 'hakkimizda'): ?>
<script type="application/ld+json"><?= json_encode(['@context' => 'https://schema.org', '@type' => 'FAQPage', 'inLanguage' => dil(), 'mainEntity' => array_map(fn($s) => ['@type' => 'Question', 'name' => $s[0], 'acceptedAnswer' => ['@type' => 'Answer', 'text' => $s[1]]], t('hakkimizda.soru'))], $bayrak) ?></script>
<?php endif; foreach ($js as $j): ?>
<script src="<?= dosya("/js/$j.js") ?>" defer></script>
<?php endforeach; ?>
</head>
<body>
<a class="atla" href="#icerik"><?= e(t('genel.atla')) ?></a>
<?php parca('ust', ['sayfa' => $sayfa]); ?>
<main id="icerik" tabindex="-1">
<?= $icerik ?>
</main>
<?php parca('alt'); ?>
</body>
</html>
