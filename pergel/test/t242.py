# t242: Hafif çelik 5c/5d — Yeni bina hafif çelik iskeleti (platform çerçeve) + metraj kg.
# Denetimler (OCC'siz, bağımsız): gerçek tfAlong sahte K ile çalıştırılıp yüz eşlemesi karşılaştırılır; tüm eleman çiftlerinde
# kesit dilimleme (scanline) ile ortak hacim = 0; elemanlar aks kutusu içinde (dış aks kuralı); dikme ve kiriş aralıkları ≤ sınır;
# her duvar birleşiminde dikme; kat yükseklikleri; kg = Σ boy × G (G Python'da çokgen alanından bağımsız); uyarı durumları.
import os, json, math, subprocess, tempfile, sys
HERE = os.path.dirname(os.path.abspath(__file__))
t = open(os.path.join(HERE, '..', 'index.html'), encoding='utf-8').read()
def seg(a, b): i = t.index(a); j = t.index(b, i); return t[i:j]
lib = ("const TRE=(a,b)=>a,fmt=n=>String(n),esc=s=>String(s),S={lang:'tr'},STLRHO=7850,YON_CE={E:200000,G:77200};\n"
       + seg('const axParse=', '\n') + '\n'
       + seg('function tfAlong(', '\n/* rotate one recipe') + '\n'
       + seg('function stlRing(', '/* DIN 1025-1 IPN') + seg('const GL24=', '/* kesit özellikleri (cm birimleri)')
       + seg('const YON_HC=', '/* SVG çizimi için yay örnekleme')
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
 const prof={};for(const k in R.P){const G=R.P[k].G;const pts=[];const q=G.q,n=q.L.length;for(let i=0;i<n;i++){pts.push(q.L[i]);if(q.a[i])pts.push(...arcPts(q.L[i],q.a[i],q.L[(i+1)%n],24));}prof[k]={pts,A:G.A,G:G.G,bb:G.bb,n:R.P[k].n};}
 let maxD=0;const mem=R.M.map(m=>{const Mp=L.hcbMap(m,R.P[m.k].G),F=Mp.F;
   /* gerçek tfAlong ile yüz noktaları → global; çözümsel çerçeveyle karşılaştır */
   const face=prof[m.k].pts.map(Mp.f);const real=L.tfAlong(K,Lx=>K.extrude(face,0,0,Lx),m.A,m.B);
   face.forEach((p,i)=>{const g=[0,1,2].map(j=>m.A[j]+p[0]*F.X[j]+p[1]*F.Y[j]);const r=real[2*i];maxD=Math.max(maxD,Math.hypot(g[0]-r[0],g[1]-r[1],g[2]-r[2]));
     const g2=[0,1,2].map(j=>g[j]+F.L*F.Z[j]),r2=real[2*i+1];maxD=Math.max(maxD,Math.hypot(g2[0]-r2[0],g2[1]-r2[1],g2[2]-r2[2]));});
   const sec=face.map(p=>[0,1,2].map(j=>m.A[j]+p[0]*F.X[j]+p[1]*F.Y[j]));
   return {k:m.k,A:m.A,B:m.B,len:m.len,sec,det:Mp.det};});
 const Q=L.hcbQty(R);return {mem,prof,maxD,Q,xs:R.xs,ys:R.ys,hw:R.hw,Hr:R.Hr,W:R.W,spanX:R.spanX,html:L.hcbQtyHtml(Q).length};});
