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
 return {rows:r.rows.map(x=>x.h?['§'+x.h,null,null,'']:[x.k,x.v,x.ok==null?null:x.ok,x.d||'']),uy:r.uy,B:{d:B.d,tf:B.tf,bf:B.bf,tw:B.P.tw,r:B.P.r,Zx:B.Zx,A:B.A},G:L.t9Grade(c.kl,B),K:c.kpn?(()=>{const K=L.t9Sec(c.kpn,c.ur);return {P:{b:K.P.b,h:K.P.h,tw:K.P.tw,r:K.P.r},tf:K.tf,G:L.t9Grade(c.kkl||c.kl,K)};})():null};})));""")
BASE = dict(sys='C11', alt='mac', rol='kiris', yon='ydkt', kl='S275', ur='erw', P=0, P2=0, Lb=1.5, kb='', kbk='', nb=2, ust='', Vd=80, ln=6, lh=0,
            bc='cjp', Hort=3, pz='a', tdp=0, M1=0, M2=0, K=1, L=0, tip='x', U=1, dA=0, e=0, Vu=0, VE=0, Lbay=0, nl='tek', kol=0, di=0, hi=3, I=1,
            Asc=0, Fysc=0, w=0, be=0, dn=0, dcl=400, kt='I', tp=0, bp=0, gb=0, pf=0, pb=0, hst=0, ts=0, kpn='', kkl='', kus='ara', tcp=0, ra=0, rb=0, rc=0,
            bk='8.8', lk='S275', dbt=0, nbt=0, s1=0, sb=0, tfl=0, hp=0, n='IPE 400', le=0, leb=0)
C = []
def case(**kw): o = dict(BASE); o.update(kw); C.append(o); return len(C) - 1
c1 = case(tp=10, hp=250); c2 = case(n='IPE 600', kl='S355', tp=8, hp=380, ln=8, Vd=120); c3 = case(n='HE 700 B', tp=18, hp=500, ln=9)
c4 = case(tp=10, hp=250, kpn='HE 300 B'); c5 = case(tp=10, hp=250, kpn='HE 240 A', kus='ust'); c6 = case(n='IPE 600', kl='S355', tp=12, hp=380, ln=8, kpn='HE 1000 B')
out = subprocess.run(['node', 'run.js'], cwd=d, input=json.dumps(C), capture_output=True, text=True)
if out.returncode: print(out.stderr); sys.exit(1)
R = json.loads(out.stdout); bad = 0
def chk(nm, a, b, tol=1e-6):
    global bad
    ok = (a == b) if not isinstance(b, (float, int)) or isinstance(b, bool) else (a is not None and abs(a - b) <= tol * max(1, abs(b)))
    print(('GEÇTİ ' if ok else 'KALDI ') + nm, a, b)
    if not ok: bad += 1
def row(rs, key, has=None):
    for r in rs:
        if r[0].startswith(key) and (has is None or has in r[0]): return r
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
    chk(nm + ' EKSİK yok', any('EKSİK' in u for u in r['uy']) or any('EKSİK' in (x[3] or '') for x in rs), False)
    chk(nm + ' Adım 7–8 satırı (Kolon kartı)', row(rs, 'Panel bölgesi ve kolon–kiriş moment oranı (8.6 Adım 7–8)') is not None, True)
    chk(nm + ' AISC 341 E3.6f başlığı', any(x[0].startswith('§YABANCI STANDART: AISC 341-22 E3.6f') for x in rs), True)
    chk(nm + ' metin yok yazısı kalmadı', any('metni Pergel’de yok' in (x[3] or '') for x in rs), False)
    chk(nm + ' Şekil 8.3 e', row(rs, 'Şekil 8.3: e')[3], '13–25 mm (8.5-3)')
E=2e5
for nm, ci in [('HE300B ara', c4), ('HE240A üst', c5), ('HE1000B kolon d>920', c6)]:
    r = R[ci]; rs = r['rows']; B = r['B']; G = r['G']; K = r['K']; o = C[ci]; top = o['kus'] == 'ust'
    Fyc, Ryc = K['G']['Fy'], K['G']['Ry']; tcf, tcw, bcf, dc = K['tf'], K['P']['tw'], K['P']['b'], K['P']['h']; kc = tcf + K['P']['r']
    t1 = .4*math.sqrt(1.8*B['bf']*B['tf']*G['Ry']*G['Fy']/(Ryc*Fyc)); t2 = B['bf']/6
    rw = [x for x in rs if x[0].startswith('tcf ≥ 0,4')]; chk(nm + ' 9.14a', rw[-1][1], t1); chk(nm + ' 9.14a ok', rw[-1][2], tcf >= t1)
    chk(nm + ' 9.14b', [x for x in rs if x[0].startswith('tcf ≥ bbf/6')][-1][1], t2)
    Mpr = 1.4*G['Ry']*G['Fy']*B['Zx']; Ff = Mpr/(B['d'] - B['tf'])
    chk(nm + ' Ff', row(rs, 'Kolon başlığı gereken kuvveti Ff')[1], Ff/1000)
    fb = .9*6.25*Fyc*tcf**2*(.5 if top else 1); chk(nm + ' 13.24', row(rs, 'Başlıkta yerel eğilme', 'Denk 13.24')[1], fb/1000)
    lb = B['tf']; wy = Fyc*tcw*((2.5 if top else 5)*kc + lb); chk(nm + ' 13.25', row(rs, 'Gövdede yerel akma', 'Denk 13.25')[1], wy/1000)
    lr = lb/dc; rr = (tcw/tcf)**1.5; q = math.sqrt(E*Fyc*tcf/tcw)
    cp = .75*((.4*tcw**2*(1+3*lr*rr)*q if lr <= .2 else .4*tcw**2*(1+(4*lr-.2)*rr)*q) if top else .8*tcw**2*(1+3*lr*rr)*q)
    chk(nm + ' 13.26', row(rs, 'Gövdede yerel buruşma', 'Denk 13.26')[1], cp/1000)
    # YABANCI AISC 341-22 E3.6f + AISC 360-22 J10 (bağımsız el hesabı)
    Pf = .85*Mpr/(B['d'] - B['tf']); chk(nm + ' E3.6f Pf', row(rs, 'Kolon yüzünde gerekli kuvvet Pf')[1], Pf/1000)
    chk(nm + ' E3-7 tlim', row(rs, 'Kolon başlığı tcf ≥ tlim = bbf/6')[1], B['bf']/6); chk(nm + ' E3-7 ok', row(rs, 'Kolon başlığı tcf ≥ tlim')[2], tcf >= B['bf']/6)
    chk(nm + ' J10-1', row(rs, 'Başlıkta yerel eğilme', 'J10.1')[1], fb/1000); chk(nm + ' J10-2/3', row(rs, 'Gövdede yerel akma', 'J10.2')[1], wy/1000)
    chk(nm + ' J10-4/5', row(rs, 'Gövdede yerel buruşma', 'J10.3')[1], cp/1000)
    sA = row(rs, 'Süreklilik levhası (AISC 341-22 E3.6f.1)'); needA = tcf < B['bf']/6 or Pf > min(fb, wy, cp)
    chk(nm + ' E3.6f karar', sA[2] is None, needA)
    m = min(fb, wy, cp); st = row(rs, 'Rijitlik (süreklilik) levhası, Çelik Esaslar 13.9')
    chk(nm + ' levha gerekli', st[1] is not None, Ff > m)
    if Ff > m: chk(nm + ' levha kuvveti', st[1], (Ff - m)/1000)
    chk(nm + ' kolon ≤ W920', row(rs, 'Kolon yüksekliği ≤ W920')[2], dc <= 920)
chk('HE1000B kolon d>920 kaldı', row(R[c6]['rows'], 'Kolon yüksekliği ≤ W920')[2], False)
chk('HE700B ağırlık > 220 (kaldı)', row(R[c3]['rows'], 'Kiriş birim boy ağırlığı ≤ 220')[2], False)
chk('NaN yok', 'NaN' in json.dumps(R), False)
print('TOPLAM', 'GEÇTİ' if bad == 0 else 'KALDI %d' % bad); sys.exit(1 if bad else 0)
