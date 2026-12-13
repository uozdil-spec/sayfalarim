# t254: Hafif çelik eksikler — (1) genel kenar rijitleştiricili başlık özellikleri hcFlg (Tablo 4.2 tanımı; çift dudak, Σ, Z),
# (2) çift dudaklı C ve Σ distorsiyonel burkulma (basınç 4.10.3.3.1, eğilme x 4.10.3.3.2 (a)), (3) gövdeye paralel eksende eğilme durum (b) Denk. 4.10.49–54,
# (4) Z gövdeye paralel eksende yanal-burulmalı burkulma YABANCI AISI S100-2024 Ek 2 2.3.1.2.5, (5) gövde buruşması YABANCI AISI S100-2024 G5 (Tablo G5-2/3/4).
# Bağımsız Python: başlık özellikleri ince parçalara bölünmüş sayısal integral (orta nokta kuralı, 4000 parça/kenar), kayma merkezi sektörel koordinatla;
# kesit (keskin köşe) dikdörtgenlerle; formüller metinden yeniden yazıldı.
import os, json, math, subprocess, tempfile, sys
HERE = os.path.dirname(os.path.abspath(__file__))
t = open(os.path.join(HERE, '..', 'index.html'), encoding='utf-8').read()
def seg(a, b): i = t.index(a); j = t.index(b, i); return t[i:j]
lib = ("const TRE=(a,b)=>a,fmt=n=>String(n),esc=s=>String(s),S={lang:'tr'},STLRHO=7850,YON_CE={E:200000,G:77200};\n"
       + seg('function stlRing(', '/* DIN 1025-1 IPN') + seg('const GL24=', '/* kesit özellikleri (cm birimleri)')
       + seg('const YON_HC=', '/* SVG çizimi için yay örnekleme') + seg('function hcRows(', 'function hcHtml(')
       + "\nmodule.exports={hcProps,hcThin,hcAxial,hcFlex,hcFlHtml,HC0,hcFlg,hcFlgPts,hcPath,hcT42,hcWc};\n")
d = tempfile.mkdtemp(); open(os.path.join(d, 'lib.js'), 'w').write(lib)
open(os.path.join(d, 'run.js'), 'w').write("""const L=require('./lib.js');const C=JSON.parse(require('fs').readFileSync(0,'utf8'));
console.log(JSON.stringify(C.map(c0=>{if(c0.flg)return {F:L.hcFlg(c0.Q,c0.t),T:c0.tb?L.hcT42(...c0.tb):null};
 const c=Object.assign({},L.HC0,c0),ax=L.hcAxial(c),x=L.hcFlex(c),Dp=L.hcProps(c,0),TW=L.hcThin(c,0),h=L.hcFlHtml(c);
 const rr=r=>r.filter(q=>!q.h).map(q=>[q.k,q.v,q.lim,q.ok,q.d]);
 return {Pnd:ax.Pnd,ax:rr(ax.rows),res:x.res||null,rows:x.rows?rr(x.rows):[],Dp:{A:Dp.A,Ix:Dp.Ix,Iy:Dp.Iy,Ixy:Dp.Ixy,J:Dp.J},TW:{Cw:TW.Cw,xs:TW.xs,ys:TW.ys,A:TW.A},
  eksik:h.includes('EKSİK'),yab:h.includes('YABANCI STANDART'),A:ax.A};})));""")
E, G, mu, pi = 200000., 77200., .3, math.pi
B = dict(p='C', h=89, b=41, c=11, d=0, t=1, ri=1.5, g='S350GD', fy=350, fu=420, Lx=2, Ly=2, Lz=2, Lm=0, kp=0, An=0, Pu=0, Tu=0, Mx=0, My=0, V=0, Cb=1, sa=0)
C = []
def case(**k):
    o = dict(B); o.update(k); C.append(o); return len(C) - 1
