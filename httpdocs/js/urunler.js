'use strict';
/* Betik kapalıyken bağlantılar ilgili türe iner; açıkken diğer türleri gizler. */
{
  const suzgec = document.querySelector('.suzgec .sar');
  const durum = document.querySelector('[data-kalip]');
  const gruplar = document.querySelectorAll('.grup');
  const sec = (id, duyur = true) => {
    let sayi = 0;
    for (const g of gruplar) { g.hidden = id !== 'hepsi' && g.id !== id; if (!g.hidden) sayi += g.querySelectorAll('.urun').length; }
    for (const a of suzgec?.children ?? []) {
      if (a.dataset.id === id) { a.setAttribute('aria-current', 'true'); suzgec.scrollLeft = a.offsetLeft - 20; } else a.removeAttribute('aria-current');
    }
    if (duyur) durum.textContent = durum.dataset.kalip.replace('%d', sayi);
  };
  suzgec?.addEventListener('click', o => {
    const a = o.target.closest('a');
    if (!a) return;
    o.preventDefault();
    sec(a.dataset.id);
    history.replaceState(null, '', a.dataset.id === 'hepsi' ? location.pathname : a.hash);
    const ust = document.querySelector('#liste').getBoundingClientRect().top + scrollY - suzgec.parentElement.offsetHeight;
    if (scrollY > ust) scrollTo({ top: ust, behavior: 'instant' });
  });
  const ilk = [...gruplar].find(g => `#${g.id}` === location.hash);
  if (ilk) sec(ilk.id, false);
}
