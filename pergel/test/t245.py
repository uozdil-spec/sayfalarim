# t245: Hafif çelik Yeni bina — çapraz şerit (X, iki katman) / kaplama levhası (Esaslar 6, Şekil 6.4). Bağımsız denetim:
# paralelkenar dik genişliği = sw, alan = sw·Lc, uçlar ray alt/üst yüzünde, levha alanı = Σ l·h; tüm eleman kutuları ile çakışma 0; aks dışına taşma 0.
import os, json, math, subprocess, tempfile, sys
HERE = os.path.dirname(os.path.abspath(__file__))
t = open(os.path.join(HERE, '..', 'index.html'), encoding='utf-8').read()
def seg(a, b): i = t.index(a); j = t.index(b, i); return t[i:j]
lib = ("const TRE=(a,b)=>a,fmt=n=>String(n),esc=s=>String(s),S={lang:'tr'},STLRHO=7850,YON_CE={E:200000,G:77200};\n"
       + seg('const axParse=', '\n') + '\n'
       + seg('function tfAlong(', '\n/* rotate one recipe') + '\n'
       + seg('function stlRing(', '/* DIN 1025-1 IPN') + seg('const GL24=', '/* kesit özellikleri (cm birimleri)')
       + seg('const YON_HC=', '/* SVG çizimi için yay örnekleme') + seg('const DEP={', '\nYON.ts498=') + seg('function depSp(', '\n/* slab load') + seg('const DTSY=', '\n') + '\n' + seg('const dtsOf=', '\n') + '\n' + seg('function hcRows(', '\nfunction hcHtml(') + '\n'
       + "\nmodule.exports={hcbPlan,hcbQty,hcbFrame,hcbMap,hcbFill,tfAlong,HCB0,hcbQtyHtml,HCN};\n")
d = tempfile.mkdtemp(); open(os.path.join(d, 'lib.js'), 'w').write(lib)
open(os.path.join(d, 'run.js'), 'w').write(r"""const L=require('./lib.js');const C=JSON.parse(require('fs').readFileSync(0,'utf8'));
const V3=a=>a;global.V3=V3;
/* sahte OCC: katı = nokta listesi; extrude z yönünde (alt ve üst), rotate Rodrigues, translate */
const K={extrude:(F,x,y,z)=>F.flatMap(p=>[[p[0],p[1],0],[p[0],p[1],z]]),
 rotate:(P,ax,an)=>{const k=ax.direction,o=ax.point,c=Math.cos(an),s=Math.sin(an);return P.map(p=>{const v=[p[0]-o[0],p[1]-o[1],p[2]-o[2]],kv=k[0]*v[0]+k[1]*v[1]+k[2]*v[2],x=[k[1]*v[2]-k[2]*v[1],k[2]*v[0]-k[0]*v[2],k[0]*v[1]-k[1]*v[0]];return [0,1,2].map(i=>o[i]+v[i]*c+x[i]*s+k[i]*kv*(1-c));});},
 translate:(P,a,b,c)=>P.map(p=>[p[0]+a,p[1]+b,p[2]+c])};
function arcPts(P,M,Q,n){const ax=P[0],ay=P[1],bx=M[0],by=M[1],cx=Q[0],cy=Q[1],dd=2*(ax*(by-cy)+bx*(cy-ay)+cx*(ay-by));
 const ux=((ax*ax+ay*ay)*(by-cy)+(bx*bx+by*by)*(cy-ay)+(cx*cx+cy*cy)*(ay-by))/dd,uy=((ax*ax+ay*ay)*(cx-bx)+(bx*bx+by*by)*(ax-cx)+(cx*cx+cy*cy)*(bx-ax))/dd,r=Math.hypot(ax-ux,ay-uy);
 let a0=Math.atan2(ay-uy,ax-ux),am=Math.atan2(by-uy,bx-ux),a1=Math.atan2(cy-uy,cx-ux);const nm=a=>{while(a<0)a+=2*Math.PI;return a;};let d1=nm(a1-a0),dm=nm(am-a0);if(dm>d1)d1=d1-2*Math.PI;
 const o=[];for(let i=1;i<n;i++){const a=a0+d1*i/n;o.push([ux+r*Math.cos(a),uy+r*Math.sin(a)]);}return o;}
const out=C.map(c=>{const R=L.hcbPlan(c);if(R.w.length)return {w:R.w,n:R.M.length};
 const prof={};for(const k in R.P){if(R.P[k].pl){prof[k]={pl:1,G:R.P[k].G.G,n:R.P[k].n};continue;}const G=R.P[k].G;const pts=[];const q=G.q,n=q.L.length;for(let i=0;i<n;i++){pts.push(q.L[i]);if(q.a[i])pts.push(...arcPts(q.L[i],q.a[i],q.L[(i+1)%n],24));}prof[k]={pts,A:G.A,G:G.G,bb:G.bb,n:R.P[k].n};}
 let maxD=0;const mem=R.M.map(m=>{if(m.pl)return {k:m.k,pl:m.pl,nv:m.nv,T:m.T,len:m.len,A:m.A};const Mp=L.hcbMap(m,R.P[m.k].G),F=Mp.F;
   /* gerçek tfAlong ile yüz noktaları → global; çözümsel çerçeveyle karşılaştır */
   const face=prof[m.k].pts.map(Mp.f);const real=L.tfAlong(K,Lx=>K.extrude(face,0,0,Lx),m.A,m.B);
   face.forEach((p,i)=>{const g=[0,1,2].map(j=>m.A[j]+p[0]*F.X[j]+p[1]*F.Y[j]);const r=real[2*i];maxD=Math.max(maxD,Math.hypot(g[0]-r[0],g[1]-r[1],g[2]-r[2]));
     const g2=[0,1,2].map(j=>g[j]+F.L*F.Z[j]),r2=real[2*i+1];maxD=Math.max(maxD,Math.hypot(g2[0]-r2[0],g2[1]-r2[1],g2[2]-r2[2]));});
   const sec=face.map(p=>[0,1,2].map(j=>m.A[j]+p[0]*F.X[j]+p[1]*F.Y[j]));
   return {k:m.k,A:m.A,B:m.B,len:m.len,sec,det:Mp.det};});
 const Q=L.hcbQty(R);return {mem,prof,maxD,Q,xs:R.xs,ys:R.ys,hw:R.hw,Hr:R.Hr,W:R.W,spanX:R.spanX,html:L.hcbQtyHtml(Q),nt:R.nt};});
console.log(JSON.stringify(out));""")

