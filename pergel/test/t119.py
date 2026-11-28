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
    old=await ev(pg,"(()=>{const d=JSON.parse(JSON.stringify(doc));const O={Kolonlar:'#8d99ae',Kirişler:'#a3b1c6',Döşemeler:'#c9d1dc',Temeller:'#9c8f80',Duvarlar:'#b5654a'};for(const l of d.layers)if(O[l.name])l.color=O[l.name];return d;})()")
    await ev(pg,"(d=>{loadDoc(d);rebuildAll();})("+json.dumps(old)+")"); await pg.wait_for_timeout(1500)
    print(tag,'layers',await ev(pg,"doc.layers.map(l=>l.name+' '+l.color)"))
    await pg.click('#katBar >> text=3B'); await pg.wait_for_timeout(500); await pg.click('text=⤢'); await pg.wait_for_timeout(1200); await pg.wait_for_timeout(1200)
    await pg.screenshot(path=f'p3_{tag}.png')
    print(tag,'errs',errs[:5])
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        await run(b,1360,'d')
        await b.close()
asyncio.run(main())
