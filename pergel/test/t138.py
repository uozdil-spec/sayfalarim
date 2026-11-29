import asyncio, sys
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
async def shot(pg,name):
    await pg.wait_for_timeout(1200);await pg.screenshot(path='/home/claude/work/'+name)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        for W in (1360,390):
            pg, errs = await setup(b, W)
            for i in range(40):
                if await ev(pg,'!!OK'):break
                await pg.wait_for_timeout(500)
            await ev(pg,"(()=>{loadDoc(newDoc());S.ws='gen';wsSet('ins');binaBuild(Object.assign({},BINA0));closeModal(false);S.p2d=true;katSet(lowKat());zoomFit(true);})()")
            await pg.wait_for_timeout(800);await ev(pg,"closeModal(false)");await shot(pg,f'l{W}a.png')
            r=await ev(pg,"(()=>{const B=window.__lbx||[];let n=0;for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){const a=B[i],c=B[j];if(a[0]<c[2]-1e-6&&a[2]>c[0]+1e-6&&a[1]<c[3]-1e-6&&a[3]>c[1]+1e-6)n++;}return [B.length,n]})()")
            print(W,'labels',r); assert r[1]==0 and (r[0]>0 or W<500)
            await ev(pg,"(()=>{const c=doc.entities.find(e=>e.ad==='S106');sel=new Set([c.id]);selChanged();zoomFit(true,true);sel=new Set();selChanged();})()");await shot(pg,f'l{W}b.png')
            r2=await ev(pg,"(()=>{const B=window.__lbx||[];let n=0;for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){const a=B[i],c=B[j];if(a[0]<c[2]&&a[2]>c[0]&&a[1]<c[3]&&a[3]>c[1])n++;}return [B.length,n]})()");print('zoom',r2);assert r2[1]==0 and r2[0]>0
            r=await ev(pg,"(()=>{const B=window.__lbx||[];return Math.max(0,...B.map(q=>Math.min(q[2]-q[0],q[3]-q[1])))})()");print('max px',r); assert r<=18*1.25+2.5
            # yoğun durumda gizleme yok: kaydırılan yazılar kesikli çizgiyle bağlanır
            await ev(pg,"(()=>{S.lbl={h:30,mx:40};lblList=null;requestRender();})()");await pg.wait_for_timeout(1200)
            r=await ev(pg,"(()=>{const B=window.__lbx||[];let n=0;for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){const a=B[i],c=B[j];if(a[0]<c[2]&&a[2]>c[0]&&a[1]<c[3]&&a[3]>c[1])n++;}return [B.length,n,window.__lbl]})()");print('yogun',r);assert r[2]>0 and r[0]>0
            await ev(pg,"(()=>{delete S.lbl;lblList=null;requestRender();})()")
            # ayar penceresi
            await ev(pg,"document.querySelector('#katLbl').click()");await pg.wait_for_timeout(500)
            await ev(pg,"(()=>{const x=document.querySelector('#modal [data-k=\"kiris\"]');x.checked=false;x.onchange();})()");await shot(pg,f'l{W}c.png')
            r=await ev(pg,"[S.lbl.kiris,document.querySelector('#modal').innerText.slice(0,60)]");print(r);assert r[0]==False
            await ev(pg,"closeModal(false);delete S.lbl;lblList=null;requestRender()")
            print('errs',errs);assert not errs
asyncio.run(main())
