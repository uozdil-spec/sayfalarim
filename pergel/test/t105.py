import asyncio, sys, json
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
def shoelace(P):
    return abs(sum(P[i][0]*P[(i+1)%len(P)][1]-P[(i+1)%len(P)][0]*P[i][1] for i in range(len(P))))/2
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        for W in (1360,390):
          pg, errs = await setup(b, W)
          for i in range(40):
            if await ev(pg,'!!OK'):break
            await pg.wait_for_timeout(500)
          await ev(pg,"wsSet('ins');bldDoc();katSet(1);setTool('duvar');tool.point([0,0,0]);tool.point([500,0,0]);tool.point([500,400,0]);tool.enter()")
          V=lambda: ev(pg,"doc.entities.filter(e=>e.ar&&e.ar.k==='duvar').map(e=>+(okVol(e)*um()**3).toFixed(6))")
          print(W,'walls',await V(), 'expect (L birleşim)',5.095*.19*2.85, 3.905*.19*2.85)
          await ev(pg,"openingAdd([250,5,0],'kapi')"); print('door',await V(),'expect',5.095*.19*2.85-.9*2.1*.19)
          await ev(pg,"openingAdd([500,200,0],'pencere')"); print('win',await V(),'expect',3.905*.19*2.85-1.2*1.4*.19)
          await ev(pg,"openingAdd([280,5,0],'pencere')"); 
          # move wall and rebuild keeps openings
          r=await ev(pg,"(()=>{const e=doc.entities.find(e=>e.ar&&e.ar.k==='duvar');xfEnt(e,{k:'m',d:[0,100,0]});wallRebuild(e);return [e.wa.a,e.ar.ac.length,+(okVol(e)*um()**3).toFixed(6)]})()"); print('moved',r)
          await ev(pg,"setTool('merdiven');tool.point([800,0,0]);tool.point([1300,0,0])")
          st=await ev(pg,"(()=>{const e=doc.entities.find(e=>e.ar&&e.ar.k==='merdiven');return [e.ar.n,e.ar.rr,e.ar.L,okVol(e)*um()**3]})()")
          sp=await ev(pg,"stairProf(arSet('merdiven'),3/um()).P.map(q=>q.map(v=>v*um()))")
          print('stair',st,'expect vol',shoelace(sp)*1.2)
          await ev(pg,"setTool('rampa');tool.point([800,600,0]);tool.point([800,1600,0])")
          rp=await ev(pg,"rampProf(arSet('rampa'),3/um()).P.map(q=>q.map(v=>v*um()))")
          print('ramp',await ev(pg,"okVol(doc.entities.find(e=>e.ar&&e.ar.k==='rampa'))*um()**3"),'expect',shoelace(rp)*1.5)
          await ev(pg,"setTool(null);V.az=-1.0;V.el=0.6;zoomFit(false)"); await pg.wait_for_timeout(800)
          await pg.screenshot(path=f'/home/claude/work/ar{W}.png')
          await ev(pg,"undo();undo()"); print('undo', await ev(pg,"doc.entities.length"))
          print('errs',errs[:3]); await pg.close()
        await b.close()
asyncio.run(main())
