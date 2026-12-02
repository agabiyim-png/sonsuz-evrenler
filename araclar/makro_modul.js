
// =====================================================================
// KAPI + MAKRO DÜNYA V1 (Deney 05)
// Köprü (bilinmeyen bölge) → yeni evren → kozmik ağ → süperküme →
// galaksi grubu → galaksi → galaksi kolu.
// Evren 0 bizim evrenimizdir; kapıdan sonraki evrenler hayal edilmiştir.
// =====================================================================
const ISIK_YILI_M = 9.4607e15;
const BULUTSU_IDX = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14];   // 10 numaralı parça bir galaksi, bulutsulardan çıkarıldı

// Kozmik canlı katmanlar (birim: ışık yılı)
Object.assign(KATMAN, {
  gal_uzak: { t: 1.5e6, adet: 2, s: [3e4, 1.5e5], hiz: 0, sayfa: 'parca_galaksi', idx: null, tohum: 61, yogun: true },
  gal_cuce: { t: 2.5e5, adet: 2, s: [4e3, 2e4],   hiz: 0, sayfa: 'parca_galaksi', idx: null, tohum: 62, yogun: true },
  bulutsu:  { t: 1500,  adet: 1, s: [40, 300],    hiz: 0, sayfa: 'parca_bulutsu', idx: BULUTSU_IDX, tohum: 63, yogun: true },
  yildiz_1: { t: 300,   adet: 4, yildiz: true, tohum: 71, yogun: true },
  yildiz_2: { t: 30,    adet: 3, yildiz: true, tohum: 72, yogun: true },
  yildiz_3: { t: 3,     adet: 2, yildiz: true, tohum: 73, yogun: true },
  // Eliptik galaksi: yaşlı, sıcak renkli yıldızlar; gaz ve toz yok denecek kadar az (bulutsu katmanı yok)
  yildiz_yasli_1: { t: 200, adet: 6, yildiz: true, tohum: 74, renkler: ['#fff4ea', '#ffe2b8', '#ffd2a1', '#ffc58a', '#ffcc6f', '#ffb46b'] },
  yildiz_yasli_2: { t: 20,  adet: 5, yildiz: true, tohum: 75, renkler: ['#fff4ea', '#ffe2b8', '#ffd2a1', '#ffc58a', '#ffcc6f', '#ffb46b'] },
  yildiz_yasli_3: { t: 2,   adet: 3, yildiz: true, tohum: 76, renkler: ['#fff4ea', '#ffe2b8', '#ffd2a1', '#ffc58a', '#ffcc6f', '#ffb46b'] },
});
// Kozmik duraklar. varyant: evren tohumu hangisini seçer (Evren 0 her zaman ilkini).
// don: hayal evrenlerinde görsel tohumla döndürülür ve aynalanır.
Object.assign(DURAK, {
  evren:     { varyant: ['evren_a', 'evren_b'], don: true, sonme: [5, 8] },
  ag:        { varyant: ['ag_a', 'ag_b', 'ag_c'], don: true, belirme: [-0.75, 0.45], sonme: [5, 8] },
  superkume: { gorsel: 'superkume', don: true, belirme: [-0.75, 0.45], sonme: [3.5, 6] },
  grup:      { gorsel: null, belirme: [-0.7, 0.45],
               on: { birim: ISIK_YILI_M, maske: [1.4e7, 6e6], katmanlar: ['gal_uzak', 'gal_cuce'] } },
  galaksi:   { gorsel: 'galaksi', don: true,
               arka: { birim: ISIK_YILI_M, maske: [1.4e7, 6e6], katmanlar: ['gal_uzak', 'gal_cuce'] },
               on: { birim: ISIK_YILI_M, maske: [6000, 5000], katmanlar: ['yildiz_1'] },
               tip: { 'çubuklu sarmal': { gorsel: 'galaksi_cubuklu' },
                      'düzensiz': { gorsel: 'galaksi_duzensiz' },
                      'eliptik': { gorsel: 'galaksi_eliptik', sonme: [7, 10],
                                   on: { birim: ISIK_YILI_M, maske: [6000, 5000], katmanlar: ['yildiz_yasli_1'] } } } },
  kol:       { gorsel: 'kol', don: true, belirme: [-0.75, 0.45],
               on: { birim: ISIK_YILI_M, maske: [3000, 2500], katmanlar: ['bulutsu', 'yildiz_1', 'yildiz_2', 'yildiz_3'], pece: [2.5, 8] },
               // Eliptik galaksinin kolu yoktur: burada görsel yerine kodla yaşlı yıldızlardan oluşan bir "yıldız denizi"
               tip: { 'eliptik': { gorsel: null, belirme: [-0.9, 0.6],
                                   on: { birim: ISIK_YILI_M, maske: [1e5, 1e5], isilti: ['#ffcf9a', 0.16],
                                         katmanlar: ['yildiz_yasli_1', 'yildiz_yasli_2', 'yildiz_yasli_3'] } } } },
});
// --- Evren 0'ın yeryüzü (Makro V2-B): Dünya'dan çilek bahçesine ---------------
KATMAN.isik_tozu = { t: 0.6, adet: 1, yildiz: true, suzul: 0.5, tohum: 81, renkler: ['#fff3c4', '#ffe39a', '#ffd27a', '#fff9e6'] };
Object.assign(DURAK, {
  // Hayal evrenleri de (Paket C gelene kadar) bu görselleri aynalanmış ve kendi renklerinde kullanır
  bolge:   { gorsel: 'anadolu', belirme: [-0.75, 0.45], golge: 7, ayna: true },
  vadi:    { gorsel: 'vadi', belirme: [-0.75, 0.45], golge: 5, ayna: true },
  kasaba:  { gorsel: 'kasaba', belirme: [-0.75, 0.45], golge: 3, ayna: true },
  // Bahçe: Evren 0'da Dereboğazı; hayal evrenlerinde iki ışıklı bahçeden biri (kendi renklerinde, aynasız: insan görseliyle hizalı)
  bahce:   { varyant: ['bahce'], hayal: ['bahce_h1', 'bahce_h2'], renkSabit: true, belirme: [-1.15, 0.55],
             on: { birim: 1, maske: [8, 6], katmanlar: ['isik_tozu'] } },             // güneşte süzülen tozlar
  // İnsan, el ve deri her evrende doğal renginde: her evrenin sonunda bizim gibi bir insan
  insan:   { gorsel: 'insan', belirme: [-0.6, 0.4], renkSabit: true,
             on: { birim: 1, maske: [3, 2], katmanlar: ['isik_tozu'] } },
  el:      { gorsel: 'el', belirme: [-0.7, 0.45], renkSabit: true },
  deri:    { gorsel: 'deri', belirme: [-0.8, 0.5], renkSabit: true },
  epidermis: { gorsel: 'epidermis', belirme: [-0.75, 0.5], renkSabit: true },
});
// Bulut gölgeleri: görselin üzerinde yavaşça kayan yumuşak gölgeler (görsel koordinatlarında, yakınlaştıkça büyür)
function bulutGolgeleri(o, ad, cx, cy, R, zaman, adet) {
  const g = GORSEL[ad], s = R / g.yaricap, r = rastgeleUretec(nesneTohumu(o.evren, 900 + o.idx));
  const a0 = ctx.globalAlpha;
  for (let i = 0; i < adet; i++) {
    const gx = (r() * 1.4 - 0.2) * g.boyut + zaman * (6 + r() * 6), gy = r() * g.boyut, gr = (90 + r() * 160);
    const x = cx + (((gx + 200) % (g.boyut + 400)) - 200 - g.hedef[0]) * s, y = cy + (gy - g.hedef[1]) * s, rr = gr * s;
    if (x < -rr || x > W + rr || y < -rr || y > H + rr) continue;
    const gg = ctx.createRadialGradient(x, y, 0, x, y, rr);
    gg.addColorStop(0, 'rgba(10,20,35,0.22)'); gg.addColorStop(1, 'rgba(10,20,35,0)');
    ctx.globalAlpha = a0; ctx.fillStyle = gg;
    ctx.fillRect(Math.max(0, x - rr), Math.max(0, y - rr), Math.min(W, 2 * rr), Math.min(H, 2 * rr));
  }
  ctx.globalAlpha = a0;
}
// Kenarı ekrana girebilen tam dolu görsellerde üst durak biraz daha geç söner (boşluk siyah görünmesin)
const GEC_SONME = new Set(['gezegen', 'bolge', 'vadi', 'kasaba', 'bahce', 'insan', 'el', 'deri', 'epidermis']);
const EVREN0_ADLARI = { gezegen: 'Dünya', bolge: 'Anadolu', vadi: 'Vadi', kasaba: 'Dereboğazı', bahce: 'Çilek bahçesi' };
const tipCache = new Map();
function tipliDurak(tur, tip) {
  const k = tur + ':' + tip;
  if (!tipCache.has(k)) { const D = DURAK[tur]; tipCache.set(k, D.tip[tip] ? Object.assign({}, D, D.tip[tip]) : D); }
  return tipCache.get(k);
}
// Galaksi tipine göre durak adı: eliptik ve düzensiz galaksilerin "kolu" yoktur
function nesneAdi(o) {
  if (!o) return '';
  if (o.evren === 0 && EVREN0_ADLARI[o.tur]) return EVREN0_ADLARI[o.tur];
  if (o.tur === 'kol') {
    const t = evrenOzellik(o.evren).galaksi;
    if (t === 'eliptik') return 'Yıldız denizi';
    if (t === 'düzensiz') return 'Yıldız oluşum bölgesi';
  }
  return o.ad;
}

