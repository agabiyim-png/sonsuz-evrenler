# Deney 03B: Hibrit hücre. 03A dosyasını alır, görselin üzerine kodla üretilen yaşayan katmanı ekler.
import sys
src = open('deneyler/03a-katmanli-hucre/index.html', encoding='utf-8').read()
def rep(old, new):
    global src
    assert src.count(old) == 1, (old[:60], src.count(old))
    src = src.replace(old, new)

rep('<title>Sonsuz Evrenler — Deney 03A: Katmanlı Hücre</title>',
    '<title>Sonsuz Evrenler — Deney 03B: Hibrit Hücre</title>')
rep('<b>Deney 03A — Katmanlı Hücre</b><br>"Hücre" durağında Luna\'nın görseli var. Alttaki <i>Görsel</i> düğmesiyle çirkin sürümle karşılaştır.<br>',
    '<b>Deney 03B — Hibrit Hücre</b><br>"🔬 Hücreye git"e bas ve yavaşça yakınlaş.<br>Alttaki düğme: Hibrit → Sadece görsel → Çirkin<br>')
rep('<button id="btnGorsel" class="aktif">Görsel: açık</button>', '<button id="btnGorsel" class="aktif">Mod: Hibrit</button>')

# mod düğmesi: 3 durum
rep("""btn('btnGorsel').onclick = () => { gorselAcik = !gorselAcik;
  btn('btnGorsel').textContent = 'Görsel: ' + (gorselAcik ? 'açık' : 'kapalı');
  btn('btnGorsel').classList.toggle('aktif', gorselAcik); };
if (!gorselAcik) { btn('btnGorsel').textContent = 'Görsel: kapalı'; btn('btnGorsel').classList.remove('aktif'); }""",
"""const MODLAR = ['Hibrit', 'Sadece görsel', 'Çirkin'];
function modYaz() { btn('btnGorsel').textContent = 'Mod: ' + MODLAR[mod];
  btn('btnGorsel').classList.toggle('aktif', mod === 0); }
btn('btnGorsel').onclick = () => { mod = (mod + 1) % 3; gorselAcik = mod < 2; modYaz(); };
modYaz();""")
rep("let gorselAcik = new URLSearchParams(location.search).get('gorsel') !== '0';",
    "let mod = Math.max(0, Math.min(2, parseInt(new URLSearchParams(location.search).get('mod') || '0', 10) || 0));\nlet gorselAcik = mod < 2;")

