import asyncio, sys, math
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
        r=await ev(pg,"""(()=>{insSample1(true);closeModal&&closeModal(false);const y=yukDoc();y.ss3=.5;y.s13=.15;const sp=depSp(y),C=rcCombos();
          const R=feSolve(anaModel(),y,{}),s2=s2kText(anaModel(),y,sp);showSolve();const t=document.querySelector('#modal').innerText;closeModal(false);
          return {SDS:sp.SDS,c1:C.find(c=>c.n==='G+Q+1EX+0.3EY').f,c2:C.find(c=>c.n==='0,9G+1EX+0.3EY').f,s2:s2.includes('ComboName=C_09GEX'),dead:(s2.match(/ComboName=C_09GEX[^\\n]*CaseName=DEAD[^\\n]*/)||[''])[0],
            fl:R.elf.X.dEl.fl.map(q=>({eta:q.eta,del:q.del,dmin:q.dmin})),ui:/Düşey deprem|DÜŞEY DEPREM/.test(t)&&/ηbi|η/.test(t),tt:t.slice(-900)};})()""")
        print(r)
        ez=.3*2/3*r['SDS']
        assert abs(r['c1']['G']-(1+ez))<1e-12 and abs(r['c1']['D']-(1+ez))<1e-12 and abs(r['c2']['G']-(.9-ez))<1e-12 and r['c2']['Q']==0
        assert str(round(.9-ez,6)) in r['dead'] or ('%g'%(.9-ez))[:5] in r['dead'], r['dead']
        for q in r['fl']: assert abs(q['eta']-2*q['del']/(q['del']+q['dmin']))<1e-12 and 1<=q['eta']<2
        assert r['ui']
        print('errs',errs); assert not errs
asyncio.run(main())
