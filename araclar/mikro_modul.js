
// =====================================================================
// MİKRO DÜNYA V1 (Deney 04)
// Görseller (Luna): sanatsal zemin ve parçaların görünüşü.
// Kod (İhtiyar Kurt): hareket, ölçeğe göre beliren yapılar, geçişler,
// atom ve altı (bu ölçeklerde gerçek bir "görüntü" yoktur, B-101).
// Bütün dünya, yakınlaşma yolunun merkezine göre nanometre (nm) cinsinden
// tanımlıdır; aynı yere dönünce aynı moleküller oradadır (tohum sistemi).
// =====================================================================
const MIKRO_VERI = __MIKRO_VERI__;
const GORSEL = {};
for (const ad in MIKRO_VERI) {
  const g = MIKRO_VERI[ad];
  g.boyut = g.boyut || 1254; g.hazir = false; g.img = null;
  GORSEL[ad] = g;
}
// Görseller gerektiğinde yüklenir (yayın sürümünde ayrı dosyalar); açılıştan sonra hepsi sırayla arkadan yüklenir
function hazir(ad) {
  const g = GORSEL[ad];
  if (!g.img) { g.img = new Image(); g.img.onload = () => { g.hazir = true; }; g.img.src = g.veri; }
  return g.hazir;
}
(function arkaYukle() {
  const sira = Object.keys(GORSEL); let i = 0;
  const sonraki = () => { while (i < sira.length && GORSEL[sira[i]].img) i++; if (i >= sira.length) return;
    const ad = sira[i++]; hazir(ad); GORSEL[ad].img.addEventListener('load', sonraki); GORSEL[ad].img.addEventListener('error', sonraki); };
  setTimeout(sonraki, 1500);
})();
// Mod: 0 = Canlı (görsel + kod), 1 = Sadece görseller, 2 = Çirkin iskelet
let mod = Math.max(0, Math.min(2, parseInt(new URLSearchParams(location.search).get('mod') || '0', 10) || 0));
const filtreVar = (() => { try { const c = document.createElement('canvas').getContext('2d');
  c.filter = 'hue-rotate(10deg)'; return c.filter === 'hue-rotate(10deg)'; } catch (e) { return false; } })();
const olcum = { fps: 60, buyutme: 0, parcacik: 0, satir: '', parca: 0, kare: 0 };
const PARCA_BUTCE = 450;   // karede en fazla bu kadar parça görseli; fazlası renkli nokta olarak çizilir

// --- Renk yardımcıları ------------------------------------------------
function tonFarki(evren) {
  if (!filtreVar) return 0;
  return Math.round(((evrenOzellik(evren).ton - evrenOzellik(0).ton) % 360 + 360) % 360);
}
function hexHsl(hex) {
  const r = parseInt(hex.slice(1, 3), 16) / 255, g = parseInt(hex.slice(3, 5), 16) / 255, b = parseInt(hex.slice(5, 7), 16) / 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2;
  let h = 0, s = 0;
  if (mx !== mn) { const d = mx - mn; s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
    h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; }
  return [h, s * 100, l * 100];
}
const renkCache = new Map();
function renkDondur(hex, fark, a = 1) {
  const k = hex + fark + ':' + a;
  let v = renkCache.get(k);
  if (!v) { const [h, s, l] = hexHsl(hex); v = hsl(h + fark, s | 0, l | 0, a);
    if (renkCache.size > 2000) renkCache.clear(); renkCache.set(k, v); }
  return v;
}

// Derinliğe göre ortamın (sıvının) rengi: sitoplazma → matriks → moleküler karanlık
const ORTAM_DURAK = [[-4.9, [129, 163, 184]], [-6.2, [127, 182, 189]], [-7.6, [62, 118, 130]],
  [-8.6, [31, 68, 80]], [-10, [13, 29, 42]], [-12, [5, 8, 14]]];
let ORTAM = [0, 0, 0], ORTAM_FARK = 0;
function ortamGuncelle() {
  const k = konumBilgisi(P);
  let c = ORTAM_DURAK[ORTAM_DURAK.length - 1][1];
  if (k.kopru) c = [4, 5, 10];
  else if (k.e != null && k.e > 1) c = [4, 6, 13];                   // uzay
  else if (k.e != null) {
    if (k.e >= ORTAM_DURAK[0][0]) c = ORTAM_DURAK[0][1];
    else for (let i = 0; i + 1 < ORTAM_DURAK.length; i++) {
      const [e0, c0] = ORTAM_DURAK[i], [e1, c1] = ORTAM_DURAK[i + 1];
      if (k.e <= e0 && k.e >= e1) { const t = (e0 - k.e) / (e0 - e1); c = c0.map((v, j) => v + (c1[j] - v) * t); break; }
    }
  }
  ORTAM = c; ORTAM_FARK = tonFarki(k.evren);
}
const ortamRenk = (a = 1) => renkDondur('#' + ORTAM.map(v => (v | 0).toString(16).padStart(2, '0')).join(''), ORTAM_FARK, a);

