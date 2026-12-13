# t241: Hafif çelik 5b — temel ve ankraj (Esaslar 2026 Bölüm 9 + Tablo 8.4 bulon çeliği + TS EN 1992-4 beton koni 7.2.1.4).
# Bağımsız Python el hesabı: φFnt·Ab, φFnv·Ab, kayma ankrajı en büyük aralığı, N⁰Rk,c = k1√fck·hef^1,5, Ac,N/A⁰c,N, ψs,N, ψre,N, γMc;
# panelden alınan N = D·vd·h ve v = D·vd; EN 1993-1-8 Ft,Rd, Fv,Rd.
import os, json, math, subprocess, tempfile, sys
HERE = os.path.dirname(os.path.abspath(__file__))
t = open(os.path.join(HERE, '..', 'index.html'), encoding='utf-8').read()
def seg(a, b): i = t.index(a); j = t.index(b, i); return t[i:j]
lib = ("const TRE=(a,b)=>a,fmt=n=>String(n),esc=s=>String(s),S={lang:'tr'},STLRHO=7850,YON_CE={E:200000,G:77200};\n"
       + seg('const DEP={', 'const ecMPa=') + seg('function depSp(', '/* slab load') + seg('const DTSY=', 'function feAxes(')
       + seg('function stlRing(', '/* DIN 1025-1 IPN') + seg('const GL24=', '/* kesit özellikleri (cm birimleri)')
       + seg('const YON_HC=', '/* SVG çizimi için yay örnekleme') + seg('function hcRows(', 'function hcHtml(') + "\nmodule.exports={hcAnchor,hcAHtml,hcPanel,HC0};\n")
d = tempfile.mkdtemp(); open(os.path.join(d, 'lib.js'), 'w').write(lib)
open(os.path.join(d, 'run.js'), 'w').write("""const L=require('./lib.js');const C=JSON.parse(require('fs').readFileSync(0,'utf8'));
console.log(JSON.stringify(C.map(c0=>{const c=Object.assign({},L.HC0,c0),x=L.hcAnchor(c),h=L.hcAHtml(c);let P=null;try{const p=L.hcPanel(c);if(!p.none)P={C:p.C,Ds:p.Ds,vmax:p.vmax};}catch(e){}
 const r=Object.assign({},x);delete r.rows;delete r.en;
 return {x:r,P,rows:(x.rows||[]).filter(q=>!q.h).map(q=>[q.k,q.v,q.ok,q.lim]),en:(x.en||[]).map(q=>[q.k,q.tr,q.en]),html:h.length,
  gecti:h.includes('GEÇTİ'),kaldi:h.includes('KALDI'),eksik:h.includes('EKSİK'),yab:h.includes('YABANCI STANDART')};})));""")
B = dict(p='C', h=89, b=41, c=11, d=0, t=1, ri=1.5, g='S350GD', fy=350, fu=420, el=16, u='dikme', Lx=2.7, Ly=1.35, Lz=1.35, Pu=0,
         wp='yok', aT='var', aTt='surekli', aBg=True, aN=20, aV=6, aD=12, aK='5.8', aNh=1, aS=100, aSs=600, aHc=25,
         aFc=25, aH=100, aCe=0, aCr=True, aGi=1.2, aNp=30)
C = []
def case(**k): o = dict(B); o.update(k); C.append(o); return len(C) - 1
cA = case()
cB = case(aNh=2, aS=120, aCe=80, aCr=False, aGi=1.0, aFc=30, aH=90, aN=35)
cC = case(aSs=1500, aN=60)                     # aralık fazla, çelik yetmez → KALDI
cD = case(aN=0, aV=0, wp='kap', wSS=1.0, wS1=0.3, wZ='ZC', wBK=3, wN=1, wW='40', wHk=3, wKat=1, wVd=0, wEx=1,
          wf1='osb', wa1='150/300', wf2='alci', wa2='200/300', wD=4.2, wH=2.7, wL='1.2 2.4 0.6', wCd=600, wTt=1, wPf=False)