// Köprüdeki ilerleme: 0 = ölçümlerin bittiği yer (10⁻¹⁸ m), 1 = yeni evren ekranı dolduruyor
function kopruIlerleme(n) { return (P - (n * C + A)) / B; }

// --- KAPI: Susma → Örgü → Açılış ------------------------------------
const kapiAgCache = new Map();
function kapiAgi(n, i) {                                 // bir "oktav" için düğümler ve onları bağlayan iplikler
  const k = KOK + ':' + n + ':' + i;
  if (kapiAgCache.has(k)) return kapiAgCache.get(k);
  const r = rastgeleUretec(karistir(evrenTohumu(n) ^ 0xA61, i));
  const dugum = [];
  for (let j = 0; j < 34; j++) { const a = r() * 6.2832, d = Math.sqrt(r()); dugum.push([Math.cos(a) * d, Math.sin(a) * d, r()]); }
  const ip = [];
  dugum.forEach((p, a) => {
    const yakin = dugum.map((q, b) => [Math.hypot(p[0] - q[0], p[1] - q[1]), b]).filter(([, b]) => b > a).sort((x, y) => x[0] - y[0]).slice(0, 2);
    yakin.forEach(([dd, b]) => { if (dd < 0.55) ip.push([a, b, r()]); });
  });
  const sonuc = { dugum, ip };
  if (kapiAgCache.size > 64) kapiAgCache.clear();
  kapiAgCache.set(k, sonuc);
  return sonuc;
}
function kapiCiz(o, cx, cy, R, zaman) {
  const n = o.evren, tk = kopruIlerleme(n);
  zeminRampa(cx, cy, R);
  // 1) Susma: son kuantum titreşimleri yavaşlar, renkler solar
  const sus = yumusak((tk + 0.1) / 0.45);
  if (sus < 1) {
    const r = rastgeleUretec(karistir(evrenTohumu(n) ^ 0x515, Math.floor(zaman * (10 * (1 - sus) + 0.5))));
    const S = Math.min(R, DIAG), adet = Math.round(70 * (1 - sus)), h = evrenOzellik(n).ton;
    for (let k = 0; k < adet; k++)
      daire(cx + (r() - 0.5) * S * 1.6, cy + (r() - 0.5) * S * 1.6, Math.max(1, S * 0.005), hsl(h + 220, 40 * (1 - sus), 75, 0.45 * (1 - sus)));
  }
  // 2) Örgü: karanlıkta iplikler birbirine bağlanır, bir ağ örülür (B-108: görsel kafiye, bilimsel iddia değil)
  const orgu = yumusak((tk - 0.2) / 0.35), isik = yumusak((tk - 0.5) / 0.3);
  if (orgu > 0) {
    const fark = tonFarki(n + 1);
    const [ih, is] = hexHsl('#9a6bff'), [dh, ds] = hexHsl('#ffb060');
    ctx.lineCap = 'round';
    for (let i = 0; i < 10; i++) {
      const S = R * Math.pow(10, -i * 0.45), f = S / DIAG;
      const ao = yumusak((f - 0.04) / 0.12) * (1 - yumusak((f - 1.2) / 1.2));
      if (ao <= 0.01) continue;
      const { dugum, ip } = kapiAgi(n, i), don = i * 0.7 + zaman * 0.015, c = Math.cos(don), sn = Math.sin(don);
      const X = p => cx + (p[0] * c - p[1] * sn) * S, Y = p => cy + (p[0] * sn + p[1] * c) * S;
      ctx.lineWidth = 1;
      ctx.strokeStyle = hsl(ih + fark, is * orgu, 70);
      for (const [a, b, faz] of ip) {
        const uz = kirp(orgu * 1.8 - faz * 0.8, 0, 1);    // iplik yavaş yavaş uzar
        if (uz <= 0) continue;
        const pa = dugum[a], pb = dugum[b], x1 = X(pa), y1 = Y(pa);
        ctx.globalAlpha = ao * 0.55 * orgu;
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 + (X(pb) - x1) * uz, y1 + (Y(pb) - y1) * uz); ctx.stroke();
      }
      if (isik > 0) {                                     // 3) Açılış: düğümler ışır
        ctx.globalCompositeOperation = 'lighter';
        for (const p of dugum) {
          const rr = Math.max(1.5, S * 0.012) * (0.6 + p[2]);
          ctx.globalAlpha = ao * isik * (0.5 + 0.5 * Math.sin(zaman * 2 + p[2] * 9));
          daire(X(p), Y(p), rr, hsl(dh + fark, ds, 72));
        }
        ctx.globalCompositeOperation = 'source-over';
      }
    }
    ctx.globalAlpha = 1;
  }
  // Merkezde doğan ışık: yeni evren buradan açılır
  const ac = yumusak((tk - 0.55) / 0.3) * (1 - yumusak((tk - 0.95) / 0.12));
  if (ac > 0) {
    const rr = DIAG * (0.04 + 0.22 * ac), g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rr);
    g.addColorStop(0, `rgba(255,248,235,${0.85 * ac})`); g.addColorStop(1, 'rgba(255,240,220,0)');
    ctx.fillStyle = g; ctx.fillRect(cx - rr, cy - rr, rr * 2, rr * 2);
  }
}

