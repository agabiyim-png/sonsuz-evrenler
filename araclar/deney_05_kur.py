# Kapı + Makro Dünya V1: iskelet + mikro_modul.js + makro_modul.js + gömülü görseller
import base64, json, sys
src = open('motor/sonsuz-evrenler-v0.1.html', encoding='utf-8').read()
meta = json.load(open('gorseller/islenmis/mikro.json')); meta.update(json.load(open('gorseller/islenmis/makro.json')))
import os, shutil
yayin = sys.argv[2] if len(sys.argv) > 2 else None            # verilirse: görseller yayin/g/ altına ayrı dosya olarak
if yayin: os.makedirs(yayin + '/g', exist_ok=True)
for ad, g in meta.items():
    if yayin:
        shutil.copy('gorseller/islenmis/' + g['dosya'], yayin + '/g/' + g['dosya']); g['veri'] = 'g/' + g['dosya']
    else:
        g['veri'] = 'data:image/webp;base64,' + base64.b64encode(open('gorseller/islenmis/' + g['dosya'], 'rb').read()).decode()
modul = open('araclar/mikro_modul.js', encoding='utf-8').read().replace('__MIKRO_VERI__', json.dumps(meta, ensure_ascii=False))
modul += open('araclar/makro_modul.js', encoding='utf-8').read()

def rep(old, new):
    global src
    assert src.count(old) == 1, (old[:70], src.count(old))
    src = src.replace(old, new)

rep('<title>Sonsuz Evrenler — Çirkin İskelet V0.1</title>', '<title>Sonsuz Evrenler — Kapı + Makro Dünya V1</title>')
rep('  #ipucu {', '''  body.sinema #bilgi, body.sinema #kontrol, body.sinema #dongu, body.sinema #ipucu { display: none; }
  body.sinema canvas { cursor: none; } body.sinema.imlec canvas { cursor: default; }
  #sinemaMenu { position: fixed; left: 50%; bottom: max(22px, env(safe-area-inset-bottom)); transform: translate(-50%, 14px);
    display: none; gap: 8px; padding: 8px 10px; border-radius: 999px; background: rgba(10,10,16,.55);
    backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,.12);
    opacity: 0; transition: opacity .5s, transform .5s; pointer-events: none; white-space: nowrap; }
  body.sinema #sinemaMenu { display: flex; }
  #sinemaMenu.acik { opacity: 1; transform: translate(-50%, 0); pointer-events: auto; }
  #sinemaMenu button { font: inherit; font-size: 15px; color: #eee; background: transparent; border: 0;
    border-radius: 999px; padding: 9px 12px; min-width: 44px; }
  #sinemaMenu button:active { background: rgba(255,255,255,.15); }
  #acilis { position: fixed; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center;
    background: #000; color: #ddd; transition: opacity 2.5s ease; cursor: pointer; z-index: 10; }
  #acilis h1 { font: 300 clamp(18px, 5.6vw, 30px)/1.2 Georgia, "Times New Roman", serif; letter-spacing: .28em; margin: 0 0 26px; padding-left: .28em; text-align: center;
    animation: belir 3s ease both; }
  #acilis p { font-size: 13px; letter-spacing: .2em; opacity: .55; margin: 0; animation: belir 3s 1.5s ease both, nefes 3s 4.5s ease-in-out infinite; }
  #acilis.kapan { opacity: 0; pointer-events: none; }
  @keyframes belir { from { opacity: 0; } }
  @keyframes nefes { 50% { opacity: .2; } }
  #bolge { font-size: 12.5px; margin-top: 2px; }
  #ipucu {''')
rep('<b>Sonsuz Evrenler — Çirkin İskelet V0.1</b><br>',
    '<b>Sonsuz Evrenler — Kapı + Makro Dünya V1</b><br>"♾️ Sonsuz yolculuk": durmadan içeri, evrenden evrene.<br>"🌍 Eve dönüş": yıldızların arasından bahçedeki insana.<br>"🌌 Kapı yolculuğu": atomun içinden yeni bir evrenin gezegenine.<br>"🔈 Ses" ile sesi aç. Elle de gezebilirsin:<br>')
rep('  <div id="evren" class="soluk"></div>\n</div>',
    '  <div id="evren" class="soluk"></div>\n  <div id="bolge"></div>\n  <div id="olcum" class="soluk"></div>\n</div>\n'
    '<div id="sinemaMenu"><button id="mOynat">⏸</button><button id="mYon">⏩ İçeri</button><button id="mHiz">Normal</button>'
    '<button id="mSes">🔊</button><button id="mTam">⛶</button><button id="mGelistirici">⚙</button></div>\n'
    '<div id="acilis"><h1>SONSUZ EVRENLER</h1><p>DOKUN VE BAŞLA</p></div>')
