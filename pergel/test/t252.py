# t252: Hafif çelik Etkin Genişlik Yöntemi (Esaslar 4.9, 4.5.3.1, 4.6.3.1, Tablo A.1 EGY sütunu) + EN 1993-1-5 4.4 karşılaştırması.
# Bağımsız Python el hesabı: kesit dikdörtgenlerle kesin (keskin köşe), orta çizgi düz parçalar, 4.9.1/4.9.2/4.9.3 kuralları metinden yeniden yazıldı,
# etkin kesit = kayıpsız − etkisiz şeritler, tarafsız eksen yinelemesi; ayrıca bir U kesitte tamamen elle sayısal hesap.
import os, json, math, subprocess, tempfile, sys
HERE = os.path.dirname(os.path.abspath(__file__))
t = open(os.path.join(HERE, '..', 'index.html'), encoding='utf-8').read()
def seg(a, b): i = t.index(a); j = t.index(b, i); return t[i:j]
lib = ("const TRE=(a,b)=>a,fmt=n=>String(n),esc=s=>String(s),S={lang:'tr'},STLRHO=7850,YON_CE={E:200000,G:77200};\n"
       + seg('function stlRing(', '/* DIN 1025-1 IPN') + seg('const GL24=', '/* kesit özellikleri (cm birimleri)')
       + seg('const YON_HC=', '/* SVG çizimi için yay örnekleme') + seg('function hcRows(', 'function hcHtml(') + "\nmodule.exports={hcProps,hcThin,hcAxial,hcFlex,hcAxHtml,hcFlHtml,HC0};\n")
d = tempfile.mkdtemp(); open(os.path.join(d, 'lib.js'), 'w').write(lib)
open(os.path.join(d, 'run.js'), 'w').write("""const L=require('./lib.js');const C=JSON.parse(require('fs').readFileSync(0,'utf8'));
console.log(JSON.stringify(C.map(c0=>{const c=Object.assign({},L.HC0,c0),ax=L.hcAxial(c);if(ax.err)return {err:ax.err};const x=(c.Mx||c.My)?L.hcFlex(c):null,ha=L.hcAxHtml(c),hf=x?L.hcFlHtml(c):'';
 const eg=x&&x.res&&x.res.x&&x.res.x.egy;
 return {A:ax.A,Fn:ax.Pne/ax.A,Pne:ax.Pne,Pnl:ax.Pnl,Pnd:ax.Pnd,fP:ax.fP,a1:ax.a1,app:ax.AP?ax.AP.ok:null,why:ax.AP&&ax.AP.why,Ae:ax.EG?ax.EG.Ae:null,PnlE:ax.PnlE,PnE:ax.PnE,
  rowsA:ax.rows.filter(r=>!r.h).map(r=>[r.k,r.v,r.lim,r.ok,r.d]),en:ax.en.map(r=>[r.k,r.tr,r.en,r.d]),
  fx:x&&x.res&&x.res.x?{Fn:x.res.x.Fn,Mne:x.res.x.Mne,Mnl:x.res.x.Mnl,Md:x.res.x.Md,Mnd:x.res.x.Mnd,egy:eg?{Sec:eg.Sec,Set:eg.Set,MnlE:eg.MnlE,MnloE:eg.MnloE,MnE:eg.MnE,cv:eg.cv}:null}:null,
  fa1:x?x.a1:null,rowsF:x?x.rows.filter(r=>!r.h).map(r=>[r.k,r.v,r.lim,r.ok,r.d]):[],
  okA:!ha.includes('KALDI'),okF:!hf.includes('KALDI'),yab:ha.includes('YABANCI STANDART')};})));""")
