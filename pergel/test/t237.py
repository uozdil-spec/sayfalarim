# t237: Hafif çelik 2. adım (b) — eğilme (4.6), kesme (4.7), ortak etki (4.8) + EN kesme karşılaştırması.
# Bağımsız Python el hesabı: kesit (dikdörtgenlerle kesin), ince cidar sektörel alan (kayma merkezi, Cw, j — AISI kapalı formülüyle de),
# Mcre (4.10.22/24/25), Fn (4.6.2), Fcrl (4.9.7/4.9.13, uç life taşıma), Mnl, distorsiyonel zincir (4.10.44–48), kesme (4.7), etkileşim (4.8).
import os, json, math, subprocess, tempfile, sys
HERE = os.path.dirname(os.path.abspath(__file__))
t = open(os.path.join(HERE, '..', 'index.html'), encoding='utf-8').read()
def seg(a, b): i = t.index(a); j = t.index(b, i); return t[i:j]
lib = ("const TRE=(a,b)=>a,fmt=n=>String(n),esc=s=>String(s),S={lang:'tr'},STLRHO=7850,YON_CE={E:200000,G:77200};\n"
       + seg('function stlRing(', '/* DIN 1025-1 IPN') + seg('const GL24=', '/* kesit özellikleri (cm birimleri)')
       + seg('const YON_HC=', '/* SVG çizimi için yay örnekleme') + seg('function hcRows(', 'function hcHtml(') + "\nmodule.exports={hcProps,hcThin,hcAxial,hcFlex,hcFlHtml,HC0};\n")
d = tempfile.mkdtemp(); open(os.path.join(d, 'lib.js'), 'w').write(lib)
open(os.path.join(d, 'run.js'), 'w').write("""const L=require('./lib.js');const C=JSON.parse(require('fs').readFileSync(0,'utf8'));
console.log(JSON.stringify(C.map(c0=>{const c=Object.assign({},L.HC0,c0),x=L.hcFlex(c);if(x.err||x.none)return x;const ax=L.hcAxial(c),h=L.hcFlHtml(c),p=L.hcProps(c,0);
 return {res:x.res,VV:x.VV,Vd:x.Vd,hw:x.hw,Aw:x.Aw,st:x.st,a1:x.a1,fP:ax.fP,fT:ax.fT,bb:p.bb,rows:x.rows.filter(r=>!r.h).map(r=>[r.k,r.v,r.ok]),en:x.en.map(r=>[r.k,r.tr,r.en]),
  gecti:h.includes('GEÇTİ'),kaldi:h.includes('KALDI'),eksik:h.includes('EKSİK'),yab:h.includes('YABANCI STANDART')};})));""")
B = dict(p='C', h=89, b=41, c=11, d=0, t=1, ri=1.5, g='S350GD', fy=350, fu=420, Lx=3, Ly=1, Lz=1, Lm=0, kp=0, An=0, Pu=0, Tu=0, Mx=0, My=0, V=0, Cb=1, sa=0)
C = []
def case(**k): o = dict(B); o.update(k); C.append(o); return len(C) - 1
cC = case(Mx=.3, V=1, Pu=5)
cCm = case(Mx=-.3, V=1, Pu=5)
cCyp = case(My=.1, Lx=1.5, Lz=1.5, Cb=1.3)
cCyn = case(My=-.1, Lx=1.5, Lz=1.5)
cZ = case(p='Z', h=200, b=70, c=20, t=2, ri=3, Mx=.5, Lx=2, Ly=2, Lz=2, Lm=.8, kp=40)
cZy = case(p='Z', h=200, b=70, c=20, t=2, ri=3, My=.2, Lx=2, Ly=2, Lz=2)
cOn = case(p='O', h=40, b=50, f=30, c=0, t=1, ri=2, Mx=-.2, V=1, Lx=1.5, Ly=1.5, Lz=1.5)
cOp = case(p='O', h=40, b=50, f=30, c=0, t=1, ri=2, Mx=.2, Lx=1.5, Ly=1.5, Lz=1.5)
cOy = case(p='O', h=40, b=50, f=30, c=0, t=1, ri=2, My=.1, Lx=1.5, Ly=1.5, Lz=1.5)
cU = case(p='U', h=100, b=50, c=0, t=1, ri=0, Mx=.3, V=2, Ly=1, Lz=1)
cS1 = case(Mx=.3, V=5, sa=60)
cS2 = case(Mx=.3, V=5, sa=120)
cS3 = case(Mx=.3, V=5, sa=200)
cT = case(Mx=.3, Tu=20)
cBr = case(Mx=.3, Ly=0)
cR = case(h=200, b=80, c=25, ri=21, t=1, Mx=.3)
cN = case()
out = subprocess.run(['node', 'run.js'], cwd=d, input=json.dumps(C), capture_output=True, text=True)
if out.returncode: print(out.stderr); sys.exit(1)
R = json.loads(out.stdout); bad = 0
def chk(nm, a, b, tol=1e-9):
    global bad
    ok = (a == b) if not isinstance(b, float) else (a is not None and abs(a - b) <= tol * max(1, abs(b)))
    print(('GEÇTİ ' if ok else 'KALDI ') + nm, a, b)
    if not ok: bad += 1
