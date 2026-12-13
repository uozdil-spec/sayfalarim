# t236: Hafif çelik 2. adım (a) — eksenel çekme + basınç (DDY). Kayma merkezi / Cw kapalı formülle (sade U, dudaklı C — AISI m),
# zincirin tamamı (Pex, Pez, Pft, Fn, Fcrl, Tablo 4.2 Fcrd, basitleştirilmiş Fcrd, Pnl, Pnd, φ) bağımsız Python el hesabıyla.
import os, json, math, subprocess, tempfile, sys
HERE = os.path.dirname(os.path.abspath(__file__))
t = open(os.path.join(HERE, '..', 'index.html'), encoding='utf-8').read()
def seg(a, b): i = t.index(a); j = t.index(b, i); return t[i:j]
lib = ("const TRE=(a,b)=>a,fmt=n=>String(n),esc=s=>String(s),S={lang:'tr'},STLRHO=7850,YON_CE={E:200000,G:77200};\n"
       + seg('function stlRing(', '/* DIN 1025-1 IPN') + seg('const GL24=', '/* kesit özellikleri (cm birimleri)')
       + seg('const YON_HC=', '/* SVG çizimi için yay örnekleme') + seg('function hcRows(', 'function hcHtml(') + "\nmodule.exports={hcProps,hcThin,hcAxial,hcAxHtml,HC0};\n")
d = tempfile.mkdtemp(); open(os.path.join(d, 'lib.js'), 'w').write(lib)
open(os.path.join(d, 'run.js'), 'w').write("""const L=require('./lib.js');const C=JSON.parse(require('fs').readFileSync(0,'utf8'));
console.log(JSON.stringify(C.map(c=>{const ri=c.ri,sh=ri<5*c.t&&ri<.1*c.b,w=L.hcThin(c,sh?0:ri),x=L.hcAxial(c);const h=L.hcAxHtml(c);
 return {w:{xs:w.xs,ys:w.ys,Cw:w.Cw,A:w.A,els:w.els.map(e=>e.w)},x:x.err?{err:x.err}:{Pn:x.Pn,fP:x.fP,fT:x.fT,Pne:x.Pne,Pnl:x.Pnl,Pnd:x.Pnd,Pcre:x.Pcre,Pcrl:x.Pcrl,Fcrl:x.Fcrl,a1:x.a1,miss:x.miss,
 rows:x.rows.filter(r=>!r.h).map(r=>[r.k,r.v,r.ok]),en:x.en.map(r=>[r.k,r.tr,r.en])},hl:h.length,gecti:h.includes('GEÇTİ'),kaldi:h.includes('KALDI'),eksik:h.includes('EKSİK')};})));""")
B = dict(p='C', h=89, b=41, c=11, d=0, a=20, e=5, s=8, f=30, t=1, ri=1.5, g='S350GD', fy=350, fu=420, el=16, u='dikme', il='İstanbul', yk=False, zn=275,
         Lx=3, Ly=1, Lz=1, Lm=0, kp=0, An=0, Pu=10, Tu=20)
C = []
def case(**k): o = dict(B); o.update(k); C.append(o); return len(C) - 1
cU = case(p='U', h=100, b=50, c=0, t=1, ri=0)          # sade U, keskin
cC = case()                                            # C 89×41×11 t1 r1.5 (rp kuralı sağlanır → keskin model)
cC2 = case(Lx=2.4, Ly=2.4, Lz=2.4, Lm=.6, kp=50, An=1.6, Pu=30)
cZ = case(p='Z', h=200, b=70, c=20, t=2, ri=3, Lx=3, Ly=3, Lz=3)
cS = case(p='S', h=200, b=70, c=20, t=2, ri=3, a=40, e=15, s=20)
cO = case(p='O', h=40, b=50, f=30, c=0, t=1, ri=2)
cR = case(h=200, b=80, c=25, ri=21, t=1)   # rp/t 21 > 20: DDY dışı (köşe yayları: YAKLAŞIK yol)
cL = case(Lx=0)
cA = case(ri=6)                                        # rp 6 > 5t: yaylı orta çizgi (YAKLAŞIK)
out = subprocess.run(['node', 'run.js'], cwd=d, input=json.dumps(C), capture_output=True, text=True)
if out.returncode: print(out.stderr); sys.exit(1)
R = json.loads(out.stdout); bad = 0
def chk(nm, a, b, tol=1e-9):
    global bad
    ok = (a == b) if not isinstance(b, float) else (a is not None and abs(a - b) <= tol * max(1, abs(b)))
    print(('GEÇTİ ' if ok else 'KALDI ') + nm, a, b)
    if not ok: bad += 1