rep('  <button id="btnBasa">Başa dön</button>',
    '  <button id="btnBasa">Başa dön</button>\n  <button id="btnSonsuz" class="aktif">♾️ Sonsuz yolculuk</button>\n  <button id="btnEv">🌍 Eve dönüş</button>\n  <button id="btnKapi">🌌 Kapı yolculuğu</button>\n  <button id="btnMikro">🔬 Mikro yolculuk</button>\n  <button id="btnSes">🔈 Ses: kapalı</button>\n  <button id="btnMod" class="aktif">Mod: Canlı</button>')
rep("  { ad: 'Doku',                tur: 'doku',     e: -3.3  }, // ~0,5 mm",
    "  { ad: 'Doku',                tur: 'doku',     e: -4.3  }, // ~50 µm görüş alanı (Mikro Dünya V1)")
# Evren 0 bizim evrenimiz: galaksisi Samanyolu, yani çubuklu sarmal (B-301, doğrulandı)
rep("    galaksi: GALAKSI_TURLERI[Math.floor(r() * GALAKSI_TURLERI.length)],",
    "    galaksi: n === 0 ? (r(), 'çubuklu sarmal') : GALAKSI_TURLERI[Math.floor(r() * GALAKSI_TURLERI.length)],")
# Makro V2-B: yeryüzü durakları Luna'nın görsellerine göre (Dünya → Anadolu → vadi → kasaba → bahçe)
rep("  { ad: 'Bölge',                 tur: 'bolge',     e: 5.3   },\n  { ad: 'Kasaba',                tur: 'kasaba',    e: 3.5   },",
    "  { ad: 'Bölge',                 tur: 'bolge',     e: 5.78  }, // ~600 km\n  { ad: 'Vadi',                  tur: 'vadi',      e: 4.2   }, // ~16 km\n  { ad: 'Kasaba',                tur: 'kasaba',    e: 3.1   }, // ~1,3 km")
rep("    case 'bolge':\n", "    case 'bolge':\n    case 'vadi':\n")
rep("bolge: [100, 30, 30], kasaba", "bolge: [100, 30, 30], vadi: [95, 30, 30], kasaba")
# Paket D: bahçede uzanan insan ~1,7 m; bahçe görüş alanı ~7 m; el ~22 cm
rep("  { ad: 'Bahçe',                 tur: 'bahce',     e: 1.5   },", "  { ad: 'Bahçe',                 tur: 'bahce',     e: 0.85  }, // ~7 m")
rep("  { ad: 'El',                  tur: 'el',       e: -0.7  }, // ~20 cm", "  { ad: 'El',                  tur: 'el',       e: -0.65 }, // ~22 cm")
# H-004: deri ile doku arasına epidermis (~200 µm; hücreler ~15 µm görünsün)
rep("  { ad: 'Deri yüzeyi',         tur: 'deri',     e: -2.0  }, // ~1 cm", "  { ad: 'Deri yüzeyi',         tur: 'deri',     e: -2.0  }, // ~1 cm\n  { ad: 'Epidermis',           tur: 'epidermis', e: -3.7 }, // ~200 µm")
rep("  let yazi = o.ad;", "  let yazi = nesneAdi(o);")
rep("  if (simdiki && simdiki.tur === 'insan') ad += ' — ' + evrenOzellik(simdiki.evren).isim;", "  if (simdiki && simdiki.tur === 'insan' && simdiki.evren !== 0) ad += ' — ' + evrenOzellik(simdiki.evren).isim;")
rep("  if (o.tur === 'insan') yazi += ` — ${evrenOzellik(o.evren).isim}`;", "  if (o.tur === 'insan' && o.evren !== 0) yazi += ` — ${evrenOzellik(o.evren).isim}`;")
rep("  if (o.tur === 'gezegen') yazi += ` (${evrenOzellik(o.evren).gezegen})`;", "  if (o.tur === 'gezegen' && o.evren !== 0) yazi += ` (${evrenOzellik(o.evren).gezegen})`;")
rep("    const solma = 1 - yumusak((dSonraki + 0.3) / 0.3);",
    "    const gec = GEC_SONME.has(o.tur) ? 0.45 : 0;\n    const solma = 1 - yumusak((dSonraki + 0.3 - gec) / 0.3);")
rep("  let ad = simdiki ? simdiki.ad : '';", "  let ad = nesneAdi(simdiki);")
rep('// Her nesne türü için basit bir çizim. cx, cy = ekran merkezi; R = yarıçap (piksel)',
    modul + '\n// Her nesne türü için basit bir çizim. cx, cy = ekran merkezi; R = yarıçap (piksel)')
rep("function etiketCiz(o, cx, cy, R, alfa) {\n", "function etiketCiz(o, cx, cy, R, alfa) {\n  if (sinema) return;\n")
rep("  ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 1;\n  ctx.beginPath(); ctx.moveTo(cx - 6, cy);",
    "  if (!sinema) ctx.strokeStyle = 'rgba(255,255,255,.35)'; else ctx.strokeStyle = 'rgba(0,0,0,0)'; ctx.lineWidth = 1;\n  ctx.beginPath(); ctx.moveTo(cx - 6, cy);")
