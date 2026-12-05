import asyncio, sys, math
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
async def build(pg,kir):
    await ev(pg,f"wsSet('ins');S.axg={{dx:'5',dy:'4',ex:1.5,r:.45,nx:'1',ny:'A'}};setTool('axgrid');tool.point([0,0,0]);katSet(1);S.str={{kolon:{{ks:'40/60'}},kiris:{{ks:'{kir}'}},doseme:{{ks:'15'}}}}")
    for k in ['kolon','kiris','doseme']:
        await ev(pg,f"setTool('{k}')"); await pg.wait_for_timeout(80); await ev(pg,"$('#stAll').click()")
    await ev(pg,"setTool(null);Object.assign(yukDoc(),{g:1.5,q:2,ss:'1.0',s1:'0.3',zs:'ZC',bks:3,sys:'cerceve'})")
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg, errs = await setup(b, 1360)
        for i in range(40):
            if await ev(pg,'!!OK'):break
            await pg.wait_for_timeout(500)
        await build(pg,'100/500')
        r=await ev(pg,"(()=>{const R=feSolve(anaModel(),yukDoc());return {nr:R.nr,kx:R.stat.Kc[0][0],ky:R.stat.Kc[1][1],m:R.mass,T:R.modes.map(m=>[+m.T.toFixed(5),+m.mx.toFixed(3),+m.my.toFixed(3)]),app:R.stat.applied,Rz:R.stat.R.z}})()")
        E=(3250*math.sqrt(30)+14000)*1000
        kx=4*12*E*(.6*.4**3/12)/27; ky=4*12*E*(.4*.6**3/12)/27
        print('rigid-beam kx',round(r['kx']),'analytic',round(kx),' ky',round(r['ky']),'analytic',round(ky))
        # Timoshenko (kesme dahil, SAP2000 varsayılanı): k/(1+Φ), Φ = 12EI/(G·5/6·A·h²) = (E/G)·d²/(5/6·h²)
        kxT=kx/(1+2.4*.4**2/(5/6*9)); kyT=ky/(1+2.4*.6**2/(5/6*9)); print('Timoshenko kx',round(kxT),'ky',round(kyT))
        assert .97<r['kx']/kxT<=1.0 and .96<r['ky']/kyT<=1.0, (r['kx'],kxT,r['ky'],kyT)
        m=r['m'][0]; print('mass t',m,' T_x analytic',2*math.pi*math.sqrt(m/kx),' T_y',2*math.pi*math.sqrt(m/ky)); print('modes',r['T']); print('applied',r['app'],'Rz',r['Rz'])
        await ev(pg,"doc.entities.splice(0);rebuildAll()")
        pg2, errs2 = await setup(b, 390)
        for i in range(40):
            if await ev(pg2,'!!OK'):break
            await pg2.wait_for_timeout(500)
        await build(pg2,'30/60')
        r=await ev(pg2,"(()=>{const R=feSolve(anaModel(),yukDoc());const e=R.elf.X;return {app:R.stat.applied,Rz:R.stat.R.z,dz:R.stat.dz,bm:R.stat.bm.m,T:R.modes.slice(0,3).map(m=>+m.T.toFixed(4)),V:e.V,Rb:e.Rb,Tp:e.Tp,TpA:e.TpA,dr:e.dr.map(d=>d.ratio)}})()")
        print('normal',r)
        # analytic: SAP-like portal check of total vertical load: self weight frames + G + Q
        await ev(pg2,"setTool('analiz')"); await pg2.wait_for_timeout(300)
        await ev(pg2,"[...$('#modal .acts').querySelectorAll('button')].find(b=>/Analiz et/.test(b.textContent)).click()"); await pg2.wait_for_timeout(800)
        await pg2.screenshot(path='/home/claude/work/sol_m.png')
        print('errs',errs[:3],errs2[:3])
        await b.close()
asyncio.run(main())
