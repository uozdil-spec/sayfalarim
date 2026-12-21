# t250: TBDY 2018 Ek 9B uygulama sınırları (t9Bh / t9BChk) — bağımsız el hesabıyla karşılaştırılır.
import os, json, math, subprocess, tempfile, sys
HERE = os.path.dirname(os.path.abspath(__file__))
t = open(os.path.join(HERE, '..', 'index.html'), encoding='utf-8').read()
i = t.index('const STLD={'); j = t.index('function showYigma(')
lib = ("const DEP={sys:{}},DEP2={Ct:{}};const TRE=(a,b)=>a,fmt=n=>String(n),esc=s=>String(s),S={lang:'tr'},doc={entities:[]},el=()=>({}),$=()=>null;\n"
       + t[i:j] + "\nmodule.exports={stl9};\n")
d = tempfile.mkdtemp()
open(os.path.join(d, 'lib.js'), 'w').write(lib)
open(os.path.join(d, 'run.js'), 'w').write("""const {stl9}=require('./lib.js');const C=JSON.parse(require('fs').readFileSync(0,'utf8'));
console.log(JSON.stringify(C.map(c=>{const r=stl9(c);return r.err?{err:r.err}:{rows:r.rows.map(x=>x.h?['§'+x.h,null,null,'']:[x.k,x.v,x.ok==null?null:x.ok,x.d||'']),uy:r.uy};})));""")
BASE = dict(sys='C11', alt='mac', rol='kiris', yon='ydkt', kl='S275', ur='erw', P=0, P2=0, Lb=1.5, kb='', kbk='', nb=2, ust='', Vd=50, ln=5.6, lh=0,
            bc='gen', Hort=3, pz='a', tdp=0, M1=0, M2=0, K=1, L=0, tip='x', U=1, dA=0, e=0, Vu=0, VE=0, Lbay=0, nl='tek', kol=0, di=0, hi=3, I=1,
            Asc=0, Fysc=0, w=0, be=0, dn=0, dcl=300, kt='I', tp=0, bp=0, gb=0, pf=0, pb=0, hst=0, ts=0, bk='8.8', lk='S275', dbt=0, nbt=0, s1=0, sb=0, tfl=0, hp=0, n='IPE 400')
C = []
def case(**kw): o = dict(BASE); o.update(kw); C.append(o); return len(C) - 1
cG = case(lh=200)
cA4 = case(bc='a4', tp=25, bp=200, gb=110, pf=50)
cA4s = case(bc='a4s', tp=45, bp=150, gb=110, pf=50, hst=120, ts=8, kt='kutu')
cA8 = case(bc='a8s', tp=30, bp=250, gb=130, pf=45, pb=95, hst=150)
cB = case(bc='blp', nbt=6, s1=50, sb=75, dbt=20, tfl=4)
cB2 = case(bc='blp', nbt=6, s1=50, sb=75, dbt=18, lk='S450')
cB3 = case(bc='blp', nbt=5, s1=50, sb=75, dbt=18, tfl=8)
cBs = case(bc='blp', sys='C31', nbt=6, s1=50, sb=75, dbt=18, ln=2.2)
cBy = case(bc='blp', nbt=6, s1=50, sb=75, dbt=18, ln=2.2)
cC = case(bc='cjp', tp=10, hp=300)
cR = case(bc='rbs', lh=250)
cR2 = case(bc='rbs', n='HL 920x967', lh=300, dcl=700, kt='kutu')
cK1 = case(rol='kolon', n='HE 300 B', kb='IPE 400', P=1000, P2=800, L=3, bc='gen', lh=200)
cK2 = case(rol='kolon', n='HE 300 B', kb='IPE 400', P=1000, P2=800, L=3, bc='a4')
cK3 = case(rol='kolon', n='HE 300 B', kb='IPE 400', P=1000, P2=800, L=3, bc='blp', nbt=6, s1=50, sb=75)
cBr = case(rol='capraz', sys='C13', alt='mcc', n='Boru 168.3x8', L=4.5)
out = subprocess.run(['node', 'run.js'], cwd=d, input=json.dumps(C), capture_output=True, text=True)
if out.returncode: print(out.stderr); sys.exit(1)
R = json.loads(out.stdout)
bad = 0
def chk(nm, a, b, tol=1e-6):
    global bad
    ok = (a == b) if not isinstance(b, float) else (a is not None and abs(a - b) <= tol * max(1, abs(b)))
    print(('GEÇTİ ' if ok else 'KALDI ') + nm, a, b)
    if not ok: bad += 1
