'use strict';
/* İki lambalı ışık simülasyonu. Odanın üç karesi var: ışıksız, yalnız sol lamba, yalnız sağ lamba (beyaz).
   Işık toplanır: ortam + sol x rengi + sağ x rengi. Hesap ışık uzayında yapılır, bu yüzden renkler
   duvarda, kanepede ve kedide gerçekteki gibi karışır. */
{
  const bolum = document.querySelector('#isik');
  const tuval = bolum.querySelector('canvas');
  const cember = bolum.querySelector('.cember');
  const birlikte = bolum.querySelector('.birlikte');
  const { renk: RENK, beyaz: BEYAZ, sicak: SICAK, kapali: KAPALI } = JSON.parse(bolum.dataset.metin);
  const azHareket = matchMedia('(prefers-reduced-motion: reduce)');
  const en = document.documentElement.lang === 'en';
  const YER = 'obilevar-isiklar', YON = ['sol', 'sag'];
  const SAHNE = {
    ates: [[212, 92, 100], [26, 94, 100]],
    gunbatimi: [[20, 88, 100], [322, 70, 85]],
    kutup: [[158, 88, 95], [268, 78, 90]],
    film: [[232, 84, 42], [286, 80, 34]],
    okuma: [[33, 42, 100], [33, 42, 100]],
  };

  /* r: renk açısı 0-359, d: canlılık 0-100, p: parlaklık 1-100 */
  const lamba = {}, oge = {};
  for (const y of YON) {
    const k = bolum.querySelector(`[data-lamba="${y}"]`);
    oge[y] = { kart: k, salter: k.querySelector('.salter'), ad: k.querySelector('.renk-adi span'), cubuk: k.querySelector('input'), yuzde: k.querySelector('output'), topuz: bolum.querySelector(`[data-topuz="${y}"]`) };
  }
  const sinir = (v, a, b) => Math.min(b, Math.max(a, v));
  const rgb = (r, d) => [5, 3, 1].map(n => { const k = (n + r / 60) % 6; return 1 - d / 100 * Math.max(0, Math.min(k, 4 - k, 1)); });
  const css = (r, d) => `rgb(${rgb(r, d).map(v => Math.round(v * 255))})`;
  const yuzde = v => en ? `${v}%` : `%${v}`;
  const adi = ({ r, d }) => d < 14 ? BEYAZ : d < 58 && r > 12 && r < 58 ? SICAK : RENK[Math.round(r / 30) % 12];

  /* --- Çizim --- */
  const gl = tuval.getContext('webgl', { alpha: false, antialias: false, preserveDrawingBuffer: false });
  const simdi = { sol: [0, 0, 0], sag: [0, 0, 0] };
  let hazir = false, istek = 0, onceki = 0, yerler;

  /* Lambanın ışığı: seçilen renk ışık uzayına çevrilir. Göz maviyi sönük gördüğü için koyu renkler biraz güçlendirilir. */
  function hedef(y) {
    const l = lamba[y];
    if (!l.acik) return [0, 0, 0];
    const c = rgb(l.r, l.d).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4);
    const parlak = .2126 * c[0] + .7152 * c[1] + .0722 * c[2];
    const guc = (l.p / 100) ** 1.8 * 1.5 * Math.max(parlak, .06) ** -.42;
    return c.map(v => v * guc);
  }
  function ciz(t) {
    istek = 0;
    const adim = azHareket.matches || !onceki ? 1 : 1 - Math.exp(-(t - onceki) / 110);
    let fark = 0;
    for (const y of YON) hedef(y).forEach((h, i) => { simdi[y][i] += (h - simdi[y][i]) * adim; fark = Math.max(fark, Math.abs(h - simdi[y][i])); });
    const o = Math.min(devicePixelRatio || 1, 2), g = Math.min(1920, Math.round(tuval.clientWidth * o)), b = Math.round(g * tuval.clientHeight / tuval.clientWidth);
    if (tuval.width !== g || tuval.height !== b) { tuval.width = g; tuval.height = b; }
    gl.viewport(0, 0, g, b);
    gl.uniform3fv(yerler.sol, simdi.sol); gl.uniform3fv(yerler.sag, simdi.sag);
    gl.uniform1f(yerler.pay, Math.min(1, 16 / 9 / (g / b)));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    onceki = t;
    if (fark > .0015) istek = requestAnimationFrame(ciz); else onceki = 0;
  }
  const yenile = () => { if (hazir && !istek) { if (!azHareket.matches) onceki = performance.now(); istek = requestAnimationFrame(ciz); } };

  const resim = yol => new Promise((tamam, hata) => { const r = new Image(); r.onload = () => tamam(r); r.onerror = hata; r.src = yol; });
  async function baslat() {
    const golge = (tur, kod) => { const s = gl.createShader(tur); gl.shaderSource(s, kod); gl.compileShader(s); return s; };
    const p = gl.createProgram();
    gl.attachShader(p, golge(gl.VERTEX_SHADER, 'attribute vec2 n;uniform float pay;varying vec2 k;void main(){k=vec2(n.x*.5+.5,1.-(n.y*.5+.5)*pay);gl_Position=vec4(n,0,1);}'));
    gl.attachShader(p, golge(gl.FRAGMENT_SHADER, `precision highp float;
      varying vec2 k; uniform sampler2D ortam,solK,sagK; uniform vec3 sol,sag;
      vec3 ac(vec3 v){ v=mix(v/12.92,pow((v+.055)/1.055,vec3(2.4)),step(.04045,v)); return v/(1.08-v); }
      vec3 kapat(vec3 c){ float m=max(max(c.r,c.g),max(c.b,1e-4)); c=mix(c/(1.+c),c/(1.+m),.6)*1.08; return mix(c*12.92,1.055*pow(max(c,1e-5),vec3(1./2.4))-.055,step(.0031308,c)); }
      float kum(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
      void main(){
        vec3 c=ac(texture2D(ortam,k).rgb)*vec3(.34,.37,.44)+ac(texture2D(solK,k).rgb)*sol+ac(texture2D(sagK,k).rgb)*sag;
        gl_FragColor=vec4(kapat(c)+(kum(gl_FragCoord.xy)-.5)/170.,1.);
      }`));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('isik');
    gl.useProgram(p);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const n = gl.getAttribLocation(p, 'n');
    gl.enableVertexAttribArray(n); gl.vertexAttribPointer(n, 2, gl.FLOAT, false, 0, 0);
    yerler = Object.fromEntries(['sol', 'sag', 'pay'].map(a => [a, gl.getUniformLocation(p, a)]));
    const kareler = await Promise.all(['ortam', 'sol', 'sag'].map(a => resim(tuval.dataset[a])));
    kareler.forEach((r, i) => {
      gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, r);
      for (const [a, d] of [['WRAP_S', 'CLAMP_TO_EDGE'], ['WRAP_T', 'CLAMP_TO_EDGE'], ['MIN_FILTER', 'LINEAR'], ['MAG_FILTER', 'LINEAR']]) gl.texParameteri(gl.TEXTURE_2D, gl[`TEXTURE_${a}`], gl[d]);
      gl.uniform1i(gl.getUniformLocation(p, ['ortam', 'solK', 'sagK'][i]), i);
    });
    hazir = true; onceki = 0;
    ciz(performance.now());
  }

  /* --- Panel --- */
  function yaz(kaydet = true) {
    for (const y of YON) {
      const l = lamba[y], o = oge[y], c = css(l.r, l.d), a = l.r * Math.PI / 180, uz = l.d / 100 * 39;
      o.kart.style.setProperty('--renk', c); o.topuz.style.setProperty('--renk', c);
      o.kart.style.setProperty('--dolu', `${l.p}%`);
      o.kart.classList.toggle('kapali', !l.acik); o.topuz.classList.toggle('sonuk', !l.acik);
      o.salter.setAttribute('aria-checked', l.acik);
      o.ad.textContent = l.acik ? adi(l) : KAPALI;
      o.cubuk.value = l.p; o.yuzde.value = yuzde(l.p); o.cubuk.setAttribute('aria-valuetext', yuzde(l.p));
      o.topuz.style.left = `${50 + Math.sin(a) * uz}%`; o.topuz.style.top = `${50 - Math.cos(a) * uz}%`;
      const [k, ye, m] = rgb(l.r, l.d);
      o.topuz.classList.toggle('koyu-renk', .3 * k + .59 * ye + .11 * m < .5);
      o.topuz.setAttribute('aria-valuenow', Math.round(l.r)); o.topuz.setAttribute('aria-valuetext', `${adi(l)}, ${yuzde(Math.round(l.d))}`);
    }
    for (const b of bolum.querySelectorAll('[data-isik-sahne]')) {
      b.setAttribute('aria-pressed', SAHNE[b.dataset.isikSahne].every(([r, d, p], i) => { const l = lamba[YON[i]]; return l.acik && l.r === r && l.d === d && l.p === p; }));
    }
    if (kaydet) try { localStorage.setItem(YER, JSON.stringify(lamba)); } catch { /* depolama kapalı */ }
    yenile();
  }
  const es = () => birlikte.getAttribute('aria-pressed') === 'true';
  function ayarla(y, yeni) {
    Object.assign(lamba[y], yeni);
    if (es()) lamba[YON.find(d => d !== y)] = { ...lamba[y] };
    yaz();
  }
  const birak = () => birlikte.setAttribute('aria-pressed', false);
  function sahneSec(ad) {
    const [a, b] = SAHNE[ad];
    if (String(a) !== String(b)) birak();
    SAHNE[ad].forEach(([r, d, p], i) => { lamba[YON[i]] = { acik: true, r, d, p }; });
  }

  for (const y of YON) {
    const o = oge[y];
    o.salter.addEventListener('click', () => ayarla(y, { acik: !lamba[y].acik }));
    o.cubuk.addEventListener('input', () => ayarla(y, { p: +o.cubuk.value, acik: true }));
    o.topuz.addEventListener('keydown', e => {
      const b = e.shiftKey ? 15 : 5, l = lamba[y];
      const yeni = { ArrowRight: { r: (l.r + b) % 360 }, ArrowLeft: { r: (l.r + 360 - b) % 360 }, ArrowUp: { d: sinir(l.d + b, 0, 100) }, ArrowDown: { d: sinir(l.d - b, 0, 100) } }[e.key];
      if (yeni) { e.preventDefault(); ayarla(y, { ...yeni, acik: true }); }
    });
  }

  let tutulan = null;
  const cemberden = e => {
    const k = cember.getBoundingClientRect(), x = (e.clientX - k.left) / k.width - .5, z = (e.clientY - k.top) / k.height - .5;
    return { r: Math.round((Math.atan2(x, -z) * 180 / Math.PI + 360) % 360) % 360, d: Math.round(sinir(Math.hypot(x, z) / .39 * 100, 0, 100)), acik: true };
  };
  cember.addEventListener('pointerdown', e => {
    if (e.button) return;
    e.preventDefault();
    const uzak = y => { const k = oge[y].topuz.getBoundingClientRect(); return Math.hypot(e.clientX - k.left - k.width / 2, e.clientY - k.top - k.height / 2); };
    tutulan = e.target.closest('.topuz')?.dataset.topuz ?? (uzak('sol') <= uzak('sag') ? 'sol' : 'sag');
    for (const y of YON) oge[y].topuz.classList.toggle('tutulan', y === tutulan);
    oge[tutulan].topuz.focus({ preventScroll: true, focusVisible: false });
    cember.setPointerCapture(e.pointerId);
    if (!e.target.closest('.topuz')) ayarla(tutulan, cemberden(e));
  });
  cember.addEventListener('pointermove', e => { if (tutulan && cember.hasPointerCapture(e.pointerId)) ayarla(tutulan, cemberden(e)); });
  for (const b of ['pointerup', 'pointercancel']) cember.addEventListener(b, () => { tutulan = null; });

  bolum.querySelectorAll('[data-isik-sahne]').forEach(b => {
    const [x, z] = SAHNE[b.dataset.isikSahne];
    b.style.setProperty('--a', css(x[0], x[1])); b.style.setProperty('--b', css(z[0], z[1]));
    b.addEventListener('click', () => { sahneSec(b.dataset.isikSahne); yaz(); });
  });
  birlikte.addEventListener('click', () => {
    const ac = !es();
    birlikte.setAttribute('aria-pressed', ac);
    if (ac) { lamba.sag = { ...lamba.sol }; yaz(); }
  });

  /* Odadaki lambanın kendisine basmak da şalterdir (klavye karşılığı paneldeki şalter). */
  const lambaBul = e => { const k = tuval.getBoundingClientRect(), x = (e.clientX - k.left) / k.width; return x < .16 ? 'sol' : x > .84 ? 'sag' : null; };
  tuval.addEventListener('pointermove', e => tuval.classList.toggle('elde', !!lambaBul(e)));
  tuval.addEventListener('click', e => { const y = lambaBul(e); if (y) ayarla(y, { acik: !lamba[y].acik }); });

  sahneSec('ates');
  try {
    const k = JSON.parse(localStorage.getItem(YER));
    const gecerli = l => l && typeof l.acik === 'boolean' && [[l.r, 0, 359], [l.d, 0, 100], [l.p, 1, 100]].every(([v, a, b]) => Number.isInteger(v) && v >= a && v <= b);
    if (k && YON.every(y => gecerli(k[y]))) for (const y of YON) lamba[y] = k[y];
  } catch { /* kayıt yok ya da bozuk */ }

  if (gl) {
    yaz(false);
    const goz = new IntersectionObserver(([g]) => {
      if (!g.isIntersecting) return;
      goz.disconnect();
      baslat().then(() => bolum.classList.add('canli')).catch(() => { /* görsel yerinde kalır */ });
    }, { rootMargin: '700px' });
    goz.observe(bolum);
    new ResizeObserver(yenile).observe(tuval);
    tuval.addEventListener('webglcontextlost', () => { hazir = false; bolum.classList.remove('canli'); });
  }
}