yasayan = r'''
// ---------------------------------------------------------------------
// DENEY 03B — YAŞAYAN KATMAN (hibrit yöntem)
// Görsel sanatsal zemini verir; kod, yakınlaştıkça ortaya çıkan ve
// titreşen yapıları üretir. Her şey hücrenin gerçek ölçeğinde (mikrometre)
// tanımlıdır ve tohumdan gelir: aynı yere dönünce aynı moleküller oradadır.
// Boyutlar yaklaşık: vezikül 50–200 nm, ribozom ~25 nm, protein 3–10 nm,
// mikrotübül ~25 nm kalınlık (bkz. defter/bilim.md). Hareket hızı temsilidir.
// ---------------------------------------------------------------------
const HUCRE_CAP_UM = Math.pow(10, -4.7) * 1e6;            // ≈ 20 µm
const BOSLUK_UM = { r: 2.0, yumusak: 1.6 };                // canlı katmanın yayıldığı alan (merkezden)
const PALET = {                                            // Luna'nın görselinden ölçülen renkler
  zemin: '#81a3b8',
  vezikul: ['#b26fc9', '#764493', '#6f8ebe', '#e1a360', '#b853b4'],
  ribozom: ['#f0a650', '#d85c26', '#e1a360'],
  protein: ['#6256b3', '#9b3c6e', '#b853b4', '#f0a650', '#5b7f9b', '#d85c26', '#98b9c5'],
  lif: ['#e1a360', '#6f8ebe'],
};
// Katmanlar: en büyükten en küçüğe. t = karo boyu (µm), adet = karo başına,
// s = boyut aralığı (µm), hiz = titreşim hızı.
const KATMANLAR = [
  { ad: 'vezikul', t: 1.2,   adet: 3, s: [0.05, 0.2],    hiz: 0.6, palet: 'vezikul', zar: true },
  { ad: 'ribozom', t: 0.25,  adet: 4, s: [0.02, 0.03],   hiz: 1.2, palet: 'ribozom' },
  { ad: 'protein', t: 0.06,  adet: 5, s: [0.003, 0.01],  hiz: 2.2, palet: 'protein' },
];
const LIF = { t: 3.0, adet: 1, kalinlik: 0.025 };          // mikrotübüller

// Ton döndürme (başka evrenlerde paleti görselle birlikte döndürmek için)
function tonDondur(hex, fark) {
  if (!fark) return hex;
  let r = parseInt(hex.slice(1, 3), 16) / 255, g = parseInt(hex.slice(3, 5), 16) / 255, b = parseInt(hex.slice(5, 7), 16) / 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2;
  let h = 0, s = 0;
  if (mx !== mn) { const d = mx - mn; s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
    h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; }
  return hsl(h + fark, Math.round(s * 100), Math.round(l * 100));
}
const paletCache = new Map();
function evrenPaleti(evren) {
  const anahtar = KOK + ':' + evren;
  if (paletCache.has(anahtar)) return paletCache.get(anahtar);
  const fark = filtreVar ? ((evrenOzellik(evren).ton - evrenOzellik(0).ton) % 360 + 360) % 360 : 0;
  const p = {};
  for (const k in PALET) p[k] = Array.isArray(PALET[k]) ? PALET[k].map(c => tonDondur(c, fark)) : tonDondur(PALET[k], fark);
  if (paletCache.size > 8) paletCache.clear();
  paletCache.set(anahtar, p);
  return p;
}

function yasayanKatmanCiz(o, cx, cy, R, zaman) {
  const taban = ctx.globalAlpha;
  const pxUm = (2 * R) / HUCRE_CAP_UM;                     // 1 µm kaç CSS pikseli
  const buyutme = (R / HUCRE.yaricap) * dpr;
  const pal = evrenPaleti(o.evren);
  const evTohum = nesneTohumu(o.evren, 9000);
  const maskeDis = BOSLUK_UM.r + BOSLUK_UM.yumusak;
  const maske = (x, y) => 1 - yumusak((Math.hypot(x, y) - BOSLUK_UM.r) / BOSLUK_UM.yumusak);

  // 1) Peçe: görsel bulanıklaştıkça boşluğu sakin bir sıvıya çevir
  const pece = 0.7 * yumusak((buyutme - 2.5) / 6);
  if (pece > 0.01) {
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, maskeDis * pxUm);
    g.addColorStop(0, pal.zemin); g.addColorStop(BOSLUK_UM.r / maskeDis, pal.zemin);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalAlpha = taban * pece; ctx.fillStyle = g;
    ctx.fillRect(Math.max(0, cx - maskeDis * pxUm), Math.max(0, cy - maskeDis * pxUm),
      Math.min(W, 2 * maskeDis * pxUm), Math.min(H, 2 * maskeDis * pxUm));
  }

  // Ekranda görünen dünya dikdörtgeni (µm, merkez = yakınlaşma noktası)
  const gx0 = Math.max(-maskeDis, -cx / pxUm), gx1 = Math.min(maskeDis, (W - cx) / pxUm);
  const gy0 = Math.max(-maskeDis, -cy / pxUm), gy1 = Math.min(maskeDis, (H - cy) / pxUm);
  let cizilen = 0;

  // 2) Mikrotübüller: boşluğu kesen uzun, ince, hafifçe dalgalanan çizgiler
  {
    const kalPx = LIF.kalinlik * pxUm;
    const a = yumusak((kalPx - 0.4) / 1.2) * 0.55;
    if (a > 0.01) {
      ctx.lineCap = 'round';
      for (let i = Math.floor(gx0 / LIF.t) - 1; i <= Math.floor(gx1 / LIF.t) + 1; i++)
        for (let j = Math.floor(gy0 / LIF.t) - 1; j <= Math.floor(gy1 / LIF.t) + 1; j++) {
          const r = rastgeleUretec(karistir(evTohum ^ 0x11F, i * 7919 + j * 104729));
          const x = (i + r()) * LIF.t, y = (j + r()) * LIF.t, aci = r() * Math.PI;
          const m = maske(x, y); if (m <= 0.02) continue;
          const L = LIF.t * (0.8 + r() * 0.7), dx = Math.cos(aci) * L / 2, dy = Math.sin(aci) * L / 2;
          const bukul = Math.sin(zaman * 0.4 + r() * 6) * L * 0.04;
          ctx.globalAlpha = taban * a * m;
          ctx.strokeStyle = pal.lif[Math.floor(r() * pal.lif.length)];
          ctx.lineWidth = Math.max(0.6, kalPx);
          ctx.beginPath();
          ctx.moveTo(cx + (x - dx) * pxUm, cy + (y - dy) * pxUm);
          const nx = -dy / (L / 2), ny = dx / (L / 2);        // çizgiye dik yön
          ctx.quadraticCurveTo(cx + (x + nx * bukul) * pxUm, cy + (y + ny * bukul) * pxUm,
                               cx + (x + dx) * pxUm, cy + (y + dy) * pxUm);
          ctx.stroke(); cizilen++;
        }
    }
  }

  // 3) Parçacık katmanları
  for (const K of KATMANLAR) {
    const ortPx = (K.s[0] + K.s[1]) / 2 * pxUm;
    const a = yumusak((ortPx - 1.2) / 2.5);                // yeterince büyüyünce belirir
    if (a <= 0.01) continue;
    const i0 = Math.floor(gx0 / K.t), i1 = Math.floor(gx1 / K.t), j0 = Math.floor(gy0 / K.t), j1 = Math.floor(gy1 / K.t);
    if ((i1 - i0 + 1) * (j1 - j0 + 1) * K.adet > 4000) continue;   // bütçe: telefonu boğma
    const renkler = pal[K.palet];
    for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
      const r = rastgeleUretec(karistir(evTohum ^ (K.t * 1e6 | 0), i * 7919 + j * 104729));
      for (let k = 0; k < K.adet; k++) {
        let x = (i + r()) * K.t, y = (j + r()) * K.t;
        const m = maske(x, y); const s = K.s[0] + r() * (K.s[1] - K.s[0]);
        const f1 = r() * 6.283, f2 = r() * 6.283, renk = renkler[Math.floor(r() * renkler.length)];
        if (m <= 0.02) continue;
        // Brown hareketi (temsili): küçük olan daha hızlı ve daha çok titrer
        const w = K.hiz * (0.7 + 0.6 * ((f1 * 13) % 1));
        x += s * 0.6 * (Math.sin(zaman * w + f1) + 0.5 * Math.sin(zaman * w * 2.3 + f2));
        y += s * 0.6 * (Math.cos(zaman * w * 0.9 + f2) + 0.5 * Math.sin(zaman * w * 1.7 + f1));
        const px = cx + x * pxUm, py = cy + y * pxUm, rp = s * pxUm / 2;
        if (px < -rp || px > W + rp || py < -rp || py > H + rp) continue;
        ctx.globalAlpha = taban * a * m;
        ctx.fillStyle = renk;
        if (rp < 1.5) ctx.fillRect(px - rp, py - rp, rp * 2, rp * 2);
        else {
          ctx.beginPath(); ctx.arc(px, py, rp, 0, 6.2832); ctx.fill();
          if (K.zar && rp > 4) {                            // veziküllerin zarı
            ctx.globalAlpha = taban * a * m * 0.8; ctx.strokeStyle = 'rgba(255,255,255,0.55)';
            ctx.lineWidth = Math.max(1, rp * 0.08); ctx.stroke();
          }
        }
        cizilen++;
      }
    }
  }
  ctx.globalAlpha = taban;
  olcum.parcacik = cizilen;
}

'''
rep('// Ölçüm: telefon performansı ve bulanıklık', yasayan + '// Ölçüm: telefon performansı ve bulanıklık')
rep("      if (gorselAcik && HUCRE.hazir) { hucreGorselCiz(o, cx, cy, R); break; }",
    "      if (gorselAcik && HUCRE.hazir) { hucreGorselCiz(o, cx, cy, R);\n        if (mod === 0) yasayanKatmanCiz(o, cx, cy, R, zaman); break; }")
rep("(olcum.buyutme <= 2 ? '(keskin)' : olcum.buyutme <= 5 ? '(yumuşak)' : '(bulanık)') : '');",
    "(olcum.buyutme <= 2 ? '(keskin)' : olcum.buyutme <= 5 ? '(yumuşak)' : '(bulanık)') +\n      (mod === 0 && olcum.parcacik ? ` · ${olcum.parcacik} canlı yapı` : '') : '');\n  olcum.parcacik = 0;")
rep("  olcum, HUCRE, filtreVar,", "  olcum, HUCRE, filtreVar, modAyarla(m) { mod = m; gorselAcik = m < 2; modYaz(); },")
open(sys.argv[1], 'w', encoding='utf-8').write(src)
