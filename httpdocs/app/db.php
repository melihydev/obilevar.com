<?php
declare(strict_types=1);

/** Veritabanı hazır değilse null döner; site ürünleri dosyadan göstermeye devam eder. */
function db(): ?PDO
{
    static $db = false;
    if ($db !== false) {
        return $db;
    }
    $a = ayar('db');
    if (!$a) {
        return $db = null;
    }
    try {
        return $db = new PDO($a['dsn'], $a['kullanici'], $a['sifre'], [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES   => false,
        ]);
    } catch (PDOException $h) {
        error_log('obilevar veritabani: ' . $h->getMessage());
        return $db = null;
    }
}

function sorgu(string $sql, array $d = []): PDOStatement
{
    $s = (db() ?? throw new RuntimeException('Veritabanı yok'))->prepare($sql);
    $s->execute($d);
    return $s;
}

function kuruluMu(): bool
{
    static $k = null;
    if ($k !== null) {
        return $k;
    }
    try {
        return $k = db() !== null && (bool) sorgu('SELECT 1 FROM yonetici LIMIT 1')->fetchColumn();
    } catch (PDOException) {
        return $k = false;
    }
}

function katalog(): array
{
    static $k = null;
    return $k ??= json_decode((string) file_get_contents(__DIR__ . '/veri/urunler.json'), true, 32, JSON_THROW_ON_ERROR);
}

function satirdanUrun(array $s): array
{
    return [
        'id' => $s['id'], 'kategori' => $s['kategori'], 'gorsel' => $s['gorsel'],
        'ad' => ['tr' => $s['ad_tr'], 'en' => $s['ad_en']],
        'aciklama' => ['tr' => $s['aciklama_tr'], 'en' => $s['aciklama_en']],
        'ozellikler' => array_values(array_filter(explode(' ', $s['ozellikler']))),
        'yayinda' => (bool) $s['yayinda'],
    ];
}

/** Sitede görünen ürünler. */
function urunler(): array
{
    if (kuruluMu()) {
        return array_map(satirdanUrun(...), sorgu('SELECT * FROM urunler WHERE yayinda = 1 ORDER BY sira, id')->fetchAll());
    }
    return katalog()['urunler'];
}

function ipIzi(): string
{
    return hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? '') . '|' . (ayar('kurulum_anahtari') ?? ''));
}

/** Son $sn saniyede bu ziyaretçiden $sinir kadar deneme geldiyse true. */
function sinirDoldu(string $tur, int $sinir, int $sn): bool
{
    sorgu('DELETE FROM denemeler WHERE zaman < ?', [time() - 86400]);
    return (int) sorgu('SELECT COUNT(*) FROM denemeler WHERE tur = ? AND iz = ? AND zaman > ?', [$tur, ipIzi(), time() - $sn])->fetchColumn() >= $sinir;
}

function denemeYaz(string $tur): void
{
    sorgu('INSERT INTO denemeler (tur, iz, zaman) VALUES (?, ?, ?)', [$tur, ipIzi(), time()]);
}