B = dict(dx='3*4', dy='2*4', nk=2, h=3, sh=89, sb=41, sc=11, st=1, tb=40, sp=600, qh=200, qb=50, qc=15, qt=1.5, rb=40, qa=400, ri=1.5, qy='auto',
         ac=1, kw=100, kh=210, pw=150, ph=140, pp=90, lh=150, lt=1.2, br='serit', sw=100, sst=1.5, lk='osb', lkt=11)
C = []
def case(**k): o = dict(B); o.update(k); C.append(o); return len(C) - 1
cA = case()                                                   # şerit, boşluklu
cB = case(br='levha')                                         # OSB 11
cC = case(br='levha', lk='alci', lkt=12.5, sp=650, ac=0)       # alçı, aralık > 625 → not
cD = case(dx='5 0,6', dy='3,6', nk=1, sw=120, sst=1.2, ac=0)   # dar göz (0,6 − W) → h/l > 4 atlanır
cE = case(sw=0)                                               # geçersiz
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
def area(P):
    s = 0
    for i in range(len(P)):
        x1, y1 = P[i]; x2, y2 = P[(i + 1) % len(P)]; s += x1 * y2 - x2 * y1
    return abs(s) / 2
def slice_(poly, c, v):  # poly: 2B nokta listesi (koordinat çifti); c: sabit tutulan koordinat indisi (0/1); v değeri → diğer koordinattaki aralıklar
    o = 1 - c; xs = []
    for i in range(len(poly)):
        a = poly[i]; b = poly[(i + 1) % len(poly)]
        if (a[c] <= v < b[c]) or (b[c] <= v < a[c]):
            xs.append(a[o] + (v - a[c]) * (b[o] - a[o]) / (b[c] - a[c]))
    xs.sort(); return [(xs[i], xs[i + 1]) for i in range(0, len(xs) - 1, 2)]
def ilen(I, lo, hi):
    return sum(max(0, min(b, hi) - max(a, lo)) for a, b in I)
