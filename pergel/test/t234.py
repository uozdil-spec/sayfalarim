# t234: TBDY 2018 Bölüm 9 çelik deprem denetimi (stl9) — sonuçlar bağımsız el hesabıyla karşılaştırılır.
# Tarayıcı gerekmez: index.html içinden çelik bölümü (STLD … stl9Card) çıkarılır, node ile çalıştırılır.
import os, json, math, subprocess, tempfile, sys
HERE = os.path.dirname(os.path.abspath(__file__))
P = os.path.join(HERE, '..', 'index.html')
t = open(P, encoding='utf-8').read()
i = t.index('const STLD={'); j = t.index('function showYigma(')
lib = ("const DEP={sys:{}},DEP2={Ct:{}};const TRE=(a,b)=>a,fmt=n=>String(n),esc=s=>String(s),S={lang:'tr'},doc={entities:[]},el=()=>({}),$=()=>null;\n"
       + t[i:j] + "\nmodule.exports={stl9};\n")
d = tempfile.mkdtemp()
open(os.path.join(d, 'lib.js'), 'w').write(lib)
open(os.path.join(d, 'run.js'), 'w').write("""const {stl9}=require('./lib.js');const C=JSON.parse(require('fs').readFileSync(0,'utf8'));
console.log(JSON.stringify(C.map(c=>{const r=stl9(c);return r.err?{err:r.err}:{rows:r.rows.filter(x=>!x.h).map(x=>[x.k,x.v,x.ok==null?null:x.ok,x.d||'']),uy:r.uy,Ry:r.Ry,Rt:r.Rt,Fy:r.Fy};})));""")
BASE = dict(sys='C11', alt='mac', rol='kolon', yon='ydkt', kl='S275', ur='erw', P=0, P2=0, Lb=0, kb='', kbk='', nb=2, ust='', Vd=0, ln=0, lh=0,
            bc='gen', Hort=3, pz='a', tdp=0, M1=0, M2=0, K=1, L=0, tip='x', U=1, dA=0, e=0, Vu=0, VE=0, Lbay=0, nl='tek', kol=0, di=0, hi=3, I=1,
            Asc=0, Fysc=0, w=0, be=0, dn=0)
C = []
def case(**kw): o = dict(BASE); o.update(kw); C.append(o); return len(C) - 1
cA = case(n='HE 300 B', kb='IPE 400', P=1000, P2=800, Vd=50, ln=5.6, L=3)
cB = case(n='HE 300 B', kb='IPE 400', P=600, P2=500, Vd=50, ln=5.6, yon='gkt', tdp=12, L=3)
cC = case(n='IPE 360', sys='C31', rol='kiris', kl='S355', yon='gkt', Lb=3)
cD = case(n='IPE 400', rol='kiris', Lb=1.5, Vd=50, ln=5.6, lh=100)
cE = case(n='Boru 168.3x8', sys='C13', alt='mcc', rol='capraz', L=4.5)
cF = case(n='Boru 168.3x8', sys='C13', alt='mcc', rol='capraz', L=4.5, tip='k')
cG = case(n='Boru 114.3x4', sys='C32', alt='mcc', rol='capraz', L=4, tip='v')
cH = case(n='IPE 400', sys='C12', alt='dcc', rol='bag', e=1.0, Vu=300, VE=250, Lbay=6, di=5, hi=3.5, kol=1)
cH2 = case(n='IPE 400', sys='C12', alt='dcc', rol='bag', P=500, e=1.0, Lbay=6, di=10, hi=3.5)
cI = case(n='HE 200 A', sys='C12', alt='boc', rol='boc', kl='S235', Asc=3000, w=1.3, be=1.1, P=500)
cJ = case(n='HE 300 B', kl='S450', P=0, kb='IPE 400', L=3)
cK = case(n='HE 300 B', sys='C31', kb='IPE 400', P=500, M1=200, M2=150, L=3)
cL = case(n='HE 300 B', kb='IPE 400', P=100, ust='yok', Vd=50, ln=5.6, L=3)
cM = case(n='HE 300 B', sys='C16', alt='tek', kl='S355', P=200, L=6)
out = subprocess.run(['node', 'run.js'], cwd=d, input=json.dumps(C), capture_output=True, text=True)
if out.returncode: print(out.stderr); sys.exit(1)
R = json.loads(out.stdout)
bad = 0
def chk(nm, a, b, tol=1e-6):
    global bad
    ok = (a == b) if not isinstance(b, float) else (a is not None and abs(a - b) <= tol * max(1, abs(b)))
    print(('GEÇTİ ' if ok else 'KALDI ') + nm, a, b)
    if not ok: bad += 1
