# t233: kolon ayağı / taban levhası (Çelik Esaslar 2018 13.7–13.8 + YABANCI AISC DG1) — stlBase sonuçları bağımsız el hesabıyla karşılaştırılır.
# Tarayıcı gerekmez: index.html içinden YON_CE + birleşim tabloları + taban levhası kodu çıkarılır, node ile çalıştırılır.
import os, json, math, subprocess, tempfile, sys
HERE = os.path.dirname(os.path.abspath(__file__))
P = os.path.join(HERE, '..', 'index.html')
if not os.path.exists(P): P = '/home/claude/sayfalarim/pergel/index.html'
t = open(P, encoding='utf-8').read()
i = t.index('const YON_CE={'); j = t.index('/* El Darwish', i)
k = t.index('const YON_CEB={'); l = t.index('function stcHole(', k)
m = t.index('/* ===== KOLON AYAĞI'); n = t.index('function stlBpCard(', m)
lib = 'const TRE=(a,b)=>a,fmt=v=>String(v),stlGet=()=>null;\n' + t[i:j] + '\n' + t[k:l] + '\n' + t[m:n] + '\nmodule.exports={stlBase};\n'
d = tempfile.mkdtemp()
open(os.path.join(d, 'lib.js'), 'w').write(lib)
open(os.path.join(d, 'run.js'), 'w').write("""const {stlBase}=require('./lib.js');const C=JSON.parse(require('fs').readFileSync(0,'utf8'));
console.log(JSON.stringify(C.map(c=>{const r=stlBase(c);return r.err?{err:r.err}:{g:r.g,ok:r.ok,mode:r.mode,fails:r.rows.filter(x=>x.ok===false).map(x=>x.k)};})));""")
HE = dict(t='I', d=300, bf=300, tf=19)
BASE = dict(yon='ydkt', kl='S275', sec=HE, B=450, N=500, tp=40, fck=25, B2=700, N2=700, P=0, M=0, V=0, ar='S235', d=24, na=4, nt=2, ea=50, ce=150, hef=400, kes='yok', k2=0)
C = []
def case(**kw): o = dict(BASE); o.update(kw); C.append(o); return len(C) - 1
c1 = case(P=2000)
c2 = case(yon='gkt', P=1300)
c3 = case(B2=2000, N2=2000, P=2000)
c4 = case(P=1500, M=150)
c5 = case(P=500, M=200, V=60, kes='ank')
c6 = case(B=300, N=320, B2=0, N2=0, P=500, M=400)
c7 = case(P=-200, ar='S355', hef=400)
c8 = case(P=-50, d=20, hef=250, ce=100, na=2)
c9 = case(P=500, d=20, na=2, k2=1, hef=300, ce=120)
c10 = case(sec=dict(t='Kutu', d=200, bf=200, tf=10), B=350, N=350, P=1200)
c11 = case(tp=50, P=2000)
c12 = case(P=500, M=200, ar='8.8', yon='gkt')
c13 = case(P=2000, B2=400, N2=800)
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
sq = math.sqrt
# --- el hesabı (bağımsız) ---
def bearing(B, N, fck, B2, N2, yd=True):
    A1 = B * N; B2 = B2 or B; N2 = N2 or N; kk = max(1, min(B2 / B, N2 / N)); A2 = kk * kk * A1; r = sq(A2 / A1)
    Pp = min(.85 * fck * A1 * r, 1.7 * fck * A1) / 1000; fc = .65 if yd else 1 / 2.31
    return A1, A2, Pp, fc * Pp, fc * min(.85 * fck * r, 1.7 * fck) * B
def tconc(P, B, N, d, bf, Pr, Fy, yd=True, I=True):
    fb = .9 if yd else 1 / 1.67; A1 = B * N; fp = P * 1000 / A1
    m = (N - .95 * d) / 2; n = (B - (.8 if I else .95) * bf) / 2; ln = 0
    if I:
        X = min(1, 4 * d * bf / (d + bf) ** 2 * P / Pr); lam = min(1, 2 * sq(X) / (1 + sq(max(0, 1 - X)))); ln = lam * sq(d * bf) / 4
    l = max(m, n, ln); l0 = max((N - d) / 2, (B - bf) / 2)
    return l * sq(2 * fp / (fb * Fy)), l0 * sq(2 * fp / (fb * Fy)), m, n, ln
