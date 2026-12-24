'use strict';
{
  const cubuk = document.querySelector('#isik');
  const oda = document.querySelector('.kisma-oda');
  const deger = document.querySelector('output[for="isik"]');
  const durum = document.querySelector('.kisma-ayar .durum');
  const en = document.documentElement.lang === 'en';
  const uygula = v => {
    cubuk.value = v;
    cubuk.style.setProperty('--dolu', `${v}%`);
    oda.style.setProperty('--isik', v / 100);
    deger.value = en ? `${v}%` : `%${v}`;
    cubuk.setAttribute('aria-valuetext', deger.value);
  };
  let kayit = null;
  try { kayit = localStorage.getItem('obilevar-isik'); } catch { /* depolama kapalı */ }
  uygula(/^\d{1,3}$/.test(kayit ?? '') ? Math.min(100, +kayit) : 40);
  cubuk.addEventListener('input', () => { uygula(+cubuk.value); durum.textContent = ''; });
  document.querySelector('[data-is="kaydet"]').addEventListener('click', () => {
    try { localStorage.setItem('obilevar-isik', cubuk.value); durum.textContent = cubuk.dataset.kaydedildi; } catch { durum.textContent = ''; }
  });
  document.querySelector('[data-is="sifirla"]').addEventListener('click', () => {
    try { localStorage.removeItem('obilevar-isik'); } catch { /* depolama kapalı */ }
    uygula(40);
    durum.textContent = cubuk.dataset.sifirlandi;
  });
}
