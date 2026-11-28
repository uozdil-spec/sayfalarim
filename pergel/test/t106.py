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
        await ev(pg,"wsSet('ins');S.axg={dx:'3*5',dy:'2*4',ex:1.5,r:.45,nx:'1',ny:'A'};setTool('axgrid');tool.point([0,0,0]);bldDoc().k.push({id:2,ad:'1. Kat',kot:3,h:3});doc.bld.nk=3;katSet(1)")
        for k in ['kolon','kiris','doseme','temel']:
            await ev(pg,f"setTool('{k}')"); await pg.wait_for_timeout(80); await ev(pg,"$('#stAll').click()")
        await ev(pg,"setTool('merdiven');tool.point([1600,100,0]);tool.point([1600,700,0]);setTool(null)")
        await ev(pg,"S.pf={kat:1,kal:true,ap:true,tem:true,mer:true,sc:'100',pa:'A3'};pfMake(S.pf);closeModal(false)")
        await ev(pg,"setTool('pfkesit');tool.point([-200,600,0]);tool.point([1800,600,0]);closeModal(false)")
        r=await ev(pg,"(doc.sheets||[]).map(s=>[s.t,s.o.kat,s.o.view,!!s.o.secd,Object.values(s.ly).filter(Boolean).length])"); print(r)
        print('labels', await ev(pg,"doc.entities.filter(e=>e.klb).length"), await ev(pg,"doc.entities.filter(e=>e.klk==='ap').slice(0,2).map(e=>e.text)"), await ev(pg,"doc.entities.filter(e=>e.klk==='kalip').slice(0,3).map(e=>e.text)"))
        print('dbg', await ev(pg,"(()=>{const sh=doc.sheets[4];for(const l of doc.layers)if(sh.ly[l.id]!=null)l.on=!!sh.ly[l.id];SHC=null;try{const r=sheetSVG(Object.assign({paper:'A3',land:true,scale:'fit',mono:true,frame:'b',view:'top'},sh.o,{title:sh.t}));return r?Object.keys(r):'null'}catch(x){return String(x)+x.stack.slice(0,500)}})()"))
        pages=await ev(pg,"(()=>{const P=setPages(false);return P.map(x=>typeof x==='string'?x.length:(x&&x.svg?x.svg.length:JSON.stringify(Object.keys(x||{}))))})()")
        print('pages',pages)
        svgs=await ev(pg,"(()=>{const P=setPages(false);return [P[0],P[P.length-2],P[P.length-1]].map(x=>typeof x==='string'?x:(x.svg||''))})()")
        for i,sv in enumerate(svgs):
            pg2=await b.new_page(viewport={'width':1400,'height':1000}); await pg2.set_content('<html><body style="margin:0;background:#fff">'+sv+'</body></html>'); await pg2.wait_for_timeout(300); await pg2.screenshot(path=f'/home/claude/work/pf{i}.png'); await pg2.close()
        print('errs',errs[:4])
        await b.close()
asyncio.run(main())
