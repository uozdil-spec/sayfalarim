# t180 — Merdiven/korkuluk/asansör kuyusu/çatı merdiven evi yükleri analizde: elle toplam (25·hacim + kaplama + TS 498 merdiven 3,5), denge, temel payı
import asyncio, sys, json
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
ok=True
def chk(ad,c,info=''):
    global ok;ok&=bool(c);print(('GEÇTİ' if c else 'KALDI'),ad,info)
Q=r"""(()=>{const m=um(),y=yukDoc(),M=anaModel(),R=feSolve(M,y),E=doc.entities.filter(e=>e.ar&&['merdiven','rampa','korkuluk','asansor','kova'].includes(e.ar.k)&&!e.ar.yer);
  let G=0,Qq=0,fnd=0;const ks=bldDoc().k.slice().sort((a,c)=>a.kot-c.kot);for(const e of E){const b=OK.getBoundingBox(occShape(e)),mn=b.min?[b.min.x??b.min[0],b.min.y??b.min[1]]:[b.xmin,b.ymin],mx=b.max?[b.max.x??b.max[0],b.max.y??b.max[1]]:[b.xmax,b.ymax],A=(mx[0]-mn[0])*(mx[1]-mn[1])*m*m,st=e.ar.k==='merdiven'||e.ar.k==='rampa';
    const g=(e.ar.boru||e.fin==='inox'?78.5:25)*okVol(e)*m**3+(st?(+y.g||0)*A:0),q=st?3.5*A:e.ar.k==='kova'?((y.qc!=null&&y.qc!=='')?+y.qc:2)*A:0;G+=g;Qq+=q;const roof=e.ar.k==='kova'||(e.ar.k==='asansor'&&e.ar.tepe);if(!roof&&e.kat===ks[0].id)fnd+=(g+q)/2;}
  return {n:E.length,G,Q:Qq,fnd,WG:M.W.ar.G,WQ:M.W.ar.Q,Wf:M.W.fnd,app:R.stat.applied,Rz:R.stat.R.z,lost:M.lost,pl:M.PL.filter(p=>E.some(e=>e.id===p.e)).reduce((s,p)=>s+p.P,0)};})()"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg,errs=await setup(b,1360)
        for i in range(60):
            if await ev(pg,'!!OK'):break
            await pg.wait_for_timeout(500)
        for nm,js in [('örnek 2 kat',"doc.entities=[];insSample();true"),('5 kat asansörlü',"(()=>{binaBuild(Object.assign({},BINA0,{nk:5,duv:false,pf:false}));return true})()")]:
            await ev(pg,js);await pg.wait_for_timeout(1200)
            r=await ev(pg,Q);print(nm,json.dumps(r))
            chk(nm+': öz ağırlık + kaplama (elle) = modeldeki',abs(r['G']-r['WG'])<1e-6*r['G'] and r['n']>0,(r['G'],r['WG']))
            chk(nm+': hareketli (konut merdiveni 3,5 + kova çatısı) = modeldeki',abs(r['Q']-r['WQ'])<1e-6*max(1,r['Q']),(r['Q'],r['WQ']))
            chk(nm+': düğüm yükleri + temel payı = toplam',abs(r['pl']+r['Wf']-r['G']-r['Q'])<1e-6*r['G'] and abs(r['fnd']-r['Wf'])<1e-6*r['G'],(r['pl'],r['Wf'],r['fnd']))
            chk(nm+': düşey denge, kayıp yük yok',abs(r['app']-r['Rz'])<1e-6*r['app'] and not r['lost'],(r['app'],r['Rz'],r['lost']))
        chk('tarayıcı hata kaydı boş',not errs,errs)
        await b.close()
    print('SONUÇ',ok);sys.exit(0 if ok else 1)
asyncio.run(main())
