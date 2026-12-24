<?php $ad = $urun['ad'][dil()]; $oz = katalog()['ozellikler']; ?>
<li class="urun">
  <img src="<?= dosya('/gorsel/urunler/' . rawurlencode($urun['gorsel'])) ?>" alt="<?= e($ad) ?>" width="448" height="378"<?= $ilk ? '' : ' loading="lazy"' ?>>
  <h3><?= e($ad) ?></h3>
  <p><?= e($urun['aciklama'][dil()]) ?></p>
  <p class="oz"><?= e(implode(', ', array_map(fn($o) => $oz[$o][dil()] ?? $o, $urun['ozellikler']))) ?></p>
  <a class="sor" href="<?= adres('iletisim') ?>?urun=<?= rawurlencode($urun['id']) ?>" aria-label="<?= e($ad . ': ' . t('urunler.sor')) ?>"><?= e(t('urunler.sor')) ?></a>
</li>
