<form class="dar" method="post" action="/kurulum">
  <h1>Kurulum</h1><p>Tabloları oluşturur, ürünleri yükler ve yönetici hesabını açar. Bir kez çalışır, sonra kapanır.</p><?= gizliAlan() ?>
<?php if ($hata): ?><p class="kutu" role="alert"><?= e($hata) ?></p><?php endif; ?>
  <div class="alan"><label for="kurulum_anahtari">Kurulum anahtarı</label><input id="kurulum_anahtari" name="kurulum_anahtari" type="password" autocomplete="off" required></div>
  <div class="alan"><label for="kullanici">Kullanıcı adı</label><input id="kullanici" name="kullanici" autocomplete="username" autocapitalize="none" value="<?= e($kullanici) ?>" required></div>
  <div class="alan"><label for="sifre">Şifre <span>(en az 12 karakter)</span></label><input id="sifre" name="sifre" type="password" autocomplete="new-password" minlength="12" maxlength="72" required></div>
  <div class="alan"><label for="sifre2">Şifre, yeniden</label><input id="sifre2" name="sifre2" type="password" autocomplete="new-password" minlength="12" maxlength="72" required></div>
  <button class="buton birincil" type="submit">Kurulumu bitir</button>
</form>
