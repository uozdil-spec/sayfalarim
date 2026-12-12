# t228 — ahşap portal: tali aynı seviye + payanda (OCC kesik, çakışma yok)
import asyncio, sys
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
ok=True
def chk(ad,c,info=''):
    global ok;ok&=bool(c);print(('GEÇTİ' if c else 'KALDI'),ad,info)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg,errs=await setup(b,1360)
        for i in range(90):
            if await ev(pg,'!!OK'):break
            await pg.wait_for_timeout(500)
        await ev(pg,"closeModal(false);true")
        for bag in ('gecme','ayni','ust'):
            await ev(pg,"newDoc&&newDoc(true);doc.entities.length=0;true")
            n=await ev(pg,"ahBuild(Object.assign({},YON_AH.sab,{bag:'%s',pay:.6}))"%bag)
            r=await ev(pg,"""(()=>{const a=doc.entities.filter(e=>e.ah),u=um();const z=e=>{const b=OK.getBoundingBox(occShape(e));const mn=b.min||{},mx=b.max||{};return [(mn.z??mn[2]??b.zmin)*u,(mx.z??mx[2]??b.zmax)*u]};
              const kir=a.filter(e=>e.ah.k==='kiris'),tal=a.filter(e=>e.ah.k==='tali'),pay=a.filter(e=>e.ah.k==='pay');
              let ov=0;for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++){try{const c=OK.common(occShape(a[i]),occShape(a[j]));ov+=Math.abs(OK.getVolume(c))*u**3;}catch(er){}}
              return {kz:z(kir[0]),tz:z(tal[0]),np:pay.length,nt:tal.length,ov,pv:pay.map(e=>okVol(e)*u**3)}})()""")
            if bag=='gecme': chk('geçme: tali üstü = kiriş üstü, tali sürekli (2 parça)',abs(r['kz'][1]-r['tz'][1])<1e-6 and r['nt']==2,(r['kz'],r['tz'],r['nt']))
            elif bag=='ayni': chk('aynı seviye: tali üstü = kiriş üstü',abs(r['kz'][1]-r['tz'][1])<1e-6,(r['kz'],r['tz']))
            else: chk('üst üste: tali altı = kiriş üstü',abs(r['kz'][1]-r['tz'][0])<1e-6,(r['kz'],r['tz']))
            chk(bag+': payanda 8 enine + 4 boyuna',r['np']==12,r['np'])
            chk(bag+': elemanlar arası çakışma hacmi 0',r['ov']<1e-9,r['ov'])
            chk(bag+': payanda hacmi > 0',min(r['pv'])>0,r['pv'][:3])
        chk('konsol hata yok',not errs,errs)
        print('TAMAM' if ok else 'HATA');await b.close()
asyncio.run(main())