rep('function nesneCiz(o, cx, cy, R, zaman) {\n', 'function nesneCiz(o, cx, cy, R, zaman) {\n  if (mikroCiz(o, cx, cy, R, zaman)) return;\n')
rep('    if (R > DIAG * 50) {', '    if (R > DIAG * 50 && !(mod !== 2 && MIKRO_TURLER.has(o.tur))) {')
rep("  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);", "  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);\n  ortamGuncelle(); olcum.parcacik = 0; olcum.buyutme = 0; olcum.parca = 0; olcum.kare++;")
# köprüde otomatik yolculuk yavaşlar; kapı yolculuğu galaksi kolunda durur
rep("  if (otomatik) hedefP += otomatik * HIZLAR[hizIdx] * dt;",
    "  if (otomatik) hedefP += otomatik * HIZLAR[hizIdx] * hizCarpan * dt * (konumBilgisi(P).kopru ? 0.5 : 1);\n  if (otomatik === 1 && durHedef !== null && P >= durHedef) { otomatikAyarla(0); durHedef = null; }")
rep("let otomatik = 0;", "let otomatik = 0, durHedef = null;")
rep("    ? 'Ölçek: bilinmiyor — bilimin ışığının bittiği yer <span class=\"soluk\">(yaratıcı köprü)</span>'",
    "    ? kopruOlcekYazisi(k.t)")
rep("  bilgiGuncelle(gorunur);\n  requestAnimationFrame(kare);",
"""  bilgiGuncelle(gorunur);
  makroArayuz(zaman);
  olcum.fps += ((dt > 0 ? 1 / dt : 60) - olcum.fps) * 0.05;
  const satir = `${Math.round(olcum.fps)} kare/sn` + (olcum.parcacik ? ` · ${olcum.parcacik} canlı yapı` : '');
  if (satir !== olcum.satir) { olcum.satir = satir; btn('olcum').textContent = satir; }
  requestAnimationFrame(kare);""")
rep("btn('btnTohum').onclick = () => {",
"""const MODLAR = ['Canlı', 'Sadece görseller', 'Çirkin'];
function modYaz() { btn('btnMod').textContent = 'Mod: ' + MODLAR[mod]; btn('btnMod').classList.toggle('aktif', mod === 0); }
btn('btnMod').onclick = () => { mod = (mod + 1) % 3; modYaz(); };
modYaz();
function yolculuk(baslangicE, durE) {          // bulunduğun döngüde (en az Evren 0) baslangicE'den içeri; durE (kozmik) gelince dur
  const n = Math.max(0, Math.floor(P / C)); hedefP = P = n * C + (INSAN_E - baslangicE);
  durHedef = durE == null ? null : n * C + A + B + (KOZMIK[0].e - durE);
  hizIdx = 0; btn('btnHiz').textContent = 'Hız 1×'; otomatikAyarla(1);
}
btn('btnMikro').onclick = () => yolculuk(-3.7, null);
btn('btnKapi').onclick = () => yolculuk(-12.5, 6.4);
btn('btnSonsuz').onclick = () => {             // ♾️ durmadan: insandan içeri, kapıdan yeni evrene, oradan yeni bir insana ...
  hedefP = P = Math.max(0, Math.floor(P / C)) * C - 0.3; durHedef = null; hizIdx = 1; btn('btnHiz').textContent = 'Hız 4×'; otomatikAyarla(1);
};
btn('btnEv').onclick = () => {                 // Evren 0: yıldız mahallesinden çilek bahçesine (bizim evren, döngü -1'in kozmik yarısı)
  hedefP = P = -C + A + B + (KOZMIK[0].e - 18.3); durHedef = -C + A + B + (KOZMIK[0].e - INSAN_E) - 0.05;
  hizIdx = 0; btn('btnHiz').textContent = 'Hız 1×'; otomatikAyarla(1);
};
btn('btnSes').onclick = () => sesAyarla(!SES.acik);
btn('btnTohum').onclick = () => {""")
rep("// Test ve inceleme için (Luna'nın teknik incelemesi bunu kullanabilir)", open('araclar/sinema.js', encoding='utf-8').read() + "\n// Test ve inceleme için (Luna'nın teknik incelemesi bunu kullanabilir)")
rep("  tohumAyarla(t) { KOK = t; evrenOzellikCache.clear(); },",
    "  tohumAyarla(t) { KOK = t; evrenOzellikCache.clear(); },\n  olcum, GORSEL, filtreVar, modAyarla(m) { mod = m; modYaz(); }, otomatikAyarla, kopruIlerleme, yolculuk,")
open((yayin + '/index.html') if yayin else sys.argv[1], 'w', encoding='utf-8').write(src)
