# Kapı + Makro Dünya V1: iskelet + mikro_modul.js + makro_modul.js + gömülü görseller
import base64, json, sys
src = open('motor/sonsuz-evrenler-v0.1.html', encoding='utf-8').read()
meta = json.load(open('gorseller/islenmis/mikro.json')); meta.update(json.load(open('gorseller/islenmis/makro.json')))
for ad, g in meta.items():
    g['veri'] = 'data:image/webp;base64,' + base64.b64encode(open('gorseller/islenmis/' + g['dosya'], 'rb').read()).decode()
modul = open('araclar/mikro_modul.js', encoding='utf-8').read().replace('__MIKRO_VERI__', json.dumps(meta, ensure_ascii=False))
modul += open('araclar/makro_modul.js', encoding='utf-8').read()

def rep(old, new):
    global src
    assert src.count(old) == 1, (old[:70], src.count(old))
    src = src.replace(old, new)

rep('<title>Sonsuz Evrenler — Çirkin İskelet V0.1</title>', '<title>Sonsuz Evrenler — Kapı + Makro Dünya V1</title>')
rep('  #ipucu {', '''  #esik { position: fixed; left: 6%; right: 6%; top: 30%; text-align: center; pointer-events: none; opacity: 0;
    font: italic 300 24px/1.4 Georgia, "Times New Roman", serif; letter-spacing: .02em; color: #efe9ff;
    text-shadow: 0 0 18px rgba(160,130,255,.55), 0 1px 3px #000; }
  #bolge { font-size: 12.5px; margin-top: 2px; }
  #ipucu {''')
rep('<b>Sonsuz Evrenler — Çirkin İskelet V0.1</b><br>',
    '<b>Sonsuz Evrenler — Kapı + Makro Dünya V1</b><br>"🌌 Kapı yolculuğu": atomun içinden yeni bir evrenin galaksisine.<br>"🔈 Ses" ile sesi aç. Elle de gezebilirsin:<br>')
rep('  <div id="evren" class="soluk"></div>\n</div>',
    '  <div id="evren" class="soluk"></div>\n  <div id="bolge"></div>\n  <div id="olcum" class="soluk"></div>\n</div>\n<div id="esik">Bilginin bittiği yerde, ihtimaller başlar.</div>')
rep('  <button id="btnBasa">Başa dön</button>',
    '  <button id="btnBasa">Başa dön</button>\n  <button id="btnKapi">🌌 Kapı yolculuğu</button>\n  <button id="btnMikro">🔬 Mikro yolculuk</button>\n  <button id="btnSes">🔈 Ses: kapalı</button>\n  <button id="btnMod" class="aktif">Mod: Canlı</button>')
rep("  { ad: 'Doku',                tur: 'doku',     e: -3.3  }, // ~0,5 mm",
    "  { ad: 'Doku',                tur: 'doku',     e: -4.3  }, // ~50 µm görüş alanı (Mikro Dünya V1)")
rep("const GALAKSI_TURLERI = ['sarmal', 'çubuklu sarmal', 'eliptik', 'düzensiz'];",
    "const GALAKSI_TURLERI = ['sarmal', 'sarmal', 'sarmal', 'sarmal'];   // Makro V1: yalnız sarmal galaksi görseli var (D-005)")
rep('// Her nesne türü için basit bir çizim. cx, cy = ekran merkezi; R = yarıçap (piksel)',
    modul + '\n// Her nesne türü için basit bir çizim. cx, cy = ekran merkezi; R = yarıçap (piksel)')
rep('function nesneCiz(o, cx, cy, R, zaman) {\n', 'function nesneCiz(o, cx, cy, R, zaman) {\n  if (mikroCiz(o, cx, cy, R, zaman)) return;\n')
rep('    if (R > DIAG * 50) {', '    if (R > DIAG * 50 && !(mod !== 2 && MIKRO_TURLER.has(o.tur))) {')
rep("  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);", "  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);\n  ortamGuncelle(); olcum.parcacik = 0; olcum.buyutme = 0; olcum.parca = 0;")
# köprüde otomatik yolculuk yavaşlar; kapı yolculuğu galaksi kolunda durur
rep("  if (otomatik) hedefP += otomatik * HIZLAR[hizIdx] * dt;",
    "  if (otomatik) hedefP += otomatik * HIZLAR[hizIdx] * dt * (konumBilgisi(P).kopru ? 0.5 : 1);\n  if (otomatik === 1 && durHedef !== null && P >= durHedef) { otomatikAyarla(0); durHedef = null; }")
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
btn('btnKapi').onclick = () => yolculuk(-12.5, 19.5);
btn('btnSes').onclick = () => sesAyarla(!SES.acik);
btn('btnTohum').onclick = () => {""")
rep("  tohumAyarla(t) { KOK = t; evrenOzellikCache.clear(); },",
    "  tohumAyarla(t) { KOK = t; evrenOzellikCache.clear(); },\n  olcum, GORSEL, filtreVar, modAyarla(m) { mod = m; modYaz(); }, otomatikAyarla, kopruIlerleme, yolculuk,")
open(sys.argv[1], 'w', encoding='utf-8').write(src)
