"""Generate the simulated brain-phantom figures in public/figures/ (run: python3 scripts/make_figures.py .).

All images are synthetic (no patient data): an axial slice at the basal-ganglia level with a
folded cortical ribbon around white matter, rendered as T1 MRI, AV45 PET, FDG-like PET,
low-dose PET and its sinogram. phantom-fdg.png is what the homepage reconstructs live.
"""
import os, sys
import numpy as np
from PIL import Image
from scipy import ndimage
from skimage.transform import radon

OUT = os.path.join(sys.argv[1], "public", "figures")
os.makedirs(OUT, exist_ok=True)
N = 512
rng = np.random.default_rng(11)


def radial_noise(freqs, amps, seed):
    r = np.random.default_rng(seed)
    out = np.zeros_like(th)
    for f, a in zip(freqs, amps):
        out += a * r.uniform(.5, 1) * np.cos(f * th + r.uniform(0, 2 * np.pi))
    return out


y, x = np.mgrid[-1:1:N * 1j, -1:1:N * 1j]
th = np.arctan2(y, x)


def ell(cx, cy, a, b, ang=0.0):
    c, s = np.cos(ang), np.sin(ang)
    xr = (x - cx) * c + (y - cy) * s
    yr = -(x - cx) * s + (y - cy) * c
    return (xr / a) ** 2 + (yr / b) ** 2


base=np.sqrt(ell(0,0.02,0.68,0.84))
outline=1+radial_noise([2,3,5,7],[.015,.012,.008,.006],1)
brain=base<outline
# folded white-matter surface: narrow, deep, irregular sulci
r=np.random.default_rng(5)
K=46
centres=np.sort(r.uniform(-np.pi,np.pi,K))
depth=np.zeros_like(th)
for c in centres:
    d=np.angle(np.exp(1j*(th-c)))
    depth=np.maximum(depth, r.uniform(.10,.30)*np.exp(-(d/r.uniform(.022,.04))**2))
wm_r=(0.935+radial_noise([4,9,13],[.012,.01,.008],4))-depth
rn=base/outline
wm=(rn<wm_r)
# deep nuclei region is white matter too (filled later)
dist=ndimage.distance_transform_edt(~wm)
t_px=13
cortex=brain&~wm&(dist<=t_px)
sulci=brain&~wm&(dist>t_px)
fiss=(np.abs(x-0.004*np.sin(9*y))<0.008)&(np.abs(y)>0.60)
cortex&=~fiss
# deep structures at the basal-ganglia level (top of image = anterior)
fh=(ell(-0.075,-0.17,0.035,0.13,0.45)<1)|(ell(0.075,-0.17,0.035,0.13,-0.45)<1)   # frontal horns
v3=(np.abs(x)<0.012)&(y>0.02)&(y<0.25)                                              # third ventricle
atria=(ell(-0.2,0.38,0.045,0.07,-0.5)<1)|(ell(0.2,0.38,0.045,0.07,0.5)<1)
vent=fh|v3|atria
caud=(ell(-0.15,-0.13,0.05,0.09,0.35)<1)|(ell(0.15,-0.13,0.05,0.09,-0.35)<1)
put=(ell(-0.29,0.0,0.06,0.15,-0.2)<1)|(ell(0.29,0.0,0.06,0.15,0.2)<1)
thal=((ell(-0.075,0.14,0.065,0.11)<1)|(ell(0.075,0.14,0.065,0.11)<1))&~v3
head=ell(0,0.02,0.79,0.95)<1; skull=head&~(ell(0,0.02,0.73,0.90)<1)

het = ndimage.gaussian_filter(rng.random((N, N)), 10)
het = (het - het.mean()) / het.std()


def compose(v, hetamp=0.05):
    img = np.zeros((N, N))
    img[head] = v.get("scalp", 0)
    img[skull] = v.get("skull", 0)
    img[brain] = v.get("csf", 0)
    img[wm & brain] = v["wm"]
    img[cortex] = v["gm"]
    img[sulci] = v.get("csf", 0)
    img[put] = v["str"]
    img[caud] = v["str"]
    img[thal] = v["thal"]
    img[vent] = v.get("csf", 0)
    img[fiss & brain] = v.get("csf", 0)
    return img * (1 + hetamp * het)


def tracer(v):
    stops = np.array([[0, 11, 7, 24], [.22, 42, 20, 88], [.5, 184, 50, 107], [.78, 240, 138, 36], [1, 252, 231, 160]], float)
    v = np.clip(v, 0, 1)
    return np.stack([np.interp(v, stops[:, 0], stops[:, i + 1]) for i in range(3)], -1).astype(np.uint8)


def save(arr, name, size=320, cmap=None):
    small = ndimage.zoom(arr, size / N, order=1)
    if cmap == "tracer":
        im = Image.fromarray(tracer(small))
    else:
        im = Image.fromarray((np.clip(small, 0, 1) * 255).astype(np.uint8)).convert("RGB")
    im.save(os.path.join(OUT, name), quality=84, method=6)


# FDG-like activity: hero phantom and DuSS figures
fdg = ndimage.gaussian_filter(compose({"wm": .26, "gm": 1, "str": .95, "thal": .85, "csf": .03}), 2.2)
fdg /= fdg.max()
hero = ndimage.zoom(ndimage.gaussian_filter(fdg, 1.2), 160 / N, order=1)
Image.fromarray((np.clip(hero, 0, 1) * 255).astype(np.uint8)).save(os.path.join(OUT, "phantom-fdg.png"))

recon = ndimage.gaussian_filter(fdg, 1.6)
save(recon / recon.max(), "pet-recon.webp", cmap="tracer")
counts = rng.poisson(fdg * 9.0) / 9.0
low = ndimage.gaussian_filter(counts, 1.5)
save(low / np.percentile(low, 99.7), "pet-lowdose.webp", cmap="tracer")
sino = radon(ndimage.zoom(fdg, 0.5, order=1), theta=np.linspace(0, 180, 180, endpoint=False), circle=False)
sino = rng.poisson(sino / sino.max() * 140) / 140.0
sino = ndimage.zoom(sino.T, (320 / sino.shape[1], 320 / sino.shape[0]), order=1)
Image.fromarray(tracer(np.clip(sino / np.percentile(sino, 99.5), 0, 1))).save(os.path.join(OUT, "sino-lowdose.webp"), quality=84, method=6)

# AV45 amyloid-positive pattern: high white matter, patchy cortical uptake
patch = ndimage.gaussian_filter(rng.random((N, N)), 18)
patch = (patch - patch.min()) / (patch.max() - patch.min())
av = compose({"wm": .70, "gm": .50, "str": .60, "thal": .58, "csf": .03})
av[cortex] *= .7 + .7 * patch[cortex]
av = ndimage.gaussian_filter(av, 3.5)
save(av / (av.max() * 1.12), "pet-av45.webp", cmap="tracer")

# T1-weighted MRI
t1 = compose({"wm": .88, "gm": .55, "str": .66, "thal": .72, "csf": .07, "scalp": .6, "skull": .05}, .02)
t1 = ndimage.gaussian_filter(t1, 1.0) + rng.normal(0, .015, (N, N))
save(np.clip(t1, 0, 1), "mri-t1.webp")
print(sorted(os.listdir(OUT)))
