import asyncio, sys, json
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        for W in (1360,390):
          pg, errs = await setup(b, W)
          for i in range(40):
            if await ev(pg,'!!OK'):break
            await pg.wait_for_timeout(500)
          await ev(pg,"wsSet('ins');S.axg={dx:'3*5',dy:'2*4',ex:1.5,r:.45,nx:'1',ny:'A'};setTool('axgrid');tool.point([0,0,0]);bldDoc().k.push({id:2,ad:'1. Kat',kot:3,h:3});doc.bld.nk=3;katSet(1)")
          for k in ['kolon','kiris','doseme','temel']:
              await ev(pg,f"setTool('{k}')"); await pg.wait_for_timeout(100)
              await ev(pg,"$('#stAll').click()")
          r=await ev(pg,"""(()=>{const o={};for(const e of doc.entities)if(e.st){const k=e.st.k;o[k]=o[k]||{n:0,v:0,ad:[]};o[k].n++;o[k].v+=okVol(e)*um()**3;if(o[k].ad.length<3)o[k].ad.push(e.ad);}for(const k in o)o[k].v=+o[k].v.toFixed(4);return o})()""")
          print(W,r)
          await ev(pg,"setTool(null);katCopy(1,[2])")
          print('copy names', await ev(pg,"doc.entities.filter(e=>e.st&&e.kat===2).slice(0,3).map(e=>e.ad)"), await ev(pg,"doc.entities.filter(e=>e.st&&e.kat===2).length"))
          # single click kolon at near node
          await ev(pg,"katSet(1);setTool('kolon');S.str.kolon={ks:'50/50',rot:0}")
          await ev(pg,"tool.point([1530,410,0]);tool.point([1260,90,0])")
          print('single', await ev(pg,"(()=>{const e=doc.entities[doc.entities.length-1];return [e.ad,e.p,e.sx*um(),e.sy*um()]})()"))
          await ev(pg,"setTool(null);V.az=-1.1;V.el=0.7;zoomFit(false)"); await pg.wait_for_timeout(800)
          await pg.screenshot(path=f'/home/claude/work/str{W}.png')
          print('errs',errs[:3]); await pg.close()
        await b.close()
asyncio.run(main())
