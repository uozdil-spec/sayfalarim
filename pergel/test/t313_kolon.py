# t313: AISC 358-22 6.7.2 kolon tarafı + bulon kesme/ezilme (t9BCol) + yerli TBDY 9.14; bağımsız el hesabı.
import os, json, math, subprocess, tempfile, sys
HERE = os.path.dirname(os.path.abspath(__file__))
t = open(os.path.join(HERE, '..', 'index.html'), encoding='utf-8').read()
i = t.index('const STLD={'); j = t.index('function showYigma(')
lib = ("const DEP={sys:{}},DEP2={Ct:{}};const TRE=(a,b)=>a,fmt=n=>String(n),esc=s=>String(s),S={lang:'tr'},doc={entities:[]},el=()=>({}),$=()=>null;\n"
       + t[i:j] + "\nmodule.exports={stl9,t9Sec,t9Grade,YON_CE,YON_CEB,stcHole,YON_T9};\n")
d = tempfile.mkdtemp(); open(os.path.join(d, 'lib.js'), 'w').write(lib)
open(os.path.join(d, 'run.js'), 'w').write(r"""const L=require('./lib.js');const C=JSON.parse(require('fs').readFileSync(0,'utf8'));
console.log(JSON.stringify(C.map(c=>{const r=L.stl9(c);if(r.err)return {err:r.err};const K=L.t9Sec(c.kpn||'HE 300 B',c.ur)||L.t9Sec('HE 300 B',c.ur),B=L.t9Sec(c.n,c.ur);
 return {rows:r.rows.map(x=>x.h?['§'+x.h,null,null,'']:[x.k,x.v,x.ok==null?null:x.ok,x.d||'']),uy:r.uy,K:{b:K.P.b,tf:K.tf,tw:K.P.tw,h:K.P.h,r:K.P.r},Gc:L.t9Grade(c.kkl||c.kl,K),Gb:L.t9Grade(c.kl,B),B:{d:B.d,tf:B.tf,bf:B.bf},
  hole:L.stcHole(c.dbt,'std'),fn:L.YON_CEB.fn[c.bk],kal:L.YON_CE.kal[c.lk]};})));""")
BASE = dict(sys='C11', alt='mac', rol='kiris', yon='ydkt', kl='S275', ur='erw', P=0, P2=0, Lb=1.5, kb='', kbk='', nb=2, ust='', Vd=50, ln=5.6, lh=0,
            bc='gen', Hort=3, pz='a', tdp=0, M1=0, M2=0, K=1, L=0, tip='x', U=1, dA=0, e=0, Vu=0, VE=0, Lbay=0, nl='tek', kol=0, di=0, hi=3, I=1,
            Asc=0, Fysc=0, w=0, be=0, dn=0, dcl=300, kt='I', tp=0, bp=0, gb=0, pf=0, pb=0, hst=0, ts=0, kpn='', kkl='', kus='ara', tcp=0, bk='8.8', lk='S275', dbt=0, nbt=0, s1=0, sb=0, tfl=0, hp=0, n='IPE 400')
