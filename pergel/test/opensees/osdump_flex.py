# Esnek döşemeli Pergel modelini (kabuk döşeme + çubuklar + perde rijit bağları + düğüm kütleleri) ve sonuçlarını döker
import asyncio, sys, json
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
D=r"""(()=>{const y=yukDoc(),R=feSolve(anaModel(),y,{flex:true}),M=R.M;
 const F=M.F.map(f=>{const sc=M.SEC.get(f.sec);return {id:f.id,i:f.i,j:f.j,k:f.k,ang:f.ang||0,wf:f.wf||1,t2:sc.t2,t3:sc.t3,fck:+String(sc.mat).replace(/\D/g,'')||30};});
 const SH=(M.SH||[]).map(e=>({n:e.n,E:e.E,nu:e.nu,t:e.t,fm:e.fm,fb:e.fb}));
 const elf={};for(const d of ['X','Y']){const e=R.elf[d];elf[d]={Fi:e.Fi,u:Array.from(R.full(R.uC['E'+d])),bII:e.th&&e.th.applied?e.th.bII:1};}
 return {J:M.J.map(p=>[p.x,p.y,p.z]),F,SH,sup:M.sup,slv:R.flex.slv,masters:R.masters.map(m=>({xc:m.xm,yc:m.ym,z:m.z,Lx:m.Lx,Ly:m.Ly,mt:m.mt,Ip:m.Ip,mw:m.mw.map(q=>[q[5],q[2]])})),
   T:R.modes.map(m=>m.T),mx:R.modes.map(m=>m.mx),my:R.modes.map(m=>m.my),elf};})()"""
async def main():
    out={}
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg,errs=await setup(b,1360)
        for i in range(60):
            if await ev(pg,'!!OK'):break
            await pg.wait_for_timeout(500)
        for name,js in (('ornek_flex',"doc.entities=[];insSample(true);closeModal&&closeModal(false);"),
                        ('perdeli3_flex',"doc.entities=[];binaBuild(Object.assign({},BINA0,{nk:3,nb:0,dx:'5*4',dy:'4*3',sys:'A22',duv:false,mer:false,pf:false,ss:'1.2',s1:'.35'}));")):
            await ev(pg,"(()=>{"+js+"})()")
            r=await ev(pg,D);out[name]=r;print(name,len(r['J']),'düğüm',len(r['SH']),'kabuk',len(r['slv']),'bağ','T1=%.5f'%r['T'][0])
        print('errs',errs);await b.close()
    json.dump(out,open(sys.argv[1],'w'))
asyncio.run(main())