E, G, mu, pi = 200000., 77200., .3, math.pi
F = pi**2 * E / (12 * (1 - mu * mu))
# ---------------- kesin kayıpsız kesit (dikdörtgenler) ----------------
def rects(o):
    h, b, c, t1 = o['h'], o['b'], o['c'], o['t']
    if o['p'] == 'C': Rr = [(0, t1, 0, h), (t1, b, 0, t1), (t1, b, h - t1, h), (b - t1, b, t1, c), (b - t1, b, h - c, h - t1)]
    elif o['p'] == 'U': Rr = [(0, t1, 0, h), (t1, b, 0, t1), (t1, b, h - t1, h)]
    elif o['p'] == 'Z': Rr = [(0, t1, 0, h), (t1, b, h - t1, h), (b - t1, b, h - c, h - t1), (t1 - b, 0, 0, t1), (t1 - b, 2 * t1 - b, t1, c)]
    else: f = o['f']; Rr = [(0, t1, 0, h), (t1, b - t1, h - t1, h), (b - t1, b, 0, h), (t1 - f, 0, 0, t1), (b, b + f - t1, 0, t1)]
    A = sum((x1 - x0) * (y1 - y0) for x0, x1, y0, y1 in Rr)
    cx = sum((x1 - x0) * (y1 - y0) * (x0 + x1) / 2 for x0, x1, y0, y1 in Rr) / A; cy = sum((x1 - x0) * (y1 - y0) * (y0 + y1) / 2 for x0, x1, y0, y1 in Rr) / A
    Ix = sum((x1 - x0) * (y1**3 - y0**3) / 3 for x0, x1, y0, y1 in Rr) - A * cy**2; Iy = sum((y1 - y0) * (x1**3 - x0**3) / 3 for x0, x1, y0, y1 in Rr) - A * cx**2
    bb = (min(r[0] for r in Rr), min(r[2] for r in Rr), max(r[1] for r in Rr), max(r[3] for r in Rr))
    return dict(A=A, cx=cx, cy=cy, Ix=Ix, Iy=Iy, bb=bb)
