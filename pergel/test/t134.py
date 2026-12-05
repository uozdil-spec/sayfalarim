import asyncio, sys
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
        r=await ev(pg,"""(()=>{insSample1(true);closeModal&&closeModal(false);const R=feSolve(anaModel(),yukDoc(),{crack:true});RESV={R:R,stale:false,cs:'GQ'};
          const ks=doc.entities.filter(e=>e.st&&e.st.k==='kiris'&&e.st.tip!=='bag'),cs=doc.entities.filter(e=>e.st&&e.st.k==='kolon'),ps=doc.entities.filter(e=>e.st&&e.st.k==='perde');
          const o={cc:25,pe:8,all:false,sem:200,mom:'auto'};const bs=rcAll(R,null,o),cl=rcAllCol(R,null,o);
          return {k:rcInfo(ks[0]),c:rcInfo(cs[0]),cut:bs[0].cut,lb:cl[0].lb,lap:cl[0].lap,w:cl[0].w}})()""")
        print(r); print(errs)
        assert r['k'] and r['c'] and r['cut']>0 and r['lap']==round(1.4*r['lb']) or abs(r['lap']-1.4*r['lb'])<2
asyncio.run(main())
