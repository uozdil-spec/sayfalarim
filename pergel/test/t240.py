# t240: Hafif çelik 5a — döşeme kirişi (Esaslar 2026 4.3.1, 7.1–7.6, Tablo 7.1 + TBDY 2018 10.5, Ek 10A).
# Bağımsız Python el hesabı: yük birleşimi, M = wL²/8, V = wL/2, sehim 5wL⁴/384EI, frekans (π/2)√(EIg/wL⁴),
# L/h, 7.4 levha koşulu, diyafram v = D·F/2B ve T = D·F·Ld/8B, Ek 10A delik oranları, ortak etki kesin en büyük (ızgara taraması).
import os, json, math, subprocess, tempfile, sys
HERE = os.path.dirname(os.path.abspath(__file__))
t = open(os.path.join(HERE, '..', 'index.html'), encoding='utf-8').read()
def seg(a, b): i = t.index(a); j = t.index(b, i); return t[i:j]
lib = ("const TRE=(a,b)=>a,fmt=n=>String(n),esc=s=>String(s),S={lang:'tr'},STLRHO=7850,YON_CE={E:200000,G:77200};\n"
       + seg('const DEP={', 'const ecMPa=') + seg('function depSp(', '/* slab load') + seg('const DTSY=', 'function feAxes(')
       + seg('function stlRing(', '/* DIN 1025-1 IPN') + seg('const GL24=', '/* kesit özellikleri (cm birimleri)')
       + seg('const YON_HC=', '/* SVG çizimi için yay örnekleme') + seg('function hcRows(', 'function hcHtml(') + "\nmodule.exports={hcFloor,hcFHtml,hcFlex,hcAxial,hcProps,HC0,YON_HCP};\n")
d = tempfile.mkdtemp(); open(os.path.join(d, 'lib.js'), 'w').write(lib)
open(os.path.join(d, 'run.js'), 'w').write("""const L=require('./lib.js');const C=JSON.parse(require('fs').readFileSync(0,'utf8'));
console.log(JSON.stringify(C.map(c0=>{const c=Object.assign({},L.HC0,c0),x=L.hcFloor(c),h=L.hcFHtml(c);const P=L.hcProps(c,0);
 let fT=null,fP=null;try{const a=L.hcAxial(Object.assign({},c,{Pu:0,Tu:0}));fT=a.fT;fP=a.fP;}catch(e){}
 const r=Object.assign({},x);delete r.rows;delete r.en;
 return {x:r,P:{Ix:P.Ix,G:P.G},fT,fP,rows:(x.rows||[]).filter(q=>!q.h).map(q=>[q.k,q.v,q.ok,q.lim]),html:h.length,
  gecti:h.includes('GEÇTİ'),kaldi:h.includes('KALDI'),eksik:h.includes('EKSİK'),yab:h.includes('YABANCI STANDART')};})));""")
B = dict(p='C', h=150, b=41, c=11, d=0, t=1.2, ri=1.5, g='S350GD', fy=350, fu=420, el=16, u='kiris', Lx=3, Ly=3, Lz=3,
         qd='kiris', qL=3.6, qa=400, qG=0.5, qQ=2, qS='gen', qK=2, qO=50, qSy='platform', qTr=False, qTv=150,
         qA=0, qBo=0, qF=0, qDL=0, qB=0, qVc=0, qSi='D1', qRd=0)
C = []
def case(**k): o = dict(B); o.update(k); C.append(o); return len(C) - 1
cA = case()                                                     # temel durum
cB = case(qa=600, qK=1, qL=4.2)                                 # titreşim çaresi yok, L/h 28 > 18 → KALDI
cC = case(qa=350, qK=2, qL=4.2, qF=40, qDL=10, qB=6, qVc=8, qA=60, qBo=1.5, qRd=38, qTr=True, qTv=120)  # diyafram + boşluk + delik
cD = case(qd='yok')
cE = case(h=89, t=1, qL=5, qQ=5)                               # zayıf kesit → KALDI
cF = case(qSy='balon', qRd=60, qBo=3, qA=60)                    # balon, Rd/h ≥ 0,38, boşluk %5
cG = case(qL=0)
out = subprocess.run(['node', 'run.js'], cwd=d, input=json.dumps(C), capture_output=True, text=True)
if out.returncode: print(out.stderr); sys.exit(1)
R = json.loads(out.stdout); bad = 0; n = 0
def chk(nm, a, b, tol=1e-6):
    global bad, n
    n += 1; ok = a is not None and b is not None and abs(a - b) <= tol * max(1, abs(b))
    if not ok: bad += 1
    print(('TAMAM ' if ok else 'HATA  ') + nm, a, b)
def tru(nm, c):
    global bad, n
    n += 1
    if not c: bad += 1
    print(('TAMAM ' if c else 'HATA  ') + nm)
def row(r, key):
    for q in r['rows']:
        if q[0].startswith(key): return q
    return None
