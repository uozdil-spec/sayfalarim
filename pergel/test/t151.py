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
        r=await ev(pg,"""(()=>{insSample1(true);closeModal&&closeModal(false);const y=yukDoc();y.ss3=.5;y.s13=.15;y.dwj='bitisik';
          const R=feSolve(anaModel(),y,{}),o={};for(const d of ['X','Y']){const e=R.elf[d],sp=R.sp,y3=Object.assign({},y,{ss:.5,s1:.15}),sp3=depSp(y3);
            o[d]={lam:e.dEl.lam,lamH:sp3.Sae(e.T1)/sp.Sae(e.T1),lim:e.dEl.lim,fl:e.dEl.fl.map(q=>q&&{r:q.r,v:q.v,ok:q.ok}),cm:e.dr.map(q=>q.ratio)};}
          y.dwj='derz';const R2=feSolve(anaModel(),y,{});o.lim2=R2.elf.X.dEl.lim;showSolve();const t=document.querySelector('#modal').innerText;o.ui=/Göreli kat ötelemesi/.test(t)&&/λδ\\/h/.test(t);closeModal(false);return o;})()""")
        for d in 'XY':
            q=r[d];print(d,q)
            assert abs(q['lam']-q['lamH'])<1e-12 and q['lim']==0.008
            for f,cm in zip(q['fl'],q['cm']):
                assert f['r']>=cm*(1-1e-9), (f,cm)   # kenardaki kolon ≥ kütle merkezi
                assert f['r']<=cm*1.6
                assert abs(f['v']-q['lam']*f['r'])<1e-15 and f['ok']==(f['v']<=.008)
        assert r['lim2']==0.016 and r['ui']
        print('errs',errs); assert not errs
asyncio.run(main())