// --- Görsellerin küçültülmüş ve renk döndürülmüş kopyaları (mipmap) -------
const seviyeCache = new Map();
function seviyeler(ad, evren) {
  const fark = tonFarki(evren), anahtar = ad + ':' + fark;
  let liste = seviyeCache.get(anahtar);
  if (liste) return liste;
  const g = GORSEL[ad];
  liste = [];
  let kaynak = g.img, boyut = g.img.width;
  if (fark) {
    const c = document.createElement('canvas'); c.width = c.height = boyut;
    const x = c.getContext('2d'); x.filter = `hue-rotate(${fark}deg)`; x.drawImage(g.img, 0, 0);
    kaynak = c;
  }
  liste.push(kaynak);
  while (boyut >= 96) {
    boyut = Math.round(boyut / 2);
    const c = document.createElement('canvas'); c.width = c.height = boyut;
    const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(kaynak, 0, 0, boyut, boyut);
    liste.push(c); kaynak = c;
  }
  if (seviyeCache.size >= 12) seviyeCache.delete(seviyeCache.keys().next().value);
  seviyeCache.set(anahtar, liste);
  return liste;
}
// fizikselPiksel: 1 kaynak pikselinin ekranda kaç fiziksel piksel olduğu
function seviyeSec(liste, fizikselPiksel) {
  let k = 0;
  while (k + 1 < liste.length && fizikselPiksel * Math.pow(2, k + 1) <= 1.0) k++;
  return k;
}

// Ana görseli çiz: görseldeki "hedef" noktası ekranın merkezine gelir
function gorselCiz(ad, evren, cx, cy, R, don) {
  const g = GORSEL[ad];
  if (!hazir(ad)) return false;
  const s = R / g.yaricap;
  if (don && (don.aci || don.ayna)) {                  // tohumla döndürülmüş / aynalanmış görsel (hedef noktası etrafında)
    const yar = (DIAG / 2) / s;
    const sx0 = Math.max(0, g.hedef[0] - yar), sy0 = Math.max(0, g.hedef[1] - yar);
    const sx1 = Math.min(g.boyut, g.hedef[0] + yar), sy1 = Math.min(g.boyut, g.hedef[1] + yar);
    if (sx1 <= sx0 || sy1 <= sy0) return true;
    const liste = seviyeler(ad, evren), k = seviyeSec(liste, s * dpr), f = Math.pow(2, k), img = liste[k];
    const c = Math.cos(don.aci), n = Math.sin(don.aci), m = don.ayna ? -1 : 1;
    ctx.setTransform(dpr * c * m, dpr * n * m, -dpr * n, dpr * c, dpr * cx, dpr * cy);
    ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, sx0 / f, sy0 / f, Math.min(img.width - sx0 / f, (sx1 - sx0) / f), Math.min(img.height - sy0 / f, (sy1 - sy0) / f),
      (sx0 - g.hedef[0]) * s, (sy0 - g.hedef[1]) * s, (sx1 - sx0) * s, (sy1 - sy0) * s);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    olcum.buyutme = s * dpr;
    return true;
  }
  const ox = cx - g.hedef[0] * s, oy = cy - g.hedef[1] * s;
  const sx0 = Math.max(0, -ox / s), sy0 = Math.max(0, -oy / s);
  const sx1 = Math.min(g.boyut, (W - ox) / s), sy1 = Math.min(g.boyut, (H - oy) / s);
  if (sx1 <= sx0 || sy1 <= sy0) return true;
  const liste = seviyeler(ad, evren), k = seviyeSec(liste, s * dpr), f = Math.pow(2, k), img = liste[k];
  const kx0 = sx0 / f, ky0 = sy0 / f;
  const kw = Math.min(img.width - kx0, (sx1 - sx0) / f), kh = Math.min(img.height - ky0, (sy1 - sy0) / f);
  ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, kx0, ky0, kw, kh, ox + sx0 * s, oy + sy0 * s, kw * f * s, kh * f * s);
  olcum.buyutme = s * dpr;
  return true;
}

