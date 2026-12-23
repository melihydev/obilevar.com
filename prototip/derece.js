/* Dijital derece rakamları. Oda fotoğrafının perspektifiyle hesaplanır (1344x756):
   ufuk y=318, odak uzaklığı 1134, klima duvarı kameraya göre 42 derece dönük.
   Böylece rakamlar duvardaki gerçek çizgilerle aynı noktaya doğru kaçar. */
const KAMERA = { x: 672, y: 318, d: 1134, aci: 42 * Math.PI / 180 };
const YAKILAN = ['abcdef', 'bc', 'abged', 'abgcd', 'fgbc', 'afgcd', 'afgedc', 'abc', 'abcdefg', 'abcdfg'];

function izdusum(cx, cy, u, v) {
  const olcek = KAMERA.d / (KAMERA.d + u * Math.sin(KAMERA.aci));
  return [
    KAMERA.x + (cx - KAMERA.x + u * Math.cos(KAMERA.aci)) * olcek,
    KAMERA.y + (cy - KAMERA.y + v) * olcek,
  ];
}

/* Tek rakamın yanan çizgileri: uçları sivri, aralarında ince boşluk olan yedi parça. */
function rakam(n, x, y, en, boy, k) {
  const b = k * .14, h = k / 2, sag = x + en - h, sol = x + h, ust = y + h, orta = y + boy / 2, alt = y + boy - h;
  const yatay = yy => [[sol + b, yy], [sol + b + h, yy - h], [sag - b - h, yy - h], [sag - b, yy], [sag - b - h, yy + h], [sol + b + h, yy + h]];
  const dikey = (xx, y1, y2) => [[xx, y1 + b], [xx + h, y1 + b + h], [xx + h, y2 - b - h], [xx, y2 - b], [xx - h, y2 - b - h], [xx - h, y1 + b + h]];
  const parca = { a: () => yatay(ust), g: () => yatay(orta), d: () => yatay(alt), f: () => dikey(sol, ust, orta), b: () => dikey(sag, ust, orta), e: () => dikey(sol, orta, alt), c: () => dikey(sag, orta, alt) };
  return [...YAKILAN[n]].map(p => parca[p]());
}

/* "23°" için SVG yolu: cx, cy odadaki merkez, boy rakam yüksekliği. */
function dereceYolu(sayi, cx, cy, boy) {
  const en = boy * .56, k = boy * .13, ara = boy * .2, halka = boy * .24;
  const toplam = en * 2 + ara * 1.7 + halka, x0 = -toplam / 2, y0 = -boy / 2;
  const [on, bir] = String(sayi).padStart(2, '0');
  const parcalar = [...rakam(+on, x0, y0, en, boy, k), ...rakam(+bir, x0 + en + ara, y0, en, boy, k)];
  const hx = x0 + en * 2 + ara * 1.7, daire = r => Array.from({ length: 20 }, (_, i) => [hx + halka / 2 + r * Math.cos(i * Math.PI / 10), y0 + halka / 2 + r * Math.sin(i * Math.PI / 10)]);
  parcalar.push(daire(halka / 2), daire(halka / 2 - k * .75).reverse());
  return parcalar.map(p => 'M' + p.map(([u, v]) => izdusum(cx, cy, u, v).map(s => s.toFixed(1)).join(' ')).join('L') + 'Z').join('');
}