B = dict(p='C', h=89, b=41, c=11, d=0, t=1, ri=1.5, g='S350GD', fy=350, fu=420, Lx=3, Ly=1, Lz=1, Lm=0, kp=0, An=0, Pu=5, Tu=0, Mx=0, My=0, V=0, Cb=1, sa=0)
C = []
def case(**k): o = dict(B); o.update(k); C.append(o); return len(C) - 1
cCp = case(Mx=.3)                                          # dudaklı C, basınç + Mx+
cCm = case(Mx=-.3)                                         # Mx−
cCw = case(h=150, b=60, c=15, t=.8, ri=1, Mx=.6, Lx=2.5)   # ince gövde
cU = case(p='U', h=100, b=50, c=0, t=1, ri=0, Mx=.3, Ly=1, Lz=1)
cUh = case(p='U', h=100, b=50, c=0, t=1, ri=0, Lx=0.5, Ly=.5, Lz=.5, Pu=0)   # elle sayısal U
cZ = case(p='Z', h=200, b=70, c=20, t=2, ri=3, Mx=.5, Lx=2, Ly=2, Lz=2)
cZm = case(p='Z', h=200, b=70, c=20, t=2, ri=3, Mx=-.5, Lx=2, Ly=2, Lz=2)
cOp = case(p='O', h=40, b=50, f=30, c=0, t=1, ri=2, Mx=.2, Lx=1.5, Ly=1.5, Lz=1.5)
cOm = case(p='O', h=40, b=50, f=30, c=0, t=1, ri=2, Mx=-.2, Lx=1.5, Ly=1.5, Lz=1.5)
cOl = case(p='O', h=60, b=60, f=35, c=12, t=1, ri=2, Mx=-.3, Lx=1.5, Ly=1.5, Lz=1.5)
cOlp = case(p='O', h=60, b=60, f=35, c=12, t=1, ri=2, Mx=.3, Lx=1.5, Ly=1.5, Lz=1.5)
cSig = case(p='S', h=150, b=60, c=15, a=40, e=8, s=20, t=1, ri=1.5, Mx=.3)
cDl = case(d=6, c=15)
cFy = case(fy=600, fu=650)
cRp = case(h=200, b=80, c=25, ri=12, t=1, Mx=.3)
cBt = case(h=150, b=100, c=20, Mx=.3)
cIs = case(h=150, b=70, c=8, Mx=.3)
cHt = case(p='U', h=320, b=50, c=0, t=1, ri=0, Mx=.3, Ly=1, Lz=1)
cR = case(p='U', h=100, b=50, c=0, t=1, ri=6, Mx=.3)    # yuvarlatılmış köşe (ri ≥ 5t → rr > 0)
out = subprocess.run(['node', 'run.js'], cwd=d, input=json.dumps(C), capture_output=True, text=True)
if out.returncode: print(out.stderr); sys.exit(1)
R = json.loads(out.stdout); bad = 0
def chk(nm, a, b, tol=1e-9):
    global bad
    ok = (a == b) if not isinstance(b, float) else (a is not None and abs(a - b) <= tol * max(1, abs(b)))
    print(('GEÇTİ ' if ok else 'KALDI ') + nm, a, b)
    if not ok: bad += 1
E, mu, pi = 200000., .3, math.pi
def Fcr(k, w, t1): return k * pi**2 * E / (12 * (1 - mu * mu)) * (t1 / w)**2
# ---------- kayıpsız kesit (dikdörtgenler, keskin köşe) ----------
def rects(o):
    h, b, c, t1 = o['h'], o['b'], o['c'], o['t']
    if o['p'] == 'C': Rr = [(0, t1, 0, h), (t1, b, 0, t1), (t1, b, h - t1, h)] + ([(b - t1, b, t1, c), (b - t1, b, h - c, h - t1)] if c > 0 else [])
    elif o['p'] == 'U': Rr = [(0, t1, 0, h), (t1, b, 0, t1), (t1, b, h - t1, h)]
    elif o['p'] == 'Z': Rr = [(0, t1, 0, h), (t1, b, h - t1, h), (b - t1, b, h - c, h - t1), (t1 - b, 0, 0, t1), (t1 - b, 2 * t1 - b, t1, c)]
    else:
        f = o['f']; Rr = [(0, t1, 0, h), (t1, b - t1, h - t1, h), (b - t1, b, 0, h), (t1 - f, 0, 0, t1), (b, b + f - t1, 0, t1)]
        if c > 0: Rr += [(t1 - f, 2 * t1 - f, t1, c), (b + f - 2 * t1, b + f - t1, t1, c)]
    A = sum((x1 - x0) * (y1 - y0) for x0, x1, y0, y1 in Rr)
    cy = sum((x1 - x0) * (y1 - y0) * (y0 + y1) / 2 for x0, x1, y0, y1 in Rr) / A
    Ix = sum((x1 - x0) * (y1**3 - y0**3) / 3 for x0, x1, y0, y1 in Rr) - A * cy**2
    return A, cy, Ix, min(r[2] for r in Rr), max(r[3] for r in Rr)
