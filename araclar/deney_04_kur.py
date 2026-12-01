# Mikro Dünya V1: iskelet motoru (motor/sonsuz-evrenler-v0.1.html) + araclar/mikro_modul.js + gömülü görseller
import base64, json, sys
src = open('motor/sonsuz-evrenler-v0.1.html', encoding='utf-8').read()
meta = json.load(open('gorseller/islenmis/mikro.json'))
for ad, g in meta.items():
    g['veri'] = 'data:image/webp;base64,' + base64.b64encode(open('gorseller/islenmis/' + g['dosya'], 'rb').read()).decode()
modul = open('araclar/mikro_modul.js', encoding='utf-8').read().replace('__MIKRO_VERI__', json.dumps(meta, ensure_ascii=False))

def rep(old, new):
    global src
    assert src.count(old) == 1, (old[:70], src.count(old))
    src = src.replace(old, new)

rep('<title>Sonsuz Evrenler — Çirkin İskelet V0.1</title>', '<title>Sonsuz Evrenler — Mikro Dünya V1</title>')
rep('<b>Sonsuz Evrenler — Çirkin İskelet V0.1</b><br>',
    '<b>Sonsuz Evrenler — Mikro Dünya V1</b><br>"🔬 Mikro yolculuk"a bas: dokudan protonun içine kendiliğinden yakınlaşır.<br>Elle de gezebilirsin:<br>')
rep('  <div id="evren" class="soluk"></div>\n</div>', '  <div id="evren" class="soluk"></div>\n  <div id="olcum" class="soluk"></div>\n</div>')
rep('  <button id="btnBasa">Başa dön</button>',
    '  <button id="btnBasa">Başa dön</button>\n  <button id="btnMikro">🔬 Mikro yolculuk</button>\n  <button id="btnMod" class="aktif">Mod: Canlı</button>')
# Ölçek atlası: dokunun görüş alanı Luna'nın doku görseline uyduruldu (hücreler ~20 µm görünsün)
rep("  { ad: 'Doku',                tur: 'doku',     e: -3.3  }, // ~0,5 mm",
    "  { ad: 'Doku',                tur: 'doku',     e: -4.3  }, // ~50 µm görüş alanı (Mikro Dünya V1)")
rep('// Her nesne türü için basit bir çizim. cx, cy = ekran merkezi; R = yarıçap (piksel)',
    modul + '\n// Her nesne türü için basit bir çizim. cx, cy = ekran merkezi; R = yarıçap (piksel)')
rep('function nesneCiz(o, cx, cy, R, zaman) {\n', 'function nesneCiz(o, cx, cy, R, zaman) {\n  if (mikroCiz(o, cx, cy, R, zaman)) return;\n')
rep('    if (R > DIAG * 50) {', '    if (R > DIAG * 50 && !(mod !== 2 && MIKRO_TURLER.has(o.tur))) {')
rep("  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);", "  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);\n  ortamGuncelle(); olcum.parcacik = 0; olcum.buyutme = 0; olcum.parca = 0;")
rep("  bilgiGuncelle(gorunur);\n  requestAnimationFrame(kare);",
"""  bilgiGuncelle(gorunur);
  olcum.fps += ((dt > 0 ? 1 / dt : 60) - olcum.fps) * 0.05;
  const satir = `${Math.round(olcum.fps)} kare/sn` + (olcum.parcacik ? ` · ${olcum.parcacik} canlı yapı` : '');
  if (satir !== olcum.satir) { olcum.satir = satir; btn('olcum').textContent = satir; }
  requestAnimationFrame(kare);""")
rep("btn('btnTohum').onclick = () => {",
"""const MODLAR = ['Canlı', 'Sadece görseller', 'Çirkin'];
function modYaz() { btn('btnMod').textContent = 'Mod: ' + MODLAR[mod]; btn('btnMod').classList.toggle('aktif', mod === 0); }
btn('btnMod').onclick = () => { mod = (mod + 1) % 3; modYaz(); };
modYaz();
btn('btnMikro').onclick = () => {        // dokudan başlayıp yavaşça içeri
  const n = Math.floor(P / C); hedefP = P = n * C + (INSAN_E - (-4.3)) - 0.6;
  hizIdx = 0; btn('btnHiz').textContent = 'Hız 1×'; otomatikAyarla(1); };
btn('btnTohum').onclick = () => {""")
rep("  tohumAyarla(t) { KOK = t; evrenOzellikCache.clear(); },",
    "  tohumAyarla(t) { KOK = t; evrenOzellikCache.clear(); },\n  olcum, GORSEL, filtreVar, modAyarla(m) { mod = m; modYaz(); }, otomatikAyarla,")
open(sys.argv[1], 'w', encoding='utf-8').write(src)
