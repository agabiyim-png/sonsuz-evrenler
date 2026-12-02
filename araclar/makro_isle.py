# Makro Dünya V1: Luna'nın kozmik görsellerini işler -> gorseller/islenmis/*.webp + makro.json
import json, numpy as np, cv2
from PIL import Image
from scipy import ndimage
H = 'gorseller/ham/'; O = 'gorseller/islenmis/'
def yukle(f): return np.asarray(Image.open(H + f).convert('RGB')).astype(np.float32)
def kaydet(ad, a, alfa, boyut=None, q=82):
    im = Image.fromarray(np.dstack([a, alfa * 255]).clip(0, 255).astype(np.uint8), 'RGBA')
    if boyut: im = im.resize(boyut, Image.LANCZOS)
    im.save(O + ad, 'WEBP', quality=q, method=6)
def siyah_seffaf(a):
    return ndimage.gaussian_filter(np.clip((a.max(2) - 8) / 28, 0, 1), 0.7)
def kenar_son(a, ic=0.72):
    h, w, _ = a.shape; yy, xx = np.mgrid[0:h, 0:w]
    r = np.hypot(xx - w / 2, yy - h / 2) / (w / 2)
    return np.clip((1.0 - r) / (1.0 - ic), 0, 1)
def daire_maske(a, cx, cy, R):
    h, w, _ = a.shape; yy, xx = np.mgrid[0:h, 0:w]; r = np.hypot(xx - cx, yy - cy) / R
    parilti = np.clip((a.max(2) - 10) / 60, 0, 1) * np.clip((1.08 - r) / 0.08, 0, 1)   # kenardaki ışıma kalsın
    return np.maximum(np.clip((0.995 - r) / 0.015, 0, 1), parilti)

meta = {}
# Sarmal galaksi: Luna'nın görselindeki hedef işareti, galaksinin 180° döndürülmüş kendi kolundan alınan yamayla silinir
a = yukle('galaksi-sarmal-luna.png'); h, w, _ = a.shape
M = cv2.getRotationMatrix2D((600, 590), 180, 1.0); rot = cv2.warpAffine(a, M, (w, h))
yy, xx = np.mgrid[0:h, 0:w]; r = np.hypot(xx - 934, yy - 648)
m = np.clip((112 - r) / 24, 0, 1)
cizgi = ((abs(yy - 648) < 7) & (abs(xx - 934) < 112)) | ((abs(xx - 934) < 7) & (abs(yy - 648) < 112))
m = np.maximum(m, cv2.GaussianBlur(cizgi.astype(np.float32), (0, 0), 3) * 1.5).clip(0, 1)[..., None]
a = a * (1 - m) + rot * m
Image.fromarray(a.clip(0, 255).astype(np.uint8)).save(H + 'galaksi-sarmal-temiz.png')
kaydet('galaksi-sarmal.webp', a, siyah_seffaf(a)); meta['galaksi'] = dict(dosya='galaksi-sarmal.webp', yaricap=610, hedef=[930, 630])

a = yukle('evren-a-luna.png'); kaydet('evren-a.webp', a, daire_maske(a, 620, 613, 612)); meta['evren_a'] = dict(dosya='evren-a.webp', yaricap=612, hedef=[629, 579])
a = yukle('evren-b-luna.png'); kaydet('evren-b.webp', a, daire_maske(a, 627, 615, 612)); meta['evren_b'] = dict(dosya='evren-b.webp', yaricap=612, hedef=[621, 584])
for ad, f, hedef in [('ag_a', 'kozmik-ag-a-luna.png', [627, 584]), ('ag_b', 'kozmik-ag-b-luna.png', [634, 594]),
                     ('ag_c', 'kozmik-ag-c-luna.png', [664, 564]), ('superkume', 'superkume-luna.png', [645, 587]),
                     ('kol', 'galaksi-kolu-luna.png', [627, 600])]:
    a = yukle(f); kaydet(ad + '.webp', a, kenar_son(a)); meta[ad] = dict(dosya=ad + '.webp', yaricap=627, hedef=hedef)

