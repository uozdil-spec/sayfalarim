# t235: Hafif çelik 1. adım (hcProps, hcCheck) — kesit değerleri bağımsız el hesabıyla (dikdörtgen + halka dilimi), denetimler elle beklenen sonuçla.
import os, json, math, subprocess, tempfile, sys
HERE = os.path.dirname(os.path.abspath(__file__))
t = open(os.path.join(HERE, '..', 'index.html'), encoding='utf-8').read()
def seg(a, b): i = t.index(a); j = t.index(b, i); return t[i:j]
lib = ("const TRE=(a,b)=>a,fmt=n=>String(n),esc=s=>String(s),S={lang:'tr'},STLRHO=7850;\n"
       + seg('function stlRing(', '/* DIN 1025-1 IPN') + seg('const GL24=', '/* kesit özellikleri (cm birimleri)')
       + seg('const YON_HC=', '/* SVG çizimi için yay örnekleme') + "\nmodule.exports={hcProps,hcCheck,hcPath};\n")
d = tempfile.mkdtemp(); open(os.path.join(d, 'lib.js'), 'w').write(lib)
open(os.path.join(d, 'run.js'), 'w').write("""const L=require('./lib.js');const C=JSON.parse(require('fs').readFileSync(0,'utf8'));
console.log(JSON.stringify(C.map(c=>{const g=L.hcProps(c,c.ri),k=L.hcCheck(c);delete g.q;return {g,rows:k.rows.filter(x=>!x.h).map(x=>[x.k,x.ok]),en:k.en.filter(x=>!x.h).map(x=>[x.k,x.ok,x.tr]),sharp:k.sharp};})));""")
B = dict(p='C', h=89, b=41, c=11, d=0, a=20, e=5, s=8, f=30, t=1, ri=1.5, g='S350GD', fy=350, fu=420, el=16, u='dikme', il='İstanbul', yk=False, zn=275)
C = []
def case(**k): o = dict(B); o.update(k); C.append(o); return len(C) - 1
c0 = case()                                   # C 89×41×11 t1 r1.5
c1 = case(ri=0)                               # keskin köşe
c2 = case(p='Z', h=200, b=70, c=20, t=2, ri=3) # Z
c3 = case(p='Z', h=200, b=70, c=20, t=2, ri=0)
c4 = case(p='S', h=200, b=70, c=20, t=2, ri=3, a=40, e=15, s=20)
c5 = case(p='O', h=40, b=50, f=30, c=0, t=1, ri=2)
c6 = case(p='U', h=92, b=35, c=0, t=1, ri=1.5)
c7 = case(g='S550GD', fy=550, fu=560, el=0)    # fu/fy 1.018
c8 = case(g='DX51D', fy=0, fu=0, el=20)       # DX dikmede yasak
c9 = case(il='Ankara', zn=200)                # düşük korozyon 180
c10 = case(il='Ankara', zn=200, yk=True)      # su/toprak → 275
c11 = case(p='U', h=92, b=50, c=0, t=1, ri=1.5)   # b/t = 50 tam sınır: yerli '<' kalır, EN '≤' geçer
c12 = case(c=7)                               # c/b = 0.171 < 0.2 → dudak yok sayılır, b/t 41 < 50 sade başlık
c13 = case(u='asik', el=12, fy=230, fu=300, g='deney')  # normal sünek aşık, fy 230 ≥ 220
c14 = case(u='dikme', el=12)                  # taşıyıcı dikmede %12 yetmez
c15 = case(ri=6)                              # rp 6 > 5t → köşeler hesaba katılır
out = subprocess.run(['node', 'run.js'], cwd=d, input=json.dumps(C), capture_output=True, text=True)
if out.returncode: print(out.stderr); sys.exit(1)
R = json.loads(out.stdout); bad = 0
def chk(nm, a, b, tol=1e-9):
    global bad
    ok = (a == b) if not isinstance(b, float) else (a is not None and abs(a - b) <= tol * max(1, abs(b)))
    print(('GEÇTİ ' if ok else 'KALDI ') + nm, a, b)
    if not ok: bad += 1