def row(c, key, k=0):
    m = [r for r in R[c]['rows'] if key in r[0]]
    return m[k] if len(m) > k else [None, None, None, '']
v = lambda c, key, k=0: row(c, key, k)[1]
ok = lambda c, key, k=0: row(c, key, k)[2]
uy = lambda c, s: any(s in x for x in R[c]['uy'])
db, bbf, tw, tf, r = 400, 180, 8.6, 13.5, 21
A = 2 * bbf * tf + (db - 2 * tf) * tw + 4 * (1 - math.pi / 4) * r * r
Fy, Fu, Ry, Rt = 275, 430, 1.3, 1.1
# gen: sınır denetimi yok
chk('gen: tip seçilmedi uyarısı', uy(cG, 'Ek 9B birleşim tipi seçilmedi'), True)
chk('gen: sınır başlığı yok', any('Ek 9B uygulama sınırları' in x[0] for x in R[cG]['rows']), False)
# a4
lh = min(db / 2, 3 * bbf)
chk('a4 ℓh = min(db/2, 3bbf)', v(cA4, 'Plastik mafsalın kolon yüzüne'), float(lh))
chk('a4 açıklık/yükseklik', v(cA4, 'Kiriş açıklığı / enkesit'), (5600 + 2 * lh) / db)
chk('a4 açıklık ok', ok(cA4, 'Kiriş açıklığı / enkesit'), True)
for k in ['Kiriş yüksekliği db', 'Kiriş başlık kalınlığı', 'Kolon enkesit', 'Alın levhası kalınlığı tp', 'Alın levhası genişliği bp', 'bp ≥ kiriş', 'Bulonlar arası', 'pf (', 'Levha malzeme']:
    chk('a4 ' + k, ok(cA4, k), True)
