/* Simülasyon sayfasındaki 3 boyutlu ev.
   Ölçüler kat planının görselinden gelir: X() ve Z() plandaki pikseli metreye çevirir (1 piksel = 1,203 cm).
   Lambalar için ayrı gölge haritası yoktur. Ev bir kez tepeden "yükseklik haritası" olarak çizilir; her piksel
   lambaya doğru bu haritada yürür. Böylece ışık duvardan geçmez, açık kapıdan ve pencereden dışarı taşar. */
import * as T from './three-188.min.js';

const S = .01203, H = 1.5, TAVAN = 2.55, LAMBA = 12;
const X = p => (p - 597) * S, Z = p => (p - 480) * S;
const karis = (a, b, t) => a + (b - a) * t;
const yumusak = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };

/* Oda sınırları (plan pikseli): sol, üst, sağ, alt */
const ODA = {
  salon: [184, 130, 542, 438], mutfak: [341, 446, 593, 757], banyo: [550, 130, 698, 334], yatak1: [706, 446, 1011, 757],
  yatak2: [706, 130, 959, 438], hol: [601, 342, 698, 701], dis: [545, 765, 757, 869],
};
/* Oda seçilince bakılan yer: x, y (plan), uzaklık, dönüş, yükseklik açısı */
const BAKIS = {
  genel: [592, 503, 19.6, -.42, .92], salon: [365, 285, 8, -.5, .92], mutfak: [470, 600, 7.6, -.5, .95], banyo: [624, 240, 5.8, -.3, 1],
  yatak1: [860, 605, 7.8, -.5, .92], yatak2: [832, 285, 7.4, -.45, .95], hol: [645, 520, 8, -.12, 1.02], dis: [600, 810, 8.4, -.45, .62],
};
/* Cihaz işaretlerinin yeri: x, yükseklik, y (plan) */
const YER = {
  salonIsik: [215, 1.72, 400], led: [530, .98, 238], tv: [522, .72, 277], klima: [390, 1.36, 136], salonPerde: [186, 1.42, 284], hoparlor: [527, .62, 318],
  mutfakIsik: [429, 1.62, 497], mutfakPerde: [440, 1.42, 752], suSensor: [560, .12, 690], banyoIsik: [556, 1.42, 250], banyoIsi: [640, .06, 300],
  yatak1Isik: [728, .86, 566], yatak1Perde: [859, 1.42, 752], yatak2Isik: [905, 1.02, 396], yatak2Perde: [958, 1.42, 287], priz: [846, .98, 410],
  holIsik: [691, 1.36, 600], hareket: [606, 1.42, 352], robot: [616, .16, 580], kilit: [622, .95, 712], disIsik: [708, 1.36, 768], kamera: [596, 1.24, 772],
};

