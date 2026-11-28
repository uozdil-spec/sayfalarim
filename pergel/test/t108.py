import asyncio, sys, json
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
V="(k=>{let v=0;for(const e of doc.entities)if(e.st&&e.st.k===k)v+=occVol?0:0;return v})"
async def run(b,W,tag):
    pg, errs = await setup(b, W)
    for i in range(40):
        if await ev(pg,'!!OK'):break
        await pg.wait_for_timeout(500)
    await ev(pg,"wsSet('ins');S.axg={dx:'3*5',dy:'2*4',ex:1.5,r:.45,nx:'1',ny:'A'};setTool('axgrid');tool.point([0,0,0]);katSet(1);S.axMv='el'")
    for k in ['kolon','kiris','doseme']:
        await ev(pg,f"setTool('{k}')"); await pg.wait_for_timeout(80); await ev(pg,"$('#stAll').click()")
    cnt="(()=>{const c=k=>doc.entities.filter(e=>e.st&&e.st.k===k).length;return [c('kolon'),c('kiris'),c('doseme')]})()"
    print(tag,'grid',await ev(pg,cnt), await ev(pg,"axGraph().N.length"), await ev(pg,"doc.entities.filter(e=>e.st&&e.st.k==='doseme').reduce((a,e)=>a+Math.abs(polyA2(e.st.P)),0)/1e4"))
    # move X line 2 (x=500 -> 600) via props-like path
    await ev(pg,"(()=>{const g=doc.entities.find(e=>e.t==='axg');pushUndo();const fo=axFollow([g]);g.dx=[600,400,500];touch(g);fo();})()")
    print(tag,'after dx', await ev(pg,"doc.entities.filter(e=>e.st&&e.st.k==='kolon').map(e=>e.p[0]).sort((a,b)=>a-b).filter((v,i,a)=>!i||v!==a[i-1])"),
          await ev(pg,"doc.entities.filter(e=>e.st&&e.st.k==='doseme').reduce((a,e)=>a+Math.abs(polyA2(e.st.P)),0)/1e4"),
          await ev(pg,"doc.entities.filter(e=>e.st&&e.st.k==='kiris').reduce((a,e)=>a+lmGeo(e).L,0)/100"))
    await ev(pg,"undo()")
    print(tag,'undo', await ev(pg,"doc.entities.filter(e=>e.st&&e.st.k==='kolon').map(e=>e.p[0]).sort((a,b)=>a-b).filter((v,i,a)=>!i||v!==a[i-1])"))
    # oblique single axis
    await ev(pg,"setTool('aks');tool.point([-100,-100,0]);tool.point([1300,900,0]);setTool(null)")
    print(tag,'axl', await ev(pg,"doc.entities.filter(e=>e.t==='axl').map(e=>e.nm)"), await ev(pg,"axGraph().N.length"), await ev(pg,"axFaces(axGraph()).length"))
    await ev(pg,"setTool('kolon')"); await pg.wait_for_timeout(80); await ev(pg,"$('#stAll').click();setTool(null)")
    print(tag,'cols now',await ev(pg,cnt))
    # move axl with ask mode -> choose members
    await ev(pg,"S.axMv='ask';(()=>{const e=doc.entities.find(e=>e.t==='axl');sel=new Set([e.id]);selChanged();setTool('move');})()")
    await ev(pg,"(()=>{const e=doc.entities.find(e=>e.t==='axl');pushUndo();const fa=axFollow([e]);xfEnt(e,{k:'m',d:[50,0,0]});touch(e);fa();})()")
    await pg.wait_for_timeout(300)
    print(tag,'modal', await ev(pg,"$('#modal').classList.contains('on')&&$('#modal .body').textContent.slice(0,60)"))
    await pg.screenshot(path=f'/home/claude/work/ax_ask_{tag}.png')
    await ev(pg,"[...$('#modal .acts').querySelectorAll('button')].pop().click()")
    print(tag,'after ask', await ev(pg,"$('#modal').classList.contains('on')"), await ev(pg,cnt))
    # guide -> axis
    await ev(pg,"setTool(null);sel.clear();addGuide([250,0,0],[0,1,0]);axConvert()")
    print(tag,'conv', await ev(pg,"doc.entities.filter(e=>e.t==='axl').map(e=>[e.nm,Math.round(e.a[1]),Math.round(e.b[1])])"))
    # split grid
    await ev(pg,"axSplit(doc.entities.find(e=>e.t==='axg'))")
    print(tag,'split', await ev(pg,"[doc.entities.filter(e=>e.t==='axg').length,doc.entities.filter(e=>e.t==='axl').map(e=>e.nm).join(' ')]"))
    await ev(pg,"setTool('kolon')"); await pg.wait_for_timeout(80); await ev(pg,"$('#stAll').click();setTool(null);sel.clear();selChanged();zoomFit(false)")
    print(tag,'after split cols',await ev(pg,cnt))
    await pg.wait_for_timeout(500); await pg.screenshot(path=f'/home/claude/work/ax_{tag}.png')
    print(tag,'errs',errs[:4])
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        await run(b,1360,'d'); await run(b,390,'m')
        await b.close()
asyncio.run(main())