def flgcase(Q, t1, tb=None): C.append(dict(flg=1, Q=Q, t=t1, tb=tb)); return len(C) - 1
# --- başlık orta çizgileri (birleşimden serbest uca) ---
Qs = [[0, 0], [40, 0], [40, 10.5]]                       # tek dudak 90°
Q60 = [[0, 0], [40, 0], [40 + 11 * math.cos(pi / 3), 11 * math.sin(pi / 3)]]
Qd = [[0.5, 149.5], [49.5, 149.5], [49.5, 135.5], [40, 135.5]]  # çift dudak (C 150×50, c 15, d 10, t 1)
fS, f60, fD = flgcase(Qs, 1., [40, 10.5, 1., pi / 2]), flgcase(Q60, 1.), flgcase(Qd, 1.)
cDx = case(h=150, b=50, c=15, d=10, Mx=1, Pu=10)          # çift dudak: basınç + x eğilme
cSx = case(p='S', h=150, b=50, c=15, a=40, e=8, s=20, Mx=1, Pu=10)
cCy = case(My=.1)                                        # durum (b)
cDy = case(h=150, b=50, c=15, d=10, My=.1)
cZy = case(p='Z', h=200, b=70, c=20, t=2, ri=3, My=.3)
cZyL = case(p='Z', h=200, b=70, c=20, t=2, ri=3, My=.3, Lx=6, Lz=6)
cW1 = case(wc='1E', wcN=50, wcP=2)
cW2 = case(wc='1E', wcN=50, wcP=2, wcLo=60)
cW3 = case(wc='2I', wcN=50, wcP=2, wcF=True)
cW4 = case(p='Z', h=200, b=70, c=20, t=2, ri=3, wc='1I', wcN=100, wcP=5, wcF=True, Mx=2)
cW5 = case(p='O', h=40, b=50, f=30, c=0, ri=2, wc='1E', wcN=50, wcP=2)
cW6 = case(p='U', h=100, b=50, c=0, ri=1, wc='2E', wcN=30, wcP=1, wcF=True)
cW7 = case(p='O', h=40, b=50, f=30, c=0, ri=2, wc='2E', wcN=50, wcP=2)
cW8 = case(h=300, b=41, c=11, t=1, wc='1I', wcN=30, wcP=1)  # h/t > 200
out = subprocess.run(['node', 'run.js'], cwd=d, input=json.dumps(C), capture_output=True, text=True)
if out.returncode: print(out.stderr); sys.exit(1)
R = json.loads(out.stdout); bad = 0
def chk(nm, a, b, tol=1e-6):
    global bad
    ok = (a == b) if not isinstance(b, float) else (a is not None and abs(a - b) <= tol * max(1, abs(b)))
    print(('GEÇTİ ' if ok else 'KALDI ') + nm, a, b)
    if not ok: bad += 1
