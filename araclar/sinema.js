
// =====================================================================
// SİNEMATİK MOD (Aşama: son düzlük, adım 1)
// Tam ekran, yalnız görüntü. Dokununca küçük bir menü açılır, kendiliğinden kaybolur.
// Geliştirici görünümü: menüdeki ⚙ ya da adres sonuna ?gelistirici=1
// =====================================================================
let sinema = !new URLSearchParams(location.search).has('gelistirici');
let hizCarpan = 1;
const SINEMA_HIZ = [['Yavaş', 1], ['Normal', 2], ['Hızlı', 5]];   // HIZLAR[0] (0,5 onluk/sn) ile çarpılır
let sinemaHiz = 1, menuZaman = null, kilit = null;
document.body.classList.toggle('sinema', sinema);

function menuGoster() {
  if (!sinema) return;
  const m = btn('sinemaMenu'); m.classList.add('acik');
  clearTimeout(menuZaman); menuZaman = setTimeout(() => m.classList.remove('acik'), 3500);
  menuYaz();
}
function menuYaz() {
  btn('mOynat').textContent = otomatik === 0 ? '▶' : '⏸';
  btn('mYon').textContent = otomatik === -1 ? '⏪ Dışarı' : '⏩ İçeri';
  btn('mHiz').textContent = SINEMA_HIZ[sinemaHiz][0];
  btn('mSes').textContent = SES.acik ? '🔊' : '🔈';
}
let sonYon = 1;
function sinemaHizAyarla(i) { sinemaHiz = i; hizIdx = 0; hizCarpan = SINEMA_HIZ[i][1]; }
async function ekranKilidi() {                       // yolculuk sırasında ekran kararmasın
  try { if ('wakeLock' in navigator && document.visibilityState === 'visible') kilit = await navigator.wakeLock.request('screen'); } catch (e) {}
}
document.addEventListener('visibilitychange', () => { if (sinema && document.visibilityState === 'visible') ekranKilidi(); });
function tamEkran() {
  const d = document.documentElement;
  try { if (!document.fullscreenElement && d.requestFullscreen) d.requestFullscreen({ navigationUI: 'hide' }).catch(() => {}); } catch (e) {}
}

// Dokunma (kısa ve kımıldamadan) → menü. Sürükleme ve sıkıştırma eskisi gibi yakınlaştırır.
let dokunus = null;
tuval.addEventListener('pointerdown', e => { dokunus = parmaklar.size <= 1 ? { x: e.clientX, y: e.clientY, t: performance.now() } : null; });
tuval.addEventListener('pointerup', e => {
  if (dokunus && performance.now() - dokunus.t < 350 && Math.hypot(e.clientX - dokunus.x, e.clientY - dokunus.y) < 12) menuGoster();
  dokunus = null;
});
document.addEventListener('mousemove', () => { if (sinema) { document.body.classList.add('imlec');
  clearTimeout(window._imlec); window._imlec = setTimeout(() => document.body.classList.remove('imlec'), 2500); } });

btn('mOynat').onclick = () => { otomatikAyarla(otomatik === 0 ? sonYon : 0); menuGoster(); };
btn('mYon').onclick = () => { sonYon = otomatik === -1 ? 1 : -1; otomatikAyarla(sonYon); menuGoster(); };
btn('mHiz').onclick = () => { sinemaHizAyarla((sinemaHiz + 1) % SINEMA_HIZ.length); menuGoster(); };
btn('mSes').onclick = () => { sesAyarla(!SES.acik); menuGoster(); };
btn('mTam').onclick = () => { document.fullscreenElement ? document.exitFullscreen() : tamEkran(); menuGoster(); };
btn('mGelistirici').onclick = () => { sinema = false; document.body.classList.remove('sinema'); btn('sinemaMenu').classList.remove('acik'); hizCarpan = 1; };

// Açılış: karanlıkta isim, "dokun ve başla"; dokununca Dünya'dan içeri doğru yolculuk başlar
if (sinema) {
  sinemaHizAyarla(1);
  const n0 = -C + A + B + (KOZMIK[0].e - 7.6);         // bizim evren, uzaydan Dünya
  P = hedefP = n0;
  btn('acilis').onclick = () => {
    tamEkran(); sesAyarla(true); ekranKilidi();
    sonYon = 1; otomatikAyarla(1);
    const a = btn('acilis'); a.classList.add('kapan'); setTimeout(() => a.remove(), 2600);
  };
} else btn('acilis').remove();
