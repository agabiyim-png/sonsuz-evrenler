import base64, sys
src = open('motor/sonsuz-evrenler-v0.1.html', encoding='utf-8').read()
b64 = base64.b64encode(open('gorseller/islenmis/hucre-01.webp','rb').read()).decode()

def rep(old, new, count=1):
    global src
    assert src.count(old) == count, (old, src.count(old))
    src = src.replace(old, new)

rep('<title>Sonsuz Evrenler — Çirkin İskelet V0.1</title>',
    '<title>Sonsuz Evrenler — Deney 03A: Katmanlı Hücre</title>')
rep('<b>Sonsuz Evrenler — Çirkin İskelet V0.1</b><br>',
    '<b>Deney 03A — Katmanlı Hücre</b><br>"Hücre" durağında Luna\'nın görseli var. Alttaki <i>Görsel</i> düğmesiyle çirkin sürümle karşılaştır.<br>')
# ölçüm satırı
rep('  <div id="evren" class="soluk"></div>\n</div>',
    '  <div id="evren" class="soluk"></div>\n  <div id="olcum" class="soluk"></div>\n</div>')
# düğmeler
rep('  <button id="btnBasa">Başa dön</button>',
    '  <button id="btnBasa">Başa dön</button>\n  <button id="btnHucre">🔬 Hücreye git</button>\n  <button id="btnGorsel" class="aktif">Görsel: açık</button>')

# görsel modülü: çizim bölümünden hemen önce
modul = r'''
// ---------------------------------------------------------------------
// DENEY 03A — KATMANLI HÜCRE
// Luna'nın hücre görseli (gorseller/islenmis/hucre-01.webp, 1254×1254)
// dosyanın içine gömülü; internet ve yan dosya gerekmez (K-004).
// ---------------------------------------------------------------------
const HUCRE = {
  veri: 'data:image/webp;base64,__B64__',
  boyut: 1254,
  merkez: [626.0, 620.5], yaricap: 618.2,   // görseldeki hücre çemberi
  hedef: [566.9, 592.8],                    // merkezdeki boşluk: yakınlaşma buraya iner
  hazir: false, seviyeler: new Map(),       // evren → [tam, 1/2, 1/4, ...]
};
let gorselAcik = new URLSearchParams(location.search).get('gorsel') !== '0';
const filtreVar = (() => { try { const c = document.createElement('canvas').getContext('2d');
  c.filter = 'hue-rotate(10deg)'; return c.filter === 'hue-rotate(10deg)'; } catch (e) { return false; } })();
const hucreResmi = new Image();
hucreResmi.onload = () => { HUCRE.hazir = true; };
hucreResmi.src = HUCRE.veri;

// Bir evren için görselin küçültülmüş kopyaları (mipmap). Her evrenin renk tonu
// farklı olduğu için görsel, başlangıç evrenine göre ton farkı kadar döndürülür.
function hucreSeviyeleri(evren) {
  const anahtar = KOK + ':' + evren;
  if (HUCRE.seviyeler.has(anahtar)) return HUCRE.seviyeler.get(anahtar);
  const t0 = performance.now();
  const fark = filtreVar ? ((evrenOzellik(evren).ton - evrenOzellik(0).ton) % 360 + 360) % 360 : 0;
  const liste = [];
  let kaynak = hucreResmi, boyut = HUCRE.boyut;
  while (boyut >= 48) {
    const c = document.createElement('canvas'); c.width = c.height = boyut;
    const g = c.getContext('2d');
    g.imageSmoothingQuality = 'high';
    if (liste.length === 0 && fark) g.filter = `hue-rotate(${fark}deg)`;
    g.drawImage(kaynak, 0, 0, boyut, boyut);
    liste.push(c); kaynak = c; boyut = Math.round(boyut / 2);
  }
  if (HUCRE.seviyeler.size > 4) HUCRE.seviyeler.clear();
  HUCRE.seviyeler.set(anahtar, liste);
  olcum.hazirlama = performance.now() - t0;
  return liste;
}

// Ölçüm: telefon performansı ve bulanıklık
const olcum = { fps: 60, buyutme: null, hazirlama: 0 };

function hucreGorselCiz(o, cx, cy, R) {
  const s = R / HUCRE.yaricap;                         // 1 görsel pikseli = s CSS pikseli
  const ox = cx - HUCRE.hedef[0] * s, oy = cy - HUCRE.hedef[1] * s;
  const sx0 = Math.max(0, -ox / s), sy0 = Math.max(0, -oy / s);
  const sx1 = Math.min(HUCRE.boyut, (W - ox) / s), sy1 = Math.min(HUCRE.boyut, (H - oy) / s);
  if (sx1 <= sx0 || sy1 <= sy0) return;
  const seviyeler = hucreSeviyeleri(o.evren);
  let k = 0;                                           // yeterince keskin en küçük kopya
  while (k + 1 < seviyeler.length && s * dpr * Math.pow(2, k + 1) <= 1.0) k++;
  const f = Math.pow(2, k), img = seviyeler[k];
  const kx0 = sx0 / f, ky0 = sy0 / f;
  const kw = Math.min(img.width - kx0, (sx1 - sx0) / f), kh = Math.min(img.height - ky0, (sy1 - sy0) / f);
  ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, kx0, ky0, kw, kh, ox + sx0 * s, oy + sy0 * s, kw * f * s, kh * f * s);
  olcum.buyutme = s * dpr;
}

'''.replace('__B64__', b64)
rep('// ---------------------------------------------------------------------\n// 3) ÇİZİM', modul + '// ---------------------------------------------------------------------\n// 3) ÇİZİM')
# hücre çizimi
rep("    case 'hucre': {\n",
    "    case 'hucre': {\n      if (gorselAcik && HUCRE.hazir) { hucreGorselCiz(o, cx, cy, R); break; }\n")