# ---------------- orta çizgi + düz parçalar (bağımsız tanım) ----------------
def mid(o):
    h, b, c, t1 = o['h'], o['b'], o['c'], o['t']; q = t1 / 2
    if o['p'] == 'C':
        P = [(b - q, h - c), (b - q, h - q), (q, h - q), (q, q), (b - q, q), (b - q, c)]
        flat = [((b - q, h - c), (b - q, h - t1), 1), ((b - t1, h - q), (t1, h - q), 0), ((q, h - t1), (q, t1), 0), ((t1, q), (b - t1, q), 0), ((b - q, t1), (b - q, c), 1)]
    elif o['p'] == 'U':
        P = [(b, h - q), (q, h - q), (q, q), (b, q)]
        flat = [((b, h - q), (t1, h - q), 1), ((q, h - t1), (q, t1), 0), ((t1, q), (b, q), 1)]
    elif o['p'] == 'Z':
        P = [(b - q, h - c), (b - q, h - q), (q, h - q), (q, q), (t1 - b + q, q), (t1 - b + q, c)]
        flat = [((b - q, h - c), (b - q, h - t1), 1), ((b - t1, h - q), (t1, h - q), 0), ((q, h - t1), (q, t1), 0), ((0, q), (2 * t1 - b, q), 0), ((t1 - b + q, t1), (t1 - b + q, c), 1)]
    else:
        f = o['f']
        P = [(t1 - f, q), (q, q), (q, h - q), (b - q, h - q), (b - q, q), (b + f - t1, q)]
        flat = [((t1 - f, q), (0, q), 1), ((q, t1), (q, h - t1), 0), ((t1, h - q), (b - t1, h - q), 0), ((b - q, h - t1), (b - q, t1), 0), ((b, q), (b + f - t1, q), 1)]
    return P, flat
GP = [(-math.sqrt(.6), 5 / 9), (0, 8 / 9), (math.sqrt(.6), 5 / 9)]
def integ(P, t1, fn):   # ∫ fn(x, y, s-parametre) dA ; fn(x,y,i,u) u∈[0,1] parça içi
    s = 0
    for i in range(len(P) - 1):
        (xa, ya), (xb, yb) = P[i], P[i + 1]; L = math.hypot(xb - xa, yb - ya)
        for g, w in GP:
            u = (g + 1) / 2; s += w / 2 * L * t1 * fn(xa + u * (xb - xa), ya + u * (yb - ya), i, u)
    return s
def thin(o):
    P, _ = mid(o); t1 = o['t']
    A = integ(P, t1, lambda x, y, i, u: 1); cx = integ(P, t1, lambda x, y, i, u: x) / A; cy = integ(P, t1, lambda x, y, i, u: y) / A
    Ix = integ(P, t1, lambda x, y, i, u: (y - cy)**2); Iy = integ(P, t1, lambda x, y, i, u: (x - cx)**2); Ixy = integ(P, t1, lambda x, y, i, u: (x - cx) * (y - cy))
    def omega(xp, yp):   # sektörel alan dω = (x−xp)dy − (y−yp)dx, ilk noktadan
        w = [0]
        for i in range(len(P) - 1):
            (xa, ya), (xb, yb) = P[i], P[i + 1]; w.append(w[-1] + (xa - xp) * (yb - ya) - (ya - yp) * (xb - xa))
        return lambda i, u: w[i] + u * (w[i + 1] - w[i])
    w0 = omega(cx, cy)
    Iwx = integ(P, t1, lambda x, y, i, u: w0(i, u) * (y - cy)); Iwy = integ(P, t1, lambda x, y, i, u: w0(i, u) * (x - cx))
    # kayma merkezinde ∫ω_S X dA = ∫ω_S Y dA = 0 ; ω_S = ω_P − ex(y−y0) + ey(x−x0)
    det = Ix * Iy - Ixy**2; ex = (Iy * Iwx - Ixy * Iwy) / det; ey = (Ixy * Iwx - Ix * Iwy) / det
    wS = omega(cx + ex, cy + ey); m = integ(P, t1, lambda x, y, i, u: wS(i, u)) / A
    Cw = integ(P, t1, lambda x, y, i, u: (wS(i, u) - m)**2)
    jx = integ(P, t1, lambda x, y, i, u: (x - cx)**3 + (x - cx) * (y - cy)**2) / (2 * Iy) - ex
    jy = integ(P, t1, lambda x, y, i, u: (y - cy)**3 + (y - cy) * (x - cx)**2) / (2 * Ix) - ey
    return dict(xs=ex, ys=ey, Cw=Cw, jx=jx, jy=jy, Ix=Ix, Iy=Iy, cx=cx, cy=cy)