// Ortamın rengiyle, kenarı yumuşak bir disk (görsel bulanıklaşınca "peçe", ya da zemin)
function ortamDisk(cx, cy, rPx, yPx, alfa) {
  if (alfa <= 0.01) return;
  const dis = rPx + yPx;
  if (rPx >= DIAG / 2) {                                 // ekranı tamamen kaplıyor: düz boya (çok daha ucuz)
    const a0 = ctx.globalAlpha; ctx.globalAlpha = a0 * alfa; ctx.fillStyle = ortamRenk(1);
    ctx.fillRect(0, 0, W, H); ctx.globalAlpha = a0; return;
  }
  const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, dis);
  g.addColorStop(0, ortamRenk(1)); g.addColorStop(rPx / dis, ortamRenk(1)); g.addColorStop(1, ortamRenk(0));
  const a0 = ctx.globalAlpha; ctx.globalAlpha = a0 * alfa; ctx.fillStyle = g;
  ctx.fillRect(Math.max(0, cx - dis), Math.max(0, cy - dis), Math.min(W, 2 * dis), Math.min(H, 2 * dis));
  ctx.globalAlpha = a0;
}

// --- Canlı katmanlar --------------------------------------------------
// t: karo boyu (nm), adet: karo başına, s: boyut aralığı (nm), hiz: titreşim.
// sayfa/idx: Luna'nın parça sayfasındaki hangi parçalar. Boyutlar yaklaşık (defter/bilim.md).
// Yıldız renkleri: sıcaktan (mavi-beyaz) soğuğa (turuncu)
const YILDIZ_RENK = ['#9bb0ff', '#aabfff', '#cad7ff', '#f8f7ff', '#fff4ea', '#ffd2a1', '#ffcc6f'];
const P_HUCRE = 'parca_hucre', P_MATRIKS = 'parca_matriks', P_MOLEKUL = 'parca_molekul';
const KATMAN = {
  cyt_buyuk:    { t: 1200, adet: 2, s: [60, 220], hiz: 0.5, sayfa: P_HUCRE, idx: [0, 5, 9, 15, 3, 12, 2, 13], tohum: 11 },  // veziküller, lipid damlaları, polizomlar
  cyt_kompleks: { t: 300,  adet: 3, s: [20, 40],  hiz: 0.9, sayfa: P_HUCRE, idx: [1, 4, 6, 7, 8, 10, 11, 14], tohum: 12 }, // protein kompleksleri
  cyt_ribozom:  { t: 200,  adet: 3, s: [22, 28],  hiz: 1.0, sayfa: P_MATRIKS, idx: [0, 5], tohum: 13 },                       // ribozomlar (~25 nm)
  mat_buyuk:    { t: 90,   adet: 1, s: [30, 60],  hiz: 0.6, sayfa: P_MATRIKS, idx: [6, 3, 14, 6], tohum: 21 },                // granüller, mtDNA halkaları
  mat_kompleks: { t: 40,   adet: 2, s: [10, 25],  hiz: 1.1, sayfa: P_MATRIKS, idx: [0, 1, 2, 4, 5, 7, 8, 9, 10, 11, 15, 16], tohum: 22 },
  protein:      { t: 50,   adet: 4, s: [3, 10],   hiz: 1.8, sayfa: P_MOLEKUL, idx: null, tohum: 31 },                        // tekil proteinler
  protein_yakin:{ t: 12,   adet: 1, s: [3, 10],   hiz: 1.8, sayfa: P_MOLEKUL, idx: null, tohum: 32 },
  metabolit:    { t: 4,    adet: 4, s: [0.6, 1.2], hiz: 3.0, renk: ['#f0a650', '#98b9c5', '#b853b4', '#e1a360', '#6f8ebe'], tohum: 41 },
  iyon:         { t: 1.6,  adet: 1, s: [0.2, 0.36], hiz: 3.5, renk: ['#b58cff', '#7fe0c0', '#ffd27a'], tohum: 42 },
  su:           { t: 0.42, adet: 1, s: [0.28, 0.28], hiz: 4.0, su: true, tohum: 43 },                                         // su molekülü ~0,28 nm
  lif:          { t: 3000, adet: 1, s: [25, 25],   lif: true, tohum: 51 },                                                    // mikrotübül ~25 nm kalınlık
};
// Duraklar: hangi görsel, nereye bakılır, hangi canlı katmanlar (on: görselin üstünde, arka: altında)
const DURAK = {
  doku:    { gorsel: 'doku' },
  hucre:   { gorsel: 'hucre', belirme: [-0.6, 0.4],
             on: { maske: [2000, 1600], katmanlar: ['lif', 'cyt_buyuk', 'cyt_kompleks', 'cyt_ribozom', 'protein'], pece: [2.5, 6] } },
  organel: { gorsel: 'mitokondri',
             on: { maske: [70, 90], katmanlar: ['mat_buyuk', 'mat_kompleks', 'protein', 'metabolit'], pece: [2, 5] } },
  ribozom: { gorsel: 'ribozom',
             arka: { maske: [60, 60], katmanlar: ['mat_buyuk', 'mat_kompleks', 'protein', 'metabolit'], zemin: [-1.0, 0.7] } },
  protein: { gorsel: 'protein',
             arka: { maske: [6, 6], katmanlar: ['mat_kompleks', 'protein', 'protein_yakin', 'metabolit', 'iyon', 'su'], zemin: [-0.8, 0.6] },
             on: { maske: [0.3, 0.3], katmanlar: [], pece: [2, 5] } },
};

