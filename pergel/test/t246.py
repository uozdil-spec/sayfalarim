# t246: Hafif çelik Yeni bina — beşik çatı (mertek şakul kesimli, mahya iki C sırt sırta, kalkan duvarı). Bağımsız denetim:
# kesilmiş mertek köşeleri (eksen + kesit köşeleri, kesim düzlemleriyle kesişim) alt/üst eğik düzlemler arasında, v aralığı kesin;
# boy = yatay açıklık / cos θ; kalkan dikmesi üstü ≤ çatı altı; mahya/kalkan arası kesin kesit çakışması 0; aks dışına taşma 0.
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
   return {k:m.k,A:m.A,B:m.B,len:m.len,sec,det:Mp.det,cl:m.cl||null};});
 const Q=L.hcbQty(R);return {mem,prof,maxD,Q,xs:R.xs,ys:R.ys,hw:R.hw,Hr:R.Hr,W:R.W,spanX:R.spanX,html:L.hcbQtyHtml(Q),nt:R.nt,roof:R.roof||null};});
console.log(JSON.stringify(out));""")


B = dict(dx='3*4', dy='2*4', nk=2, h=3, sh=89, sb=41, sc=11, st=1, tb=40, sp=600, qh=200, qb=50, qc=15, qt=1.5, rb=40, qa=400, ri=1.5, qy='auto',
         ac=1, kw=100, kh=210, pw=150, ph=140, pp=90, lh=150, lt=1.2, br='yok', sw=100, sst=1.5, lk='osb', lkt=11,
         cat='besik', cy='auto', ca=30, mh=150, mt=1.5, ma=600)
C = []
def case(**k): o = dict(B); o.update(k); C.append(o); return len(C) - 1
cA = case()                                                        # mahya X (uzun kenar), 30°
cB = case(cy='y', ca=45, nk=1, ma=400, mh=200, mt=2)                # mahya Y zorla, 45°
cC = case(dx='2*4', dy='3*4', br='serit', ca=20, ac=0)              # mahya Y (otomatik), şeritle birlikte
cD = case(dx='4,5', dy='3,2', nk=1, ca=60, sp=400, ac=0)            # küçük, dik çatı
cE = case(ca=3)                                                    # eğim < 5 → uyarı
cF = case(ca=70)                                                   # eğim > 60 → uyarı
cG = case(ma=100)                                                  # aralık kalkan duvarına yetmiyor → uyarı
cH = case(cat='yok')                                               # düz: mertek yok
out = subprocess.run(['node', 'run.js'], cwd=d, input=json.dumps(C), capture_output=True, text=True)
if out.returncode: print(out.stderr); sys.exit(1)
R = json.loads(out.stdout); bad = 0; n = 0
def chk(nm, a, b, tol=1e-9):
    global bad, n
    n += 1; ok = a is not None and b is not None and abs(a - b) <= tol * max(1, abs(b))
    if not ok: bad += 1
    print(('TAMAM ' if ok else 'HATA  ') + nm, a, b)
def tru(nm, c):
    global bad, n
    n += 1
    if not c: bad += 1
    print(('TAMAM ' if c else 'HATA  ') + nm)
def slice_(poly, c, v):
    o = 1 - c; xs = []
    for i in range(len(poly)):
        a = poly[i]; b = poly[(i + 1) % len(poly)]
        if (a[c] <= v < b[c]) or (b[c] <= v < a[c]):
            xs.append(a[o] + (v - a[c]) * (b[o] - a[o]) / (b[c] - a[c]))
    xs.sort(); return [(xs[i], xs[i + 1]) for i in range(0, len(xs) - 1, 2)]
def ilen(I, lo, hi): return sum(max(0, min(b, hi) - max(a, lo)) for a, b in I)
def iand(I, J):
    s = 0
    for a, b in I:
        for c, e in J: s += max(0, min(b, e) - max(a, c))
    return s
def info(m):
    d = [m['B'][i] - m['A'][i] for i in range(3)]; ax = max(range(3), key=lambda i: abs(d[i]))
    lo, hi = sorted([m['A'][ax], m['B'][ax]]); oc = [i for i in range(3) if i != ax]
    poly = [(p[oc[0]], p[oc[1]]) for p in m['sec']]
    bmin = [min(p[i] for p in m['sec']) for i in range(3)]; bmax = [max(p[i] for p in m['sec']) for i in range(3)]; bmin[ax] = lo; bmax[ax] = hi
    return dict(ax=ax, lo=lo, hi=hi, oc=oc, poly=poly, bmin=bmin, bmax=bmax)
def overlap(a, b, N=400):
    lo = [max(a['bmin'][i], b['bmin'][i]) for i in range(3)]; hi = [min(a['bmax'][i], b['bmax'][i]) for i in range(3)]
    if any(hi[i] - lo[i] <= 1e-9 for i in range(3)): return 0.0
    if a['ax'] == b['ax']:
        L = hi[a['ax']] - lo[a['ax']]; o0 = a['oc'][0]; h = (hi[o0] - lo[o0]) / N; s = 0
        for k in range(N):
            v = lo[o0] + (k + .5 + 1e-7 * math.pi) * h
            s += iand(slice_(a['poly'], 0, v), slice_(b['poly'], 0, v)) * h
        return L * s
    a3 = 3 - a['ax'] - b['ax']; h = (hi[a3] - lo[a3]) / N; s = 0
    for k in range(N):
        v = lo[a3] + (k + .5 + 1e-7 * math.pi) * h
        ca = a['oc'].index(a3); cb = b['oc'].index(a3)
        s += ilen(slice_(a['poly'], ca, v), b['lo'], b['hi']) * ilen(slice_(b['poly'], cb, v), a['lo'], a['hi']) * h
    return s
def cutverts(m):   # kesit köşelerinden eksene paralel doğruların kesim düzlemleriyle kesişimi (kesin)
    ax, a, b = m['cl']; dv = [m['B'][i] - m['A'][i] for i in range(3)]
    V = []
    for p in m['sec']:
        for q in (a, b):
            t_ = (q - p[ax]) / dv[ax]; V.append([p[i] + t_ * dv[i] for i in range(3)])
    return V
u = .001
for ci, r in enumerate(R):
    c = C[ci]; print('--- durum', ci, c['cat'], c['dx'], c['dy'], c['ca'])
    if ci in (cE, cF, cG):
        tru('uyarı verildi: ' + (r.get('w') or ['-'])[0], 'w' in r and len(r['w']) > 0); continue
    mem = r['mem']; xs, ys = r['xs'], r['ys']; X0, X1, Y0, Y1 = xs[0], xs[-1], ys[0], ys[-1]; W = r['W']; zR = c['nk'] * c['h']
    if ci == cH:
        tru('düz çatı: mertek/mahya yok', not any(m['k'] in ('mertek', 'mahya') for m in mem) and r['roof'] is None); continue
    RF = r['roof']; aX = RF['aX']
    exp = (c['cy'] == 'x') or (c['cy'] == 'auto' and (X1 - X0) >= (Y1 - Y0) - 1e-9)
    tru('mahya doğrultusu %s' % ('X' if aX else 'Y'), aX == exp)
    vi = 1 if aX else 0; ui = 1 - vi
    U0, U1, V0, V1 = (X0, X1, Y0, Y1) if aX else (Y0, Y1, X0, X1); Vm = (V0 + V1) / 2
    sb = c['sb'] * u; D = c['mh'] * u; th = math.radians(c['ca']); tn = math.tan(th); cs = math.cos(th)
    run = Vm - sb - V0; L = run / cs; zrt = zR + run * tn + D / cs; zrb = zrt - D
    raf = [m for m in mem if m['k'] == 'mertek']; rid = [m for m in mem if m['k'] == 'mahya']
    nr = math.ceil((U1 - U0 - sb) / (c['ma'] * u) - 1e-9) + 1
    chk('mertek sayısı = 2·(⌈(U1−U0−b)/aralık⌉+1)', len(raf), 2 * nr, 0)
    chk('yatay açıklık (elle)', RF['run'], run, 1e-12); chk('eğik boy = açıklık / cos θ (elle)', RF['L'], L, 1e-12)
    chk('her mertek boyu = eğik boy (en büyük fark)', max(abs(m['len'] - L) for m in raf), 0, 1e-12)
    G = r['prof']['mertek']['G']; kg = sum(q['kg'] for q in r['Q'] if q['k'] == 'mertek')
    chk('mertek kg = Σ boy·G', kg, len(raf) * L * G, 1e-12)
    ea = eb = ev = eu = et = 0; lowc = 0
    for m in raf:
        Vs = cutverts(m); left = max(p[vi] for p in Vs) < Vm
        bot = (lambda v: zR + (v - V0) * tn) if left else (lambda v: zR + (V1 - v) * tn)
        ea = max(ea, max(bot(p[vi]) - p[2] for p in Vs))                       # alt düzlemin altında köşe yok
        eb = max(eb, max(p[2] - bot(p[vi]) - D / cs for p in Vs))              # üst düzlemin üstünde köşe yok
        lo_, hi_ = min(p[vi] for p in Vs), max(p[vi] for p in Vs)
        ev = max(ev, abs(lo_ - (V0 if left else Vm + sb)), abs(hi_ - (Vm - sb if left else V1)))
        eu = max(eu, U0 - min(p[ui] for p in Vs), max(p[ui] for p in Vs) - U1)
        et = max(et, abs(max(p[2] for p in Vs) - zrt)); lowc += abs(min(p[2] for p in Vs) - zR) < 1e-12
    chk('mertek köşeleri alt eğik düzlemin üstünde (en büyük ihlal m)', max(ea, 0), 0, 1e-12)
    chk('mertek köşeleri üst eğik düzlemin altında (h dik derinlik)', max(eb, 0), 0, 1e-12)
    chk('mertek v aralığı: saçakta aks, mahyada mahya yüzü (kesin)', ev, 0, 1e-12)
    chk('dış aks kuralı: mertek aks kutusunda (taşma m)', max(eu, 0), 0, 1e-12)
    chk('mertek üstü mahya ucunda = mahya üstü', et, 0, 1e-12); chk('her mertek saçak köşesi aks köşesinde (z = zR)', lowc, len(raf), 0)
    for side in (0, 1):
        R2 = sorted([m for m in raf if (max(p[vi] for p in cutverts(m)) < Vm) == (side == 0)], key=lambda m: min(p[ui] for p in cutverts(m)))
        gap = min((min(p[ui] for p in cutverts(R2[i + 1])) - max(p[ui] for p in cutverts(R2[i])) for i in range(len(R2) - 1)), default=1)
        tru('aynı yandaki mertekler üst üste binmiyor (en küçük boşluk %.4f m)' % gap, gap > 0)
    chk('mahya: 2 C', len(rid), 2, 0)
    Ir = [info(m) for m in rid]
    chk('mahya v aralığı [Vm−b, Vm+b]', max(abs(min(i['bmin'][vi] for i in Ir) - (Vm - sb)), abs(max(i['bmax'][vi] for i in Ir) - (Vm + sb))), 0, 1e-12)
    chk('mahya üst/alt kot (elle)', max(abs(max(i['bmax'][2] for i in Ir) - zrt), abs(min(i['bmin'][2] for i in Ir) - zrb)), 0, 1e-12)
    chk('mahya iki C arası kesin çakışma', overlap(Ir[0], Ir[1]), 0, 1e-15)
    gab = [m for m in mem if m['k'] in ('dikme', 'ray') and 'pl' not in m and info(m)['bmin'][2] >= zR - 1e-9]
    rest = [m for m in mem if m['k'] not in ('mertek', 'mahya') and 'pl' not in m and m not in gab]
    chk('alt katların en üstü ≤ zR (çatı altında kalan eleman yok)', max(max(info(m)['bmax'][2] for m in rest) - zR, 0), 0, 1e-12)
    st_ = [m for m in gab if m['k'] == 'dikme']; ry = [m for m in gab if m['k'] == 'ray']
    chk('kalkan dikmesi sayısı = not', len(st_), RF['ng'], 0); chk('iki kalkan rayı', len(ry), 2, 0)
    ends = [sum(1 for m in st_ if info(m)['bmax'][ui] <= U0 + W + 1e-9) , sum(1 for m in st_ if info(m)['bmin'][ui] >= U1 - W - 1e-9)]
    tru('dikmeler iki uçta eşit ve kalkan duvarı içinde (%d+%d)' % tuple(ends), ends[0] == ends[1] and sum(ends) == len(st_))
    def roofbot(a, b):
        z = math.inf
        if a < Vm - sb - 1e-9: z = min(z, zR + (max(a, V0) - V0) * tn)
        if b > Vm + sb + 1e-9: z = min(z, zR + (V1 - min(b, V1)) * tn)
        if b > Vm - sb + 1e-9 and a < Vm + sb - 1e-9: z = min(z, zrb)
        return z
    e1 = max(info(m)['bmax'][2] - roofbot(info(m)['bmin'][vi], info(m)['bmax'][vi]) for m in st_)
    chk('kalkan dikmesi üstü = çatı altının en alçak noktası (elle)', abs(e1), 0, 1e-12)
    tb = c['tb'] * u; e2 = max(info(m)['bmax'][2] - roofbot(info(m)['bmin'][vi], info(m)['bmax'][vi]) for m in ry)
    tru('kalkan rayı uçları mertek altında kalıyor (fark %.1e)' % e2, e2 <= 1e-12)
    I = [info(m) for m in gab + rid]; wo = 0
    for i in range(len(I)):
        for j in range(i + 1, len(I)): wo = max(wo, overlap(I[i], I[j]))
    chk('kalkan + mahya elemanları arası kesin kesit çakışması', wo, 0, 1e-15)
    ox = max(max(X0 - i['bmin'][0], i['bmax'][0] - X1, Y0 - i['bmin'][1], i['bmax'][1] - Y1) for i in I)
    chk('dış aks kuralı: kalkan + mahya (taşma m)', max(ox, 0), 0, 1e-12)
    tru('Tablo 7.1 sehim notu', any('L/250' in t for t in r['nt'])); tru('beşik çatı notu', any('Beşik çatı' in t for t in r['nt']))
    tru('metraj tablosunda mertek ve mahya satırları', 'Hafif çelik mertekler' in r['html'] and 'Hafif çelik mahya' in r['html'])
    if ci == cA:
        print('   elle: run=%.5f L=%.5f zrt=%.5f n=%d' % (run, L, zrt, nr))
        chk('elle: 12×8 m, 30°: eğik boy 3,959/cos30', L, 3.959 / math.cos(math.radians(30)), 1e-12); chk('elle: 42 mertek', len(raf), 42, 0)
print('\n%d / %d' % (n - bad, n), 'TAMAM' if not bad else 'HATA VAR')
sys.exit(1 if bad else 0)
