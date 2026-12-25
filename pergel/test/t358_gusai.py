# t358: düğüm levhası – kolon/kiriş kaynağı AISC 341-22 F2.6c.4 ile boyutlanır (25.12.2026). Bağımsız el hesabı.
import os, json, subprocess, tempfile, sys, math
HERE = os.path.dirname(os.path.abspath(__file__))
t = open(os.path.join(HERE, '..', 'index.html'), encoding='utf-8').read()
i = t.index('const STLD={'); j = t.index('function showYigma(')
k = t.index('const YON_GUS='); l = t.index('/* düğüm verisi: çaprazın bir ucu')
lib = ("const DEP={sys:{}},DEP2={Ct:{}};const TRE=(a,b)=>a,fmt=n=>String(n),esc=s=>String(s),S={lang:'tr'},doc={entities:[]},el=()=>({}),$=()=>null;\n"
       + t[i:j] + "\nconst c5=v=>Math.ceil(v/5-1e-9)*5;\n" + t[k:l] + "\nmodule.exports={stGusCalc,stGusAi,stGusDesign,YON_GUS,YON_CEB,YON_CE,YON_T9};\n")
d = tempfile.mkdtemp(); open(os.path.join(d, 'lib.js'), 'w').write(lib)
open(os.path.join(d, 'run.js'), 'w').write(r"""const L=require('./lib.js');const C=JSON.parse(require('fs').readFileSync(0,'utf8'));
const out=C.map(c=>{if(c.des){const D=L.stGusDesign(c.des);return D?{tg:D.tg,aw:D.aw,ai:D.ai,ok:D.r.ok,u:D.r.u,o:D.o,rows:D.r.rows.map(x=>x.h?['§'+x.h,null,null,null,0]:[x.k,x.v,x.ok==null?null:x.ok,x.u,x.wi||0,x.d||''])}:null;}
  const r=L.stGusCalc(c);return {ok:r.ok,u:r.u,Tu:r.Tu,Cu:r.Cu,rows:r.rows.map(x=>x.h?['§'+x.h,null,null,null,0]:[x.k,x.v,x.ok==null?null:x.ok,x.u,x.wi||0,x.d||''])};});
console.log(JSON.stringify({out,FE:L.YON_CEB.fe[L.YON_GUS.fe],fw:L.YON_CEB.fi.w,Fy:L.YON_CE.kal[L.YON_GUS.kl][0][0],Ry:L.YON_T9.ry[L.YON_GUS.kl][0],ai:L.YON_GUS.ai}));""")
# tipik uç düğümü (örnek binadaki gibi): Boru 114.3x4? çapraz düğüm; ölçüler mm
N = dict(n='Boru 168.3x6.3', ck={'kl':'S275','L':5.2,'K':1}, ch=0.76, cv=0.65, eb=150, ec=150, g=20, sup='kf')
base = dict(kind='uc', n=N['n'], ck=N['ck'], tg=12, Lw=220, aw=5, Bp=380, ch=.76, cv=.65, eb=150, ec=150, g=20, Lb=420, Lc=380, c2=24, L=[24, 300, 320], sup='kf')
C = []
for ai in [5, 6, 7, 8]:
    o = dict(base); o['ai'] = ai; C.append(o)
C.append(dict(des=N))
N2 = dict(N); N2['sup'] = 'taban'; N2['g'] = 0; C.append(dict(des=N2))
N3 = dict(N); N3['n'] = 'Boru 219.1x10'; C.append(dict(des=N3))
out = subprocess.run(['node', 'run.js'], cwd=d, input=json.dumps(C), capture_output=True, text=True)
if out.returncode: print(out.stderr[-3000:]); sys.exit(1)
J = json.loads(out.stdout); R = J['out']; FE, fw, Fy, Ry = J['FE'], J['fw'], J['Fy'], J['Ry']; bad = 0
def chk(nm, a, b, tol=1e-6):
    global bad
    ok = (a == b) if not isinstance(b, float) or isinstance(b, bool) else (a is not None and abs(a - b) <= tol*max(1, abs(b)))
    print(('GEÇTİ ' if ok else 'KALDI ') + nm, a, b)
    if not ok: bad += 1
