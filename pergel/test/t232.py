# t232: çelik birleşim denetimi (Çelik Esaslar 2018 Bölüm 13) — stlConn sonuçları bağımsız el hesabıyla karşılaştırılır.
# Tarayıcı gerekmez: index.html içinden YON_CE + birleşim kodu çıkarılır, node ile çalıştırılır.
import os, re, json, math, subprocess, tempfile, sys
HERE = os.path.dirname(os.path.abspath(__file__))
P = os.path.join(HERE, '..', 'index.html')
if not os.path.exists(P): P = '/home/claude/sayfalarim/pergel/index.html'
t = open(P, encoding='utf-8').read()
i = t.index('const YON_CE={'); j = t.index('/* El Darwish', i)
k = t.index('/* ===== ÇELİK BİRLEŞİM DENETİMİ'); l = t.index('function stlCnCard(', k)
lib = 'const TRE=(a,b)=>a,fmt=v=>String(v);\n' + t[i:j] + '\n' + t[k:l] + '\nmodule.exports={stlConn};\n'
d = tempfile.mkdtemp()
open(os.path.join(d, 'lib.js'), 'w').write(lib)
open(os.path.join(d, 'run.js'), 'w').write("""const {stlConn}=require('./lib.js');const C=JSON.parse(require('fs').readFileSync(0,'utf8'));
console.log(JSON.stringify(C.map(c=>{const r=stlConn(c);return r.err?{err:r.err}:{g:r.g,ok:r.ok,fails:r.rows.filter(x=>x.ok===false).map(x=>x.k)};})));""")
C = []
def case(o): C.append(o); return len(C) - 1
BOLT = dict(on=1, bs='8.8', d=20, dis='in', nsp=1, nr=2, nl=2, s=70, g=70, e1=40, e2=40, dh=0, dl='std', t=10, tmin=10)
def bo(**kw): b = dict(BOLT); b.update(kw); b['del'] = b.pop('dl'); return b
c1 = case(dict(yon='ydkt', kl='S275', b=bo(V=300)))
c2 = case(dict(yon='ydkt', kl='S275', b=bo(V=200, T=100)))
c3 = case(dict(yon='gkt', kl='S275', b=bo(V=200, T=100)))
c4 = case(dict(yon='ydkt', kl='S275', b=bo(bs='10.9', nsp=2, tip='kay', mu='B', hf=1, Du=1, V=400, T=50)))
c5 = case(dict(yon='gkt', kl='S275', b=bo(bs='10.9', nsp=2, tip='kay', mu='B', hf=1, Du=1, V=300, T=50)))
c6 = case(dict(yon='ydkt', kl='S275', b=bo(tip='kay', dl='ovs', mu='A', e1=45, e2=45)))
c7 = case(dict(yon='ydkt', kl='S275', b=bo(tip='kay', dl='lsl', yk='par', mu='A', e1=60, e2=40)))
c8 = case(dict(yon='ydkt', kl='S275', b=bo(nr=3, nl=1, e2=35, bk='kenar', Ubs=1, V=250)))
c9 = case(dict(yon='ydkt', kl='S275', b=bo(bk='ic', Ubs=1, V=250)))
c10 = case(dict(yon='ydkt', kl='S275', b=bo(W=200, em='cek', U=1, V=300)))
c11 = case(dict(yon='ydkt', kl='S275', b=bo(nr=3, nl=1, W=220, em='kes', V=200)))
c12 = case(dict(yon='ydkt', kl='S275', b=bo(dl='lsl', yk='dik', e1=50, e2=60, nr=1, nl=1)))
c13 = case(dict(yon='ydkt', kl='S235', b=bo(bs='4.6', d=16, lg=95, nr=1, nl=1, e1=30, e2=30)))
c14 = case(dict(yon='ydkt', kl='S275', b=bo(nr=16, nl=1)))
c15 = case(dict(yon='ydkt', kl='S275', b=bo(dl='ovs', d=24, e1=35, e2=35, s=72, g=72)))
c16 = case(dict(yon='ydkt', kl='S275', b=bo(bs='4.6', T=10)))
c17 = case(dict(yon='ydkt', kl='S275', b=bo(s=55)))
c18 = case(dict(yon='ydkt', kl='S275', b=bo(d=27, dl='ssl', yk='dik', s=90, g=90, e1=36, e2=41)))
WD = dict(on=1, fe='E42', a=4, nL=2, L1=150, nT=1, L2=100, uc=1, tb=15, te=10, wl=0, lap=0, tbm=0, R=300)
def wd(**kw): w = dict(WD); w.update(kw); return w
w1 = case(dict(yon='ydkt', kl='S275', w=wd()))
w2 = case(dict(yon='ydkt', kl='S275', w=wd(nL=0, R=100)))
w3 = case(dict(yon='ydkt', kl='S275', w=wd(nL=1, L1=1000, nT=0, tb=0, te=0)))
w4 = case(dict(yon='ydkt', kl='S275', w=wd(a=3, nL=1, L1=1500, nT=0, tb=0, te=0)))
w5 = case(dict(yon='ydkt', kl='S275', w=wd(tb=20)))
w6 = case(dict(yon='ydkt', kl='S275', w=wd(a=8, nL=1, L1=60, nT=0, tb=0, te=0)))
w7 = case(dict(yon='gkt', kl='S275', w=wd(nT=0, tbm=8, wl=100, lap=80, tb=10)))
w8 = case(dict(yon='ydkt', kl='S275', w=wd(a=6, te=10)))
g1 = case(dict(yon='ydkt', kl='S275', g=dict(on=1, kt='pjp', fe='E42', a=8, L=200, t=15, P=300, V=300)))
g2 = case(dict(yon='ydkt', kl='S275', g=dict(on=1, kt='cjp', fe='E42', L=200, t=15, P=700, V=400)))
g3 = case(dict(yon='ydkt', kl='S275', g=dict(on=1, kt='pjp', fe='el', FE=480, a=5, L=200, t=15)))
out = subprocess.run(['node', 'run.js'], cwd=d, input=json.dumps(C), capture_output=True, text=True)
if out.returncode: print(out.stderr); sys.exit(1)
R = json.loads(out.stdout)
bad = 0
def chk(nm, a, b, tol=1e-9):
    global bad
    ok = (a == b) if not isinstance(b, float) else (a is not None and abs(a - b) <= tol * max(1, abs(b)))
    print(('GEÇTİ ' if ok else 'KALDI ') + nm, a, b)
    if not ok: bad += 1
