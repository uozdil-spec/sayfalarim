# t249: dışmerkez bulon ve kaynak grupları — stlConn sonuçları bağımsız el hesabıyla (elastik yöntem, AISC ani dönme merkezi Newton çözümü) karşılaştırılır.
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
BOLT = dict(on=1, bs='8.8', d=20, dis='in', nsp=1, nr=3, nl=2, s=70, g=80, e1=40, e2=40, dh=0, t=10, tmin=10)
def bo(**kw): b = dict(BOLT); b.update(kw); b['del'] = 'std'; return b
b1 = case(dict(yon='ydkt', kl='S275', b=bo(V=200, ex=150)))
b2 = case(dict(yon='ydkt', kl='S275', b=bo(nr=4, nl=1, V=150, ex=100)))
b3 = case(dict(yon='ydkt', kl='S275', b=bo(V=200, ex=0)))
b4 = case(dict(yon='ydkt', kl='S275', b=bo(V=60, T=40, ex=150)))
b5 = case(dict(yon='gkt', kl='S275', b=bo(nr=3, nl=3, s=75, g=75, V=150, ex=300)))
b6 = case(dict(yon='ydkt', kl='S275', b=bo(V=1, ex=0.01)))
b7 = case(dict(yon='ydkt', kl='S275', b=bo(V=500, ex=150)))
WD = dict(on=1, fe='E42', a=5, nL=2, L1=200, nT=1, L2=100, uc=0, tb=0, te=0, wl=0, lap=0, tbm=0, R=100, ex=150, b=0)
def wd(**kw): w = dict(WD); w.update(kw); return w
w1 = case(dict(yon='ydkt', kl='S275', w=wd()))
w2 = case(dict(yon='ydkt', kl='S275', w=wd(nT=0, b=120)))
w3 = case(dict(yon='ydkt', kl='S275', w=wd(nT=2)))
w4 = case(dict(yon='ydkt', kl='S275', w=wd(nT=0, b=0)))
w5 = case(dict(yon='gkt', kl='S275', w=wd(nL=1, nT=1, R=40)))
out = subprocess.run(['node', 'run.js'], cwd=d, input=json.dumps(C), capture_output=True, text=True)
if out.returncode: print(out.stderr); sys.exit(1)
R = json.loads(out.stdout)
bad = 0
def chk(nm, a, b, tol=1e-6):
    global bad
    ok = (a == b) if not isinstance(b, float) else (a is not None and abs(a - b) <= tol * max(1, abs(b)))
    print(('GEÇTİ ' if ok else 'KALDI ') + nm, a, b)
    if not ok: bad += 1
def G(c, k): return R[c]['g'].get(k)
def pts(nr, nl, s, g): return [((j - (nl - 1) / 2) * g, (i - (nr - 1) / 2) * s) for i in range(nr) for j in range(nl)]
def elastic(P, ex):
    n = len(P); Ip = sum(x * x + y * y for x, y in P)
    return max(math.hypot(ex * y / Ip, 1 / n + ex * x / Ip) for x, y in P), Ip
def icr(P, ex):
    # bağımsız çözüm: IC (u, w) iki bilinmeyen, Newton (sayısal Jacobi); denge ΣRx = 0, ΣRy·(ex − u) = ΣR·c
    def res(u, w):
        c = [math.hypot(x - u, y - w) for x, y in P]; cm = max(c); Rx = Ry = Mo = 0
        for (x, y), ci in zip(P, c):
            if ci < 1e-12: continue
            Rv = (1 - math.exp(-10 * 0.34 * ci / cm)) ** 0.55
            Rx += -Rv * (y - w) / ci; Ry += Rv * (x - u) / ci; Mo += Rv * ci
        return Rx, Mo - Ry * (ex - u), Ry, Mo
    u, w = -50.0, 0.0
    for _ in range(100):
        f1, f2, _, _ = res(u, w); h = 1e-6
        a1, a2, _, _ = res(u + h, w); b1_, b2_, _, _ = res(u, w + h)
        J = [[(a1 - f1) / h, (b1_ - f1) / h], [(a2 - f2) / h, (b2_ - f2) / h]]
        det = J[0][0] * J[1][1] - J[0][1] * J[1][0]
        if abs(det) < 1e-14: du, dw = -f2 / J[1][0] if J[1][0] else 0, 0
        else: du = (-f1 * J[1][1] + f2 * J[0][1]) / det; dw = (-J[0][0] * f2 + J[1][0] * f1) / det
        u += du; w += dw
        if abs(du) + abs(dw) < 1e-11: break
    _, _, Ry, Mo = res(u, w)
    return Mo / (ex - u), -u, w