def row(c, key):
    for r in R[c]['rows']:
        if key in r[0]: return r
    return [None, None, None, '']
def v(c, key): return row(c, key)[1]
def ok(c, key): return row(c, key)[2]
# ---------- bağımsız kesit hesabı (yuvarlatmalar kesin) ----------
E = 200000.
sa = lambda r: (1 - math.pi / 4) * r * r                         # köşe dolgu alanı
cd = lambda r: r * (10 - 3 * math.pi) / (12 - 3 * math.pi)        # dolgu ağırlık merkezinin iki düz kenara uzaklığı
def Ifil(r):                                                      # dolgunun kendi ağırlık merkezinden geçen kenara paralel eksene göre ataleti
    Isq = r ** 4 / 3; aq = math.pi * r * r / 4; yq = r - 4 * r / (3 * math.pi)
    Iqc = math.pi * r ** 4 / 16 - aq * (4 * r / (3 * math.pi)) ** 2; Iq0 = Iqc + aq * yq * yq
    I0 = Isq - Iq0; return I0 - sa(r) * cd(r) ** 2
IPE = {'IPE 360': (360, 170, 8, 12.7, 18), 'IPE 400': (400, 180, 8.6, 13.5, 21), 'HE 300 B': (300, 300, 11, 19, 27), 'HE 200 A': (190, 200, 6.5, 10, 18)}
def Isec(n):
    h, b, tw, tf, r = IPE[n]; a = sa(r)
    A = 2 * b * tf + (h - 2 * tf) * tw + 4 * a
    y = h / 2 - tf - cd(r)                                       # dolgu merkezinin tarafsız eksene uzaklığı (güçlü)
    Zx = 2 * (b * tf * (h - tf) / 2 + tw * (h / 2 - tf) ** 2 / 2 + 2 * a * y)
    z = tw / 2 + cd(r)
    Iz = 2 * tf * b ** 3 / 12 + (h - 2 * tf) * tw ** 3 / 12 + 4 * (Ifil(r) + a * z * z)
    return dict(h=h, b=b, tw=tw, tf=tf, r=r, A=A, Zx=Zx, iy=math.sqrt(Iz / A), hw=h - 2 * tf - 2 * r)
def pipe(D, t):
    t = .93 * t; d = D - 2 * t; A = math.pi / 4 * (D * D - d * d); I = math.pi / 64 * (D ** 4 - d ** 4)
    return dict(D=D, t=t, A=A, i=math.sqrt(I / A), Z=(D ** 3 - d ** 3) / 6)
def fcr(F, lam):
    Fe = math.pi ** 2 * E / lam ** 2
    return (.658 ** (F / Fe)) * F if F / Fe <= 2.25 else .877 * Fe