def G(c, k): return R[c]['g'].get(k)
Ab = math.pi * 20 ** 2 / 4; Fu, Fy = 430, 275
# 1) ezilme etkili, 4 × M20 8.8, S275 t 10, standart delik 22
rv = .75 * 360 * Ab / 1000
bE = .75 * min(1.2 * (40 - 11) * 10 * Fu, 2.4 * 20 * 10 * Fu) / 1000
bI = .75 * min(1.2 * (70 - 22) * 10 * Fu, 2.4 * 20 * 10 * Fu) / 1000
chk('kesme φRnv', G(c1, 'rv'), rv); chk('ezilme uç', G(c1, 'bE'), bE); chk('ezilme iç', G(c1, 'bI'), bI)
grp = 2 * (min(rv, bE) + min(rv, bI)); chk('grup', G(c1, 'grp'), grp); chk('Vr/grup', G(c1, 'rV'), 300 / grp); chk('c1 geçer', R[c1]['ok'], True)
# 2) kesme + çekme (13.11)
frv = 200e3 / (4 * Ab); Fp = min(600, 1.3 * 600 - 600 / (.75 * 360) * frv)
chk('frv', G(c2, 'frv'), frv); chk("F'nt YDKT", G(c2, 'Fp'), Fp); chk('rc', G(c2, 'rc'), .75 * Fp * Ab / 1000)
chk('Tr/F\'nt', G(c2, 'rTV'), 25 / (.75 * Fp * Ab / 1000)); chk('çekme φRnt', G(c2, 'rt'), .75 * 600 * Ab / 1000)
FpG = min(600, 1.3 * 600 - 2 * 600 / 360 * frv); chk("F'nt GKT", G(c3, 'Fp'), FpG); chk('rc GKT', G(c3, 'rc'), FpG * Ab / 2 / 1000)
# 3) sürtünme etkili M20 10.9, iki yüzey, B sınıfı
rs = .4 * 1 * 1 * 172 * 2; ksc = 1 - 50 / (172 * 4)
chk('φRn kayma', G(c4, 'rs'), rs); chk('ksc YDKT', G(c4, 'ksc'), ksc); chk('grup kayma', G(c4, 'rsg'), 4 * rs * ksc); chk('Vr/kayma', G(c4, 'rS'), 400 / (4 * rs * ksc))
rsG = rs / 1.5; kscG = 1 - 1.5 * 50 / (172 * 4); chk('Rn/Ω kayma', G(c5, 'rs'), rsG); chk('ksc GKT', G(c5, 'ksc'), kscG)
chk('büyük delik φ .85', G(c6, 'rs'), .85 * .5 * 137); chk('büyük delik kenar 26+2', G(c6, 'e1m'), 28)
chk('uzun oval φ .70', G(c7, 'rs'), .70 * .5 * 137); chk('uzun oval ∥ e1 26+0,75d', G(c7, 'e1m'), 26 + 15.0); chk('uzun oval ∥ e2', G(c7, 'e2m'), 26)
chk('uzun oval ∥ dh yük doğr.', G(c7, 'dP'), 50); chk('uzun oval ∥ dh dik', G(c7, 'dQ'), 22)
# 4) blok kırılma
Agv = 180 * 10; Anv = (180 - 2.5 * 24) * 10; Ant = (35 - .5 * 24) * 10
rb = .75 * min(.6 * Fu * Anv + Fu * Ant, .6 * Fy * Agv + Fu * Ant) / 1000
chk('blok Agv', G(c8, 'Agv'), float(Agv)); chk('blok Anv', G(c8, 'Anv'), float(Anv)); chk('blok Ant', G(c8, 'Ant'), float(Ant)); chk('blok kenar', G(c8, 'rb'), rb)
Agv = 2 * 110 * 10; Anv = 2 * (110 - 1.5 * 24) * 10; Ant = (70 - 24) * 10
chk('blok iç', G(c9, 'rb'), .75 * min(.6 * Fu * Anv + Fu * Ant, .6 * Fy * Agv + Fu * Ant) / 1000)
# 5) birleşen levha
chk('levha akma', G(c10, 'lpy'), .9 * Fy * 2000 / 1000); chk('levha kırılma', G(c10, 'lpu'), .75 * Fu * (200 - 2 * 24) * 10 / 1000)
chk('levha kesme akma', G(c11, 'lvy'), 1.0 * .6 * Fy * 2200 / 1000); chk('levha kesme kırılma', G(c11, 'lvu'), .75 * .6 * Fu * (220 - 3 * 24) * 10 / 1000)
# 6) uzun oval yüke dik ezilme (13.14c–d)
chk('ezilme 13.14c-d', G(c12, 'bE'), .75 * min(1.0 * (50 - 11) * 10 * Fu, 2.0 * 20 * 10 * Fu) / 1000); chk('c12 geçer', R[c12]['ok'], True)
# 7) normal bulon sıkma boyu, birleşim boyu
chk('sıkma boyu azaltması', G(c13, 'Fnv'), 180 * (1 - .01 * math.ceil((95 - 80) / 2))); chk('S235 Fu', G(c13, 'Fu'), 360)
chk('birleşim boyu > 950', G(c14, 'Fnv'), 360 * .85)
# 8) kural denetimleri
chk('büyük delik ezilmede yasak', any('Büyük dairesel' in x for x in R[c15]['fails']), True); chk('büyük M24 kenar 32+3', G(c15, 'e1m'), 35)
chk('normal bulonla çekme yasak', any('önçekmeli yüksek' in x for x in R[c16]['fails']), True)
chk('s < 3d', any('Delik aralığı' in x for x in R[c17]['fails']), True)
chk('kısa oval ⟂ M27 e1', G(c18, 'e1m'), 36); chk('kısa oval ⟂ M27 e2 36+5', G(c18, 'e2m'), 41); chk('c18 geçer', R[c18]['ok'], True)
# 9) köşe kaynak E42 (FE 500)
f = .6 * 500
Rl = f * 4 * (150 - 8) * 2; Rt = f * 4 * (100 - 8)
chk('kaynak grubu 13.5–13.6', G(w1, 'rw'), .75 * max(Rl + Rt, .85 * Rl + 1.5 * Rt) / 1000)
chk('yalnız enine 13.4', G(w2, 'rw'), .75 * 1.5 * f * 4 * 92 / 1000)
Le = 992 * (1.2 - .0014 * 992 / 4); chk('uzun kaynak β', G(w3, 'rw'), .75 * f * 4 * Le / 1000)
chk('L > 400a → 250a', G(w4, 'rw'), .75 * f * 3 * 750 / 1000)
chk('en küçük a (t 15) 4', G(w1, 'aMin'), 4.0); chk('en küçük a (t 20) 5,5', G(w5, 'aMin'), 5.5); chk('t 20 a 4 yetmez', R[w5]['ok'], False)
chk('a > L/6', G(w6, 'rw'), .75 * f * (44 / 6) * 44 / 1000)
Rlg = f * 4 * 142 * 2; chk('GKT kaynak', G(w7, 'rw'), Rlg / 2 / 1000)
chk('ana metal kesme GKT', G(w7, 'rbm'), min(.6 * Fy * 8 * 300 / 1.5, .6 * Fu * 8 * 300 / 2) / 1000)
chk('en büyük a (t 10) 5,6', G(w8, 'aMax'), .7 * 8); chk('a 6 > 5,6 kalır', R[w8]['ok'], False)
# 10) küt kaynak
chk('PJP çekme', G(g1, 'gt'), min(.8 * .6 * 500 * 1600, .75 * Fu * 1600) / 1000); chk('PJP kesme', G(g1, 'gv'), min(.75 * .6 * 500 * 1600, .6 * Fy * 3000, .75 * .6 * Fu * 3000) / 1000)
chk('PJP en küçük a (t 15) 6', G(g1, 'aMin'), 6)
chk('CJP çekme', G(g2, 'gt'), min(.9 * Fy * 3000, .75 * Fu * 3000) / 1000); chk('CJP kesme', G(g2, 'gv'), min(.6 * Fy * 3000, .75 * .6 * Fu * 3000) / 1000)
chk('PJP a 5 < 6 kalır', R[g3]['ok'], False); chk('elle FE', G(g3, 'gt'), min(.8 * .6 * 480 * 1000, .75 * Fu * 1000) / 1000)
print('TOPLAM', 'GEÇTİ' if bad == 0 else 'KALDI %d' % bad)
sys.exit(1 if bad else 0)
