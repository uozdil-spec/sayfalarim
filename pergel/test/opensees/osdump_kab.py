# Pergel modelini ve Pergel sonuçlarını JSON'a döker (OpenSees karşılaştırması için)
import asyncio, sys, json
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
DUMP = r"""(opt)=>{const M=anaModel(),y=yukDoc(),R=feSolve(M,y,opt||{});
 const J=M.J.map(p=>[p.x,p.y,p.z]),F=M.F.map(f=>{const sc=M.SEC.get(f.sec);return {id:f.id,i:f.i,j:f.j,k:f.k,ang:f.ang||0,wf:f.wf||1,t2:sc.t2,t3:sc.t3,fck:+String(sc.mat).replace(/\D/g,'')||30};});
 const LD=M.LD.map(l=>({f:l.f,pat:l.pat,ra:l.ra,rb:l.rb,wa:l.wa,wb:l.wb})),PL=(M.PL||[]).map(p=>({j:p.j,pat:p.pat,P:p.P}));
 const ufS=R.full(Float64Array.from(R.uC.D,(v,i)=>v+R.uC.G[i]+R.uC.Q[i]));
 const ends=R.EL.filter(e=>e.k).map(e=>{const ug=new Float64Array(12);for(let a=0;a<12;a++)ug[a]=ufS[e.gd[a]];const ul=e.lam(ug),fl=[];for(let a=0;a<12;a++){let s=0;for(let b=0;b<12;b++)s+=e.k[a][b]*ul[b];fl.push(s-e.fe.D[a]-e.fe.G[a]-e.fe.Q[a]);}return {id:e.f.id,fl,R:e.R};});
 const elf={};for(const d of ['X','Y']){const e=R.elf[d];if(!e)continue;const uf=R.full(e.mod?R.uC['E'+d]:R.uC['E'+d]);elf[d]={Fi:e.Fi,top:e.top,u:Array.from(uf),Lx:R.masters.map(m=>m.Lx),Ly:R.masters.map(m=>m.Ly),bII:e.th&&e.th.applied?e.th.bII:1};}
 return {J,F,LD,PL,sup:M.sup,dia:M.dia.map(d=>d.js),masters:R.masters.map(m=>({xc:m.xc,yc:m.yc,z:m.z,Lx:m.Lx,Ly:m.Ly})),mass:R.mass,
   T:R.modes.map(m=>m.T),uS:Array.from(ufS),ends,elf,Rz:R.stat.R,applied:R.stat.applied,ecK:ecMPa(30)*1000,crack:DEP2.crack,pd:R.pd};}"""
DUMPK = r"""(opt)=>{const y=yukDoc(),R=feSolve(anaModel(),y,opt),M=R.M;
 const J=M.J.map(p=>[p.x,p.y,p.z]),F=M.F.filter(f=>f.k!=='perde'||!opt.kab).map(f=>{const sc=M.SEC.get(f.sec);return {id:f.id,i:f.i,j:f.j,k:f.k,ang:f.ang||0,wf:f.wf||1,t2:sc.t2,t3:sc.t3,fck:+String(sc.mat).replace(/\D/g,'')||30};});
 const LD=M.LD.map(l=>({f:l.f,pat:l.pat,ra:l.ra,rb:l.rb,wa:l.wa,wb:l.wb})),PL=(M.PL||[]).map(p=>({j:p.j,pat:p.pat,P:p.P}));
 const SH=(M.SH||[]).map(e=>({n:e.n,E:e.E,nu:e.nu,t:e.t,w:e.w,fm:e.fm,fb:e.fb}));
 const ufS=R.full(Float64Array.from(R.uC.D,(v,i)=>v+R.uC.G[i]+R.uC.Q[i]));
 const elf={};for(const d of ['X','Y']){const e=R.elf[d];if(!e)continue;elf[d]={Fi:e.Fi,u:Array.from(R.full(R.uC['E'+d])),Lx:R.masters.map(m=>m.Lx),Ly:R.masters.map(m=>m.Ly),bII:e.th&&e.th.applied?e.th.bII:1};}
 return {J,F,LD,PL,SH,sup:M.sup,dia:M.dia.map(d=>d.js),masters:R.masters.map(m=>({xc:m.xc,yc:m.yc,z:m.z,Lx:m.Lx,Ly:m.Ly})),mass:R.mass,T:R.modes.map(m=>m.T),uS:Array.from(ufS),elf,Rz:R.stat.R};}"""
async def main():
    out={}
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg, errs = await setup(b, 1360)
        for i in range(60):
            if await ev(pg,'!!OK'):break
            await pg.wait_for_timeout(500)
        cases0=[('ornek',"doc.entities=[];insSample(true);closeModal&&closeModal(false);",{}),
               ('ornek_pd',"",{'pd':True}),
               ('perdeli',"doc.entities=[];binaBuild(Object.assign({},BINA0,{nk:6,nb:0,dx:'5*4',dy:'4*3',sys:'A22',duv:false,mer:false,pf:false,ss:'1.2',s1:'.35'}));",{}),
               ('kat12',"doc.entities=[];binaBuild(Object.assign({},BINA0,{nk:12,nb:0,dx:'6*5',dy:'5*4',sys:'A14',duv:false,mer:false,pf:false,ss:'1.2',s1:'.35'}));",{})]
        cases=[('perdeli_kab',"doc.entities=[];binaBuild(Object.assign({},BINA0,{nk:6,nb:0,dx:'5*4',dy:'4*3',sys:'A22',duv:false,mer:false,pf:false,ss:'1.2',s1:'.35'}));",{'kab':True})]
        for name,js,opt in cases:
            if js: await ev(pg,"(()=>{"+js+"})()")
            r=await ev(pg,"("+DUMPK+")("+json.dumps(opt)+")")
            out[name]=r; print(name,len(r['J']),'düğüm',len(r['F']),'çubuk',len(r['SH']),'kabuk',r['SH'][0] if r['SH'] else '', 'T1=%.4f'%r['T'][0])
        print('errs',errs)
        await b.close()
    json.dump(out,open(sys.argv[1],'w'))
asyncio.run(main())
