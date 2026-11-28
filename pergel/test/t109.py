import asyncio, sys
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
GP="(x,y)=>{const o={};toScr(x,y,S.elev||0,o);const r=getPoint(o.x,o.y);return r?[r.p.map(v=>Math.round(v*10)/10),r.snap]:null}"
async def run(b,W,tag):
    pg, errs = await setup(b, W)
    for i in range(40):
        if await ev(pg,'!!OK'):break
        await pg.wait_for_timeout(500)
    await ev(pg,"wsSet('ins');S.axg={dx:'3*5',dy:'2*4',ex:1.5,r:.45,nx:'1',ny:'A'};setTool('axgrid');tool.point([0,0,0]);bldDoc().k.push({id:2,ad:'1. Kat',kot:3,h:3});doc.bld.nk=3;katSet(1);S.osnap=true;S.sn=[true,true,true,true,true,true,true,true]")
    for k in ['kolon','kiris']:
        await ev(pg,f"setTool('{k}')"); await pg.wait_for_timeout(80); await ev(pg,"$('#stAll').click()")
    await ev(pg,"katCopy(1,[2]);katSet(1);setTool(null);zoomFit(false);snapDirty=true"); await pg.wait_for_timeout(400)
    print(tag,'nodes', await ev(pg,"(buildSnap(),(()=>{let n=0;for(let i=3;i<snapPts.length;i+=4)if(snapPts[i]===3)n++;return n})())"),
          'snap ents other kat', await ev(pg,"(()=>{const ids=new Set(snapIds);return doc.entities.filter(e=>e.kat===2&&ids.has(e.id)).length})()"))
    await ev(pg,"setTool('duvar')")
    k=await ev(pg,"(()=>{const c=doc.entities.find(e=>e.st&&e.st.k==='kolon'&&e.kat===1&&Math.abs(e.p[0]-500)<1&&Math.abs(e.p[1]-400)<1);return [c.sx,c.sy]})()")
    print(tag,'col size',k)
    hx=k[0]/2
    print(tag,'corner', await ev(pg,f"({GP})(500+{hx}+1,400+{hx}+1)"))
    print(tag,'face mid', await ev(pg,f"({GP})(500+{hx}+1,400)"))
    print(tag,'node', await ev(pg,f"({GP})(503,447)"))
    print(tag,'beam edge nearest', await ev(pg,f"({GP})(250,400+14)"))
    # wall starting at column face mid: point through tool (simulate cursor)
    print(tag,'errs',errs[:4])
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        await run(b,1360,'d')
        await b.close()
asyncio.run(main())
