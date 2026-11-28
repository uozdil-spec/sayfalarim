import asyncio, sys
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
async def run(b,W,tag):
    pg, errs = await setup(b, W)
    for i in range(40):
        if await ev(pg,'!!OK'):break
        await pg.wait_for_timeout(500)
    await ev(pg,"wsSet('ins');S.axg={dx:'3*5',dy:'2*4',ex:1.5,r:.45,nx:'1',ny:'A'};setTool('axgrid');tool.point([0,0,0]);const B=bldDoc();B.k.push({id:2,ad:'1. Kat',kot:3,h:3},{id:3,ad:'2. Kat',kot:6,h:3});B.nk=4;katSet(1);S.axMv='el';S.str=Object.assign(S.str||{},{kolon:{ks:'40/60',an:'auto',up:true}})")
    await ev(pg,"setTool('kolon')"); await pg.wait_for_timeout(150)
    print(tag,'ui', await ev(pg,"[!!$('.anG'),$('#stAnA').checked,$('#stUp').checked]"))
    await pg.screenshot(path=f'/home/claude/work/kol_{tag}.png')
    await ev(pg,"$('#stAll').click()")
    C="(x,y,k)=>{const c=doc.entities.find(e=>e.st&&e.st.k==='kolon'&&e.kat===k&&Math.hypot(colNode(e)[0]-x,colNode(e)[1]-y)<1);return c?[c.p.map(v=>Math.round(v)),c.st.an,c.ad]:null}"
    print(tag,'count', await ev(pg,"[1,2,3].map(k=>doc.entities.filter(e=>e.st&&e.st.k==='kolon'&&e.kat===k).length)"))
    print(tag,'corner/edge/inner', await ev(pg,f"[({C})(0,0,1),({C})(500,0,1),({C})(500,400,1),({C})(1500,800,3)]"))
    print(tag,'vol', await ev(pg,"doc.entities.filter(e=>e.st&&e.st.k==='kolon').reduce((a,e)=>a+e.sx*e.sy*e.sz,0)*Math.pow(um(),3)"))
    # change anchor of the inner column through props
    await ev(pg,"(()=>{const c=doc.entities.find(e=>e.st&&e.st.k==='kolon'&&e.kat===1&&Math.hypot(e.p[0]-500,e.p[1]-400)<1);sel=new Set([c.id]);selChanged();uiProps();})()")
    await pg.wait_for_timeout(200)
    await ev(pg,"(()=>{const s=[...document.querySelectorAll('#props select')].find(x=>x.title&&x.title.includes('aks'));s.value='1,1';s.onchange();})()")
    print(tag,'anchor 1,1', await ev(pg,f"({C})(500,400,1)"))
    await pg.screenshot(path=f'/home/claude/work/kolp_{tag}.png')
    await ev(pg,"undo()")
    # axis follow with offset column
    await ev(pg,"(()=>{const g=doc.entities.find(e=>e.t==='axg');pushUndo();const fo=axFollow([g]);g.dx=[600,400,500];touch(g);fo();})()")
    print(tag,'follow', await ev(pg,f"[({C})(600,0,1),({C})(600,0,3)]"))
    await ev(pg,"undo()")
    # footing under 2 selected columns
    await ev(pg,"(()=>{const cs=doc.entities.filter(e=>e.st&&e.st.k==='kolon'&&e.kat===1).slice(0,2);sel=new Set(cs.map(c=>c.id));S.str.temel={ks:'200/200/70',tip:'tekil'};strBulk('temel');})()")
    print(tag,'footings', await ev(pg,"doc.entities.filter(e=>e.st&&e.st.k==='temel').map(e=>[e.ad,e.p.map(v=>Math.round(v))])"))
    print(tag,'errs',errs[:4])
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        await run(b,1360,'d'); await run(b,390,'m')
        await b.close()
asyncio.run(main())