E, G, mu, pi = 200000., 77200., .3, math.pi
# ---------- sade U: kayma merkezi e = b²h²t/(4Ix), Cw = t b³ h²/12·(3b+2h)/(6b+h) (orta çizgi) ----------
h_, b_, tt = 100 - 1, 50 - .5, 1.
Ix = tt * h_**3 / 12 + 2 * b_ * tt * (h_ / 2)**2
e = b_**2 * h_**2 * tt / (4 * Ix); xbar = b_**2 / (h_ + 2 * b_)
chk('U kayma merkezi xo', R[cU]['w']['xs'], float(-(e + xbar)), 1e-9)
chk('U yo = 0', abs(R[cU]['w']['ys']) < 1e-9, True)
chk('U Cw', R[cU]['w']['Cw'], float(tt * b_**3 * h_**2 / 12 * (3 * b_ + 2 * h_) / (6 * b_ + h_)), 1e-9)
# ---------- dudaklı C (keskin model): AISI m = b t (6 c a² + 3 b a² − 8c³)/(12 Ix) ----------
h, b, c, t1 = 89., 41., 11., 1.
a_, bb, cc = h - t1, b - t1, c - t1 / 2
Ixc = t1 * a_**3 / 12 + 2 * bb * t1 * (a_ / 2)**2 + 2 * (t1 * cc**3 / 12 + t1 * cc * (a_ / 2 - cc / 2)**2)
m = bb * t1 * (6 * cc * a_**2 + 3 * bb * a_**2 - 8 * cc**3) / (12 * Ixc)
Atw = t1 * (a_ + 2 * bb + 2 * cc); xb = (2 * bb * t1 * bb / 2 + 2 * cc * t1 * bb) / Atw
chk('C kayma merkezi xo (AISI m)', R[cC]['w']['xs'], float(-(m + xb)), 1e-9)
# Cw: AISI Design Manual kapalı formülü (dudaklı C)
Cw = a_**2 * bb**2 * t1 / 12 * (2 * a_**3 * bb + 3 * a_**2 * bb**2 + 48 * cc**4 + 112 * bb * cc**3 + 8 * a_ * cc**3 + 48 * a_ * bb * cc**2 + 12 * a_**2 * cc**2 + 12 * a_**2 * bb * cc + 6 * a_**3 * cc) / (6 * a_**2 * bb + (a_ + 2 * cc)**3 - 24 * a_ * cc**2)
chk('C Cw (AISI kapalı formül)', R[cC]['w']['Cw'], float(Cw), 1e-9)
chk('C düz genişlikler [dudak, başlık, gövde]', [round(v, 9) for v in R[cC]['w']['els'][:3]], [c - t1, b - 2 * t1, h - 2 * t1])
# ---------- tam zincir (C, keskin kesit: dikdörtgenlerle kesin A, Ix, Iy) ----------
def rects(R_):
    A = sum((x1 - x0) * (y1 - y0) for x0, x1, y0, y1 in R_)
    cx = sum((x1 - x0) * (y1 - y0) * (x0 + x1) / 2 for x0, x1, y0, y1 in R_) / A; cy = sum((x1 - x0) * (y1 - y0) * (y0 + y1) / 2 for x0, x1, y0, y1 in R_) / A
    Ix = sum((x1 - x0) * (y1**3 - y0**3) / 3 for x0, x1, y0, y1 in R_) - A * cy**2; Iy = sum((y1 - y0) * (x1**3 - x0**3) / 3 for x0, x1, y0, y1 in R_) - A * cx**2
    return A, Ix, Iy