def rows(r, key): return [x for x in r['rows'] if x[0].startswith(key)]
for n, ai in enumerate([5, 6, 7, 8]):
    r = R[n]; A = rows(r, 'YABANCI STANDART — AISC 341-22 F2.6c.4')
    chk(f'a{ai}: iki F2.6c.4 satırı (kolon, kiriş)', len(A), 2)
    for x, L in zip(A, [base['Lc'], base['Lb']]):
        Le = L - 2*ai; dem = .6*Ry*Fy*base['tg']*L; cap = 2*fw*.6*FE*ai*Le
        chk(f'a{ai} L{L}: oran = 0,6RyFytp·L / 2φ0,6FE·a·Le', x[1], dem/cap, 1e-9)
        chk(f'a{ai} L{L}: oran satırı belirleyici (ok)', x[2], dem/cap <= 1+1e-9)
        chk(f'a{ai} L{L}: kaynak satırı işaretli', x[4], 1)
    Y = rows(r, 'YERLİ: ')
    chk(f'a{ai}: yerli kaynak satırları yerinde', len(Y), 2)
    S = rows(r, 'Kolon kaynak kalınlığı') + rows(r, 'Kiriş kaynak kalınlığı')
    chk(f'a{ai}: yerli/yabancı gereken a satırları', len(S), 2)
    # AISC gereken a: 0,6RyFytp L = 2 φ 0,6 FE a (L − 2a)  →  ikinci derece
    for x, L in zip(S, [base['Lc'], base['Lb']]):
        q = .6*Ry*Fy*base['tg']; w = fw*.6*FE; aA = (L - math.sqrt(L*L - 4*q*L/w))/4
        chk(f'a{ai} L{L}: AISC gereken a (ikinci derece kökü) = {aA:.3f}', abs(float(x[0].split('YABANCI (AISC 341) gereken a ≥ ')[1].split(' mm')[0]) - round(aA, 1)) < .051, True)
# tasarım: en küçük yeterli ai seçilir
for nm, r in [('kolon/kiriş düğümü', R[4]), ('taban düğümü', R[5]), ('ağır çapraz', R[6])]:
    print(nm, 'tg', r and r['tg'], 'aw', r and r['aw'], 'ai', r and r['ai'])
    chk(nm + ': tasarım bulundu ve yeterli', bool(r and r['ok']), True)
    ai = r['ai']; tg = r['tg']; o = r['o']
    q = .6*Ry*Fy*tg; w = fw*.6*FE
    for L in [o['Lc'], o['Lb']]:
        aA = (L - math.sqrt(L*L - 4*q*L/w))/4
        chk(f'{nm}: ai {ai} ≥ AISC gereken {aA:.2f} (L {L:.0f})', ai >= aA - 1e-9, True)
    smaller = [a for a in J['ai'] if a < ai and a >= r['aw']]
    if smaller:
        a1 = smaller[-1]; need = max((L - math.sqrt(L*L - 4*q*L/w))/4 for L in [o['Lc'], o['Lb']])
        dom = [x for x in r['rows'] if x[0].startswith('YERLİ: ')]
        chk(f'{nm}: bir küçük a = {a1} yetmez (AISC {need:.2f} ya da yerli)', a1 < need - 1e-9 or any(x[2] is False for x in dom), True)
    F = [x for x in r['rows'] if x[0].startswith('YABANCI STANDART — AISC 341-22 F2.6c.4')]
    chk(nm + ': F2.6c.4 satırları sağlanıyor', all(x[2] for x in F), True)
    if r['o']['sup'] == 'taban': chk(nm + ': taban YORUM notu', 'taban levhasına da uygulandı' in ''.join(str(x) for x in r['rows']), True)
print('TOPLAM KALDI', bad)
sys.exit(1 if bad else 0)
