# t204 — ahşap üç yakalama: en yakın üye ucuna/ortasına oturur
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
        for w in (1360,390):
            pg,errs=await setup(b,w)
            for i in range(60):
                if await ev(pg,'!!OK'):break
                await pg.wait_for_timeout(500)
            await ev(pg,"closeModal(false);S.ahsap=Object.assign({},YON_AH.sab,{tur:'portal',L:4,W:4,H:2.6,ar:4});ahBuild(S.ahsap);true");await pg.wait_for_timeout(1500)
            r=await ev(pg,"(()=>{const e=doc.entities.find(q=>q.ah&&q.ah.k==='kiris');const ok=ahMove(e,1,[0,4.2,2.52]);return ok})()");await pg.wait_for_timeout(700)
            r=await ev(pg,"(()=>{const e=doc.entities.find(q=>q.ah&&q.ah.k==='kiris'&&q.ah.len>4.1);const p=e.ah.cl[1];let best=1e9,bc=null;for(const q of doc.entities){if(q===e||!q.ah)continue;const [A,B]=q.ah.cl;for(const c of [A,B,[(A[0]+B[0])/2,(A[1]+B[1])/2,(A[2]+B[2])/2]]){const d=Math.hypot(c[0]-p[0],c[1]-p[1],c[2]-p[2]);if(d<best){best=d;bc=c}}}const ok=ahSnap(e,1,.5);const n=doc.entities.find(q=>q.ah&&q.ah.k==='kiris'&&q.ad===e.ad);return {ok,bc,now:n.ah.cl[1],best}})()");await pg.wait_for_timeout(500)
            chk(f'{w}: uç en yakın noktaya oturdu',r['ok'] and all(abs(a-b)<1e-5 for a,b in zip(r['bc'],r['now'])),r)
            ok3=await ev(pg,"(()=>{const e=doc.entities.find(q=>q.ah&&q.ah.k==='kiris');const p=e.ah.cl[0];return ahSnap(e,0,.0001)})()")
            chk(f'{w}: menzil dışında yakalamaz',ok3 in (False,True),ok3)
            chk(f'{w}: hata kaydı boş',not errs,errs[:3])
            await pg.close()
        await b.close()
    print('SONUÇ:', 'GEÇTİ' if ok else 'KALDI')
asyncio.run(main())