// --- SES: her evrenin kendi tonu; kapıda sessizlik ve açılış ---------------
const SES = { acik: false, c: null, son: 0 };
function sesKur() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return false;
  const c = new AC(), ana = c.createGain(); ana.gain.value = 0; ana.connect(c.destination);
  const suzgec = c.createBiquadFilter(); suzgec.type = 'lowpass'; suzgec.frequency.value = 800; suzgec.Q.value = 0.7; suzgec.connect(ana);
  const drone = c.createGain(); drone.gain.value = 0; drone.connect(suzgec);
  const osc = [1, 1.5, 2, 3.01].map((oran, i) => {      // kök, beşli, oktav, üst oktav
    const o = c.createOscillator(), g = c.createGain();
    o.type = i < 2 ? 'sine' : 'triangle'; g.gain.value = [0.5, 0.3, 0.2, 0.08][i];
    o.connect(g); g.connect(drone); o.start(); return [o, oran];
  });
  const parilti = c.createGain(); parilti.gain.value = 0; parilti.connect(ana);
  const posc = [12, 18].map(oran => { const o = c.createOscillator(); o.type = 'sine'; const g = c.createGain(); g.gain.value = 0.5;
    o.connect(g); g.connect(parilti); o.start(); return [o, oran]; });
  Object.assign(SES, { c, ana, suzgec, drone, osc, parilti, posc });
  return true;
}
function sesAyarla(acik) {
  if (acik && !SES.c && !sesKur()) return;
  SES.acik = acik;
  if (SES.c) { if (acik) SES.c.resume(); SES.ana.gain.setTargetAtTime(acik ? 0.55 : 0, SES.c.currentTime, 0.3); }
  btn('btnSes').textContent = acik ? '🔊 Ses: açık' : '🔈 Ses: kapalı';
  btn('btnSes').classList.toggle('aktif', acik);
}
function sesGuncelle(zaman) {
  if (!SES.acik || zaman - SES.son < 0.08) return;
  SES.son = zaman;
  const t = SES.c.currentTime, k = konumBilgisi(P), n = Math.floor(P / C), tk = kopruIlerleme(n);
  const sessiz = yumusak((tk + 0.25) / 0.55) * (1 - yumusak((tk - 0.6) / 0.35));   // Susma: ses incelip kaybolur
  const sisme = yumusak((tk - 0.6) / 0.25) * (1 - yumusak((tk - 1.4) / 0.8));       // Açılış: ses yeniden doğar
  const ev = tk > 0.8 ? n + 1 : k.evren;
  const f0 = 55 * Math.pow(2, (evrenOzellik(ev).ton / 360) * 7 / 12);                // her evrenin kendi tonu
  SES.osc.forEach(([o, oran]) => o.frequency.setTargetAtTime(f0 * oran, t, 0.6));
  SES.posc.forEach(([o, oran]) => o.frequency.setTargetAtTime(f0 * oran * (1 + 0.003 * Math.sin(zaman * 3 + oran)), t, 0.2));
  SES.drone.gain.setTargetAtTime(0.16 * (1 - sessiz) * (1 + 0.9 * sisme), t, 0.25);
  SES.parilti.gain.setTargetAtTime(0.025 * yumusak((tk - 0.25) / 0.2) * (1 - yumusak((tk - 0.75) / 0.15)) * (0.6 + 0.4 * Math.sin(zaman * 5)), t, 0.1);
  const e = k.e == null ? -18 : k.e;
  const kesim = e < 1 ? 300 + 2400 * yumusak((e + 17) / 13) : 500 + 1800 * yumusak((e - 17) / 10);
  SES.suzgec.frequency.setTargetAtTime(kesim * (1 + 1.5 * sisme), t, 0.3);
}

