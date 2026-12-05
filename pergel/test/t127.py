import asyncio, sys, json, math
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
def near(a,b,t=1e-6): return abs(a-b)<=t*max(1,abs(b))
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg, errs = await setup(b, 1360)
        for i in range(40):
            if await ev(pg,'!!OK'):break
            await pg.wait_for_timeout(500)
        await ev(pg,"insSample1&&insSample1(true)"); await pg.wait_for_timeout(1500)
        r=await ev(pg,"""(()=>{const y=yukDoc(),R=feSolve(anaModel(),y,{crack:true}),q=rcQty(R,{cc:25,pe:8});
          const s101=q.rows.filter(x=>x.ad==='S101'&&x.kind==='lb'),m=rcMat('C30','B420C');
          return {n:q.rows.length,kg:q.kg,kgB:q.kgB,kgC:q.kgC,volB:q.volB,volC:q.volC,sk:q.skipped,tot:q.tot,sumRows:q.rows.reduce((s,x)=>s+x.kg,0),s101,fyd:m.fyd,fctd:m.fctd,kats:q.kats,nB:q.nB,nC:q.nC}})()""")
        print({k:r[k] for k in ['n','kg','kgB','kgC','volB','volC','sk','tot','kats','nB','nC']})
        assert near(r['sumRows'],r['kg'],1e-9) and r['sk']==0
        x=r['s101'][0]; ph=x['ph']; lb=max(20*ph,.12*ph*r['fyd']/r['fctd'])*1.4
        # S101 ilk kat: temele kenetlenme var (altında kolon yok)
        L=3000; nbar=await ev(pg,"rcAllCol(feSolve(anaModel(),yukDoc(),{crack:true}),null,{cc:25,pe:8}).find(c=>c.ad===\"S101\").bars.n")
        exp_len=(L+1.4*lb+lb+12*ph)*nbar/1e3
        print('S101 uzunluk',x['len'],exp_len,'kg',x['kg'],exp_len*math.pi*ph*ph/4*1e-6*7850)
        assert near(x['len'],exp_len,1e-9) and near(x['kg'],exp_len*math.pi*ph*ph/4*1e-6*7850,1e-9)
        print('kg/m3 kiriş',r['kgB']/r['volB'],'kolon',r['kgC']/r['volC'])
        assert 60<r['kgB']/r['volB']<250 and 60<r['kgC']/r['volC']<400
        await ev(pg,"setTool('donati')"); await pg.wait_for_timeout(1200)
        await ev(pg,"document.getElementById('dnTq').click()"); await pg.wait_for_timeout(4000)
        print(await ev(pg,"$('#modal').innerText.slice(200,1400)"))
        await pg.screenshot(path='/home/claude/work/metraj1360.png')
        print('errs',errs[:4])
        pg2,errs2=await setup(b,390)
        for i in range(40):
            if await ev(pg2,'!!OK'):break
            await pg2.wait_for_timeout(500)
        await ev(pg2,"insSample1&&insSample1(true)"); await pg2.wait_for_timeout(1500)
        await ev(pg2,"setTool('donati')"); await pg2.wait_for_timeout(1200)
        await ev(pg2,"document.getElementById('dnTq').click()"); await pg2.wait_for_timeout(4000)
        print('tel',await ev(pg2,"(()=>{const m=$('#modal');const r=m.getBoundingClientRect();return {w:r.width,sw:m.scrollWidth,cw:m.clientWidth}})()"))
        await pg2.screenshot(path='/home/claude/work/metraj390.png'); print('errs2',errs2[:4])
        await b.close()
asyncio.run(main())
