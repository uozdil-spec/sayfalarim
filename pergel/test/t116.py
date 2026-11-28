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
    # numeric checks: internal forces consistent with end forces; midspan moment = statics
    r=await ev(pg,"""(()=>{const R=resRun('GQ','M3');const U=resU(R,'GQ'),uf=R.full(U.u);const out=[];
      for(const el of R.EL.filter(e=>e.f.k==='kiris').slice(0,3)){const q=resEl(R,el,uf,U.f),n=q.M3.length-1,fl=q.fl;
        out.push({L:+el.L.toFixed(3),M0:+q.M3[0].toFixed(4),mz1:+(-fl[5]).toFixed(4),Mn:+q.M3[n].toFixed(4),mz2:+fl[11].toFixed(4),Vn:+q.V2[n].toFixed(4),fy2:+(-fl[7]).toFixed(4),Nn:+q.N[n].toFixed(4),fx2:+fl[6].toFixed(4),Mmid:+q.M3[n/2].toFixed(3)});}
      const col=R.EL.find(e=>e.f.k==='kolon'),qc=resEl(R,col,uf,U.f);out.push({colN0:+qc.N[0].toFixed(3),colNn:+qc.N[40].toFixed(3),self:+(25*col.Ar*col.L).toFixed(3)});return out})()""")
    for x in r: print(tag,x)
    await ev(pg,"zoomFit(false)"); await pg.wait_for_timeout(400)
    await pg.screenshot(path=f'/home/claude/work/rs_plan_{tag}.png')
    await ev(pg,"v3Open(true)"); await pg.wait_for_timeout(600)
    await pg.screenshot(path=f'/home/claude/work/rs_3d_{tag}.png')
    for q in ['def','V2','N','rea']:
        await ev(pg,f"RESV.q='{q}';resDraw();resBar();requestRender()"); await pg.wait_for_timeout(300)
    await ev(pg,"RESV.cs='M1';RESV.q='def';resDraw();resBar();requestRender()"); await pg.wait_for_timeout(400)
    await pg.screenshot(path=f'/home/claude/work/rs_mode_{tag}.png')
    await ev(pg,"RESV.cs='GQEX';RESV.q='M3';resDraw();resBar();v3Open(false);requestRender()"); await pg.wait_for_timeout(300)
    # select a beam -> properties results
    await ev(pg,"(()=>{const e=doc.entities.find(e=>e.st&&e.st.k==='kiris'&&e.kat===1);sel=new Set([e.id]);selChanged();uiProps();})()"); await pg.wait_for_timeout(300)
    print(tag,'props svg',await ev(pg,"document.querySelectorAll('#props svg path').length"))
    await pg.screenshot(path=f'/home/claude/work/rs_prop_{tag}.png')
    await ev(pg,"(()=>{const e=doc.entities.find(e=>e.st&&e.st.k==='kiris');pushUndo();e.st.h=70;touch(e);dirty();})()"); await pg.wait_for_timeout(300)
    print(tag,'stale',await ev(pg,"[RESV.stale,!!$('#resBar .rsW')]"))
    print(tag,'errs',errs[:5])
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        await run(b,1360,'d'); await run(b,390,'m')
        await b.close()
asyncio.run(main())
