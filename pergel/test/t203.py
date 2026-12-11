# t203 — Ahşap üyede uç taşıma (Özellikler x,y,z): boy ve hacim formülle, geri al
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
            r=await ev(pg,"(()=>{const e=doc.entities.find(q=>q.ah&&q.ah.k==='kiris');sel=new Set([e.id]);selChanged();uiProps();return [e.ad,e.ah.cl,document.querySelectorAll('#props input[type=number]').length]})()")
            chk(f'{w}: Özellikler uç kutuları (6) var',r[2]>=6,r)
            ok2=await ev(pg,"(()=>{const e=doc.entities.find(q=>q.ah&&q.ah.k==='kiris');return ahMove(e,1,[0,4,3.4])})()");await pg.wait_for_timeout(800)
            r=await ev(pg,"(()=>{const e=doc.entities.find(q=>q.ah&&q.ah.k==='kiris'&&q.ah.len>4.01);return e?{len:e.ah.len,vol:okVol(e)*um()**3,ad:e.ad,n:doc.entities.filter(q=>q.ah).length}:null})()")
            exp=math.hypot(0,4,3.4-(2.6-.08))
            chk(f'{w}: uç taşındı, boy formülle',ok2 and r and abs(r['len']-exp)<1e-6,r)
            chk(f'{w}: hacim = b·h·boy',r and abs(r['vol']-.08*.16*exp)<1e-6,(r and round(r['vol'],6),round(.08*.16*exp,6)))
            await ev(pg,"undo();true");await pg.wait_for_timeout(500)
            r=await ev(pg,"doc.entities.filter(q=>q.ah&&q.ah.k==='kiris').map(q=>+q.ah.len.toFixed(3))")
            chk(f'{w}: geri al eski boya döner',all(abs(x-4)<1e-6 for x in r),r)
            chk(f'{w}: hata kaydı boş',not errs,errs[:3])
            await pg.close()
        await b.close()
    print('SONUÇ:', 'GEÇTİ' if ok else 'KALDI')
asyncio.run(main())
