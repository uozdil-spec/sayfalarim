import asyncio, sys, json
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
BB="""const bb=e=>{const h=occShape(e);if(!h)return null;const b=OK.getBoundingBox(h);return b.min?[b.min.x??b.min[0],b.min.y??b.min[1],b.max.x??b.max[0],b.max.y??b.max[1]]:[b.xmin,b.ymin,b.xmax,b.ymax];};"""
async def check(pg,tag,W,H):
    r=await ev(pg,"(()=>{"+BB+"""const o=[];for(const e of doc.entities){if(!(e.st||e.wa||e.ar))continue;const b=bb(e);if(!b)continue;if(b[0]<-.01||b[1]<-.01||b[2]>"""+str(W)+""".01||b[3]>"""+str(H)+""".01)o.push([e.ad||e.ar&&e.ar.k,b.map(v=>+v.toFixed(1))]);}
      const u3=Math.pow(um(),3),E=doc.entities.filter(e=>(e.st||e.ar)&&occShape(e));let ov=0,pairs=[];for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){const a=E[i],b2=E[j];if(a.wa||b2.wa)continue;const A=bb(a),B=bb(b2);if(A[0]>=B[2]||B[0]>=A[2]||A[1]>=B[3]||B[1]>=A[3])continue;try{const v=OK.getVolume(OK.common(occShape(a),occShape(b2)))*u3;if(v>1e-6){ov+=v;pairs.push([a.ad,b2.ad,+v.toFixed(4)]);}}catch(_){}}
      return {out:o,ov:+ov.toFixed(5),pairs:pairs.slice(0,8),clash:clashFind(null).length};})()""")
    print(tag,'outside',len(r['out']),r['out'][:6]);print(tag,'overlap',r['ov'],r['pairs'],'clash',r['clash'])
async def run(b,Wd,tag):
    pg, errs = await setup(b, Wd)
    for i in range(40):
        if await ev(pg,'!!OK'):break
        await pg.wait_for_timeout(500)
    await ev(pg,"setTool('ornekbina')"); await pg.wait_for_timeout(1200); await ev(pg,"closeModal(false)")
    await check(pg,tag+' sample',1500,900)
    print(tag,'Q',await ev(pg,"insQ(doc.entities.filter(e=>e.st||e.ar)).map(r=>[r.type,+r.vol.toFixed(3),+r.area.toFixed(2)])"))
    s=await ev(pg,"(()=>{const R=feSolve(anaModel(),yukDoc());return {app:+R.stat.applied.toFixed(2),Rz:+R.stat.R.z.toFixed(2),T1:+R.modes[0].T.toFixed(4),lost:anaModel().lost}})()")
    print(tag,'solve',s)
    # wizard
    await ev(pg,"loadDoc(newDoc());S.ws='gen';wsSet('ins')"); await pg.wait_for_timeout(500)
    print(tag,'wizard opened',await ev(pg,"$('#modal').classList.contains('on')&&!!$('#bnSys')"))
    await pg.screenshot(path=f'bn_{tag}.png')
    for cfg in [dict(nk=4,nb=1,sys='A15',tem='tekil'),dict(nk=3,nb=0,sys='A11',tem='surekli',temk='100/80'),dict(nk=2,nb=0,sys='A11',tem='radye',temk='60/0'),dict(nk=20,nb=0,sys='A11',tem='tekil')]:
        c=json.dumps(cfg)
        res=await ev(pg,"(()=>{const c=Object.assign({},BINA0,"+c+");const I=binaInfo(c);binaBuild(c);closeModal(false);const n=k=>doc.entities.filter(e=>e.st&&e.st.k===k).length;return {I:[I.HN,I.bys,I.w.length],k:doc.bld.k.length,kol:n('kolon'),kir:n('kiris'),per:n('perde'),dos:n('doseme'),tem:n('temel'),mer:doc.entities.filter(e=>e.ar&&e.ar.k==='merdiven').length,duv:doc.entities.filter(e=>e.wa).length,sh:(doc.sheets||[]).length}})()")
        print(tag,cfg['sys'],cfg['tem'],res)
        if cfg['nk']<10:
            await check(pg,tag+' '+cfg['tem'],1500,900)
            s=await ev(pg,"(()=>{const R=feSolve(anaModel(),yukDoc());return {app:+R.stat.applied.toFixed(2),Rz:+R.stat.R.z.toFixed(2),T1:+R.modes[0].T.toFixed(4),lost:anaModel().lost}})()")
            print(tag,'solve',s)
            if cfg['tem']=='tekil':
                await ev(pg,"zoomFit(false);v3Open(true)"); await pg.wait_for_timeout(300); await pg.click('text=⤢'); await pg.wait_for_timeout(1200); await pg.screenshot(path=f'bn3_{tag}.png'); await ev(pg,"v3Open(false)")
    print(tag,'errs',errs[:5])
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        await run(b,1360,'d')
        await b.close()
asyncio.run(main())
