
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
KATMAN.isik_tozu = { t: 2, adet: 1, yildiz: true, suzul: 0.5, tohum: 81, renkler: ['#fff3c4', '#ffe39a', '#ffd27a', '#fff9e6'] };
Object.assign(DURAK, {
  gezegen: { gorsel: 'dunya', evren0: true },
  bolge:   { gorsel: 'anadolu', evren0: true, belirme: [-0.75, 0.45], golge: 7 },
  vadi:    { gorsel: 'vadi', evren0: true, belirme: [-0.75, 0.45], golge: 5 },
  kasaba:  { gorsel: 'kasaba', evren0: true, belirme: [-0.75, 0.45], golge: 3 },
  bahce:   { gorsel: 'bahce', evren0: true, belirme: [-1.0, 0.6],
             on: { birim: 1, maske: [40, 20], katmanlar: ['isik_tozu'] } },          // akşam ışığında süzülen tozlar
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
const GEC_SONME = new Set(['gezegen', 'bolge', 'vadi', 'kasaba']);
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