def iand(I, J):
    s = 0
    for a, b in I:
        for c, e in J: s += max(0, min(b, e) - max(a, c))
    return s
def info(m):
    d = [m['B'][i] - m['A'][i] for i in range(3)]; ax = max(range(3), key=lambda i: abs(d[i]))
    lo, hi = sorted([m['A'][ax], m['B'][ax]]); oc = [i for i in range(3) if i != ax]
    poly = [(p[oc[0]], p[oc[1]]) for p in m['sec']]
    bb = [min(p[i] for p in m['sec']) for i in range(3)], [max(p[i] for p in m['sec']) for i in range(3)]
    bmin = bb[0][:]; bmax = bb[1][:]; bmin[ax] = lo; bmax[ax] = hi
    return dict(ax=ax, lo=lo, hi=hi, oc=oc, poly=poly, bmin=bmin, bmax=bmax)
def overlap(a, b, N=600):
    lo = [max(a['bmin'][i], b['bmin'][i]) for i in range(3)]; hi = [min(a['bmax'][i], b['bmax'][i]) for i in range(3)]
    if any(hi[i] - lo[i] <= 1e-9 for i in range(3)): return 0.0
    if a['ax'] == b['ax']:
        L = hi[a['ax']] - lo[a['ax']]; c = 0; o0 = a['oc'][0]; h = (hi[o0] - lo[o0]) / N; s = 0
        for k in range(N):
            v = lo[o0] + (k + .5 + 1e-7 * math.pi) * h
            s += iand(slice_(a['poly'], 0, v), slice_(b['poly'], 0, v)) * h
        return L * s
    a3 = 3 - a['ax'] - b['ax']; h = (hi[a3] - lo[a3]) / N; s = 0
    for k in range(N):
        v = lo[a3] + (k + .5 + 1e-7 * math.pi) * h
        # a'nın kesiti (b ekseni, a3) düzleminde; a3 sabit → b ekseni boyunca aralıklar, b'nin boyuyla kesiştir
        ca = a['oc'].index(a3); cb = b['oc'].index(a3)
        la = ilen(slice_(a['poly'], ca, v), b['lo'], b['hi']); lb = ilen(slice_(b['poly'], cb, v), a['lo'], a['hi'])
        s += la * lb * h
    return s

def pbox(m):
    P = m['pl']; Q = [[p[i] + m['nv'][i] * m['T'] for i in range(3)] for p in P]
    return [min(p[i] for p in P + Q) for i in range(3)], [max(p[i] for p in P + Q) for i in range(3)]
def bvol(a, b):
    v = 1
    for i in range(3): v *= max(0, min(a[1][i], b[1][i]) - max(a[0][i], b[0][i]))
    return v
