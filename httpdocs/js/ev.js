'use strict';
/* Simülasyon sayfası: evin durumu burada tutulur. Tablet ve 3 boyutlu ev aynı durumu okur ve değiştirir.
   Ev modeli (ev-model.js + three.js) sayfa açıldıktan sonra ayrıca yüklenir. */
{
  const bolum = document.querySelector('#ev'), tuval = bolum.querySelector('.ev-sahne canvas');
  const { durum: DURUM, durumlar: DURUMLAR, ad: AD } = JSON.parse(bolum.dataset.metin);
  const azHareket = matchMedia('(prefers-reduced-motion: reduce)'), en = document.documentElement.lang === 'en';
  const DIS = 11, ISIK = ['salonIsik', 'led', 'mutfakIsik', 'banyoIsik', 'yatak1Isik', 'yatak2Isik', 'holIsik', 'disIsik'];
  const SICAK = '#FFC688';
  /* Kapalı başlayan cihazlar sahnede yazılmaz */
  const SAHNE = {
    aksam: { saat: 20, salonIsik: [85, SICAK], led: [60, SICAK], tv: 1, klima: [23], mutfakIsik: [80], yatak1Isik: [60, SICAK], yatak2Isik: [70], holIsik: [60, SICAK], disIsik: [70], kilit: 1, suSensor: 1, kamera: 1, priz: 1 },
    sabah: { saat: 8.5, salonPerde: 1, mutfakPerde: 1, yatak1Perde: 1, yatak2Perde: 1, klima: [22], banyoIsi: 1, hoparlor: 1, kilit: 1, suSensor: 1, kamera: 1 },
    film: { saat: 22, led: [70, '#3F8CFF'], tv: 1, klima: [23], holIsik: [15, SICAK], disIsik: [35], kilit: 1, suSensor: 1, kamera: 1 },
    evdeyokum: { saat: 13, kilit: 1, hareket: 1, robot: 1, suSensor: 1, kamera: 1 },
  };
  const durum = { saat: 20, cihaz: {} };
  const kart = Object.fromEntries([...bolum.querySelectorAll('.cihaz')].map(k => [k.dataset.cihaz, { kok: k, oda: k.closest('.oda-icerik').dataset.icerik, salter: k.querySelector('.salter'), yazi: k.querySelector('.cihaz-durum'), cubuk: k.querySelector('input'), deger: k.querySelector('output'), renkler: [...k.querySelectorAll('[data-renk]')] }]));
  let ev = null, oda = 'genel', sahne = 'aksam', ic = 23, isitici = 0;
  const birim = (id, p) => id === 'klima' ? `${p}°` : en ? `${p}%` : `%${p}`;
  const soz = id => (DURUMLAR[id] ?? DURUM)[durum.cihaz[id].acik ? 0 : 1];
  const saatYaz = s => `${String(Math.floor(s)).padStart(2, '0')}:${s % 1 ? '30' : '00'}`;

  function sahneKur(ad) {
    const s = SAHNE[ad]; sahne = ad; durum.saat = s.saat;
    for (const id in kart) {
      const d = s[id], c = durum.cihaz[id] ??= { acik: false, ...(kart[id].cubuk && { p: id === 'klima' ? 23 : 70 }), ...(kart[id].renkler.length && { renk: SICAK }) };
      c.acik = !!d; if (Array.isArray(d)) { c.p = d[0]; if (d[1]) c.renk = d[1]; }
    }
  }

  /* --- Tablet --- */
  function yaz(aninda) {
    let sayi = 0;
    for (const [id, k] of Object.entries(kart)) {
      const c = durum.cihaz[id]; if (c.acik && !id.endsWith('Perde')) sayi++;
      k.kok.classList.toggle('acik', c.acik); k.salter.setAttribute('aria-checked', c.acik); k.yazi.textContent = soz(id);
      if (k.cubuk) { k.cubuk.value = c.p; k.deger.value = birim(id, c.p); k.cubuk.setAttribute('aria-valuetext', birim(id, c.p)); k.kok.style.setProperty('--dolu', `${(c.p - k.cubuk.min) / (k.cubuk.max - k.cubuk.min) * 100}%`); }
      if (c.renk) k.kok.style.setProperty('--renk', c.renk);
      for (const r of k.renkler) r.setAttribute('aria-pressed', r.dataset.renk === c.renk);
      isaretler[id]?.classList.toggle('acik', c.acik);
    }
    for (const y of bolum.querySelectorAll('[data-yaz="saat"]')) y.textContent = saatYaz(durum.saat);
    bolum.querySelector('[data-yaz="sayi"]').textContent = sayi;
    saat.value = durum.saat; saat.setAttribute('aria-valuetext', saatYaz(durum.saat)); saat.style.setProperty('--dolu', `${durum.saat / 23.5 * 100}%`);
    for (const b of bolum.querySelectorAll('[data-ev-sahne]')) b.setAttribute('aria-pressed', b.dataset.evSahne === sahne);
    const k = bolum.querySelector('.canli-kamera'), acik = durum.cihaz.kamera.acik; k.classList.toggle('kapali', !acik); k.querySelector('p').hidden = acik;
    ev?.uygula(durum, aninda); isit();
  }
  /* Evin sıcaklığı klimaya doğru yavaşça yürür, klima kapanınca dışarısı evi soğutur. */
  function isit() {
    clearTimeout(isitici);
    const hedef = durum.cihaz.klima.acik ? durum.cihaz.klima.p : durum.saat > 9 && durum.saat < 18 ? 17 : 15;
    bolum.querySelector('[data-yaz="ic"]').textContent = `${ic}°`;
    if (ic !== hedef) isitici = setTimeout(() => { ic += Math.sign(hedef - ic); isit(); }, 1100);
  }
  function ayarla(id, yeni) { Object.assign(durum.cihaz[id], yeni); sahne = ''; yaz(); }
  const degistir = id => ayarla(id, { acik: !durum.cihaz[id].acik });
  function odaSec(o, kamera = true) {
    oda = o;
    for (const b of bolum.querySelectorAll('[data-oda]')) { const s = b.dataset.oda === o; b.setAttribute('aria-pressed', s); if (s) { const l = b.parentElement; if (l.scrollWidth > l.clientWidth) l.scrollTo({ left: b.offsetLeft - l.clientWidth / 2 + b.offsetWidth / 2, behavior: azHareket.matches ? 'auto' : 'smooth' }); } }
    for (const i of bolum.querySelectorAll('[data-icerik]')) i.hidden = i.dataset.icerik !== o;
    for (const id in isaretler) isaretler[id].classList.toggle('soluk', o !== 'genel' && kart[id].oda !== o);
    isaretKutu.classList.toggle('genel-gorunum', o === 'genel');
    ev?.kapiGoruntusu(o === 'genel' ? kapiTuval : null);
    if (kamera) ev?.odaya(o);
  }

  const saat = bolum.querySelector('#ev-saat'), kapiTuval = bolum.querySelector('.canli-kamera canvas'), isaretler = {};
  const isaretKutu = bolum.querySelector('.ev-isaret'), ipucu = bolum.querySelector('.ev-ipucu');
  for (const id in kart) { const i = document.createElement('i'); isaretKutu.append(i); isaretler[id] = i; }
  for (const [id, k] of Object.entries(kart)) {
    k.salter.addEventListener('click', () => degistir(id));
    k.cubuk?.addEventListener('input', () => ayarla(id, { p: +k.cubuk.value, acik: true }));
    k.renkler.forEach(r => { r.style.setProperty('--r', r.dataset.renk); r.addEventListener('click', () => ayarla(id, { renk: r.dataset.renk, acik: true })); });
  }
  saat.addEventListener('input', () => { durum.saat = +saat.value; sahne = ''; yaz(); });
  bolum.querySelectorAll('[data-ev-sahne]').forEach(b => b.addEventListener('click', () => { sahneKur(b.dataset.evSahne); yaz(); }));
  bolum.querySelectorAll('[data-oda]').forEach(b => b.addEventListener('click', () => odaSec(b.dataset.oda)));
  bolum.querySelector('.sondur').addEventListener('click', () => { for (const id of ISIK) durum.cihaz[id].acik = false; sahne = ''; yaz(); });

  /* --- Evin üstünde: sürükle, yakınlaştır, dokun --- */
  const parmak = new Map(); let basla = null, ara = 0;
  const yeri = e => { const k = tuval.getBoundingClientRect(); return [e.clientX - k.left, e.clientY - k.top]; };
  /* Telefonda evin tamamı görünürken cihazlar üst üste biner: dokunmak önce odayı açar. */
  const kucuk = () => oda === 'genel' && tuval.clientWidth < 760;
  const uzaklik = () => { const [a, b] = [...parmak.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
  tuval.addEventListener('pointerdown', e => { if (e.button) return; parmak.set(e.pointerId, yeri(e)); tuval.setPointerCapture(e.pointerId); if (parmak.size === 1) basla = { yer: yeri(e), kaydi: false }; else { basla.kaydi = true; ara = uzaklik(); } ipucu.hidden = true; });
  tuval.addEventListener('pointermove', e => {
    if (!ev) return;
    const y = yeri(e), o = parmak.get(e.pointerId);
    if (!o) { if (e.pointerType === 'mouse') uzerinde(y); return; }
    if (parmak.size === 2) { parmak.set(e.pointerId, y); const u = uzaklik(); ev.yakin(ara / u); ara = u; return; }
    if (!basla.kaydi && Math.hypot(y[0] - basla.yer[0], y[1] - basla.yer[1]) < 7) return;
    basla.kaydi = true; tuval.classList.add('tutulan'); ev.dondur((o[0] - y[0]) * .006, e.pointerType === 'mouse' ? (y[1] - o[1]) * .004 : 0); parmak.set(e.pointerId, y);
  });
  tuval.addEventListener('pointerup', e => {
    if (!parmak.delete(e.pointerId)) return; tuval.classList.remove('tutulan');
    if (!ev || basla.kaydi || parmak.size) return;
    const [x, y] = yeri(e), id = kucuk() ? null : ev.bul(x, y, e.pointerType === 'mouse' ? 22 : 30);
    if (id) { if (kart[id].oda !== oda && oda !== 'genel') odaSec(kart[id].oda); degistir(id); goster(id); }
    else { const o = ev.odaBul(x, y); if (o && o !== oda) odaSec(o); }
  });
  tuval.addEventListener('pointercancel', e => { parmak.delete(e.pointerId); tuval.classList.remove('tutulan'); });
  tuval.addEventListener('pointerleave', () => { if (!parmak.size) goster(null); });
  /* Tekerlek sayfayı kaydırır; ctrl/cmd ile ya da parmakla açınca ev yakınlaşır. */
  tuval.addEventListener('wheel', e => { if (!e.ctrlKey && !e.metaKey) return; e.preventDefault(); ev?.yakin(Math.exp(e.deltaY * .006)); }, { passive: false });
  let gosterilen = null, sakla = 0;
  function ipucuKoy() { if (!gosterilen || !ev) return; const [x, y] = ev.konum(gosterilen), g = ipucu.offsetWidth / 2 + 8; ipucu.style.transform = `translate(${Math.min(tuval.clientWidth - g, Math.max(g, x))}px,${Math.max(52, y)}px) translate(-50%,-150%)`; }
  function goster(id) { gosterilen = id; clearTimeout(sakla); ipucu.hidden = !id; if (id) { ipucu.textContent = `${AD[id]}: ${soz(id)}`; ipucuKoy(); sakla = setTimeout(() => { ipucu.hidden = true; gosterilen = null; }, 2600); } }
  let sonUzer = 0;
  function uzerinde([x, y]) { const t = performance.now(); if (t - sonUzer < 40) return; sonUzer = t; const id = ev.bul(x, y, 22); tuval.classList.toggle('elde', !!id || !!ev.odaBul(x, y)); if (id !== gosterilen) goster(id); }
  const GOR = { sola: () => ev.dondur(-.5, 0), saga: () => ev.dondur(.5, 0), yakin: () => ev.yakin(.8), uzak: () => ev.yakin(1.25), tum: () => odaSec('genel') };
  bolum.querySelectorAll('[data-gorunum]').forEach(b => b.addEventListener('click', () => ev && GOR[b.dataset.gorunum]()));

  function yerlestir() { for (const id in isaretler) { const [x, y] = ev.konum(id); isaretler[id].style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; } ipucuKoy(); }
  const hata = () => { ev = null; bolum.classList.remove('canli'); bolum.classList.add('hatali'); const [a, b] = bolum.querySelectorAll('.ev-durum span'); a.hidden = true; b.hidden = false; };
  sahneKur('aksam'); yaz();
  const yukle = async () => {
    try {
      const { kur } = await import(bolum.dataset.model);
      await document.fonts?.ready;
      ev = kur(tuval, { azHareket, degisti: g => { bolum.style.setProperty('--gok-ust', g.ust); bolum.style.setProperty('--gok-alt', g.alt); } });
      let ilk = true; ev.cizince(() => { yerlestir(); if (ilk) { ilk = false; bolum.classList.add('canli'); } });
      tuval.addEventListener('ev-kapandi', hata);
      odaSec(oda, oda !== 'genel'); yaz(true);
      new IntersectionObserver(([g]) => ev?.gorunurluk(g.isIntersecting)).observe(tuval);
    } catch (e) { console.error(e); hata(); }
  };
  if (document.readyState === 'complete') yukle(); else addEventListener('load', () => (window.requestIdleCallback ?? setTimeout)(yukle));
}
