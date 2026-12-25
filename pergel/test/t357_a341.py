# t357: AISC 341-22 (E3.4a, E3.6e, E3.6f) YABANCI satırları — Kolon kartı (stl9) ve WUF-W. Bağımsız el hesabı (25.12.2026).
import os, json, math, subprocess, tempfile, sys
HERE = os.path.dirname(os.path.abspath(__file__))
t = open(os.path.join(HERE, '..', 'index.html'), encoding='utf-8').read()
i = t.index('const STLD={'); j = t.index('function showYigma(')
lib = ("const DEP={sys:{}},DEP2={Ct:{}};const TRE=(a,b)=>a,fmt=n=>String(n),esc=s=>String(s),S={lang:'tr'},doc={entities:[]},el=()=>({}),$=()=>null;\n"
       + t[i:j] + "\nmodule.exports={stl9,t9Sec,t9Grade};\n")
d = tempfile.mkdtemp(); open(os.path.join(d, 'lib.js'), 'w').write(lib)
open(os.path.join(d, 'run.js'), 'w').write(r"""const L=require('./lib.js');const C=JSON.parse(require('fs').readFileSync(0,'utf8'));
const sec=(n,ur,kl)=>{const B=L.t9Sec(n,ur);return {d:B.d,tf:B.tf,bf:B.bf,tw:B.P.tw,Zx:B.Zx,A:B.A,G:L.t9Grade(kl,B)};};
console.log(JSON.stringify(C.map(c=>{const r=L.stl9(c);return {rows:r.rows.map(x=>x.h?['§'+x.h,null,null,'']:[x.k,x.v,x.ok==null?null:x.ok,x.d||'']),uy:r.uy,S:sec(c.n,c.ur,c.kl),B:sec(c.kb,c.ur,c.kbk||c.kl)};})));""")
BASE = dict(sys='C11', alt='mac', rol='kolon', yon='ydkt', kl='S275', ur='erw', P=0, P2=0, Lb=0, kb='', kbk='', nb=2, ust='', Vd=0, ln=0, lh=0,
            bc='gen', Hort=3, pz='a', tdp=0, M1=0, M2=0, K=1, L=0, tip='x', U=1, dA=0, e=0, Vu=0, VE=0, Lbay=0, nl='tek', kol=0, di=0, hi=3, I=1,
            Asc=0, Fysc=0, w=0, be=0, dn=0)
C = []
def case(**kw): o = dict(BASE); o.update(kw); C.append(o); return len(C) - 1
cA = case(n='HE 300 B', kb='IPE 400', P=1000, P2=800, Vd=50, ln=5.6, L=3)
cB = case(n='HE 300 B', kb='IPE 400', P=600, P2=500, Vd=50, ln=5.6, yon='gkt', tdp=12, L=3)
cL = case(n='HE 300 B', kb='IPE 400', P=100, ust='yok', Vd=50, ln=5.6, L=3)
cW = case(n='HE 240 A', kb='IPE 450', bc='cjp', P=1500, P2=1200, Vd=60, ln=6, L=3, tdp=4)
out = subprocess.run(['node', 'run.js'], cwd=d, input=json.dumps(C), capture_output=True, text=True)
if out.returncode: print(out.stderr); sys.exit(1)
R = json.loads(out.stdout); bad = 0
def chk(nm, a, b, tol=1e-6):
    global bad
    ok = (a == b) if not isinstance(b, float) or isinstance(b, bool) else (a is not None and abs(a - b) <= tol*max(1, abs(b)))
    print(('GEÇTİ ' if ok else 'KALDI ') + nm, a, b)
    if not ok: bad += 1
def row(rs, key, has=None):
    for r in rs:
        if r[0].startswith(key) and (has is None or has in r[0]): return r
    return None
for nm, ci in [('ara kat YDKT', cA), ('GKT takviyeli', cB), ('en üst kat', cL), ('CJP ince gövde', cW)]:
    r = R[ci]; rs = r['rows']; o = C[ci]; S, B = r['S'], r['B']; G, GB = S['G'], B['G']; nb = o['nb']
    chk(nm + ' 341 E3.4a başlık', any(x[0].startswith('§YABANCI STANDART: AISC 341-22 E3.4a') for x in rs), True)
    chk(nm + ' 341 E3.6e başlık', any(x[0].startswith('§YABANCI STANDART: AISC 341-22 E3.6e') for x in rs), True)
    chk(nm + ' 341 E3.6f başlık', any(x[0].startswith('§YABANCI STANDART: AISC 341-22 E3.6f') for x in rs), True)
    cpr = 1.4 if o['bc'] == 'cjp' else min(1.2, (GB['Fy'] + GB['Fu'])/(2*GB['Fy'])); Mpr = cpr*GB['Ry']*GB['Fy']*B['Zx']
    SMb = row(rs, 'ΣM*pb')[1]*1e6; Muv = SMb/nb - 1.1*GB['Ry']*GB['Fy']*B['Zx']
    SMbe = nb*(Mpr + Muv); chk(nm + ' E3-3 ΣM*be', row(rs, 'ΣM*be')[1], SMbe/1e6)
    SMc = row(rs, 'ΣM*pc = ΣWpc')[1]; chk(nm + ' E3-2 = yerli 9.8', row(rs, 'ΣM*pc = ΣZc')[1], SMc)
    rr = row(rs, 'ΣM*pc / ΣM*be'); chk(nm + ' E3-1 oran', rr[1], SMc*1e6/SMbe)
    top = o['ust'] == 'yok'; Pa = o['P']*1000; ex = top and (Pa < .3*G['Fy']*S['A'] if o['yon'] == 'ydkt' else Pa < .3*G['Fy']*S['A']/1.5)
    chk(nm + ' E3-1 karar', rr[2], None if ex else SMc*1e6/SMbe > 1)
    dz = B['d'] - 2*B['tf']; wz = S['d'] - 2*S['tf']; t90 = (dz + wz)/90
    e6 = row(rs, 'Gövde ve takviye levhası ayrı ayrı t ≥ (dz + wz)/90'); chk(nm + ' E3-6', e6[1], t90)
    tdp = o['tdp']; chk(nm + ' E3-6 karar', e6[2], S['tw'] >= t90 and (not tdp or (tdp >= t90 and tdp >= 6)))
    Vup = row(rs, 'Gerekli Vup')[1]; chk(nm + ' E3.6e Ru = yerli Vup (aynı Mf)', row(rs, 'Gerekli kesme Ru')[1], Vup)
    Vn = row(rs, 'Kayma bölgesi dayanımı')[1]; chk(nm + ' E3.6e φv·Rn (φv 1,0)', row(rs, 'Dayanım φv·Rn')[1], Vn)
    tl = B['bf']/6; chk(nm + ' E3-7', row(rs, 'tcf ≥ tlim = bbf/6')[1], tl); chk(nm + ' E3-7 karar', row(rs, 'tcf ≥ tlim = bbf/6')[2], S['tf'] >= tl)
chk('NaN yok', 'NaN' in json.dumps(R), False)
print('TOPLAM', 'GEÇTİ' if bad == 0 else 'KALDI %d' % bad); sys.exit(1 if bad else 0)