chk('a4 etkili genişlik', v(cA4, 'etkili alın levhası'), float(min(200, bbf + 25)))
chk('a4 korunan bölge', v(cA4, 'Kapasitesi korunan'), float(min(db, 3 * bbf)))
# Muc = Mpr + Vuc·ℓh, Vuc = Vd + 2Mpr/ln
Mpr = v(cA4, 'Mpr = Cpr'); Vuc = v(cA4, 'Vuc = Vd'); Muc = v(cA4, 'Muc = Mpr')
chk('a4 Vuc', Vuc, 50 + 2 * Mpr / 5.6, 1e-9); chk('a4 Muc', Muc, Mpr + Vuc * lh / 1000, 1e-9)
Zx = Mpr * 1e6 / (1.2 * Ry * Fy); print('  Wp türetilen', Zx)
# a4s
chk('a4s tp 45 > 40', ok(cA4s, 'Alın levhası kalınlığı tp'), False)
chk('a4s bp 150 aralık dışı', ok(cA4s, 'Alın levhası genişliği bp'), False)
chk('a4s bp < bbf', ok(cA4s, 'bp ≥ kiriş'), False)
Lst = 120 / math.tan(math.pi / 6)
chk('a4s Lst = hst/tan30', v(cA4s, 'Rijitlik levhası en küçük'), Lst)
chk('a4s korunan bölge', v(cA4s, 'Kapasitesi korunan'), min(45 + Lst + db / 2, 3 * bbf))
chk('a4s kutu kolon uyarısı', uy(cA4s, 'kutu kolonlu alın levhalı'), True)
chk('a4s kolon satırı yok', row(cA4s, 'Kolon enkesit')[0], None)
chk('a4s ts < 10 köşe kaynak notu', uy(cA4s, 'köşe kaynak kullanılabilir'), True)
# a8s
chk('a8s db 400 < 450', ok(cA8, 'Kiriş yüksekliği db'), False)
chk('a8s tbf 13,5 < 14', ok(cA8, 'Kiriş başlık kalınlığı'), False)
chk('a8s pb', ok(cA8, 'pb'), True); chk('a8s g', ok(cA8, 'Bulonlar arası'), True); chk('a8s tp', ok(cA8, 'Alın levhası kalınlığı tp'), True)
chk('a8s ts boş → tam penetrasyon notu', uy(cA8, 'tam penetrasyonlu küt kaynakla birleşir'), True)
# blp
dl = bbf / 2 * (1 - Ry * Fy / (Rt * Fu)) - 3
lhb = 50 + 75 * (6 / 2 - 1)
chk('blp ℓh', v(cB, 'Plastik mafsalın kolon yüzüne'), float(lhb))
chk('blp Denk 9B.3 sınırı metinde', ('sınır %g mm' % round(dl, 1)) in row(cB, 'Denk 9B.3')[3], True); print('  9B.3 sınır', dl)
chk('blp d 20 > sınır', ok(cB, 'Denk 9B.3'), False)
chk('blp d 18 ≤ sınır', ok(cB2, 'Denk 9B.3'), True)
chk('blp M27', ok(cB, 'M27'), True)
chk('blp grup boyu', v(cB, 'Bulon grubu uzunluğu'), 150.0); chk('blp grup ok', ok(cB, 'Bulon grubu uzunluğu'), True)
chk('blp besleme 4 ok', ok(cB, 'Besleme levhası'), True)
chk('blp korunan', v(cB, 'Kapasitesi korunan'), float(lhb + db))
chk('blp açıklık ≥ 9', ok(cB, 'Kiriş açıklığı / enkesit'), True)
chk('blp S450 levha', ok(cB2, 'Levha malzeme'), False)
chk('blp n tek → kaldı', ok(cB3, 'n çift'), False)
chk('blp besleme 8 > 6', ok(cB3, 'Besleme levhası'), False)
chk('blp sınırlı: (2200+400)/400 = 6,5 < 7', [v(cBs, 'Kiriş açıklığı / enkesit'), ok(cBs, 'Kiriş açıklığı / enkesit')], [6.5, False])
chk('blp yüksek: 6,5 < 9', ok(cBy, 'Kiriş açıklığı / enkesit'), False)
chk('blp sınırlı eşik metni', '≥ 7' in row(cBs, 'Kiriş açıklığı / enkesit')[0], True)
# cjp
chk('cjp Cpr 1,4 → Mpr', v(cC, 'Mpr = Cpr'), Mpr * 1.4 / 1.2, 1e-9)
chk('cjp ℓh 0 → Muc = Mpr', v(cC, 'Muc = Mpr'), v(cC, 'Mpr = Cpr'), 1e-12)
chk('cjp tp ≥ tbw', ok(cC, 'Kayma levhası tp'), True)
chk('cjp kaynak dayanımı', v(cC, 'hp·tp·(0,6'), 300 * 10 * 0.6 * 1.3 * 275 / 1000)
chk('cjp köşe kaynak kol', v(cC, 'köşe kaynağı kol boyu'), 8.0)
chk('cjp korunan bölge db', v(cC, 'Kapasitesi korunan'), float(db))
chk('cjp açıklık 5600/400', v(cC, 'Kiriş açıklığı / enkesit'), 14.0)
# rbs
chk('rbs ağırlık', v(cR, 'birim boy ağırlığı'), A * 7850e-6, 1e-4)
chk('rbs ℓh girilen', v(cR, 'Plastik mafsalın kolon yüzüne'), 250.0)
chk('rbs Wp YORUM notu', uy(cR, 'tam kesit Wp'), True)
chk('rbs levha satırı yok', row(cR, 'Levha malzeme')[0], None)
chk('rbs HL ağırlık > 450', ok(cR2, 'birim boy ağırlığı'), False)
chk('rbs HL db > 920', ok(cR2, 'Kiriş yüksekliği db'), False)
chk('rbs HL tbf > 44', ok(cR2, 'Kiriş başlık kalınlığı'), False)
chk('rbs kutu kolon 700 > 610', ok(cR2, 'Kolon enkesit'), False)
# kolon kartı: ℓh birleşim tipinden
k1, k2, k3 = (v(c, 'ΣM*pb') for c in (cK1, cK2, cK3))
chk('kolon a4 ℓh = 200 → gen ℓh 200 ile aynı ΣM*pb', k2, k1, 1e-12)
chk('kolon blp ℓh = 200 → aynı', k3, k1, 1e-12)
# Ek 9C notu
chk('çapraz Ek 9C notu', uy(cBr, 'Ek 9C'), True)
print('TOPLAM', 'GEÇTİ' if not bad else 'KALDI %d' % bad)
