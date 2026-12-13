# t239: Hafif çelik 4. adım — paneller ve deprem (Esaslar 2026 Bölüm 6 + TBDY 2018 Bölüm 10).
# Bağımsız Python el hesabı: Tablo 10.5 satır seçimi, 10.3.2.3 (b)(c) iki yüz, 2ℓ/h azaltması, φ = 0,6 kapasite,
# TBDY 4.7 eşdeğer deprem yükü (T = 0,2 s, Ra, alt sınır, ΔFN, kat dağılımı), kapasite oranında dağıtım, D·vd·h dikme/ankraj,
# Tablo 10.3 alçı payı, çaprazlı panel φt·Ag·Fy·cosθ, net kesit 1,20, BYS 8 yükseklik sınırı.
import os, json, math, subprocess, tempfile, sys
HERE = os.path.dirname(os.path.abspath(__file__))
t = open(os.path.join(HERE, '..', 'index.html'), encoding='utf-8').read()
def seg(a, b): i = t.index(a); j = t.index(b, i); return t[i:j]
lib = ("const TRE=(a,b)=>a,fmt=n=>String(n),esc=s=>String(s),S={lang:'tr'},STLRHO=7850,YON_CE={E:200000,G:77200};\n"
       + seg('const DEP={', 'const ecMPa=') + seg('function depSp(', '/* slab load') + seg('const DTSY=', 'function feAxes(')
       + seg('function stlRing(', '/* DIN 1025-1 IPN') + seg('const GL24=', '/* kesit özellikleri (cm birimleri)')
       + seg('const YON_HC=', '/* SVG çizimi için yay örnekleme') + seg('function hcRows(', 'function hcHtml(') + "\nmodule.exports={hcPanel,hcPHtml,hcAxial,HC0};\n")
d = tempfile.mkdtemp(); open(os.path.join(d, 'lib.js'), 'w').write(lib)
open(os.path.join(d, 'run.js'), 'w').write("""const L=require('./lib.js');const C=JSON.parse(require('fs').readFileSync(0,'utf8'));
console.log(JSON.stringify(C.map(c0=>{const c=Object.assign({},L.HC0,c0),x=L.hcPanel(c),h=L.hcPHtml(c);let fP=null;try{const a=L.hcAxial(c);fP=a.err?null:a.fP/1000;}catch(e){}
 const r=Object.assign({},x);delete r.rows;delete r.en;
 return {x:r,fP,rows:(x.rows||[]).filter(q=>!q.h).map(q=>[q.k,q.v,q.ok,q.lim]),en:(x.en||[]).map(q=>[q.k,q.tr,q.en]),html:h.length,
  gecti:h.includes('GEÇTİ'),kaldi:h.includes('KALDI'),eksik:h.includes('EKSİK'),yab:h.includes('YABANCI STANDART')};})));""")
B = dict(p='C', h=89, b=41, c=11, d=0, t=1, ri=1.5, g='S350GD', fy=350, fu=420, el=16, u='dikme', Lx=2.7, Ly=1.35, Lz=1.35, Pu=0,
         wp='kap', wf1='osb', wa1='150/300', wf2='alci', wa2='200/300', wD=4.2, wH=2.7, wL='1.2 2.4 0.6', wCd=600, wTt=1,
         wSS=1.0, wS1=0.3, wZ='ZC', wBK=3, wN=1, wW='40', wHk=3, wKat=1, wVd=0, wEx=1, wPf=False)