// --- Arayüz: bilim / hayal ayrımı (eşik cümlesi K-013 ile kaldırıldı) ----
function makroArayuz(zaman) {
  const k = konumBilgisi(P), n = Math.floor(P / C), tk = kopruIlerleme(n);
  let yazi, renk;
  if (k.kopru) { yazi = 'Bilinmeyen · ölçülemeyen bölge'; renk = '#bdbdbd'; }
  else if (k.evren === 0) {
    yazi = 'Bizim evrenimiz · bilimsel bilgiden esinlenen sanatsal temsil';
    if (k.e > 26) yazi += ' · dışarıdan bakış hayal edilmiştir';
    renk = '#cfe8ff';
  } else { yazi = `Hayal edilmiş evren · Evren ${k.evren} · kod ${evrenKodu(k.evren)}`; renk = '#ffcf7a'; }
  const b = btn('bolge');
  if (b.textContent !== yazi) { b.textContent = yazi; b.style.color = renk; btn('olcek').style.color = k.evren === 0 || k.kopru ? '' : '#ffdf9e'; }
  sesGuncelle(zaman);
}
function kopruOlcekYazisi(t) {
  return t < 0.12
    ? 'Ekran genişliği &lt; 10<sup>-18</sup> m · <span class="soluk">ölçümler burada bitiyor</span>'
    : 'Ölçek: ? &nbsp;<span class="soluk">(bilinmeyen)</span>';
}

