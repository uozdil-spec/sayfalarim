# t255: Hafif çelik Yeni bina — çapraz/levha yalnız dolu duvar parçalarına, gerektiği kadar (yan cephe pencereleri, iç kapılar) + çapraz/levha hesabı
# (TBDY 4.7 eşdeğer deprem yükü T = 0,2 s, rijit diyafram burulması, şerit kuvveti, kenar dikme / çekme ankrajı D·ΣF·tanθ). Denetimler bağımsız Python.
import os, json, math, subprocess, tempfile, sys
HERE = os.path.dirname(os.path.abspath(__file__))
t = open(os.path.join(HERE, '..', 'index.html'), encoding='utf-8').read()
def seg(a, b): i = t.index(a); j = t.index(b, i); return t[i:j]
lib = ("const TRE=(a,b)=>a,fmt=n=>String(n),esc=s=>String(s),S={lang:'tr'},STLRHO=7850,YON_CE={E:200000,G:77200};\n"
       + seg('const axParse=', '\n') + '\n'
       + seg('function tfAlong(', '\n/* rotate one recipe') + '\n'
       + seg('function stlRing(', '/* DIN 1025-1 IPN') + seg('const GL24=', '/* kesit özellikleri (cm birimleri)')
       + seg('const YON_HC=', '/* SVG çizimi için yay örnekleme') + seg('const DEP={', '\nYON.ts498=') + seg('function depSp(', '\n/* slab load') + seg('const DTSY=', '\n') + '\n' + seg('const dtsOf=', '\n') + '\n' + seg('function hcRows(', '\nfunction hcHtml(') + '\n'
       + "\nmodule.exports={hcbLatHtml,hcbPlan,hcbQty,hcbFrame,hcbMap,hcbFill,tfAlong,HCB0,hcbQtyHtml,HCN};\n")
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
 const prof={};for(const k in R.P){if(R.P[k].pl){prof[k]={pl:1,G:R.P[k].G.G};continue;}const G=R.P[k].G;const pts=[];const q=G.q,n=q.L.length;for(let i=0;i<n;i++){pts.push(q.L[i]);if(q.a[i])pts.push(...arcPts(q.L[i],q.a[i],q.L[(i+1)%n],24));}prof[k]={pts,A:G.A,G:G.G};}
 const mem=R.M.map(m=>{if(m.pl)return {k:m.k,pl:m.pl,T:m.T,g:m.g};const Mp=L.hcbMap(m,R.P[m.k].G),F=Mp.F;const face=prof[m.k].pts.map(Mp.f);
   return {k:m.k,A:m.A,B:m.B,len:m.len,sec:face.map(p=>[0,1,2].map(j=>m.A[j]+p[0]*F.X[j]+p[1]*F.Y[j]))};});
 const LL=R.L?{rows:R.L.rows,Tmax:R.L.Tmax,Cb:R.L.Cb,fP:R.L.fP,vs:R.L.vs,html:L.hcbLatHtml(R.L).length}:null;
 return {mem,prof,xs:R.xs,ys:R.ys,hw:R.hw,Hr:R.Hr,W:R.W,nt:R.nt,L:LL,V:R.V&&R.V.S?{F:R.V.S.F,vF:R.V.S.vF,vA:R.V.S.vA}:null};});