# ---------- bağımsız el hesabı: dikdörtgen + çeyrek halka (kesin formüller) ----------
class Sec:
    def __init__(s): s.A = s.Sx = s.Sy = s.Ixx = s.Iyy = s.Ixy = 0.
    def rect(s, x0, x1, y0, y1):
        if x1 < x0: x0, x1 = x1, x0
        if y1 < y0: y0, y1 = y1, y0
        a = (x1 - x0) * (y1 - y0); s.A += a; s.Sx += a * (y0 + y1) / 2; s.Sy += a * (x0 + x1) / 2
        s.Ixx += (x1 - x0) * (y1 ** 3 - y0 ** 3) / 3; s.Iyy += (y1 - y0) * (x1 ** 3 - x0 ** 3) / 3; s.Ixy += (x1 ** 2 - x0 ** 2) * (y1 ** 2 - y0 ** 2) / 4
    def ring(s, cx, cy, r1, r2, a0, a1):          # halka dilimi, kutupsal integral (merkez cx,cy)
        a0, a1 = math.radians(a0), math.radians(a1); k2, k3, k4 = (r2**2-r1**2)/2, (r2**3-r1**3)/3, (r2**4-r1**4)/4
        A = k2 * (a1 - a0); X = k3 * (math.sin(a1) - math.sin(a0)); Y = k3 * (math.cos(a0) - math.cos(a1))
        XX = k4 * ((a1 - a0) / 2 + (math.sin(2*a1) - math.sin(2*a0)) / 4); YY = k4 * ((a1 - a0) / 2 - (math.sin(2*a1) - math.sin(2*a0)) / 4)
        XY = k4 * (math.sin(a1) ** 2 - math.sin(a0) ** 2) / 2
        s.A += A; s.Sy += X + cx * A; s.Sx += Y + cy * A
        s.Iyy += XX + 2 * cx * X + cx * cx * A; s.Ixx += YY + 2 * cy * Y + cy * cy * A; s.Ixy += XY + cx * Y + cy * X + cx * cy * A
    def res(s):
        cx, cy = s.Sy / s.A, s.Sx / s.A
        return dict(A=s.A / 100, xc=cx / 10, yc=cy / 10, Ix=(s.Ixx - s.A * cy * cy) / 1e4, Iy=(s.Iyy - s.A * cx * cx) / 1e4, Ixy=(s.Ixy - s.A * cx * cy) / 1e4)
def Csec(h, b, c, t, r):
    s = Sec(); R = r + t
    s.rect(0, t, R, h - R); s.rect(R, b - R, 0, t); s.rect(R, b - R, h - t, h); s.rect(b - t, b, R, c); s.rect(b - t, b, h - c, h - R)
    if r > 0:
        s.ring(R, R, r, R, 180, 270); s.ring(R, h - R, r, R, 90, 180); s.ring(b - R, R, r, R, 270, 360); s.ring(b - R, h - R, r, R, 0, 90)
    else:   # keskin: köşe kareleri
        s.rect(0, t, 0, t); s.rect(0, t, h - t, h); s.rect(b - t, b, 0, t); s.rect(b - t, b, h - t, h)
    return s.res()
def Zsec(h, b, c, t, r):   # gövde x 0..t, üst başlık sağa (dış b), alt başlık sola (dış t-b)
    s = Sec(); R = r + t; L = t - b
    s.rect(0, t, R, h - R); s.rect(R, b - R, h - t, h); s.rect(b - t, b, h - c, h - R)        # üst
    s.rect(L + R, t - R, 0, t); s.rect(L, L + t, R, c)                                     # alt (başlık t-R'ye kadar, gövde köşesi)
    if r > 0:
        s.ring(R, h - R, r, R, 90, 180); s.ring(b - R, h - R, r, R, 0, 90)                 # gövde-üst başlık (iç sağ-alt), üst başlık-dudak
        s.ring(t - R, R, r, R, 270, 360); s.ring(L + R, R, r, R, 180, 270)
    else:
        s.rect(0, t, h - t, h); s.rect(b - t, b, h - t, h); s.rect(0, t, 0, t); s.rect(L, L + t, 0, t)
    return s.res()
def cmp(nm, g, e, keys=('A', 'Ix', 'Iy', 'Ixy'), tol=1e-9):
    for k in keys: chk(nm + ' ' + k, g[k], float(e[k]), tol)
