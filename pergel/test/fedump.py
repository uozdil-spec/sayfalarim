import asyncio, sys, json
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
DUMP = r"""(R)=>{const nrm=a=>Math.sqrt(a.reduce((s,v)=>s+v*v,0));const o={nr:R.nr,applied:R.stat.applied,Rz:R.stat.R.z,dz:R.stat.dz,bm:R.stat.bm.m,
  T:R.modes.slice(0,12).map(m=>m.T),mx:R.modes.slice(0,6).map(m=>m.mx),uD:nrm(R.uC.D),uG:nrm(R.uC.G),uQ:nrm(R.uC.Q),uEX:R.uC.EX?nrm(R.uC.EX):null,uEY:R.uC.EY?nrm(R.uC.EY):null};
  for(const d of ['X','Y']){const e=R.elf[d];if(e)o['V'+d]=[e.V,e.Rb,e.Tp,(e.dr||[]).map(q=>q.ratio),e.mod?e.mod.Vtx:null,e.dEl?e.dEl.fl.map(q=>q&&q.v):null];}
  if(R.modes[0]&&R.modes[0].u)o.m1u=nrm(R.modes[0].u);return o;}"""
async def main():
    out={}
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg, errs = await setup(b, 1360)
        for i in range(40):
            if await ev(pg,'!!OK'):break
            await pg.wait_for_timeout(500)
        cases=[('sample',"doc.entities=[];insSample1(true);closeModal&&closeModal(false);const y=yukDoc();y.ss3=y.ss*.5;y.s13=y.s1*.5;"),
               ('sampleMod',"const y=yukDoc();y.met='mod';"),
               ('b12',"doc.entities=[];binaBuild(Object.assign({},BINA0,{nk:12,nb:1,dx:'6*5',dy:'5*5',sys:'A14',duv:false,mer:false,pf:false,ss:'1.2',s1:'.35'}));const y=yukDoc();y.met='elf';y.ss3=.6;y.s13=.17;"),
               ('b12mod',"const y=yukDoc();y.met='mod';")]
        for name,setupjs in cases:
            r=await ev(pg,"(()=>{"+setupjs+"const t=performance.now();const R=feSolve(anaModel(),yukDoc(),{crack:true});const D=("+DUMP+")(R);D.ms=performance.now()-t;return D;})()")
            out[name]=r; print(name,r['nr'],round(r['ms']),'ms')
        print('errs',errs)
        await b.close()
    json.dump(out,open(sys.argv[1],'w'),indent=0)
asyncio.run(main())