cE = case(aT='yok')
cF = case(aTt='surekli', aBg=False)
cG = case(aD=0)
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
BLT = {'5.8': (375, 225), '8.8': (600, 360)}; FUB = {'5.8': 500, '8.8': 800}
def cone(o, N):
    k1 = 11.0 if o['aCr'] is False else 7.7; hef = o['aH']; ccr = 1.5 * hef; scr = 3 * hef
    c = min(o['aCe'], ccr) if o['aCe'] > 0 else ccr; nh = o['aNh']; s = min(o['aS'], scr) if nh > 1 else 0
    N0 = k1 * math.sqrt(o['aFc']) * hef ** 1.5 / 1000; A0 = scr ** 2; Ac = (scr + (nh - 1) * s) * (c + ccr)
    ps = min(1, .7 + .3 * c / ccr); pr = min(1, .5 + hef / 200)
    return N0, N0 * Ac / A0 * ps * pr / (1.5 * o['aGi'])
for c in (cA, cB, cC, cD):
    o = dict(B); o.update(C[c]); r = R[c]; x = r['x']
    Fnt, Fnv = BLT[o['aK']]; Ab = math.pi * o['aD'] ** 2 / 4
    chk('durum %d φFnt·Ab' % c, x['tR'], .75 * Fnt * Ab / 1000, 1e-12)
    chk('durum %d φFnv·Ab' % c, x['vR'], .75 * Fnv * Ab / 1000, 1e-12)
    N = o['aN'] if o['aN'] > 0 else r['P']['C']; v = o['aV'] if o['aV'] > 0 else r['P']['Ds'] * r['P']['vmax']
    chk('durum %d N' % c, x['N'], N, 1e-12); chk('durum %d v' % c, x['v'], v, 1e-12)
    smax = .75 * Fnv * Ab / 1000 / v * 1000
    q = row(r, 'Ankraj aralığı'); tru('durum %d aralık sınırı metni' % c, q[3].endswith('= %s mm' % str(round(smax))) or abs(float(q[3].split('= ')[1].split()[0]) - round(smax)) < 1e-9)
    tru('durum %d aralık sonucu' % c, q[2] == (o['aSs'] <= smax))
    N0, NRd = cone(o, N)
    chk('durum %d N0Rk,c' % c, float(row(r, 'N⁰Rk,c')[1].split()[0]), round(N0, 2), 1e-9)
    chk('durum %d NRd,c' % c, float(row(r, 'NRd,c')[1].split()[0]), round(NRd, 2), 1e-9)
    tru('durum %d koni sonucu (yeterse EKSİK, değilse ✗)' % c, row(r, 'NRd,c')[2] == ('w' if N <= NRd else False))
    tru('durum %d çelik çekme sonucu' % c, row(r, 'φ·Fnt·Ab')[2] == (N / o['aNh'] <= .75 * Fnt * Ab / 1000))
    fub = FUB[o['aK']]; As = math.pi / 4 * (o['aD'] - .9382 * 1.75) ** 2
    chk('durum %d EN Ft,Rd' % c, r['en'][0][2], .9 * fub * As / 1.25 / 1000, 1e-12)
    chk('durum %d EN Fv,Rd' % c, r['en'][1][2], .6 * fub * Ab / 1.25 / 1000, 1e-12)
tru('A EKSİK (deprem eki) ve yabancı tablo', R[cA]['eksik'] and not R[cA]['kaldi'] and R[cA]['yab'])
tru('C KALDI', R[cC]['kaldi'])
tru('D panelden N geldi', R[cD]['P'] is not None and R[cD]['x']['N'] > 0 and 'panel' in row(R[cD], 'Çekme kuvveti N')[3])
tru('E kart yok', R[cE]['html'] == 0)
tru('F bağsız sürekli temel ✗', row(R[cF], 'Temel türü')[2] is False)
tru('G çap yok → uyarı', 'err' in R[cG]['x'])
print('%d/%d' % (n - bad, n)); sys.exit(1 if bad else 0)