# ---- sektörel yöntemin doğrulanması: dudaklı C, AISI kapalı formülleri (kayma merkezi m, Cw, j: βw βf βl) ----
o = C[cC]; T0 = thin(o); h, b, c, t1 = 89., 41., 11., 1.
a_, bb_, cc = h - t1, b - t1, c - t1 / 2
Ixc = t1 * a_**3 / 12 + 2 * bb_ * t1 * (a_ / 2)**2 + 2 * (t1 * cc**3 / 12 + t1 * cc * (a_ / 2 - cc / 2)**2)
m = bb_ * t1 * (6 * cc * a_**2 + 3 * bb_ * a_**2 - 8 * cc**3) / (12 * Ixc)
Atw = t1 * (a_ + 2 * bb_ + 2 * cc); xb = (2 * bb_ * t1 * bb_ / 2 + 2 * cc * t1 * bb_) / Atw
chk('sektörel: C kayma merkezi = AISI −(m + x̄)', T0['xs'], float(-(m + xb)), 1e-9)
Cw = a_**2 * bb_**2 * t1 / 12 * (2 * a_**3 * bb_ + 3 * a_**2 * bb_**2 + 48 * cc**4 + 112 * bb_ * cc**3 + 8 * a_ * cc**3 + 48 * a_ * bb_ * cc**2 + 12 * a_**2 * cc**2 + 12 * a_**2 * bb_ * cc + 6 * a_**3 * cc) / (6 * a_**2 * bb_ + (a_ + 2 * cc)**3 - 24 * a_ * cc**2)
chk('sektörel: C Cw = AISI kapalı formül', T0['Cw'], float(Cw), 1e-9)
bw = -(t1 * xb * a_**3 / 12 + t1 * xb**3 * a_); bf = t1 / 2 * ((bb_ - xb)**4 - xb**4) + t1 * a_**2 / 4 * ((bb_ - xb)**2 - xb**2)
bl = 2 * cc * t1 * (bb_ - xb)**3 + 2 / 3 * t1 * (bb_ - xb) * ((a_ / 2)**3 - (a_ / 2 - cc)**3)
chk('sektörel: C j = AISI (βw+βf+βl)/(2Iy) − xo', T0['jx'], float((bw + bf + bl) / (2 * T0['Iy']) - T0['xs']), 1e-9)
# ---------------- eğilme zinciri (bağımsız) ----------------
def bend(o, axn, M):
    g, tw = rects(o), thin(o); t1, Fy, Cb = o['t'], o['fy'], o['Cb']; s = 1 if M >= 0 else -1; Mu = abs(M) * 1e6
    A, Ix, Iy = g['A'], g['Ix'], g['Iy']; X0, Y0, X1, Y1 = g['bb']
    I, cc, vmax, vmin = (Ix, g['cy'], Y1 - g['cy'], Y0 - g['cy']) if axn == 'x' else (Iy, g['cx'], X1 - g['cx'], X0 - g['cx'])
    cC = vmax if s > 0 else -vmin; cT = -vmin if s > 0 else vmax; Sfc, Sft = I / cC, I / cT; My = I / max(cC, cT) * Fy
    J = A * t1**2 / 3; io2 = (Ix + Iy) / A + tw['xs']**2 + tw['ys']**2
    Lx, Ly, Lz = o['Lx'] * 1000, o['Ly'] * 1000, o['Lz'] * 1000
    out = dict(Sfc=Sfc, Sft=Sft, Myl=My)
    need = (Ly, Lz) if axn == 'x' else (Lx, Lz); p = o['p']
    Mcre = None
    if p == 'Z' and axn == 'y': Fn = Fy
    elif min(need) <= 0: Fn = Fy
    else:
        Pex, Pey = pi**2 * E * Ix / Lx**2 if Lx else 0, pi**2 * E * Iy / Ly**2 if Ly else 0
        Pez = (G * J + pi**2 * E * tw['Cw'] / Lz**2) / io2
        if (axn == 'x' and p in 'CU') or (axn == 'y' and p == 'O'): Mcre = Cb * math.sqrt(io2) * math.sqrt((Pey if axn == 'x' else Pex) * Pez)
        elif axn == 'x' and p == 'Z': Mcre = Cb * math.sqrt(io2) / 2 * math.sqrt(Pey * Pez)
        else:
            j, so, Ps = (tw['jy'], tw['ys'], Pey) if axn == 'x' else (tw['jx'], tw['xs'], Pex)
            Cs = 1 if s * so >= 0 else -1
            Mcre = Cb * Ps * (Cs * abs(j) + math.sqrt(j * j + io2 * Pez / Ps)); out.update(j=j, Cs=Cs)
        Fcre = Mcre / Sfc; out['Fcre'] = Fcre
        Fn = Fy if Fcre >= 2.78 * Fy else (10 / 9 * Fy * (1 - 10 * Fy / (36 * Fcre)) if Fcre > .56 * Fy else Fcre)
    Mne = min(Sfc * Fn, My); out.update(Mcre=Mcre, Fn=Fn, Mne=Mne)
    sig = lambda pt: s * ((pt[1] if axn == 'x' else pt[0]) - cc) / cC
    _, flat = mid(o); Fl = 1e99
    for pa, pb, end in flat:
        w = math.hypot(pb[0] - pa[0], pb[1] - pa[1]); f1, f2 = max(sig(pa), sig(pb)), min(sig(pa), sig(pb))
        if f1 <= 1e-12: continue
        if end: k = .43
        else: psi = f2 / f1; k = 4 + 2 * (1 - psi)**3 + 2 * (1 - psi)   # ψ<0: 4.9.7 (1+|ψ|), ψ≥0: 4.9.13
        Fl = min(Fl, k * F * (t1 / w)**2 / f1)
    Mcrl = Sfc * Fl; ll = math.sqrt(Mne / Mcrl); r = Mcrl / Mne
    Mnl = Mne if ll <= .776 else (1 - .15 * r**.4) * r**.4 * Mne
    lo = math.sqrt(My / Mcrl); r = Mcrl / My; Mnlo = My if lo <= .776 else (1 - .15 * r**.4) * r**.4 * My
    out.update(Fcrl=Fl, Mcrl=Mcrl, Mnl=Mnl, Mnlo=Mnlo)
    Mnd = None
    if axn == 'x' and p in 'CZ' and o['c'] > 0:
        # Tablo 4.2 θ = 90°, keskin model (t236'daki kapalı formüller); ho dıştan dışa, β = 1
        bf, df = (o['b'] - t1), (o['c'] - t1 / 2); S_ = bf + df; Af = S_ * t1; Jf = S_ * t1**3 / 3
        Ixf = t1 * (t1**2 * bf**2 + 4 * bf * df**3 + t1**2 * bf * df + df**4) / (12 * S_)
        Iyf = t1 * (bf**4 + 4 * df * bf**3) / (12 * S_); Ixyf = t1 * bf**2 * df**2 / (4 * S_)
        yof = -df**2 / (2 * S_); X = bf; xhf = -(bf**2 + 2 * df * bf) / (2 * S_); Cwf = 0.
        ho = o['h']; Lcrd = pi * ho * (4 * (1 - mu * mu) / (t1**3 * ho**3) * (Cwf + Ixf * X**2 * (1 - Ixyf**2 / (Ixf * Iyf))) + 1 / 720)**.25
        Lm = o['Lm'] * 1000; Ld = min(Lcrd, Lm) if Lm > 0 else Lcrd; q = pi / Ld; x = pi * ho / Ld
        f1, f2 = (ho / 2 - t1 / 2) / (ho / 2), -(ho / 2 - t1 / 2) / (ho / 2); xi = (f1 - f2) / f1   # (4.10.48), gövde orta çizgi uçları
        kfe = q**4 * (E * Cwf + E * Ixf * X**2 * (1 - Ixyf**2 / (Ixf * Iyf))) + q * q * G * Jf
        kwe = E * t1**3 / (12 * (1 - mu * mu)) * (3 / ho) * (1 + 2 / 15 * x * x + x**4 / 720)
        kfgA = q * q * (Ixf + Iyf + Af * (xhf**2 + yof**2 - 2 * yof * X * Ixyf / Iyf)); kfgB = kfgA + q * q * Af * X * X * (Ixyf / Iyf)**2
        kwg = q * q * t1 * ho**3 / 240 * (1110 + 810 * (1 - xi) + 8 * x * x + x**4) / (420 + 28 * x * x + x**4)
        Fcrd = (kfe + kwe + o['kp']) / (kfgA + kwg)  # 4.10.46 metindeki gibi (AISI 2.3.3.2(a) de kare terimsiz)
        Mcrd = Sfc * Fcrd; ld = math.sqrt(My / Mcrd); r = Mcrd / My
        Mnd = My if ld <= .673 else (1 - .22 * r**.5) * r**.5 * My
        out.update(Lcrd=Lcrd, Fcrd=Fcrd)
    Mn = min(Mne, Mnl, Mnd if Mnd is not None else 1e99)
    out.update(Mnd=Mnd, Mn=Mn, Md=.9 * Mn, Mu=Mu, Mdt=.9 * Sft * Fy)
    return out