# ---------- orta çizgi düz parçalar: (p0, p1, rol, serbest uç 0/1/None, dudak tarafı) ----------
def parts(o):
    h, b, c, t1 = o['h'], o['b'], o['c'], o['t']; q = t1 / 2; x1 = b - q; y1 = h - q
    if o['p'] == 'U': P = [(b, y1), (q, y1), (q, q), (b, q)]
    elif o['p'] == 'C': P = ([(x1, h - c), (x1, y1)] if c else [(b, y1)]) + [(q, y1), (q, q)] + ([(x1, q), (x1, c)] if c else [(b, q)])
    elif o['p'] == 'Z': xl = 1.5 * t1 - b; P = [(x1, h - c), (x1, y1), (q, y1), (q, q), (xl, q), (xl, c)]
    else:
        f = o['f']; Lx = t1 - f; Rx = b - t1 + f
        P = ([(Lx + q, c), (Lx + q, q)] if c else [(Lx, q)]) + [(q, q), (q, y1), (b - q, y1), (b - q, q)] + ([(Rx - q, q), (Rx - q, c)] if c else [(Rx, q)])
    n = len(P) - 1; lip = c > 0 and o['p'] != 'U'; out = []
    for k in range(n):
        if k == 0: r = 'lip' if lip else 'un'
        elif k == n - 1: r = 'lip' if lip else 'un'
        elif lip and k in (1, n - 2): r = 'es'
        else: r = 'st'
        L = math.hypot(P[k + 1][0] - P[k][0], P[k + 1][1] - P[k][1]); ux = (P[k + 1][0] - P[k][0]) / L; uy = (P[k + 1][1] - P[k][1]) / L
        a0 = q if k > 0 else 0; a1 = q if k < n - 1 else 0   # keskin 90° köşe: düz genişlik köşe dış hizasında biter (orta çizgiden t/2 geri)
        out.append(dict(p0=(P[k][0] + ux * a0, P[k][1] + uy * a0), p1=(P[k + 1][0] - ux * a1, P[k + 1][1] - uy * a1), r=r, w=L - a0 - a1, L=L))
    return out
def rhoS(l): return 1.0 if l <= .673 else min(1.0, (1 - .22 / l) / l)
def unstiff(w, fs, ff, t1):          # fs desteklenen uç, ff serbest uç; döner b (desteklenen uçtan)
    f1 = max(fs, ff)
    if f1 <= 1e-9: return w
    lo = min(fs, ff)
    if lo >= 0:
        if abs(fs - ff) <= 1e-9 * f1: k = .43
        else:
            ps = lo / f1; k = .578 / (ps + .34) if fs > ff else .57 - .21 * ps + .07 * ps * ps
        return rhoS(math.sqrt(f1 / Fcr(k, w, t1))) * w
    if ff > 0:      # serbest uç basınçta (4.9.18-19)
        ps = abs(fs / ff); k = .57 + .21 * ps + .07 * ps * ps; l = math.sqrt(f1 / Fcr(k, w, t1))
        return w if l <= .673 * (1 + ps) else min(1, (1 + ps) * (1 - .22 * (1 + ps) / l) / l) * w
    ps = abs(ff / fs)  # desteklenen uç basınçta (4.9.20-21)
    if ps >= 1: return w
    k = 1.7 + 5 * ps + 17.1 * ps * ps; l = math.sqrt(f1 / Fcr(k, w, t1))
    return w if l <= .673 else min(1, (1 - ps) * (1 - .22 / l) / l + ps) * w
