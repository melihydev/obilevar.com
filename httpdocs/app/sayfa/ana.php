<?php $a = t('ana'); $s = $a['sahne']; $metin = ['kapali' => $a['kapali'], 'acik' => $a['acik'], 'sahne' => $s]; ?>
<section class="giris" data-sahne="aksam" data-klima="kapali" data-metin="<?= e(json_encode($metin, JSON_UNESCAPED_UNICODE)) ?>" aria-label="<?= e($a['demo']) ?>">
  <div class="oda" aria-hidden="true">
    <img class="kat acik" data-kat="soguk" src="<?= dosya('/gorsel/salon-soguk.webp') ?>" alt="" width="1344" height="756" fetchpriority="high">
<?php foreach (['sabah', 'film', 'evdeyokum'] as $k): ?>
    <img class="kat" data-kat="<?= $k ?>" data-src="<?= dosya("/gorsel/salon-$k.webp") ?>" alt="" width="1344" height="756">
<?php endforeach; foreach (['sicak', 'kapak'] as $k): ?>
    <img class="<?= $k ?>" data-src="<?= dosya('/gorsel/salon-aksam.webp') ?>" alt="" width="1344" height="756">
<?php endforeach; ?>
    <div class="lamba"></div>
    <canvas class="hava" width="448" height="252"></canvas>
    <canvas class="kar" width="1344" height="756"></canvas>
    <svg class="derece duvar" viewBox="0 0 1344 756"><path class="hale"/><path class="isik"/></svg>
    <svg class="derece ekran" viewBox="0 0 1344 756"><path class="isik"/></svg>
  </div>
  <div class="ic">
    <h1><span class="soru"><?= implode('<br>', array_map(e(...), $s['aksam']['soru'])) ?></span>
      <span class="cevap"><button class="o" type="button" role="switch" aria-checked="false" aria-label="<?= e($a['klima']) ?>"><svg viewBox="0 0 96 56" aria-hidden="true"><rect class="yuva" width="96" height="56" rx="28"/><g class="dugme"><circle cx="28" cy="28" r="23"/><path d="M28 14.6 38.3 25.6V38.6H17.7V25.6Z" stroke-width="2.4" stroke-linejoin="round"/></g></svg></button><?php if ($a['o'] !== ''): ?><span class="o-harf"><?= e($a['o']) ?></span> <?php endif; ?><?= e($a['cevap']) ?></span></h1>
    <p class="metin" aria-live="polite"><?= e($a['kapali']) ?></p>
    <?= buton($a['nasil'], '#kurulum') ?>
    <div class="panel" role="group" aria-label="<?= e($a['sahneler']) ?>">
<?php foreach ($s as $id => $x): ?>
      <button type="button" data-sec="<?= $id ?>" aria-pressed="<?= $id === 'aksam' ? 'true' : 'false' ?>"><?= e($x['ad']) ?></button>
<?php endforeach; ?>
    </div>
  </div>
</section>
<section class="bolum sor-bakalim">
  <div class="sar">
    <h2><?= e($a['sor']) ?></h2>
    <div class="izgara">
<?php foreach (['isitma' => 7, 'guvenlik' => 5] as $k => $gen): $m = $a[$k]; ?>
      <article class="soru-kart en-<?= $gen ?>">
        <?php parca('gorsel', ['ad' => $k, 'alt' => $m[3], 'sizes' => '(max-width: 760px) 100vw, 690px']); ?>
        <h3><?= e($m[0]) ?> <span><?= e($m[1]) ?></span></h3>
        <p><?= e($m[2]) ?></p>
      </article>
<?php endforeach; $m = $a['isik']; ?>
      <article class="isik-kart">
        <?php parca('gorsel', ['ad' => 'aydinlatma', 'alt' => '']); ?>
        <div><h3><?= e($m[0]) ?> <span><?= e($m[1]) ?></span></h3><p><?= e($m[2]) ?></p><?= buton($m[3], adres('aydinlatma')) ?></div>
      </article>
    </div>
  </div>
</section>
<section class="bolum koyu" id="kurulum">
  <div class="sar">
    <h2><?= e($a['kurulum']) ?></h2>
    <ol class="adimlar">
<?php foreach ($a['adim'] as [$b, $m]): ?>
      <li><h3><?= e($b) ?></h3><p><?= e($m) ?></p></li>
<?php endforeach; ?>
    </ol>
  </div>
</section>
<?php parca('cagri', ['baslik' => $a['cagri'][0], 'metin' => $a['cagri'][1], 'buyuk' => true]); ?>