# 1: eksenel YDKT  — k = min(700/450, 700/500) = 1,4 → √(A2/A1) = 1,4
A1, A2, Pp, Pr, qm = bearing(450, 500, 25, 700, 700)
chk('c1 A2 = 1,96·A1', G(c1, 'A2'), 1.96 * 225000.)
chk('c1 Pp = 0,85·25·225000·1,4', G(c1, 'Pp'), .85 * 25 * 225000 * 1.4 / 1000)
chk('c1 φcPp', G(c1, 'Pr'), .65 * .85 * 25 * 225000 * 1.4 / 1000)
tF, tD, mm, nn, ln = tconc(2000, 450, 500, 300, 300, Pr, 275)
chk('c1 m = (500 − 0,95·300)/2', G(c1, 'm'), 107.5); chk('c1 n = (450 − 0,8·300)/2', G(c1, 'n'), 105.)
chk("c1 λn'", G(c1, 'ln'), ln); chk('c1 t (DG1, YABANCI)', G(c1, 'tF'), tF); chk('c1 t (yerli kuralsız)', G(c1, 'tD'), tD)
chk('c1 geçti (t = 40)', R[c1]['ok'], True)
# DG1 katsayıları: yuvarlanmış 1,5 ile bizim kesin √(2/0,9) farkı < %0,7
chk('c1 DG1 1,5 katsayısıyla fark < %0,7', abs(tF - 107.5 * 1.5 * sq(2000e3 / 225000 / 275)) / tF < .007, True)
# 2: GKT
A1, A2, Pp, Pr2, qm2 = bearing(450, 500, 25, 700, 700, False)
chk('c2 Pp/Ωc', G(c2, 'Pr'), Pp / 2.31)
tF2, tD2, *_ = tconc(1300, 450, 500, 300, 300, Pr2, 275, False)
chk('c2 t (GKT, YABANCI)', G(c2, 'tF'), tF2); chk('c2 t (GKT, yerli)', G(c2, 'tD'), tD2)
# 3: üst sınır 1,7 fck A1
chk('c3 Pp = 1,7·fck·A1', G(c3, 'Pp'), 1.7 * 25 * 225000 / 1000)
# 4: küçük dışmerkezlik
A1, A2, Pp, Pr, qm = bearing(450, 500, 25, 700, 700)
e = 150e3 / 1500; ecr = 250 - 1500e3 / (2 * qm); chk('c4 e', G(c4, 'e'), e); chk('c4 ecrit', G(c4, 'ecr'), ecr)
Y = 500 - 2 * e; fp = 1500e3 / (450 * Y); lm = max(107.5, 105.)
tq = lambda l, f, Y: l * sq(2 * f / (.9 * 275)) if Y >= l else sq(4 * f * Y * (l - Y / 2) / (.9 * 275))
chk('c4 Y = N − 2e', G(c4, 'Y'), Y); chk('c4 fp', G(c4, 'fp'), fp); chk('c4 t YABANCI', G(c4, 'tF'), tq(lm, fp, Y)); chk('c4 t yerli', G(c4, 'tD'), tq(100., fp, Y))
chk('c4 mod küçük', R[c4]['mode'], 'kucuk')
# 5: büyük dışmerkezlik + ankraj çekme/kesme ortak etki
e = 400.; f = 250 - 50; a = f + 250; Y = a - sq(a * a - 2 * 500e3 * (e + f) / qm); T = (qm * Y - 500e3) / 1000
chk('c5 mod büyük', R[c5]['mode'], 'buyuk'); chk('c5 Y', G(c5, 'Y'), Y); chk('c5 Tu toplam', G(c5, 'T'), T)
chk('c5 denge: qmax·Y = P + T', (qm * Y) / 1000, 500 + G(c5, 'T'))
chk('c5 moment dengesi (levha merkezine göre)', qm * Y * (250 - Y / 2) / 1e6 + G(c5, 'T') * f / 1000, 200., 1e-9)
fpm = qm / 450; x = f - 150 + 9.5; tc = tq(lm, fpm, Y); tt = sq(4 * T * 1000 * x / (.9 * 275 * 450))
chk('c5 x = f − d/2 + tf/2', G(c5, 'x'), x); chk('c5 t basınç tarafı', G(c5, 'tc'), tc); chk('c5 t çekme tarafı', G(c5, 'tt'), tt); chk('c5 t YABANCI = max', G(c5, 'tF'), max(tc, tt))
tc0 = tq(100., fpm, Y); tt0 = sq(4 * T * 1000 * (f - 150) / (.9 * 275 * 450)); chk('c5 t yerli', G(c5, 'tD'), max(tc0, tt0))
Ab = math.pi * 24 ** 2 / 4; Fnt = .75 * 360; Fnv = .45 * 360
chk('c5 Fnt = 0,75Fu', G(c5, 'Fnt'), Fnt); chk('c5 Fnv = 0,45Fu', G(c5, 'Fnv'), Fnv); chk('c5 Tu/çubuk', G(c5, 'Tu'), T / 2)
chk('c5 φRnv', G(c5, 'rv'), .75 * Fnv * Ab / 1000)
frv = 60e3 / 4 / Ab; Fp = min(Fnt, 1.3 * Fnt - Fnt / (.75 * Fnv) * frv); chk("c5 F'nt", G(c5, 'Fp'), Fp)
# 6: levha küçük → çözüm yok
chk('c6 çözüm yok → kaldı', (R[c6]['mode'], R[c6]['ok']), ('yok', False))
# 7: kalkma
chk('c7 Tu/çubuk = 200/4', G(c7, 'Tu'), 50.); chk('c7 Fnt S355 = 0,75·510', G(c7, 'Fnt'), .75 * 510)
chk('c7 çubuk geçti (Tu 50 < φFntAb ' + str(round(.75 * .75 * 510 * Ab / 1000, 1)) + '); yalnız YABANCI beton konisi satırları kaldı (dar eleman, el hesabı t248)', R[c7]['fails'], ['YABANCI STANDART — TS EN 1992-4: grup çekmesi / NRd,c', 'YABANCI STANDART — ACI 318-19: grup çekmesi / φNcbg'])
# 8: kurallar (çekmede d ≥ 22, he ≥ 15d, kenar ≥ 6d, en az 4 çubuk)
f8 = R[c8]['fails']; chk('c8 dört kural kaldı', len([s for s in f8 if s.startswith(('d ≥', 'Etkin', 'Beton', 'Çubuk sayısı'))]), 4)
# 9: çekme yok, d = 20, he = 300, 2 çubuk (Şekil 13.10), kenar 120 = 6d → geçer
chk('c9 kurallar geçti', R[c9]['fails'], [])
# 10: kutu kolon (λn' yok, 0,95/0,95)
A1, A2, Pp, Pr, qm = bearing(350, 350, 25, 700, 700)
tF, tD, mm, nn, ln = tconc(1200, 350, 350, 200, 200, Pr, 275, True, False)
chk('c10 m = n = (350 − 0,95·200)/2', (G(c10, 'm'), G(c10, 'n')), (80., 80.)); chk('c10 t YABANCI', G(c10, 'tF'), tF); chk("c10 λn' = 0", G(c10, 'ln'), 0)
# 11: t > 40 → Fy 255
chk('c11 Fy (40 < t ≤ 80) = 255', G(c11, 'Fy'), 255)
# 12: 8.8 sınıfı ankraj, GKT
chk('c12 Fnt (Tablo 13.7, 8.8) = 600', G(c12, 'Fnt'), 600)
A1, A2, Pp, Pr, qm = bearing(450, 500, 25, 700, 700, False)
Y = a - sq(a * a - 2 * 500e3 * (400 + f) / qm); chk('c12 GKT Y', G(c12, 'Y'), Y)
# 13: beton dikdörtgen değil: k = min(400/450, 800/500) → 1 (A2 = A1)
chk('c13 A2 = A1 (beton levhadan dar)', G(c13, 'A2'), 225000.)
print('TOPLAM', 'GEÇTİ' if bad == 0 else 'KALDI (' + str(bad) + ')'); sys.exit(1 if bad else 0)