def effsec(o, mode, fx, s):
    t1 = o['t']; A0, y0, I0, Y0, Y1 = rects(o); Pt = parts(o); n = len(Pt)
    def run(ye):
        cC = Y1 - ye if s > 0 else ye - Y0; cT = ye - Y0 if s > 0 else Y1 - ye
        fe = fx if mode in ('P', 'M') else fx * cC / cT
        sg = (lambda pt: fe) if mode == 'P' else (lambda pt: fe * s * (pt[1] - ye) / cC)
        rem = []   # (k, u0, u1) p0'dan ölçülü
        ds = {}
        for k, e in enumerate(Pt):
            if e['r'] in ('lip', 'un'):
                sup, fre = (e['p1'], e['p0']) if k == 0 else (e['p0'], e['p1'])
                ds[k] = unstiff(e['w'], sg(sup), sg(fre), t1)
        for k, e in enumerate(Pt):
            w = e['w']; a, b_ = sg(e['p0']), sg(e['p1'])
            if e['r'] == 'es':
                lk = 0 if k == 1 else n - 1; f = max(a, b_)
                if f <= 1e-9: continue
                S = 1.28 * math.sqrt(E / f); wt = w / t1
                if wt <= .328 * S: continue
                dl = Pt[lk]['w']; Is = dl**3 * t1 / 12; Ia = min(399 * t1**4 * (wt / S - .328)**3, t1**4 * (115 * wt / S + 5)); RI = min(1, Is / Ia)
                nn = max(.582 - wt / (4 * S), 1 / 3); Dw = o['c'] / w
                k_ = min(4, (3.57 if Dw <= .25 else 4.82 - 5 * Dw) * RI**nn + .43); bb = rhoS(math.sqrt(f / Fcr(k_, w, t1))) * w
                b1 = bb / 2 * RI; b2 = bb - b1; ds[lk] = ds[lk] * RI
                rem.append((k, b1, w - b2) if k == 1 else (k, b2, w - b1))
            elif e['r'] == 'st':
                f1, f2 = max(a, b_), min(a, b_)
                if f1 <= 1e-9: continue
                rev = b_ > a  # f1 ucu p1
                def C(u0, u1): rem.append((k, u0, u1) if not rev else (k, w - u1, w - u0))
                if f2 >= f1 * (1 - 1e-9):
                    bb = rhoS(math.sqrt(f1 / Fcr(4, w, t1))) * w; rem.append((k, bb / 2, w - bb / 2))
                elif f2 >= 0:
                    ps = f2 / f1; kk = 4 + 2 * (1 - ps)**3 + 2 * (1 - ps); be = rhoS(math.sqrt(f1 / Fcr(kk, w, t1))) * w; b1 = be / (3 - ps); C(b1, w - (be - b1))
                else:
                    ps = abs(f2 / f1); kk = 4 + 2 * (1 + ps)**3 + 2 * (1 + ps); be = rhoS(math.sqrt(f1 / Fcr(kk, w, t1))) * w
                    bo = o['f'] if (o['p'] == 'O' and s < 0 and mode != 'P') else o['b']; hb = o['h'] / bo; b1 = be / (3 + ps)
                    b2 = (be / 2 if ps > .236 else be - b1) if hb <= 4 else be / (1 + ps) - b1
                    wc = w * f1 / (f1 - f2); C(b1, wc - b2)
        for k in ds:
            w = Pt[k]['w']; rem.append((k, 0, w - ds[k]) if k == 0 else (k, ds[k], w))
        dA = dS = 0; L2 = []
        for k, u0, u1 in rem:
            if u1 - u0 <= 1e-9: continue
            e = Pt[k]; uy = (e['p1'][1] - e['p0'][1]) / e['w']; ux = (e['p1'][0] - e['p0'][0]) / e['w']; ym = e['p0'][1] + uy * (u0 + u1) / 2; L = u1 - u0
            dA += t1 * L; dS += t1 * L * ym; L2.append((L, ym, ux, uy))
        Ae = A0 - dA; ye2 = (A0 * y0 - dS) / Ae; Ie = I0 + A0 * (y0 - ye2)**2
        for L, ym, ux, uy in L2: Ie -= t1 * L * (ym - ye2)**2 + t1 * L * ((L * uy)**2 + (t1 * ux)**2) / 12
        return Ae, Ie, ye2
    if mode == 'P': return run(y0)[0], None, None
    ye = y0
    for _ in range(300):
        Ae, Ie, y2 = run(ye)
        if abs(y2 - ye) < 1e-10: break
        ye = y2
    Ae, Ie, ye = run(ye)
    cC = Y1 - ye if s > 0 else ye - Y0; cT = ye - Y0 if s > 0 else Y1 - ye
    return Ae, Ie / cC, Ie / cT