C = []
def case(**kw): o = dict(BASE); o.update(kw); C.append(o); return len(C) - 1
c1 = case(bc='a4', tp=25, bp=200, gb=110, pf=50, dbt=24, bk='10.9', kpn='HE 300 B')                 # ara kat
c2 = case(bc='a4', tp=25, bp=200, gb=110, pf=50, dbt=24, bk='10.9', kpn='HE 200 A', kus='ust', tcp=15)  # zayıf kolon, üst kat
c3 = case(n='IPE 600', bc='a8s', tp=35, bp=250, gb=130, pf=45, pb=95, hst=200, dbt=27, bk='10.9', ln=7, kpn='HE 400 B', kkl='S355')
c4 = case(bc='a4', tp=25, bp=200, gb=110, pf=50, dbt=24, bk='10.9', kpn='')
c6 = case(n='IPE 240', bc='a4', tp=20, bp=145, gb=90, pf=40, dbt=20, bk='10.9', kpn='HE 400 M', ln=4)
c5 = case(bc='a4', tp=25, bp=200, gb=110, pf=50, dbt=24, bk='10.9', kpn='UPN 300')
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
def hand(nm, ci, e8=False, pb=0, top=False, tcp=0, tp=25, g=110, pf=50, dbt=24):
    r = R[ci]; rs = r['rows']; K = r['K']; B = r['B']; Fyc = r['Gc']['Fy']; Fuc = r['Gc']['Fu']
    bcf, tcf, tcw, dc, kc = K['b'], K['tf'], K['tw'], K['h'], K['tf'] + K['r']; db, tbf, bbf = B['d'], B['tf'], B['bf']
    s = math.sqrt(bcf*g)/2; c = 2*pf + tbf; h0 = db - tbf/2 + pf; h1 = db - 1.5*tbf - pf
    if not e8: Yu = bcf/2*(h1/s + h0/s) + 2/g*(h1*(s + 3*c/4) + h0*(s + c/4) + c*c/2) + g/2
    else:
        a1, a2, a3, a4 = h0 + pb, h0, h1, h1 - pb
        Yu = bcf/2*(a1/s + a4/s) + 2/g*(a1*(pb + c/2 + s) + a2*(pb/2 + c/4) + a3*(pb/2 + c/2) + a4*s) + g/2
    chk(nm + ' Yc', row(rs, 'Kolon başlığı akma çizgisi Yc')[1], Yu)
    Mf = row(rs, 'Muc')[1]*1e6; Vu = row(rs, 'Vuc')[1]*1e3; Ffu = Mf/(db - tbf)
    tq = math.sqrt(1.11*Mf/(Fyc*Yu)); x = row(rs, 'Kolon başlığı eğilmesi'); chk(nm + ' tcf,req', x[1], tq); chk(nm + ' tcf bayrağı', x[2], tcf >= tq)
    fb = Fyc*Yu*tcf**2/(db - tbf); chk(nm + ' başlık φRn', row(rs, 'Başlık eşdeğer kuvveti')[1], fb/1000)
    Ct = .5 if top else 1; lb = tbf + 2*tp; wy = (6*Ct*kc + lb)*Fyc*tcw; chk(nm + ' gövde akması', row(rs, 'Kolon gövdesi yerel akması')[1], wy/1000)
    rr = (tcw/tcf)**1.5; qq = math.sqrt(200000*Fyc*tcf/tcw); lr = lb/dc
    cp = .75*((.4*tcw**2*(1 + 3*lr*rr)*qq if lr <= .2 else .4*tcw**2*(1 + (4*lr - .2)*rr)*qq) if top else .8*tcw**2*(1 + 3*lr*rr)*qq)
    chk(nm + ' buruşma', row(rs, 'Kolon gövdesi yerel buruşması')[1], cp/1000)
    mn = min(fb, wy, cp); need = Ffu > mn + 1e-6
    if need:
        chk(nm + ' Fsu', row(rs, 'Süreklilik levhası gerekli kuvveti')[1], (Ffu - mn)/1000)
        t_ = tcp or tbf; ps = pf + (tbf - t_)/2; psi = min(ps, s); pso = ps
        if not e8: Ys = bcf/2*(h1*(1/s + 1/psi) + h0*(1/s + 1/pso)) + 2/g*(h1*(s + psi) + h0*(s + pso))
        else: Ys = bcf/2*(a1/s + a2/pso + a3/psi + a4/s) + 2/g*(a1*(s + pb/4) + a2*(pso + 3*pb/4) + a3*(psi + pb/4) + a4*(s + 3*pb/4) + pb*pb) + g
        chk(nm + ' rijitleştirilmiş tcf,req', row(rs, 'Süreklilik levhalı başlık')[1], math.sqrt(1.11*Mf/(Fyc*Ys)))
    else: chk(nm + ' süreklilik gerekmiyor', row(rs, 'Süreklilik levhası (AISC')[2], True)
    nb = 8 if e8 else 4; Ab = math.pi*dbt**2/4; Fnv = r['fn'][1]; dh = r['hole'][0]
    chk(nm + ' bulon kesme 358', row(rs, 'Bulon kesmesi Vu ≤ φn')[1], .9*nb*Fnv*Ab/1000)
    chk(nm + ' bulon kesme yerli', row(rs, 'Bulon kesmesi (Denk 13.10b)')[1], .75*nb*Fnv*Ab/1000)
    Fup = r['kal'][1 if tp > 40 and len(r['kal']) > 1 else 0][1]
    lcs = [pb - dh, c - dh, pb - dh, 1e9] if e8 else [c - dh, 1e9]
    def sm(tt, Fu): return 2*sum(min(1.2*max(0, l)*tt*Fu, 2.4*dbt*tt*Fu) for l in lcs)
    chk(nm + ' ezilme levha 358', row(rs, 'Ezilme, alın levhası Vu')[1], .9*sm(tp, Fup)/1000)
    chk(nm + ' ezilme kolon 358', row(rs, 'Ezilme, kolon başlığı Vu')[1], .9*sm(tcf, Fuc)/1000)
    chk(nm + ' ezilme kolon yerli', row(rs, 'Ezilme, kolon başlığı (Denk 13.14')[1], .75*sm(tcf, Fuc)/1000)
    Gb = r['Gb']; Gc = r['Gc']; t1 = .4*math.sqrt(1.8*bbf*tbf*Gb['Ry']*Gb['Fy']/(Gc['Ry']*Gc['Fy']))
    chk(nm + ' TBDY 9.14a', row(rs, 'tcf ≥ 0,4·√')[1], t1); chk(nm + ' TBDY 9.14b', row(rs, 'tcf ≥ bbf/6')[1], bbf/6)
    # Çelik Esaslar 2018 13.9 (resmî metin, RG 30333 s. 296–298)
    chk(nm + ' 13.9 Ff', row(rs, 'Kolon başlığı gereken kuvveti')[1], Ffu/1000)
    fbD = .9*6.25*Fyc*tcf**2*(.5 if top else 1); chk(nm + ' 13.24', row(rs, 'Başlıkta yerel eğilme')[1], fbD/1000)
    wyD = 1.0*Fyc*tcw*((2.5 if top else 5)*kc + lb); chk(nm + ' 13.25', row(rs, 'Gövdede yerel akma')[1], wyD/1000)
    cpD = .75*((.4*tcw**2*(1 + 3*lr*rr)*qq if lr <= .2 else .4*tcw**2*(1 + (4*lr - .2)*rr)*qq) if top else .8*tcw**2*(1 + 3*lr*rr)*qq)
    chk(nm + ' 13.26', row(rs, 'Gövdede yerel buruşma')[1], cpD/1000)
    mD = min(fbD, wyD, cpD); x = row(rs, 'Rijitlik (süreklilik) levhası, Çelik Esaslar 13.9')
    if Ffu > mD + 1e-6: chk(nm + ' 13.9 levha kuvveti', x[1], (Ffu - mD)/1000)
    else: chk(nm + ' 13.9 levha gerekmiyor', x[2], True)
    chk(nm + ' EKSİK kalmadı', any('EKSİK' in (y[3] or '') or 'EKSİK' in y[0] for y in rs), False)
    chk(nm + ' YABANCI kolon başlığı', any(x[0].startswith('§YABANCI STANDART: ANSI/AISC 358-22 6.7.2') for x in rs), True)
    chk(nm + ' YERLİ kolon başlığı', any(x[0].startswith('§YERLİ: TBDY 2018 9.3.4.3') for x in rs), True)
    chk(nm + ' fark satırı', row(rs, 'Fark (yabancı / yerli)') is not None, True)
    chk(nm + ' neden notu', any('Neden YABANCI STANDART (kolon tarafı)' in u for u in r['uy']), True)
    return need, Vu
n1, _ = hand('HE300B', c1)
n2, _ = hand('HE200A üst', c2, top=True, tcp=15)
chk('zayıf kolonda süreklilik levhası gerekli', n2, True)
chk('üst kat notu', any('kolon ucuna uzaklığın s’den büyük' in u for u in R[c2]['uy']), True)
n3, _ = hand('8ES HE400B S355', c3, e8=True, pb=95, tp=35, g=130, pf=45, dbt=27)
n6, _ = hand('IPE240 / HE400M', c6, tp=20, g=90, pf=40, dbt=20)
chk('güçlü kolonda süreklilik levhası gerekmiyor', n6, False)
chk('profil yok uyarısı', any('kolon profilini gir' in u for u in R[c4]['uy']), True)
chk('kutu kolon uyarısı', any('yalnız I profil kolon' in u for u in R[c5]['uy']), True)
chk('NaN yok', 'NaN' in json.dumps(R), False)
print('TOPLAM', 'GEÇTİ' if bad == 0 else 'KALDI %d' % bad); sys.exit(1 if bad else 0)
