// Ürünler veri/urunler.json dosyasından gelir; sayfada elle yazılmış ürün yoktur.
const dil = 'tr';
const liste = document.querySelector('#liste');
const suzgec = document.querySelector('.suzgec .sar');
const durum = liste.querySelector('[role="status"]');

function el(ad, ozellik = {}, ...cocuk) {
  const e = Object.assign(document.createElement(ad), ozellik);
  e.append(...cocuk);
  return e;
}

function kart(u, ozellikler) {
  const ad = u.ad[dil];
  const sor = el('a', { className: 'sor', href: `mailto:info@obilevar.com?subject=${encodeURIComponent(ad)}` }, 'Bunu sor');
  sor.setAttribute('aria-label', `${ad}: bunu sor`);
  return el('li', { className: 'urun' },
    el('img', { loading: 'lazy', src: `gorsel/urunler/${u.gorsel}`, alt: ad, width: 448, height: 378 }),
    el('h3', {}, ad),
    el('p', {}, u.aciklama[dil]),
    el('p', { className: 'oz' }, u.ozellikler.map(o => ozellikler[o][dil]).join(', ')),
    sor);
}

function sec(id, sayi) {
  for (const b of suzgec.children) b.setAttribute('aria-pressed', b.dataset.id === id);
  for (const g of liste.querySelectorAll('.grup')) g.hidden = id !== 'hepsi' && g.id !== id;
  durum.textContent = `${sayi} ürün gösteriliyor`;
}

async function baslat() {
  const yanit = await fetch('../veri/urunler.json');
  if (!yanit.ok) throw new Error(yanit.status);
  const { kategoriler, ozellikler, urunler } = await yanit.json();
  const dolu = kategoriler
    .map(k => ({ id: k.id, ad: k.ad[dil], urunler: urunler.filter(u => u.kategori === k.id) }))
    .filter(k => k.urunler.length);

  for (const k of [{ id: 'hepsi', ad: 'Hepsi', urunler }, ...dolu]) {
    const b = el('button', { type: 'button' }, k.ad, el('span', {}, k.urunler.length));
    b.dataset.id = k.id;
    b.addEventListener('click', () => {
      sec(k.id, k.urunler.length);
      history.replaceState(null, '', k.id === 'hepsi' ? location.pathname : `#${k.id}`);
      const ust = liste.getBoundingClientRect().top + scrollY - suzgec.parentElement.offsetHeight;
      if (scrollY > ust) scrollTo(0, ust);
      b.scrollIntoView({ block: 'nearest', inline: 'center' });
    });
    suzgec.append(b);
  }
  for (const k of dolu) {
    const g = el('section', { className: 'grup', id: k.id },
      el('h2', { id: `${k.id}-baslik` }, k.ad),
      el('ul', { className: 'izgara' }, ...k.urunler.map(u => kart(u, ozellikler))));
    g.setAttribute('aria-labelledby', `${k.id}-baslik`);
    liste.append(g);
  }
  const ilk = dolu.find(k => `#${k.id}` === location.hash);
  sec(ilk ? ilk.id : 'hepsi', (ilk ?? { urunler }).urunler.length);
  const secili = suzgec.querySelector('[aria-pressed="true"]');
  suzgec.scrollLeft = secili.offsetLeft - 20;
}
baslat().catch(() => liste.append(el('p', { className: 'grup' }, 'Ürünler şu an yüklenemedi. Sayfayı yenile ya da bize yaz: info@obilevar.com')));