def cmp(nm, got, ref, keys, tol=1e-9):
    for k in keys:
        if ref.get(k) is None: chk(nm + ' ' + k + ' yok', got.get(k), None)
        else: chk(nm + ' ' + k, got.get(k), float(ref[k]), tol)
KS = ['Sfc', 'Sft', 'Myl', 'Mcre', 'Fn', 'Mne', 'Fcrl', 'Mcrl', 'Mnl', 'Mnlo', 'Mnd', 'Mn', 'Md']
def shear(o, V, sa=0):
    t1, Fy, h = o['t'], o['fy'], o['h']; hw = h - 2 * t1; Aw = hw * t1 * (2 if o['p'] == 'O' else 1)
    st = 0 < sa <= 2 * hw; ah = sa / hw
    kv = (4 + 5.34 / ah**2 if ah <= 1 else 5.34 + 4 / ah**2) if st else 5.34
    Fcr = pi**2 * E * kv / (12 * (1 - mu * mu) * (hw / t1)**2); Vcr = Aw * Fcr; Vy = .6 * Aw * Fy; lv = math.sqrt(Vy / Vcr); r = Vcr / Vy
    if st: Vn = Vy if lv <= .776 else (1 - .15 * r**.4) * r**.4 * Vy
    else: Vn = Vy if lv <= .587 else (1 - .25 * r**.65) * r**.65 * Vy
    eps = math.sqrt(235 / Fy); eta = 1.2 if Fy <= 460 else 1; lw = hw / (86.4 * t1 * eps); chi = eta if lw < .83 / eta else .83 / lw
    Ven = chi * Fy * Aw / math.sqrt(3) if hw / t1 > 72 * eps / eta else Aw * Fy / math.sqrt(3)
    return dict(hw=hw, Aw=Aw, st=st, kv=kv, Fcr=Fcr, Vcr=Vcr, Vy=Vy, Vn=Vn, Vd=.9 * Vn, Ven=Ven)
