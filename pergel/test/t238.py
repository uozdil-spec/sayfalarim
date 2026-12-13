# t238: Hafif çelik 3. adım — birleşimler (Bölüm 8: 8.2 vida, 8.3 bulon, 8.4 kırılma) + EN 1993-1-8 bulon karşılaştırması.
# Bağımsız Python el hesabı: Pns1–3 ve t2/t1 ara değeri, Pnov/Pnot (dw ≤ 13), Tablo 8.1 delik, Tablo 8.2 C (baskı hatası düzeltmesi),
# Tablo 8.3 mf, Tablo 8.4 Fnt/Fnv, F'nt, Anv/An/Usl (Tablo 8.5 durum 3), blok kırılma (Çelik Esaslar 13.19), EN Fv,Rd/Ft,Rd/etkileşim.
import os, json, math, subprocess, tempfile, sys
HERE = os.path.dirname(os.path.abspath(__file__))
t = open(os.path.join(HERE, '..', 'index.html'), encoding='utf-8').read()
def seg(a, b): i = t.index(a); j = t.index(b, i); return t[i:j]
lib = ("const TRE=(a,b)=>a,fmt=n=>String(n),esc=s=>String(s),S={lang:'tr'},STLRHO=7850,YON_CE={E:200000,G:77200};\n"
       + seg('function stlRing(', '/* DIN 1025-1 IPN') + seg('const GL24=', '/* kesit özellikleri (cm birimleri)')
       + seg('const YON_HC=', '/* SVG çizimi için yay örnekleme') + seg('function hcRows(', 'function hcHtml(') + "\nmodule.exports={hcProps,hcConn,hcJHtml,HC0};\n")
d = tempfile.mkdtemp(); open(os.path.join(d, 'lib.js'), 'w').write(lib)
open(os.path.join(d, 'run.js'), 'w').write("""const L=require('./lib.js');const C=JSON.parse(require('fs').readFileSync(0,'utf8'));
console.log(JSON.stringify(C.map(c0=>{const c=Object.assign({},L.HC0,c0),x=L.hcConn(c),h=L.hcJHtml(c),p=L.hcProps(c,0);const r=Object.assign({},x);delete r.rows;delete r.en;
 return {x:r,A:p.A,xc:p.xc,rows:(x.rows||[]).filter(q=>!q.h).map(q=>[q.k,q.v,q.ok]),en:(x.en||[]).map(q=>[q.k,q.tr==null?null:q.tr,q.en==null?null:q.en]),html:h.length,
  gecti:h.includes('GEÇTİ'),kaldi:h.includes('KALDI'),eksik:h.includes('EKSİK'),yab:h.includes('YABANCI STANDART'),dis:h.includes('8.1')};})));""")
B = dict(p='C', h=89, b=41, c=11, d=0, t=1, ri=1.5, g='S350GD', fy=350, fu=420, jt='vida', jd=4.8, jw=8, j1=0, j2=0, ju1=0, ju2=0,
         jr=2, jl=1, js=20, jg=20, je1=15, je2=15, jss=0, jst=0, jk='8.8', jh='std', jm='tek', jU='govde', jb='ic', jV=0, jT=0)
C = []
def case(**k): o = dict(B); o.update(k); C.append(o); return len(C) - 1
cV1 = case(jV=2, jT=.5)
cV2 = case(j1=.8, j2=1.6, ju1=360, ju2=420, jd=5.5, jw=15, jT=1)
cV3 = case(js=10, jss=3, jst=4, jV=1)
cB1 = case(jt='bulon', jd=12, js=40, je1=20, je2=20, jV=10, jT=3)
cB2 = case(jt='bulon', jd=10, jk='4.6', jh='kisa', jm='cift', j1=.8, j2=1.5, ju1=360, ju2=420, jl=2, js=40, jg=40, je1=20, je2=20, jU='tum', jV=4)
cB3 = case(jt='bulon', jd=12, j1=4, j2=4)
cB4 = case(jt='bulon', jd=12, jh='uzun')
cB5 = case(jt='bulon', jd=12, jh='buyuk', js=40, je1=20, je2=20, jV=1)
cZ = case(p='Z', h=200, b=70, c=20, t=2, ri=3, jV=1)
cN = case(jt='yok')
cR1 = case(jr=1, jV=1)
cE = case(jt='bulon', jd=12, js=40, je1=20, je2=20, jb='kenar', jV=10)
cD24 = case(jt='bulon', jd=24, j1=3, j2=3, t=3, h=200, b=80, c=25, js=80, je1=40, je2=40)
cF = case(jt='bulon', jd=12, js=40, je1=20, je2=20, jV=200)
out = subprocess.run(['node', 'run.js'], cwd=d, input=json.dumps(C), capture_output=True, text=True)
if out.returncode: print(out.stderr); sys.exit(1)
R = json.loads(out.stdout); bad = 0
def chk(nm, a, b, tol=1e-9):
    global bad
    ok = a is not None and b is not None and abs(a - b) <= tol * max(1, abs(b))
    if not ok: bad += 1
    print(('OK  ' if ok else 'HATA'), nm, a, b)
