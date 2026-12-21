# t251: YABANCI STANDART — AISC DG4 4E + ANSI/AISC 358-22 Tablo 6.2–6.4 + Bölüm 6.7 deprem adımları alın levhası akma çizgisi (t9B4E) + yerli bulon çekmesi; el hesabıyla.
import os, json, math, subprocess, tempfile, sys
HERE = os.path.dirname(os.path.abspath(__file__))
t = open(os.path.join(HERE, '..', 'index.html'), encoding='utf-8').read()
i = t.index('const STLD={'); j = t.index('function showYigma(')
lib = ("const DEP={sys:{}},DEP2={Ct:{}};const TRE=(a,b)=>a,fmt=n=>String(n),esc=s=>String(s),S={lang:'tr'},doc={entities:[]},el=()=>({}),$=()=>null;\n"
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
cS = case(bc='a4s', tp=45, bp=150, gb=110, pf=50, hst=120, dbt=24)          # 4ES Durum 2 (de 70 > s 64,2)
cS1 = case(bc='a4s', tp=30, bp=200, gb=120, pf=45, hst=100, dbt=24, bk='10.9', ts=12)  # 4ES Durum 1 (de 55 ≤ s 77,5)
cE = case(n='IPE 600', bc='a8s', tp=35, bp=250, gb=130, pf=45, pb=95, hst=200, dbt=27, bk='10.9', ln=7)  # 8ES Durum 1 (de 60)
cE2 = case(n='IPE 600', bc='a8s', tp=35, bp=250, gb=130, pf=45, pb=95, hst=240, dbt=27, bk='10.9', ln=7) # 8ES Durum 2 (de 100)
cEn = case(n='IPE 600', bc='a8s', tp=35, bp=250, gb=130, pf=45, pb=0, hst=240, dbt=27)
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
def a358(nm, r, Muc, Yp, Fyp, Fnt, Sh, d, tp, dd, tf, bf, st=False, hst=0, be=0, Fup=0):
    chk(nm + ' 358 Sh', row(r, 'Plastik mafsalın kolon yüzüne uzaklığı Sh')[1], (hst/math.tan(math.pi/6) + tp) if st else min(dd/2, 3*bf))
    tq = math.sqrt(1.11*Muc/(1.0*Fyp*Yp)); x = row(r, 'Gereken levha kalınlığı tp,req')
    chk(nm + ' 358 tp,req', x[1], tq); chk(nm + ' 358 tp bayrağı', x[2], tp >= tq)
    dq = math.sqrt(2*Muc/(.9*math.pi*Fnt*Sh)); x = row(r, 'Gereken bulon çapı db,req')
    chk(nm + ' 358 db,req', x[1], dq); chk(nm + ' 358 db bayrağı', x[2], d >= dq)
    Ffu = Muc/(dd - tf); chk(nm + ' 358 Ffu', row(r, 'Kiriş başlık kuvveti Ffu')[1], Ffu/1000)
    if not st:
        Vy = 1.0*.6*Fyp*be*tp; chk(nm + ' 358 kesme akması', row(r, 'Levha uzantısı kesme akması')[1], Ffu/2/Vy)
        An = tp*(be - 2*(d + 3)); Vr = .9*.6*Fup*An; chk(nm + ' 358 kesme kopması', row(r, 'Levha uzantısı kesme kopması')[1], Ffu/2/Vr)
    return Ffu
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
a358('IPE400 4E', r, Muc, Yp, 275, 750, h0 + h1, 24, 25, 400, 13.5, 180, be=180+25 if 200 > 205 else 200, Fup=430)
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
def ES(dd, tf, bf, tp, bp, g, pf, hst, Fyp, e8=False, pb=0):
    be = min(bp, bf + 25); s = math.sqrt(be*g)/2; pi = min(pf, s); h0 = dd - tf/2 + pf; h1 = dd - 1.5*tf - pf
    de = hst - pf - pb; c1 = de <= s
    if not e8:
        if c1: Yp = be/2*(h1*(1/pi + 1/s) + h0*(1/pf + 1/(2*de))) + 2/g*(h1*(pi + s) + h0*(de + pf))     # AISC 358-22 Tablo 6.3 Durum 1
        else:  Yp = be/2*(h1*(1/pi + 1/s) + h0*(1/s + 1/pf)) + 2/g*(h1*(pi + s) + h0*(s + pf))           # Durum 2
        return Yp, [h0, h1], c1
    H1, H2, H3, H4 = h0 + pb, h0, h1, h1 - pb
    if c1: Yp = be/2*(H1/(2*de) + H2/pf + H3/pi + H4/s) + 2/g*(H1*(de + 3*pb/4) + H2*(pf + pb/4) + H3*(pi + 3*pb/4) + H4*(s + pb/4) + pb*pb) + g   # 358-22 Tablo 6.4 Durum 1
    else:  Yp = be/2*(H1/s + H2/pf + H3/pi + H4/s) + 2/g*(H1*(s + pb/4) + H2*(pf + 3*pb/4) + H3*(pi + pb/4) + H4*(s + 3*pb/4) + pb*pb) + g      # 4.18
    return Yp, [H1, H2, H3, H4], c1
def esChk(nm, ci, dd, tf, bf, tp, bp, g, pf, hst, Fyp, d, Fnt, e8=False, pb=0, case1=None):
    r = R[ci]['rows']; Yp, hs, c1 = ES(dd, tf, bf, tp, bp, g, pf, hst, Fyp, e8, pb)
    chk(nm + ' durum', c1, case1)
    chk(nm + ' durum yazısı', ('Durum 1' if c1 else 'Durum 2') in row(r, 'Akma çizgisi')[3], True)
    chk(nm + ' Yp', row(r, 'Akma çizgisi')[1], Yp)
    Mpl = .9*Fyp*tp*tp*Yp; chk(nm + ' φMpl', row(r, 'Levha eğilme')[1], Mpl/1e6)
    Ab = math.pi*d*d/4; Mnp = .75*2*Fnt*Ab*sum(hs); chk(nm + ' φMnp', row(r, 'Bulon çekme kopması')[1], Mnp/1e6)
    Muc = row(r, 'Muc')[1]*1e6
    chk(nm + ' DG4 gereken bulon çapı', row(r, 'Deprem dışı: gereken bulon çapı')[1], math.sqrt(2*Muc/(math.pi*.75*Fnt*sum(hs))))
    a358(nm, r, Muc, Yp, Fyp, Fnt, sum(hs), d, tp, dd, tf, bf, st=True, hst=hst)
    chk(nm + ' yerli Tu', row(r, 'Bulon çekmesi, bulon başına')[1], Muc/(2*sum(hs))/1000)
    chk(nm + ' 358 kaynağı', any(x[0].startswith('§YABANCI STANDART: ANSI/AISC 358-22 Tablo') for x in r), True)
    return hs
esChk('4ES-2', cS, 400, 13.5, 180, 45, 150, 110, 50, 120, 255,  # tp > 40 → S275 Fy 255
      24, 600, case1=False)
esChk('4ES-1', cS1, 400, 13.5, 180, 30, 200, 120, 45, 100, 275, 24, 750, case1=True)
hs = esChk('8ES-1', cE, 600, 19, 220, 35, 250, 130, 45, 200, 275, 27, 750, True, 95, case1=True)
chk('8ES h1 = db − tbf/2 + pfo + pb', hs[0], 600 - 9.5 + 45 + 95)
chk('8ES h4 = h3 − pb', hs[3], 600 - 28.5 - 45 - 95)
esChk('8ES-2', cE2, 600, 19, 220, 35, 250, 130, 45, 240, 275, 27, 750, True, 95, case1=False)
chk('8ES pb yok uyarısı', any('hst ve pb gerekir' in u for u in R[cEn]['uy']), True)
chk('8ES pb yok → satır yok', row(R[cEn]['rows'], 'Akma çizgisi'), None)
# 4E: 358 başlığı; rijitlik levhası denetimi (4ES-1, ts 12, IPE 400 tw 8,6, S275)
r = R[cA]['rows']; chk('4E 358 başlığı', any(x[0].startswith('§YABANCI STANDART: ANSI/AISC 358-22 Bölüm 6.7') for x in r), True)
r = R[cS1]['rows']; x = row(r, 'Rijitlik levhası kalınlığı ts')
chk('ts ≥ tbw·Fyb/Fys', x[2], 12 >= 8.6*275/275); chk('ts satır değeri', x[1], 12)
x = row(r, 'Rijitlik levhası yerel burkulma'); chk('hst/ts', x[1], 100/12); chk('hst/ts bayrağı', x[2], 100/12 <= .56*math.sqrt(200000/275))
chk('ts yok uyarısı (4ES-2)', any('rijitlik levhası kalınlığını (ts) gir' in u for u in R[cS]['uy']), True)
chk('Sumner izi kalmadı', any('Sumner' in str(x) for c in R for x in c.get('rows', [])), False)

print('TOPLAM', 'GEÇTİ' if bad == 0 else 'KALDI %d' % bad); sys.exit(1 if bad else 0)
