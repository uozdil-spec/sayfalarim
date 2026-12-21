# t314: AISC 358-22 Bölüm 5 RBS (t9BRbs) + yerli TBDY 9B.4 satırları; bağımsız el hesabı.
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
            bc='rbs', Hort=3, pz='a', tdp=0, M1=0, M2=0, K=1, L=0, tip='x', U=1, dA=0, e=0, Vu=0, VE=0, Lbay=0, nl='tek', kol=0, di=0, hi=3, I=1,
            Asc=0, Fysc=0, w=0, be=0, dn=0, dcl=400, kt='I', tp=0, bp=0, gb=0, pf=0, pb=0, hst=0, ts=0, kpn='', kkl='', kus='ara', tcp=0, ra=0, rb=0, rc=0,
            bk='8.8', lk='S275', dbt=0, nbt=0, s1=0, sb=0, tfl=0, hp=0, n='IPE 500')
C = []
def case(**kw): o = dict(BASE); o.update(kw); C.append(o); return len(C) - 1
c1 = case(ra=120, rb=375, rc=40, lh=307.5)
c2 = case(ra=120, rb=375, rc=40, lh=0)
c3 = case(n='IPE 600', kl='S355', ra=130, rb=480, rc=50, ln=8, Vd=120, lh=370)
c4 = case()                                   # ölçüsüz
c5 = case(ra=60, rb=500, rc=70, lh=300)       # sınır dışı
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
def hand(nm, ci):
    r = R[ci]; rs = r['rows']; B = r['B']; G = r['G']; o = C[ci]
    a, b, c = o['ra'], o['rb'], o['rc']; d_, tf, bf, tw, rr, Zb = B['d'], B['tf'], B['bf'], B['tw'], B['r'], B['Zx']
    Fy, Fu, Ry = G['Fy'], G['Fu'], G['Ry']
    chk(nm + ' a aralığı', row(rs, 'Kesimin kolon yüzüne')[2], .5*bf - 1e-6 <= a <= .75*bf + 1e-6)
    chk(nm + ' b aralığı', row(rs, 'Kesim boyu b')[2], .65*d_ - 1e-6 <= b <= .85*d_ + 1e-6)
    chk(nm + ' c aralığı', row(rs, 'Kesim derinliği c')[2], .1*bf - 1e-6 <= c <= .25*bf + 1e-6)
    Zr = Zb - 2*c*tf*(d_ - tf); chk(nm + ' ZRBS', row(rs, 'ZRBS')[1], Zr/1e3)
    Cpr = min(1.2, (Fy + Fu)/(2*Fy)); Mpr = Cpr*Ry*Fy*Zr; chk(nm + ' Mpr', row(rs, 'Mpr = Cpr·Ry·Fy·ZRBS')[1], Mpr/1e6)
    Sh = a + b/2; chk(nm + ' Sh', row(rs, 'Mafsalın kolon yüzüne')[1], Sh)
    chk(nm + ' R', row(rs, 'Kesim yayı')[1], (4*c*c + b*b)/(8*c))
    L = o['ln']*1000 + 2*o['lh']; Lh = L - 2*Sh; Vd = o['Vd']*1000; Vh = 2*Mpr/Lh + Vd; Mf = Mpr + Vh*Sh
    chk(nm + ' Vh', row(rs, 'Vh = 2Mpr')[1], Vh/1000); chk(nm + ' Mf', row(rs, 'Mf = Mpr + Vh')[1], Mf/1e6)
    Mpe = Ry*Fy*Zb; x = row(rs, 'Kolon yüzünde eğilme'); chk(nm + ' φMpe', x[1], Mpe/1e6); chk(nm + ' Mf bayrağı', x[2], Mf <= Mpe + 1e-6)
    hw = d_ - 2*(tf + rr); lam = hw/tw; r1 = 2.24*math.sqrt(2e5/Fy); r2 = 1.10*math.sqrt(5.34*2e5/Fy)
    ph = 1 if lam <= r1 else .9; Cv = 1 if lam <= max(r1, r2) else r2/lam
    chk(nm + ' kesme', row(rs, 'Kiriş kesme dayanımı Vu')[1], ph*.6*Fy*d_*tw*Cv/1000)
    chk(nm + ' korunan bölge', row(rs, 'Kapasitesi korunan bölge a + b')[1], a + b)
    red = min(.5, 2*c/bf); chk(nm + ' öteleme çarpanı', row(rs, 'Elastik öteleme çarpanı')[1], 1 + .1*red/.5)
    chk(nm + ' açıklık/yükseklik', row(rs, 'Açıklık / yükseklik ≥')[1], L/d_)
    chk(nm + ' YABANCI başlık', any(x[0].startswith('§YABANCI STANDART: ANSI/AISC 358-22 Bölüm 5') for x in rs), True)
    chk(nm + ' YERLİ başlık', any(x[0].startswith('§YERLİ: TBDY 2018 Ek 9B Tablo 9B.4') for x in rs), True)
    chk(nm + ' fark', row(rs, 'Fark (yabancı / yerli)') is not None, True)
    chk(nm + ' neden', any('Neden YABANCI STANDART (RBS)' in u for u in r['uy']), True)
    chk(nm + ' TBDY 9B.4 ağırlık satırı', row(rs, 'Kiriş birim boy ağırlığı') is not None, True)
    return Mf
hand('IPE500 S275', c1); hand('IPE500 ℓh yok', c2); hand('IPE600 S355', c3)
chk('ölçüsüz uyarı', any('kesim ölçülerini a, b, c gir' in u for u in R[c4]['uy']), True)
chk('ölçüsüz ZRBS yok', row(R[c4]['rows'], 'ZRBS') is None, True)
rs5 = R[c5]['rows']; chk('sınır dışı a', row(rs5, 'Kesimin kolon yüzüne')[2], False); chk('sınır dışı b', row(rs5, 'Kesim boyu b')[2], False); chk('sınır dışı c', row(rs5, 'Kesim derinliği c')[2], False)
chk('NaN yok', 'NaN' in json.dumps(R), False)
print('TOPLAM', 'GEÇTİ' if bad == 0 else 'KALDI %d' % bad); sys.exit(1 if bad else 0)
