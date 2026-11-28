import asyncio, sys, json
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
async def run(b,W,tag):
    pg, errs = await setup(b, W)
    for i in range(40):
        if await ev(pg,'!!OK'):break
        await pg.wait_for_timeout(500)
    await ev(pg,"setTool('ornekbina')"); await pg.wait_for_timeout(1200); await ev(pg,"closeModal(false)")
    r=await ev(pg,"""(()=>{const o=[];for(const e of doc.entities){if(!(e.st||e.wa))continue;const h=occShape(e);if(!h)continue;const b=OK.getBoundingBox(h);const mn=b.min||{x:b.xmin,y:b.ymin},mx=b.max||{x:b.xmax,y:b.ymax};const X0=mn.x!=null?mn.x:mn[0],Y0=mn.y!=null?mn.y:mn[1],X1=mx.x!=null?mx.x:mx[0],Y1=mx.y!=null?mx.y:mx[1];
      if(X0<-.01||Y0<-.01||X1>1500.01||Y1>900.01)o.push([e.ad||e.ar&&e.ar.k,e.st&&e.st.k,+X0.toFixed(1),+Y0.toFixed(1),+X1.toFixed(1),+Y1.toFixed(1)]);}return o;})()""")
    print(tag,'outside axis box',len(r),r[:30])
    print(tag,'errs',errs[:5])
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        await run(b,1360,'d')
        await b.close()
asyncio.run(main())
