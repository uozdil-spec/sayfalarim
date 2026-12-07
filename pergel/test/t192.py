# t192 — Ek 12 canlandırma: her biri hatasız çalışır, beklenen nesneyi üretir, sonunda çizim geri gelir
import asyncio, sys, json
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
ok=True
def chk(ad,c,info=''):
    global ok;ok&=bool(c);print(('GEÇTİ' if c else 'KALDI'),ad,info)
EXP={'circle':(lambda r:'circle' in r['k']),'poly':(lambda r:'poly' in r['k']),'box':(lambda r:'box' in r['k'] and r['n']==1),
 'copy':(lambda r:r['n']==3),'rotate':(lambda r:r['n']==1),'offset':(lambda r:r['n']==2),'dimlin':(lambda r:r['n']==2),'area':(lambda r:r['n']>=1),
 'kiris':(lambda r:'kiris' in r['k']),'doseme':(lambda r:'doseme' in r['k']),'duvar':(lambda r:'duvar' in r['k']),'temel':(lambda r:'temel' in r['k'])}
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        for w in (1360,390):
            pg,errs=await setup(b,w)
            for i in range(60):
                if await ev(pg,'!!OK'):break
                await pg.wait_for_timeout(500)
            await ev(pg,"closeModal(false);DEMO.k=0.15;true")
            await ev(pg,"(()=>{const e={t:'line',l:doc.active,p1:[0,0,0],p2:[123,0,0]};addEnt(e);rebuildAll();return 1})()")
            e0=await ev(pg,"JSON.stringify(doc.entities)")
            for t,f in EXP.items():
                await ev(pg,f"howDemo('{t}');true")
                for i in range(120):
                    await pg.wait_for_timeout(250)
                    if not await ev(pg,"DEMO.on"):break
                r=await ev(pg,"DEMO.res")
                same=await ev(pg,"JSON.stringify(doc.entities)")==e0
                chk(f'{w}px {t}: beklenen sonuç, çizim geri geldi',f(r) and same and (t=='box' or not r['modal']),(r['k'],r['n'],same,r['modal']))
            chk(f'{w}px hata kaydı boş',not errs,errs[:3])
            await pg.close()
        await b.close()
    print('SONUÇ:', 'GEÇTİ' if ok else 'KALDI')
asyncio.run(main())