for ci, r in enumerate(R):
    c = C[ci]; print('--- durum', ci, c['br'], c['dx'])
    if ci == cE:
        tru('geçersiz şerit uyarısı', 'w' in r); continue
    mem = r['mem']; P = r['prof']; u = .001; hw = r['hw']; W = r['W']; xs, ys = r['xs'], r['ys']; X0, X1, Y0, Y1 = xs[0], xs[-1], ys[0], ys[-1]
    pls = [m for m in mem if 'pl' in m]; fr = [m for m in mem if 'pl' not in m]
    tru('%d levha/şerit üretildi' % len(pls), len(pls) > 0)
    FB = [(info(m)['bmin'], info(m)['bmax']) for m in fr]; PB = [pbox(m) for m in pls]
    wf = max((bvol(a, b) for a in PB for b in FB), default=0)
    wp = max((bvol(PB[i], PB[j]) for i in range(len(PB)) for j in range(i + 1, len(PB))), default=0)
    tru('levha/şerit kutusu ile iskelet arasında ortak hacim 0 (en büyük %.2e)' % wf, wf < 1e-15)
    tru('levha/şeritler arasında ortak hacim 0 (en büyük %.2e)' % wp, wp < 1e-15)
    ox = max(max(X0 - b[0][0], b[1][0] - X1, Y0 - b[0][1], b[1][1] - Y1) for b in PB)
    tru('dış aks kuralı: levha/şerit aks kutusunda (taşma %.2e)' % ox, ox <= 1e-12)
    zok = all(abs(min(p[2] for p in m['pl']) % c['h']) < 1e-9 and abs(max(p[2] for p in m['pl']) - min(p[2] for p in m['pl']) - hw) < 1e-9 for m in pls)
    tru('alt kenar kat tabanında (alt ray altı), üst kenar üst ray üstünde: yükseklik = hw', zok)
    out_in = all((abs(b[0][0] - W) < 1e-9 or abs(b[1][0] - (X1 - W)) < 1e-9 or abs(b[0][1] - W) < 1e-9 or abs(b[1][1] - (Y1 - W)) < 1e-9 or (X0 + W < b[0][0] and b[1][0] < X1 - W and Y0 + W < b[0][1] and b[1][1] < Y1 - W)) for b in PB)
    tru('dış duvarlarda iç yüzde', out_in)
    if c['br'] == 'serit':
        sw = c['sw'] * u; ts = c['sst'] * u; G = sw * ts * 7850
        chk('şerit G = sw·t·7850 (kg/m)', P['capraz']['G'], G, 1e-12)
        we = 0; ae = 0
        for m in pls:
            p0, p1, p2, p3 = m['pl']; ax = 0 if abs(m['nv'][0]) < .5 else 1   # düzlem içi yatay eksen
            Q = [(p[ax], p[2]) for p in m['pl']]
            dx, dz = Q[2][0] - Q[1][0], Q[2][1] - Q[1][1]; L = math.hypot(dx, dz)
            dist = abs((Q[0][0] - Q[1][0]) * dz - (Q[0][1] - Q[1][1]) * dx) / L   # karşı kenarlar arası dik uzaklık
            we = max(we, abs(dist - sw)); ae = max(ae, abs(area(Q) - sw * m['len']), abs(area(Q) - m['A']))
        chk('paralelkenar dik genişliği = sw (en büyük fark m)', we, 0, 1e-12)
        chk('alan = sw·Lc = A (en büyük fark m²)', ae, 0, 1e-12)
        chk('X: her parçada iki şerit (çift sayı)', len(pls) % 2, 0, 0)
        kg = sum(q['kg'] for q in r['Q'] if q['k'] == 'capraz'); chk('şerit kg = Σ Lc·G', kg, sum(m['len'] for m in pls) * G, 1e-12)
        # elle: varsayılan dış Y duvarı tek göz l = 4 − W/2 − W/2... (iç yüz) — ilk durum için bir parça
        if ci == cA:
            l = (ys[1] - W / 2 - u) - (ys[0] + W + c['sst'] * 2 * u + u) + 0; l = (ys[1] - W / 2) - (ys[0] + W) - 2 * (2 * ts + u)
            s2 = sw * sw; h2 = hw * hw; wh = (-s2 * l + math.sqrt(s2 * s2 * l * l + (h2 - s2) * s2 * (l * l + h2))) / (h2 - s2)
            Lc = math.hypot(l - wh, hw)
            got = [m['len'] for m in pls if pbox(m)[0][0] < W + 2 * ts - 1e-9 and pbox(m)[0][0] > W - 1e-9 and pbox(m)[0][2] < 1e-9 and pbox(m)[0][1] < 1]
            print('   elle: l=%.5f wh=%.5f Lc=%.5f' % (l, wh, Lc))
            tru('elle hesap: köşe Y duvarı 1. göz şerit boyu', len(got) == 2 and all(abs(g - Lc) < 1e-12 for g in got))
    else:
        A = sum(m['A'] for m in pls); chk('levha alanı = Σ l·h = metraj', [q for q in r['Q'] if q['k'] == 'levha'][0]['A'], A, 1e-12)
        ae = max(abs(area([(p[0 if abs(m['nv'][0]) < .5 else 1], p[2]) for p in m['pl']]) - m['A']) for m in pls)
        chk('levha dikdörtgen alanı (en büyük fark)', ae, 0, 1e-12)
        tru('metraj tablosunda m² satırı', 'm²' in r['html'])
        tru('aralık > 625 mm notu' if c['sp'] > 625 else 'aralık ≤ 625: not yok', any('625' in t for t in r['nt']) == (c['sp'] > 625))
    if ci == cD:
        tru('dar parça (h/l > 4) atlandı notu', any('dar duvar' in t for t in r['nt']))
print('\n%d / %d' % (n - bad, n), 'TAMAM' if not bad else 'HATA VAR')
sys.exit(1 if bad else 0)