c3, b4, h3, ip4 = Isec('HE 300 B'), Isec('IPE 400'), Isec('IPE 360'), Isec('IPE 400')
print('HE 300 B A, Zx, iz:', c3['A'], c3['Zx'], c3['iy'], ' (tablo 149,1 cm², 1869 cm³, 75,8 mm)')
print('IPE 400  A, Zx, iz:', b4['A'], b4['Zx'], b4['iy'], ' (tablo 84,46 cm², 1307 cm³, 39,5 mm)')
chk('tablo yakınlığı HE300B Wpl', abs(c3['Zx'] / 1869e3 - 1) < .005, True)
chk('tablo yakınlığı IPE400 iz', abs(b4['iy'] / 39.5 - 1) < .005, True)
# ---------- A: MAÇ-Y kolon, YDKT ----------
Fy, Ry = 275, 1.3; EF = math.sqrt(E / Fy)
Ca = 1000e3 / (.9 * Fy * c3['A']); chk('A Ca', v(cA, 'Ca ='), Ca)
chk('A başlık b/t', v(cA, 'başlık b/t'), 150 / 19); chk('A başlık ok', ok(cA, 'başlık b/t'), 150 / 19 <= .30 * EF)
chk('A gövde h/tw', v(cA, 'gövde h/tw'), c3['hw'] / 11)
lim = max(.77 * EF * (2.93 - Ca), 1.49 * EF); chk('A gövde sınırı metinde', ('%.2f' % lim) in row(cA, 'gövde h/tw')[3], True)
Mpr = min(1.2, (275 + 430) / 550) * Ry * Fy * b4['Zx']; Vuc = 50e3 + 2 * Mpr / 5600; Muv = Vuc * (0 + 300 / 2)
SMc = c3['Zx'] * (Fy - 1000e3 / c3['A']) + c3['Zx'] * (Fy - 800e3 / c3['A']); SMb = 2 * (1.1 * Ry * Fy * b4['Zx'] + Muv)
chk('A ΣM*pc kNm', v(cA, 'ΣM*pc'), SMc / 1e6); chk('A ΣM*pb kNm', v(cA, 'ΣM*pb'), SMb / 1e6)
chk('A oran', v(cA, 'ΣM*pc / ΣM*pb'), SMc / SMb); chk('A oran yetmez', ok(cA, 'ΣM*pc / ΣM*pb'), False)
chk('A düğüm destek kuvveti', v(cA, 'Düğüm yanal'), .02 * Fy * 180 * 13.5 / 1e3)
Vup = 2 * Mpr * (1 / (400 - 13.5) - 1 / 3000); chk('A Vup', v(cA, 'Gerekli Vup'), Vup / 1e3)
Rn = .6 * Fy * 300 * 11; chk('A panel Rn (13.29a, αPr ≤ 0,4Py)', v(cA, 'Kayma bölgesi dayanımı'), Rn / 1e3)
chk('A panel yetmez', ok(cA, 'Vup / Vn'), False)
u = 2 * ((400 - 13.5) + (300 - 19)); chk('A u/180', v(cA, 't ≥ u/180'), u / 180)
t1 = .4 * math.sqrt(1.8 * 180 * 13.5); chk('A 9.14a', v(cA, '9.14a'), t1); chk('A 9.14a yetmez', ok(cA, '9.14a'), 19 >= t1)
chk('A 9.14b', v(cA, '9.14b'), 30.0)
chk('A ek momenti RyFyWp', v(cA, 'Bulonlu ek'), Ry * Fy * c3['Zx'] / 1e6)
chk('A ek kesmesi 2FyWp/Hc', v(cA, 'Ek gerekli kesme'), 2 * Fy * c3['Zx'] / 3000 / 1e3)
# ---------- B: GKT, takviye levhası ----------
SMc = c3['Zx'] * (Fy - 1.5 * 600e3 / c3['A']) + c3['Zx'] * (Fy - 1.5 * 500e3 / c3['A'])
SMb = 2 * (1.1 * Ry * Fy * b4['Zx'] + Vuc * 150)               # 1,5·Mav = Muv
chk('B ΣM*pc (9.8a)', v(cB, 'ΣM*pc'), SMc / 1e6); chk('B ΣM*pb (9.9a)', v(cB, 'ΣM*pb'), SMb / 1e6)
chk('B Ca (Ωc)', v(cB, 'Ca ='), 1.67 * 600e3 / (Fy * c3['A']))
Rn = .6 * Fy * 300 * (11 + 12); chk('B panel Rn takviyeli', v(cB, 'Kayma bölgesi dayanımı'), Rn / 1e3)
chk('B αPr/Py 1,6 ile metinde', ('%.3f' % (1.6 * 600e3 / (Fy * c3['A']))).replace('.', '.') in row(cB, 'Kayma bölgesi dayanımı')[3], True)
# ---------- C: MAÇ-S kiriş IPE 360 S355 GKT ----------
Fy, Ry = 355, 1.25; EF = math.sqrt(E / Fy)
chk('C Lb max (9.3, 0,17)', v(cC, 'Lb en çok'), .17 * h3['iy'] * E / Fy / 1000); chk('C Lb ok', ok(cC, 'Lb en çok'), 3000 <= .17 * h3['iy'] * E / Fy)
chk('C Mr (9.4 GKT)', v(cC, 'Mr'), Ry * Fy * h3['Zx'] / 1.5 / 1e6)
chk('C Pbr (9.5 GKT)', v(cC, 'Pbr'), .06 * Ry * Fy * h3['Zx'] / (360 - 12.7) / 1.5 / 1e3)
chk('C burulma (9.6 GKT)', v(cC, 'Burulma'), .06 * Ry * Fy * h3['Zx'] / 1.5 / 1e6)
chk('C başlık λmd', ('%.2f' % (.38 * EF)) in row(cC, 'başlık b/t')[3], True)
chk('C gövde λmd Ca=0', ('%.2f' % (3.76 * EF)) in row(cC, 'gövde h/tw')[3], True)
chk('C Fy ≤ 355 (MAÇ kirişi)', ok(cC, 'Fy ≤ 355'), True)
# ---------- D: MAÇ-Y kiriş, birleşim ----------
Fy, Ry = 275, 1.3
chk('D Lb max (9.2, 0,086)', v(cD, 'Lb en çok'), .086 * b4['iy'] * E / Fy / 1000); chk('D Lb yetmez', ok(cD, 'Lb en çok'), 1500 <= .086 * b4['iy'] * E / Fy)
Mpr = 1.2 * Ry * Fy * b4['Zx']; Vuc = 50e3 + 2 * Mpr / 5600
chk('D Mpr (9B.1)', v(cD, 'Mpr ='), Mpr / 1e6); chk('D Vuc (9.12)', v(cD, 'Vuc ='), Vuc / 1e3); chk('D Muc (9.11)', v(cD, 'Muc ='), (Mpr + Vuc * 100) / 1e6)
# ---------- E: MÇÇ-Y boru çapraz ----------
p = pipe(168.3, 8); Fy, Ry, Rt, Fu = 275, 1.4, 1.3, 430
chk('E Ry/Rt boru', (R[cE]['Ry'], R[cE]['Rt']), (1.4, 1.3))
lam = 4500 / p['i']; chk('E KL/i', v(cE, 'KL/i'), lam); chk('E KL/i ≤ 200', ok(cE, 'KL/i'), lam <= 200)
F = fcr(Ry * Fy, lam); chk('E Fcre', v(cE, 'Fcre'), F)
chk('E T (9.15)', v(cE, 'T = Ry'), Ry * Fy * p['A'] / 1e3); chk('E P1 (9.16)', v(cE, 'P1 ='), 1.14 * F * p['A'] / 1e3); chk('E P2 (9.17)', v(cE, 'P2 ='), .3 * 1.14 * F * p['A'] / 1e3)
chk('E D/t', v(cE, 'D/t'), 168.3 / p['t']); chk('E D/t sınır .038E/Fy', ('%.2f' % (.038 * E / Fy)) in row(cE, 'D/t')[3], True)
chk('E RtFuAe/RyFyAg', v(cE, 'Rt·Fu·Ae'), Rt * Fu / (Ry * Fy))
chk('E birleşim basınç üst sınırı', v(cE, 'Basınç (üst sınır)'), 1.1 * min(Ry * Fy, 1.14 * F) * p['A'] / 1e3)
chk('E eğilme 1,1RyMp', v(cE, 'Eğilme'), 1.1 * Ry * Fy * p['Z'] / 1e6)
chk('F K düzeni izin yok', ok(cF, 'Çapraz düzeni'), False)
# ---------- G: MÇÇ-S V çapraz ----------
p = pipe(114.3, 4); lam = 4000 / p['i']; lim = 4 * math.sqrt(E / 275)
chk('G KL/i ≤ 4√(E/Fy)', ok(cG, 'KL/i'), lam <= lim); chk('G sınır metinde', ('%.1f' % lim) in row(cG, 'KL/i')[3], True)
chk('G basınç çaprazı 0,3FcrAg', v(cG, 'Basınç çaprazı'), .3 * fcr(275, lam) * p['A'] / 1e3)
chk('G çekme sınırı MÇÇ-S YDKT', v(cG, 'Çekme (üst sınır)'), 1.4 * 275 * p['A'] / 1e3)
# ---------- H: bağ kirişi ----------
Fy, Ry = 275, 1.3; Aw = (400 - 27) * 8.6; Vp = .6 * Fy * Aw; Mp = Fy * b4['Zx']; e = 1000
chk('H Vp (9.19)', v(cH, 'Vp ('), Vp / 1e3); chk('H Mp (9.19)', v(cH, 'Mp ('), Mp / 1e6)
Vn = min(Vp, 2 * Mp / e); chk('H Vn (9.18)', v(cH, 'Vn = min'), Vn / 1e3); chk('H Vu/φVn', v(cH, 'Vu / Vc'), 300e3 / (.9 * Vn))
r0 = Mp / Vp; chk('H e/(Mp/Vp)', v(cH, 'e / (Mp/Vp)'), e / r0)
tp = 8 * 5 / 3500; gp = 6000 / e * tp; chk('H θp (9.21)', v(cH, 'θp ='), tp); chk('H γp', v(cH, 'γp ='), gp); chk('H γp ≤ 0,08', ok(cH, 'γp ='), gp <= .08)
s1 = 30 + 22 * (.08 - gp) / .06; chk('H ara levha aralığı metinde', ('%.0f' % (s1 * 8.6 - 400 / 5)) in row(cH, 'Ara levhalar')[3], True)
chk('H uç levha t', v(cH, 'Uç levhaları'), max(.75 * 8.6, 10.))
chk('H 9.22 e ≤ 1,6Mp/Vp', ok(cH, '9.22'), e <= 1.6 * r0)
chk('H çapraz büyütme 1,25RyVn/VE', v(cH, 'Çaprazlar'), 1.25 * Ry * Vn / 250e3)
chk('H kolon büyütme 1,1RyVn/VE', v(cH, 'Kolonlar'), 1.1 * Ry * Vn / 250e3)
Py = Fy * b4['A']; rP = 500e3 / Py
chk('H2 Pr/Py', v(cH2, 'Pr / Py'), rP); chk('H2 Vp (9.20)', v(cH2, 'Vp ('), Vp * math.sqrt(1 - rP * rP) / 1e3); chk('H2 Mp (9.20)', v(cH2, 'Mp ('), Mp * (1 - rP) / .85 / 1e6)
Vp2, Mp2 = Vp * math.sqrt(1 - rP * rP), Mp * (1 - rP) / .85
gp2 = 6000 / e * (8 * 10 / 3500); er = e / (Mp2 / Vp2); gl = .08 if er <= 1.6 else .02 if er >= 2.6 else .08 - .06 * (er - 1.6)
chk('H2 γp > sınır', ok(cH2, 'γp ='), gp2 <= gl)
# ---------- I: BÖÇ ----------
Pys = 235 * 3000; chk('I Pysc (9.25)', v(cI, 'Pysc ='), Pys / 1e3); chk('I φPysc', v(cI, 'Tasarım eksenel'), .9 * Pys / 1e3)
chk('I T (9.23)', v(cI, 'T = ω'), 1.3 * 1.4 * Pys / 1e3); chk('I P (9.24)', v(cI, 'P = β'), 1.1 * 1.3 * 1.4 * Pys / 1e3)
chk('I oran', v(cI, 'Pu / dayanım'), 500e3 / (.9 * Pys))
# ---------- J: S450 → S460 satırı, YAKLAŞIK ----------
chk('J Ry S460', R[cJ]['Ry'], 1.1); chk('J YAKLAŞIK etiketi', 'YAKLAŞIK' in row(cJ, 'Olası dayanım')[3], True)
chk('J Fy ≤ 460 kolon', ok(cJ, 'Fy ≤ 460'), True)
# ---------- K: MAÇ-S kolon paneli ----------
Fy = 275; Vup = 350e6 * (1 / 386.5 - 1 / 3000); chk('K Vup (9.4.2.2)', v(cK, 'Gerekli Vup'), Vup / 1e3)
chk('K φRn', v(cK, 'Kayma bölgesi dayanımı'), .9 * .6 * Fy * 300 * 11 / 1e3)
chk('K SCWB yok', row(cK, 'ΣM*pc')[0], None)
chk('K λmd başlık', ('%.2f' % (.38 * math.sqrt(E / Fy))) in row(cK, 'başlık b/t')[3], True)
chk('K Fy sınırı yok (MAÇ-S kolonu)', row(cK, 'Fy ≤')[0], None)
# ---------- L: en üst kat, 9.10 muafiyeti ----------
chk('L oran denetlenmez', ok(cL, 'ΣM*pc / ΣM*pb'), None); chk('L muafiyet metinde', '9.3.3.1a' in row(cL, 'ΣM*pc / ΣM*pb')[3], True)
chk('L üst kolon yok', 'en üst kat' in row(cL, 'ΣM*pc =')[3], True)
# ---------- M: C16 kolonu Fy ≤ 355 ----------
chk('M C16 Fy ≤ 355', ok(cM, 'Fy ≤ 355'), True); chk('M R=4', 'R = 4' in row(cM, 'Sistem')[3], True)
chk('M ek momenti %50 (9.6.7)', v(cM, 'Ek eğilme dayanımı'), .5 * 355 * c3['Zx'] / 1e6)
print('SONUÇ:', 'TÜMÜ GEÇTİ' if not bad else str(bad) + ' KALDI'); sys.exit(1 if bad else 0)