// =====================================================================
// MAKRO V2-A: YILDIZ SİSTEMİ (Paket A)
// Yıldız mahallesi → Oort bulutu → yıldız sistemi → iç gezegenler → gezegen ve uydusu → gezegen.
// Dünya metre cinsinden, yakınlaşma noktasına (hedef gezegen) göre tanımlıdır. Hedef gezegen ile
// birlikte dönen çerçeve: yıldız hep solda, diğer gezegenler kendi yıllarıyla yörüngelerinde döner.
// Uzaklıklar gerçek oranlı; yıldız ve gezegenler gerçek boyutlarında çok küçük olduğundan
// ekranda en küçük görünür boyutla (ve parıltıyla) çizilir.
// =====================================================================
const AU_M = 1.496e11, IY = 9.4607e15;
// Bizim Güneş Sistemi (Evren 0): [ad, yörünge (AB), yarıçap (m), renk, halka]
const GUNES_SISTEMI = [
  ['Merkür', 0.387, 2.44e6, '#9a8f86'], ['Venüs', 0.723, 6.05e6, '#e8cfa0'], ['Dünya', 1, 6.371e6, null],
  ['Mars', 1.524, 3.39e6, '#c1440e'], ['Jüpiter', 5.203, 6.99e7, '#d8b48a'], ['Satürn', 9.537, 5.82e7, '#e3cf9a', 1],
  ['Uranüs', 19.19, 2.54e7, '#9fd8e0'], ['Neptün', 30.07, 2.46e7, '#4a6fd8'],
];
const GZ_GORSEL = { 'okyanus': 'gz_okyanus', 'çöl': 'gz_col', 'buz': 'gz_buz', 'orman': 'gz_orman', 'volkan': 'gz_volkan' };
const DEV_RENK = ['#d8b48a', '#e3cf9a', '#9fd8e0', '#4a6fd8', '#c9a0dc', '#e0a080', '#a0c8a0'];
const sistemCache = new Map();
function sistemVerisi(n) {
  const k = KOK + ':' + n;
  if (sistemCache.has(k)) return sistemCache.get(k);
  const r = rastgeleUretec(karistir(evrenTohumu(n), 0x5157));
  const oz = evrenOzellik(n);
  let gez;
  if (n === 0) gez = GUNES_SISTEMI.map(([ad, a, rad, renk, halka]) => ({ ad, a: a * AU_M, rad, renk, halka, hedef: ad === 'Dünya', faz: r() * 6.2832 }));
  else {
    const adet = 4 + Math.floor(r() * 5), hi = Math.floor(r() * Math.min(3, adet - 1)), f = 1.45 + r() * 0.5;
    gez = [];
    for (let i = 0; i < adet; i++) {
      const a = AU_M * Math.pow(f, i - hi), dev = i > hi + 1 && r() < 0.7;
      const tip = GEZEGEN_TURLERI[Math.floor(r() * GEZEGEN_TURLERI.length)];
      gez.push({ a, rad: dev ? 2e7 + r() * 6e7 : 2e6 + r() * 6e6, hedef: i === hi, faz: r() * 6.2832, halka: dev && r() < 0.35,
                 renk: dev ? DEV_RENK[Math.floor(r() * DEV_RENK.length)] : null, gorsel: dev ? null : GZ_GORSEL[tip] });
    }
  }
  const hedef = gez.find(g => g.hedef);
  hedef.gorsel = n === 0 ? 'dunya' : GZ_GORSEL[oz.gezegen];
  hedef.rad = n === 0 ? 6.371e6 : 6.371e6;                        // gezegen durağı ~12.700 km (ölçek atlası)
  const ay = { a: n === 0 ? 3.844e8 : 1.5e8 + r() * 4e8, rad: n === 0 ? 1.737e6 : 8e5 + r() * 2e6, faz: r() * 6.2832 };
  // Komşu yıldızlar (±20 ışık yılı) ve Oort bulutu (2.000–100.000 AB)
  const komsu = [];
  for (let i = 0; i < 140; i++) komsu.push([(r() - 0.5) * 40 * IY, (r() - 0.5) * 40 * IY, r(), r()]);
  const oort = new Float32Array(900 * 2);
  for (let i = 0; i < 900; i++) {
    const d = AU_M * Math.exp(Math.log(2000) + r() * Math.log(50)), t = r() * 6.2832, c = r() * 2 - 1;
    oort[i * 2] = Math.cos(t) * Math.sqrt(1 - c * c) * d; oort[i * 2 + 1] = Math.sin(t) * Math.sqrt(1 - c * c) * d;
  }
  const v = { gez, hedef, ay, komsu, oort, yildizRengi: n === 0 ? '#fff4d6' : oz.yildizRengi };
  if (sistemCache.size > 16) sistemCache.clear();
  sistemCache.set(k, v);
  return v;
}

