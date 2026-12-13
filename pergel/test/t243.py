# t243: Hafif çelik canlı deneme düzeltmeleri (13.12.2026).
# (a) showHcBina OCC yüklenmeden de açılır (okNeed yalnız hcbBuild/Kur'da).
# (b) İnşaat metrajı (showInsQ) hafif çelik / çelik / ahşap satırlarını da gösterir; kata bağlı olmayan elemanlar yalnız Toplam'da.
import os, json, subprocess, tempfile, re
HERE = os.path.dirname(os.path.abspath(__file__))
t = open(os.path.join(HERE, '..', 'index.html'), encoding='utf-8').read()
def seg(a, b): i = t.index(a); j = t.index(b, i); return t[i:j]
ok = 0; bad = 0
def chk(c, m):
    global ok, bad
    if c: ok += 1
    else: bad += 1; print('HATA:', m)
sb = seg('function showHcBina(', '\n')
chk('if(!okNeed())' not in sb[:160], 'showHcBina başında okNeed var')
chk(seg('function hcbBuild(', '\n')[:60].find('okNeed') > 0, 'hcbBuild okNeed yok')
lib = ("const TRE=(a,b)=>a,fmt=n=>String(n),esc=s=>String(s),L=k=>k;let MOD=null,TOAST=null;\n"
       "const openModal=(t,h,b)=>{MOD=h;},toast=m=>{TOAST=m;},closeModal=()=>{},showTakeoff=()=>{},layerOn=e=>e.on!==false,entQty=e=>({vol:e.v||0});\n"
       "const bldDoc=()=>({k:[{id:'k1',ad:'K1',kot:0},{id:'k2',ad:'K2',kot:3}]}),insQ=L=>L.length?[{type:'Beton C30',n:L.length,len:0,area:0,vol:L.reduce((s,e)=>s+e.v,0),ton:0}]:[];\n"
       "const stlKg=e=>e.stl.len*e.stl.G,ahMat=()=>({ro:500});let doc={entities:[]};\n"
       + seg('const HCN=', '\n') + '\n' + seg('const STN=', '\n') + '\n'
       + seg('function hcsRows(', 'function hcbQtyHtml(')
       + seg('function stlRows(', 'function stlList(')
       + seg('function ahRows(', 'function insRows(')
       + seg('function insXRows(', '\nfunction takeoffRows(')
       + "\nmodule.exports={run:E=>{doc.entities=E;MOD=null;TOAST=null;showInsQ();return {MOD,TOAST};}};\n")
d = tempfile.mkdtemp(); open(os.path.join(d, 'lib.js'), 'w').write(lib)
open(os.path.join(d, 'run.js'), 'w').write("""const L=require('./lib.js'),C=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(JSON.stringify(C.map(L.run)));""")
hc = lambda n, ln, G, k='dikme', kat=None: dict(hcs=dict(k=k, n=n, len=ln, G=G), v=.001, **({'kat': kat} if kat else {}))
C = [
  [],                                                                                     # 0 boş → uyarı
  [hc('C 89×41×11 t1', 2.792, 1.457), hc('C 89×41×11 t1', 2.792, 1.457)],                 # 1 yalnız hafif çelik
  [dict(st={'k': 'kolon'}, kat='k1', v=.72), hc('C 89×41×11 t1', 2, 1.5, kat='k2'),
   dict(stl=dict(k='kolon', n='HE 200 A', len=3, G=42.3), v=.01, kat='k1'),
   dict(ah=dict(k='kiris', mal='masif', sn='C24', b=10, h=20, len=4), v=.08)],            # 2 karışık
  [hc('C 89×41×11 t1', 2, 1.5, kat='k1') | {'on': False}],                               # 3 kapalı katman → uyarı
]
r = json.loads(subprocess.run(['node', os.path.join(d, 'run.js')], input=json.dumps(C), capture_output=True, text=True).stdout or '[]')
chk(r[0]['TOAST'] and not r[0]['MOD'], 'boş çizimde uyarı yok')
m = r[1]['MOD'] or ''
chk(not r[1]['TOAST'] and 'C 89×41×11 t1' in m, 'yalnız hafif çelik pencere açılmadı')
kg = 2 * 2.792 * 1.457 / 1000                                                             # 0.008136 ton
chk(str(round(kg, 3)) in m, f'hafif çelik ton {round(kg,3)} yok')
row = re.search(r'<tr><td>[^<]*C 89×41×11 t1</td><td>ton</td>(.*?)</tr>', m)
chk(row and row.group(1).count('–') == 2, 'kata bağlı olmayan eleman kat sütununda görünüyor')
chk('Toplam sütununda' in m, 'not satırı yok')
m = r[2]['MOD'] or ''
chk('Beton C30' in m and 'HE 200 A' in m and 'C24' in m, 'karışık satırlar eksik')
row = re.search(r'<tr><td>[^<]*C 89×41×11 t1</td><td>ton</td><td>([^<]*)</td><td>([^<]*)</td><td><b>([^<]*)</b>', m)
chk(row and row.group(1) == '–' and row.group(2) == '0.003' and row.group(3) == '0.003', f'K2 hafif çelik satırı yanlış {row and row.groups()}')
row = re.search(r'HE 200 A</td><td>ton</td><td>([^<]*)</td><td>([^<]*)</td><td><b>([^<]*)</b>', m)
chk(row and row.groups() == ('0.127', '–', '0.127'), f'çelik satırı yanlış {row and row.groups()}')   # 3×42.3=126.9 kg
row = re.search(r'C24 10×20 cm</td><td>ton</td><td>([^<]*)</td><td>([^<]*)</td><td><b>([^<]*)</b>', m)
chk(row and row.groups() == ('–', '–', '0.04'), f'ahşap satırı yanlış {row and row.groups()}')       # .08 m³ × 500 = 40 kg
chk(r[3]['TOAST'] and not r[3]['MOD'], 'kapalı katman uyarı vermedi')
print(f'{ok}/{ok+bad}', 'TAMAM' if not bad else 'HATA')