def row(r, key): return [x for x in R[r]['rows'] if key in x[0]]
# ---------- (1) bağımsız başlık özellikleri ----------
def flange(Q, t1, n=4000):
    u = (Q[1][0] - Q[0][0], Q[1][1] - Q[0][1]); lu = math.hypot(*u); ux = (u[0] / lu, u[1] / lu); vy = (-ux[1], ux[0])
    w = (Q[2][0] - Q[1][0], Q[2][1] - Q[1][1])
    if w[0] * vy[0] + w[1] * vy[1] < 0: vy = (-vy[0], -vy[1])
    P = [((p[0] - Q[0][0]) * ux[0] + (p[1] - Q[0][1]) * ux[1], (p[0] - Q[0][0]) * vy[0] + (p[1] - Q[0][1]) * vy[1]) for p in Q]
    pts = []   # (x, y, dA, dx, dy)
    for k in range(len(P) - 1):
        (x0, y0), (x1, y1) = P[k], P[k + 1]; L = math.hypot(x1 - x0, y1 - y0)
        for i in range(n):
            s = (i + .5) / n; pts.append((x0 + s * (x1 - x0), y0 + s * (y1 - y0), t1 * L / n, (x1 - x0) / n, (y1 - y0) / n))
    A = sum(p[2] for p in pts); cx = sum(p[0] * p[2] for p in pts) / A; cy = sum(p[1] * p[2] for p in pts) / A
    Ixx = sum((p[1] - cy)**2 * p[2] for p in pts); Iyy = sum((p[0] - cx)**2 * p[2] for p in pts); Ixy = sum((p[0] - cx) * (p[1] - cy) * p[2] for p in pts)
    L0 = math.hypot(P[1][0] - P[0][0], P[1][1] - P[0][1]); Ixx += L0 * t1**3 / 12   # başlık parçası öz kalınlık terimi (x ekseni boyunca)
    om, wv = 0., []
    for p in pts:   # sektörel koordinat (orta nokta), kutup = ağırlık merkezi
        x, y = p[0] - cx, p[1] - cy; dw = x * p[4] - y * p[3]; wv.append(om + dw / 2); om += dw
    Ixw = sum((p[0] - cx) * w_ * p[2] for p, w_ in zip(pts, wv)); Iyw = sum((p[1] - cy) * w_ * p[2] for p, w_ in zip(pts, wv))
    Dd = Ixx * Iyy - Ixy**2; Ixx0 = Ixx - L0 * t1**3 / 12; Dd0 = Ixx0 * Iyy - Ixy**2
    xs = (Iyy * Iyw - Ixy * Ixw) / Dd0; ys = (Ixy * Iyw - Ixx0 * Ixw) / Dd0
    ws = [w_ - xs * (p[1] - cy) + ys * (p[0] - cx) for p, w_ in zip(pts, wv)]; m = sum(w_ * p[2] for p, w_ in zip(pts, ws)) / A
    Cw = sum((w_ - m)**2 * p[2] for p, w_ in zip(pts, ws))
    return dict(Af=A, Ixf=Ixx, Iyf=Iyy, Ixyf=Ixy, xof=xs, yof=ys, xhf=-cx, Cwf=Cw, gc=(cx, cy))
for nm, i, Q in (('tek dudak 90°', fS, Qs), ('tek dudak 60°', f60, Q60), ('çift dudak', fD, Qd)):
    Fj = R[i]['F']; Fp = flange(Q, 1.)
    for k in ('Af', 'Ixf', 'Iyf', 'Ixyf', 'xof', 'yof', 'xhf'): chk(nm + ' ' + k, Fj[k], Fp[k], 1e-5)
    chk(nm + ' Cwf', Fj['Cwf'], Fp['Cwf'], 1e-4 if Fp['Cwf'] > 1 else 1e-3)
T42 = R[fS]['T']
for k in ('Af', 'Ixf', 'Iyf', 'Ixyf', 'xof', 'yof', 'xhf', 'Cwf'): chk('90° Tablo 4.2 = hcFlg ' + k, R[fS]['F'][k], float(T42[k]), 1e-9)
b_, d_, s_, c_ = 40, 11, math.sin(pi / 3), math.cos(pi / 3)
chk('60° Ixyf kesin integral (el: t·s·d²(b²/4 + c·b·d/3 + c·d²/12)/(b+d))', R[f60]['F']['Ixyf'], s_ * d_**2 * (b_**2 / 4 + c_ * b_ * d_ / 3 + c_ * d_**2 / 12) / (b_ + d_), 1e-9)
# ---------- kesit (keskin köşe, dikdörtgenler) ----------
def rects(o):
    h, b, c, t1, dd = o['h'], o['b'], o['c'], o['t'], o.get('d', 0)
    if o['p'] in ('C',):
        Rr = [(0, t1, 0, h), (t1, b, 0, t1), (t1, b, h - t1, h)]
        if c > 0: Rr += [(b - t1, b, t1, c), (b - t1, b, h - c, h - t1)]
        if dd > 0: Rr += [(b - dd, b - t1, c - t1, c), (b - dd, b - t1, h - c, h - c + t1)]
    elif o['p'] == 'Z': Rr = [(0, t1, 0, h), (t1, b, h - t1, h), (b - t1, b, h - c, h - t1), (t1 - b, 0, 0, t1), (t1 - b, 2 * t1 - b, t1, c)]
    A = sum((x1 - x0) * (y1 - y0) for x0, x1, y0, y1 in Rr)
    cx = sum((x1 - x0) * (y1 - y0) * (x0 + x1) / 2 for x0, x1, y0, y1 in Rr) / A; cy = sum((x1 - x0) * (y1 - y0) * (y0 + y1) / 2 for x0, x1, y0, y1 in Rr) / A
    Iy = sum((y1 - y0) * (x1**3 - x0**3) / 3 for x0, x1, y0, y1 in Rr) - A * cx**2; Ix = sum((x1 - x0) * (y1**3 - y0**3) / 3 for x0, x1, y0, y1 in Rr) - A * cy**2
    Ixy = sum((x1**2 - x0**2) * (y1**2 - y0**2) / 4 for x0, x1, y0, y1 in Rr) - A * cx * cy
    return dict(A=A, cx=cx, cy=cy, Ix=Ix, Iy=Iy, Ixy=Ixy, X0=min(r[0] for r in Rr), X1=max(r[1] for r in Rr), Y0=0, Y1=h)
