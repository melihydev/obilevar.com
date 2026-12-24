<?php
header('Content-Type: application/xml; charset=utf-8');
echo '<?xml version="1.0" encoding="UTF-8"?>', "\n";
?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
<?php foreach (SAYFALAR as $s => $_): if ($s === 'simulasyon') continue; foreach (['tr', 'en'] as $d): ?>
  <url>
    <loc><?= e(site() . adres($s, $d)) ?></loc>
    <xhtml:link rel="alternate" hreflang="tr" href="<?= e(site() . adres($s, 'tr')) ?>"/>
    <xhtml:link rel="alternate" hreflang="en" href="<?= e(site() . adres($s, 'en')) ?>"/>
  </url>
<?php endforeach; endforeach; ?>
</urlset>