Ab = math.pi * 20 ** 2 / 4; Fu = 430
rv = 0.75 * 360 * Ab / 1000  # 8.8 diş kayma düzleminde Fnv = 0,45·800 = 360 MPa (Tablo 13.7)
for nm, c, nr, nl, s, g, ex, V in [('b1', b1, 3, 2, 70, 80, 150, 200), ('b2', b2, 4, 1, 70, 80, 100, 150), ('b5', b5, 3, 3, 75, 75, 300, 150)]:
    P = pts(nr, nl, s, g); f, Ip = elastic(P, ex); C_, r0, w0 = icr(P, ex)
    chk(nm + ' Σr²', G(c, 'Ip'), float(Ip)); chk(nm + ' elastik C', G(c, 'Ce'), 1 / f)
    chk(nm + ' ICR C', G(c, 'C'), C_, 1e-5); chk(nm + ' ICR r0', G(c, 'r0'), r0, 1e-4); chk(nm + ' IC y = 0', abs(w0) < 1e-6, True)
    chk(nm + ' en yüklü bulon', G(c, 'fmx'), V * f)
    rmin = G(c, 'rmin'); chk(nm + ' YABANCI oran', G(c, 'rEF'), V / (C_ * rmin), 1e-5); chk(nm + ' YERLİ oran', G(c, 'rED'), V * f / rmin)
    chk(nm + ' ICR ≥ elastik', G(c, 'C') >= G(c, 'Ce') - 1e-9, True)
# rmin = min(kesme, ezilme uç, ezilme iç) — el hesabı
lcE = 40 - 22 / 2; lcI = 70 - 22; brg = lambda lc: 0.75 * min(1.2 * lc * 10 * Fu, 2.4 * 20 * 10 * Fu) / 1000
chk('b1 rmin', G(b1, 'rmin'), min(rv, brg(lcE), brg(lcI)))
chk('b3 ex = 0 → dışmerkez satırı yok', G(b3, 'C'), None)
# b4: kesme + çekme, frv en yüklü bulondan
P = pts(3, 2, 70, 80); f, _ = elastic(P, 150)
chk('b4 frv en yüklü bulon', G(b4, 'frv'), 60 * 1000 * f / Ab)
chk('b6 ex ≈ 0 → C ≈ n·(1 − e^−3,4)^0,55', abs(G(b6, 'C') - 6 * (1 - math.exp(-3.4)) ** 0.55) < 1e-4, True); print('   b6 C =', G(b6, 'C'))
chk('b7 yetersiz grup kırmızı', R[b7]['ok'], False)
chk('b2 yeterli', R[b2]['ok'], True)
chk('b1 yetersiz (oran > 1)', R[b1]['ok'], False)
# KAYNAK — çizgiler, uçlarda a kırpılmış
def weld(L, ex):
    A = sum(math.hypot(x2 - x1, y2 - y1) for x1, y1, x2, y2 in L)
    xc = sum(math.hypot(x2 - x1, y2 - y1) * (x1 + x2) / 2 for x1, y1, x2, y2 in L) / A
    yc = sum(math.hypot(x2 - x1, y2 - y1) * (y1 + y2) / 2 for x1, y1, x2, y2 in L) / A
    Ip = 0
    for x1, y1, x2, y2 in L:
        l = math.hypot(x2 - x1, y2 - y1)
        # çizgi üzerinde sayısal integral (bağımsız): Simpson 2000 parça
        N = 2000; s_ = 0
        for k in range(N + 1):
            t_ = k / N; x = x1 + (x2 - x1) * t_ - xc; y = y1 + (y2 - y1) * t_ - yc
            wgt = 1 if k in (0, N) else (4 if k % 2 else 2); s_ += wgt * (x * x + y * y)
        Ip += s_ * l / N / 3
    f = max(math.hypot(ex * (y - yc) / Ip, 1 / A + ex * (x - xc) / Ip) for x1, y1, x2, y2 in L for x, y in ((x1, y1), (x2, y2)))
    return A, xc, yc, Ip, f
a = 5
lay = {w1: [(0, a, 0, 200 - a), (100, a, 100, 200 - a), (a, 0, 100 - a, 0)],
       w2: [(0, a, 0, 200 - a), (120, a, 120, 200 - a)],
       w3: [(0, a, 0, 200 - a), (100, a, 100, 200 - a), (a, 0, 100 - a, 0), (a, 200, 100 - a, 200)],
       w5: [(0, a, 0, 200 - a), (a, 0, 100 - a, 0)]}
for c, L in lay.items():
    nm = {w1: 'w1', w2: 'w2', w3: 'w3', w5: 'w5'}[c]
    A, xc, yc, Ip, f = weld(L, 150); phi = 0.75 if R[c].get('g', {}).get('wcap') is not None and c != w5 else 0.5
    fu = phi * 0.6 * 500 * a; Rr = 40 if c == w5 else 100  # E42: FE = 500 MPa (TS EN ISO 2560-A)
    chk(nm + ' ΣL', G(c, 'wA'), float(A)); chk(nm + ' xc', G(c, 'wxc'), xc); chk(nm + ' yc', G(c, 'wyc'), yc)
    chk(nm + ' Ip', G(c, 'wIp'), Ip, 1e-6); chk(nm + ' grup dayanımı', G(c, 'wcap'), fu / f / 1000, 1e-6)
    chk(nm + ' oran', G(c, 'rWE'), Rr / (fu / f / 1000), 1e-6)
chk('w4 b yok → hata', R[w4]['ok'], False)
print('TOPLAM ' + ('GEÇTİ' if bad == 0 else 'KALDI: %d' % bad))
