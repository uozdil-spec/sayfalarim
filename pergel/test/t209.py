# t209 — kısa kazık Winkler sonlu eleman: rijit sınır ve uzun kazık sürekliliği
import asyncio, sys, math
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
        for i in range(60):
            if await ev(pg,'!!OK'):break
            await pg.wait_for_timeout(500)
        EI=5000.;k=20000.;lam=(k/(4*EI))**.25
        # rijit sınır (λL=.3): y0 ≈ H/(k·L)
        L=.3/lam;r=await ev(pg,f"kzHead(100,{lam},{k},{EI},{L})")
        chk('rijit kazık y0≈H/(kL)',r['fe'] and abs(r['y0']-100/(k*L))/(100/(k*L))<.03,(r['y0'],100/(k*L)))
        # süreklilik: λL=3.12 (FE) ile 3.16 (kapalı çözüm)
        a=await ev(pg,f"kzHead(100,{lam},{k},{EI},{3.12/lam})");c=await ev(pg,f"kzHead(100,{lam},{k},{EI},{3.16/lam})")
        chk('FE ↔ Hetényi sürekliliği (M0, y0 ≤%3)',a['fe'] and not c['fe'] and abs(a['M0']-c['M0'])/c['M0']<.03 and abs(a['y0']-c['y0'])/c['y0']<.03,(a,c))
        chk('hata kaydı boş',not errs,errs[:3])
        await b.close()
    print('SONUÇ:', 'GEÇTİ' if ok else 'KALDI')
asyncio.run(main())
