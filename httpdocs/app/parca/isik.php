<?php /** İki lambalı ışık simülasyonu. Betik ya da WebGL yoksa yalnız görsel görünür. */ $a = t('isik'); ?>
<section class="bolum isik" id="isik" data-metin="<?= e(json_encode(['renk' => $a['renk'], 'beyaz' => $a['beyaz'], 'sicak' => $a['sicak'], 'kapali' => $a['kapali']], JSON_UNESCAPED_UNICODE)) ?>">
  <div class="sar isik-baslik">
    <h2><?= e($a['baslik']) ?> <span><?= e($a['cevap']) ?></span></h2>
    <p><?= e($a['metin']) ?></p>
  </div>
  <div class="isik-oda">
    <img src="<?= dosya('/gorsel/isik-oda.webp') ?>" alt="<?= e($a['gorsel']) ?>" width="1344" height="756" loading="lazy">
    <canvas aria-hidden="true" data-ortam="<?= dosya('/gorsel/isik-ortam.webp') ?>" data-sol="<?= dosya('/gorsel/isik-sol.webp') ?>" data-sag="<?= dosya('/gorsel/isik-sag.webp') ?>"></canvas>
  </div>
  <div class="sar isik-sar">
    <div class="isik-panel" role="group" aria-label="<?= e($a['panel']) ?>">
<?php foreach (['sol', 'sag'] as $y): ?>
      <div class="lamba-ayar <?= $y ?>" data-lamba="<?= $y ?>">
        <div class="lamba-ust">
          <h3><?= e($a[$y]) ?></h3>
          <button class="salter" type="button" role="switch" aria-checked="true" aria-label="<?= e($a[$y]) ?>"><svg viewBox="0 0 96 56" aria-hidden="true"><rect class="yuva" width="96" height="56" rx="28"/><g class="dugme"><circle cx="28" cy="28" r="23"/><path d="M28 14.6 38.3 25.6V38.6H17.7V25.6Z" stroke-width="2.4" stroke-linejoin="round"/></g></svg></button>
        </div>
        <p class="renk-adi"><i></i><span></span></p>
        <label for="parlak-<?= $y ?>"><span><?= e($a['parlaklik']) ?></span><output for="parlak-<?= $y ?>"></output></label>
        <input type="range" id="parlak-<?= $y ?>" min="1" max="100" value="100">
      </div>
<?php endforeach; ?>
      <div class="cember">
<?php foreach (['sol' => 'M23.5 13.5 17 20l6.5 6.5', 'sag' => 'M16.5 13.5 23 20l-6.5 6.5'] as $y => $ok): ?>
        <span class="topuz" data-topuz="<?= $y ?>" role="slider" tabindex="0" aria-label="<?= e($a['topuz'][$y]) ?>" aria-valuemin="0" aria-valuemax="359" aria-valuenow="0"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="<?= $ok ?>"/></svg></span>
<?php endforeach; ?>
      </div>
      <div class="isik-alt">
        <div class="sahneler" role="group" aria-label="<?= e($a['sahneler']) ?>">
<?php foreach ($a['sahne'] as $id => $ad): ?>
          <button type="button" data-isik-sahne="<?= $id ?>" aria-pressed="false"><i></i><?= e($ad) ?></button>
<?php endforeach; ?>
        </div>
        <button class="birlikte" type="button" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a4.5 4.5 0 0 0 6.4 0l3.1-3.1a4.5 4.5 0 0 0-6.4-6.4L12 5.6M14 10a4.5 4.5 0 0 0-6.4 0l-3.1 3.1a4.5 4.5 0 0 0 6.4 6.4l1.1-1.1"/></svg><?= e($a['birlikte']) ?></button>
      </div>
    </div>
  </div>
</section>
