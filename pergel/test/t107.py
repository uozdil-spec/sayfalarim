import asyncio, sys, json
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
async def run(b,W,tag):
    pg, errs = await setup(b, W)
    for i in range(40):
        if await ev(pg,'!!OK'):break
        await pg.wait_for_timeout(500)
    await ev(pg,"wsSet('ins');S.axg={dx:'3*5',dy:'2*4',ex:1.5,r:.45,nx:'1',ny:'A'};setTool('axgrid');tool.point([0,0,0]);bldDoc().k.push({id:2,ad:'1. Kat',kot:3,h:3});doc.bld.nk=3;katSet(1)")
    for k in ['kolon','kiris','doseme','temel']:
        await ev(pg,f"setTool('{k}')"); await pg.wait_for_timeout(80); await ev(pg,"$('#stAll').click()")
    await ev(pg,"setTool('duvar');tool.point([0,0,0]);tool.point([500,0,0]);setTool(null)")
    await ev(pg,"katCopy&&katCopy(1,[2])")
    await ev(pg,"katSet(1);zoomFit(false)"); await pg.wait_for_timeout(600)
    print(tag,'plan',await ev(pg,"[PLAN(),cam===camO,V.el.toFixed(3),doc.entities.filter(e=>e.kat===2).length,doc.entities.filter(e=>e.kat===1).length]"))
    await pg.screenshot(path=f'/home/claude/work/pl_{tag}.png')
    # pick a column at node (500,400): screen coords
    r=await ev(pg,"(()=>{const o={};toScr(500,400,0,o);const id=pickAt(o.x,o.y),e=byId(id);const o2={};toScr(250,200,0,o2);const e2=byId(pickAt(o2.x,o2.y));const o3={};toScr(250,0,0,o3);const e3=byId(pickAt(o3.x,o3.y));return [e&&e.ad,e2&&e2.ad,e3&&(e3.ad||e3.t)]})()")
    print(tag,'pick col/slab/beam-or-wall',r)
    await ev(pg,"v3Open(true)"); await pg.wait_for_timeout(800)
    await pg.screenshot(path=f'/home/claude/work/v3_{tag}.png')
    print(tag,'v3',await ev(pg,"[V3W.on,!!$('#v3w')&&!$('#v3w').hidden,V3W.w|0,V3W.h|0]"))
    await ev(pg,"katSet(2)"); await pg.wait_for_timeout(400)
    print(tag,'k2 sel ok',await ev(pg,"doc.entities.filter(e=>e.kat===1).every(e=>!usable(e))"))
    await ev(pg,"$('#kat2d').click()"); await pg.wait_for_timeout(300)
    print(tag,'3d mode',await ev(pg,"[PLAN(),cam===camP||!S.persp]"))
    await ev(pg,"$('#kat2d').click();wsSet('gen')"); await pg.wait_for_timeout(300)
    print(tag,'gen',await ev(pg,"[PLAN(),V3W.on,doc.entities.filter(e=>e.kat===1).every(e=>usable(e))]"))
    print(tag,'errs',errs[:4])
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        await run(b,1360,'d'); await run(b,390,'m')
        await b.close()
asyncio.run(main())