/* --- Dokular: hepsi kodla çizilir, dosya indirilmez --- */
function doku(en, boy, ciz, tekrar) {
  const t = document.createElement('canvas'); t.width = en; t.height = boy;
  let tohum = 7;
  ciz(t.getContext('2d'), en, boy, () => (tohum = (tohum * 16807) % 2147483647) / 2147483647);
  const d = new T.CanvasTexture(t);
  d.colorSpace = T.SRGBColorSpace; d.anisotropy = 8;
  if (tekrar) { d.wrapS = d.wrapT = T.RepeatWrapping; d.repeat.set(...tekrar); }
  return d;
}
const parke = () => doku(1024, 1024, (c, w, h, r) => {
  const sira = 12, k = h / sira;
  for (let i = 0; i < sira; i++) {
    let x = -r() * 400;
    while (x < w) {
      const u = 300 + r() * 260, a = 54 + r() * 9;
      c.fillStyle = `hsl(${30 + r() * 4} ${40 + r() * 8}% ${a}%)`; c.fillRect(x, i * k, u, k);
      for (let n = 0; n < 16; n++) { c.strokeStyle = `rgb(105 62 25 / ${.03 + r() * .09})`; c.lineWidth = .6 + r() * 1.6; const y = i * k + r() * k; c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x + u * .3, y + r() * 9 - 4, x + u * .7, y + r() * 9 - 4, x + u, y); c.save(); c.clip(new Path2D(`M${x} ${i * k}h${u}v${k}h${-u}z`)); c.stroke(); c.restore(); }
      c.fillStyle = 'rgb(70 38 14 / .5)'; c.fillRect(x, i * k, 2, k); x += u;
    }
    c.fillStyle = 'rgb(70 38 14 / .5)'; c.fillRect(0, i * k, w, 2);
  }
}, [1 / 2.2, 1 / 2.2]);
const karo = () => doku(512, 512, (c, w, h, r) => {
  c.fillStyle = '#C9BDAC'; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
    c.fillStyle = `hsl(${26 + r() * 8} ${20 + r() * 8}% ${46 + r() * 8}%)`; c.fillRect(i * 128 + 2, j * 128 + 2, 124, 124);
    for (let n = 0; n < 40; n++) { c.fillStyle = `rgb(${r() > .5 ? '255 240 220' : '60 40 25'} / ${r() * .07})`; c.beginPath(); c.ellipse(i * 128 + r() * 128, j * 128 + r() * 128, 6 + r() * 26, 4 + r() * 12, r() * 3, 0, 7); c.fill(); }
  }
}, [1 / 1.3, 1 / 1.3]);
const tas = () => doku(768, 768, (c, w, h, r) => {
  c.fillStyle = '#8E8574'; c.fillRect(0, 0, w, h);
  const b = 96, dolu = new Set();
  for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) {
    if (dolu.has(i + j * 8)) continue;
    let g = 1, y = 1;
    if (r() > .5 && i < 7 && !dolu.has(i + 1 + j * 8)) g = 2; else if (r() > .4 && j < 7) y = 2;
    for (let a = 0; a < g; a++) for (let z = 0; z < y; z++) dolu.add(i + a + (j + z) * 8);
    c.fillStyle = `hsl(${36 + r() * 8} ${14 + r() * 12}% ${66 + r() * 13}%)`; c.beginPath(); c.roundRect(i * b + 3, j * b + 3, g * b - 6, y * b - 6, 9); c.fill();
    for (let n = 0; n < 26; n++) { c.fillStyle = `rgb(80 66 44 / ${r() * .09})`; c.fillRect(i * b + 6 + r() * (g * b - 26), j * b + 6 + r() * (y * b - 20), 4 + r() * 16, 2 + r() * 8); }
  }
}, [1 / 1.7, 1 / 1.7]);
const cim = () => doku(512, 512, (c, w, h, r) => {
  c.fillStyle = '#6F8F52'; c.fillRect(0, 0, w, h);
  for (let n = 0; n < 9000; n++) { c.strokeStyle = `hsl(${82 + r() * 26} ${26 + r() * 20}% ${30 + r() * 24}% / .55)`; const x = r() * w, y = r() * h; c.beginPath(); c.moveTo(x, y); c.lineTo(x + r() * 6 - 3, y - 4 - r() * 7); c.stroke(); }
}, [.5, .5]);
const granit = () => doku(256, 256, (c, w, h, r) => { c.fillStyle = '#8D8F90'; c.fillRect(0, 0, w, h); for (let n = 0; n < 5000; n++) { c.fillStyle = `hsl(210 4% ${18 + r() * 70}% / .6)`; c.fillRect(r() * w, r() * h, 1 + r() * 3, 1 + r() * 3); } });
const kareHali = () => doku(512, 340, (c, w, h, r) => { const ton = ['#EFE6D3', '#D9C6A4', '#CDB58D', '#E6D9BF']; for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) { c.fillStyle = ton[Math.floor(r() * 4)]; c.fillRect(i * 85.4, j * 85, 86, 86); } iplik(c, w, h, r); });
const yaprakHali = (zemin, renk) => () => doku(400, 560, (c, w, h, r) => {
  c.fillStyle = zemin; c.fillRect(0, 0, w, h); c.strokeStyle = c.fillStyle = renk; c.lineWidth = 4;
  for (const [x, y, a] of [[110, 110, .5], [290, 90, -.5], [90, 290, -.4], [270, 280, .6], [120, 460, .4], [300, 450, -.5]]) {
    c.save(); c.translate(x, y); c.rotate(a); c.beginPath(); c.moveTo(0, 62); c.lineTo(0, -62); c.stroke();
    for (let i = -4; i < 5; i++) for (const s of [-1, 1]) { c.beginPath(); c.ellipse(s * 19, i * 13, 21 - Math.abs(i) * 2, 5, s * -.55, 0, 7); c.fill(); }
    c.restore();
  }
  iplik(c, w, h, r);
});
const cicekHali = (zemin, kenar) => () => doku(400, 600, (c, w, h, r) => {
  c.fillStyle = zemin; c.fillRect(0, 0, w, h); c.strokeStyle = kenar; c.lineWidth = 12; c.strokeRect(16, 16, w - 32, h - 32);
  for (let n = 0; n < 60; n++) { const x = 44 + r() * (w - 88), y = 44 + r() * (h - 88); c.fillStyle = ['#A8443A', '#C98A5E', '#7C8B5B'][n % 3]; for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(x + Math.cos(i * 1.257) * 6, y + Math.sin(i * 1.257) * 6, 4.5, 0, 7); c.fill(); } }
  iplik(c, w, h, r);
});
function iplik(c, w, h, r) { for (let n = 0; n < w * h / 45; n++) { c.fillStyle = `rgb(${r() > .5 ? '255 255 255' : '50 30 15'} / .07)`; c.fillRect(r() * w, r() * h, 3, 1); } }
const ortu = renk => doku(256, 256, (c, w, h) => {
  c.fillStyle = '#F4EFE6'; c.fillRect(0, 0, w, h); c.strokeStyle = c.fillStyle = renk;
  for (const [x, y] of [[64, 64], [192, 192]]) { c.lineWidth = 6; c.beginPath(); c.arc(x, y, 34, 0, 7); c.stroke(); for (let i = 0; i < 8; i++) { c.beginPath(); c.arc(x + Math.cos(i * .785) * 19, y + Math.sin(i * .785) * 19, 6, 0, 7); c.fill(); } }
}, [2.4, 2.4]);
const hale = () => doku(128, 128, c => { const g = c.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgb(255 255 255 / .9)'); g.addColorStop(.25, 'rgb(255 255 255 / .32)'); g.addColorStop(1, 'rgb(255 255 255 / 0)'); c.fillStyle = g; c.fillRect(0, 0, 128, 128); });

/* --- Malzeme: standart malzemeye lambalar ve köşe gölgesi eklenir --- */
const ortak = {
  uYuk: { value: null }, uAlan: { value: new T.Vector4() },
  uYer: { value: Array.from({ length: LAMBA }, () => new T.Vector3()) }, uRenk: { value: Array.from({ length: LAMBA }, () => new T.Vector3()) }, uKutu: { value: Array.from({ length: LAMBA }, () => new T.Vector4()) },
};
const EK = `
uniform sampler2D uYuk; uniform vec4 uAlan; uniform vec3 uYer[${LAMBA}]; uniform vec3 uRenk[${LAMBA}]; uniform vec4 uKutu[${LAMBA}];
varying vec3 vDunya; varying vec3 vDik;
vec2 yuk(vec2 p){ vec2 k=(p-uAlan.xy)*uAlan.zw; if(k.x<0.||k.y<0.||k.x>1.||k.y>1.) return vec2(0.); return textureLod(uYuk,vec2(k.x,1.-k.y),0.).rg*${TAVAN}; }
float kum(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
float perde(vec3 p, vec3 l, int adim, float j){
  float acik=1.; vec3 d=l-p;
  for(int i=0;i<adim;i++){ float t=(float(i)+j)/float(adim); vec3 q=p+d*t; float h=yuk(q.xz).g, g=.02+.16*t; acik=min(acik,smoothstep(-g,g,q.y-h+.02)); if(acik<.01) return 0.; }
  return acik;
}
float kose(vec3 p){
  float k=0.;
  for(int i=0;i<8;i++){ float a=float(i)*.7854+.3; vec2 y=vec2(cos(a),sin(a)); k+=clamp((yuk(p.xz+y*.09).r-p.y)*4.,0.,1.)*.5+clamp((yuk(p.xz+y*.3).r-p.y)*1.4,0.,1.)*.5; }
  return 1.-k/8.*.72;
}`;
const ISIK = `
{
  vec3 dn=normalize(vDik)*(gl_FrontFacing?1.:-1.); vec3 p=vDunya+dn*.05; float j=kum(gl_FragCoord.xy);
  for(int i=0;i<${LAMBA};i++){
    vec3 r=uRenk[i]; if(r.r+r.g+r.b<.002) continue;
    vec3 d=uYer[i]-p; float u=length(d); if(u>6.5) continue;
    vec4 o=uKutu[i]; vec3 b=vDunya+dn*.12;
    bool ic=b.x>o.x&&b.z>o.y&&b.x<o.z&&b.z<o.w&&b.y<2.;
    float son=smoothstep(6.5,3.,u);
    float n=dot(dn,d/u);
    if(ic) reflectedLight.indirectDiffuse+=r*material.diffuseColor*(.075+.05*dn.y)*son;
    if(n<=0.) continue;
    float s=perde(p,uYer[i],ic?18:42,j); if(s<=0.) continue;
    directLight.direction=normalize((viewMatrix*vec4(d,0.)).xyz); directLight.color=r*s*son/(.35+u*u); directLight.visible=true;
    RE_Direct(directLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
  }
}`;
function malzeme(ozellik) {
  const m = new T.MeshStandardMaterial({ roughness: .8, ...ozellik });
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, ortak);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vDunya; varying vec3 vDik;')
      .replace('#include <project_vertex>', '#include <project_vertex>\nvDunya=(modelMatrix*vec4(transformed,1.)).xyz; vDik=mat3(modelMatrix)*objectNormal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>${EK}`)
      .replace('#include <lights_fragment_begin>', `#include <lights_fragment_begin>\n#if NUM_DIR_LIGHTS == 0\nIncidentLight directLight;\n#endif${ISIK}`)
      .replace('#include <aomap_fragment>', '#include <aomap_fragment>\nfloat kg=kose(vDunya+normalize(vDik)*.03); reflectedLight.indirectDiffuse*=kg; reflectedLight.indirectSpecular*=kg;');
  };
  m.customProgramCacheKey = () => 'ev';
  return m;
}

export function kur(tuval, { azHareket, degisti }) {
  const cizici = new T.WebGLRenderer({ canvas: tuval, antialias: true, alpha: true, powerPreference: 'high-performance' });
  cizici.setClearColor(0, 0);
  cizici.toneMapping = T.ACESFilmicToneMapping;
  cizici.shadowMap.enabled = true; cizici.shadowMap.type = T.PCFShadowMap; cizici.shadowMap.autoUpdate = false;
  const sahne = new T.Scene(), kamera = new T.PerspectiveCamera(30, 1, 1, 60);
  const pm = new T.PMREMGenerator(cizici);
  sahne.environment = pm.fromScene(new T.RoomEnvironment(), .04).texture; pm.dispose();
  const gunes = new T.DirectionalLight(0xffffff, 3), gokIsik = new T.HemisphereLight(0xdfe9f5, 0x8a7a62, 1);
  gunes.castShadow = true; gunes.shadow.mapSize.set(2048, 2048); gunes.shadow.radius = 2.5; gunes.shadow.bias = -.0004; gunes.shadow.normalBias = .025;
  Object.assign(gunes.shadow.camera, { left: -8.5, right: 8.5, top: 8.5, bottom: -8.5, near: 1, far: 40 });
  sahne.add(gunes, gunes.target, gokIsik);

  /* Kısa yollar */
  const R = {
    duvar: malzeme({ color: '#EFE8DA', roughness: .95 }), dis: malzeme({ color: '#E3D8C4', roughness: .95 }), kapak: malzeme({ color: '#24364F', roughness: .7 }),
    beyaz: malzeme({ color: '#F5F2EA', roughness: .55 }), koyu: malzeme({ color: '#1B2433', roughness: .45 }), siyah: malzeme({ color: '#0C0F15', roughness: .25 }),
    ceviz: malzeme({ color: '#6B4024', roughness: .55 }), mese: malzeme({ color: '#B07A45', roughness: .6 }), koyuAhsap: malzeme({ color: '#4A2A1B', roughness: .5 }),
    kumas: malzeme({ color: '#E9E4DA', roughness: 1 }), kumas2: malzeme({ color: '#D8D0C1', roughness: 1 }), hardal: malzeme({ color: '#E0A03A', roughness: 1 }), mavi: malzeme({ color: '#3E5C82', roughness: 1 }),
    celik: malzeme({ color: '#C4C9CD', roughness: .28, metalness: .85 }), porselen: malzeme({ color: '#FFFFFF', roughness: .16 }), kirmizi: malzeme({ color: '#9C2F2B', roughness: .7 }),
    pirinc: malzeme({ color: '#C79A4B', roughness: .32, metalness: .8 }), yaprak: malzeme({ color: '#5E8148', roughness: .95, flatShading: true }), yaprak2: malzeme({ color: '#7C9A55', roughness: .95, flatShading: true }), toprak: malzeme({ color: '#8A6A4C', roughness: 1 }),
    cam: malzeme({ color: '#BBD6E6', roughness: .08, transparent: true, opacity: .26, depthWrite: false }), perde: malzeme({ color: '#EFE3CB', roughness: 1, side: T.DoubleSide }),
    granit: malzeme({ map: granit(), roughness: .3 }), koli: malzeme({ color: '#C4935A', roughness: .95 }),
  };
  const isikli = renk => malzeme({ color: '#20242C', emissive: renk, emissiveIntensity: 0, roughness: .5 });
  function koy(ust, geo, mal, x, y, z, tur) {
    const m = new T.Mesh(geo, mal); m.position.set(x, y, z);
    if (tur) m.userData.tur = tur;
    m.castShadow = tur !== 'yok'; m.receiveShadow = true; ust.add(m); return m;
  }
  const kutuGeo = (g, y, d, r) => r ? new T.RoundedBoxGeometry(g, y, d, 3, Math.min(r, g / 2, y / 2, d / 2)) : new T.BoxGeometry(g, y, d);
  /* kutu: x ve z ortası, y tabanı */
  const kutu = (ust, mal, g, y, d, x, taban, z, r, tur) => koy(ust, kutuGeo(g, y, d, r), mal, x, taban + y / 2, z, tur);
  /* plan: dikdörtgeni plan pikseliyle ver */
  const plan = (mal, x1, y1, x2, y2, taban, y, r, tur, ust = ev) => kutu(ust, mal, (x2 - x1) * S, y, (y2 - y1) * S, X((x1 + x2) / 2), taban, Z((y1 + y2) / 2), r, tur);
  const silindir = (ust, mal, r1, r2, y, x, taban, z, tur, n = 28) => koy(ust, new T.CylinderGeometry(r1, r2, y, n), mal, x, taban + y / 2, z, tur);
  const grup = (px, py, don = 0, ust = ev) => { const g = new T.Group(); g.position.set(X(px), 0, Z(py)); g.rotation.y = don; ust.add(g); return g; };
  const ev = new T.Group(); sahne.add(ev);
  const cihaz = Object.fromEntries(Object.keys(YER).map(k => { const g = new T.Group(); g.userData.cihaz = k; ev.add(g); return [k, g]; }));
  /* Dünya ölçüsünde doku: her yüzey kendi metresine göre döşenir */
  const zemin = (mal, x1, y1, x2, y2, y) => {
    const g = new T.PlaneGeometry((x2 - x1) * S, (y2 - y1) * S); g.rotateX(-Math.PI / 2); g.translate(X((x1 + x2) / 2), y, Z((y1 + y2) / 2));
    const p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i), -p.getZ(i));
    const m = koy(ev, g, mal, 0, 0, 0); m.castShadow = false; return m;
  };

  /* --- Bahçe ve zemin --- */
  {
    const b = new T.Shape(), g = 8.3, d = 7.2, r = 1.6;
    b.moveTo(-g + r, -d); b.lineTo(g - r, -d); b.quadraticCurveTo(g, -d, g, -d + r); b.lineTo(g, d - r); b.quadraticCurveTo(g, d, g - r, d); b.lineTo(-g + r, d); b.quadraticCurveTo(-g, d, -g, d - r); b.lineTo(-g, -d + r); b.quadraticCurveTo(-g, -d, -g + r, -d);
    const taban = (kalin, mal, y) => { const e = new T.ExtrudeGeometry(b, { depth: kalin, bevelEnabled: true, bevelSize: .05, bevelThickness: .05, bevelSegments: 2, curveSegments: 10 }); e.rotateX(-Math.PI / 2); return koy(ev, e, mal, 0, y, .35); };
    taban(.14, malzeme({ map: cim(), roughness: 1 }), -.35); taban(.3, R.toprak, -.72);
    const t = malzeme({ map: tas(), roughness: .9 });
    zemin(t, 150, 446, 333, 765, .02); zemin(t, 545, 709, 757, 869, .05); zemin(t, 610, 869, 690, 1068, -.135);
    plan(R.dis, 148, 444, 333, 767, -.2, .21); plan(R.dis, 543, 765, 759, 871, -.2, .24); plan(R.dis, 601, 709, 698, 765, -.2, .24);
    plan(R.dis, 174, 120, 969, 446, -.2, .19); plan(R.dis, 331, 438, 1021, 767, -.2, .19);
    kutu(ev, R.dis, 1.2, .1, .34, X(650), -.2, Z(886), .02);
    const p = malzeme({ map: parke(), roughness: .42 });
    zemin(p, 180, 126, 546, 442, .01); zemin(p, 702, 126, 963, 442, .01); zemin(p, 546, 338, 702, 442, .01); zemin(p, 337, 442, 1015, 705, .01); zemin(p, 337, 705, 597, 761, .01); zemin(p, 702, 705, 1015, 761, .01);
    zemin(malzeme({ map: karo(), roughness: .3 }), 546, 126, 702, 338, .012);
    const agac = (px, py, o, m) => {
      const a = grup(px, py); a.position.y = -.16; a.scale.setScalar(o); silindir(a, R.ceviz, .05, .08, .9, 0, 0, 0, null, 8);
      for (const [x, y, z, r] of [[0, 1.25, 0, .52], [.3, 1, .12, .36], [-.28, 1.02, -.1, .38], [.05, 1.68, -.05, .34]]) koy(a, new T.IcosahedronGeometry(r, 1), m, x, y, z);
    };
    agac(1210, 200, 1.15, R.yaprak); agac(1180, 860, .9, R.yaprak2); agac(60, 180, 1, R.yaprak2); agac(20, 860, 1.1, R.yaprak); agac(1085, 60, .7, R.yaprak);
    for (const [px, py, r] of [[430, 800, .24], [470, 806, .3], [512, 800, .22], [800, 800, .28], [845, 806, .32], [895, 802, .26], [940, 806, .3], [1050, 700, .26], [1054, 480, .3], [1000, 400, .24], [1000, 300, .28], [135, 250, .28], [138, 200, .22], [135, 330, .24]]) { const c = koy(ev, new T.IcosahedronGeometry(r, 1), px % 2 ? R.yaprak2 : R.yaprak, X(px), r * .55 - .16, Z(py)); c.scale.y = .85; c.rotation.y = px; }
  }

  /* --- Duvarlar: [yön, sabit, baş, son, [açıklıklar]] açıklık: [baş, son, tür] --- */
  const K = 9;
  function duvarParca(yon, sabit, a, b, y0, y1, tur, mal = R.duvar) {
    if (b - a < .5) return;
    const g = (b - a) * S, m = yon === 'y' ? kutu(ev, mal, g, y1 - y0, K * S, X((a + b) / 2), y0, Z(sabit), 0, tur) : kutu(ev, mal, K * S, y1 - y0, g, X(sabit), y0, Z((a + b) / 2), 0, tur);
    return m;
  }
  function duvar(yon, sabit, a, b, acik = []) {
    let i = a - K / 2;
    for (const [p, q, tur] of [...acik, [b + K / 2, 0, 'son']]) {
      duvarParca(yon, sabit, i, p, 0, H, 'duvar'); duvarParca(yon, sabit, i - .3, p + .3, H, H + .035, 'duvar', R.kapak);
      if (tur === 'pencere' || tur === 'dar') {
        const alt = tur === 'dar' ? .95 : .5, ust = 1.34;
        duvarParca(yon, sabit, p, q, 0, alt, ''); duvarParca(yon, sabit, p, q, ust, H, 'yok'); duvarParca(yon, sabit, p - .3, q + .3, H, H + .035, 'yok', R.kapak);
        const cam = duvarParca(yon, sabit, p, q, alt, ust, 'yok', R.cam); cam.scale[yon === 'y' ? 'z' : 'x'] = .2; cam.castShadow = false;
        const cer = (x1, x2, y0, y1) => { const m = duvarParca(yon, sabit, x1, x2, y0, y1, 'yok', R.beyaz); m.scale[yon === 'y' ? 'z' : 'x'] = 1.25; };
        cer(p, q, alt - .02, alt + .045); cer(p, q, ust - .045, ust + .01); cer(p, p + 4, alt, ust); cer(q - 4, q, alt, ust); if (tur === 'pencere') cer((p + q) / 2 - 2, (p + q) / 2 + 2, alt, ust);
      }
      i = q;
    }
  }
  duvar('y', 126, 180, 963, [[624, 675, 'dar']]); duvar('d', 180, 126, 442, [[218, 350, 'pencere']]); duvar('d', 963, 126, 442, [[234, 340, 'pencere']]);
  duvar('y', 442, 180, 597, [[248, 318, 'kapi']]); duvar('y', 442, 702, 1015); duvar('d', 546, 126, 442, [[353, 425, 'kapi']]); duvar('d', 702, 126, 442, [[353, 425, 'kapi']]);
  duvar('y', 338, 546, 702, [[613, 685, 'kapi']]); duvar('d', 337, 442, 761, [[547, 650, 'pencere']]); duvar('d', 1015, 442, 761, [[547, 650, 'pencere']]);
  duvar('d', 597, 442, 761, [[460, 533, 'kapi']]); duvar('d', 702, 442, 761, [[460, 533, 'kapi']]);
  duvar('y', 761, 337, 597, [[388, 492, 'pencere']]); duvar('y', 761, 702, 1015, [[807, 911, 'pencere']]); duvar('y', 705, 597, 702, [[613, 685, 'kapi']]);

  /* Kapılar: menteşe yeri ve kanadın baktığı yön (radyan, 0 = sağ) */
  function kapi(px, py, aci, mal, ust = ev) {
    const g = grup(px, py, aci, ust), u = 70 * S;
    kutu(g, mal, u, H - .04, .045, u / 2, .015, 0, .012); kutu(g, R.pirinc, .1, .025, .12, u - .1, .78, 0, .01, 'yok'); return g;
  }
  kapi(546, 422, Math.PI - .12, R.beyaz); kapi(702, 422, .12, R.beyaz); kapi(683, 338, Math.PI / 2 - .12, R.beyaz); kapi(597, 462, Math.PI + .12, R.beyaz); kapi(702, 462, -.12, R.beyaz);
  { const g = grup(316, 442, Math.PI, ev), u = 68 * S; kutu(g, R.cam, u, H - .1, .03, u / 2, .05, 0, 0, 'yok'); for (const [x, y, a, b] of [[.03, .015, .06, H - .03], [u - .03, .015, .06, H - .03], [u / 2, .015, u, .1], [u / 2, H - .08, u, .06]]) kutu(g, R.koyu, a, b, .05, x, y, 0, 0, 'yok'); }

  /* --- Akıllı kapı kilidi, zil kamerası --- */
  const onKapi = kapi(684, 705, Math.PI, R.ceviz, cihaz.kilit);
  const kilitIsik = isikli('#FFB938');
  kutu(onKapi, R.siyah, .075, .24, .1, 70 * S - .1, .84, 0, .02, 'yok'); for (const z of [-.052, .052]) { const h = koy(onKapi, new T.TorusGeometry(.02, .006, 8, 20), kilitIsik, 70 * S - .1, 1.03, z, 'yok'); h.castShadow = false; }
  const kameraIsik = isikli('#5EC8FF');
  kutu(cihaz.kamera, R.siyah, .08, .2, .04, X(597), 1.04, Z(769), .015, 'yok'); koy(cihaz.kamera, new T.SphereGeometry(.024, 16, 12), kameraIsik, X(597), 1.18, Z(771), 'yok');
  { const k = new T.Group(); k.position.set(X(720), .05, Z(835)); k.rotation.y = .35; ev.add(k); kutu(k, R.koli, .42, .28, .32, 0, 0, 0, .008); kutu(k, R.hardal, .425, .012, .06, 0, .272, 0, 0, 'yok'); }

  /* --- Mobilyalar --- */
  function koltuk(px1, py1, px2, py2, sirt, minder) {
    const e = (px2 - px1) * S, b = (py2 - py1) * S, yatay = sirt === 'ust' || sirt === 'alt', u = yatay ? e : b, d = yatay ? b : e;
    const g = grup((px1 + px2) / 2, (py1 + py2) / 2, { ust: 0, sol: Math.PI / 2, alt: Math.PI, sag: -Math.PI / 2 }[sirt]);
    kutu(g, R.koyuAhsap, u - .1, .1, d - .1, 0, .03, 0, .01); kutu(g, R.kumas, u, .22, d - .04, 0, .11, 0, .05); kutu(g, R.kumas, u - .06, .5, .2, 0, .24, -d / 2 + .12, .08);
    for (const s of [-1, 1]) kutu(g, R.kumas, .18, .36, d - .06, s * (u / 2 - .09), .2, 0, .07);
    const w = (u - .4) / minder; for (let i = 0; i < minder; i++) { kutu(g, R.kumas, w - .015, .15, d - .3, -u / 2 + .2 + w * (i + .5), .31, .08, .055); const y = kutu(g, R.kumas2, w - .05, .34, .15, -u / 2 + .2 + w * (i + .5), .42, -d / 2 + .29, .07); y.rotation.x = -.16; }
    return { g, u, d };
  }
  const k3 = koltuk(281, 134, 499, 216, 'ust', 3), k2 = koltuk(187, 206, 271, 361, 'sol', 2); koltuk(353, 352, 449, 434, 'alt', 1);
  for (const [o, x, m, a] of [[k3, .82, R.hardal, .3], [k3, -.86, R.mavi, -.25], [k2, .5, R.hardal, -.3]]) { const y = kutu(o.g, m, .36, .34, .12, x, .46, -.02, .06); y.rotation.set(-.35, a, 0); }
  const hali = (d, x1, y1, x2, y2) => { const m = plan(malzeme({ map: d(), roughness: 1 }), x1, y1, x2, y2, .012, .016); m.castShadow = false; return m; };
  hali(kareHali, 304, 224, 487, 345);
  { const g = grup(394, 285); kutu(g, R.ceviz, .95, .05, .52, 0, .3, 0, .02); for (const x of [-.4, .4]) for (const z of [-.19, .19]) silindir(g, R.koyu, .016, .012, .3, x, .01, z, 'yok', 10); kutu(g, R.mavi, .2, .025, .14, -.2, .35, .04, .004); kutu(g, R.hardal, .18, .02, .13, -.19, .375, .04, .004); silindir(g, R.porselen, .036, .03, .07, .22, .35, -.05); }
  /* Televizyon, arkasındaki şerit ve hoparlör */
  plan(R.mese, 512, 218, 541, 335, .06, .34, .015); plan(R.koyu, 516, 222, 541, 331, 0, .07);
  const ekranTuval = document.createElement('canvas'); ekranTuval.width = 256; ekranTuval.height = 144;
  { const c = ekranTuval.getContext('2d'), g = c.createLinearGradient(0, 0, 0, 144); g.addColorStop(0, '#1D3E7A'); g.addColorStop(.55, '#E88B4E'); g.addColorStop(.62, '#26405E'); g.addColorStop(1, '#0E1C33'); c.fillStyle = g; c.fillRect(0, 0, 256, 144); c.fillStyle = '#FFE3A8'; c.beginPath(); c.arc(170, 74, 15, 0, 7); c.fill(); c.fillStyle = '#101B2C'; c.beginPath(); c.moveTo(0, 92); c.lineTo(48, 46); c.lineTo(82, 80); c.lineTo(112, 58); c.lineTo(150, 92); c.fill(); }
  const ekranDoku = new T.CanvasTexture(ekranTuval); ekranDoku.colorSpace = T.SRGBColorSpace;
  const ekranYap = d => malzeme({ color: '#05070B', roughness: .15, emissive: '#FFFFFF', emissiveMap: d, emissiveIntensity: 0 });
  const tvEkran = ekranYap(ekranDoku);
  function televizyon(ust, px, py, en, boy, taban, mal) { kutu(ust, R.siyah, .035, boy, en, X(px), taban, Z(py), .01, 'yok'); const e = koy(ust, new T.PlaneGeometry(en - .04, boy - .04), mal, X(px) - .019, taban + boy / 2, Z(py), 'yok'); e.rotation.y = -Math.PI / 2; e.castShadow = false; }
  televizyon(cihaz.tv, 531, 277, 1.18, .66, .46, tvEkran); kutu(cihaz.tv, R.siyah, .16, .02, .4, X(529), .4, Z(277), .008); kutu(cihaz.tv, R.siyah, .03, .08, .1, X(530), .41, Z(277), 0, 'yok');
  const ledMal = isikli('#fff'); for (const [y, a, b, z] of [[.42, .02, 1.3, 0], [1.14, .02, 1.3, 0], [.42, .74, .02, -.65], [.42, .74, .02, .65]]) kutu(cihaz.led, ledMal, .02, a, b, X(540), y, Z(277) + z, 0, 'yok');
  const hopIsik = isikli('#FFB938'); silindir(cihaz.hoparlor, R.koyu, .065, .07, .17, X(527), .4, Z(322)); koy(cihaz.hoparlor, new T.TorusGeometry(.052, .007, 8, 28).rotateX(Math.PI / 2), hopIsik, X(527), .575, Z(322), 'yok');
  /* Lambader (kemerli) */
  const ampul = []; const ampulYap = (i, ust, r, x, y, z) => { const m = isikli('#fff'); m.color.set('#F3ECDD'); ampul[i] = ampul[i] ?? []; ampul[i].push(m); const k = koy(ust, new T.SphereGeometry(r, 24, 18), m, x, y, z, 'yok'); k.castShadow = false; return k; };
  { const x = X(206), z = Z(412), g = cihaz.salonIsik; silindir(g, R.koyu, .15, .16, .03, x, .01, z, 'yok'); koy(g, new T.TubeGeometry(new T.CatmullRomCurve3([[0, .03, 0], [0, 1.1, 0], [.06, 1.62, -.06], [.3, 1.86, -.24], [.56, 1.72, -.42]].map(p => new T.Vector3(...p))), 40, .013, 8), R.pirinc, x, 0, z, 'yok'); const s = koy(g, new T.SphereGeometry(.17, 28, 14, 0, 7, 0, Math.PI / 2), malzeme({ color: '#24364F', side: T.DoubleSide, roughness: .5 }), x + .56, 1.56, z - .42, 'yok'); s.castShadow = false; ampulYap(0, g, .085, x + .56, 1.58, z - .42); }
  /* Klima */
  const klimaTuval = document.createElement('canvas'); klimaTuval.width = 128; klimaTuval.height = 64; const klimaDoku = new T.CanvasTexture(klimaTuval); klimaDoku.colorSpace = T.SRGBColorSpace;
  const klimaEkran = malzeme({ color: '#0C0F15', emissive: '#fff', emissiveMap: klimaDoku, emissiveIntensity: 1.3, roughness: .3 }), klimaKapak = new T.Group();
  kutu(cihaz.klima, R.beyaz, 1.02, .28, .21, X(390), 1.17, Z(131) + .1, .06, 'yok'); { const e = koy(cihaz.klima, new T.PlaneGeometry(.2, .1), klimaEkran, X(390) + .34, 1.35, Z(131) + .2065, 'yok'); e.castShadow = false; }
  klimaKapak.position.set(X(390), 1.215, Z(131) + .19); cihaz.klima.add(klimaKapak); kutu(klimaKapak, R.kumas2, .92, .014, .1, 0, -.012, -.03, .005, 'yok');
  /* Kedi: gri beyaz, koltukta kıvrılmış */
  const kedi = new T.Group(); k3.g.add(kedi); kedi.position.set(.05, .455, .1); kedi.rotation.y = -.35;
  { const gri = malzeme({ color: '#8B9096', roughness: 1 }), beyaz = malzeme({ color: '#F3F0EA', roughness: 1 }), tekir = malzeme({ color: '#666C73', roughness: 1 });
    const top = (m, r, x, y, z, a, b, c) => { const k = koy(kedi, new T.SphereGeometry(r, 22, 16), m, x, y, z); k.scale.set(a, b, c); return k; };
    top(gri, .17, 0, .075, 0, 1.25, .62, .95); top(beyaz, .13, .07, .05, .07, 1.05, .55, .8); top(gri, .078, .17, .11, .085, 1, .92, 1); top(beyaz, .04, .205, .09, .125, 1, .8, 1);
    for (const s of [-1, 1]) { const k = koy(kedi, new T.ConeGeometry(.026, .055, 4), gri, .155 + s * .034, .185, .07 - s * .028); k.rotation.y = .8; }
    for (const x of [-.12, -.05, .02]) { const h = koy(kedi, new T.TorusGeometry(.112 - Math.abs(x) * .16, .011, 6, 18, 2.4), tekir, x, .062, -.02); h.rotation.set(0, Math.PI / 2, 0); h.rotation.order = 'YXZ'; h.rotation.x = -.37; h.scale.y = .92; }
    koy(kedi, new T.TubeGeometry(new T.CatmullRomCurve3([[-.17, .05, -.06], [-.2, .04, .07], [-.08, .035, .165], [.07, .035, .175]].map(p => new T.Vector3(...p))), 24, .024, 8), tekir, 0, 0, 0); }
  /* Mutfak */
  hali(cicekHali('#E9DDC2', '#C9B07E'), 356, 567, 526, 684);
  { const g = grup(429, 497); kutu(g, R.koyuAhsap, 1.24, .05, .72, 0, .7, 0, .015); for (const x of [-.55, .55]) for (const z of [-.29, .29]) kutu(g, R.koyuAhsap, .06, .7, .06, x, .01, z); for (const [x, z, a] of [[-.3, -.5, 0], [.28, -.5, 0], [-.3, .5, Math.PI], [.28, .5, Math.PI], [-.78, 0, Math.PI / 2], [.78, 0, -Math.PI / 2]]) { const s = new T.Group(); s.position.set(x, 0, z); s.rotation.y = a; g.add(s); kutu(s, R.beyaz, .36, .05, .36, 0, .42, 0, .02); kutu(s, R.beyaz, .36, .42, .035, 0, .46, -.17, .015); for (const q of [-.14, .14]) for (const w of [-.14, .14]) silindir(s, R.koyu, .012, .012, .42, q, .01, w, 'yok', 8); } silindir(g, R.porselen, .13, .08, .06, 0, .75, 0); for (const [x, z] of [[-.04, .02], [.05, -.02], [0, .05]]) koy(g, new T.SphereGeometry(.042, 16, 12), R.hardal, x, .81, z, 'yok'); }
  plan(R.beyaz, 549, 560, 592, 755, .08, .74, .01); plan(R.koyu, 553, 560, 592, 755, 0, .09); plan(R.granit, 546, 558, 593, 757, .82, .04, .008); plan(R.celik, 553, 602, 586, 668, .845, .02, .008); plan(R.koyu, 558, 606, 582, 636, .862, .006); plan(R.siyah, 549, 703, 590, 754, .855, .012, .005);
  for (const x of [560, 579]) for (const y of [716, 741]) koy(ev, new T.TorusGeometry(.07, .008, 6, 24).rotateX(Math.PI / 2), R.celik, X(x), .87, Z(y), 'yok');
  { const m = new T.CatmullRomCurve3([[0, 0, 0], [0, .22, 0], [-.05, .27, 0], [-.13, .22, 0]].map(p => new T.Vector3(...p))); koy(ev, new T.TubeGeometry(m, 20, .012, 8), R.celik, X(588), .86, Z(621), 'yok'); }
  plan(R.celik, 412, 696, 470, 755, .02, 1.42, .02); plan(R.koyu, 440.5, 695, 441.5, 755, .04, 1.4, 0, 'yok');
  { const g = cihaz.mutfakIsik; silindir(g, R.koyu, .006, .006, .85, X(429), 1.68, Z(497), 'yok', 6); const s = koy(g, new T.LatheGeometry([[.045, .17], [.12, .15], [.2, .06], [.235, -.05]].map(p => new T.Vector2(...p)), 32), malzeme({ color: '#C99B5C', roughness: 1, side: T.DoubleSide }), X(429), 1.55, Z(497), 'yok'); s.castShadow = false; ampulYap(3, g, .075, X(429), 1.51, Z(497)); }
  const suIsik = isikli('#5EC8FF'); silindir(cihaz.suSensor, R.porselen, .05, .055, .03, X(536), .012, Z(690)); koy(cihaz.suSensor, new T.SphereGeometry(.012, 12, 8), suIsik, X(536), .045, Z(690), 'yok');
  /* Banyo */
  plan(R.porselen, 552, 132, 615, 193, .01, .1, .02); kutu(ev, R.cam, .02, 1.3, .72, X(615), .1, Z(163), 0, 'yok').castShadow = false; silindir(ev, R.celik, .012, .012, 1.3, X(556), .1, Z(138), 'yok', 10); { const d = silindir(ev, R.celik, .1, .1, .015, X(568), 1.38, Z(148), 'yok'); d.castShadow = false; }
  { const g = grup(658, 160); kutu(g, R.porselen, .42, .4, .18, 0, .38, -.27, .04); koy(g, new T.CylinderGeometry(.2, .13, .36, 28), R.porselen, 0, .19, .06).scale.z = 1.25; const k = silindir(g, R.beyaz, .205, .205, .035, 0, .375, .08); k.scale.z = 1.25; }
  { const g = grup(570, 250); kutu(g, R.mese, .4, .3, .56, -.02, .42, 0, .015); kutu(g, R.porselen, .44, .1, .6, 0, .72, 0, .04); const l = silindir(g, R.celik, .14, .12, .012, .03, .815, 0); l.scale.z = 1.35; silindir(g, R.celik, .012, .012, .16, -.15, .82, 0, 'yok', 10); kutu(g, R.celik, .12, .015, .02, -.1, .97, 0, 0, 'yok'); }
  kutu(ev, malzeme({ color: '#AFC3CE', roughness: .04, metalness: .9 }), .015, .38, .5, X(551.5), .94, Z(250), 0, 'yok');
  { const m = isikli('#fff'); m.color.set('#F3ECDD'); ampul[4] = [m]; const k = koy(cihaz.banyoIsik, new T.CylinderGeometry(.022, .022, .56, 16).rotateX(Math.PI / 2), m, X(555), 1.4, Z(250), 'yok'); k.castShadow = false; }
  hali(() => doku(300, 200, (c, w, h, r) => { c.fillStyle = '#C8BBA6'; c.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) for (let j = 0; j < 5; j++) { c.fillStyle = ['#8C7A63', '#E5DBC9', '#A8957A'][(i * 3 + j * 2) % 3]; c.fillRect(i * 38 + 5, j * 41 + 5, 30, 32); } iplik(c, w, h, r); }), 590, 214, 682, 284);
  const isiCizgi = new T.MeshBasicMaterial({ color: '#FF7A2E', transparent: true, opacity: 0, depthWrite: false, blending: T.AdditiveBlending });
  { const n = [[560, 322]]; for (let i = 0; i < 6; i++) { const y = 322 - i * 20, s = i % 2; n.push([s ? 690 : 560, y], [s ? 560 : 690, y]); } const e = new T.CatmullRomCurve3(n.slice(1).map(([a, b]) => new T.Vector3(X(a), .035, Z(b))), false, 'catmullrom', .08); const m = koy(cihaz.banyoIsi, new T.TubeGeometry(e, 220, .016, 6), isiCizgi, 0, 0, 0, 'yok'); m.castShadow = false; }
  /* Yatak odaları */
  function yatak(px1, py1, px2, py2, bas, renk) {
    const yan = bas === 'sol', u = (yan ? px2 - px1 : py2 - py1) * S, e = (yan ? py2 - py1 : px2 - px1) * S, g = grup((px1 + px2) / 2, (py1 + py2) / 2, yan ? Math.PI / 2 : 0), n = e > 1.2 ? 2 : 1;
    kutu(g, R.koyuAhsap, e, .2, u, 0, .05, 0, .02); kutu(g, R.koyuAhsap, e + .06, .82, .07, 0, .02, -u / 2 - .01, .02); kutu(g, R.beyaz, e - .04, .2, u - .06, 0, .24, .01, .06); const o = malzeme({ map: ortu(renk), roughness: 1 }); kutu(g, o, e + .03, .23, u - .62, 0, .25, .31, .07); kutu(g, R.beyaz, e + .035, .06, .2, 0, .435, -u / 2 + .66, .03);
    for (let i = 0; i < n; i++) kutu(g, R.beyaz, e / n - .14, .14, .36, (i - (n - 1) / 2) * e / n, .42, -u / 2 + .27, .065);
  }
  yatak(721, 583, 899, 712, 'sol', '#8F4E24'); plan(R.koyuAhsap, 709, 542, 737, 579, .04, .46, .015); plan(R.koyuAhsap, 709, 717, 737, 753, .04, .46, .015);
  for (const [i, y] of [[5, 561], [6, 735]]) { silindir(cihaz.yatak1Isik, R.pirinc, .05, .06, .03, X(723), .5, Z(y), 'yok'); ampulYap(i, cihaz.yatak1Isik, .1, X(723), .62, Z(y)); }
  hali(cicekHali('#EADFCB', '#9C4A42'), 850, 517, 971, 698); plan(R.mese, 828, 450, 1008, 498, .04, 1.4, .012); for (const x of [888, 948]) plan(R.koyuAhsap, x - .5, 498, x + .5, 499, .08, 1.32, 0, 'yok'); for (const x of [882, 894, 942, 954]) plan(R.pirinc, x - .8, 498, x + .8, 501, .66, .16, 0, 'yok');
  plan(R.mese, 988, 598, 1009, 700, .04, .36, .015); televizyon(ev, 1003, 649, .84, .48, .44, malzeme({ color: '#07090E', roughness: .15 })); kutu(ev, R.siyah, .12, .05, .24, X(1003), .4, Z(649), .008);
  yatak(713, 136, 784, 308, 'ust', '#3E5C82'); hali(yaprakHali('#EFE4C6', '#B98B35'), 812, 182, 933, 360);
  plan(R.mese, 810, 134, 934, 178, .04, 1.05, .012); for (const y of [.36, .7]) plan(R.koyuAhsap, 812, 178, 932, 179, y, .015, 0, 'yok');
  for (const [i, m] of [R.mavi, R.hardal, R.kumas, R.kirmizi, R.mavi, R.kumas, R.hardal].entries()) kutu(ev, m, .045, .2 + (i % 3) * .03, .15, X(822) + i * .055, 1.09, Z(152), .004);
  plan(R.mese, 811, 380, 922, 434, .7, .045, .012); for (const x of [815, 918]) plan(R.mese, x - 3, 383, x + 3, 432, .01, .7);
  { const g = grup(866, 366); for (let i = 0; i < 5; i++) { const b = kutu(g, R.koyu, .24, .03, .04, Math.cos(i * 1.257) * .11, .05, Math.sin(i * 1.257) * .11, 0, 'yok'); b.rotation.y = -i * 1.257; } silindir(g, R.celik, .022, .022, .34, 0, .07, 0, 'yok', 12); kutu(g, R.kirmizi, .46, .09, .44, 0, .4, 0, .04); kutu(g, R.kirmizi, .42, .5, .08, 0, .5, -.2, .04); for (const s of [-1, 1]) kutu(g, R.koyu, .05, .03, .26, s * .25, .62, 0, .012); }
  const pcTuval = document.createElement('canvas'); pcTuval.width = 256; pcTuval.height = 144; { const c = pcTuval.getContext('2d'); c.fillStyle = '#12213A'; c.fillRect(0, 0, 256, 144); c.fillStyle = '#FFB938'; c.fillRect(14, 14, 60, 8); ['#5EC8FF', '#B9C3D0', '#FFB938', '#8BD49C'].forEach((r, i) => { for (let j = 0; j < 2; j++) { c.fillStyle = r; c.fillRect(14 + j * 20, 36 + i * 24 + j * 12, 80 + (i * 47) % 110, 6); } }); }
  const pcDoku = new T.CanvasTexture(pcTuval); pcDoku.colorSpace = T.SRGBColorSpace; const pcEkran = ekranYap(pcDoku);
  { const g = new T.Group(); g.position.set(X(850), .745, Z(420)); g.rotation.y = Math.PI; cihaz.priz.add(g); kutu(g, R.siyah, .56, .34, .025, 0, .09, -.02, .008, 'yok'); koy(g, new T.PlaneGeometry(.53, .31), pcEkran, 0, .26, -.0065, 'yok'); kutu(g, R.siyah, .05, .1, .03, 0, .01, -.03, 0, 'yok'); kutu(g, R.siyah, .2, .012, .12, 0, 0, -.02, .004); kutu(g, R.koyu, .4, .018, .13, 0, 0, .25, .006); kutu(g, R.koyu, .06, .022, .09, .3, 0, .25, .01); }
  { const g = cihaz.yatak2Isik, x = X(908), z = Z(414); silindir(g, R.koyu, .065, .07, .02, x, .745, z, 'yok'); const kol = (a, b) => koy(g, new T.TubeGeometry(new T.CatmullRomCurve3([new T.Vector3(...a), new T.Vector3(...b)]), 2, .009, 8), R.pirinc, 0, 0, 0, 'yok'); kol([x, .76, z], [x + .07, 1.02, z + .02]); kol([x + .07, 1.02, z + .02], [x - .12, 1.2, z - .12]); const k = koy(g, new T.ConeGeometry(.075, .11, 24, 1, true), malzeme({ color: '#E0A03A', side: T.DoubleSide, roughness: .5 }), x - .13, 1.17, z - .13, 'yok'); k.castShadow = false; ampulYap(7, g, .042, x - .135, 1.135, z - .135); }
  /* Hol ve dış ışıklar, sensör */
  const aplik = (i, ust, px, py, dx, dz) => { kutu(ust, R.pirinc, dx ? .03 : .09, .2, dx ? .09 : .03, X(px), 1.12, Z(py), .01, 'yok'); ampulYap(i, ust, .062, X(px) + dx * .08, 1.26, Z(py) + dz * .08); };
  aplik(8, cihaz.holIsik, 696, 600, -1, 0); aplik(9, cihaz.disIsik, 712, 767, 0, 1); aplik(10, cihaz.disIsik, 222, 448, 0, 1);
  { const g = grup(612, 672); kutu(g, R.mese, .2, .4, .42, .02, .02, 0, .012); silindir(g, R.porselen, .05, .04, .12, .02, .42, -.08); for (let i = 0; i < 6; i++) { const y = koy(g, new T.SphereGeometry(.05, 10, 8), R.yaprak, .02 + Math.cos(i) * .05, .6 + (i % 3) * .05, -.08 + Math.sin(i) * .05); y.scale.set(.5, 1.5, .5); y.rotation.z = Math.cos(i) * .6; } }
  hali(() => doku(200, 600, (c, w, h, r) => { c.fillStyle = '#2B405F'; c.fillRect(0, 0, w, h); c.strokeStyle = '#E0A03A'; c.lineWidth = 6; c.strokeRect(14, 14, w - 28, h - 28); c.strokeStyle = '#EFE3CB'; c.lineWidth = 4; for (let y = 60; y < h - 40; y += 60) { c.beginPath(); c.moveTo(34, y); c.lineTo(w / 2, y + 26); c.lineTo(w - 34, y); c.stroke(); } iplik(c, w, h, r); }), 628, 440, 680, 560);
  const sensorIsik = isikli('#FF4B3A'); kutu(cihaz.hareket, R.porselen, .09, .12, .06, X(606), 1.3, Z(345), .02, 'yok'); koy(cihaz.hareket, new T.SphereGeometry(.026, 16, 12), sensorIsik, X(606), 1.35, Z(345) + .03, 'yok');
  /* Teras takımı */
  { const g = grup(228, 620); silindir(g, R.mese, .36, .36, .035, 0, .62, 0); silindir(g, R.koyu, .03, .03, .6, 0, .03, 0, 'yok', 12); silindir(g, R.koyu, .2, .22, .03, 0, .02, 0); silindir(g, R.porselen, .07, .05, .1, .02, .655, 0); for (const [z, a] of [[-.66, 0], [.66, Math.PI]]) { const s = new T.Group(); s.position.z = z; s.rotation.y = a; g.add(s); kutu(s, R.hardal, .46, .07, .44, 0, .36, 0, .03); kutu(s, R.mese, .48, .42, .04, 0, .38, -.22, .015); for (const q of [-.19, .19]) for (const w of [-.17, .17]) silindir(s, R.koyuAhsap, .015, .012, .36, q, .02, w, 'yok', 8); } }
  for (const [x, y] of [[166, 462], [166, 748], [743, 855]]) { const g = grup(x, y); silindir(g, R.dis, .15, .11, .28, 0, .04, 0); for (const [a, b, c, r] of [[0, .46, 0, .19], [.09, .38, .06, .13], [-.08, .4, -.05, .14]]) koy(g, new T.IcosahedronGeometry(r, 1), R.yaprak2, a, b, c); }

  /* --- Perdeler --- */
  const perdeler = {}, pIst = {}, pSim = {};
  function perde(ad, yon, sabit, a, b, ic) {
    const boy = (b - a) * S / 2 + .06, dalga = new T.PlaneGeometry(boy, 1.02, 40, 1); dalga.translate(boy / 2, 0, 0);
    const p = dalga.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) / boy * Math.PI * 9) * .025); dalga.computeVertexNormals();
    const orta = (a + b) / 2, x = yon === 'y' ? X(orta) : X(sabit) + ic * .11, z = yon === 'y' ? Z(sabit) + ic * .11 : Z(orta), g = new T.Group(); g.position.set(x, 0, z); g.rotation.y = yon === 'y' ? 0 : Math.PI / 2; cihaz[ad].add(g);
    const cubuk = koy(g, new T.CylinderGeometry(.011, .011, boy * 2 + .1, 10).rotateZ(Math.PI / 2), R.pirinc, 0, 1.44, 0, 'yok'); cubuk.castShadow = false;
    const kanat = [-1, 1].map(s => { const m = koy(g, dalga, R.perde, s * boy, .92, 0, 'yok'); m.castShadow = true; m.userData.yon = -s; return m; });
    /* Kapalı perde lamba ışığını dışarı bırakmaz: yalnız yükseklik haritasında görünen engel */
    const engel = duvarParca(yon, sabit, a, b, .5, H, 'engel'); engel.visible = false; engel.castShadow = false; engel.userData.perde = ad;
    (perdeler[ad] ??= []).push(kanat);
  }
  perde('salonPerde', 'd', 180, 218, 350, 1); perde('mutfakPerde', 'y', 761, 388, 492, -1); perde('mutfakPerde', 'd', 337, 547, 650, 1); perde('yatak1Perde', 'y', 761, 807, 911, -1); perde('yatak1Perde', 'd', 1015, 547, 650, -1); perde('yatak2Perde', 'd', 963, 234, 340, -1);

  /* --- Robot süpürge --- */
  const robot = new T.Group(), robotIsik = isikli('#FFB938'); cihaz.robot.add(robot); silindir(robot, R.koyu, .165, .17, .075, 0, .02, 0, 'yok', 36); silindir(robot, R.siyah, .055, .06, .03, .03, .095, 0, 'yok'); koy(robot, new T.TorusGeometry(.115, .006, 6, 36).rotateX(Math.PI / 2), robotIsik, 0, .097, 0, 'yok');
  kutu(cihaz.robot, R.beyaz, .07, .2, .26, X(604), .01, Z(580), .02);
  const ROTA = [[622, 580], [650, 570], [650, 430], [640, 392], [560, 390], [500, 388], [478, 360], [330, 322], [290, 300], [286, 240], [480, 236], [496, 320], [420, 332], [300, 330], [288, 400], [300, 332], [470, 340], [500, 388], [560, 390], [640, 392], [650, 480], [650, 560]];
  const yol = new T.CatmullRomCurve3(ROTA.map(([a, b]) => new T.Vector3(X(a), 0, Z(b))), true, 'centripetal'), yolBoy = yol.getLength();
  let robotYer = 0;
  const robotKoy = () => { const p = yol.getPointAt(robotYer % 1), t = yol.getTangentAt(robotYer % 1); robot.position.set(p.x, 0, p.z); robot.rotation.y = Math.atan2(-t.z, t.x); };
  robotKoy();

  /* --- Lamba yerleri, haleler --- */
  const lambaYer = [[206, 412, 1.44, 'salon', .56, -.42], [520, 277, .8, 'salon'], [505, 277, .78, 'salon'], [429, 497, 1.42, 'mutfak'], [562, 250, 1.38, 'banyo'], [726, 561, .78, 'yatak1'], [726, 735, .78, 'yatak1'], [908, 414, 1.08, 'yatak2', -.135, -.135], [686, 600, 1.3, 'hol'], [712, 780, 1.3, 'dis'], [222, 462, 1.3, 'teras'], [850, 408, .98, 'yatak2']];
  const haleDoku = hale();
  const haleler = lambaYer.map(([px, py, y, oda, dx = 0, dz = 0], i) => {
    ortak.uYer.value[i].set(X(px) + dx, y, Z(py) + dz);
    const o = ODA[oda]; if (o) ortak.uKutu.value[i].set(X(o[0] - 4), Z(o[1] - 4), X(o[2] + 4), Z(o[3] + 4)); else ortak.uKutu.value[i].set(9, 9, 9, 9);
    if ([1, 2, 11].includes(i)) return null;
    const h = new T.Sprite(new T.SpriteMaterial({ map: haleDoku, blending: T.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0, toneMapped: false })); h.userData.tur = 'yok'; h.position.copy(ortak.uYer.value[i]); h.position.y += i === 0 ? .14 : i === 3 ? .09 : 0; h.scale.setScalar(i === 7 ? .7 : 1.15); ev.add(h); return h;
  });
  /* Klimadan çıkan hava */
  const HAVA = 70, havaGeo = new T.BufferGeometry(), havaYer = new Float32Array(HAVA * 3); havaGeo.setAttribute('position', new T.BufferAttribute(havaYer, 3));
  const havaMal = new T.PointsMaterial({ map: haleDoku, size: .26, transparent: true, opacity: 0, depthWrite: false, blending: T.AdditiveBlending, toneMapped: false }), hava = new T.Points(havaGeo, havaMal); hava.userData.tur = 'yok'; hava.frustumCulled = false; ev.add(hava);
  /* Hoparlör ve sensör halkaları */
  const halkaYap = (renk, x, y, z, ust) => [0, 1, 2].map(() => { const m = new T.Mesh(new T.RingGeometry(.93, 1, 48).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: renk, transparent: true, opacity: 0, depthWrite: false, side: T.DoubleSide, toneMapped: false })); m.position.set(x, y, z); m.userData.tur = 'yok'; ust.add(m); return m; });
  const muzik = halkaYap('#FFB938', X(527), .6, Z(322), ev), radar = halkaYap('#FF6A55', X(645), .05, Z(400), ev);

  /* --- Yükseklik haritası --- */
  const alan = [X(120), Z(100), X(1080), Z(900)], hedef = new T.WebGLRenderTarget(1024, 854, { type: T.UnsignedByteType, minFilter: T.LinearFilter, magFilter: T.LinearFilter, generateMipmaps: false });
  ortak.uYuk.value = hedef.texture; ortak.uAlan.value.set(alan[0], alan[1], 1 / (alan[2] - alan[0]), 1 / (alan[3] - alan[1]));
  const tepe = new T.OrthographicCamera((alan[0] - alan[2]) / 2, (alan[2] - alan[0]) / 2, (alan[3] - alan[1]) / 2, (alan[1] - alan[3]) / 2, .1, 10);
  tepe.position.set((alan[0] + alan[2]) / 2, 5, (alan[1] + alan[3]) / 2); tepe.up.set(0, 0, -1); tepe.lookAt(tepe.position.x, 0, tepe.position.z);
  const yukMal = tam => new T.ShaderMaterial({ side: T.DoubleSide, vertexShader: 'varying float y;void main(){vec4 p=modelMatrix*vec4(position,1.);y=p.y;gl_Position=projectionMatrix*viewMatrix*p;}', fragmentShader: `varying float y;void main(){float h=clamp(y/${TAVAN},0.,1.);gl_FragColor=vec4(h,${tam ? '1.' : 'h'},0.,1.);}` });
  const yukAlcak = yukMal(false), yukDuvar = yukMal(true), parcalar = []; ev.traverse(o => { if (o.isMesh || o.isSprite || o.isPoints) parcalar.push(o); });
  function yukseklik() {
    const eski = parcalar.map(o => [o.material, o.visible]);
    parcalar.forEach(o => { if (o.userData.tur === 'yok') o.visible = false; else o.visible = o.userData.tur !== 'engel' || pSim[o.userData.perde] < .5, o.material = ['duvar', 'engel'].includes(o.userData.tur) ? yukDuvar : yukAlcak; });
    const ton = cizici.toneMapping; cizici.toneMapping = T.NoToneMapping; cizici.setRenderTarget(hedef); cizici.clear(); cizici.render(sahne, tepe); cizici.setRenderTarget(null); cizici.toneMapping = ton;
    parcalar.forEach((o, i) => { [o.material, o.visible] = eski[i]; });
  }

  /* --- Durum: "simdi" değerleri "istenen" değerlere akar --- */
  const istenen = { saat: 20, kapi: 0, klima: 0, klimaRenk: 1, isi: 0, muzik: 0, radar: 0 }, simdi = { ...istenen };
  const lIst = Array.from({ length: LAMBA }, () => new T.Vector3()), lSim = lIst.map(() => new T.Vector3()); for (const k in perdeler) pIst[k] = pSim[k] = 1;
  let robotAcik = false, havaSon = 0, durum = null, derece = '';
  const renkTmp = new T.Color(), renkTmp2 = new T.Color();
  function klimaYaz(m) { if (m === derece) return; derece = m; const c = klimaTuval.getContext('2d'); c.fillStyle = '#000'; c.fillRect(0, 0, 128, 64); c.fillStyle = '#FFD27A'; c.font = '700 50px "Open Sans",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(m, 64, 35); klimaDoku.needsUpdate = true; }
  const lamba = (i, c, guc) => { const a = c?.acik ? guc * (c.p == null ? 1 : (c.p / 100) ** 1.6) : 0; renkTmp.set(c?.renk ?? '#FFC688'); const parlak = .2126 * renkTmp.r + .7152 * renkTmp.g + .0722 * renkTmp.b; const k = a * Math.max(parlak, .08) ** -.45; lIst[i].set(renkTmp.r * k, renkTmp.g * k, renkTmp.b * k); };
  function uygula(d, aninda) {
    const once = durum; durum = d; const c = d.cihaz;
    istenen.saat = d.saat;
    lamba(0, c.salonIsik, 5.2); lamba(1, c.led, 2.2); lamba(2, { acik: c.tv.acik, renk: '#7FA8E8' }, 1.3); lamba(3, c.mutfakIsik, 5.4); lamba(4, { ...c.banyoIsik, renk: '#FFE3C2' }, 3.6); lamba(5, c.yatak1Isik, 2.1); lamba(6, c.yatak1Isik, 2.1); lamba(7, c.yatak2Isik, 2.8); lamba(8, c.holIsik, 2.9); lamba(9, c.disIsik, 3.4); lamba(10, c.disIsik, 3.4); lamba(11, { acik: c.priz.acik, renk: '#8DB4E8' }, .7);
    for (const k in pIst) pIst[k] = c[k].acik ? 1 : 0;
    istenen.kapi = c.kilit.acik ? 0 : 1; istenen.klima = c.klima.acik ? 1 : 0; istenen.klimaRenk = c.klima.p >= 22 ? 1 : 0; istenen.isi = c.banyoIsi.acik ? 1 : 0; istenen.muzik = c.hoparlor.acik ? 1 : 0; istenen.radar = c.hareket.acik ? 1 : 0;
    robotAcik = c.robot.acik;
    klimaYaz(c.klima.acik ? `${c.klima.p}°` : '');
    kameraIsik.emissiveIntensity = c.kamera.acik ? 3 : 0; suIsik.emissiveIntensity = c.suSensor.acik ? 3 : 0; robotIsik.emissiveIntensity = robotAcik ? 3 : .4;
    kilitIsik.emissive.set(c.kilit.acik ? '#FFB938' : '#6FE08A'); kilitIsik.emissiveIntensity = 3;
    if (c.klima.acik && (!once || !once.klimaIz || once.klimaIz !== `${c.klima.p}`)) havaSon = performance.now() + 7000;
    if (!c.klima.acik) havaSon = 0;
    d.klimaIz = c.klima.acik ? `${c.klima.p}` : '';
    if (aninda || azHareket.matches) hemen = true;
    iste();
  }
  let hemen = true, isikYenile = true, yukYenile = true;
  function gunIsigi(s) {
    const a = (s - 6.5) / 13 * Math.PI, y = s > 6.5 && s < 19.5 ? Math.sin(a) : -Math.min(Math.abs(s - 6.5), Math.abs(s - 19.5), Math.abs(s - 30.5)) / 2.2, g = yumusak(-.12, .42, y), alcak = 1 - yumusak(.1, .65, y);
    if (y > 0) { gunes.position.set(Math.cos(a) * 11, 3.4 + y * 13, 7.5); gunes.color.set('#FFF2DC').lerp(renkTmp.set('#FF9148'), alcak * .8); gunes.intensity = 2.7 * yumusak(0, .3, y); }
    else { gunes.position.set(-7, 13, 6); gunes.color.set('#8FB0FF'); gunes.intensity = .34 * yumusak(0, .5, -y); }
    gokIsik.intensity = karis(.3, .72, g); gokIsik.color.set('#7F9CD0').lerp(renkTmp.set('#E4EEF8'), g); gokIsik.groundColor.set('#2B3040').lerp(renkTmp.set('#9A8A70'), g);
    sahne.environmentIntensity = karis(.07, .3, g); cizici.toneMappingExposure = karis(1.12, .88, g);
    /* Sayfanın gökyüzü: gece lacivert, gün batımı turuncu, gündüz açık mavi */
    const aksam = yumusak(-.2, .04, y) * (1 - yumusak(.12, .6, y));
    const ust = renkTmp.set('#0F1B2D').lerp(renkTmp2.set('#A9CBE0'), g).lerp(renkTmp2.set('#4A5A80'), aksam * .75).getHexString();
    const alt = renkTmp.set('#1A2C46').lerp(renkTmp2.set('#E9EFEA'), g).lerp(renkTmp2.set('#E9A06A'), aksam * .8).getHexString();
    degisti({ ust: `#${ust}`, alt: `#${alt}` });
    isikYenile = true;
  }

  /* --- Kamera --- */
  const bak = { x: 0, z: 0, u: 17, a: -.42, e: .92 }, bakIst = { ...bak }; let oda = 'genel';
  const sigdir = u => { const o = kamera.aspect; return oda === 'genel' ? u * Math.max(.98, 1.45 / o) : u * Math.max(1, 1.25 / o); };
  function odaya(o) { oda = o; const [px, py, u, a, e] = BAKIS[o]; const tur = Math.round((bakIst.a - a) / (2 * Math.PI)) * 2 * Math.PI; Object.assign(bakIst, { x: X(px), z: Z(py), u: sigdir(u), a: a + tur, e }); iste(); }
  function dondur(da, de) { bakIst.a += da; bakIst.e = Math.min(1.45, Math.max(.32, bakIst.e + de)); iste(); }
  function yakin(k) { bakIst.u = Math.min(sigdir(BAKIS.genel[2]) * 1.15, Math.max(3.6, bakIst.u * k)); iste(); }
  function kameraKoy() { const r = Math.cos(bak.e) * bak.u; kamera.position.set(bak.x + Math.sin(bak.a) * r, .45 + Math.sin(bak.e) * bak.u, bak.z + Math.cos(bak.a) * r); kamera.lookAt(bak.x, .45, bak.z); }

  const kapiKamera = new T.PerspectiveCamera(72, 16 / 9, .05, 40); kapiKamera.position.set(X(612), 1.32, Z(772)); kapiKamera.lookAt(X(690), 0, Z(900));
  let kapiTuval = null;

  /* --- Döngü: yalnız bir şey değişirken çizer --- */
  let istek = 0, son = 0, gorunur = true, kapandi = false;
  function iste() { if (!istek && gorunur && !kapandi) istek = requestAnimationFrame(kare); }
  function ak(n, h, v) { const f = h - n; return Math.abs(f) < .0015 ? h : n + f * v; }
  function kare(t) {
    istek = 0; const dt = Math.min(.05, son ? (t - son) / 1000 : .016); son = t;
    const v = hemen ? 1 : 1 - Math.exp(-dt * 6), yavas = hemen ? 1 : 1 - Math.exp(-dt * 3.4); let devam = false;
    for (const k of ['x', 'z', 'u', 'a', 'e']) { const y = azHareket.matches ? bakIst[k] : ak(bak[k], bakIst[k], hemen ? 1 : 1 - Math.exp(-dt * 5)); if (y !== bak[k]) { bak[k] = y; devam = true; } }
    kameraKoy();
    if (simdi.saat !== istenen.saat || hemen) { simdi.saat = Math.abs(istenen.saat - simdi.saat) < .02 ? istenen.saat : karis(simdi.saat, istenen.saat, yavas); gunIsigi(simdi.saat); devam = true; }
    for (let i = 0; i < LAMBA; i++) {
      if (!lSim[i].equals(lIst[i])) { lSim[i].lerp(lIst[i], v); if (lSim[i].distanceTo(lIst[i]) < .004) lSim[i].copy(lIst[i]); devam = true; }
      ortak.uRenk.value[i].copy(lSim[i]); const p = Math.max(lSim[i].x, lSim[i].y, lSim[i].z);
      for (const m of ampul[i] ?? []) { m.emissive.setRGB(lSim[i].x / (p || 1), lSim[i].y / (p || 1), lSim[i].z / (p || 1)); m.emissiveIntensity = Math.min(3.4, p * 1.1); }
      if (haleler[i]) { haleler[i].material.color.copy(ampul[i][0].emissive); haleler[i].material.opacity = Math.min(.42, p * .11) * karis(1, .35, yumusak(7, 9, simdi.saat) * (1 - yumusak(17, 19, simdi.saat))); haleler[i].visible = p > .01; }
    }
    { const p = Math.max(lSim[1].x, lSim[1].y, lSim[1].z); ledMal.emissive.setRGB(lSim[1].x / (p || 1), lSim[1].y / (p || 1), lSim[1].z / (p || 1)); ledMal.emissiveIntensity = Math.min(3.2, p * 1.6); tvEkran.emissiveIntensity = lSim[2].length() / 2.6 * 1.5; pcEkran.emissiveIntensity = Math.min(1.3, lSim[11].length()); }
    for (const k in pIst) if (pSim[k] !== pIst[k] || hemen) { pSim[k] = ak(pSim[k], pIst[k], yavas); for (const kanat of perdeler[k]) for (const m of kanat) m.scale.x = m.userData.yon * karis(1, .2, pSim[k]); isikYenile = yukYenile = true; devam = true; }
    if (simdi.kapi !== istenen.kapi || hemen) { simdi.kapi = ak(simdi.kapi, istenen.kapi, yavas); onKapi.rotation.y = Math.PI - simdi.kapi * 1.42; isikYenile = yukYenile = true; devam = true; }
    for (const k of ['klima', 'klimaRenk', 'isi', 'muzik', 'radar']) if (simdi[k] !== istenen[k]) { simdi[k] = ak(simdi[k], istenen[k], v); devam = true; }
    klimaKapak.rotation.x = simdi.klima * .75; isiCizgi.opacity = simdi.isi * .85;
    const kalan = Math.min(1, Math.max(0, (havaSon - t) / 1500)) * simdi.klima, hareketli = !azHareket.matches;
    hava.visible = kalan > .01 && hareketli;
    if (hava.visible) {
      for (let i = 0; i < HAVA; i++) { const f = (t / 2600 + i * .618) % 1, w = ((i * .377) % 1 - .5) * .9; havaYer[i * 3] = X(390) + w * (1 + f * .8) + Math.sin(t / 700 + i) * .04; havaYer[i * 3 + 1] = 1.2 - f * f * .72 - f * .12; havaYer[i * 3 + 2] = Z(131) + .28 + f * 1.75; }
      havaGeo.attributes.position.needsUpdate = true; havaMal.opacity = .2 * kalan; havaMal.color.set('#6FB6FF').lerp(renkTmp.set('#FF9A45'), simdi.klimaRenk); devam = true;
    }
    if (robotAcik && hareketli) { robotYer = (robotYer + dt * .42 / yolBoy) % 1; robotKoy(); devam = true; }
    else if (robotYer !== 0) { if (!hareketli) robotYer = 0; else { const yon = robotYer > .5 ? 1 : -1; robotYer += yon * dt * 1.1 / yolBoy; if (robotYer <= 0 || robotYer >= 1) robotYer = 0; } robotKoy(); devam = true; }
    const halka = (liste, guc, boy, sure) => liste.forEach((m, i) => { const f = hareketli ? (t / sure + i / 3) % 1 : (i + 1) / 3.5; m.visible = guc > .01; m.scale.setScalar(.06 + f * boy); m.material.opacity = guc * (1 - f) * .75; });
    halka(muzik, simdi.muzik, .55, 2100); halka(radar, simdi.radar, 1.05, 3600);
    hopIsik.emissiveIntensity = simdi.muzik * 3; sensorIsik.emissiveIntensity = simdi.radar * 3.5;
    if (hareketli && (simdi.muzik > 0 || simdi.radar > 0)) devam = true;
    ciz();
    hemen = false;
    if (devam) iste(); else son = 0;
  }
  function boyutla() {
    const g = tuval.clientWidth, y = tuval.clientHeight; if (!g || !y) return;
    const o = Math.min(devicePixelRatio || 1, g < 760 ? 1.75 : 2, Math.sqrt(3.2e6 / (g * y))); cizici.setPixelRatio(o); cizici.setSize(g, y, false);
    kamera.aspect = g / y; kamera.updateProjectionMatrix(); bakIst.u = sigdir(BAKIS[oda][2]); iste();
  }
  function ciz() {
    if (yukYenile) { yukseklik(); yukYenile = false; }
    if (isikYenile) { cizici.shadowMap.needsUpdate = true; isikYenile = false; }
    if (kapiTuval && durum?.cihaz.kamera.acik) {
      const b = cizici.getDrawingBufferSize(new T.Vector2()), w = Math.min(480, b.x), h = Math.round(w * 9 / 16), o = cizici.getPixelRatio();
      cizici.setViewport(0, 0, w / o, h / o); cizici.setScissor(0, 0, w / o, h / o); cizici.setScissorTest(true); const gor = haleler.map(o => o?.visible); haleler.forEach(o => { if (o) o.visible = false; }); cizici.render(sahne, kapiKamera); haleler.forEach((o, i) => { if (o) o.visible = gor[i]; }); cizici.setScissorTest(false); cizici.setViewport(0, 0, b.x / o, b.y / o);
      if (kapiTuval.width !== w) { kapiTuval.width = w; kapiTuval.height = h; }
      const c = kapiTuval.getContext('2d'); c.clearRect(0, 0, w, h); c.drawImage(tuval, 0, b.y - h, w, h, 0, 0, w, h);
    }
    cizici.render(sahne, kamera); cizildi?.();
  }
  let cizildi = null;
  const isin = new T.Raycaster(), fare = new T.Vector2(), v3 = new T.Vector3();
  function konum(id) {
    const [px, y, py] = YER[id]; v3.set(X(px), y, Z(py)); if (id === 'robot') v3.set(robot.position.x, .16, robot.position.z);
    v3.project(kamera); return [(v3.x + 1) / 2 * tuval.clientWidth, (1 - v3.y) / 2 * tuval.clientHeight];
  }
  function bul(x, y, yaricap = 26) {
    let en = null, uz = yaricap; for (const id in YER) { const [a, b] = konum(id), u = Math.hypot(a - x, b - y); if (u < uz) { uz = u; en = id; } }
    if (en) return en;
    fare.set(x / tuval.clientWidth * 2 - 1, 1 - y / tuval.clientHeight * 2); isin.setFromCamera(fare, kamera);
    for (const { object } of isin.intersectObject(ev, true)) { if (object.isSprite || object.isPoints || object.material === R.cam || !object.visible) continue; for (let o = object; o; o = o.parent) if (o.userData.cihaz) return o.userData.cihaz; return null; }
    return null;
  }
  function odaBul(x, y) {
    fare.set(x / tuval.clientWidth * 2 - 1, 1 - y / tuval.clientHeight * 2); isin.setFromCamera(fare, kamera); const { origin: o, direction: d } = isin.ray, t = (.2 - o.y) / d.y, px = (o.x + d.x * t) / S + 597, py = (o.z + d.z * t) / S + 480;
    return Object.keys(ODA).find(k => { const [a, b, c, e] = ODA[k]; return px > a && px < c && py > b && py < e; }) ?? null;
  }
  tuval.addEventListener('webglcontextlost', e => { e.preventDefault(); kapandi = true; tuval.dispatchEvent(new Event('ev-kapandi')); });
  {
    const [px, py, u, a, e] = BAKIS.genel; Object.assign(bak, { x: X(px), z: Z(py), u: u * 1.12, a: a - .35, e: e + .1 }); boyutla(); Object.assign(bakIst, { x: X(px), z: Z(py), u: sigdir(u), a, e });
  }
  new ResizeObserver(boyutla).observe(tuval);
  return {
    uygula, odaya, dondur, yakin, bul, odaBul, konum, cihazlar: Object.keys(YER),
    kapiGoruntusu: t => { kapiTuval = t; iste(); }, gorunurluk: g => { gorunur = g; if (g) { son = 0; iste(); } }, cizince: f => { cizildi = f; }, iste,
  };
}
