<?php
declare(strict_types=1);

$hata = null;
if ($post) {
    if (sinirDoldu('giris', 5, 900)) {
        http_response_code(429);
        $hata = 'Çok fazla deneme yapıldı. 15 dakika sonra yeniden dene.';
    } else {
        $y = sorgu('SELECT id, kullanici, sifre FROM yonetici WHERE id = 1')->fetch();
        $sifre = is_string($_POST['sifre'] ?? null) ? $_POST['sifre'] : '';
        $dogru = password_verify($sifre, $y['sifre']);
        if ($dogru && hash_equals(strtolower($y['kullanici']), strtolower(gelen('kullanici', 40)))) {
            session_regenerate_id(true);
            $_SESSION = ['yonetici' => 1, 'son' => time()];
            git('/yonetim/urunler');
        }
        denemeYaz('giris');
        http_response_code(401);
        $hata = 'Kullanıcı adı ya da şifre yanlış.';
    }
}
panel('giris', ['baslik' => 'Yönetim girişi', 'hata' => $hata]);
