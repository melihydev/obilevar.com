<h1>Mesajlar</h1>
<?php if (!$mesajlar): ?><p>Henüz mesaj yok. İletişim formundan gelenler burada görünür.</p><?php endif; ?>
<ul class="y-mesaj">
<?php foreach ($mesajlar as $m): $konu = $m['konu'] !== '' ? $m['konu'] : 'Konu yok'; ?>
  <li<?= $m['okundu'] ? '' : ' class="yeni"' ?>>
    <h2><?= e($konu) ?><?= $m['okundu'] ? '' : ' <em>Yeni</em>' ?></h2>
    <p class="ince"><?= e($m['ad']) ?>, <a href="mailto:<?= e($m['eposta']) ?>"><?= e($m['eposta']) ?></a>, <?= (new DateTimeImmutable('@' . $m['zaman']))->setTimezone(new DateTimeZone('Europe/Istanbul'))->format('d.m.Y H.i') ?><?= $m['dil'] === 'en' ? ', İngilizce sayfadan' : '' ?></p>
    <p class="govde"><?= nl2br(e($m['mesaj'])) ?></p>
    <form class="y-is" method="post" action="/yonetim/mesajlar"><?= gizliAlan() ?><input type="hidden" name="id" value="<?= (int) $m['id'] ?>">
      <a href="mailto:<?= e($m['eposta']) ?>?subject=<?= rawurlencode('Re: ' . $konu) ?>">Yanıtla</a>
      <button name="is" value="okundu"><?= $m['okundu'] ? 'Okunmadı yap' : 'Okundu yap' ?></button>
      <button class="sil" name="is" value="sil" data-onay="Bu mesaj kalıcı olarak silinsin mi?">Sil</button>
    </form>
  </li>
<?php endforeach; ?>
</ul>
<?php if ($sonSayfa > 1): ?><nav class="y-sayfa" aria-label="Mesaj sayfaları"><?php for ($i = 1; $i <= $sonSayfa; $i++): ?><a href="?s=<?= $i ?>"<?= $i === $sayfaNo ? ' aria-current="page"' : '' ?>><?= $i ?></a><?php endfor; ?></nav><?php endif; ?>
