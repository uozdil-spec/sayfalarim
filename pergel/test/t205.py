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
        r=await ev(pg,"(()=>{const a=doc.entities.filter(e=>e.ah&&e.ah.k==='ust');const u=um();return a.map(e=>{const bb=occBB(e);return {z0:bb.z[0]*u,y:[bb.P?0:0],bb:[bb.z[0]*u,bb.z[1]*u],v:okVol(e)*u**3}})})()")
        lu=3/math.cos(math.radians(30)); vf=.08*.16*lu
        chk('2 üst başlık',len(r)>=2,len(r))
        chk('topuk: kirişin üstünün altına inmez (z>=2.5)',all(x['bb'][0]>=2.5-1e-4 for x in r),[x['bb'] for x in r])
        chk('kesim hacmi azalttı ama %85 üstü',all(.85*vf<x['v']<vf for x in r),[(round(x['v'],5),round(vf,5)) for x in r])
        chk('hata kaydı boş',not errs,errs[:3])
        await b.close()
    print('SONUÇ:', 'GEÇTİ' if ok else 'KALDI')
asyncio.run(main())
