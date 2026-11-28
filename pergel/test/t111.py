import asyncio, sys
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
async def run(b,W,tag):
    pg, errs = await setup(b, W)
    for i in range(40):
        if await ev(pg,'!!OK'):break
        await pg.wait_for_timeout(500)
    await ev(pg,"wsSet('ins');S.axg={dx:'3*5',dy:'2*4',ex:1.5,r:.45,nx:'1',ny:'A'};setTool('axgrid');tool.point([0,0,0]);katSet(1);S.str={kolon:{ks:'40/60'},kiris:{ks:'30/60'},doseme:{ks:'15'}};S.ar={duvar:{tip:'tugla',t:19}}")
    for k in ['kolon','kiris','doseme']:
        await ev(pg,f"setTool('{k}')"); await pg.wait_for_timeout(80); await ev(pg,"$('#stAll').click()")
    V="(e=>OK.getVolume(occShape(e))*Math.pow(um(),3))"
    await ev(pg,"setTool('duvar');tool.point([0,0,0]);tool.point([500,0,0]);setTool(null)")
    print(tag,'wall A1-2 vol (2.0976)', await ev(pg,f"({V})(doc.entities.filter(e=>e.wa).pop())"))
    await ev(pg,"S.ar.duvar.t=20;setTool('duvar');tool.point([2000,0,0]);tool.point([2400,0,0]);tool.point([2400,300,0]);setTool(null)")
    await ev(pg,"setTool('duvar');tool.point([2200,0,0]);tool.point([2200,300,0]);setTool(null)")
    ws=await ev(pg,f"doc.entities.filter(e=>e.wa&&e.wa.a[0]>=1999).map({V}).map(v=>+v.toFixed(4))")
    print(tag,'L+T walls (4.1*.2*2.85=2.337, 2.9*.2*2.85=1.653, 1.653)', ws, 'sum', round(sum(ws),4), 'exp', round((0.82+0.58+0.58)*2.85,4))
    nb=await ev(pg,"(()=>{const e=doc.entities.find(e=>e.st&&e.st.k==='kiris'&&Math.abs((e.st.A[0]+e.st.B[0])/2-250)<1&&Math.abs((e.st.A[1]+e.st.B[1])/2)<1);const n=strNet(e),u3=Math.pow(um(),3);return [+(n.v*u3).toFixed(4),+(n.net*u3).toFixed(4),+(beamClear(e)*um()).toFixed(3)]})()")
    print(tag,'beam gross/net/clear (.9,.828,4.6)', nb)
    # clash + regulations
    await ev(pg,"(()=>{const c=doc.entities.find(e=>e.st&&e.st.k==='kolon');const d=cloneEnt(c);delete d.id;d.p=[c.p[0]+10,c.p[1],c.p[2]];addEnt(d);})()")
    await ev(pg,"S.str.kolon={ks:'25/25'};setTool('kolon');tool.point([3000,1000,0]);setTool(null)")
    print(tag,'clashes', await ev(pg,"clashFind(1).map(c=>[c.a.ad,c.b.ad,+c.v.toFixed(4)])"))
    print(tag,'reg', await ev(pg,"doc.entities.filter(e=>e.st).flatMap(regCheck).slice(0,3)"))
    await ev(pg,"setTool('denetim')"); await pg.wait_for_timeout(300)
    await pg.screenshot(path=f'/home/claude/work/chk_{tag}.png')
    await ev(pg,"closeModal(false);undo();undo()")
    # move column props anchor -> wall re-cut stays clean
    print(tag,'errs',errs[:4])
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        await run(b,1360,'d'); await run(b,390,'m')
        await b.close()
asyncio.run(main())