const sayfaRenk = new Map();
function canliKatman(B, o, cx, cy, R, zaman, gorselBuyutme) {
  const nmPx = 2 * R / (Math.pow(10, o.e) / (B.birim || 1e-9));   // 1 birim (nm ya da ışık yılı) kaç CSS pikseli
  const [mR, mY] = B.maske, mD = mR + mY;
  const taban = ctx.globalAlpha;
  const d = Math.log10(R / (DIAG / 2));
  if (B.zemin) ortamDisk(cx, cy, mR * nmPx, mY * nmPx, yumusak((d - B.zemin[0]) / B.zemin[1]));
  if (B.isilti) { const a1 = ctx.globalAlpha; ctx.globalAlpha = a1 * B.isilti[1]; ctx.fillStyle = renkDondur(B.isilti[0], tonFarki(o.evren)); ctx.fillRect(0, 0, W, H); ctx.globalAlpha = a1; }
  if (B.pece) ortamDisk(cx, cy, mR * nmPx, mY * nmPx, 0.8 * yumusak((gorselBuyutme - B.pece[0]) / B.pece[1]));
  if (mod !== 0 || !B.katmanlar.length) return;
  const gx0 = Math.max(-mD, -cx / nmPx), gx1 = Math.min(mD, (W - cx) / nmPx);
  const gy0 = Math.max(-mD, -cy / nmPx), gy1 = Math.min(mD, (H - cy) / nmPx);
  if (gx1 <= gx0 || gy1 <= gy0) return;
  const evT = evrenTohumu(o.evren), fark = tonFarki(o.evren);
  const yogunluk = o.evren === 0 ? 1 : 0.45 + 0.55 * rastgeleUretec(karistir(evT, 0xD0))();   // her evrenin kendi kalabalığı
  const maske = (x, y) => 1 - yumusak((Math.hypot(x, y) - mR) / mY);
  let cizilen = 0;

  for (const ad of B.katmanlar) {
    const K = KATMAN[ad];
    const ortPx = K.yildiz ? 0 : (K.s[0] + K.s[1]) / 2 * nmPx;
    // yeterince büyüyünce belirir, ekrana sığmayacak kadar büyüyünce söner
    // (parça görselleri yarım çözünürlükte: ekranın ~%15'inden büyükken bulanıklaşır, o yüzden söner)
    const a = K.yildiz ? yumusak((K.t * nmPx - 8) / 24)              // yıldızlar nokta: karolar yeterince açılınca belirir
      : yumusak((ortPx - 1.2) / 2.5) * (1 - yumusak((ortPx - DIAG * 0.08) / (DIAG * 0.08)));
    if (a <= 0.01) continue;
    const i0 = Math.floor(gx0 / K.t), i1 = Math.floor(gx1 / K.t), j0 = Math.floor(gy0 / K.t), j1 = Math.floor(gy1 / K.t);
    const karo = (i1 - i0 + 1) * (j1 - j0 + 1);
    let adetSinir = K.adet;                                          // telefonu boğma: bütçeyi aşan katman seyreltilir ya da atlanır
    if (karo * K.adet > 1800) { if (!K.yildiz || karo > 1800) continue; adetSinir = Math.max(1, Math.floor(1800 / karo)); }
    const sayfa = K.sayfa && hazir(K.sayfa) ? seviyeler(K.sayfa, o.evren) : null;
    const sm = K.sayfa ? MIKRO_VERI[K.sayfa] : null;
    const idxler = K.idx || (sm ? sm.parcalar.map((_, i) => i) : null);

    if (K.lif) {                                                   // mikrotübüller
      const kalPx = K.s[0] * nmPx;
      ctx.lineCap = 'round'; ctx.lineWidth = Math.max(0.6, kalPx);
      for (let i = i0 - 1; i <= i1 + 1; i++) for (let j = j0 - 1; j <= j1 + 1; j++) {
        const r = rastgeleUretec(karistir(evT ^ K.tohum, i * 7919 + j * 104729));
        const x = (i + r()) * K.t, y = (j + r()) * K.t, aci = r() * Math.PI, L = K.t * (0.8 + r() * 0.7), f = r() * 6;
        const m = maske(x, y); if (m <= 0.02) continue;
        const dx = Math.cos(aci) * L / 2, dy = Math.sin(aci) * L / 2, buk = Math.sin(zaman * 0.4 + f) * L * 0.04;
        ctx.globalAlpha = taban * a * m * 0.55;
        ctx.strokeStyle = renkDondur(f > 3 ? '#e1a360' : '#6f8ebe', fark);
        ctx.beginPath(); ctx.moveTo(cx + (x - dx) * nmPx, cy + (y - dy) * nmPx);
        ctx.quadraticCurveTo(cx + (x - dy / L * 2 * buk) * nmPx, cy + (y + dx / L * 2 * buk) * nmPx,
          cx + (x + dx) * nmPx, cy + (y + dy) * nmPx);
        ctx.stroke(); cizilen++;
      }
      continue;
    }

    for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
      const r = rastgeleUretec(karistir(evT ^ K.tohum, i * 7919 + j * 104729));
      for (let k = 0; k < K.adet; k++) {
        let x = (i + r()) * K.t, y = (j + r()) * K.t;
        const s = K.yildiz ? 0 : K.s[0] + r() * (K.s[1] - K.s[0]), f1 = r() * 6.283, f2 = r() * 6.283, sec = r(), aci0 = r() * 6.283, kal = r();
        const m = maske(x, y); if (m <= 0.02 || k >= adetSinir) continue;
        if (K.yogun && kal > yogunluk) continue;
        if (K.yildiz) {                                   // yıldız: çözümlenemeyen ışık noktası, hafifçe parıldar
          const su = K.suzul || 0;                        // süzülen ışık tozu: yavaşça salınır
          const px = cx + (x + su * Math.sin(zaman * 0.23 + f1)) * nmPx, py = cy + (y + su * Math.cos(zaman * 0.19 + f2)) * nmPx;
          if (px < 0 || px > W || py < 0 || py > H) continue;
          const boy = sec > 0.97 ? 2.6 : sec > 0.8 ? 1.7 : 1.1;
          ctx.globalAlpha = taban * a * m * (0.65 + 0.35 * Math.sin(zaman * (1.5 + kal * 3) + f1));
          const yr = K.renkler || YILDIZ_RENK; ctx.fillStyle = renkDondur(yr[Math.floor(f2 / 6.2832 * yr.length)], fark);
          ctx.fillRect(px - boy / 2, py - boy / 2, boy, boy);
          if (sec > 0.992) { ctx.fillRect(px - 5, py - 0.4, 10, 0.8); ctx.fillRect(px - 0.4, py - 5, 0.8, 10); }
          cizilen++; continue;
        }
        // Brown hareketi (temsili, yavaşlatılmış): atalet yok, küçük olan daha hızlı titrer (B-105)
        const w = K.hiz * (0.7 + 0.6 * sec);
        x += s * 0.5 * (Math.sin(zaman * w + f1) + 0.5 * Math.sin(zaman * w * 2.3 + f2));
        y += s * 0.5 * (Math.cos(zaman * w * 0.9 + f2) + 0.5 * Math.sin(zaman * w * 1.7 + f1));
        const aci = aci0 + 0.4 * Math.sin(zaman * w * 0.3 + f2);
        const px = cx + x * nmPx, py = cy + y * nmPx, rp = s * nmPx / 2;
        if (px < -rp || px > W + rp || py < -rp || py > H + rp) continue;
        ctx.globalAlpha = taban * a * m;
        cizilen++;
        if (K.su) { suCiz(px, py, rp, aci); continue; }
        if (sayfa) {
          const idx = idxler[Math.floor(sec * idxler.length)];
          if (rp >= 3 && (olcum.parca < PARCA_BUTCE || rp > 14)) { olcum.parca++; parcaCiz(sayfa, sm, idx, px, py, rp * 2, aci); continue; }
          ctx.fillStyle = renkDondur(sm.renkler[idx], fark);
        } else ctx.fillStyle = renkDondur(K.renk[Math.floor(sec * K.renk.length)], fark);
        if (rp < 2.5) ctx.fillRect(px - rp, py - rp, rp * 2, rp * 2);
        else { ctx.beginPath(); ctx.arc(px, py, rp, 0, 6.2832); ctx.fill(); }
      }
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  ctx.globalAlpha = taban;
  olcum.parcacik += cizilen;
}

// Parça sayfasından tek bir parça (dönmüş olarak)
function parcaCiz(liste, sm, idx, px, py, cap, aci) {
  const [sx, sy, sw, sh] = sm.parcalar[idx];
  const s = cap / Math.max(sw, sh);                     // 1 tam çözünürlük pikseli = s CSS pikseli
  const k = seviyeSec(liste, s / sm.olcek * dpr), sc = sm.olcek / Math.pow(2, k);
  const c = Math.cos(aci), n = Math.sin(aci);
  ctx.setTransform(dpr * c, dpr * n, -dpr * n, dpr * c, dpr * px, dpr * py);
  ctx.drawImage(liste[k], sx * sc, sy * sc, sw * sc, sh * sc, -sw * s / 2, -sh * s / 2, sw * s, sh * s);
}

// Su molekülü: bir oksijen, iki hidrojen, aralarında ~104,5°
function suCiz(px, py, rp, aci) {
  if (rp < 1.5) { ctx.fillStyle = '#c98a8a'; ctx.fillRect(px - rp, py - rp, rp * 2, rp * 2); return; }
  const yari = 0.912;                                   // 104,5° / 2 (radyan)
  ctx.fillStyle = '#f2f2f2';
  for (const isaret of [-1, 1]) {
    const t = aci + isaret * yari;
    ctx.beginPath(); ctx.arc(px + Math.cos(t) * rp * 0.62, py + Math.sin(t) * rp * 0.62, rp * 0.38, 0, 6.2832); ctx.fill();
  }
  ctx.fillStyle = '#e0605a';
  ctx.beginPath(); ctx.arc(px, py, rp * 0.58, 0, 6.2832); ctx.fill();
}

// --- Atom ve altı: tamamen kod ---------------------------------------
function zeminRampa(cx, cy, R) {                         // durak ekranı doldururken arka planı devral
  const d = Math.log10(R / (DIAG / 2));
  ortamDisk(cx, cy, R * 1.6, R * 1.4, yumusak((d + 0.45) / 0.45));
}
function atomCiz(o, cx, cy, R, zaman) {
  zeminRampa(cx, cy, R);
  const h = evrenOzellik(o.evren).ton;
  const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.1);
  g.addColorStop(0, hsl(h + 195, 80, 75, 0.22)); g.addColorStop(1, hsl(h + 195, 80, 60, 0));
  ctx.fillStyle = g; ctx.fillRect(Math.max(0, cx - R * 1.1), Math.max(0, cy - R * 1.1), Math.min(W, R * 2.2), Math.min(H, R * 2.2));
  if (R < 6) return;
  // Olasılık bulutu: elektronun "yörüngesi" yok; her an başka bir yerde bulunabilir (B-102).
  // Noktalar her karede yeniden örneklenir: bir yol değil, olasılığın kendisi.
  const r = rastgeleUretec(karistir(evrenTohumu(o.evren), Math.floor(zaman * 24)));
  const N = Math.min(900, Math.max(60, R * 1.5)) | 0, a0 = R * 0.28, boy = Math.max(1, Math.min(3, R * 0.006));
  ctx.fillStyle = hsl(h + 190, 90, 82, 0.75);
  for (let i = 0; i < N; i++) {
    const rr = -(a0 / 2) * Math.log(r() * r() * r() + 1e-12), t = r() * 6.2832;
    const x = cx + Math.cos(t) * rr, y = cy + Math.sin(t) * rr;
    if (x < 0 || x > W || y < 0 || y > H) continue;
    ctx.fillRect(x - boy / 2, y - boy / 2, boy, boy);
  }
  olcum.parcacik += N;
}
function boslukCiz(o, cx, cy, R, zaman) {                 // atomun içi: çoğunlukla boşluk
  zeminRampa(cx, cy, R);
  const h = evrenOzellik(o.evren).ton;
  const r = rastgeleUretec(karistir(evrenTohumu(o.evren) ^ 77, Math.floor(zaman * 12)));
  ctx.fillStyle = hsl(h + 190, 80, 80, 0.35);
  for (let i = 0; i < 30; i++) {
    const x = cx + (r() - 0.5) * Math.min(R * 2, W * 1.2), y = cy + (r() - 0.5) * Math.min(R * 2, H * 1.2);
    const b = Math.max(1, Math.min(R * 0.04, 12));
    ctx.beginPath(); ctx.arc(x, y, b, 0, 6.2832); ctx.fill();
  }
}
// Karbon-12 çekirdeği: 6 proton, 6 nötron (dizilim temsilidir)
const CEKIRDEK = [[0, 0, 1], [0.3, 0.05, 0], [-0.22, 0.22, 0], [-0.12, -0.3, 1], [0.2, -0.28, 0], [0.32, 0.3, 1],
  [-0.38, -0.05, 0], [0.05, 0.4, 1], [-0.32, -0.38, 1], [0.48, -0.12, 0], [-0.1, 0.12, 0], [0.12, -0.1, 1]];
