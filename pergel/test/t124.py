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
        for kh in ['orta','aks']:
            r=await ev(pg,"(()=>{const c=Object.assign({},BINA0,{kh:'"+kh+"'});binaBuild(c);closeModal(false);const T=doc.entities.filter(e=>e.st&&e.st.k==='temel').map(e=>[e.ad,e.p.map(v=>+v.toFixed(0))]);const u3=Math.pow(um(),3);let ov=0;const E=doc.entities.filter(e=>e.st);for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){if(!ovl(E[i],E[j]))continue;try{ov+=OK.getVolume(OK.common(occShape(E[i]),occShape(E[j])));}catch(_){}}return {T:T.slice(0,3),ov:+(ov*u3).toFixed(6),clash:clashFind(null).length,reg:doc.entities.filter(e=>e.st).flatMap(regCheck)};})()")
            print(kh,r)
        w=await ev(pg,"[binaInfo(Object.assign({},BINA0,{bag:false,zd:false})).w,binaInfo(Object.assign({},BINA0,{bag:false,zs:'ZA'})).w.length,binaInfo(Object.assign({},BINA0,{bag:false,zdk:'15'})).w.length,binaInfo(Object.assign({},BINA0,{bagk:'25/25'})).w]")
        print('warn',w)
        await ev(pg,"setTool('temel')"); await pg.wait_for_timeout(300)
        print('panel',await ev(pg,"!!$('#stKh')"))
        await ev(pg,"setTool(null);showBina()"); await pg.wait_for_timeout(300); print('wiz kh',await ev(pg,"!!$('#bnKh')"))
        print('errs',errs[:5])
        await b.close()
asyncio.run(main())
