import asyncio, sys, json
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
        await ev(pg,"insSample1&&insSample1(true)"); await pg.wait_for_timeout(1500)
        # SCWB: eşiği yükselt -> kolon donatısı artmalı ya da uyarı
        r=await ev(pg,"""(()=>{const y=yukDoc();y.g=25;y.q=10;const R=feSolve(anaModel(),y,{crack:true});const base=rcAllCol(R,null,{cc:25,pe:8}).map(r=>r.idx);
          const k0=YON.tbdy.colScwb;YON.tbdy.colScwb=2.0;const hi=rcAllCol(R,null,{cc:25,pe:8});YON.tbdy.colScwb=k0;
          const bump=hi.map((r,i)=>r.idx-base[i]);return {bump,minK:hi.filter(r=>r.scwb&&r.scwb.length).map(r=>Math.min(...r.scwb.map(c=>+c.k.toFixed(2)))),w:hi.filter(r=>r.w.length).map(r=>r.w[0].slice(0,50)),ok:hi.every(r=>r.ok)}})()""")
        print('SCWB',json.dumps(r,ensure_ascii=False))
        await ev(pg,"setTool('donati')"); await pg.wait_for_timeout(1500)
        await ev(pg,"document.getElementById('dnTc').click()"); await pg.wait_for_timeout(2500)
        print('satır',await ev(pg,"document.querySelectorAll('#modal .ckR').length"))
        print(await ev(pg,"$('#modal').innerText.slice(0,700)"))
        await pg.screenshot(path='/home/claude/work/kolon1360.png')
        await ev(pg,"document.getElementById('dnAll').click()"); await pg.wait_for_timeout(3500)
        print('tüm katlar satır',await ev(pg,"document.querySelectorAll('#modal .ckR').length"))
        await ev(pg,"document.querySelector('#modal [data-i]').click()"); await pg.wait_for_timeout(800)
        print('seçili',await ev(pg,"sel.size"))
        print('errs',errs[:5])
        pg2,errs2=await setup(b,390)
        for i in range(40):
            if await ev(pg2,'!!OK'):break
            await pg2.wait_for_timeout(500)
        await ev(pg2,"insSample1&&insSample1(true)"); await pg2.wait_for_timeout(1500)
        await ev(pg2,"S.lang='en'")
        await ev(pg2,"setTool('donati')"); await pg2.wait_for_timeout(1500)
        await ev(pg2,"document.getElementById('dnTc').click()"); await pg2.wait_for_timeout(2500)
        print('telefon',await ev(pg2,"(()=>{const m=$('#modal');const r=m.getBoundingClientRect();return {w:r.width,l:r.left,sw:m.scrollWidth,cw:m.clientWidth}})()"))
        await pg2.screenshot(path='/home/claude/work/kolon390.png')
        print('errs2',errs2[:5])
        await b.close()
asyncio.run(main())