# Parça sayfaları
for ad, f in [('galaksi', 'parcalar-galaksi-luna.png'), ('bulutsu', 'parcalar-bulutsu-luna.png')]:
    a = yukle(f); L = a.max(2); m = L > 30
    lab, n = ndimage.label(ndimage.binary_dilation(m, iterations=3))
    alan = ndimage.sum(m, lab, range(1, n + 1)); kut = ndimage.find_objects(lab)
    buyuk = [k for k in range(n) if alan[k] >= 2500]
    mer = lambda k: ((kut[k][1].start + kut[k][1].stop) / 2, (kut[k][0].start + kut[k][0].stop) / 2)
    gr = {k: [k] for k in buyuk}
    for k in range(n):                                   # yalnız gerçekten yakın, orta boy parçaları birleştir (arka plan yıldızlarını alma)
        if k in gr or alan[k] < 150: continue
        cx, cy = mer(k); en = min(buyuk, key=lambda b: (mer(b)[0] - cx) ** 2 + (mer(b)[1] - cy) ** 2)
        if ((mer(en)[0] - cx) ** 2 + (mer(en)[1] - cy) ** 2) ** 0.5 < 140: gr[en].append(k)
    parcalar, renkler = [], []
    for b, ks in gr.items():
        x0 = min(kut[k][1].start for k in ks); x1 = max(kut[k][1].stop for k in ks)
        y0 = min(kut[k][0].start for k in ks); y1 = max(kut[k][0].stop for k in ks)
        parcalar.append([int(x0), int(y0), int(x1 - x0), int(y1 - y0)])
        bol = a[y0:y1, x0:x1]; mm = bol.max(2) > 40
        renkler.append('#%02x%02x%02x' % tuple(int(v) for v in (bol[mm].mean(0) if mm.any() else [128] * 3)))
    sira = sorted(range(len(parcalar)), key=lambda i: (parcalar[i][1] // 200, parcalar[i][0]))
    parcalar = [parcalar[i] for i in sira]; renkler = [renkler[i] for i in sira]
    kaydet('parcalar-' + ad + '.webp', a, siyah_seffaf(a), boyut=(627, 627), q=80)
    meta['parca_' + ad] = dict(dosya='parcalar-' + ad + '.webp', olcek=0.5, parcalar=parcalar, renkler=renkler)
    print(ad, len(parcalar), [(i, (p[0] + p[2] // 2), (p[1] + p[3] // 2)) for i, p in enumerate(parcalar)])
# Galaksi tipleri (E-005…E-007). Hedef: çubukluda bir kolun üzerinde, düzensizde pembe yıldız oluşum bölgesi,
# eliptikte (kol yok) merkezden uzakça, büyük eksen üzerinde sakin yıldız denizi
for ad, f, yaricap, hedef in [('galaksi_cubuklu', 'galaksi-cubuklu-luna.png', 585, [921, 358]),
                              ('galaksi_eliptik', 'galaksi-eliptik-luna.png', 500, [800, 470]),
                              ('galaksi_duzensiz', 'galaksi-duzensiz-luna.png', 540, [1042, 733])]:
    a = yukle(f); kaydet(ad + '.webp', a, siyah_seffaf(a)); meta[ad] = dict(dosya=ad + '.webp', yaricap=yaricap, hedef=hedef)
# Evren 0'ın yeryüzü: Dünya → Anadolu → vadi → Dereboğazı → çilek bahçesi (Makro V2-B)
def kenar_dikdortgen(a, pay=160):                     # hedef kenara yakın olabileceği için daire değil, kenarlardan söndür
    h, w, _ = a.shape; yy, xx = np.mgrid[0:h, 0:w]
    d = np.minimum(np.minimum(xx, w - 1 - xx), np.minimum(yy, h - 1 - yy))
    return np.clip(d / pay, 0, 1)
a = yukle('dunya-luna.png'); kaydet('dunya.webp', a, daire_maske(a, 626, 620, 605))
meta['dunya'] = dict(dosya='dunya.webp', yaricap=605, hedef=[705, 621])            # hedef: Kahramanmaraş civarı (yaklaşık)
a = yukle('anadolu-luna.png'); kaydet('anadolu.webp', a, kenar_dikdortgen(a))
meta['anadolu'] = dict(dosya='anadolu.webp', yaricap=627, hedef=[580, 640])        # hedef: ortadaki göl kıyısı (sonraki durak da bir göl)
a = yukle('vadi-baraj-luna.png'); h, w, _ = a.shape; yy = np.mgrid[0:h, 0:w][0]
gok = np.clip((yy - 200) / 180, 0, 1)                                              # eğik bakış: gökyüzü ve ufuk görünmesin
kaydet('vadi.webp', a, kenar_dikdortgen(a) * gok)
meta['vadi'] = dict(dosya='vadi.webp', yaricap=627, hedef=[960, 790])              # hedef: göl kıyısındaki köy
a = yukle('kasaba-dereboğazi-luna.png'); kaydet('kasaba.webp', a, kenar_dikdortgen(a))
meta['kasaba'] = dict(dosya='kasaba.webp', yaricap=627, hedef=[735, 760])          # hedef: bir evin bahçesi
a = yukle('bahce-cilek-luna.png'); kaydet('bahce.webp', a, kenar_dikdortgen(a))
meta['bahce'] = dict(dosya='bahce.webp', yaricap=627, hedef=[760, 830])            # hedef: çilek sıraları
# Paket B ve D (ikinci teslim): yukarıdan bakışlı vadi, camili Dereboğazı, ortasında insan olan bahçe, insan, el, deri.
# Eskiler (eğik vadi, ilk kasaba, çilek terası) yerine bunlar kullanılıyor: hepsi tam yukarıdan ve insan bahçenin ortasında.
for ad, f, hedef in [('vadi', 'vadi-2-luna.png', [770, 330]),        # gölün kıyısındaki köy
                     ('kasaba', 'kasaba-dereboğazi-2-luna.png', [660, 700]),
                     ('insan', 'insan-luna.png', [1120, 245]),        # açık avuç
                     ('el', 'el-luna.png', [580, 650]),               # avuç içi
                     ('deri', 'deri-luna.png', [627, 627])]:
    a = yukle(f); kaydet(ad + '.webp', a, kenar_dikdortgen(a)); meta[ad] = dict(dosya=ad + '.webp', yaricap=627, hedef=hedef)
# Paket A: yıldız, gezegenler, uydu. disk: görseldeki gezegen diskinin merkezi ve yarıçapı (piksel)
def disk_kaydet(ad, a, cx, cy, R, hedef, boyut=None):
    kaydet(ad + '.webp', a, daire_maske(a, cx, cy, R), boyut=boyut)
    k = (boyut[0] / a.shape[1]) if boyut else 1
    meta[ad] = dict(dosya=ad + '.webp', yaricap=R * k, hedef=[hedef[0] * k, hedef[1] * k], disk=[cx * k, cy * k, R * k],
                    boyut=(boyut[0] if boyut else a.shape[1]))
a = yukle('yildiz-luna.png'); kaydet('yildiz.webp', a, siyah_seffaf(a), boyut=(627, 627))
meta['yildiz'] = dict(dosya='yildiz.webp', yaricap=220, hedef=[311, 300], disk=[311, 300, 220], boyut=627)
meta['dunya']['disk'] = [626, 620, 605]
for ad, f, cx, cy, R, hedef in [('gz_col', 'gezegen-col-luna.png', 621, 617, 598, [745, 640]),
                                ('gz_buz', 'gezegen-buz-luna.png', 620, 612, 597, [700, 700]),
                                ('gz_volkan', 'gezegen-volkan-luna.png', 615, 612, 596, [560, 700]),
                                ('gz_orman', 'gezegen-orman-luna.png', 622, 612, 600, [720, 560]),
                                ('ay', 'uydu-ay-luna.png', 621, 616, 583, [621, 616])]:
    disk_kaydet(ad, yukle(f), cx, cy, R, hedef)
disk_kaydet('gz_okyanus', yukle('gezegen-okyanus-2-luna.png'), 627, 627, 610, [720, 600])   # H-005 (tam çözünürlük)
# H-001…H-004: bahçeler. Hedef: insanın görselin sağındaki açık avucu (insan görselinin hedefiyle aynı el).
# yaricap: bahçedeki insan, insan görselindeki insanla aynı boyda görünsün (kol açıklığına göre)
for ad, f, yaricap, hedef in [('bahce', 'bahce-dunya-2-luna.png', 657, [757, 520]),
                              ('bahce_h1', 'bahce-hayal-1-luna.png', 882, [796, 474]),
                              ('bahce_h2', 'bahce-hayal-2-luna.png', 930, [803, 443])]:
    a = yukle(f); kaydet(ad + '.webp', a, kenar_dikdortgen(a)); meta[ad] = dict(dosya=ad + '.webp', yaricap=yaricap, hedef=hedef)
a = yukle('epidermis-luna.png'); kaydet('epidermis.webp', a, kenar_dikdortgen(a))
meta['epidermis'] = dict(dosya='epidermis.webp', yaricap=627, hedef=[594, 470])       # dikenli katmanda bir hücre
json.dump(meta, open(O + 'makro.json', 'w'), indent=1)
