import asyncio, sys, json
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
async def run(b,W,tag):
    pg, errs = await setup(b, W)
    for i in range(40):
        if await ev(pg,'!!OK'):break
        await pg.wait_for_timeout(500)
    # old-format drawing: beam as centred box overshooting, slab extrude on axes -> migrated on load
    await ev(pg,"setTool('ornekbina')"); await pg.wait_for_timeout(1200); await ev(pg,"closeModal(false)")
    v0=await ev(pg,"+insQ(doc.entities.filter(e=>e.st||e.ar))[0].vol.toFixed(3)")
    old=await ev(pg,"""(()=>{const d=JSON.parse(JSON.stringify(doc));for(const e of d.entities){if(!e.st)continue;if(e.st.k==='kiris'||e.st.k==='perde'){const g=lmGeo(e);const K=katZ(e.kat);Object.assign(e,{t:'box',p:[(e.st.A[0]+e.st.B[0])/2,(e.st.A[1]+e.st.B[1])/2,K.z1-stCm(+e.st.h)],sx:g.L,sy:g.w,sz:stCm(+e.st.h),rot:Math.atan2(g.u[1],g.u[0])/RAD});delete e.st.A;delete e.st.B;delete e.st.al;delete e.br;delete e.v;delete e.f;}
      if(e.st.k==='doseme'){const t=stCm(+e.st.b),K=katZ(e.kat);Object.assign(e,{t:'extrude',pts:e.st.P,z:K.z1-t,h:t});delete e.st.P;delete e.br;delete e.v;delete e.f;}}return d;})()""")
    await ev(pg,"(d=>{loadDoc(d);rebuildAll();})("+json.dumps(old)+")"); await pg.wait_for_timeout(2500)
    v1=await ev(pg,"[doc.entities.filter(e=>isLM(e)).length,doc.entities.filter(e=>isSL(e)).length,+insQ(doc.entities.filter(e=>e.st||e.ar))[0].vol.toFixed(3),clashFind(null).length]")
    print(tag,'migrate',v0,v1)
    # new drawing: corner flush column + beams + secondary beam framing into a beam (T)
    r=await ev(pg,"""(()=>{loadDoc(newDoc());S.ws='ins';wsApply&&wsApply();bldDoc();const o={ks:'40/60',an:'auto'};
      const c1=strKolon([0,0],{ks:'40/40'},[-1,-1]),c2=strKolon([500,0],{ks:'40/40'},[1,-1]),c3=strKolon([500,400],{ks:'40/40'},[1,1]),c4=strKolon([0,400],{ks:'40/40'},[-1,1]);for(const c of [c1,c2,c3,c4])addEnt(c);
      const B=[[ [0,0],[500,0] ],[ [500,0],[500,400] ],[ [500,400],[0,400] ],[ [0,400],[0,0] ],[ [250,0],[250,400] ]].map(([a,b])=>{const e=strBar('kiris',a,b,{ks:'25/50'});addEnt(e);return e;});
      const sl=strSlab([[0,0],[500,0],[500,400],[0,400]],{ks:'12'});addEnt(sl);strRefresh(null);
      const u3=Math.pow(um(),3),E=doc.entities.filter(e=>e.st);let ov=0;for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){try{ov+=OK.getVolume(OK.common(occShape(E[i]),occShape(E[j])));}catch(_){}}
      const al=B.map(e=>+(e.st.al).toFixed(2));const vb=B.map(e=>+(OK.getVolume(occShape(e))*u3).toFixed(4));
      return {al,vb,slab:+(OK.getVolume(occShape(sl))*u3).toFixed(4),ov:+(ov*u3).toFixed(6),clash:clashFind(null).length};})()""")
    print(tag,'draw',r)
    # expected by hand: corner cols 40/40 flush inside rectangle 0..500 x 0..400; beams 25/50 flush outer.
    # edge beams along x: clear 500-40-40=420 -> .25*.5*4.2=.525 ; along y: 400-80=320 -> .4 ; secondary at x=250 (centred): 400 - 25 - 25 = 350 -> .4375
    # slab 12: 5*4*.12=2.4 minus col 4*.4*.4*.12=.0768 minus beams top .12: edge x 2*(.25*4.2) + edge y 2*(.25*3.2) + sec .25*3.5 = 2.1+1.6+.875=4.575*.12=.549
    print(tag,'expect beams [.525,.4,.525,.4,.4375] slab',round(2.4-.0768-.549,4))
    print(tag,'errs',errs[:5])
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        await run(b,1360,'d')
        await b.close()
asyncio.run(main())
