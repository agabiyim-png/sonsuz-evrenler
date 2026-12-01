import sys, numpy as np
from PIL import Image
from scipy import ndimage
src, dst = sys.argv[1], sys.argv[2]
a = np.asarray(Image.open(src).convert('RGB')).astype(np.float32)
h, w, _ = a.shape
L = a.max(2)
# hücre diski: siyah olmayan alanın doldurulmuş hali
m = ndimage.binary_fill_holes(ndimage.binary_closing(L > 25, iterations=4))
lab, n = ndimage.label(m); sz = ndimage.sum(m, lab, range(1, n+1)); m = lab == (np.argmax(sz)+1)
ys, xs = np.where(m)
cx, cy = (xs.min()+xs.max())/2, (ys.min()+ys.max())/2
R = ((xs.max()-xs.min()) + (ys.max()-ys.min()))/4
# alfa: dış kısımda parlaklıktan, iç kısımda tam opak
yy, xx = np.mgrid[0:h, 0:w]; r = np.hypot(xx-cx, yy-cy) / R
lum_alpha = np.clip((L - 6) / 30, 0, 1)
ic = np.clip((0.97 - r) / 0.05, 0, 1)          # 0.92R içi tam opak
alpha = np.maximum(ic, lum_alpha)
alpha = ndimage.gaussian_filter(alpha, 0.8)
# koyu kenarlarda siyah halka kalmasın: rengi alfa ile normalize etme, sadece kes
out = np.dstack([a, alpha*255]).clip(0,255).astype(np.uint8)
Image.fromarray(out, 'RGBA').save(dst, 'WEBP', quality=88, method=6)
print(f'merkez=({cx:.1f},{cy:.1f}) R={R:.1f} boyut={w}x{h}')
