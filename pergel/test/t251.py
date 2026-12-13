# t251: YABANCI STANDART — AISC DG4 4E alın levhası akma çizgisi (t9B4E) + yerli bulon çekmesi; el hesabıyla.
import os, json, math, subprocess, tempfile, sys
HERE = os.path.dirname(os.path.abspath(__file__))
t = open(os.path.join(HERE, '..', 'index.html'), encoding='utf-8').read()
i = t.index('const STLD={'); j = t.index('function showYigma(')
lib = ("const TRE=(a,b)=>a,fmt=n=>String(n),esc=s=>String(s),S={lang:'tr'},doc={entities:[]},el=()=>({}),$=()=>null;\n"
       + t[i:j] + "\nmodule.exports={stl9,t9B4E,YON_CE,YON_CEB};\n")
d = tempfile.mkdtemp()
open(os.path.join(d, 'lib.js'), 'w').write(lib)
open(os.path.join(d, 'run.js'), 'w').write(r"""const L=require('./lib.js');const C=JSON.parse(require('fs').readFileSync(0,'utf8'));
const out={};
{const rows=[],uy=[];const B={d:12.3*25.4,tf:.44*25.4,bf:200};
 L.t9B4E({dbt:20,bk:'8.8'},B,'a4','S355',.75*25.4,7.52*25.4,4*25.4,1.625*25.4,0,h=>rows.push(['§'+h]),(k,v,u,dd,ok)=>rows.push([k,v,ok==null?null:ok,dd||'']),uy);
 out.ex={rows,uy,Fyp:L.YON_CE.kal.S355[0][0]};}
out.cases=C.map(c=>{const r=L.stl9(c);return r.err?{err:r.err}:{rows:r.rows.map(x=>x.h?['§'+x.h,null,null,'']:[x.k,x.v,x.ok==null?null:x.ok,x.d||'']),uy:r.uy};});
console.log(JSON.stringify(out));""")
BASE = dict(sys='C11', alt='mac', rol='kiris', yon='ydkt', kl='S275', ur='erw', P=0, P2=0, Lb=1.5, kb='', kbk='', nb=2, ust='', Vd=50, ln=5.6, lh=0,
            bc='gen', Hort=3, pz='a', tdp=0, M1=0, M2=0, K=1, L=0, tip='x', U=1, dA=0, e=0, Vu=0, VE=0, Lbay=0, nl='tek', kol=0, di=0, hi=3, I=1,
            Asc=0, Fysc=0, w=0, be=0, dn=0, dcl=300, kt='I', tp=0, bp=0, gb=0, pf=0, pb=0, hst=0, ts=0, bk='8.8', lk='S275', dbt=0, nbt=0, s1=0, sb=0, tfl=0, hp=0, n='IPE 400')
C = []
def case(**kw): o = dict(BASE); o.update(kw); C.append(o); return len(C) - 1
cA = case(bc='a4', tp=25, bp=200, gb=110, pf=50, dbt=24, bk='10.9')
cA2 = case(bc='a4', tp=40, bp=180, gb=100, pf=80, dbt=27, bk='10.9', lk='S355')   # pfi > s durumu
cN = case(bc='a4', tp=25, bp=200, gb=110, pf=50, dbt=0)
cL = case(bc='a4', tp=25, bp=200, gb=110, pf=50, dbt=24, ln=0)
cS = case(bc='a4s', tp=45, bp=150, gb=110, pf=50, hst=120, dbt=24)
out = subprocess.run(['node', 'run.js'], cwd=d, input=json.dumps(C), capture_output=True, text=True)
if out.returncode: print(out.stderr); sys.exit(1)
O = json.loads(out.stdout); R = O['cases']
bad = 0
def chk(nm, a, b, tol=1e-6):
    global bad
    ok = (a == b) if not isinstance(b, (float, int)) or isinstance(b, bool) else (a is not None and abs(a - b) <= tol * max(1, abs(b)))
    print(('GEÇTİ ' if ok else 'KALDI ') + nm, a, b)
    if not ok: bad += 1
def row(rs, key):
    for r in rs:
        if r[0].startswith(key): return r
    return None