E = 200000.0
def hand(c, r):
    o = dict(B); o.update(C[c])
    L = o['qL'] * 1000; a = o['qa']; sw = r['P']['G'] * 9.81 / 1000
    wG = o['qG'] * a / 1000 + sw; wQ = o['qQ'] * a / 1000
    wu = max(1.4 * wG, 1.2 * wG + 1.6 * wQ); Mu = wu * o['qL'] ** 2 / 8; Vu = wu * o['qL'] / 2
    I = r['P']['Ix'] * 1e4
    dT = 5 * (wG + wQ) * L ** 4 / (384 * E * I); dQ = 5 * wQ * L ** 4 / (384 * E * I)
    fn = math.pi / 2 * math.sqrt(E * I * 9810 / (wG * L ** 4))
    return dict(wu=wu, Mu=Mu, Vu=Vu, dT=dT, dQ=dQ, fn=fn, Ld=L / o['h'], wG=wG, wQ=wQ)
for c in (cA, cB, cC, cE, cF):
    r = R[c]; h = hand(c, r); x = r['x']
    for k in ('wu', 'Mu', 'Vu', 'dT', 'dQ', 'fn', 'Ld'): chk('durum %d %s' % (c, k), x[k], h[k], 1e-9)
    # ortak etki: x ızgarasında en büyük = max(M/Mdlo, V/Vd)
    if x.get('Mdlo') and x.get('Vd'):
        L = C[c].get('qL', B['qL']); w = h['wu']; best = 0
        for i in range(20001):
            xx = L / 2 * i / 20000; M = w * xx * (L - xx) / 2 * 1e6; V = w * (L / 2 - xx) * 1000
            best = max(best, math.hypot(M / x['Mdlo'], V / x['Vd']))
        q = row(r, '√((M̄/Mdlo)')
        chk('durum %d ortak etki (ızgara)' % c, float(q[1]), round(best, 3), 2e-3)
# A: hepsi geçiyor mu, eğilme/kesme oranı
rA = R[cA]; hA = hand(cA, rA)
chk('A M/Md', float(row(rA, 'M̄ / Md')[1]), round(hA['Mu'] * 1e6 / rA['x']['Md'], 3), 1e-9)
chk('A V/Vd', float(row(rA, 'V̄ / Vd')[1]), round(hA['Vu'] * 1e3 / rA['x']['Vd'], 3), 1e-9)
tru('A sehim L/200 ve L/250 satırı', row(rA, 'Toplam sehim')[3].startswith('≤ L/200') and row(rA, 'Hareketli yük sehimi')[3].startswith('≤ L/250'))
tru('A titreşim çaresi var (a 400 değil < 400 → çare yok; L/h 24 > 18 → ✗)', row(rA, 'Açıklık / kiriş')[2] is False)
tru('A diyafram F yok → EKSİK', row(rA, 'Diyafram')[2] == 'w' and rA['eksik'] or rA['kaldi'])
tru('A yabancı standart notu', rA['yab'])
# B: çare yok, L/h > 18 → KALDI
tru('B L/h > 18 KALDI', row(R[cB], 'Açıklık / kiriş')[2] is False and R[cB]['kaldi'])
# C: çare var (a 350, köprü 2) → ✓, diyafram, boşluk, delik, sac
rC = R[cC]; o = dict(B); o.update(C[cC]); D = 2
v = D * 40 / (2 * 6); T = D * 40 * 10 / (8 * 6)
tru('C titreşim çaresi ✓', row(rC, 'Açıklık / kiriş')[2] is True)
chk('C diyafram v', float(row(rC, 'Diyafram birim')[1].split()[0]), round(v, 2), 1e-9)
tru('C v ≤ 8 ✓', row(rC, 'Diyafram birim')[2] is True)
chk('C kuşak T', float(row(rC, 'Kuşak kuvveti')[1].split()[0]), round(T, 2), 1e-9)
cap = min(rC['fT'], rC['fP']) / 1000
tru('C kuşak T ≤ min(Td,Pd) sonucu', row(rC, 'Kuşak kuvveti')[2] == (T <= cap))
tru('C boşluk %2,5 ✓', row(rC, 'Döşeme boşluğu')[2] is True)
hw = 150 - 2 * 1.2
chk('C delik Rd/h', float(row(rC, 'Gövde deliği')[1]), round(38 / hw, 3), 1e-9)
tru('C delik etkisi ihmal (Rd/h < 0,38)', row(rC, 'Delik etkisi')[2] is True)
tru('C sac vida ✓', row(rC, 'Trapez sac')[2] is True)
tru('C 7.4 h/t 123 < 180', row(rC, 'h / t')[2] in (True, 'w'))
# D: yok → boş
tru('D döşeme yok → kart yok', R[cD]['html'] == 0)
# E: zayıf → KALDI
tru('E KALDI', R[cE]['kaldi'])
# F: balon EKSİK, delik etkisi EKSİK, boşluk %5 EKSİK
rF = R[cF]
tru('F balon w', row(rF, 'İskelet')[2] == 'w')
tru('F Rd/h ≥ 0,38 w', row(rF, 'Delik etkisi')[2] == 'w')
tru('F boşluk %5 w', row(rF, 'Döşeme boşluğu')[2] == 'w')
# G: L = 0 → hata metni
tru('G açıklık yok → uyarı', 'err' in R[cG]['x'])
print('%d/%d' % (n - bad, n))
sys.exit(1 if bad else 0)