function cekirdekCiz(o, cx, cy, R, zaman) {
  zeminRampa(cx, cy, R);
  if (R < 3) { daire(cx, cy, Math.max(1, R * 0.6), hsl(10, 60, 60)); return; }
  const rn = R * 0.17;
  const sirali = CEKIRDEK.map((n, i) => [n, i]).slice(1).sort((a, b) => a[0][1] - b[0][1]).concat([[CEKIRDEK[0], 0]]);
  for (const [[x, y, p], i] of sirali) {
    const j = i === 0 ? 0.01 : 0.035;                   // merkezdeki proton yerinde kalır (yol oradan geçiyor)
    const nx = cx + (x + j * Math.sin(zaman * 3.1 + i * 1.7)) * R, ny = cy + (y + j * Math.cos(zaman * 2.7 + i * 2.3)) * R;
    const g = ctx.createRadialGradient(nx - rn * 0.35, ny - rn * 0.35, rn * 0.1, nx, ny, rn);
    if (p) { g.addColorStop(0, hsl(10, 90, 80)); g.addColorStop(1, hsl(5, 70, 40)); }
    else { g.addColorStop(0, hsl(215, 25, 85)); g.addColorStop(1, hsl(220, 20, 40)); }
    daire(nx, ny, rn, g);
  }
}
// Proton: üç değerlik kuarkı, aralarında gluon alanı, kısa ömürlü kuark–antikuark çiftleri.
// Renkler kuarkların "renk yükü" kuralını temsil eder; kuarkların gerçek bir rengi yoktur.
function dalgaliCizgi(x1, y1, x2, y2, genlik, faz) {
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L;
  ctx.beginPath(); ctx.moveTo(x1, y1);
  for (let k = 1; k <= 16; k++) { const t = k / 16, w = Math.sin(t * 6.2832 * 3 + faz) * genlik * Math.sin(t * Math.PI);
    ctx.lineTo(x1 + dx * t + nx * w, y1 + dy * t + ny * w); }
  ctx.stroke();
}
function protonCiz(o, cx, cy, R, zaman) {
  zeminRampa(cx, cy, R);
  const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R);
  g.addColorStop(0, hsl(10, 70, 45, 0.45)); g.addColorStop(0.8, hsl(5, 70, 35, 0.25)); g.addColorStop(1, hsl(5, 70, 30, 0));
  daire(cx, cy, R, g);
  if (R < 8) return;
  const q = [0, 1, 2].map(i => { const t = i * 2.094 + 1.57 + 0.3 * Math.sin(zaman * 0.9 + i * 2);
    const u = R * (0.42 + 0.08 * Math.sin(zaman * 1.3 + i * 4));
    return [cx + Math.cos(t) * u, cy - Math.sin(t) * u]; });
  ctx.lineWidth = Math.max(1, R * 0.012);
  for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) {
    ctx.strokeStyle = hsl(50, 90, 75, 0.35 + 0.25 * Math.sin(zaman * 7 + i + j));
    dalgaliCizgi(q[i][0], q[i][1], q[j][0], q[j][1], R * 0.035, zaman * 6 + i * 2);
  }
  const r = rastgeleUretec(karistir(evrenTohumu(o.evren) ^ 99, Math.floor(zaman * 5)));
  for (let k = 0; k < 10; k++) {                        // kuark–antikuark çiftleri: doğar ve kaybolur
    const t = r() * 6.2832, u = R * Math.sqrt(r()) * 0.85, x = cx + Math.cos(t) * u, y = cy + Math.sin(t) * u, a = r() * 6.28;
    const b = R * 0.04, sx = Math.cos(a) * b, sy = Math.sin(a) * b;
    daire(x - sx, y - sy, Math.max(1, R * 0.012), hsl(r() * 360, 60, 80, 0.6));
    daire(x + sx, y + sy, Math.max(1, R * 0.012), hsl(r() * 360, 60, 80, 0.6));
  }
  [hsl(0, 90, 62), hsl(120, 75, 55), hsl(225, 90, 65)].forEach((c, i) => {
    const gq = ctx.createRadialGradient(q[i][0], q[i][1], 0, q[i][0], q[i][1], R * 0.09);
    gq.addColorStop(0, '#fff'); gq.addColorStop(0.3, c); gq.addColorStop(1, 'rgba(0,0,0,0)');
    daire(q[i][0], q[i][1], R * 0.09, gq);
  });
}
function kuarkCiz(o, cx, cy, R, zaman) {                 // protonun içi: kaynayan gluon alanı
  zeminRampa(cx, cy, R);
  const S = Math.min(R, DIAG);
  const sus = yumusak((kopruIlerleme(o.evren) + 0.35) / 0.4);        // köprüye yaklaşırken: Susma
  if (sus >= 1) return;
  const a0 = ctx.globalAlpha; ctx.globalAlpha = a0 * (1 - sus);
  const r = rastgeleUretec(karistir(evrenTohumu(o.evren) ^ 123, Math.floor(zaman * (8 - 6 * sus))));
  ctx.lineWidth = Math.max(1, S * 0.004);
  for (let k = 0; k < 70; k++) {
    const x = cx + (r() - 0.5) * S * 1.6, y = cy + (r() - 0.5) * S * 1.6, a = r() * 6.28, L = S * (0.04 + r() * 0.12);
    ctx.strokeStyle = hsl(40 + r() * 40, 90, 70, 0.15 + r() * 0.35);
    dalgaliCizgi(x, y, x + Math.cos(a) * L, y + Math.sin(a) * L, L * 0.08, zaman * 8 + k);
  }
  for (let k = 0; k < 40; k++) {
    const x = cx + (r() - 0.5) * S * 1.6, y = cy + (r() - 0.5) * S * 1.6;
    daire(x, y, Math.max(1, S * 0.006), hsl(r() * 360, 70 * (1 - sus), 75, 0.5));
  }
  ctx.globalAlpha = a0;
}

