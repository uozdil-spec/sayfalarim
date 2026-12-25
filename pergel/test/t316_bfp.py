# t316: AISC 358-22 Bölüm 7 BFP (t9BBfp) + yerli Çelik Esaslar 13.x satırları; bağımsız el hesabı.
import os, json, math, subprocess, tempfile, sys
HERE = os.path.dirname(os.path.abspath(__file__))
t = open(os.path.join(HERE, '..', 'index.html'), encoding='utf-8').read()
i = t.index('const STLD={'); j = t.index('function showYigma(')
lib = ("const DEP={sys:{}},DEP2={Ct:{}};const TRE=(a,b)=>a,fmt=n=>String(n),esc=s=>String(s),S={lang:'tr'},doc={entities:[]},el=()=>({}),$=()=>null;\n"
       + t[i:j] + "\nmodule.exports={stl9,t9Sec,t9Grade,YON_CEB,YON_CE,stcHole};\n")
d = tempfile.mkdtemp(); open(os.path.join(d, 'lib.js'), 'w').write(lib)
open(os.path.join(d, 'run.js'), 'w').write(r"""const L=require('./lib.js');const C=JSON.parse(require('fs').readFileSync(0,'utf8'));
console.log(JSON.stringify(C.map(c=>{const r=L.stl9(c);if(r.err)return {err:r.err};const B=L.t9Sec(c.n,c.ur);
 return {rows:r.rows.map(x=>x.h?['§'+x.h,null,null,'']:[x.k,x.v,x.ok==null?null:x.ok,x.d||'']),uy:r.uy,B:{d:B.d,tf:B.tf,bf:B.bf,tw:B.P.tw,r:B.P.r,Zx:B.Zx,A:B.A},G:L.t9Grade(c.kl,B),
  fn:L.YON_CEB.fn[c.bk],kal:L.YON_CE.kal[c.lk],hole:c.dbt?L.stcHole(c.dbt,'std'):null};})));""")
BASE = dict(sys='C11', alt='mac', rol='kiris', yon='ydkt', kl='S275', ur='erw', P=0, P2=0, Lb=1.5, kb='', kbk='', nb=2, ust='', Vd=60, ln=6, lh=0,
            bc='blp', Hort=3, pz='a', tdp=0, M1=0, M2=0, K=1, L=0, tip='x', U=1, dA=0, e=0, Vu=0, VE=0, Lbay=0, nl='tek', kol=0, di=0, hi=3, I=1,
            Asc=0, Fysc=0, w=0, be=0, dn=0, dcl=300, kt='I', tp=25, bp=200, gb=110, pf=0, pb=0, hst=0, ts=0, kpn='', kkl='', kus='ara', tcp=0, ra=0, rb=0, rc=0,
            le=40, leb=40, bk='10.9', lk='S355', dbt=24, nbt=8, s1=60, sb=80, tfl=0, hp=0, n='IPE 400')
