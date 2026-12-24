<?php
// Bu dosyayı aynı klasörde "config.php" adıyla kopyala ve doldur.
// config.php şifre içerir: GitHub'a gitmez, kimseye gönderilmez.
return [
    'site'  => 'https://obilevar.com',
    'db'    => [
        'dsn'       => 'mysql:host=localhost;dbname=VERITABANI_ADI;charset=utf8mb4',
        'kullanici' => 'VERITABANI_KULLANICISI',
        'sifre'     => 'VERITABANI_SIFRESI',
    ],
    // /kurulum sayfasında bir kez sorulur. En az 24 karakter, rastgele yaz.
    'kurulum_anahtari' => '',
    // Yeni mesaj gelince haber verilecek adres. Boş bırakılırsa e-posta gitmez, mesaj yine panele düşer.
    'bildirim' => 'info@obilevar.com',
];