cmp('C r1.5', R[c0]['g'], Csec(89, 41, 11, 1, 1.5), ('A', 'xc', 'yc', 'Ix', 'Iy'))
cmp('C keskin', R[c1]['g'], Csec(89, 41, 11, 1, 0), ('A', 'xc', 'yc', 'Ix', 'Iy'))
z = Zsec(200, 70, 20, 2, 3); g = R[c2]['g']; cmp('Z r3', g, z, ('A', 'Ix', 'Iy', 'Ixy'))
cmp('Z keskin', R[c3]['g'], Zsec(200, 70, 20, 2, 0), ('A', 'Ix', 'Iy', 'Ixy'))
M, Rr = (z['Ix'] + z['Iy']) / 2, math.hypot((z['Ix'] - z['Iy']) / 2, z['Ixy'])
chk('Z I1', g['I1'], M + Rr); chk('Z I2', g['I2'], M - Rr)
chk('Z α', g['al'], math.degrees(.5 * math.atan2(-2 * z['Ixy'], z['Ix'] - z['Iy'])))
# A = t·açınım (eş merkezli yaylar) — Σ: düz parçalar + rm·θ
def girth(P, t, r):
    rm = r + t / 2; L = 0; n = len(P); tg = [0] * n
    for k in range(1, n - 1):
        u = (P[k][0]-P[k-1][0], P[k][1]-P[k-1][1]); v = (P[k+1][0]-P[k][0], P[k+1][1]-P[k][1])
        th = math.acos(max(-1, min(1, (u[0]*v[0]+u[1]*v[1]) / (math.hypot(*u) * math.hypot(*v))))); tg[k] = rm * math.tan(th / 2); L += rm * th
    for k in range(n - 1): L += math.hypot(P[k+1][0]-P[k][0], P[k+1][1]-P[k][1]) - tg[k] - tg[k+1]
    return L
t2 = 2; x0 = t2/2; x1 = 70 - t2/2; P = [[x1, 180], [x1, 199], [x0, 199], [x0, 160], [x0+15, 140], [x0+15, 60], [x0, 40], [x0, 1], [x1, 1], [x1, 20]]
chk('Σ A = t·açınım', R[c4]['g']['A'], girth(P, 2, 3) * 2 / 100)
chk('Σ J = açınım·t³/3', R[c4]['g']['J'], girth(P, 2, 3) * 8 / 3 / 1e4)
chk('Σ kg/m', R[c4]['g']['G'], girth(P, 2, 3) * 2 * 1e-6 * 7850)
P5 = [[1 - 30, .5], [.5, .5], [.5, 39.5], [49.5, 39.5], [49.5, .5], [50 - 1 + 30, .5]]
chk('Ω A = t·açınım', R[c5]['g']['A'], girth(P5, 1, 2) / 100)
chk('Ω xc simetri (b/2 + f - t)', R[c5]['g']['xc'], (50 / 2 + 30 - 1) / 10)
P6 = [[35, 91.5], [.5, 91.5], [.5, .5], [35, .5]]
chk('U A = t·açınım', R[c6]['g']['A'], girth(P6, 1, 1.5) / 100)
def ok(c, key, tab='rows'):
    for r in R[c][tab]:
        if key in r[0]: return r[1:]
    return None
chk('C varsayılan: yerli hata yok', [r[0] for r in R[c0]['rows'] if r[1] is False], [])
chk('rp 1.5 < 5 ve < 4.1 → keskin model', R[c0]['sharp'], True)
chk('rp 6 > 5t → gerçek geometri', R[c15]['sharp'], False)
chk('S550GD fu/fy 1.018 < 1.08', ok(c7, 'fu / fy')[0], False)
chk('S550GD fu/fy EN 1.10', ok(c7, 'fu / fy', 'en')[0], False)
chk('DX51D taşıyıcı dikmede yasak', ok(c8, 'Kalite')[0], False)
chk('İstanbul 275 ≥ 275', ok(c0, 'Galvaniz')[0], True)
chk('Ankara 200 ≥ 180', ok(c9, 'Galvaniz')[0], True)
chk('Ankara + su/toprak 200 < 275', ok(c10, 'Galvaniz')[0], False)
chk('U b/t = 50: yerli "<" kalır', ok(c11, 'Başlık b/t')[0], False)
chk('U b/t = 50: EN "≤" geçer, yerli kalır', ok(c11, 'Başlık b/t', 'en'), [True, False])
chk('c/b 0.171: uyarı', ok(c12, 'c/b')[0], 'w')
chk('c/b < 0.2: sade başlık 41 < 50', ok(c12, 'Başlık b/t (sade')[0], True)
chk('aşık normal sünek uzama %12', ok(c13, 'Kopma uzaması')[0], True)
chk('aşık fy 230 ≥ 220', ok(c13, 'fy')[0], True)
chk('dikme %12 < 16', ok(c14, 'Kopma uzaması')[0], False)
chk('C b/t 41 < 60 (basit dudak)', ok(c0, 'Başlık b/t (basit')[0], True)
chk('C dudak c/t 11 < 50', ok(c0, 'Dudak c/t')[0], True)
chk('C gövde h/t 89 < 500', ok(c0, 'Gövde h/t')[0], True)
print('HATA', bad) if bad else print('TÜMÜ GEÇTİ')
sys.exit(1 if bad else 0)