def shchk(nm, X, ref):
    chk(nm + ' hw', X['hw'], float(ref['hw'])); chk(nm + ' Aw', X['Aw'], float(ref['Aw'])); chk(nm + ' rijitleştiricili', X['st'], ref['st'])
    for k in ('kv', 'Fcr', 'Vcr', 'Vy', 'Vn'): chk(nm + ' ' + k, X['VV'][k], float(ref[k]))
    chk(nm + ' φvVn', X['Vd'], float(ref['Vd'])); chk(nm + ' EN Vbw/Vpl', X['VV']['en'], float(ref['Ven']))
def row(X, key): return [r for r in X['rows'] if r[0].startswith(key)]
# ---------------- 1) C, Mx +0,3, V 1, Pu 5 ----------------
for cs, nm in ((cC, 'C Mx+'), (cCm, 'C Mx−')):
    o = C[cs]; X = R[cs]; ref = bend(o, 'x', o['Mx']); cmp(nm, X['res']['x'], ref, KS)
    chk(nm + ' Lcrd', X['res']['x']['Lcrd'], float(ref['Lcrd'])); chk(nm + ' Fcrd', X['res']['x']['Fcrd'], float(ref['Fcrd']))
    sh = shear(o, 1); shchk(nm, X, sh)
    u = o['Pu'] * 1000 / X['fP'] + ref['Mu'] / ref['Md']; chk(nm + ' 4.8.1.2 P/Pd + M/Md', float(row(X, 'P̄/Pd')[0][1]), float(round(u, 3)), 1e-12)
    u2 = math.hypot(ref['Mu'] / (.9 * ref['Mnlo']), 1000 / sh['Vd']); chk(nm + ' 4.8.2 √((M/Mdlo)²+(V/Vd)²)', float(row(X, '√((M̄/Mdlo)')[0][1]), float(round(u2, 3)), 1e-12)
    print('  el hesabı', nm, ': Mcre', round(ref['Mcre'] / 1e6, 4), 'Fn', round(ref['Fn'], 2), 'Fcrl', round(ref['Fcrl'], 2), 'Fcrd', round(ref['Fcrd'], 2), 'φMn', round(ref['Md'] / 1e6, 4), 'kN·m; φVn', round(sh['Vd'] / 1e3, 3), 'EN', round(sh['Ven'] / 1e3, 3), 'kN')
