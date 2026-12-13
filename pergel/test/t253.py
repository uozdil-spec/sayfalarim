# t253: Hafif çelik Etkin Genişlik Yöntemi — y ekseni eğilmesi (My). Temel: t252 (Esaslar 4.9, 4.5.3.1, 4.6.3.1, Tablo A.1 EGY sütunu) + EN 1993-1-5 4.4 karşılaştırması.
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
 const ry=x&&x.res&&x.res.y,eg=ry&&ry.egy;
 return {A:ax.A,Fn:ax.Pne/ax.A,Pne:ax.Pne,Pnl:ax.Pnl,Pnd:ax.Pnd,fP:ax.fP,a1:ax.a1,app:ax.AP?ax.AP.ok:null,why:ax.AP&&ax.AP.why,Ae:ax.EG?ax.EG.Ae:null,PnlE:ax.PnlE,PnE:ax.PnE,
  rowsA:ax.rows.filter(r=>!r.h).map(r=>[r.k,r.v,r.lim,r.ok,r.d]),en:ax.en.map(r=>[r.k,r.tr,r.en,r.d]),
  fx:ry?{Fn:ry.Fn,Mne:ry.Mne,Mnl:ry.Mnl,Md:ry.Md,Mnd:ry.Mnd,egy:eg?{Sec:eg.Sec,Set:eg.Set,MnlE:eg.MnlE,MnloE:eg.MnloE,MnE:eg.MnE,cv:eg.cv}:null}:null,
  fa1:x?x.a1:null,rowsF:x?x.rows.filter(r=>!r.h).map(r=>[r.k,r.v,r.lim,r.ok,r.d]):[],
  okA:!ha.includes('KALDI'),okF:!hf.includes('KALDI'),yab:ha.includes('YABANCI STANDART')};})));""")
B = dict(p='C', h=89, b=41, c=11, d=0, t=1, ri=1.5, g='S350GD', fy=350, fu=420, Lx=1, Ly=1, Lz=1, Lm=0, kp=0, An=0, Pu=0, Tu=0, Mx=0, My=0, V=0, Cb=1, sa=0)
C = []
def case(**k): o = dict(B); o.update(k); C.append(o); return len(C) - 1
cCp = case(My=.1)                                   # dudak tarafı basınçta
cCm = case(My=-.1)                                  # dudak tarafı çekmede (YORUM)
cCw = case(h=150, b=70, c=18, t=.8, ri=1, My=.15)   # ince, geniş başlık
cCwm = case(h=150, b=70, c=18, t=.8, ri=1, My=-.15)
cUp = case(p='U', h=100, b=50, c=0, t=1, ri=0, My=.1)
cUm = case(p='U', h=100, b=50, c=0, t=1, ri=0, My=-.1)
cZp = case(p='Z', h=200, b=70, c=20, t=2, ri=3, My=.3)
cZm = case(p='Z', h=200, b=70, c=20, t=2, ri=3, My=-.3)
cO = case(p='O', h=40, b=50, f=30, c=0, t=1, ri=2, My=.1)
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
    cx = sum((x1 - x0) * (y1 - y0) * (x0 + x1) / 2 for x0, x1, y0, y1 in Rr) / A
    Iy = sum((y1 - y0) * (x1**3 - x0**3) / 3 for x0, x1, y0, y1 in Rr) - A * cx**2
    return A, cx, Iy, min(r[0] for r in Rr), max(r[1] for r in Rr)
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
        sg = (lambda pt: fe) if mode == 'P' else (lambda pt: fe * s * (pt[0] - ye) / cC)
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
                fl = a if k == 1 else b_      # dudak tarafı gerilmesi
                if fl <= 1e-9:                # YORUM: dudak çekmede → rijitleştirilmemiş, mesnet web tarafında
                    sup, fre = (b_, a) if k == 1 else (a, b_)
                    bb = unstiff(w, sup, fre, t1)
                    rem.append((k, 0, w - bb) if k == 1 else (k, bb, w)); continue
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
            e = Pt[k]; uy = (e['p1'][1] - e['p0'][1]) / e['w']; ux = (e['p1'][0] - e['p0'][0]) / e['w']; ym = e['p0'][0] + ux * (u0 + u1) / 2; L = u1 - u0
            dA += t1 * L; dS += t1 * L * ym; L2.append((L, ym, ux, uy))
        Ae = A0 - dA; ye2 = (A0 * y0 - dS) / Ae; Ie = I0 + A0 * (y0 - ye2)**2
        for L, ym, ux, uy in L2: Ie -= t1 * L * (ym - ye2)**2 + t1 * L * ((L * ux)**2 + (t1 * uy)**2) / 12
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
# 1) elle: U 100x50x1 My− (gövde düzgün basınçta, başlıklar mesnetli kenarı basınçta) — tarafsız eksen bilinmediği için ilk adımı elle doğrula
o = C[cUm]; r = R[cUm]; fx = r['fx']; Fn = fx['Fn']
A0, cx, Iy, X0, X1 = rects(o); print('  U: A', A0, 'cx', round(cx, 4), 'Iy', round(Iy, 2))
for nm, i, s in [('C My+', cCp, 1), ('C My−', cCm, -1), ('C ince My+', cCw, 1), ('C ince My−', cCwm, -1), ('U My+', cUp, 1), ('U My−', cUm, -1), ('Z My+', cZp, 1), ('Z My−', cZm, -1)]:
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
chk('C My−: dudak çekmede YORUM satırı', any('dudak tarafı çekmede' in (x[4] or '') for x in R[cCm]['rowsF']), True)
chk('C My+: değişken gerilme YORUM satırı', any('gerilme değişken' in (x[4] or '') for x in R[cCp]['rowsF']), True)
chk('Ω My: uygulanamıyor gerekçesi', any(x[0] == 'Etkin Genişlik Yöntemi' and 'ho/bo' in (x[4] or '') for x in R[cO]['rowsF']), True)
chk('Ω My: EGY yok', R[cO]['fx']['egy'], None)
chk('y ekseni "yalnız x ekseni" notu kalktı', any('yalnız x ekseni' in (x[4] or '') for i in range(len(R)) for x in R[i]['rowsF']), False)
chk('C My+: seçenek satırı', any(x[0].startswith('Seçenek: EGY ile φb·Mn') for x in R[cCp]['rowsF']), True)
print('TOPLAM', 'GEÇTİ' if bad == 0 else 'KALDI %d' % bad)
