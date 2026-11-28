import asyncio, sys
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
async def run(b,W,tag):
    pg, errs = await setup(b, W)
    for i in range(40):
        if await ev(pg,'!!OK'):break
        await pg.wait_for_timeout(500)
    await ev(pg,"wsSet('ins');S.axg={dx:'5',dy:'4',ex:1.5,r:.45,nx:'1',ny:'A'};setTool('axgrid');tool.point([0,0,0]);const B=bldDoc();B.k.push({id:2,ad:'1. Kat',kot:3,h:3});B.nk=3;katSet(1);S.str={kolon:{ks:'40/60'},kiris:{ks:'30/60'},doseme:{ks:'15'},temel:{ks:'200/200/70',tip:'tekil'}};S.ar={duvar:{tip:'tugla',t:19},kapi:{w:90,h:210,p:0}}")
    for k in ['kolon','kiris','doseme','temel']:
        await ev(pg,f"setTool('{k}')"); await pg.wait_for_timeout(80); await ev(pg,"$('#stAll').click()")
    await ev(pg,"setTool('duvar');tool.point([0,0,0]);tool.point([500,0,0]);setTool(null);openingAdd([250,5,0],'kapi')")
    await ev(pg,"katSet(2);S.str.kolon={ks:'40/60'};setTool('kolon');tool.point([0,0,0]);setTool(null);katSet(1)")
    q=await ev(pg,"(()=>{const E=doc.entities.filter(e=>e.st||e.ar);const R=k=>insQ(E.filter(e=>e.kat===k)).map(r=>[r.type,+r.vol.toFixed(4),+r.area.toFixed(4),r.n]);return [R(1),R(2)]})()")
    for r in q[0]: print(tag,'K1',r)
    for r in q[1]: print(tag,'K2',r)
    fz=await ev(pg,"(()=>{const up=doc.entities.filter(e=>e.kat===1&&e.st&&e.st.k!=='temel');return +(insForm(up,0,false).vol*Math.pow(um(),3)).toFixed(4)})()")
    print(tag,'fused vol K1 (8.364)',fz)
    print(tag,'kesif', await ev(pg,"hkKesif(false).map(x=>[x.poz,x.u,x.q])"))
    await ev(pg,"setTool('insmetraj')"); await pg.wait_for_timeout(300); await pg.screenshot(path=f'/home/claude/work/iq_{tag}.png')
    await ev(pg,"closeModal(false);showTakeoff()"); await pg.wait_for_timeout(300); await pg.screenshot(path=f'/home/claude/work/to_{tag}.png')
    print(tag,'errs',errs[:4])
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        await run(b,1360,'d'); await run(b,390,'m')
        await b.close()
asyncio.run(main())