console.log(JSON.stringify(out));""")
B = dict(dx='3*4', dy='2*4', nk=2, h=3, sh=89, sb=41, sc=11, st=1, tb=40, sp=600, qh=200, qb=50, qc=15, qt=1.5, rb=40, qa=400, ri=1.5, qy='auto')
C = []
def case(**k): o = dict(B); o.update(k); C.append(o); return len(C) - 1
cA = case()                                              # temel: 3×2 göz, 2 kat, kirişler X (4 ≤ 4)
cB = case(dx='5 4,5', dy='3,6 4', nk=1, qy='auto')        # farklı açıklıklar, kısa doğrultu Y
cC = case(dx='2*4,2', dy='3', nk=3, h=2.9, ri=0, sp=400)  # ri = 0, 3 kat
cD = case(h=.25)                                          # kat yüksekliği yetmez
cE = case(sp=30)                                         # aralık < genişlik
cF = case(dx='', dy='3')                                 # boş aks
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
for ci, r in enumerate(R):
    c = C[ci]; print('--- durum', ci, {k: c[k] for k in ('dx', 'dy', 'nk', 'h', 'sp', 'ri')})
    if ci in (cD, cE, cF):
        tru('uyarı verildi, eleman yok', 'w' in r and r['n'] == 0); continue
    mem = r['mem']; P = r['prof']
    chk('gerçek tfAlong = çözümsel çerçeve (en büyük fark m)', r['maxD'], 0, 1e-9)
    # G bağımsız: Python çokgen alanı (yaylar 24 parçalı → alan çok yakın) ile karşılaştır
    for k, p in P.items():
        Ap = area(p['pts']); chk('kesit alanı ' + k + ' (mm², 24 parçalı yay)', Ap, p['A'] * 100, 2e-4)
        chk('G ' + k + ' = A·7850', p['G'], p['A'] * 1e-4 * 7850, 1e-12)
    # kg
    tot = sum(m['len'] * P[m['k']]['G'] for m in mem); chk('toplam kg = Σ boy × G', sum(q['kg'] for q in r['Q']), tot, 1e-12)
    chk('adet toplamı', sum(q['c'] for q in r['Q']), len(mem), 0)
    xs, ys = r['xs'], r['ys']; X0, X1, Y0, Y1 = xs[0], xs[-1], ys[0], ys[-1]
    I = [info(m) for m in mem]
    ox = max(max(X0 - i['bmin'][0], i['bmax'][0] - X1, Y0 - i['bmin'][1], i['bmax'][1] - Y1) for i in I)
    tru('dış aks kuralı: hiçbir eleman aks kutusundan taşmaz (taşma %.2e m)' % ox, ox <= 1e-12)
    zt = max(i['bmax'][2] for i in I); chk('bina yüksekliği = kat × h', zt, c['nk'] * c['h'], 1e-9)
    chk('duvar + döşeme = kat yüksekliği', r['hw'] + r['Hr'], c['h'], 1e-12)
    # çakışma
    worst = 0; npair = 0
    for a in range(len(I)):
        for b in range(a + 1, len(I)):
            A_, B_ = I[a], I[b]
            if any(min(A_['bmax'][k], B_['bmax'][k]) - max(A_['bmin'][k], B_['bmin'][k]) <= 1e-9 for k in range(3)): continue
            npair += 1; v = overlap(A_, B_); worst = max(worst, v)
    tru('ortak hacim 0: %d yakın çift, en büyük %.2e m³' % (npair, worst), worst < 1e-12)
    # temas: dikme ray içinde (ray gövdesinin üstünde ri kadar), kiriş kenar rayı içinde
    ri = c['ri'] / 1000; st = c['st'] / 1000; qt = c['qt'] / 1000
    st_ = [i for i, m in zip(I, mem) if m['k'] == 'dikme']
    chk('dikme alt ucu = ray gövdesi + ri', min(i['lo'] for i in st_), st + ri, 1e-9)
    chk('dikme boyu = hw − 2(t + ri)', max(m['len'] for m in mem if m['k'] == 'dikme'), r['hw'] - 2 * (st + ri), 1e-9)
    # aralıklar: her duvar çizgisinde ardışık dikme merkezleri ≤ sp
    from collections import defaultdict
    nyk = len(ys) - 1; nxk = len(xs) - 1; W = r['W']
    xc = lambda i: xs[0] + W / 2 if i == 0 else xs[-1] - W / 2 if i == nxk else xs[i]
    yc = lambda j: ys[0] + W / 2 if j == 0 else ys[-1] - W / 2 if j == nyk else ys[j]
    walls = defaultdict(list); sp = c['sp'] / 1000; sb = c['sb'] / 1000; mx = 0; mn = 9; lost = 0
    for m in mem:
        if m['k'] != 'dikme' or m['A'][2] > 1: continue
        x, y = m['A'][0], m['A'][1]
        iy = [i for i in range(nxk + 1) if abs(x - xc(i)) < 1e-9]
        if iy: walls[('Y', iy[0])].append(y); continue
        jx = [j for j in range(nyk + 1) if abs(y - yc(j)) < 1e-9]
        bay = [i for i in range(nxk) if xc(i) < x < xc(i + 1)]
        if jx and bay: walls[('X', jx[0], bay[0])].append(x)
        else: lost += 1
    for v in walls.values():
        v = sorted(v)
        for a, b in zip(v, v[1:]): mx = max(mx, b - a); mn = min(mn, b - a)
    tru('her dikme bir duvarda (%d dışarıda)' % lost, lost == 0)
    tru('dikme aralığı ≤ %g (en büyük %.4f)' % (sp, mx), mx <= sp + 1e-9)
    tru('dikmeler üst üste binmez (en küçük merkez aralığı %.4f ≥ b)' % mn, mn >= sb - 1e-9)
    jn = all(any(abs(m['A'][0] - xc(i)) < 1e-9 and abs(m['A'][1] - ys[j]) < 1e-9 for m in mem if m['k'] == 'dikme') for i in range(nxk + 1) for j in range(1, nyk))
    tru('duvar birleşimlerinde dikme var', jn)
    # döşeme kirişleri: boy = açıklık − 2(qt + ri), aralık ≤ qa
    jo = [m for m in mem if m['k'] == 'dkiris']; spanX = r['spanX']
    exp = (min(b - a for a, b in zip(xs, xs[1:])) if spanX else min(b - a for a, b in zip(ys, ys[1:]))) - 2 * (qt + ri)
    chk('en kısa döşeme kirişi boyu', min(m['len'] for m in jo), exp, 1e-9)
    tru('kısa doğrultu seçimi', (c['qy'] != 'auto') or (spanX == ((xs[-1] / nxk) <= (ys[-1] / nyk) + 1e-9)))
    kz = defaultdict(list); qa = c['qa'] / 1000
    for m in jo:
        if m['A'][2] > c['h']: continue
        key = (round(m['A'][0 if spanX else 1], 9),); kz[key].append(m['A'][1 if spanX else 0])
    mq = 0
    for v in kz.values():
        v = sorted(v)
        for a, b in zip(v, v[1:]):
            if b - a < qa * 2: mq = max(mq, b - a)
    tru('kiriş aralığı ≤ %g (en büyük %.4f)' % (qa, mq), mq <= qa + 1e-9)
    nk = c['nk']; kus = [m for m in mem if m['k'] == 'kusak']
    chk('kenar rayı adedi = 2 × göz × kat', len(kus), 2 * nxk * nyk * nk, 0)
    rays = [m for m in mem if m['k'] == 'ray']
    chk('ray adedi = 2 × kat × (Y duvarı + X duvar parçası)', len(rays), 2 * nk * ((nxk + 1) + (nyk + 1) * nxk), 0)
    tru('ters çevrilmiş yüz de doğru yönlü (det ±1)', all(abs(abs(m['det']) - 1) < 1e-9 for m in mem))
    tru('metraj tablosu üretildi', r['html'] > 200)
print('\n%d / %d' % (n - bad, n), 'TAMAM' if not bad else 'HATA VAR')
sys.exit(1 if bad else 0)