def dsm_d(Mcrd, My): l = math.sqrt(My / Mcrd); return My if l <= .673 else (1 - .22 * math.sqrt(Mcrd / My)) * math.sqrt(Mcrd / My) * My
# ---------- (2a) çift dudaklı C basınç distorsiyonel ----------
def axial_d(o, F, ho, Lm=0, kp=0):
    t1 = o['t']; X = F['xof'] - F['xhf']; brk = F['Cwf'] + F['Ixf'] * X * X * (1 - F['Ixyf']**2 / (F['Ixf'] * F['Iyf']))
    Lcrd = pi * ho * (6 * (1 - mu * mu) / (t1**3 * ho**3) * brk)**.25; Ld = min(Lcrd, Lm) if Lm > 0 else Lcrd; q = pi / Ld; r = F['Ixyf'] / F['Iyf']
    Jf = sum(math.hypot(Qd[k + 1][0] - Qd[k][0], Qd[k + 1][1] - Qd[k][1]) for k in range(len(Qd) - 1)) * t1**3 / 3
    kfe = q**4 * (E * F['Cwf'] + E * F['Ixf'] * X * X * (1 - F['Ixyf']**2 / (F['Ixf'] * F['Iyf']))) + q * q * G * Jf
    kwe = E * t1**3 / (12 * (1 - mu * mu)) * (2 / ho); kfg = q * q * (F['Ixf'] + F['Iyf'] + F['Af'] * (F['xhf']**2 + F['yof']**2 - 2 * F['yof'] * X * r + X * X * r * r)); kwg = q * q * t1 * ho**3 / 60
    return (kfe + kwe + kp) / (kfg + kwg), Lcrd, Jf
o = C[cDx]; Fd = flange(Qd, 1.); Fcrd, Lcrd, Jf = axial_d(o, Fd, 150.)
A = R[cDx]['A']; Py = A * 350; Pcrd = A * Fcrd; ld = math.sqrt(Py / Pcrd); Pnd = Py if ld <= .561 else (1 - .25 * (Pcrd / Py)**.6) * (Pcrd / Py)**.6 * Py
chk('çift dudak C basınç Pnd (4.10.3.3.1, genel formül)', R[cDx]['Pnd'], Pnd, 2e-4)
chk('çift dudak C basınç: Fcrd satırı', [x[1] for x in R[cDx]['ax'] if x[0] == 'Fcrd (genel formül)'][0], str(round(Fcrd, 1)) + ' MPa')
chk('çift dudak C basınç: YORUM notu', any('çift dudaklı başlık' in (x[4] or '') for x in R[cDx]['ax']), True)
# (2b) çift dudaklı C eğilme x (durum a)
def flex_a(o, F, Q, ho, rc, s=1):
    t1 = o['t']; X = F['xof'] - F['xhf']; brk = F['Cwf'] + F['Ixf'] * X * X * (1 - F['Ixyf']**2 / (F['Ixf'] * F['Iyf']))
    Lcrd = pi * ho * (4 * (1 - mu * mu) / (t1**3 * ho**3) * brk + 1 / 720)**.25; Ld = Lcrd; q = pi / Ld; x = pi * ho / Ld; r = F['Ixyf'] / F['Iyf']
    Jf = sum(math.hypot(Q[k + 1][0] - Q[k][0], Q[k + 1][1] - Q[k][1]) for k in range(len(Q) - 1)) * t1**3 / 3
    sig = lambda y: (y - rc['cy']) / (rc['Y1'] - rc['cy'])
    xi = (sig(Q[0][1]) - sig(t1 / 2)) / sig(Q[0][1])
    kfe = q**4 * (E * F['Cwf'] + E * F['Ixf'] * X * X * (1 - F['Ixyf']**2 / (F['Ixf'] * F['Iyf']))) + q * q * G * Jf
    kwe = E * t1**3 / (12 * (1 - mu * mu)) * (3 / ho) * (1 + 2 / 15 * x * x + x**4 / 720)
    kfg = q * q * (F['Ixf'] + F['Iyf'] + F['Af'] * (F['xhf']**2 + F['yof']**2 - 2 * F['yof'] * X * r))
    kwg = q * q * t1 * ho**3 / 240 * (1110 + 810 * (1 - xi) + 8 * x * x + x**4) / (420 + 28 * x * x + x**4)
    Fcrd = (kfe + kwe) / (kfg + kwg); Sfc = rc['Ix'] / (rc['Y1'] - rc['cy']); My = Sfc * 350
    return Fcrd, dsm_d(Sfc * Fcrd, My), Lcrd
