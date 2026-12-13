# t244: Hafif çelik Yeni bina — kapı/pencere boşlukları (topuk + tam boy dikme, iki C sırt sırta lento + ray, kısa dikmeler, denizlik rayı;
# kapıda alt ray kesik) + Esaslar 6 kesme taşıyan panel boyu. Denetimler OCC'siz ve bağımsız (t242 düzeneği).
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
 const Q=L.hcbQty(R);return {mem,prof,maxD,Q,xs:R.xs,ys:R.ys,hw:R.hw,Hr:R.Hr,W:R.W,spanX:R.spanX,html:L.hcbQtyHtml(Q).length,PN:R.PN};});
console.log(JSON.stringify(out));""")

B = dict(dx='3*4', dy='2*4', nk=2, h=3, sh=89, sb=41, sc=11, st=1, tb=40, sp=600, qh=200, qb=50, qc=15, qt=1.5, rb=40, qa=400, ri=1.5, qy='auto',
         ac=1, kw=100, kh=210, pw=150, ph=140, pp=90, lh=150, lt=1.2)
C = []
def case(**k): o = dict(B); o.update(k); C.append(o); return len(C) - 1
cA = case()                                                  # 3×2 göz, 2 kat, kapı 1. gözde (zemin, ön)
cB = case(dx='5 4,5', dy='3,6 4', nk=1, ri=0, sp=400, pw=240, ph=120, pp=100)   # 2 göz, ri = 0, geniş pencere
cC = case(dx='4', dy='3', nk=3, kw=90, kh=220, lh=250)       # tek göz: kapı 0. gözde
cD = case(pw=380)                                            # pencere sığmıyor
cE = case(ph=200, lh=300)                                    # yükseklik + lento sığmıyor
cF = case(pp=7)                                              # parapet raylara yetmiyor
cG = case(sb=50)                                             # lento 2b > W
cH = case(ac=0)                                              # boşluksuz → t242 ile aynı sayılar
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

from collections import defaultdict
for ci, r in enumerate(R):
    c = C[ci]; print('--- durum', ci)
    if ci in (cD, cE, cF, cG):
        tru('uyarı verildi (kur engellenir): ' + (r.get('w') or ['-'])[0], 'w' in r); continue
    mem = r['mem']; P = r['prof']; u = .001
    if ci == cH:
        tru('boşluk kapalı: lento yok, 472 eleman (canlıdaki ile aynı)', 'lento' not in P and len(mem) == 472); continue
    chk('gerçek tfAlong = çözümsel çerçeve', r['maxD'], 0, 1e-9)
    for k, p in P.items():
        chk('kesit alanı ' + k, area(p['pts']), p['A'] * 100, 2e-4)
    chk('toplam kg = Σ boy × G', sum(q['kg'] for q in r['Q']), sum(m['len'] * P[m['k']]['G'] for m in mem), 1e-12)
    xs, ys = r['xs'], r['ys']; X0, X1, Y0, Y1 = xs[0], xs[-1], ys[0], ys[-1]; nxk = len(xs) - 1; nyk = len(ys) - 1; W = r['W']; hw = r['hw']
    I = [info(m) for m in mem]
    ox = max(max(X0 - i['bmin'][0], i['bmax'][0] - X1, Y0 - i['bmin'][1], i['bmax'][1] - Y1) for i in I)
    tru('dış aks kuralı (taşma %.2e m)' % ox, ox <= 1e-12)
    worst = 0; npair = 0
    for a in range(len(I)):
        for b in range(a + 1, len(I)):
            A_, B_ = I[a], I[b]
            if any(min(A_['bmax'][k], B_['bmax'][k]) - max(A_['bmin'][k], B_['bmin'][k]) <= 1e-9 for k in range(3)): continue
            npair += 1; worst = max(worst, overlap(A_, B_))
    tru('ortak hacim 0: %d yakın çift, en büyük %.2e m³' % (npair, worst), worst < 1e-12)
    sb = c['sb'] * u; st = c['st'] * u; ri = c['ri'] * u; tb = c['tb'] * u; sp = c['sp'] * u; lh = c['lh'] * u; h = c['h']
    xc = lambda i: xs[0] + W / 2 if i == 0 else xs[-1] - W / 2 if i == nxk else xs[i]
    yc = lambda j: ys[0] + W / 2 if j == 0 else ys[-1] - W / 2 if j == nyk else ys[j]
    doorI = 1 if nxk > 1 else 0; nop = 0; nd = 0
    for k in range(c['nk']):
        z0 = k * h
        for j in (0, nyk):
            y = yc(j)
            for i in range(nxk):
                dr = k == 0 and j == 0 and i == doorI; nop += 1; nd += dr
                w_ = (c['kw'] if dr else c['pw']) / 100; hh = (c['kh'] if dr else c['ph']) / 100; p = 0 if dr else c['pp'] / 100
                xa = xc(i) + W / 2; xb = xc(i + 1) - W / 2; o0 = (xa + xb) / 2 - w_ / 2; o1 = o0 + w_
                zlo = z0 if dr else z0 + p; zhi = z0 + p + hh
                # kaba boşluk tamamen boş (kapıda döşeme üstünden itibaren, alt ray dahil)
                hit = [m['k'] for m, q in zip(mem, I) if q['bmin'][0] < o1 - 1e-9 and q['bmax'][0] > o0 + 1e-9 and q['bmin'][1] < y + W / 2 - 1e-9 and q['bmax'][1] > y - W / 2 + 1e-9 and q['bmin'][2] < zhi - 1e-9 and q['bmax'][2] > zlo + 1e-9]
                tru('kat %d %s göz %d: kaba boşluk %.2f×%.2f boş' % (k + 1, 'ön' if j == 0 else 'arka', i, w_, hh) + (' (kapı)' if dr else '') + (' — ' + str(hit) if hit else ''), not hit)
                L = [q for m, q in zip(mem, I) if m['k'] == 'lento' and abs((q['bmin'][1] + q['bmax'][1]) / 2 - y) < W / 2 and abs(q['bmin'][0] - (o0 - sb)) < 1e-9 and abs(q['bmax'][0] - (o1 + sb)) < 1e-9 and abs(q['bmin'][2] - zhi) < 1e-9]
                tru('  iki lento C, boy w + 2b, alt yüzü boşluk üstünde', len(L) == 2 and all(abs(q['bmax'][2] - zhi - lh) < 1e-9 for q in L))
                jk = [q for m, q in zip(mem, I) if m['k'] == 'dikme' and abs(q['bmax'][2] - zhi) < 1e-9 and abs((q['bmin'][0] + q['bmax'][0]) / 2 - (o0 - sb / 2)) < 1e-9 + 0 * sb and abs((q['bmin'][1] + q['bmax'][1]) / 2 - y) < 1e-9]
                jk2 = [q for m, q in zip(mem, I) if m['k'] == 'dikme' and abs(q['bmax'][2] - zhi) < 1e-9 and abs((q['bmin'][0] + q['bmax'][0]) / 2 - (o1 + sb / 2)) < 1e-9 and abs((q['bmin'][1] + q['bmax'][1]) / 2 - y) < 1e-9]
                tru('  topuk dikmeleri lentoya değiyor (iki yanda)', len(jk) == 1 and len(jk2) == 1 and abs(jk[0]['bmin'][2] - (z0 + st + ri)) < 1e-9)
                kg = [q for m, q in zip(mem, I) if m['k'] == 'dikme' and abs(q['hi'] - q['lo'] - (hw - 2 * (st + ri))) < 1e-9 and abs((q['bmin'][1] + q['bmax'][1]) / 2 - y) < 1e-9 and q['bmin'][2] > z0 - 1e-9 and q['bmax'][2] < z0 + h and (abs((q['bmin'][0] + q['bmax'][0]) / 2 - (o0 - 1.5 * sb)) < 1e-9 or abs((q['bmin'][0] + q['bmax'][0]) / 2 - (o1 + 1.5 * sb)) < 1e-9)]
                tru('  tam boy dikme iki yanda', len(kg) == 2)
                # boşluk bandında (o0−b, o1+b) her yükseklikte ardışık düşey parça aralığı ≤ sp: üstte ve (pencerede) altta
                for zz, nm in ((zhi + lh + tb + .01, 'üst'),) + (() if dr else ((z0 + p - tb - .01, 'alt'),)):
                    xsv = sorted((q['bmin'][0] + q['bmax'][0]) / 2 for m, q in zip(mem, I) if m['k'] == 'dikme' and q['bmin'][2] < zz < q['bmax'][2] and abs((q['bmin'][1] + q['bmax'][1]) / 2 - y) < 1e-9 and xa < (q['bmin'][0] + q['bmax'][0]) / 2 < xb)
                    gaps = [b - a for a, b in zip(xsv, xsv[1:])]
                    if zz < z0 + hw - tb - st - ri or nm == 'alt':
                        tru('  %s kısa dikmeler aralığı ≤ sp (en büyük %.4f), en küçük ≥ b' % (nm, max(gaps) if gaps else 0), gaps and max(gaps) <= sp + 1e-9 and min(gaps) >= sb - 1e-9)
                bt = [q for m, q in zip(mem, I) if m['k'] == 'ray' and abs(q['bmin'][2] - z0) < 1e-9 and abs((q['bmin'][1] + q['bmax'][1]) / 2 - y) < 1e-9 and q['bmin'][0] < xb and q['bmax'][0] > xa]
                if dr: tru('  kapıda alt ray iki parça, boşlukta kesik', len(bt) == 2 and min(abs(q['bmax'][0] - o0) for q in bt) < 1e-9 and min(abs(q['bmin'][0] - o1) for q in bt) < 1e-9)
                else:
                    sl = [q for m, q in zip(mem, I) if m['k'] == 'ray' and abs((q['bmin'][1] + q['bmax'][1]) / 2 - y) < 1e-9 and abs(q['bmax'][2] - (z0 + p)) < 1e-9 and abs(q['bmin'][0] - o0) < 1e-9 and abs(q['bmax'][0] - o1) < 1e-9]
                    tru('  pencerede alt ray tam, denizlik rayı üst yüzü parapette', len(bt) == 1 and len(sl) == 1)
    chk('boşluk sayısı (2 dış X duvarı × göz × kat)', sum(1 for m, q in zip(mem, I) if m['k'] == 'lento') / 2, nop, 0)
    # Esaslar 6 panel boyu: bağımsız
    def kf(l):
        rr = hw / l
        return 0 if (l <= .3 + 1e-9 or rr > 4 + 1e-9) else (2 * l / hw if rr > 2 else 1)
    # parçalar duvar yüzleri arasında (X duvarı: Y duvarlarının yüzleri arası, Y duvarı: X duvarlarının yüzleri arası), boşluk iki yanında ayrı parça
    for p in r['PN']:
        k = p['k']; X = 0
        for j in range(nyk + 1):
            for i in range(nxk):
                xa = xc(i) + W / 2; xb = xc(i + 1) - W / 2
                if j in (0, nyk) and c.get('ac', 1):
                    dr = k == 0 and j == 0 and i == doorI; w_ = (c['kw'] if dr else c['pw']) / 100
                    o0 = (xa + xb) / 2 - w_ / 2; X += (o0 - xa) * kf(o0 - xa) + (xb - o0 - w_) * kf(xb - o0 - w_)
                else: X += (xb - xa) * kf(xb - xa)
        Y = sum((yc(j + 1) - yc(j) - W) * kf(yc(j + 1) - yc(j) - W) for j in range(nyk)) * (nxk + 1)
        chk('Esaslar 6 kat %d X panel boyu (m)' % (k + 1), p['X'], X, 1e-12)
        chk('Esaslar 6 kat %d Y panel boyu (m)' % (k + 1), p['Y'], Y, 1e-12)
    tru('metraj tablosunda lento satırı', any(q['k'] == 'lento' for q in r['Q']))
# elle: durum A kat 1 X = ön cephe parçaları
print('\n%d / %d' % (n - bad, n), 'TAMAM' if not bad else 'HATA VAR')
sys.exit(1 if bad else 0)