def chain(o, nm):
    h, b, c, t1, Fy, Fu = o['h'], o['b'], o['c'], o['t'], o['fy'], o['fu']
    A, Ix, Iy = rects([(0, t1, 0, h), (t1, b, 0, t1), (t1, b, h - t1, h), (b - t1, b, t1, c), (b - t1, b, h - c, h - t1)])
    a_, bb, cc = h - t1, b - t1, c - t1 / 2
    Ixc = t1 * a_**3 / 12 + 2 * bb * t1 * (a_ / 2)**2 + 2 * (t1 * cc**3 / 12 + t1 * cc * (a_ / 2 - cc / 2)**2)
    Atw = t1 * (a_ + 2 * bb + 2 * cc); xb = (2 * bb * t1 * bb / 2 + 2 * cc * t1 * bb) / Atw
    xo = -(bb * t1 * (6 * cc * a_**2 + 3 * bb * a_**2 - 8 * cc**3) / (12 * Ixc) + xb)
    Cw = a_**2 * bb**2 * t1 / 12 * (2 * a_**3 * bb + 3 * a_**2 * bb**2 + 48 * cc**4 + 112 * bb * cc**3 + 8 * a_ * cc**3 + 48 * a_ * bb * cc**2 + 12 * a_**2 * cc**2 + 12 * a_**2 * bb * cc + 6 * a_**3 * cc) / (6 * a_**2 * bb + (a_ + 2 * cc)**3 - 24 * a_ * cc**2)
    J = A * t1**2 / 3
    Lx, Ly, Lz = o['Lx'] * 1000, o['Ly'] * 1000, o['Lz'] * 1000
    io2 = (Ix + Iy) / A + xo**2
    Pex, Pey = pi**2 * E * Ix / Lx**2, pi**2 * E * Iy / Ly**2
    Pez = (G * J + pi**2 * E * Cw / Lz**2) / io2
    be = 1 - (xo**2 / io2) * (Lz / Lx)**2
    Pft = ((Pex + Pez) - math.sqrt((Pex + Pez)**2 - 4 * be * Pex * Pez)) / (2 * be)
    Pcre = min(Pex, Pey, Pft); lc = math.sqrt(Fy * A / Pcre)
    Fn = .658**(lc * lc) * Fy if lc <= 1.5 else .877 / lc**2 * Fy; Pne = A * Fn
    F = pi**2 * E / (12 * (1 - mu * mu))
    Fcrl = min(4 * F * (t1 / (h - 2 * t1))**2, 4 * F * (t1 / (b - 2 * t1))**2, .43 * F * (t1 / (c - t1))**2)
    Pcrl = A * Fcrl; ll = math.sqrt(Pne / Pcrl); r = Pcrl / Pne
    Pnl = Pne if ll <= .776 else (1 - .15 * r**.4) * r**.4 * Pne
    # Tablo 4.2, θ = 90° (sol sütun)
    bf, df = b - t1, c - t1 / 2; s = bf + df
    Af = s * t1; Jf = s * t1**3 / 3
    Ixf = t1 * (t1**2 * bf**2 + 4 * bf * df**3 + t1**2 * bf * df + df**4) / (12 * s)
    Iyf = t1 * (bf**4 + 4 * df * bf**3) / (12 * s); Ixyf = t1 * bf**2 * df**2 / (4 * s)
    yof = -df**2 / (2 * s); X = bf      # xof − xhf = b
    xhf = -(bf**2 + 2 * df * bf) / (2 * s)
    Lcrd = (6 * pi**4 * h * (1 - mu * mu) / t1**3 * (Ixf * X**2 - Ixyf**2 / Iyf * X**2))**.25
    Lm = o['Lm'] * 1000; Ld = min(Lcrd, Lm) if Lm > 0 else Lcrd; q = pi / Ld
    kfe = q**4 * E * Ixf * X**2 * (1 - Ixyf**2 / (Ixf * Iyf)) + q**2 * G * Jf
    kwe = E * t1**3 / (6 * h * (1 - mu * mu))
    kfg = q**2 * (Af * (X**2 * (Ixyf / Iyf)**2 - 2 * yof * X * Ixyf / Iyf + xhf**2 + yof**2) + Ixf + Iyf)
    kwg = q**2 * t1 * h**3 / 60
    Fa = (kfe + kwe + o['kp']) / (kfg + kwg)
    kd = min(8, max(.05, .1 * (b * c / (h * t1))**1.4)); Fs = kd * F * (t1 / b)**2
    Fcrd = min(Fa, Fs); Py = A * Fy; Pcrd = A * Fcrd; ld = math.sqrt(Py / Pcrd); r = Pcrd / Py
    Pnd = Py if ld <= .561 else (1 - .25 * r**.6) * r**.6 * Py
    Pn = min(Pne, Pnl, Pnd)
    An = o['An'] * 100 if o['An'] > 0 else A
    fT = min(.9 * A * Fy, .75 * An * Fu)
    X_ = R[C.index(o)]['x']
    chk(nm + ' Pcre', X_['Pcre'], float(Pcre), 1e-6); chk(nm + ' Pne', X_['Pne'], float(Pne), 1e-6)
    chk(nm + ' Fcrl', X_['Fcrl'], float(Fcrl), 1e-9); chk(nm + ' Pnl', X_['Pnl'], float(Pnl), 1e-6)
    chk(nm + ' Pnd', X_['Pnd'], float(Pnd), 1e-6); chk(nm + ' Pn', X_['Pn'], float(Pn), 1e-6)
    chk(nm + ' φcPn', X_['fP'], float(.85 * Pn), 1e-6); chk(nm + ' φtTn', X_['fT'], float(fT), 1e-9)
    # EN: Nb = χ A fy, eğri b, Ncr = Pcre ; Nt = min(A fy, 0,9 An fu/1,25)
    lb = math.sqrt(A * Fy / Pcre); Ph = .5 * (1 + .34 * (lb - .2) + lb * lb); chi = min(1, 1 / (Ph + math.sqrt(Ph * Ph - lb * lb)))
    en = {r[0][:6]: r for r in X_['en']}
    chk(nm + ' EN Nt', X_['en'][0][2], float(min(A * Fy, .9 * An * Fu / 1.25)), 1e-9)
    chk(nm + ' EN Nb', X_['en'][1][2], float(chi * A * Fy), 1e-6)
    chk(nm + ' EN karşılaştırılan yerli φcPne', X_['en'][1][1], float(.85 * Pne), 1e-6)
    return dict(Pcre=Pcre, Pn=Pn, Lcrd=Lcrd, Fa=Fa, Fs=Fs)