# 1) yayımlanmış örnek (in → mm): Yp 88,61 in, s 2,742 in, h0 13,705, h1 10,015
ex = O['ex']; rs = ex['rows']
yp = row(rs, 'Akma çizgisi parametresi Yp')
chk('örnek Yp = 88,61 in', yp[1] / 25.4, 88.61, 1e-4)
chk('örnek s 2,742 in yazısı', ('= %.1f' % (math.sqrt(7.52*4)/2*25.4)) in yp[3], True)
Fyp = ex['Fyp']
chk('örnek φMpl = 0,9·Fyp·tp²·Yp', row(rs, 'Levha eğilme')[1], .9*Fyp*(.75*25.4)**2*yp[1]/1e6)
chk('örnek Muc yok → denetim yok', row(rs, 'Levha eğilme')[2], None)
chk('örnek 186,9 kip-ft (Fyp 50 ksi ile ölçekli)', .9*344.738*(.75*25.4)**2*yp[1]/1e6/1.35582, 186.90, 2e-3)
# 2) IPE 400, 10.9 M24, S275 levha: bağımsız el hesabı
def hand(dd, tf, bf, tp, bp, g, pf, dbt, Fyp, Fnt):
    be = min(bp, bf + 25); s = math.sqrt(be*g)/2; pi = min(pf, s); h0 = dd - tf/2 + pf; h1 = dd - 1.5*tf - pf
    Yp = be/2*(h1*(1/pi + 1/s) + h0/pf - .5) + 2/g*h1*(pi + s)
    Ab = math.pi*dbt**2/4
    return Yp, .9*Fyp*tp*tp*Yp, .75*2*Fnt*Ab*(h0 + h1), h0, h1, s, Ab
r = R[cA]['rows']
Muc = row(r, 'Muc')[1]*1e6
Yp, Mpl, Mnp, h0, h1, s, Ab = hand(400, 13.5, 180, 25, 200, 110, 50, 24, 275, 750)
chk('IPE400 Yp', row(r, 'Akma çizgisi')[1], Yp)
chk('IPE400 φMpl', row(r, 'Levha eğilme')[1], Mpl/1e6)
chk('IPE400 φMpl ≥ Muc bayrağı', row(r, 'Levha eğilme')[2], Mpl >= Muc)
chk('IPE400 tp gerekli', row(r, 'Gereken levha')[1], math.sqrt(Muc/(.9*275*Yp)))
chk('IPE400 φMnp', row(r, 'Bulon çekme kopması')[1], Mnp/1e6)
chk('IPE400 φMnp bayrağı', row(r, 'Bulon çekme kopması')[2], Mnp >= Muc)
Tu = Muc/(2*(h0 + h1)); rt = .75*750*Ab
chk('yerli Tu bulon başına', row(r, 'Bulon çekmesi, bulon başına')[1], Tu/1000)
chk('yerli bayrak = AISC bulon bayrağı', row(r, 'Bulon çekmesi, bulon başına')[2], Tu <= rt)
chk('YABANCI STANDART başlığı', any(x[0].startswith('§YABANCI STANDART') for x in r), True)
chk('YERLİ başlığı', any(x[0].startswith('§YERLİ') for x in r), True)
chk('yerli levha satırı yönetmelikte yok', 'yönetmelikte yok' in row(r, 'Alın levhası kalınlık hesabı')[3], True)
chk('neden notu', any('Neden YABANCI STANDART' in u for u in R[cA]['uy']), True)
# 3) pfi > s
r = R[cA2]['rows']; Yp2 = hand(400, 13.5, 180, 40, 180, 100, 80, 27, 355, 750)[0]
chk('pfi > s Yp', row(r, 'Akma çizgisi')[1], Yp2)
chk('pfi > s yazısı', 'pfi > s' in row(r, 'Akma çizgisi')[3], True)
# 4) eksik veri / diğer tipler
chk('bulon çapı yok uyarısı', any('bulon çapını gir' in u for u in R[cN]['uy']), True)
chk('bulon çapı yok → φMnp satırı yok', row(R[cN]['rows'], 'Bulon çekme kopması'), None)
chk('ℓn yok → bayrak yok', row(R[cL]['rows'], 'Levha eğilme')[2], None)
chk('4ES → yalnız not', row(R[cS]['rows'], 'Akma çizgisi'), None)
chk('4ES notu', any('yalnız 4 bulonlu' in u for u in R[cS]['uy']), True)
print('TOPLAM', 'GEÇTİ' if bad == 0 else 'KALDI %d' % bad); sys.exit(1 if bad else 0)