// --- Dağıtıcı: nesneCiz bunu önce çağırır ---------------------------------
const MIKRO_TURLER = new Set(['doku', 'hucre', 'organel', 'ribozom', 'protein', 'atom', 'bosluk', 'cekirdek', 'proton', 'kuark',
  'sis', 'evren', 'ag', 'superkume', 'grup', 'galaksi', 'kol', 'gezegen', 'bolge', 'vadi', 'kasaba', 'bahce', 'insan', 'el', 'deri', 'epidermis']);
function mikroCiz(o, cx, cy, R, zaman) {
  if (mod === 2 || !MIKRO_TURLER.has(o.tur)) return false;
  switch (o.tur) {
    case 'atom': atomCiz(o, cx, cy, R, zaman); return true;
    case 'bosluk': boslukCiz(o, cx, cy, R, zaman); return true;
    case 'cekirdek': cekirdekCiz(o, cx, cy, R, zaman); return true;
    case 'proton': protonCiz(o, cx, cy, R, zaman); return true;
    case 'kuark': kuarkCiz(o, cx, cy, R, zaman); return true;
  }
  if (o.tur === 'sis') { kapiCiz(o, cx, cy, R, zaman); return true; }
  if (SISTEM_TURLERI.has(o.tur)) { sistemCiz(o, cx, cy, R, zaman); return true; }
  let D = DURAK[o.tur];
  if (D.evren0 && o.evren !== 0) return false;                          // yalnız bizim evrenimiz için görsel var
  if (D.tip) D = tipliDurak(o.tur, o.evren === 0 && D.tip0 ? D.tip0 : evrenOzellik(o.evren)[D.tipAlan || 'galaksi']);   // tipe göre farklı durak
  const sec = rastgeleUretec(nesneTohumu(o.evren, 500 + o.idx));
  const vl = o.evren !== 0 && D.hayal ? D.hayal : D.varyant;
  const gorsel = vl ? vl[o.evren === 0 ? 0 : Math.floor(sec() * vl.length)] : D.gorsel;
  const don = o.evren === 0 ? null : D.don ? { aci: sec() * 6.2832, ayna: sec() < 0.5 } : D.ayna ? { aci: 0, ayna: true } : null;   // Evren 0 (bizim evren) sabit
  if (gorsel && !hazir(gorsel)) return false;
  const a0 = ctx.globalAlpha;
  if (D.belirme) ctx.globalAlpha = a0 * yumusak((Math.log10(R / (DIAG / 2)) - D.belirme[0]) / D.belirme[1]);
  if (ctx.globalAlpha > 0.005) {
    if (D.arka) canliKatman(D.arka, o, cx, cy, R, zaman, 0);
    // sonme: görsel çok büyütülüp bulanıklaşınca söner (altındaki kod katmanı devralır)
    const gAlfa = D.sonme && gorsel ? 1 - yumusak((R / GORSEL[gorsel].yaricap * dpr - D.sonme[0]) / D.sonme[1]) : 1;
    if (gorsel && gAlfa > 0.01) { const a1 = ctx.globalAlpha; ctx.globalAlpha = a1 * gAlfa; gorselCiz(gorsel, D.renkSabit ? 0 : o.evren, cx, cy, R, don); ctx.globalAlpha = a1; }
    const buyutme = gorsel ? R / GORSEL[gorsel].yaricap * dpr : 0;
    if (D.golge && gorsel) bulutGolgeleri(o, gorsel, cx, cy, R, zaman, D.golge);
    if (D.gece && gorsel && GORSEL[gorsel].disk) {          // gece yüzü: yıldız solda
      const g = GORSEL[gorsel], s = R / g.yaricap, x = cx + (g.disk[0] - g.hedef[0]) * s, y = cy + (g.disk[1] - g.hedef[1]) * s, rp = g.disk[2] * s;
      if (rp < DIAG * 3) geceYuzu(x, y, rp, x - rp * 100, y - rp * 8, 0.8);
    }
    if (D.on) canliKatman(D.on, o, cx, cy, R, zaman, buyutme);
  }
  ctx.globalAlpha = a0;
  return true;
}
