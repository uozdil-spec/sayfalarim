import asyncio, sys
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        for W in [1360,390]:
            pg, errs = await setup(b, W)
            print(W,'state',await ev(pg,"[S.ws,!!doc.bld,doc.entities.length,booted]"))
            await ev(pg,"wsSet('gen')"); await pg.wait_for_timeout(200)
            print(W,'after gen',await ev(pg,"[S.ws,!!doc.bld]"))
            await pg.click('#wsSw button[data-ws=ins]'); await pg.wait_for_timeout(600)
            print(W,'open',await ev(pg,"[$('#modal').classList.contains('on'),!!$('#bnSys')]"))
            await pg.screenshot(path=f'bn_{W}.png',full_page=False)
            print(W,'errs',errs[:3])
        await b.close()
asyncio.run(main())