rc = rects(C[cDx]); Fcx, Mndx, Lcx = flex_a(C[cDx], Fd, Qd, 150., rc)
chk('çift dudak C Mx Fcrd (4.10.3.3.2 a)', R[cDx]['res']['x']['Fcrd'], Fcx, 2e-4); chk('çift dudak C Mx Mnd', R[cDx]['res']['x']['Mnd'], Mndx, 2e-4)
chk('çift dudak C: EKSİK yok', R[cDx]['eksik'], False)
chk('Σ basınç Pnd hesaplandı + YAKLAŞIK notu', (R[cSx]['Pnd'] is not None, any('YAKLAŞIK: Σ' in (x[4] or '') for x in R[cSx]['ax'])), (True, True))
chk('Σ Mx Mnd hesaplandı + YAKLAŞIK notu', (R[cSx]['res']['x']['Mnd'] is not None, any('YAKLAŞIK: Σ' in (x[4] or '') for x in R[cSx]['rows'])), (True, True))
# Σ tek dudak başlığı = C tek dudak başlığı → aynı Fcrd (gövde terimleri ho = H ile aynı)
cCx = None
# ---------- (3) durum (b): gövdeye paralel eksen, dudaklar basınçta ----------
def flex_b(o, Q, rc, Fy=350.):
    t1 = o['t']; F = flange(Q, t1); X = F['xof'] - F['xhf']; brk = F['Cwf'] + F['Ixf'] * X * X * (1 - F['Ixyf']**2 / (F['Ixf'] * F['Iyf']))
    he = 3.5 * math.sqrt(F['Iyf'] / F['Af'] + F['xhf']**2)
    Lcrd = pi * he * (6 * (1 - mu * mu) / (t1**3 * he**3) * brk + 1 / 120)**.25; q = pi / Lcrd; x = pi * he / Lcrd; r = F['Ixyf'] / F['Iyf']
    sig = lambda xx: (xx - rc['cx']) / (rc['X1'] - rc['cx'])
    # başlığın küresel koordinatı: birleşim Q[0], x ekseni Q[0]→Q[1]
    u = (Q[1][0] - Q[0][0], Q[1][1] - Q[0][1]); lu = math.hypot(*u); ux = (u[0] / lu, u[1] / lu); vy = (-ux[1], ux[0])
    w = (Q[2][0] - Q[1][0], Q[2][1] - Q[1][1])
    if w[0] * vy[0] + w[1] * vy[1] < 0: vy = (-vy[0], -vy[1])
    gx = Q[0][0] + F['gc'][0] * ux[0] + F['gc'][1] * vy[0]
    f1 = max(sig(p[0]) for p in Q); f2 = sig(Q[0][0]); psi = sig(gx) / f1; xif = (f1 - f2) / f1
    Jf = sum(math.hypot(Q[k + 1][0] - Q[k][0], Q[k + 1][1] - Q[k][1]) for k in range(len(Q) - 1)) * t1**3 / 3
    kfe = q**4 * (E * F['Cwf'] + E * F['Ixf'] * X * X * (1 - F['Ixyf']**2 / (F['Ixf'] * F['Iyf']))) + q * q * G * Jf
    kwe = E * t1**3 / (12 * (1 - mu * mu)) * (2 / he) * (1 + x * x / 6 + x**4 / 120)
    kfg = q * q * (F['Ixf'] + F['Iyf'] + F['Af'] * (F['xhf']**2 + F['yof']**2 - 2 * F['yof'] * X * r)) * psi + q * q * F['Iyf'] * xif
    Fcrd = (kfe + kwe) / kfg; Sfc = rc['Iy'] / (rc['X1'] - rc['cx']); My = rc['Iy'] / max(rc['X1'] - rc['cx'], rc['cx'] - rc['X0']) * Fy
    return Fcrd, dsm_d(Sfc * Fcrd / f1, My), Lcrd, he, xif, psi
