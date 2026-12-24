<?php $al = function (string $ad, string $etiket, int $n) use ($d, $hata): void { ?>
  <div class="alan"><label for="<?= $ad ?>"><?= $etiket ?></label><input id="<?= $ad ?>" name="<?= $ad ?>" maxlength="<?= $n ?>" value="<?= e($d[$ad]) ?>" aria-describedby="<?= $ad ?>-hata"<?= isset($hata[$ad]) ? ' aria-invalid="true"' : '' ?> required><p class="hata" id="<?= $ad ?>-hata"><?= e($hata[$ad] ?? '') ?></p></div>
<?php }; ?>
<h1><?= e($baslik) ?></h1>
<form class="y-form" method="post" enctype="multipart/form-data" action="/yonetim/urun<?= $eski ? '?id=' . rawurlencode($eski['id']) : '' ?>"><?= gizliAlan() ?>
<?php if ($hata): ?><p class="kutu" role="alert">Kaydedilmedi. İşaretli alanları düzelt.</p><?php endif; ?>
  <div class="iki-alan"><?php $al('ad_tr', 'Ad (Türkçe)', 80); $al('ad_en', 'Ad (İngilizce)', 80); $al('aciklama_tr', 'Açıklama (Türkçe)', 200); $al('aciklama_en', 'Açıklama (İngilizce)', 200); ?></div>
  <div class="alan"><label for="kategori">Tür</label><select id="kategori" name="kategori"><?php foreach ($kategoriler as $id => $a): ?><option value="<?= e($id) ?>"<?= $id === $d['kategori'] ? ' selected' : '' ?>><?= e($a['tr']) ?></option><?php endforeach; ?></select></div>
  <fieldset><legend>Özellikler</legend><?php $var = explode(' ', $d['ozellikler']); foreach ($ozellikler as $id => $a): ?><label><input type="checkbox" name="ozellikler[]" value="<?= e($id) ?>"<?= in_array($id, $var, true) ? ' checked' : '' ?>> <?= e($a['tr']) ?></label><?php endforeach; ?></fieldset>
  <div class="alan"><label for="gorsel">Görsel <span>(JPG, PNG ya da WebP, en çok 8 MB; ortadan kırpılır)</span></label>
    <img id="onizleme" src="<?= $d['gorsel'] ? dosya('/gorsel/urunler/' . rawurlencode($d['gorsel'])) : '' ?>" alt="Ürün görseli" width="224" height="189"<?= $d['gorsel'] ? '' : ' hidden' ?>>
    <input id="gorsel" name="gorsel" type="file" accept="image/jpeg,image/png,image/webp" aria-describedby="gorsel-hata"<?= $eski ? '' : ' required' ?>><p class="hata" id="gorsel-hata"><?= e($hata['gorsel'] ?? '') ?></p></div>
  <label class="tik"><input type="checkbox" name="yayinda"<?= $d['yayinda'] ? ' checked' : '' ?>> Sitede göster</label>
  <div class="butonlar"><button class="buton birincil" type="submit">Kaydet</button><a class="buton ikincil" href="/yonetim/urunler">Vazgeç</a></div>
</form>
