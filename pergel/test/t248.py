# t248: taban levhası eksikleri — P = 0 momentli, momentli kalkma (iki dal), beton koni/sıyrılma (YABANCI TS EN 1992-4 + ACI 318-19, deprem ×0,75),
# kesme takozu (YABANCI ACI 17.11.2 + YERLİ Esaslar 9.11.1, 13.17, 13.2), kolon–levha köşe kaynağı. stlBase sonuçları bağımsız el hesabıyla karşılaştırılır.
import os, json, math, subprocess, tempfile, sys
HERE = os.path.dirname(os.path.abspath(__file__))
P = os.path.join(HERE, '..', 'index.html')
t = open(P, encoding='utf-8').read()
i = t.index('const YON_CE={'); j = t.index('/* El Darwish', i)
k = t.index('const YON_CEB={'); l = t.index('function stcHole(', k)
m = t.index('/* ===== KOLON AYAĞI'); n = t.index('function stlBpCard(', m)
q = t.index('function stcTab('); lib = 'const TRE=(a,b)=>a,fmt=v=>String(v),stlGet=()=>null;\n' + t[q:t.index('\n', q)] + '\n' + t[i:j] + '\n' + t[k:l] + '\n' + t[m:n] + '\nmodule.exports={stlBase};\n'
d = tempfile.mkdtemp()
open(os.path.join(d, 'lib.js'), 'w').write(lib)
open(os.path.join(d, 'run.js'), 'w').write("""const {stlBase}=require('./lib.js');const C=JSON.parse(require('fs').readFileSync(0,'utf8'));
console.log(JSON.stringify(C.map(c=>{const r=stlBase(c);return r.err?{err:r.err}:{g:r.g,ok:r.ok,mode:r.mode,uy:r.uy,fails:r.rows.filter(x=>x.ok===false).map(x=>x.k)};})));""")
HE = dict(t='I', d=300, bf=300, tf=19, tw=11)
BASE = dict(yon='ydkt', kl='S275', sec=HE, B=450, N=500, tp=40, fck=25, B2=700, N2=700, P=0, M=0, V=0, ar='S235', d=24, na=4, nt=2, ea=50, ce=150, hef=400, kes='yok', k2=0)
C = []
def case(**kw): o = dict(BASE); o.update(kw); C.append(o); return len(C) - 1
cA = case(P=0, M=200)
cB = case(P=-100, M=50)
cC = case(P=-300, M=20, ce=300, dh=60, dep='1', gi='1.2')
cD = case(P=500, V=150, kes='tak', lb=200, lh=150, lt=30, lG=30, la=10, fe='E42')
cE = case(P=-100, M=0, V=60, kes='tak', lb=200, lh=150, lt=30, lG=30, la=10, ce=300)
cF = case(P=-100, M=50, V=40, cw=8, fe='E42', ce=300)
cG = case(P=-300, M=20, ce=300, dh=60, cr='ucr', gi='1')
out = subprocess.run(['node', 'run.js'], cwd=d, input=json.dumps(C), capture_output=True, text=True)
if out.returncode: print(out.stderr); sys.exit(1)
R = json.loads(out.stdout)
bad = 0
def chk(nm, a, b, tol=1e-9):
    global bad
    ok = (a == b) if not isinstance(b, float) else (a is not None and abs(a - b) <= tol * max(1, abs(b)))
    print(('GEÇTİ ' if ok else 'KALDI ') + nm, a, b)
    if not ok: bad += 1