for nm, cs, Q in (('C89 My+', cCy, [[.5, 88.5], [40.5, 88.5], [40.5, 78]]), ('çift dudak C My+', cDy, Qd)):
    rc = rects(C[cs]); Fb, Mb, Lb, he, xif, psi = flex_b(C[cs], Q, rc); X = R[cs]['res']['y']
    print('  ', nm, 'he', round(he, 3), 'ξf', round(xif, 4), 'ψf', round(psi, 4))
    chk(nm + ' durum (b) Fcrd', X['Fcrd'], Fb, 2e-4); chk(nm + ' Lcrd', X['Lcrd'], Lb, 2e-4); chk(nm + ' Mnd', X['Mnd'], Mb, 2e-4)
    chk(nm + ' EKSİK yok', R[cs]['eksik'], False)
# Z durum (b): üst başlık (sağa uzanır, dudak aşağı) basınçta
o = C[cZy]; rc = rects(o); Fb, Mb, Lb, he, xif, psi = flex_b(o, [[1, 199], [69, 199], [69, 180]], rc)
chk('Z My+ durum (b) Fcrd', R[cZy]['res']['y']['Fcrd'], Fb, 2e-4); chk('Z My+ Mnd', R[cZy]['res']['y']['Mnd'], Mb, 2e-4)
# ---------- (4) Z yanal-burulmalı, gövdeye paralel eksen (YABANCI AISI Ek 2 2.3.1.2.5) ----------
for cs in (cZy, cZyL):
    o = C[cs]; X = R[cs]; Dp = X['Dp']; TW = X['TW']; Ix, Iy, Ixy, J = Dp['Ix'] * 1e4, Dp['Iy'] * 1e4, Dp['Ixy'] * 1e4, Dp['J'] * 1e4; A = Dp['A'] * 100
    rc = rects(o); chk('Z Ix/Iy/Ixy kesit = dikdörtgenler', (round(Ix, 3), round(Iy, 3), round(Ixy, 3)), (round(rc['Ix'], 3), round(rc['Iy'], 3), round(rc['Ixy'], 3)))
    Lx, Lz = o['Lx'] * 1000, o['Lz'] * 1000; io2 = (Ix + Iy) / A + TW['xs']**2 + TW['ys']**2
    Pe = pi * pi * E * (Ix * Iy - Ixy * Ixy) / (Iy * Lx * Lx); Pez = (G * J + pi * pi * E * TW['Cw'] / Lz**2) / io2; Mcre = o['Cb'] * math.sqrt(io2 * Pe * Pez)
    Sfc = Iy / (rc['X1'] - rc['cx']); Fcre = Mcre / Sfc; Fy = 350.; Fn = Fy if Fcre >= 2.78 * Fy else 10 / 9 * Fy * (1 - 10 * Fy / (36 * Fcre)) if Fcre > .56 * Fy else Fcre
    chk('Z My Lx=%g Mcre' % o['Lx'], X['res']['y']['Mcre'], Mcre, 1e-9); chk('Z My Lx=%g Fn' % o['Lx'], X['res']['y']['Fn'], Fn, 1e-9)
    chk('Z My: YABANCI STANDART + YERLİ satırı, EKSİK yok', (X['yab'], len(row(cs, 'YERLİ — yanal')) == 1, X['eksik']), (True, True, False))