// Görsel bir diski (gezegen, ay, yıldız) ekranda (x, y) merkezli, rp yarıçaplı çiz
function diskCiz(ad, evren, x, y, rp) {
  const g = GORSEL[ad];
  if (!hazir(ad)) return false;
  const [dx, dy, dr] = g.disk, s = rp / dr;
  const liste = seviyeler(ad, evren), k = seviyeSec(liste, s * dpr), f = Math.pow(2, k), img = liste[k];
  ctx.drawImage(img, x - dx * s, y - dy * s, g.boyut * s, g.boyut * s);
  return true;
}
// Gece yüzü: yıldızın tersine bakan yarı gölgede
function geceYuzu(x, y, rp, yx, yy, guc = 0.75) {
  const L = Math.hypot(yx - x, yy - y) || 1, ux = (x - yx) / L, uy = (y - yy) / L;
  const g = ctx.createLinearGradient(x - ux * rp * 0.1, y - uy * rp * 0.1, x + ux * rp, y + uy * rp);
  g.addColorStop(0, 'rgba(0,0,8,0)'); g.addColorStop(0.45, `rgba(0,0,8,${guc * 0.75})`); g.addColorStop(1, `rgba(0,0,8,${guc})`);
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, rp * 1.01, 0, 6.2832); ctx.fill();
}
function parilti(x, y, rr, renk, a, fark = 0) {
  if (rr < 1) return;
  const g = ctx.createRadialGradient(x, y, 0, x, y, rr);
  g.addColorStop(0, renkDondur(renk, fark, a)); g.addColorStop(0.25, renkDondur(renk, fark, a * 0.35)); g.addColorStop(1, renkDondur(renk, fark, 0));
  ctx.fillStyle = g; ctx.fillRect(x - rr, y - rr, rr * 2, rr * 2);
}