# düğme işleyicileri
rep("btn('btnTohum').onclick = () => {",
    """btn('btnGorsel').onclick = () => { gorselAcik = !gorselAcik;
  btn('btnGorsel').textContent = 'Görsel: ' + (gorselAcik ? 'açık' : 'kapalı');
  btn('btnGorsel').classList.toggle('aktif', gorselAcik); };
if (!gorselAcik) { btn('btnGorsel').textContent = 'Görsel: kapalı'; btn('btnGorsel').classList.remove('aktif'); }
btn('btnHucre').onclick = () => {      // bulunduğun döngünün hücresine (ekranı doldurduğu ana) atla
  const n = Math.floor(P / C); hedefP = P = n * C + (INSAN_E - (-4.7)) - 0.4; otomatikAyarla(0); };
btn('btnTohum').onclick = () => {""")
# ölçüm satırı güncelle: kare döngüsünde
rep("  bilgiGuncelle(gorunur);\n  requestAnimationFrame(kare);",
"""  bilgiGuncelle(gorunur);
  olcum.fps += ((dt > 0 ? 1 / dt : 60) - olcum.fps) * 0.05;
  const hucreGorunur = gorunur.some(g => g.o.tur === 'hucre') && gorselAcik;
  const satir = `${Math.round(olcum.fps)} kare/sn` + (hucreGorunur && olcum.buyutme
    ? ` · görsel büyütme ${olcum.buyutme < 1 ? '<1' : olcum.buyutme.toFixed(1)}× ` +
      (olcum.buyutme <= 2 ? '(keskin)' : olcum.buyutme <= 5 ? '(yumuşak)' : '(bulanık)') : '');
  if (satir !== olcum.satir) { olcum.satir = satir; btn('olcum').textContent = satir; }
  olcum.buyutme = null;
  requestAnimationFrame(kare);""")
rep("  tohumAyarla(t) { KOK = t; evrenOzellikCache.clear(); },",
    "  tohumAyarla(t) { KOK = t; evrenOzellikCache.clear(); },\n  olcum, HUCRE, filtreVar,")
open(sys.argv[1], 'w', encoding='utf-8').write(src)