C = []
def case(**k): o = dict(B); o.update(k); C.append(o); return len(C) - 1
cA = case()                                    # OSB + alçı, tek kat ELF
cB = case(wf2='osb', wa2='100/300', t=1.2, wa1='100/300')
cB2 = case(wf2='osb', wa2='150/300', t=1.2, wa1='100/300')   # aynı kaplama farklı aralık → (c), YORUM   # iki yüz aynı → toplam, t 1,2 → 1,1 satırı
cC = case(wf1='kontr', wa1='75/300')           # t 1,0: kontrplak 75/300 yok (t ≥ 1,1 gerekir)
cD = case(wf1='alci', wf2='yok')               # alçı tek başına → KALDI
cE = case(wf1='sac46', wf2='alci', wa2='100/300', wN=3, wW='40 40 30', wKat=1, wEx=1.1)  # 2·3,4=6,8 > 5,7 → alçı %50 > %40
cF = case(wp='cap', wB=100, wT=1, wDo=6, wNo=1, wL='1.2 2.4', wVd=20, wEx=1.05, Pu=3)     # çaprazlı, Vd girildi
cG = case(wN=3, wW='50 50 40', wKat=2, wHk=3, wSS=0.4, wS1=0.1, wZ='ZB')             # 3 kat, 2. kat kesmesi, DTS 3 → 10,5 m
cH = case(t=1.4, wD=4.8, wa1='50/100', wf2='yok', wVd=30, wEx=1.2, wN=4, wHk=3)       # OSB 1,4 satırı, HN 12 > 10,5
cI = case(wp='yok')
cJ = case(wL='0.25 3.0')                       # 0,25 m panel dışarıda
out = subprocess.run(['node', 'run.js'], cwd=d, input=json.dumps(C), capture_output=True, text=True)
if out.returncode: print(out.stderr); sys.exit(1)
R = json.loads(out.stdout); bad = 0; n = 0
def chk(nm, a, b, tol=1e-6):
    global bad, n
    n += 1; ok = a is not None and b is not None and abs(a - b) <= tol * max(1, abs(b))
    if not ok: bad += 1; print('HATA', nm, a, b)
def yes(nm, c):
    global bad, n
    n += 1
    if not c: bad += 1; print('HATA', nm)
def row(i, k): return next((r for r in R[i]['rows'] if r[0].startswith(k)), None)
# --- el hesabı yardımcıları (TBDY 4.7, DEP tabloları) ---
SSk = [.25, .5, .75, 1, 1.25, 1.5]; S1k = [.1, .2, .3, .4, .5, .6]
Fs = dict(ZB=[.9]*6, ZC=[1.3, 1.3, 1.2, 1.2, 1.2, 1.2]); F1 = dict(ZB=[.8]*6, ZC=[1.5, 1.5, 1.5, 1.5, 1.5, 1.4])
def li(xs, ys, x):
    if x <= xs[0]: return ys[0]
    for i in range(1, len(xs)):
        if x <= xs[i]: return ys[i-1] + (ys[i]-ys[i-1])*(x-xs[i-1])/(xs[i]-xs[i-1])
    return ys[-1]
def elf(ss, s1, zs, R_, D_, W, Hk, kat):
    SDS = ss*li(SSk, Fs[zs], ss); SD1 = s1*li(S1k, F1[zs], s1); TA = .2*SD1/SDS; TB = SD1/SDS; T = .2
    Sae = (.4+.6*T/TA)*SDS if T < TA else SDS if T <= TB else SD1/T
    Ra = R_ if T > TB else D_ + (R_ - D_)*T/TB
    Wt = sum(W); N = len(W); Vt = max(Wt*Sae/Ra, .04*Wt*SDS); dF = .0075*N*Vt
    H = [(i+1)*Hk for i in range(N)]; sWH = sum(w*h for w, h in zip(W, H))
    F = [(Vt-dF)*w*h/sWH + (dF if i == N-1 else 0) for i, (w, h) in enumerate(zip(W, H))]
    return sum(F[kat-1:]), SDS
