# t318: AISC 358-22 Bölüm 8 WUF-W (t9BWuf) + yerli TBDY 9B.3 satırları; bağımsız el hesabı.
import os, json, math, subprocess, tempfile, sys
HERE = os.path.dirname(os.path.abspath(__file__))
t = open(os.path.join(HERE, '..', 'index.html'), encoding='utf-8').read()
i = t.index('const STLD={'); j = t.index('function showYigma(')
lib = ("const DEP={sys:{}},DEP2={Ct:{}};const TRE=(a,b)=>a,fmt=n=>String(n),esc=s=>String(s),S={lang:'tr'},doc={entities:[]},el=()=>({}),$=()=>null;\n"
       + t[i:j] + "\nmodule.exports={stl9,t9Sec,t9Grade};\n")
d = tempfile.mkdtemp(); open(os.path.join(d, 'lib.js'), 'w').write(lib)
open(os.path.join(d, 'run.js'), 'w').write(r"""const L=require('./lib.js');const C=JSON.parse(require('fs').readFileSync(0,'utf8'));
console.log(JSON.stringify(C.map(c=>{const r=L.stl9(c);if(r.err)return {err:r.err};const B=L.t9Sec(c.n,c.ur);
 return {rows:r.rows.map(x=>x.h?['§'+x.h,null,null,'']:[x.k,x.v,x.ok==null?null:x.ok,x.d||'']),uy:r.uy,B:{d:B.d,tf:B.tf,bf:B.bf,tw:B.P.tw,r:B.P.r,Zx:B.Zx,A:B.A},G:L.t9Grade(c.kl,B)};})));""")
BASE = dict(sys='C11', alt='mac', rol='kiris', yon='ydkt', kl='S275', ur='erw', P=0, P2=0, Lb=1.5, kb='', kbk='', nb=2, ust='', Vd=80, ln=6, lh=0,
            bc='cjp', Hort=3, pz='a', tdp=0, M1=0, M2=0, K=1, L=0, tip='x', U=1, dA=0, e=0, Vu=0, VE=0, Lbay=0, nl='tek', kol=0, di=0, hi=3, I=1,
            Asc=0, Fysc=0, w=0, be=0, dn=0, dcl=400, kt='I', tp=0, bp=0, gb=0, pf=0, pb=0, hst=0, ts=0, kpn='', kkl='', kus='ara', tcp=0, ra=0, rb=0, rc=0,
            bk='8.8', lk='S275', dbt=0, nbt=0, s1=0, sb=0, tfl=0, hp=0, n='IPE 400', le=0, leb=0)
C = []
def case(**kw): o = dict(BASE); o.update(kw); C.append(o); return len(C) - 1
c1 = case(tp=10, hp=250); c2 = case(n='IPE 600', kl='S355', tp=8, hp=380, ln=8, Vd=120); c3 = case(n='HE 700 B', tp=18, hp=500, ln=9)
out = subprocess.run(['node', 'run.js'], cwd=d, input=json.dumps(C), capture_output=True, text=True)
if out.returncode: print(out.stderr); sys.exit(1)
R = json.loads(out.stdout); bad = 0
def chk(nm, a, b, tol=1e-6):
    global bad
    ok = (a == b) if not isinstance(b, (float, int)) or isinstance(b, bool) else (a is not None and abs(a - b) <= tol * max(1, abs(b)))
    print(('GEÇTİ ' if ok else 'KALDI ') + nm, a, b)
    if not ok: bad += 1
def row(rs, key):
    for r in rs:
        if r[0].startswith(key): return r
    return None
for nm, ci in [('IPE400', c1), ('IPE600 S355', c2), ('HE700B', c3)]:
    r = R[ci]; rs = r['rows']; B = r['B']; G = r['G']; o = C[ci]
    Fy, Ry, Zb, d_, tf, tw, A = G['Fy'], G['Ry'], B['Zx'], B['d'], B['tf'], B['tw'], B['A']
    Mpr = 1.4*Ry*Fy*Zb; chk(nm + ' Mpr', row(rs, 'Mpr = Cpr·Ry·Fy·Zb, Cpr = 1,4')[1], Mpr/1e6)
    Vh = 2*Mpr/(o['ln']*1000) + o['Vd']*1000; chk(nm + ' Vh', row(rs, 'Vh = 2Mpr')[1], Vh/1000); chk(nm + ' Mf', row(rs, 'Mf = Mpr + Vh·Sh = Mpr')[1], Mpr/1e6)
    hw = d_ - 2*(tf + B['r']); lam = hw/tw; r1 = 2.24*math.sqrt(2e5/Fy); r2 = 1.10*math.sqrt(5.34*2e5/Fy); ph = 1 if lam <= r1 else .9; Cv = 1 if lam <= max(r1, r2) else r2/lam
    chk(nm + ' kesme', row(rs, 'Kiriş kesmesi Vu')[1], ph*.6*Fy*d_*tw*Cv/1000)
    chk(nm + ' ağırlık', row(rs, 'Kiriş birim boy ağırlığı ≤ 220')[2], A*7850e-6 <= 220)
    chk(nm + ' başlık', row(rs, 'Kiriş başlık kalınlığı ≤ 25')[2], tf <= 25)
    chk(nm + ' tp ≥ tw', row(rs, 'Kayma levhası tp ≥ kiriş gövdesi tw')[2], o['tp'] >= tw)
    chk(nm + ' köşe kaynak', row(rs, 'Levha–gövde köşe kaynağı kol boyu = tp')[1], o['tp'] - 2)
    Muc = row(rs, 'Muc = Mpr (Cpr 1,4')[1]; chk(nm + ' yerli Muc = Mf', abs(Muc - Mpr/1e6) < 1e-6*Mpr/1e6, True)
    chk(nm + ' YABANCI', any(x[0].startswith('§YABANCI STANDART: ANSI/AISC 358-22 Bölüm 8') for x in rs), True)
    chk(nm + ' YERLİ', any(x[0].startswith('§YERLİ: TBDY 2018 Ek 9B Tablo 9B.3') for x in rs), True)
    chk(nm + ' fark', row(rs, 'Fark (yabancı / yerli)') is not None, True)
    chk(nm + ' EKSİK notu', any('EKSİK' in u for u in r['uy']), True)
chk('HE700B ağırlık > 220 (kaldı)', row(R[c3]['rows'], 'Kiriş birim boy ağırlığı ≤ 220')[2], False)
chk('NaN yok', 'NaN' in json.dumps(R), False)
print('TOPLAM', 'GEÇTİ' if bad == 0 else 'KALDI %d' % bad); sys.exit(1 if bad else 0)
