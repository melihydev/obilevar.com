const giris = document.querySelector('.giris');
const anahtar = giris.querySelector('.o');
const metin = giris.querySelector('.metin');
const soru = giris.querySelector('.soru');
const duvar = giris.querySelectorAll('.duvar path');
const ekran = giris.querySelector('.ekran .isik');
const kc = giris.querySelector('.kar').getContext('2d');
/* Sıcak hava üçte bir çözünürlükte çizilir: büyütülünce kendiliğinden yumuşar, işlemciyi yormaz. */
const c = giris.querySelector('.hava').getContext('2d');
c.scale(1 / 3, 1 / 3);
const temizle = () => { c.clearRect(0, 0, 1344, 756); kc.clearRect(0, 0, 1344, 756); };
const azHareket = matchMedia('(prefers-reduced-motion: reduce)');

const SAHNE = {
  aksam: { soru: 'Sen gelmeden<br>ısınan ev?' },
  sabah: { soru: 'Perdeyi açan<br>alarm?', metin: 'Perdeler yavaşça açılır, oda gün ışığıyla uyanır.' },
  film: { soru: 'Filmle kısılan<br>ışık?', metin: 'Perde kapanır, lamba kısılır. Kumandayı aramak sana kalır.' },
  evdeyokum: { soru: 'Kapı açık mı<br>kaldı?', metin: 'Işıklar söner, kapı kilitlenir, sensörler nöbete geçer.' },
};
const KLIMA = {
  kapali: 'Dışarısı buz gibi. O harfine bas, sen yoldayken klima açılsın.',
  acik: 'Klima açıldı, salon 23 derece oldu. Kedi çoktan fark etti.',
};

let sahne = 'aksam', acik = false, isi = 11, sayac = 0;

let yazan = null;
function dereceYaz(d) {
  if (d === yazan) return;
  yazan = d;
  const yol = dereceYolu(d, 768, 243, 78);
  duvar.forEach(p => p.setAttribute('d', yol));
  ekran.setAttribute('d', dereceYolu(d, 827, 125, 20));
}
dereceYaz(11);

function dereceyeGit(hedef) {
  cancelAnimationFrame(sayac);
  if (azHareket.matches) { isi = hedef; dereceYaz(hedef); return; }
  const bas = isi, t0 = performance.now() + (hedef > bas ? 800 : 0), sure = hedef > bas ? 2800 : 900;
  (function adim(t) {
    const o = Math.min(1, Math.max(0, (t - t0) / sure));
    isi = bas + (hedef - bas) * (1 - (1 - o) ** 2);
    dereceYaz(Math.round(isi));
    if (o < 1) sayac = requestAnimationFrame(adim);
  })(performance.now());
}

function klima(durum) {
  acik = durum;
  anahtar.setAttribute('aria-checked', acik);
  giris.dataset.klima = acik ? 'acik' : 'kapali';
  if (sahne === 'aksam') metin.textContent = KLIMA[giris.dataset.klima];
  dereceyeGit(acik ? 23 : 11);
}

function sahneSec(ad) {
  sahne = ad;
  if (ad !== 'aksam') klima(false);
  giris.dataset.sahne = ad;
  soru.innerHTML = SAHNE[ad].soru;
  metin.textContent = SAHNE[ad].metin ?? KLIMA[giris.dataset.klima];
  giris.querySelectorAll('.kat').forEach(k => k.classList.toggle('acik', k.dataset.kat === (ad === 'aksam' ? 'soguk' : ad)));
  giris.querySelectorAll('[data-sec]').forEach(b => b.setAttribute('aria-pressed', b.dataset.sec === ad));
}

anahtar.addEventListener('click', () => { anahtar.classList.add('basildi'); klima(!acik); });
giris.querySelectorAll('[data-sec]').forEach(b => b.addEventListener('click', () => sahneSec(b.dataset.sec)));

/* Kar ve sıcak hava. Koordinatlar 1344x756 oda görseline göredir. */
const CAM = [[[1103, 104], [1187, 91], [1187, 555], [1107, 546]], [[1216, 88], [1273, 80], [1266, 572], [1217, 562]]];
const kar = Array.from({ length: 70 }, () => ({ x: 1100 + Math.random() * 175, y: 80 + Math.random() * 500, r: .8 + Math.random() * 1.8, h: 26 + Math.random() * 40, f: Math.random() * 6 }));
const SERIT = [[686, -62, 24, 0, 15, '255,185,56', .5], [714, -36, 22, .6, 20, '255,138,61', .38], [746, -10, 24, 1.1, 16, '255,185,56', .55], [778, 14, 24, 1.8, 22, '255,138,61', .4], [809, 42, 22, .9, 15, '255,185,56', .5], [836, 72, 20, 1.5, 18, '255,138,61', .36]];
let guc = 0, onceki = 0, gorunur = true;

function serit([x0, dx, a, faz, kal, renk, op], i, t) {
  const y0 = 170 + (x0 - 676) * .135, uz = 235 * guc;
  const x = u => x0 + dx * u + a * Math.sin(u * 5 + faz - t * 2.2) * u;
  const g = c.createLinearGradient(0, y0, 0, y0 + uz);
  for (let k = 0; k <= 6; k++) {
    const u = k / 6, akis = .62 + .38 * Math.sin(u * 9 - t * 5 + i * 1.3);
    g.addColorStop(u, `rgba(${renk},${op * guc * akis * Math.min(1, u * 5) * (1 - u)})`);
  }
  c.beginPath();
  for (let k = 0; k <= 28; k++) { const u = k / 28; c.lineTo(x(u) - kal * (.25 + u * .5), y0 + uz * u); }
  for (let k = 28; k >= 0; k--) { const u = k / 28; c.lineTo(x(u) + kal * (.25 + u * .5), y0 + uz * u); }
  c.fillStyle = g; c.fill();
}

function ciz(ms) {
  if (azHareket.matches || !gorunur) { onceki = 0; temizle(); return; }
  const t = ms / 1000, dt = onceki ? Math.min(.05, t - onceki) : 0;
  onceki = t;
  guc += ((acik ? 1 : 0) - guc) * Math.min(1, dt * (acik ? 1.1 : 4));
  temizle();
  if (sahne === 'aksam') {
    kc.save(); kc.beginPath();
    for (const cam of CAM) { cam.forEach((p, i) => i ? kc.lineTo(...p) : kc.moveTo(...p)); kc.closePath(); }
    kc.clip(); kc.fillStyle = 'rgba(255,255,255,.8)';
    for (const k of kar) {
      k.y += k.h * dt; if (k.y > 580) k.y = 78;
      kc.beginPath(); kc.arc(k.x + Math.sin(t + k.f) * 7, k.y, k.r, 0, 7); kc.fill();
    }
    kc.restore();
    if (guc > .01) SERIT.forEach((s, i) => serit(s, i, t));
  }
  requestAnimationFrame(ciz);
}
const basla = () => requestAnimationFrame(ciz);
new IntersectionObserver(([g]) => { const once = gorunur; gorunur = g.isIntersecting; if (gorunur && !once) basla(); }).observe(giris);
azHareket.addEventListener('change', () => { if (!azHareket.matches) basla(); });
basla();
requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.classList.add('hazir')));
