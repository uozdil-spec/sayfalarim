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
        r=await ev(pg,"(()=>{const e=doc.entities.find(x=>x.ah&&x.ah.k==='ust');const c=e.ah.cl;const ok=ahMove(e,1,[c[1][0],c[1][1],c[1][2]+0.2]);const n=doc.entities.filter(x=>x.ah&&x.ah.k==='ust'&&x.ah.cl[1][2]>c[1][2]+0.1)[0];return {ok,kes:!!(n&&n.ah.kes),z0:n?occBB(n).z[0]*um():null}})()")
        chk('taşınan üst başlıkta topuk kesimi korunur',r['ok'] and r['kes'] and r['z0']>=2.5-1e-4,r)
        chk('hata kaydı boş',not errs,errs[:3])
        await b.close()
    print('SONUÇ:', 'GEÇTİ' if ok else 'KALDI')
asyncio.run(main())
