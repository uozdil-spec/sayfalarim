import asyncio, sys, re
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
async def run(b,W,tag):
    pg, errs = await setup(b, W)
    for i in range(40):
        if await ev(pg,'!!OK'):break
        await pg.wait_for_timeout(500)
    await ev(pg,"wsSet('ins');S.axg={dx:'5',dy:'4',ex:1.5,r:.45,nx:'1',ny:'A'};setTool('axgrid');tool.point([0,0,0]);katSet(1);S.str={kolon:{ks:'40/60'},kiris:{ks:'30/60'},doseme:{ks:'15'}}")
    for k in ['kolon','kiris','doseme']:
        await ev(pg,f"setTool('{k}')"); await pg.wait_for_timeout(80); await ev(pg,"$('#stAll').click()")
    await ev(pg,"Object.assign(yukDoc(),{g:1.5,q:2,ss:'1.0',s1:'0.3',zs:'ZC',bks:3,sys:'cerceve'})")
    r=await ev(pg,"""(()=>{const M=anaModel(),sp=depSp(yukDoc());const lenF=id=>{const f=M.F[id-1],a=M.J[f.i-1],b=M.J[f.j-1];return Math.hypot(b.x-a.x,b.y-a.y,b.z-a.z)};
      const tot=p=>M.LD.filter(l=>l.pat===p).reduce((s,l)=>s+(l.wa+l.wb)/2*(l.rb-l.ra)*lenF(l.f),0);
      return {J:M.J.length,F:M.F.length,sup:M.sup.length,dia:M.dia.map(d=>d.js.length),G:+tot('G').toFixed(4),Q:+tot('Q').toFixed(4),lost:M.lost,W:[+M.W.self.toFixed(3),+M.W.G.toFixed(3),+M.W.Q.toFixed(3)],
        sp:[sp.Fs,sp.F1,+sp.SDS.toFixed(4),+sp.SD1.toFixed(4),+sp.TA.toFixed(4),+sp.TB.toFixed(4),+sp.SaR(0).toFixed(4),+sp.SaR(0.5).toFixed(4),+sp.Sae(7).toFixed(5)],
        beamsL:M.F.filter(f=>f.k==='kiris').map(f=>+lenF(f.id).toFixed(3)),secs:[...M.SEC.keys()]}})()""")
    print(tag,r)
    txt=await ev(pg,"s2kText(anaModel(),yukDoc(),depSp(yukDoc()))")
    open('/home/claude/work/t113.s2k','w').write(txt)
    print(tag,'tables',re.findall(r'TABLE:  "([^"]+)"',txt)[:30], 'lines',txt.count('\n'))
    await ev(pg,"setTool('analiz')"); await pg.wait_for_timeout(300); await pg.screenshot(path=f'/home/claude/work/an_{tag}.png',full_page=False)
    print(tag,'errs',errs[:4])
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        await run(b,1360,'d'); await run(b,390,'m')
        await b.close()
asyncio.run(main())
