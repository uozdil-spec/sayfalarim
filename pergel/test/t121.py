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
    r=await ev(pg,"""(()=>{const bb=e=>{const b=OK.getBoundingBox(occShape(e));const a=b.min?[b.min.x??b.min[0],b.min.y??b.min[1],b.min.z??b.min[2],b.max.x??b.max[0],b.max.y??b.max[1],b.max.z??b.max[2]]:[b.xmin,b.ymin,b.zmin,b.xmax,b.ymax,b.zmax];return a.map(v=>+v.toFixed(1));};
      return doc.entities.filter(e=>e.kat===2&&(e.st||e.wa)).filter(e=>{const B=bb(e);return B[0]<60&&B[1]<70;}).map(e=>[e.ad||'duvar',e.st&&e.st.k,bb(e),e.st&&e.st.al,e.p&&e.p.map(v=>+v.toFixed(1)),e.sx,e.sy,e.rot]);})()""")
    for x in r: print(tag,x)
    await ev(pg,"v3Open(true)"); await pg.wait_for_timeout(500)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        await run(b,1360,'d')
        await b.close()
asyncio.run(main())
