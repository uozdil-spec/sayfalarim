# t170: P-Delta (geometrik rijitlik) — konsol kolon kesin çözümle, Euler sınırı; TBDY 4.9.2 θ elle hesapla
import asyncio, sys, json, math
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg, errs = await setup(b, 1360)
        r=await ev(pg,r"""(()=>{const L=3,a=.4,E=ecMPa(30)*1000,I=a**4/12,Pcr=Math.PI**2*E*I/(4*L*L),out={Pcr};
          const mk=P=>({J:[{x:0,y:0,z:0},{x:0,y:0,z:L},{x:1,y:0,z:L},{x:1,y:0,z:0}],F:[{id:1,i:1,j:2,k:'kolon',sec:'C',ang:0,wf:1e-9},{id:2,i:4,j:3,k:'kolon',sec:'C',ang:0,wf:1e-9}],SEC:new Map([['C',{nm:'C',t3:a,t2:a,mat:'C30'}]]),sup:[1,4],dia:[{nm:'D_1',js:[2,3]}],LD:[],PL:[{j:2,pat:'G',P},{j:3,pat:'G',P}]});
          const y=Object.assign({},yukDoc(),{ss:1.2,s1:.35,met:'elf',shd:false});
          for(const f of [.25,.5,.75]){const P=f*Pcr,R0=feSolve(mk(P),y,{}),R1=feSolve(mk(P),y,{pd:true}),d0=R0.uC.EX[0]/R0.elf.X.th.bII,d1=R1.uC.EX[0],u=L*Math.sqrt(P/(E*I));out['f'+f]={num:d1/d0,ex:3*(Math.tan(u)-u)/u**3,nmin:R1.pd.nmin,P,th:R0.elf.X.th};}
          try{feSolve(mk(1.05*Pcr),y,{pd:true});out.euler='çözüldü';}catch(er){out.euler=er.message;}
          return out;})()""")
        print(json.dumps(r,ensure_ascii=False,indent=1)[:1800])
        for f in ['f0.25','f0.5','f0.75']:
            q=r[f]; e=abs(q['num']-q['ex'])/q['ex']; print(f,'P-Delta büyütme',round(q['num'],5),'kesin',round(q['ex'],5),'hata %',round(e*100,3))
            assert e<(.02 if f=='f0.75' else .01), (f,q)   # 0,75Pcr: tek eleman tutarlı matris hatası
            assert abs(q['nmin']+q['P'])<1e-6*q['P'], ('N=−P', q)
        assert 'kararsız' in r['euler'] or 'Unstable' in r['euler'], r['euler']
        # θ: elle yeniden hesap (örnek bina) + β mantığı
        for i in range(40):
            if await ev(pg,'!!OK'):break
            await pg.wait_for_timeout(500)
        q=await ev(pg,r"""(()=>{doc.entities=[];insSample1(true);closeModal&&closeModal(false);const y=yukDoc();const R=feSolve(anaModel(),y,{crack:true}),e=R.elf.X,sp=R.sp;
          const base=Math.min(...R.M.sup.map(j=>R.M.J[j-1].z)),Hs=R.masters.map(m=>m.z-base),hand=R.masters.map((m,i)=>{const q=e.dEl.fl[i];const W=R.mass.slice(i).reduce((a,b)=>a+b,0)*9.81,h=Hs[i]-(i?Hs[i-1]:0);return q.sum/q.cnt*W/(e.shear[i]*h);});
          return {th:e.th,hand,D:sp.D,R:sp.R};})()""")
        print(q)
        for a,b2 in zip(q['th']['th'],q['hand']): assert abs(a-b2)<1e-9*max(1,b2)
        assert abs(q['th']['lim']-.12*q['D']/(.5*q['R']))<1e-12 and (q['th']['bII']==1)==(q['th']['tmax']<=q['th']['lim'])
        print('errs',errs); assert not errs, errs
        await b.close()
asyncio.run(main())
async def ui():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg, errs = await setup(b, 390)
        for i in range(40):
            if await ev(pg,'!!OK'):break
            await pg.wait_for_timeout(500)
        r=await ev(pg,r"""(()=>{doc.entities=[];insSample1(true);closeModal&&closeModal(false);const y=yukDoc();y.pd=true;y.ss3=y.ss*.5;y.s13=y.s1*.5;showSolve();const t=document.querySelector('#modal').innerText;closeModal(false);
          const R=feSolve(anaModel(),y,{crack:true,pd:true});const st=solveStat(R);y.pd=false;const R0=feSolve(anaModel(),y,{crack:true});
          return {pd:/P-Delta: \d+/.test(t),th:/TBDY 4\.9\.2/.test(t),st:st.st,T:[R0.modes[0].T,R.modes[0].T],app:[R.stat.applied,R.stat.R.z]};})()""")
        print(r); assert r['pd'] and r['th'] and r['T'][1]>r['T'][0] and abs(r['app'][0]-r['app'][1])<1e-6*r['app'][0], r
        print('errs',errs); assert not errs, errs
        await b.close()
asyncio.run(ui())
