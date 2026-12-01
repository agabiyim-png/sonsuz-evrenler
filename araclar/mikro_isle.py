# Mikro Dünya V1: Luna'nın ham görsellerini işler -> gorseller/islenmis/*.webp + gorseller/islenmis/mikro.json
import json, numpy as np
from PIL import Image
from scipy import ndimage
H = 'gorseller/ham/'; O = 'gorseller/islenmis/'

def siyah_seffaf(a, ic_maske=None):
    L = a.max(2)
    alfa = np.clip((L - 8) / 28, 0, 1)
    if ic_maske is not None: alfa = np.maximum(alfa, ic_maske)
    return ndimage.gaussian_filter(alfa, 0.7)

def kaydet(ad, a, alfa, boyut=None, q=86):
    im = Image.fromarray(np.dstack([a, alfa * 255]).clip(0, 255).astype(np.uint8), 'RGBA')
    if boyut: im = im.resize(boyut, Image.LANCZOS)
    im.save(O + ad, 'WEBP', quality=q, method=6)

def yukle(f): return np.asarray(Image.open(H + f).convert('RGB')).astype(np.float32)

meta = {'hucre': dict(dosya='hucre-01.webp', yaricap=618.2, hedef=[566.9, 592.8])}   # G-001 (Deney 03A'da işlendi)
# --- Ana duraklar. yaricap: durağın gerçek boyutuna karşılık gelen yarıçap (piksel); hedef: yakınlaşma noktası
# Doku: tam dolu görsel -> kenarları yumuşakça sön
a = yukle('doku-01-luna.png'); h, w, _ = a.shape
yy, xx = np.mgrid[0:h, 0:w]; r = np.hypot(xx - w / 2, yy - h / 2) / (w / 2)
kaydet('doku-01.webp', a, np.clip((1.0 - r) / 0.25, 0, 1))
meta['doku'] = dict(dosya='doku-01.webp', yaricap=627, hedef=[715, 875])           # hedef: alttaki hücrenin merkezi
for ad, f, yaricap, hedef in [('mitokondri', 'mitokondri-01-luna.png', 615, [627, 597]),
                              ('ribozom', 'ribozom-01-luna.png', 525, [1165, 505]),   # hedef: yeni zincirin ucu
                              ('protein', 'protein-01-luna.png', 571, [629, 612])]:
    a = yukle(f)
    kaydet(ad + '-01.webp', a, siyah_seffaf(a))
    meta[ad] = dict(dosya=ad + '-01.webp', yaricap=yaricap, hedef=hedef)

# --- Parça sayfaları: siyah zemin üzerindeki parçaları otomatik ayır
for ad, f in [('hucre', 'parcalar-hucre-luna.png'), ('matriks', 'parcalar-matriks-luna.png'),
              ('molekul', 'parcalar-molekul-luna.png')]:
    a = yukle(f); L = a.max(2)
    m = L > 30
    lab, n = ndimage.label(ndimage.binary_dilation(m, iterations=2))
    alan = ndimage.sum(m, lab, range(1, n + 1))
    kutular = ndimage.find_objects(lab)
    buyuk = [k for k in range(n) if alan[k] >= 4000]
    def merkez(k): sl = kutular[k]; return ((sl[1].start + sl[1].stop) / 2, (sl[0].start + sl[0].stop) / 2)
    gruplar = {k: [k] for k in buyuk}
    for k in range(n):                                   # küçük uydu parçaları en yakın büyük parçaya ekle
        if k in gruplar or alan[k] < 30: continue
        cx, cy = merkez(k)
        en = min(buyuk, key=lambda b: (merkez(b)[0] - cx) ** 2 + (merkez(b)[1] - cy) ** 2)
        if ((merkez(en)[0] - cx) ** 2 + (merkez(en)[1] - cy) ** 2) ** 0.5 < 220: gruplar[en].append(k)
    parcalar = []
    for b, ks in gruplar.items():
        x0 = min(kutular[k][1].start for k in ks); x1 = max(kutular[k][1].stop for k in ks)
        y0 = min(kutular[k][0].start for k in ks); y1 = max(kutular[k][0].stop for k in ks)
        parcalar.append([int(x0), int(y0), int(x1 - x0), int(y1 - y0)])
    parcalar.sort(key=lambda p: (p[1] // 150, p[0]))
    # yarım çözünürlük yeter: parçalar ekranda küçük
    kaydet('parcalar-' + ad + '.webp', a, siyah_seffaf(a), boyut=(627, 627), q=84)
    renkler = []
    for x, y, w_, h_ in parcalar:                      # uzaktan nokta olarak çizilirken kullanılacak ortalama renk
        bol = a[y:y + h_, x:x + w_]; mm = bol.max(2) > 40
        c = bol[mm].mean(0) if mm.any() else np.array([128, 128, 128])
        renkler.append('#%02x%02x%02x' % tuple(int(v) for v in c))
    meta['parca_' + ad] = dict(dosya='parcalar-' + ad + '.webp', olcek=0.5,
                               parcalar=parcalar, renkler=renkler)
    print(ad, len(parcalar), 'parça', [p[2:] for p in parcalar])
json.dump(meta, open(O + 'mikro.json', 'w'), indent=1)