def tol(nm, a, b, rt=2e-6): chk(nm, a, float(b), rt)
# ---------- 1) tamamen elle: U 100×50×1, keskin köşe, düzgün basınç f = Fn ----------
r = R[cUh]; Fn = r['Fn']; A0, _, _, _, _ = rects(C[cUh])
tol('U Ag (dikdörtgen)', r['A'], A0)
w_web = 98.0; w_fl = 49.0   # düz genişlikler: h − 2t, b − t
l_web = math.sqrt(Fn / (4 * pi**2 * E / (12 * .91) * (1 / w_web)**2)); rho_web = 1 if l_web <= .673 else (1 - .22 / l_web) / l_web
l_fl = math.sqrt(Fn / (.43 * pi**2 * E / (12 * .91) * (1 / w_fl)**2)); rho_fl = 1 if l_fl <= .673 else (1 - .22 / l_fl) / l_fl
Ae_h = A0 - 1 * w_web * (1 - rho_web) - 2 * 1 * w_fl * (1 - rho_fl)
print('  U elle: Fn', round(Fn, 2), 'λweb', round(l_web, 3), 'ρweb', round(rho_web, 4), 'λfl', round(l_fl, 3), 'ρfl', round(rho_fl, 4), 'Ae', round(Ae_h, 3))
tol('U elle Ae', r['Ae'], Ae_h); tol('U elle Pnl = Ae·Fn ≤ Pne', r['PnlE'], min(Ae_h * Fn, r['Pne']))
tol('U PnE = min(Pne, PnlE)', r['PnE'], min(r['Pne'], r['PnlE']))
# ---------- 2) bağımsız Python ile karşılaştırma ----------
for nm, i in [('C', cCp), ('C ince', cCw), ('U', cU), ('Z', cZ), ('Ω', cOp), ('Ω dudaklı', cOl)]:
    r = R[i]; o = C[i]
    if r['app'] is not True: chk(nm + ' EGY uygulanır', r['app'], True); continue
    Ae, _, _ = effsec(o, 'P', r['Fn'], 1); tol(nm + ' basınç Ae(Fn)', r['Ae'], Ae); tol(nm + ' Pnl EGY', r['PnlE'], min(Ae * r['Fn'], r['Pne']))
for nm, i, s in [('C Mx+', cCp, 1), ('C Mx−', cCm, -1), ('C ince Mx+', cCw, 1), ('U Mx+', cU, 1), ('Z Mx+', cZ, 1), ('Z Mx−', cZm, -1), ('Ω Mx+', cOp, 1), ('Ω Mx−', cOm, -1), ('Ω dudaklı Mx−', cOl, -1), ('Ω dudaklı Mx+', cOlp, 1)]:
    r = R[i]; o = C[i]; fx = r['fx']
    if not fx or not fx['egy']: chk(nm + ' EGY eğilme hesaplandı', None, True); continue
    Fn = fx['Fn']; Fy = o['fy']
    _, Sec, _ = effsec(o, 'M', Fn, s); _, _, Set = effsec(o, 'M', Fn, s); _, Seo, Seto = effsec(o, 'M', Fy, s)
    tol(nm + ' Sec(Fn)', fx['egy']['Sec'], Sec, 1e-5); tol(nm + ' Set', fx['egy']['Set'], Set, 1e-5)
    tol(nm + ' Mnl EGY = min(Sec·Fn, Set·Fy)', fx['egy']['MnlE'], min(Sec * Fn, Set * Fy), 1e-5)
    tol(nm + ' Mnlo EGY', fx['egy']['MnloE'], min(Seo * Fy, Seto * Fy), 1e-5)
    mnd = fx['Mnd'] if fx['Mnd'] is not None else float('inf')
    tol(nm + ' Mn EGY', fx['egy']['MnE'], min(fx['Mne'], fx['egy']['MnlE'], mnd), 1e-9)
    chk(nm + ' yakınsadı', fx['egy']['cv'], True)
    print('   ', nm, 'DDY Mnl', round(fx['Mnl'] / 1e6, 4), 'EGY Mnl', round(fx['egy']['MnlE'] / 1e6, 4), 'kN·m')
