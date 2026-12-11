# t205 — makas üst başlık uç kesimleri (topuk yatay, mahya şakül)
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
        await ev(pg,"closeModal(false);true")
        await ev(pg,"S.ahsap=Object.assign({},YON_AH.sab,{tur:'makas',L:2,W:6,H:2.5,ar:2,egim:30,kol:'12x12',kir:'8x16',tal:'5x10'});ahBuild(S.ahsap);true");await pg.wait_for_timeout(2500)
        r=await ev(pg,"(()=>{const L=ahList().find(x=>x.k==='ust');const t=doc.entities.filter(e=>e.ah&&e.ah.k==='ust').reduce((s,e)=>s+okVol(e),0)*um()**3;return {V:L.V,t,f:L.L*.08*.16}})()")
        chk('metraj hacmi = gerçek OCC hacmi (kesimli)',abs(r['V']-r['t'])<1e-9 and r['V']<r['f'],r)
        chk('hata kaydı boş',not errs,errs[:3])
        await b.close()
    print('SONUÇ:', 'GEÇTİ' if ok else 'KALDI')
asyncio.run(main())