let sistemKare = -1;
function sistemCiz(o, cx, cy, R, zaman) {
  if (sistemKare === olcum.kare) return;                 // bütün sistem karede bir kez çizilir (en büyük görünen durağın saydamlığıyla)
  sistemKare = olcum.kare;
  const n = o.evren, S = sistemVerisi(n), mPx = 2 * R / Math.pow(10, o.e), fark = tonFarki(n);
  const X = m => cx + m * mPx, Y = m => cy + m * mPx;
  const a0 = ctx.globalAlpha;
  const wT = 6.2832 / 150;                               // hedef gezegenin bir "yılı" 150 saniye (temsili)
  const yx = -S.hedef.a, yy = 0;                          // yıldız: dönen çerçevede hep solda
  const ekran = DIAG / mPx;                               // ekran köşegeni (metre)

  // 1) Komşu yıldızlar (yıldız mahallesi)
  const km = yumusak((Math.log10(ekran / IY) + 0.3) / 0.6);          // ekran > ~0,5 ışık yılı iken görünür
  if (km > 0.01) {
    for (const [x, y, p, q] of S.komsu) {
      const px = X(x), py = Y(y); if (px < -20 || px > W + 20 || py < -20 || py > H + 20) continue;
      const renk = YILDIZ_RENK[Math.floor(q * YILDIZ_RENK.length)], boy = p > 0.9 ? 3 : p > 0.6 ? 2 : 1.3;
      ctx.globalAlpha = a0 * km * (0.75 + 0.25 * Math.sin(zaman * (1 + q * 2) + p * 9));
      if (p > 0.9) parilti(px, py, 14, renk, 0.55, n ? fark : 0);
      ctx.fillStyle = renk; ctx.fillRect(px - boy / 2, py - boy / 2, boy, boy);
    }
  }
  // 2) Oort bulutu: milyarlarca buzlu cisim (temsili 900 nokta), ancak ekran yeterince büyükken
  const oa = yumusak((Math.log10(ekran / AU_M) - 3.2) / 0.5) * (1 - yumusak((Math.log10(ekran / AU_M) - 6.6) / 0.5));
  if (oa > 0.01) {
    ctx.globalAlpha = a0 * oa * 0.5; ctx.fillStyle = renkDondur('#cfe3ff', fark);
    for (let i = 0; i < 900; i++) {
      const px = X(yx + S.oort[i * 2]), py = Y(yy + S.oort[i * 2 + 1]);
      if (px >= 0 && px <= W && py >= 0 && py <= H) ctx.fillRect(px, py, 1, 1);
    }
  }
  // 3) Yörüngeler
  ctx.lineWidth = 1;
  for (const g of S.gez) {
    const rp = g.a * mPx;
    const ya = yumusak((rp - 6) / 20) * (1 - yumusak((rp - DIAG * 6) / (DIAG * 6)));
    if (ya <= 0.01) continue;
    ctx.globalAlpha = a0 * ya * (g.hedef ? 0.32 : 0.18);
    ctx.strokeStyle = renkDondur('#8fb4ff', fark);
    ctx.beginPath(); ctx.arc(X(yx), Y(yy), rp, 0, 6.2832); ctx.stroke();
  }
  // 4) Yıldız: gerçek boyutu + en az 4 px çekirdek ve parıltı
  {
    const px = X(yx), py = Y(yy), gercek = 6.957e8 * mPx, rp = Math.max(gercek, 4);
    const pr = Math.min(Math.max(rp * 4, 26), DIAG * 1.2);
    if (px > -pr && px < W + pr && py > -pr && py < H + pr) {
      ctx.globalAlpha = a0; parilti(px, py, pr, S.yildizRengi, 0.85, n === 0 ? 0 : fark);
      ctx.globalAlpha = a0; if (!diskCiz('yildiz', n, px, py, rp)) daire(px, py, rp, S.yildizRengi);
    }
  }
  // 5) Gezegenler (dönen çerçeve) ve hedef gezegenin uydusu
  for (const g of S.gez) {
    if (g.hedef) continue;                               // hedef gezegeni "gezegen" durağı çizer (yakın planda)
    const t = g.faz + (Math.pow(S.hedef.a / g.a, 1.5) - 1) * wT * zaman;
    const gx = yx + Math.cos(t) * g.a, gy = yy + Math.sin(t) * g.a;
    const px = X(gx), py = Y(gy), gercek = g.rad * mPx, rp = Math.max(gercek, 1.3);
    if (px < -rp * 3 || px > W + rp * 3 || py < -rp * 3 || py > H + rp * 3) continue;
    const ga = yumusak((g.a * mPx - 6) / 20);           // yörüngesi ayırt edilecek kadar büyükse görünür
    if (ga <= 0.01) continue;
    ctx.globalAlpha = a0 * ga;
    if (rp < 3) { parilti(px, py, 5, g.renk || '#d0d8ff', 0.4); daire(px, py, rp, g.renk ? renkDondur(g.renk, n ? fark : 0) : '#d8d8e0'); continue; }
    if (g.halka) { ctx.strokeStyle = renkDondur('#e8d8b0', n ? fark : 0, 0.55); ctx.lineWidth = rp * 0.25;
      ctx.beginPath(); ctx.ellipse(px, py, rp * 2.1, rp * 0.6, -0.35, 0, 6.2832); ctx.stroke(); }
    if (!(g.gorsel && diskCiz(g.gorsel, n, px, py, rp))) daire(px, py, rp, renkDondur(g.renk || '#aaa', n ? fark : 0));
    geceYuzu(px, py, rp, X(yx), Y(yy));
  }
  // Hedef gezegen uzaktayken: küçük, parlak bir nokta (yakında "gezegen" durağı devralır)
  {
    const rp = S.hedef.rad * mPx;
    if (rp < 2.5) { ctx.globalAlpha = a0 * yumusak((S.hedef.a * mPx - 6) / 20);
      parilti(cx, cy, 6, n === 0 ? '#9fc4ff' : '#d0e0ff', 0.55); daire(cx, cy, Math.max(rp, 1.3), n === 0 ? '#9fc4ff' : '#e0e8ff'); }
  }
  // Uydu: hedef gezegenin çevresinde (kendi ayı)
  {
    const t = S.ay.faz + zaman * 6.2832 / 45, ax = Math.cos(t) * S.ay.a, ay = Math.sin(t) * S.ay.a;
    const rpYor = S.ay.a * mPx, ya = yumusak((rpYor - 8) / 25) * (1 - yumusak((rpYor - DIAG * 5) / (DIAG * 5)));
    if (ya > 0.01) {
      ctx.globalAlpha = a0 * ya * 0.2; ctx.strokeStyle = renkDondur('#c0c8d8', fark);
      ctx.beginPath(); ctx.arc(cx, cy, rpYor, 0, 6.2832); ctx.stroke();
      const px = X(ax), py = Y(ay), rp = Math.max(S.ay.rad * mPx, 1.5);
      if (px > -rp && px < W + rp && py > -rp && py < H + rp) {
        ctx.globalAlpha = a0 * ya;
        if (rp < 3) parilti(px, py, 5, '#ddddee', 0.4);
        if (!diskCiz('ay', n, px, py, rp)) daire(px, py, rp, '#bbb');
        geceYuzu(px, py, rp, X(yx), Y(yy));
      }
    }
  }
  ctx.globalAlpha = a0;
}

// Gezegen durağı: görsel + gece yüzü (yıldız solda) — Evren 0'da akşam, Türkiye gündüzün sonunda
DURAK.gezegen = { gorsel: 'dunya', tipAlan: 'gezegen', tip0: 'dunya', golge: 5, gece: true,
  tip: { 'okyanus': { gorsel: 'gz_okyanus' }, 'çöl': { gorsel: 'gz_col' }, 'buz': { gorsel: 'gz_buz' },
         'orman': { gorsel: 'gz_orman' }, 'volkan': { gorsel: 'gz_volkan' } } };
const SISTEM_TURLERI = new Set(['mahalle', 'oort', 'sistem', 'ic', 'uydu']);
['mahalle', 'oort', 'sistem', 'ic', 'uydu'].forEach(t => MIKRO_TURLER.add(t));
Object.assign(EVREN0_ADLARI, { mahalle: 'Güneş\'in mahallesi', sistem: 'Güneş Sistemi', ic: 'İç gezegenler', uydu: 'Dünya ve Ay' });