chk('C Mx− = Mx+ (simetri) φbMn', R[cCm]['res']['x']['Md'], float(R[cC]['res']['x']['Md']), 1e-12)
chk('C: P+M ≤ 1, M+V ≤ 1 → GEÇTİ', (R[cC]['gecti'], R[cC]['kaldi']), (True, False)); chk('C: YABANCI STANDART etiketi', R[cC]['yab'], True)
# ---------------- 2) C, My ± (4.10.24, j, Cs) ----------------
for cs, nm, Cs in ((cCyp, 'C My+', -1), (cCyn, 'C My−', 1)):
    o = C[cs]; X = R[cs]; ref = bend(o, 'y', o['My']); cmp(nm, {k: v for k, v in X['res']['y'].items() if k not in ('Mnd', 'Mn', 'Md')}, ref, [k for k in KS if k not in ('Mnd', 'Mn', 'Md')])
    md = X['res']['y']['Mnd']; chk(nm + ' Mn = min(ref Mn, Mnd)', X['res']['y']['Mn'], float(min(ref['Mn'], md if md is not None else 1e99)))
    chk(nm + ' j', X['res']['y']['j'], float(ref['j'])); chk(nm + ' Cs', ref['Cs'], Cs)
mnd = row(R[cCyp], 'Mnd'); chk('C My+ (dudaklar basınçta, durum b): Mnd hesaplandı (4.10.49–54, ayrıntı t254)', (mnd[0][2], R[cCyp]['eksik'], R[cCyp]['res']['y']['Mnd'] is not None), (None, False, True))
mnd = row(R[cCyn], 'Mnd'); chk('C My− (dudaklar çekmede): Mnd söz konusu değil', (mnd[0][2], R[cCyn]['res']['y']['Mnd']), (None, None))
# ---------------- 3) Z (4.10.25 + distorsiyonel Lm, kφ) ----------------
o = C[cZ]; X = R[cZ]; ref = bend(o, 'x', o['Mx']); cmp('Z Mx', X['res']['x'], ref, KS)
chk('Z Lcrd', X['res']['x']['Lcrd'], float(ref['Lcrd'])); chk('Z Fcrd (Ld = Lm, kφ 40)', X['res']['x']['Fcrd'], float(ref['Fcrd']))
chk('Z kayma merkezi (0,0)', abs(thin(o)['xs']) < 1e-9 and abs(thin(o)['ys']) < 1e-9, True)
Xy = R[cZy]; chk('Z My: yerli formül yok → YABANCI AISI Ek 2 2.3.1.2.5 (ayrıntı t254), EKSİK değil', (Xy['eksik'], Xy['res']['y']['Mcre'] is not None, Xy['yab']), (False, True, True))
# ---------------- 4) Ω (4.10.24 j y yönünde; 4.10.22 Pex ile) ----------------
To = thin(C[cOn]); print('  Ω ince cidar: ys', round(To['ys'], 4), 'Cw', round(To['Cw'], 1), 'jy', round(To['jy'], 4))
for cs, nm, Cs in ((cOn, 'Ω Mx−', -1), (cOp, 'Ω Mx+', 1)):
    o = C[cs]; X = R[cs]; ref = bend(o, 'x', o['Mx']); cmp(nm, X['res']['x'], ref, KS)
    chk(nm + ' j', X['res']['x']['j'], float(ref['j'])); chk(nm + ' Cs', ref['Cs'], Cs)
