import asyncio, sys
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
async def run(b,W,tag):
    pg, errs = await setup(b, W)
    for i in range(40):
        if await ev(pg,'!!OK'):break
        await pg.wait_for_timeout(500)
    await ev(pg,"setTool('ornekbina')"); await pg.wait_for_timeout(1500)
    c=await ev(pg,"(()=>{const c=k=>doc.entities.filter(e=>e.st&&e.st.k===k).length;return {kolon:c('kolon'),kiris:c('kiris'),doseme:c('doseme'),temel:c('temel'),duvar:doc.entities.filter(e=>e.wa).length,bosluk:doc.entities.reduce((a,e)=>a+((e.ar&&e.ar.ac)||[]).length,0),pafta:(doc.sheets||[]).length,modal:$('#modal').classList.contains('on')}})()")
    print(tag,'counts',c)
    await pg.screenshot(path=f'/home/claude/work/smp_{tag}.png')
    await ev(pg,"closeModal(false)")
    q=await ev(pg,"(()=>{const E=doc.entities.filter(e=>e.st||e.ar);const R=insQ(E).map(r=>[r.type,+r.vol.toFixed(3),+r.area.toFixed(3),r.n]);const fz=[1,2].map(k=>+(insForm(doc.entities.filter(e=>e.kat===k&&e.st&&e.st.k!=='temel'),0,false).vol*Math.pow(um(),3)).toFixed(4));const nets=[1,2].map(k=>+(doc.entities.filter(e=>e.kat===k&&e.st&&e.st.k!=='temel').reduce((a,e)=>a+strNet(e).net,0)*Math.pow(um(),3)).toFixed(4));return {R,fz,nets}})()")
    for r in q['R']: print(tag,'Q',r)
    print(tag,'fused vs net sum per storey',q['fz'],q['nets'])
    print(tag,'clash',await ev(pg,"clashFind(null).map(c=>[c.a.ad||c.a.ar&&c.a.ar.k,c.b.ad||c.b.ar&&c.b.ar.k,+c.v.toFixed(4)])"), 'reg',await ev(pg,"doc.entities.filter(e=>e.st).flatMap(regCheck).length"))
    s=await ev(pg,"(()=>{const R=feSolve(anaModel(),yukDoc());return {nr:R.nr,app:+R.stat.applied.toFixed(3),Rz:+R.stat.R.z.toFixed(3),T:R.modes.slice(0,3).map(m=>[+m.T.toFixed(4),+m.mx.toFixed(3),+m.my.toFixed(3)]),VX:+R.elf.X.V.toFixed(2),RbX:+R.elf.X.Rb.toFixed(2),dr:R.elf.X.dr.map(d=>+d.ratio.toFixed(5)),mass:R.mass.map(m=>+m.toFixed(2)),lost:anaModel().lost}})()")
    print(tag,'solve',s)
    print(tag,'s2k lines',await ev(pg,"s2kText(anaModel(),yukDoc(),depSp(yukDoc())).split('\\n').length"))
    pages=await ev(pg,"(()=>{const P=setPages(false);return P.map(x=>typeof x==='string'?x.length:(x&&x.svg?x.svg.length:0))})()")
    print(tag,'pages',pages)
    # save / load roundtrip
    rt=await ev(pg,"(()=>{const j=JSON.stringify(doc);loadDoc(JSON.parse(j));rebuildAll();const E=doc.entities.filter(e=>e.st||e.ar);return [doc.entities.length,doc.bld.k.length,!!doc.yuk,+insQ(E)[0].vol.toFixed(3)]})()")
    print(tag,'roundtrip',rt)
    await ev(pg,"zoomFit(false);v3Open(true)"); await pg.wait_for_timeout(800)
    await pg.screenshot(path=f'/home/claude/work/smp3_{tag}.png')
    print(tag,'errs',errs[:5])
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        await run(b,1360,'d'); await run(b,390,'m')
        await b.close()
asyncio.run(main())