def yes(nm, c):
    global bad
    if not c: bad += 1
    print(('OK  ' if c else 'HATA'), nm)
def row(i, k):
    for r in R[i]['rows']:
        if r[0].startswith(k): return r
    return None
X = lambda i: R[i]['x']
# --- kesit (keskin köşe, dikdörtgenlerle kesin): C 89×41×11 t1
A = 89 * 1 + 2 * 40 * 1 + 2 * 10 * 1
xc = (89 * .5 + 2 * 40 * 21 + 2 * 10 * 40.5) / A
chk('A mm²', R[cV1]['A'] * 100, A); chk('xc mm', R[cV1]['xc'] * 10, xc)
# --- vida 1: t1 = t2 = 1, Fu 420, dv 4.8
P1 = 4.2 * math.sqrt(1 * 4.8) * 420; P2 = 2.7 * 1 * 4.8 * 420
chk('Pns1', X(cV1)['P1'], P1); chk('Pns2', X(cV1)['P2'], P2); chk('Pns (t2/t1 = 1 → min)', X(cV1)['Pns'], min(P1, P2))
chk('n·φPns', X(cV1)['cv'], 2 * .55 * min(P1, P2))
chk('Pnov', X(cV1)['Pov'], 1.5 * 1 * 8 * 420); chk('Pnot', X(cV1)['Pot'], .85 * 1 * 4.8 * 420)
chk('n·φ·min(Pnov,Pnot)', X(cV1)['ct'], 2 * .55 * min(1.5 * 8 * 420, .85 * 4.8 * 420))
Lv = 15 + 20; Anv = 2 * (Lv - 1.5 * 4.8) * 1
chk('Anv', X(cV1)['Anv'], Anv); chk('φ kesme kırılması (0,5)', X(cV1)['rv'], .5 * .6 * 420 * Anv)
An = A - 4.8; Usl = 1 / (1.1 + 41 / (89 + 82) + xc / 20)
chk('An', X(cV1)['An'], An); chk('Usl durum 3', X(cV1)['Usl'], Usl); chk('φ net kesit', X(cV1)['rt'], .5 * 420 * Usl * An)
chk('blok (iç, tek hat)', X(cV1)['rb'], .5 * min(.6 * 420 * Anv, .6 * 350 * 2 * Lv))
yes('vida 1: EKSİK (Pnss/Pnts yok, ortak etki yönetmelikte yok), KALDI yok', R[cV1]['eksik'] and not R[cV1]['kaldi'])
yes('vida: yabancı standart notu + 8.1 dışmerkezlik notu', R[cV1]['yab'] and R[cV1]['dis'])
# --- vida 2: t2/t1 = 2 ara değer, dw 15 > 13
t1, t2, F1, F2, dv = .8, 1.6, 360, 420, 5.5
q1 = 4.2 * math.sqrt(t2 ** 3 * dv) * F2; q2 = 2.7 * t1 * dv * F1; q3 = 2.7 * t2 * dv * F2
a, b = min(q1, q2, q3), min(q2, q3); Pns = a + (b - a) * (2 - 1) / 1.5
chk('Pns ara değer t2/t1 = 2', X(cV2)['Pns'], Pns)
chk('Pnov dw → 13', X(cV2)['Pov'], 1.5 * t1 * 13 * F1); chk('Pnot tc = t2', X(cV2)['Pot'], .85 * t2 * dv * F2)
r = row(cV2, 'dw'); yes('dw 15 > 13 KALDI', r and r[2] is False and R[cV2]['kaldi'])
# --- vida 3: aralık 10 < 3·4.8, üretici değerleri
r = row(cV3, 'Vida aralığı s'); yes('s = 10 < 14,4 ✗', r and r[2] is False)
chk('φPnss · n', X(cV3)['cs'], 2 * .5 * 3000); chk('φPnts · n', X(cV3)['cts'], 2 * .5 * 4000)
# --- bulon 1: M12 8.8 standart, tek kesme
d = 12; Ab = math.pi * d * d / 4; C2 = 4 - .1 * 12
chk('delik std M12 = 14', X(cB1)['aL'], 14); chk('C (d/t = 12)', X(cB1)['C1'], C2)
chk('Pnb', X(cB1)['Pnb'], C2 * 1 * 12 * 1 * 420); chk('n·φPnb', X(cB1)['cb'], 2 * .6 * C2 * 12 * 420)
chk('n·φPnv', X(cB1)['cv'], 2 * .75 * 360 * Ab); chk('n·φPnt', X(cB1)['ct'], 2 * .75 * 600 * Ab)
frv = 5000 / Ab; Fp = min(600, 1.3 * 600 - 600 / (.75 * 360) * frv)
chk('frv', X(cB1)['frv'], frv); chk("F'nt", X(cB1)['Fpnt'], Fp); chk("n·φP'nt", X(cB1)['cvt'], 2 * .75 * Fp * Ab)
FvRd = .6 * 800 * Ab / 1.25; As = math.pi / 4 * (12 - .9382 * 1.75) ** 2; FtRd = .9 * 800 * As / 1.25
chk('EN Fv,Rd', X(cB1)['FvRd'], FvRd); chk('EN As', X(cB1)['As'], As); chk('EN Ft,Rd', X(cB1)['FtRd'], FtRd)
chk('EN etkileşim', X(cB1)['rEN'], 5000 / FvRd + 1500 / (1.4 * FtRd))
Lv = 20 + 40; Anv = 2 * (Lv - 1.5 * 14)
chk('bulon Anv', X(cB1)['Anv'], Anv); chk('φ kesme kırılması (0,75)', X(cB1)['rv'], .75 * .6 * 420 * Anv)
Usl = 1 / (1.1 + 41 / 171 + xc / 40); chk('bulon net kesit', X(cB1)['rt'], .75 * 420 * Usl * (A - 14))
chk('bulon blok', X(cB1)['rb'], .75 * min(.6 * 420 * Anv, .6 * 350 * 2 * Lv))
yes('bulon 1 GEÇTİ', R[cB1]['gecti'])
# --- bulon 2: M10 4.6 kısa oval, çift kesme, 2 hat
chk('kısa oval yük yönü 11', X(cB2)['aL'], 11); chk('kısa oval dik 16', X(cB2)['aT'], 16)
c1 = 1 + 14 / (10 / .8); chk('C dış (d/t = 12,5) baskı hatası düzeltilmiş', X(cB2)['C1'], c1); chk('C iç (d/t < 7)', X(cB2)['C2'], 3)
Pnb = min(2 * c1 * .55 * 10 * .8 * 360, 3 * .90 * 10 * 1.5 * 420); chk('Pnb çift kesme', X(cB2)['Pnb'], Pnb)
Ab = math.pi * 25; chk('n·φPnv nsp = 2', X(cB2)['cv'], 4 * .75 * 2 * 180 * Ab)
chk('An 2 delik × 16', X(cB2)['An'], A - 2 * 16); chk('Usl tüm parçalar', X(cB2)['Usl'], 1)
Lv = 20 + 40; Anv = 2 * (Lv - 1.5 * 11); Ant = (40 - 16) * 1
chk('blok iç Ant', X(cB2)['Ant'], Ant); chk('blok', X(cB2)['rb'], .75 * min(.6 * 420 * Anv + 420 * Ant, .6 * 350 * 2 * Lv + 420 * Ant))
# --- uç durumlar
yes('t ≥ 4 → Çelik Esaslar', X(cB3).get('cyt') == 1 and 'cv' not in X(cB3))
yes('uzun oval dayanıma sayılmaz ✗', X(cB4).get('uz') == 1 and R[cB4]['kaldi'])
yes('büyük delik: mf yok → EKSİK, ezilme yok', 'Pnb' not in X(cB5) and R[cB5]['eksik'])
r = row(cB5, 'Delikler arası net s'); yes('büyük delik net aralık satırı (40 − 16 ≥ 24)', r and r[2] is True)
yes('Z yalnız gövde: Usl yok → EKSİK', X(cZ)['Usl'] is None and R[cZ]['eksik'])
yes('jt yok → kart yok', X(cN).get('none') == 1 and R[cN]['html'] == 0)
yes('tek sıra gövde: Usl EKSİK', X(cR1)['Usl'] is None and R[cR1]['eksik'])
Lv = 60; chk('kenar bloğu Agv', X(cE)['Agv'], Lv); chk('kenar bloğu Ant', X(cE)['Ant'], 20 - .5 * 14)
chk('kenar bloğu', X(cE)['rb'], .75 * min(.6 * 420 * (Lv - 1.5 * 14) + 420 * 13, .6 * 350 * Lv + 420 * 13))
chk('M24 std delik 27 (Tablo 8.1 özel satır)', X(cD24)['aL'], 27)
yes('aşırı yük KALDI', R[cF]['kaldi'])
print('HATA SAYISI', bad); sys.exit(1 if bad else 0)