# ---------- 3) uygulanabilirlik (Tablo A.1 EGY, 4.9) ----------
def has(i, s_): return s_ in (R[i]['why'] or '')
chk('Σ: uygulanamaz', R[cSig]['app'], False); chk('Σ: ara rijitleştirici gerekçesi', has(cSig, 'ara rijitleştirici'), True)
chk('çift dudak: uygulanamaz', R[cDl]['app'], False); chk('çift dudak gerekçesi', has(cDl, 'basit kenar'), True)
chk('Fy 600: uygulanamaz', R[cFy]['app'], False); chk('Fy gerekçesi', has(cFy, '552'), True)
chk('rp/t 12: uygulanamaz', R[cRp]['app'], False); chk('rp/t gerekçesi', has(cRp, 'rp/t'), True)
chk('b/t 98 > 90: uygulanamaz', R[cBt]['app'], False); chk('b/t gerekçesi', has(cBt, 'b/t'), True)
chk('Is < Ia, b/t 68 > 60: uygulanamaz', R[cIs]['app'], False); chk('Is < Ia gerekçesi', has(cIs, 'Is < Ia'), True)
rh = R[cHt]; chk('U h/t 319 > 300: DDY a1 (eğilme) yanlış', rh['fa1'], False)
chk('U h/t satırı KALDI', any(x[0].startswith('Gövde düz derinliği/t') and x[3] is False for x in rh['rowsF']), True)
chk('U h/t: EGY eğilme uygulanamıyor', any(x[0] == 'Etkin Genişlik Yöntemi' and '300' in x[4] for x in rh['rowsF']), True)
# ---------- 4) DDY kararı korunur; EGY seçenek satırı ----------
r = R[cCp]; chk('C: DDY fP değişmedi (Pnl DDY)', abs(r['fP'] - .85 * min(r['Pne'], r['Pnl'], r['Pnd'] or 1e99)) < 1e-6, True)
chk('C: EGY seçenek satırı var', any(x[0].startswith('Seçenek: EGY ile φc·Pn') and x[3] is None for x in r['rowsA']), True)
chk('C: eğilmede EGY seçenek satırı', any(x[0].startswith('Seçenek: EGY ile φb·Mn') for x in r['rowsF']), True)
chk('C: eski "bu sürümde yok" metni kalmadı', any('bu sürümde yok' in (x[4] or '') for x in r['rowsA'] + r['rowsF']), False)
# ---------- 5) EN 1993-1-5 4.4 karşılaştırması (U, keskin köşe) ----------
r = R[cU]; o = C[cU]; en = [x for x in r['en'] if x[0].startswith('Kesit dayanımı, yerel burkulma: Nc,Rd')]
chk('U: EN etkin alan satırı', len(en), 1)
if en:
    Fy = o['fy']; eps = math.sqrt(235 / Fy); A0 = rects(o)[0]; dA = 0
    for e in parts(o):
        out_ = e['r'] == 'un'; kk = .43 if out_ else 4; lp = (e['L'] / o['t']) / (28.4 * eps * math.sqrt(kk))
        rho = min(1, (lp - .188) / lp**2) if out_ else min(1, (lp - .22) / lp**2); dA += o['t'] * e['L'] * (1 - max(0, rho))
    tol('U EN Nc,Rd = Aeff·fy', en[0][2], (A0 - dA) * Fy); Ae, _, _ = effsec(o, 'P', Fy, 1); tol('U yerli φc·Ae(Fy)·Fy', en[0][1], .85 * Ae * Fy)
    print('   U: yerli', round(en[0][1] / 1e3, 2), 'kN, EN', round(en[0][2] / 1e3, 2), 'kN')
chk('C dudaklı: EN karşılaştırılmadı (χd doğrulanamadı)', any('5.5.3' in x[3] and x[2] is None for x in R[cCp]['en']), True)
chk('yuvarlatılmış köşe: EN karşılaştırılmadı', any('kavramsal genişlik' in x[3] for x in R[cR]['en']), True)
chk('YABANCI STANDART etiketi', R[cU]['yab'], True)
print('TOPLAM', 'GEÇTİ' if bad == 0 else f'{bad} KALDI')