console.log(JSON.stringify(out));""")

L0 = json.loads(subprocess.run(['node', '-e', "const L=require('./lib.js');console.log(JSON.stringify(L.HCB0))"], cwd=d, capture_output=True, text=True).stdout)
from collections import defaultdict

B = dict(L0)
C = []
def case(**k): o = dict(B); o.update(k); C.append(o); return len(C) - 1
c0 = case()                                                          # varsayılan: yan pencereler + iç kapılar, deprem verisi yok (en az düzen)
c1 = case(ss=1.2, s1=.35)                                            # ZC, deprem hesabı ile seçim
c2 = case(ss=1.2, s1=.35, br='levha')                                # OSB 11 mm, Tablo 10.5
c3 = case(ss=.6, s1=.2, zs='ZD', dx='5 4', dy='3,5 4,5', nk=1, bs='hepsi', ay=0, iw=0)  # tüm parçalar, iç kapı yok
c4 = case(ss=.3, s1=.1, zs='ZB', kd=2, dx='4*4', dy='3*4', nk=2)     # 4×3 göz, kenar dikmesi 2 C
c5 = case(ss=1.2, s1=.35, br='levha', lk='alci', lkt=12.5)           # alçı tek başına: izin yok
c6 = case(iw=0, ay=1, dx='4', dy='3', nk=1)                          # tek göz, Y duvarında parçalar dar → Y'de panel yok uyarısı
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
def slice_(poly, c, v):
    o = 1 - c; xs = []
    for i in range(len(poly)):
        a = poly[i]; b = poly[(i + 1) % len(poly)]
        if (a[c] <= v < b[c]) or (b[c] <= v < a[c]): xs.append(a[o] + (v - a[c]) * (b[o] - a[o]) / (b[c] - a[c]))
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
            v = lo[o0] + (k + .5 + 1e-7 * math.pi) * h; s += iand(slice_(a['poly'], 0, v), slice_(b['poly'], 0, v)) * h
        return L * s
    a3 = 3 - a['ax'] - b['ax']; h = (hi[a3] - lo[a3]) / N; s = 0
    for k in range(N):
        v = lo[a3] + (k + .5 + 1e-7 * math.pi) * h; ca = a['oc'].index(a3); cb = b['oc'].index(a3)
        s += ilen(slice_(a['poly'], ca, v), b['lo'], b['hi']) * ilen(slice_(b['poly'], cb, v), a['lo'], a['hi']) * h
    return s
# TBDY 2018 Tablo 2.1 / 2.2 (ZB, ZC, ZD), Denk. 2.2, 4.7 — bağımsız
SSk = [.25, .5, .75, 1, 1.25, 1.5]; S1k = [.1, .2, .3, .4, .5, .6]
FS = dict(ZB=[.9] * 6, ZC=[1.3, 1.3, 1.2, 1.2, 1.2, 1.2], ZD=[1.6, 1.4, 1.2, 1.1, 1, 1])
F1 = dict(ZB=[.8] * 6, ZC=[1.5, 1.5, 1.5, 1.5, 1.5, 1.4], ZD=[2.4, 2.2, 2, 1.9, 1.8, 1.7])
def lerp(xs, ys, x):
    if x <= xs[0]: return ys[0]
    for i in range(1, len(xs)):
        if x <= xs[i]: return ys[i - 1] + (ys[i] - ys[i - 1]) * (x - xs[i - 1]) / (xs[i] - xs[i - 1])
    return ys[-1]
def num(s): return float(str(s).split()[0].replace(',', '.'))
for ci, r in enumerate(R):
    c = C[ci]; print('--- durum', ci, c.get('br'), c.get('bs'), c.get('ss'))
    if 'w' in r: tru('kurulabilir: ' + str(r['w']), False); continue
    mem = r['mem']; P = r['prof']
    for kk, p in P.items():
        if 'pts' in p: chk('kesit alanı ' + kk + ' (çokgen ≈ kesin)', area(p['pts']), p['A'] * 100, 2e-4)
    u = .001; xs, ys = r['xs'], r['ys']; nx = len(xs) - 1; ny = len(ys) - 1; W = r['W']; hw = r['hw']; h = c['h']; nk = c['nk']
    sb = c['sb'] * u; st = c['st'] * u
    fr = [m for m in mem if 'sec' in m]; pl = [m for m in mem if 'pl' in m]
    xc = lambda i: xs[0] + W / 2 if i == 0 else xs[-1] - W / 2 if i == nx else xs[i]
    yc = lambda j: ys[0] + W / 2 if j == 0 else ys[-1] - W / 2 if j == ny else ys[j]
    # 1) çerçeve elemanları çakışmaz (scanline), aks dışına taşmaz
    I = [info(m) for m in fr]
    ox = max(max(xs[0] - i['bmin'][0], i['bmax'][0] - xs[-1], ys[0] - i['bmin'][1], i['bmax'][1] - ys[-1]) for i in I)
    tru('dış aks kuralı (taşma %.1e m)' % ox, ox <= 1e-12)
    worst = 0
    for a in range(len(I)):
        for b in range(a + 1, len(I)):
            A_, B_ = I[a], I[b]
            if any(min(A_['bmax'][k], B_['bmax'][k]) - max(A_['bmin'][k], B_['bmin'][k]) <= 1e-9 for k in range(3)): continue
            worst = max(worst, overlap(A_, B_))
    tru('çerçeve ortak hacim 0 (en büyük %.1e m³)' % worst, worst < 1e-12)
    # 2) boşluklar: lento çiftlerinden (boy w + 2b) → (duvar hattı, kat, o0, o1)
    ops = defaultdict(list)
    for m, q in zip(fr, I):
        if m['k'] != 'lento': continue
        ax = q['ax']; cc = (q['bmin'][1 - ax] + q['bmax'][1 - ax]) / 2; k = int((q['bmin'][2] + 1e-9) // h)
        cc = min([yc(j) for j in range(ny + 1)] if ax == 0 else [xc(i) for i in range(nx + 1)], key=lambda v: abs(v - cc))   # iki C sırt sırta → duvar ekseni
        ops[(1 if ax == 0 else 0, k)].append((cc, q['lo'] + sb, q['hi'] - sb))
    for kk in ops: ops[kk] = sorted(set((round(a, 9), round(b, 9), round(e, 9)) for a, b, e in ops[kk]))
    nxo = sum(len(v) for (x, k), v in ops.items() if x == 1); nyo = sum(len(v) for (x, k), v in ops.items() if x == 0)
    ac = c.get('ac', 1); ay = c.get('ay', 0); iw = c.get('iw', 0)
    # beklenen: X dış: 2 hat × nx göz × nk; Y dış (ay): 2 × ny × nk (sığanlar); iç kapı: iç X hatlarında her göz + iç Y hatlarında j=0
    expX = (2 * nx * nk if ac else 0) + (iw > 0) * (ny - 1) * nx * nk
    tru('X duvar boşlukları %d (beklenen %d)' % (nxo, expX), nxo == expX)
    if ay and ac:
        okY = all(yc(j + 1) - yc(j) - W >= c['pw'] / 100 + 2 * (2 * sb) - 1e-9 for j in range(ny))
        expY = (2 * ny * nk if okY else nyo - (iw > 0) * (nx - 1) * nk) + (iw > 0) * (nx - 1) * nk
        tru('Y duvar boşlukları %d (beklenen %d)' % (nyo, expY), nyo == expY)
    # 3) iç kapılar: her katta tüm odalar birbirine bağlı (kapılarla), zemin katta ön kapıdan girilir
    if iw > 0:
        for k in range(nk):
            par = {(i, j): (i, j) for i in range(nx) for j in range(ny)}
            def fd(a):
                while par[a] != a: a = par[a]
                return a
            for (x, kk), v in ops.items():
                if kk != k: continue
                for cc, o0, o1 in v:
                    if x == 1:   # X duvarı y = cc
                        j = min(range(1, ny), key=lambda j: abs(yc(j) - cc)) if ny > 1 else None
                        if j is None or abs(yc(j) - cc) > 1e-6: continue
                        i = max(q for q in range(nx) if xs[q] <= (o0 + o1) / 2); par[fd((i, j - 1))] = fd((i, j))
                    else:
                        i = min(range(1, nx), key=lambda i: abs(xc(i) - cc)) if nx > 1 else None
                        if i is None or abs(xc(i) - cc) > 1e-6: continue
                        j = max(q for q in range(ny) if ys[q] <= (o0 + o1) / 2); par[fd((i - 1, j))] = fd((i, j))
            tru('kat %d: tüm odalar iç kapılarla bağlı (%d oda)' % (k + 1, nx * ny), len(set(fd(a) for a in par)) == 1)
    # 4) çapraz/levha: yalnız dolu parçada (boşlukla kesişmez), duvar yüzünde, iki şerit katmanı
    pan = defaultdict(list)
    for m in pl:
        g = m['g']; pan[(g['x'], round(g['c'], 9), round(g['a'], 9), round(g['b'], 9), round(g['z0'], 9))].append(m)
    clash = 0
    for (x, cc, a, b, z0), ms in pan.items():
        k = int((z0 + 1e-9) // h)
        for cco, o0, o1 in ops.get((x, k), []):
            if abs(cco - cc) < W / 2 and min(b, o1) - max(a, o0) > 1e-9: clash += 1
    tru('çapraz/levha hiçbir pencere/kapı üstünde değil (%d panel)' % len(pan), clash == 0 and len(pan) > 0)
    if c['br'] == 'serit': tru('her panelde iki şerit katmanı', all(len(v) == 2 for v in pan.values()))
    # aynı yerler her katta (üst üste): zemin kat panellerinin her biri için üst katlarda merkezi 0,6 m içinde panel
    gk = defaultdict(list)
    for (x, cc, a, b, z0) in pan: gk[int((z0 + 1e-9) // h)].append((x, cc, (a + b) / 2))
    if nk > 1: tru('paneller katlarda üst üste', all(any(q[0] == p[0] and q[1] == p[1] and abs(q[2] - p[2]) < .6 for q in gk[k]) for p in gk[0] for k in range(1, nk)))
    if c.get('bs') == 'sec':
        for k in range(nk):
            for x in (0, 1):
                for cc in ((yc(0), yc(ny)) if x == 1 else (xc(0), xc(nx))):
                    lo, hi = (xs[0], xs[-1]) if x == 1 else (ys[0], ys[-1]); mid = (lo + hi) / 2
                    cs = [p for p in gk[k] if p[0] == x and abs(p[1] - cc) < 1e-6]
                    if x == 0 and c.get('ay') and c['dy'] == '3': continue
                    tru('kat %d %s dış hat %.2f: iki yarıda da panel' % (k + 1, 'XY'[1 - x], cc), any(p[2] <= mid for p in cs) and any(p[2] > mid for p in cs))
    Lr = r['L']; rows = Lr['rows'] if Lr else []
    def row(s): return next((q for q in rows if q.get('k', '').startswith(s)), None)
    tru('hesap tablosu HTML üretildi', Lr and Lr['html'] > 200)
    if not c.get('ss'):
        tru('deprem verisi yok → EKSİK satırı', row('Deprem verisi') is not None and row('Deprem verisi')['ok'] == 'w'); continue
    # 5) ağırlıklar (bağımsız): çelik Σ boy × A × 7850 × g; döşeme kendi düzeyine, duvar yarı yarıya, çatı en üste
    Ws = [0.0] * nk
    for m in fr:
        p = P[m['k']]; G = p['A'] * 1e-4 * 7850; kN = m['len'] * G * 9.80665 / 1000; s = math.floor(((m['A'][2] + m['B'][2]) / 2) / h + 1e-9)
        if m['k'] in ('dkiris', 'kusak'): Ws[min(s, nk - 1)] += kN
        elif s >= nk: Ws[nk - 1] += kN
        else:
            Ws[s] += kN / 2
            if s >= 1: Ws[s - 1] += kN / 2
    A = (xs[-1] - xs[0]) * (ys[-1] - ys[0]); gq = c['yg'] + c['yn'] * c['yq']; Wl = [w + gq * A for w in Ws]
    chk('kat ağırlıkları (kN, 1 ondalık)', sum(Wl), sum(float(v) for v in row('Kat ağırlıkları')['v'].split(' / ')), .06 * nk / sum(Wl))
    SDS = c['ss'] * lerp(SSk, FS[c['zs']], c['ss']); SD1 = c['s1'] * lerp(S1k, F1[c['zs']], c['s1'])
    sv = c['br'] == 'serit'; alci = c['br'] == 'levha' and c.get('lk') == 'alci'; Rr, Dd = (3, 2) if sv or alci else (4, 2)
    TA = .2 * SD1 / SDS; TB = SD1 / SDS; T = .2; Sae = (.4 + .6 * T / TA) * SDS if T < TA else SDS if T <= TB else SD1 / T
    Ra = Rr if T > TB else Dd + (Rr - Dd) * T / TB; Wt = sum(Wl); Vt = max(Wt * Sae / Ra, .04 * Wt * SDS)
    chk('taban kesme VtE (kN)', num(row('Taban kesme')['v']), Vt, .006 / Vt)
    dFN = .0075 * nk * Vt; Hk = [(i + 1) * h for i in range(nk)]; sWH = sum(Wl[i] * Hk[i] for i in range(nk))
    F = [(Vt - dFN) * Wl[i] * Hk[i] / sWH + (dFN if i == nk - 1 else 0) for i in range(nk)]; V = [sum(F[i:]) for i in range(nk)]
    # 6) panel kapasiteleri (bağımsız): şerit φt·Ag·Fy·cosθ, uçları T + 1 mm içeride; levha 0,6·vc·kh·ℓ
    fy = 350 if c['vg'] == 'S350GD' else None; pn = .9 * c['sw'] * c['sst'] * fy / 1000 if sv else 0
    if c['br'] == 'levha': vc = 3.1 if alci else 10.2 if c['st'] < 1.1 else 12   # Tablo 10.5, 150/300: 12,5 mm alçı / 11 mm OSB
    else: vc = 0
    cap = {}; tn = {}; cs_ = {}
    for key, ms in pan.items():
        x, cc, a, b, z0 = key; l = b - a
        if sv:
            s2 = (c['sw'] * u) ** 2; h2 = hw * hw
            wh = (-s2 * l + math.sqrt(s2 * s2 * l * l + (h2 - s2) * s2 * (l * l + h2))) / (h2 - s2)
            chk('  şerit eni sw (paralelkenar dik genişliği)', wh * hw / math.hypot(l - wh, hw), c['sw'] * u, 1e-9) if key == next(iter(pan)) else None
            Lc = math.hypot(l - wh, hw); cs_[key] = (l - wh) / Lc; cap[key] = pn * cs_[key]; tn[key] = hw / (l - wh)
        else:
            kf = 2 * l / hw if hw / l > 2 else 1; cap[key] = .6 * vc * kf * l; tn[key] = hw / l
    # 7) burulma: rijit diyafram, hat rijitliği = kapasite; CM plan ortası; e = |CM − CR| + 0,05 L
    Tmax = 0; chord = defaultdict(lambda: [0] * nk); okAll = True
    for k in range(nk):
        Ck = defaultdict(float)
        for key in cap:
            if int((key[4] + 1e-9) // h) == k: Ck[(key[0], key[1])] += cap[key]
        Sx = sum(v for (x, cc), v in Ck.items() if x == 1); Sy = sum(v for (x, cc), v in Ck.items() if x == 0)
        yr = sum(v * cc for (x, cc), v in Ck.items() if x == 1) / Sx if Sx else 0; xr = sum(v * cc for (x, cc), v in Ck.items() if x == 0) / Sy if Sy else 0
        J = sum(v * (cc - (yr if x == 1 else xr)) ** 2 for (x, cc), v in Ck.items())
        for x, Ss, cm, rr, Lp in ((1, Sx, (ys[0] + ys[-1]) / 2, yr, ys[-1] - ys[0]), (0, Sy, (xs[0] + xs[-1]) / 2, xr, xs[-1] - xs[0])):
            e = abs(cm - rr) + .05 * Lp; uu = {ln: (V[k] / Ss + V[k] * e * abs(ln[1] - rr) / J) if Ss > 0 and J > 0 else float('inf') for ln in Ck if ln[0] == x}
            um = max(uu.values()) if uu else float('inf')
            rw = row('%d. kat %s:' % (k + 1, 'X' if x else 'Y'))
            chk('  kat %d %s ΣVc (kN)' % (k + 1, 'X' if x else 'Y'), num(rw['v'].split('=')[1]), Ss, .006 / max(Ss, 1))
            okk = um <= 1 + 1e-9; okAll &= okk
            tru('  kat %d %s: u = %.4f, durum aynı' % (k + 1, 'X' if x else 'Y', um), rw['ok'] == okk)
            for key in cap:
                if int((key[4] + 1e-9) // h) != k or key[0] != x: continue
                Fp = uu[(key[0], key[1])] * cap[key]
                if sv: Tmax = max(Tmax, Fp / cs_[key])
                chord[(key[0], key[1], round((key[2] + key[3]) / 2 / .6))][k] += Fp * tn[key]
    if sv: chk('en büyük şerit kuvveti T (kN)', Lr['Tmax'], Tmax, 1e-6)
    Cb = max(Dd * sum(v) for v in chord.values()) if chord else 0
    chk('kenar dikme / çekme ankrajı kuvveti D·Σ F·tanθ (kN)', Lr['Cb'], Cb, 1e-6)
    if sv and r['V']: chk('vida hesabında Pn,tasarım = hesaptan şerit kuvveti (N)', r['V']['vF'], Tmax * 1000, 1e-6); tru('  kaynak: hesaptan', r['V']['vA'])
    kd = c.get('kd', 1); rw = row('Kenar dikme basıncı'); tru('kenar dikme %d C: kapasite %d × φcPn, durum aynı' % (kd, kd), rw['ok'] == (Cb <= kd * Lr['fP'] + 1e-9) and (' %d × ' % kd) in rw['lim'])
    if alci: tru('alçı tek başına: izin verilmez satırı ✗', row('Alçı levha tek başına')['ok'] is False)
print('\n%d / %d %s' % (n - bad, n, 'TAMAM' if not bad else 'HATA VAR'))
