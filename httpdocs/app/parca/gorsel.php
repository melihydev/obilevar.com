<?php /** Geniş ve dar sürümü olan görsel. */ $ozellik ??= 'loading="lazy"'; $sizes ??= '(max-width: 760px) 100vw, 1200px'; ?>
<img src="<?= dosya("/gorsel/$ad.webp") ?>" srcset="<?= dosya("/gorsel/$ad-760.webp") ?> 760w, <?= dosya("/gorsel/$ad.webp") ?> 1344w" sizes="<?= e($sizes) ?>" alt="<?= e($alt) ?>" width="1344" height="756" <?= $ozellik ?>>
