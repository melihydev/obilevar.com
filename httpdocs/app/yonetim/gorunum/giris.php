<form class="dar" method="post" action="/yonetim/giris">
  <h1><?= e($baslik) ?></h1><?= gizliAlan() ?>
<?php if ($hata): ?><p class="kutu" role="alert"><?= e($hata) ?></p><?php endif; ?>
  <div class="alan"><label for="kullanici">Kullanıcı adı</label><input id="kullanici" name="kullanici" autocomplete="username" autocapitalize="none" required></div>
  <div class="alan"><label for="sifre">Şifre</label><input id="sifre" name="sifre" type="password" autocomplete="current-password" required></div>
  <button class="buton birincil" type="submit">Giriş yap</button>
</form>