G = lambda c, k: R[c]['g'].get(k)
# ortak: qmax (Denk 13.22, φc .65), k = 1,4
qmax = .65 * min(.85 * 25 * 1.4, 1.7 * 25) * 450
f = 500 / 2 - 50; a = f + 250; Fy = 275
# A: P = 0, M = 200 kNm
Y = a - math.sqrt(a * a - 2 * 200e6 / qmax); chk('A büyük dışmerkezlik', R[cA]['mode'], 'buyuk'); chk('A Y', G(cA, 'Y'), Y); chk('A T = qmax·Y', G(cA, 'T'), qmax * Y / 1000)
# B: P = −100, M = 50 → Mt = 50e6 − 100e3·200 = 30e6 > 0
Mt = 50e6 - 100e3 * f; Y = a - math.sqrt(a * a - 2 * Mt / qmax)
chk('B momentli kalkma, bir kenar basar', R[cB]['mode'], 'buyuk'); chk('B Y', G(cB, 'Y'), Y); chk('B T = qmax·Y + 100', G(cB, 'T'), (qmax * Y + 100e3) / 1000)
# C: P = −300, M = 20 → Mt < 0 → iki hat çekmede
T1, T2 = 150 + 20e3 / (2 * f), 150 - 20e3 / (2 * f)
chk('C kalkma iki hat', R[cC]['mode'], 'cek'); chk('C T1', G(cC, 'T1'), T1); chk('C T2', G(cC, 'T2'), T2); chk('C Tu/çubuk = T1/2', G(cC, 'Tu'), T1 / 2)
x = f - 150 + 19 / 2; chk('C levha t (DG1 çekme tarafı, T1)', G(cC, 'tF'), math.sqrt(4 * T1 * 1000 * x / (.9 * Fy * 450)))
chk('C yerli kuralsız t (x0 = f − d/2)', G(cC, 'tD'), math.sqrt(4 * T1 * 1000 * (f - 150) / (.9 * Fy * 450)))
Ng = 300; eN = (T1 - T2) / Ng * f; chk('C grup', G(cC, 'Ng'), Ng); chk('C eN', G(cC, 'eN'), eN)
# EN 1992-4: k1 8,9 çatlamış, ccr 1,5hef, A0 = (3hef)², ψs, ψre, ψec, γMc = 1,5·1,2
hef = 400; ccr = 600; scr = 1200; N0 = 8.9 * 5 * hef ** 1.5 / 1000
Ac = (2 * 300 + 350) * (2 * 300 + 400); ps = .7 + .3 * 300 / 600; pe = 1 / (1 + 2 * eN / scr)
NRd = N0 * Ac / scr ** 2 * ps * 1 * pe / 1.8
chk('C EN N0', G(cC, 'enN0'), N0); chk('C EN Ac,N', G(cC, 'enA'), float(Ac)); chk('C EN ψec', G(cC, 'enPe'), pe); chk('C EN NRd,c', G(cC, 'enNRd'), NRd)
Ah = math.pi / 4 * (60 ** 2 - 24 ** 2); chk('C EN NRd,p = 7,5·Ah·fck/1,8', G(cC, 'enNRp'), 7.5 * Ah * 25 / 1000 / 1.8)
# ACI 318-19: h'ef = max(ca/1,5, s/3) (dört kenar < 1,5hef), kc = 10, ANco = 9h'ef², ψed, ψec, φ .70, deprem ×.75
he = max(300 / 1.5, max(350, 400) / 3); Nb = 10 * 5 * he ** 1.5 / 1000; c15 = 1.5 * he
A = (2 * min(300, c15) + min(350, 3 * he)) * (2 * min(300, c15) + min(400, 3 * he)); ped = min(1, .7 + .3 * 300 / c15); pec = 1 / (1 + eN / c15)
chk("C ACI h'ef", G(cC, 'acHe'), he); chk('C ACI Nb', G(cC, 'acNb'), Nb); chk('C ACI φNcbg (×0,75)', G(cC, 'acNd'), .7 * .75 * A / (9 * he * he) * pec * ped * Nb)
chk('C ACI φNpn = .7·.75·8·Abrg·fc', G(cC, 'acNp'), .7 * .75 * 8 * Ah * 25 / 1000)
# G: çatlamamış, γinst 1 → EN k1 12,7, k2 10,5; ACI sıyrılma ψc,P 1,4; deprem yok
chk('G EN NRd,c çatlamamış', G(cG, 'enNRd'), 12.7 / 8.9 * NRd * 1.8 / 1.5); chk('G EN NRd,p', G(cG, 'enNRp'), 10.5 * Ah * 25 / 1000 / 1.5)
chk('G ACI φNcbg deprem yok (ψc,N = 1)', G(cG, 'acNd'), .7 * A / (9 * he * he) * pec * ped * Nb); chk('G ACI φNpn ψc,P 1,4', G(cG, 'acNp'), .7 * 1.4 * 8 * Ah * 25 / 1000)
# D: kesme takozu, P = 500 basınç → ψbrg = 1 + 4P/(Abp·fc) ≤ 2
psi = min(2, 1 + 4 * 500e3 / (450 * 500 * 25)); Vb = .65 * 1.7 * 25 * 200 * 150 * psi / 1000
chk('D ψbrg,sl', G(cD, 'lugPsi'), psi); chk('D φVbrg,sl', G(cD, 'lugVb'), Vb)
Ml = 150 * (30 + 75) / 1000; Mn = min(Fy * 200 * 30 ** 2 / 4, 1.6 * Fy * 200 * 30 ** 2 / 6) / 1e6
chk('D takoz momenti V(G + h/2)', G(cD, 'lugM'), Ml); chk('D φMn (9.11.1, Z = bt²/4)', G(cD, 'lugMr'), .9 * Mn)
q = math.hypot(150e3 / 400, Ml * 1e6 / (30 * 200)); chk('D kaynak bileşke N/mm', G(cD, 'lugQ'), q); chk('D kaynak dayanımı .75·.6·500·10', G(cD, 'lugFw'), .75 * .6 * 500 * 10)
fD = R[cD]['fails']; chk('D eğilme ve kaynak yetmez, ezilme yeter', sorted(x.split(' ')[0] for x in fD), ['Kaynak', 'Takoz'])
# E: takoz, kalkma P = −100 → ψbrg = 1 + Pu/(n·Nsa); Nsa = Ase·min(Fu, 860), Ase ISO p = 3, n = 2 hat × 2
Ase = math.pi / 4 * (24 - .9382 * 3) ** 2; Nsa = Ase * 360 / 1000; psiE = 1 - 100 / (4 * Nsa)
chk('E ψbrg,sl kalkmada', G(cE, 'lugPsi'), psiE); chk('E φVbrg,sl', G(cE, 'lugVb'), .65 * 1.7 * 25 * 30000 * psiE / 1000)
# F: kolon–levha kaynağı HE 300 (tw 11): çizgiler başlık dış 2×bf, iç 4×(bf − tw)/2, gövde 2×(d − 2tf)
li = (300 - 11) / 2; h = 300 - 38; L = 600 + 4 * li + 2 * h; I = 2 * 300 * 150 ** 2 + 4 * li * (150 - 19) ** 2 + 2 * h ** 3 / 12
fn = 100e3 / (8 * L) + 50e6 / (8 * I / 150); fv = 40e3 / (8 * 2 * h)
chk('F kaynak boyu', G(cF, 'cwL'), L); chk('F I', G(cF, 'cwI'), I); chk('F fn', G(cF, 'cwFn'), fn); chk('F fv', G(cF, 'cwFv'), fv); chk('F bileşke', G(cF, 'cwFr'), math.hypot(fn, fv)); chk('F dayanım φ·0,6FE', G(cF, 'cwFw'), .75 * .6 * 500)
print('TOPLAM ' + ('GEÇTİ' if bad == 0 else 'KALDI (%d)' % bad))