# A: OSB 150/300 t 1,0 → 0,9 satırı 10,2; alçı 2,7 → max(5,4; 10,2) = 10,2, pay 0 → D1 R4
vc = 10.2; h = 2.7; Ls = [1.2, 2.4, .6]
fr = [2*l/h if h/l > 2 else 1 for l in Ls]; okL = [l >= .3 and h/l <= 4 for l in Ls]
cap = [.6*vc*f*l if o else 0 for f, l, o in zip(fr, Ls, okL)]; Vc = sum(cap)
Vd, SDS = elf(1.0, .3, 'ZC', 4, 2, [40], 3, 1)
x = R[cA]['x']; chk('A vc', x['vc'], vc); chk('A Vc', x['Vc'], Vc); chk('A Vd', x['Vd'], Vd); yes('A D1', x['cls'] == 'D1' and x['Rs'] == 4)
vd = max(Vd*c/Vc/l for c, l, o in zip(cap, Ls, okL) if o); chk('A vmax', x['vmax'], vd); chk('A C=D·vd·h', x['C'], 2*vd*h)
yes('A panel 3 dışarıda', row(cA, 'Panel 3')[2] == 'w'); yes('A dışmerkezlik uyarısı', row(cA, 'Dışmerkezlik')[2] == 'w'); yes('A dikme yetmiyor → KALDI', row(cA, 'Kenar dikme basıncı')[2] is False and R[cA]['kaldi'] and abs(R[cA]['x']['fP']*1 - R[cA]['x']['fP']) < 1)
yes('A kuşak yok (2700/89 < 50)', row(cA, 'Kuşak')[2] is None); yes('A yabancı 2ℓ/h', R[cA]['yab'] and abs(R[cA]['en'][0][1]-R[cA]['en'][0][2]) < 1e-12)
chk('A dikme basıncı = C (Pu yok)', x['Ctot'], 2*vd*h); yes('A fP eksenel karttan', x['fP'] is not None and abs(x['fP']-R[cA]['fP']) < 1e-9)
# B: iki yüz OSB 100/300, t 1,2 → 1,1 satırı 18,0 → 36,0
yes('B 1,1 satırı', R[cB]['x'].get('vc') == 36.0)
yes('B2 (c): max(2·12, 18) = 24', R[cB2]['x'].get('vc') == 24.0)
# C: kontrplak 75/300 t 1,0 → değer yok, KALDI
yes('C kontrplak 75/300 yok', row(cC, '1. yüz')[2] is False and R[cC]['kaldi'])
# D: alçı tek başına
yes('D alçı tek başına KALDI', row(cD, 'Alçı levha tek')[2] is False and R[cD]['x']['cls'] == 'D2')
# E: 0,46 sac 5,7, alçı 100/300 3,4 → 6,8; pay %50; 3 katlı 1. kat sınır %40 → KALDI; sınıf D2 R3
yes('E vc 6,8', abs(R[cE]['x']['vc']-6.8) < 1e-12); yes('E pay', R[cE]['x']['sh'] == .5 and row(cE, 'Alçı levha payı')[2] is False)
Vd, _ = elf(1.0, .3, 'ZC', 3, 2, [40, 40, 30], 3, 1); chk('E Vd (R3, ×1,1)', R[cE]['x']['Vd'], Vd*1.1); yes('E D2', R[cE]['x']['Rs'] == 3)
# F: çaprazlı, 100×1, S350 → Pn = 0,9·100·350 = 31,5 kN; cosθ = ℓ/√(h²+ℓ²)
Pn = .9*100*1*350/1000; capF = [Pn*l/math.hypot(h, l) for l in [1.2, 2.4]]; VcF = sum(capF); VdF = 20*1.05
chk('F Vc', R[cF]['x']['Vc'], VcF); chk('F Vd', R[cF]['x']['Vd'], VdF)
vdF = max(VdF*c/VcF/l for c, l in zip(capF, [1.2, 2.4])); chk('F C', R[cF]['x']['C'], 2*vdF*h); chk('F Ctot = Pu + C', R[cF]['x']['Ctot'], 3+2*vdF*h)
yes('F net kesit (94·420 = 39,48 ≥ 42 → KALDI)', row(cF, 'Net kesit')[2] is False)
# G: 3 kat ZB SS .4 S1 .1 → SDS .36 → DTS 3 → HN 9 ≤ 10,5; 2. kat kesmesi
Vd, SDS = elf(.4, .1, 'ZB', 4, 2, [50, 50, 40], 3, 2); chk('G Vd 2. kat', R[cG]['x']['Vd'], Vd); yes('G BYS 8 HN 9 ≤ 10,5', row(cG, 'Bina yüksekliği')[2] is True)
# H: OSB t 1,4 + vida 4,8 → 1,4 satırı 50/100 = 45,0; HN 12 → sınır 0,90 ve BYS uyarısı
yes('H 45 kN/m', R[cH]['x']['vc'] == 45.0); yes('H HN 12 > 10,5 KALDI', row(cH, 'Bina yüksekliği')[2] is False)
yes('H 0,90 sınırı', '0,90' in (row(cH, 'Kenar dikme basıncı') or ['', '', '', ''])[3])
H4 = R[cH]['x']; yes('H dikme sınırı 0,90·φPn', H4['fP'] is not None)
# I: panel yok
yes('I yok', R[cI]['x'].get('none') == 1 and R[cI]['html'] == 0)
# J: 0,25 m panel dışarıda; yalnız 3,0 m
Vd, _ = elf(1.0, .3, 'ZC', 4, 2, [40], 3, 1); chk('J Vc', R[cJ]['x']['Vc'], .6*10.2*3.0); yes('J ilk panel dışarıda', row(cJ, 'Panel 1')[2] == 'w')
print(('TAMAM' if not bad else 'HATA') + f' t239: {n - bad}/{n}')
sys.exit(1 if bad else 0)