C = []
def case(**kw): o = dict(BASE); o.update(kw); C.append(o); return len(C) - 1
c1 = case(); c2 = case(n='IPE 500', tp=30, bp=230, gb=120, nbt=10, ln=7, Vd=90); c3 = case(s1=200, tp=12, bp=160, nbt=4)  # ince/uzun → burkulma E3
c4 = case(tp=0); c5 = case(bk='8.8')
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
    d_, tf, bf, tw, Zb = B['d'], B['tf'], B['bf'], B['tw'], B['Zx']; Fy, Fu, Ry, Rt = G['Fy'], G['Fu'], G['Ry'], G['Rt']
    n, s1, s, db, tp, bp, g, le, leb = o['nbt'], o['s1'], o['sb'], o['dbt'], o['tp'], o['bp'], o['gb'], o['le'], o['leb']
    Fyp, Fup = r['kal'][0]; dh = r['hole'][0]; Fnv = r['fn'][2]; Ab = math.pi*db*db/4; np_ = n/2
    Cpr = min(1.2, (Fy + Fu)/(2*Fy)); Mpr = Cpr*Ry*Fy*Zb; chk(nm + ' Mpr', row(rs, 'Mpr = Cpr·Ry·Fy·Zb')[1], Mpr/1e6)
    Zn = Zb - 2*dh*tf*(d_ - tf); chk(nm + ' 7.5-1', row(rs, 'Kiriş başlığı net kesit')[1], Rt*Fu*Zn/1e6)
    rn = min(Fnv*Ab, 2.4*Fu*db*tf, 2.4*Fup*db*tp); chk(nm + ' rn', row(rs, 'Bulon başına rn')[1], rn/1000)
    chk(nm + ' lc', row(rs, 'Net aralık lc')[1], min(s - dh, le - dh/2, leb - dh/2))
    Sh = s1 + s*(np_ - 1); chk(nm + ' Sh', row(rs, 'Mafsal yeri Sh')[1], Sh)
    Vh = 2*Mpr/(o['ln']*1000) + o['Vd']*1000; Mf = Mpr + Vh*Sh; Fpr = Mf/(d_ + tp)
    chk(nm + ' Vh', row(rs, 'Vh = 2Mpr')[1], Vh/1000); chk(nm + ' Mf', row(rs, 'Mf = Mpr + Vh')[1], Mf/1e6); chk(nm + ' Fpr', row(rs, 'Fpr = Mf/(d + tp)')[1], Fpr/1000)
    chk(nm + ' n gereken', row(rs, 'Bulon sayısı n ≥')[1], Fpr/(.9*rn)); chk(nm + ' tp gereken', row(rs, 'Levha kalınlığı tp ≥')[1], Fpr/(Fyp*bp))
    Ag = bp*tp; An = (bp - 2*dh)*tp; chk(nm + ' kopma (360-22 J4.1: Ae = An, 0,85Ag yok)', row(rs, 'Levha çekme kopması')[1], .9*Fup*An/1000)
    def bs(Lv, t_, ed, Fy_, Fu_):
        Agv = 2*Lv*t_; Anv = 2*(Lv - (np_ - .5)*dh)*t_
        f_ = lambda At: min(.6*Fu_*Anv + Fu_*At, .6*Fy_*Agv + Fu_*At)
        return min(f_((g - dh)*t_), f_(2*(ed - dh/2)*t_))
    bP = bs(le + s*(np_ - 1), tp, (bp - g)/2, Fyp, Fup); bB = bs(leb + s*(np_ - 1), tf, (bf - g)/2, Fy, Fu)
    chk(nm + ' blok levha', row(rs, 'Blok kırılma, levha (7.5-10')[1], .9*bP/1000); chk(nm + ' blok kiriş', row(rs, 'Blok kırılma, kiriş başlığı (7.5-10')[1], .9*bB/1000)
    KL = .65*s1; rr = tp/math.sqrt(12); sl = KL/rr; Fe = math.pi**2*2e5/sl**2
    Fcr = Fyp if sl <= 25 else (.658**(Fyp/Fe)*Fyp if Fyp/Fe <= 2.25 else .877*Fe); Pn = Fcr*Ag
    chk(nm + ' burkulma', row(rs, 'Levha burkulması')[1], .9*Pn/1000)
    # yerli
    Muc = row(rs, 'Muc = Mpr + Vuc·ℓh')[1]*1e6; FprD = Muc/(d_ + tp); chk(nm + ' yerli Fpr', row(rs, 'Başlık levhası kuvveti')[1], FprD/1000)
    rD = .75*min(Fnv*Ab, 2.4*Fu*db*tf, 2.4*Fup*db*tp); chk(nm + ' yerli bulon', row(rs, 'Bulon başına φ·min')[1], rD/1000)
    chk(nm + ' yerli akma', row(rs, 'Levha çekmede akma')[1], .9*Fyp*Ag/1000); chk(nm + ' yerli kopma', row(rs, 'Levha çekmede kopma')[1], .75*Fup*An/1000)
    chk(nm + ' yerli blok levha', row(rs, 'Blok kırılma, levha (Denk 13.19)')[1], .75*bP/1000); chk(nm + ' yerli basınç', row(rs, 'Levha basınç dayanımı')[1], .9*Pn/1000)
    chk(nm + ' Muc = Mf (aynı formül)', abs(Muc - Mf) < 1e-3*Mf, True)
    for k in ['§YABANCI STANDART: ANSI/AISC 358-22 Bölüm 7', '§YERLİ: Çelik Esaslar 2018 Bölüm 13 — başlık levhası']: chk(nm + ' ' + k[:12], any(x[0].startswith(k) for x in rs), True)
    chk(nm + ' fark', row(rs, 'Fark (yabancı / yerli)') is not None, True); chk(nm + ' neden', any('Neden YABANCI STANDART (BFP)' in u for u in r['uy']), True)
    return sl
hand('IPE400', c1); hand('IPE500', c2); sl = hand('ince levha', c3); chk('E3 dalı (KL/r > 25)', sl > 25, True)
chk('eksik girdi uyarısı', any('AISC 358 BFP hesabı için gir' in u for u in R[c4]['uy']), True)
chk('8.8 → A490 uyarısı', row(R[c5]['rows'], 'Bulon çapı ≤ 28 mm')[2], False)
chk('NaN yok', 'NaN' in json.dumps(R), False)
print('TOPLAM', 'GEÇTİ' if bad == 0 else 'KALDI %d' % bad); sys.exit(1 if bad else 0)