shchk('Ω iki gövde', R[cOn], shear(C[cOn], 1))
o = C[cOy]; ref = bend(o, 'y', o['My']); cmp('Ω My', R[cOy]['res']['y'], ref, KS)
# ---------------- 5) U (serbest kenarlı başlık k 0,43) ----------------
o = C[cU]; X = R[cU]; ref = bend(o, 'x', o['Mx']); cmp('U Mx', X['res']['x'], ref, KS); shchk('U', X, shear(o, 2))
# ---------------- 6) kesme rijitleştiricileri ----------------
for cs, nm, sa in ((cS1, 'a 60 (a/h<1)', 60), (cS2, 'a 120 (a/h>1)', 120), (cS3, 'a 200 > 2h', 200)):
    o = C[cs]; X = R[cs]; sh = shear(o, 5, sa); shchk(nm, X, sh)
    ref = bend(o, 'x', o['Mx']); m = ref['Mu'] / (.9 * min(ref['Mnlo'], ref['Mnd']) if sh['st'] else .9 * ref['Mnlo']); v = 5000 / sh['Vd']
    rr = [r for r in X['rows'] if '4.8.2' in r[0]]
    if not sh['st']: chk(nm + ' 4.8.2 karekök', float(rr[0][1]), float(round(math.hypot(m, v), 3)), 1e-12)
    elif m > .5 and v > .7: chk(nm + ' 4.8.2 0,6M+V', float(rr[0][1]), float(round(.6 * m + v, 3)), 1e-12)
    else: chk(nm + ' 4.8.2 gerekmez', rr[0][2], True)
# ---------------- 7) çekme + eğilme 4.8.1.1 ----------------
o = C[cT]; X = R[cT]; ref = bend(o, 'x', o['Mx']); fT = X['fT']
r1 = row(X, 'M̄x/Mdxt'); r2 = row(X, 'M̄x/Mdx + M̄y/Mdy − T̄/Td')
chk('4.8.1.1 Mdt = 0,9·Sft·Fy', X['res']['x']['Mdt'], float(ref['Mdt']))
chk('4.8.1.1 M/Mdt + T/Td', float(r1[0][1]), float(round(ref['Mu'] / ref['Mdt'] + 20000 / fT, 3)), 1e-12)
chk('4.8.1.1 M/Md − T/Td', float(r2[0][1]), float(round(ref['Mu'] / ref['Md'] - 20000 / fT, 3)), 1e-12)
# ---------------- 8) tutulu, DDY dışı, boş ----------------
chk('Ly = 0 → Fn = Fy, Mcre yok', (R[cBr]['res']['x']['Fn'], R[cBr]['res']['x']['Mcre']), (350, None))
chk('rp/t 21: DDY dışı → KALDI', (R[cR]['a1'], R[cR]['kaldi']), (False, True))
chk('M ve V yok → bölüm boş', R[cN].get('none'), True)
print('\nSONUÇ:', 'TAMAM' if not bad else f'{bad} HATA')
sys.exit(1 if bad else 0)
