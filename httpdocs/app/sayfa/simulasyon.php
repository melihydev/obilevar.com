<?php
/** Üç boyutlu ev ve onu yöneten tablet. Cihazların başlangıç değerleri js/ev.js dosyasındaki sahnelerdedir. */
$a = t('simulasyon');
// Oda => cihazlar; ayar: p = parlaklık, d = derece, r = renk
$yer = [
    'salon'  => ['salonIsik' => 'pr', 'led' => 'pr', 'klima' => 'd', 'tv' => '', 'salonPerde' => '', 'hoparlor' => ''],
    'mutfak' => ['mutfakIsik' => 'p', 'mutfakPerde' => '', 'suSensor' => ''],
    'banyo'  => ['banyoIsik' => 'p', 'banyoIsi' => ''],
    'yatak1' => ['yatak1Isik' => 'pr', 'yatak1Perde' => ''],
    'yatak2' => ['yatak2Isik' => 'p', 'priz' => '', 'yatak2Perde' => ''],
    'hol'    => ['holIsik' => 'pr', 'robot' => '', 'hareket' => ''],
    'dis'    => ['kilit' => '', 'disIsik' => 'p', 'kamera' => ''],
];
$ok = ['sola' => 'M9 5 4 10l5 5M4 10h10a6 6 0 0 1 6 6v3', 'saga' => 'm15 5 5 5-5 5M20 10H10a6 6 0 0 0-6 6v3', 'yakin' => 'M12 5v14M5 12h14', 'uzak' => 'M5 12h14', 'tum' => 'M4 11 12 4l8 7v9H4z'];
$metin = json_encode(['durum' => $a['durum'], 'durumlar' => $a['durumlar'], 'ad' => array_map(fn($c) => $c[0], $a['cihaz'])], JSON_UNESCAPED_UNICODE);
?>
<section class="tepe ev-tepe"><div class="sar"><h1><?= e($a['baslik']) ?> <span><?= e($a['cevap']) ?></span></h1><p><?= e($a['metin']) ?></p></div></section>
<section class="ev" id="ev" data-metin="<?= e($metin) ?>" data-model="<?= dosya('/js/ev-model.js') ?>">
  <div class="ev-sahne">
    <img class="ev-poster" src="<?= dosya('/gorsel/ev.webp') ?>" alt="<?= e($a['gorsel']) ?>" width="1440" height="720" fetchpriority="high">
    <canvas aria-hidden="true"></canvas>
    <div class="ev-isaret" aria-hidden="true"></div>
    <p class="ev-ipucu" aria-hidden="true" hidden></p>
    <p class="ev-durum" role="status"><span><?= e($a['yukleniyor']) ?></span><span hidden><?= e($a['yok']) ?></span></p>
    <div class="ev-gorunum" role="group" aria-label="<?= e($a['kamera']) ?>">
<?php foreach ($ok as $id => $cizgi): ?>
      <button type="button" data-gorunum="<?= $id ?>" aria-label="<?= e($a[$id]) ?>" title="<?= e($a[$id]) ?>"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="<?= $cizgi ?>"/></svg></button>
<?php endforeach; ?>
    </div>
  </div>
  <div class="sar ev-sar">
    <div class="tablet" role="region" aria-label="<?= e($a['tablet']) ?>">
      <div class="tablet-ust">
        <img src="<?= dosya('/gorsel/logo.svg') ?>" alt="obilevar" width="139" height="24">
        <p><span><?= e($a['ic']) ?> <b data-yaz="ic">23°</b></span><span class="genis-yaz"><?= e($a['disari']) ?></span><b data-yaz="saat">20:00</b></p>
      </div>
      <div class="tablet-ekran">
        <div class="odalar" role="group" aria-label="<?= e($a['odalar']) ?>">
<?php foreach ($a['oda'] as $id => $ad): ?>
          <button type="button" data-oda="<?= $id ?>" aria-pressed="<?= $id === 'genel' ? 'true' : 'false' ?>"><?= e($ad) ?></button>
<?php endforeach; ?>
        </div>
        <div class="oda-icerik genel" data-icerik="genel">
          <div class="genel-sol">
            <h2><?= e($a['sahneler']) ?></h2>
            <div class="ev-sahneler">
<?php foreach ($a['sahne'] as $id => $ad): ?>
              <button type="button" data-ev-sahne="<?= $id ?>" aria-pressed="false"><?= e($ad) ?></button>
<?php endforeach; ?>
            </div>
            <label for="ev-saat"><span><?= e($a['saat']) ?></span><output for="ev-saat" data-yaz="saat">20:00</output></label>
            <input type="range" id="ev-saat" min="0" max="23.5" step="0.5" value="20">
            <div class="genel-alt"><p><?= e($a['acik_cihaz']) ?> <b data-yaz="sayi">0</b></p><button type="button" class="sondur"><?= e($a['sondur']) ?></button></div>
          </div>
          <div class="canli-kamera"><h2><?= e($a['canli']) ?></h2><div><canvas width="480" height="270" role="img" aria-label="<?= e($a['canli']) ?>"></canvas><p hidden><?= e($a['kamera_kapali']) ?></p></div></div>
        </div>
<?php foreach ($yer as $oda => $cihazlar): ?>
        <div class="oda-icerik" data-icerik="<?= $oda ?>" hidden>
          <h2 class="gizli"><?= e($a['oda'][$oda]) ?></h2>
<?php foreach ($cihazlar as $id => $ayar): [$ad, $urun] = $a['cihaz'][$id]; ?>
          <div class="cihaz<?= $ayar === '' ? '' : ' ayarli' ?>" data-cihaz="<?= $id ?>">
            <div class="cihaz-ust">
              <div><h3><?= e($ad) ?></h3><p><?= e($urun) ?></p></div>
              <button class="salter" type="button" role="switch" aria-checked="false" aria-label="<?= e($ad) ?>"><?php parca('salter'); ?></button>
            </div>
            <p class="cihaz-durum"></p>
<?php if (strpbrk($ayar, 'pd')): $d = str_contains($ayar, 'd'); ?>
            <label for="ev-<?= $id ?>"><span><?= e($a[$d ? 'derece' : 'parlaklik']) ?></span><output for="ev-<?= $id ?>"></output></label>
            <input type="range" id="ev-<?= $id ?>" min="<?= $d ? 16 : 5 ?>" max="<?= $d ? 30 : 100 ?>" value="50" data-birim="<?= $d ? 'derece' : 'yuzde' ?>">
<?php endif; if (str_contains($ayar, 'r')): ?>
            <div class="renkler" role="group" aria-label="<?= e($ad . ': ' . $a['renk']) ?>">
<?php foreach ($a['renkler'] as $kod => $r): ?>
              <button type="button" data-renk="#<?= $kod ?>" aria-label="<?= e($r) ?>" title="<?= e($r) ?>" aria-pressed="false"></button>
<?php endforeach; ?>
            </div>
<?php endif; ?>
          </div>
<?php endforeach; ?>
        </div>
<?php endforeach; ?>
      </div>
    </div>
  </div>
</section>
<?php parca('cagri', ['baslik' => $a['cagri'][0], 'metin' => $a['cagri'][1]]); ?>