k1 = chain(C[cC], 'C89 (3/1/1 m)')
k2 = chain(C[cC2], 'C89 (2,4 m, Lm .6, kφ 50, An 1,6)')
print('  el hesabı C89 (3/1/1 m): Pcre', round(k1['Pcre'] / 1e3, 3), 'kN, Pn', round(k1['Pn'] / 1e3, 3), 'kN, Lcrd', round(k1['Lcrd'], 1), 'mm, Fcrd genel/basit', round(k1['Fa'], 1), round(k1['Fs'], 1))
chk('C89 durum GEÇTİ (Pu 10 kN)', R[cC]['gecti'], True)
chk('C89 2,4 m durum (Pu 30 kN)', R[cC2]['kaldi'] or R[cC2]['gecti'], True)
# ---------- Z, Σ, Ω ----------
chk('Z kayma merkezi = ağırlık merkezi', abs(R[cZ]['w']['xs']) < 1e-6 and abs(R[cZ]['w']['ys']) < 1e-6, True)
chk('Z Pnd hesaplandı (Tablo 4.2)', R[cZ]['x']['Pnd'] is not None, True)
chk('Σ yo = 0 (yatay simetri)', abs(R[cS]['w']['ys']) < 1e-6, True)
chk('Σ Pnd YAKLAŞIK hesaplandı (düz gövde kabulü, ayrıntı t254)', (R[cS]['x']['Pnd'] is not None, R[cS]['x']['miss']), (True, False))
chk('Ω xo = 0 (düşey simetri)', abs(R[cO]['w']['xs']) < 1e-6, True)
chk('Ω dudaksız: distorsiyonel söz konusu değil', (R[cO]['x']['Pnd'], R[cO]['x']['miss']), (None, False))
chk('rp/t 21 > 20: DDY dışı', R[cR]['x']['a1'], False)
chk('rp/t 21: KALDI', R[cR]['kaldi'], True)
# yaylı yol: yuvarlatılmış köşede Cw keskinden biraz küçük (0,85–1), kayma merkezi web'e yakınlaşır
rCw = R[cA]['w']['Cw'] / R[cC]['w']['Cw']; print('  yaylı/keskin Cw oranı', round(rCw, 4))
chk('Yaylı C Cw oranı 0,85–1', .85 < rCw < 1, True)
chk('Burkulma boyu 0 → eksik uyarısı', any('Burkulma boyları' in r[0] and r[2] is False for r in R[cL]['x']['rows']), True)
print('\nSONUÇ:', 'TAMAM' if not bad else f'{bad} HATA')
sys.exit(1 if bad else 0)
