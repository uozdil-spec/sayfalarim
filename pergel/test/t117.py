import asyncio, sys
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
async def run(b,W,tag):
    pg, errs = await setup(b, W)
    for i in range(40):
        if await ev(pg,'!!OK'):break
        await pg.wait_for_timeout(500)
    await ev(pg,"setTool('ornekbina')"); await pg.wait_for_timeout(1500); await ev(pg,"closeModal(false)")
    # independent: fuse UNCUT boxes per storey, compare with sum of cut solids
    r=await ev(pg,"""(()=>{const u3=Math.pow(um(),3),out=[];for(const k of [1,2]){const E=doc.entities.filter(e=>e.kat===k&&e.st&&e.st.k!=='temel');let h=null;for(const e of E){const s=isLM(e)?lmBox(e):isSL(e)?slBox(e):occShape(e);h=h?OK.fuse(h,s):s;}
      const cutSum=E.reduce((a,e)=>a+OK.getVolume(occShape(e)),0);
      // pairwise overlap of cut solids (must be 0)
      let ov=0;for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){if(!ovl(E[i],E[j]))continue;try{const c=OK.common(occShape(E[i]),occShape(E[j]));ov+=OK.getVolume(c);}catch(_){}}
      out.push([+(OK.getVolume(h)*u3).toFixed(4),+(cutSum*u3).toFixed(4),+(ov*u3).toFixed(6)]);}return out;})()""")
    print(tag,'uncut-union / cut-sum / overlap',r)
    # beam clear spans vs axis length minus column half widths along the axis
    b2=await ev(pg,"""(()=>{const o=[];for(const e of doc.entities.filter(e=>e.kat===1&&e.st&&e.st.k==='kiris')){const g=lmGeo(e);const cols=doc.entities.filter(c=>c.kat===1&&c.st&&c.st.k==='kolon');let red=0;for(const P0 of [g.A,g.B]){const c=cols.find(c=>near2(colNode(c),P0,2));if(!c)continue;const F=planFoot(c);const ds=F.map(q=>(q[0]-P0[0])*g.u[0]+(q[1]-P0[1])*g.u[1]);red+=P0===g.A?Math.max(...ds):-Math.min(...ds);}
      o.push([e.ad,+(beamClear(e)*um()).toFixed(3),+((g.L-red)*um()).toFixed(3)]);}return o.slice(0,6);})()""")
    print(tag,'beam clear vs formula',b2)
    print(tag,'clash',await ev(pg,"clashFind(null).length"))
    await ev(pg,"zoomFit(false)"); await pg.wait_for_timeout(500); await pg.screenshot(path=f'p2_{tag}.png')
    await ev(pg,"v3Open(true)"); await pg.wait_for_timeout(900); await pg.screenshot(path=f'p2v_{tag}.png')
    print(tag,'errs',errs[:5])
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        await run(b,1360,'d'); await run(b,390,'m')
        await b.close()
asyncio.run(main())