print('  Z Lx 6 m Fn', round(R[cZyL]['res']['y']['Fn'], 2))
# ---------- (5) gövde buruşması AISI G5 ----------
def g5(C_, CR, CN, Ch, t1, Fy, R_, N, h): return C_ * t1 * t1 * Fy * (1 - CR * math.sqrt(R_ / t1)) * (1 + CN * math.sqrt(N / t1)) * (1 - Ch * math.sqrt(h / t1))
def pn(r): x = row(r, 'gövde buruşması Pn'); return x[0] if x else None
def pd(r): x = [q for q in R[r]['rows'] if q[0] == 'φw·Pn']; return x[0] if x else None
v = g5(4, .14, .35, .02, 1, 350, 1.5, 50, 84); chk('G5-2 C dudaklı, bağsız, tek başlık uç: Pn (elle 3291,84 N)', pn(cW1)[1], str(round(v / 1000, 2)) + ' kN'); chk('  φw 0,80', pd(cW1)[2], str(round(.8 * v / 1000, 2)) + ' kN')
al = max(1, 1.34 * (60 / 84)**.26 / (.009 * 84 + .3)); vi = g5(13, .23, .14, .01, 1, 350, 1.5, 50, 84); v2 = min(al * v, vi)
chk('G5-2 çıkmalı uç α·Pn ≤ ara Pn', pn(cW2)[1], str(round(v2 / 1000, 2)) + ' kN')
v3 = g5(20, .1, .08, .031, 1, 350, 1.5, 50, 84); chk('G5-2 bağlı iki başlık ara: Pn', pn(cW3)[1], str(round(v3 / 1000, 2)) + ' kN'); chk('  d = 89 < 110 → sınır dışı (EKSİK)', (pd(cW3)[3], R[cW3]['eksik']), ('w', True))
v4 = g5(13, .23, .14, .01, 2, 350, 3, 100, 200 - 4 - 6); chk('G5-3 Z bağlı tek başlık ara: Pn', pn(cW4)[1], str(round(v4 / 1000, 2)) + ' kN'); chk('  φw 0,90, P 5 ≤ Pd', (pd(cW4)[2], pd(cW4)[3]), (str(round(.9 * v4 / 1000, 2)) + ' kN', True))
chk('  4.8.3 M̄ ≤ Mdlo ve P̄ ≤ Pd satırı', len(row(cW4, 'M̄ ≤ Mdlo')), 1)
v5 = 2 * g5(4, .25, .68, .04, 1, 350, 2, 50, 40 - 2 - 4); chk('G5-4 Ω (şapka) tek başlık uç × 2 gövde: Pn', pn(cW5)[1], str(round(v5 / 1000, 2)) + ' kN'); chk('  φw 0,75', pd(cW5)[2], str(round(.75 * v5 / 1000, 2)) + ' kN')
v6 = g5(2, .11, .37, .01, 1, 350, 1, 30, 100 - 2 - 2); chk('U dudaksız + bağlı → bağsız satır (YORUM): Pn', pn(cW6)[1], str(round(v6 / 1000, 2)) + ' kN'); chk('  YORUM notu', 'bağsız satır alındı' in pn(cW6)[4], True)
chk('Ω bağsız iki başlık: tabloda yok → uygulanamıyor', [x[2] for x in R[cW7]['rows'] if x[0] == 'Gövde buruşması'], ['uygulanamıyor'])
chk('h/t 296 > 200 → sınır dışı', ([x[3] for x in row(cW8, 'G5 sınırı h/t')], pd(cW8)[3]), (['w'], 'w'))
chk('gövde buruşması: YABANCI STANDART etiketi + yerli satır', (R[cW1]['yab'], 'YERLİ: yönetmelikte gövde buruşması formülü yok' in pd(cW1)[4]), (True, True))
print('\nSONUÇ:', 'TAMAM' if bad == 0 else '%d HATA' % bad)
sys.exit(1 if bad else 0)
