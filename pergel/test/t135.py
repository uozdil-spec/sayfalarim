import asyncio, sys, math
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg, errs = await setup(b, 1360)
        for i in range(40):
            if await ev(pg,'!!OK'):break
            await pg.wait_for_timeout(500)
        r=await ev(pg,"""(()=>{loadDoc(newDoc());S.ws='gen';wsSet('ins');binaBuild(Object.assign({},BINA0,{nk:4,nb:0,sys:'A15',tem:'tekil'}));closeModal(false);doc.yuk=Object.assign({},yukDoc(),{ss:1.2,s1:.35,zs:'ZC'});
          const R=feSolve(anaModel(),yukDoc(),{crack:true});const o={cc:25,pe:8,all:false,sem:200,mom:'auto'};const ws=rcAllWall(R,null,o);
          return ws.filter(x=>x.sf).slice(0,4).map(x=>({ad:x.ad,sf:x.sf,weak:x.weak,sc:x.scwb,cp:x.coupled,ok:x.ok,w:x.w.length,fyd:x.m.fyd,fctd:x.m.fctd,lw:x.lw,t:x.t,n:ws.length}))})()""")
        for x in r: print(x)
        print(errs)
        x=r[0]; Ac=x['lw']*x['t']; exp=(x['fctd']*Ac+x['sf']['As']*min(x['fyd'],500/1.15))/1e3
        assert abs(exp-x['sf']['V1'])<1e-6*exp, (exp,x['sf']['V1'])
        assert abs(x['sf']['Vr']-min(x['sf']['V1'],x['sf']['V2']))<1e-9
asyncio.run(main())
