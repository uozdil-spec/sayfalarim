import asyncio, sys, json, math
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
def near(a,b,t=1e-6): return abs(a-b)<=t*max(1,abs(b))
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg, errs = await setup(b, 1360)
        for i in range(40):
            if await ev(pg,'!!OK'):break
            await pg.wait_for_timeout(500)
        # 1) tek doğrultu kapasite: simetrik perde, N=0, elle (iki uç donatısı, gövdesiz)
        r=await ev(pg,"""(()=>{const m=rcMat('C30','B420C'),lw=2000,t=250,a=Math.PI*100,bars=[];
          for(const y of [-900,900])for(const z of [-80,80])bars.push({y,z,a:a});   // her uçta 2 çubuk Ø20 iki yüz => 4 çubuk/uç? (2 z x 1 y)
          const M0=rcMrUni(m,lw,t,bars,0),Nmax=rcSec(m,lw,t,bars,0,200000)[0];return {M0,Nmax,fyd:m.fyd,fcd:m.fcd,k1:m.k1,A:bars.length*a}})()""")
        # elle: kuvvet çifti, çekme ucu 2 çubuk (As=2a) akıyor, basınç ucu 2 çubuk (akma?) + beton bloğu
        t=250; As=2*math.pi*100; fyd=r['fyd']; fcd=r['fcd']; k1=r['k1']
        # N=0: T = As fyd = 0.85 fcd t a + Asc*sc - Asc*0.85fcd (basınç çubukları blokta) ... iteratif elle
        def Mhand():
            lo,hi=1,4000
            for _ in range(80):
                c=(lo+hi)/2; a_=k1*c; ec=.003
                eps_t=ec*(c-(2000-100-0))/c  # çekme çubuğu, basınç ucundan 1900 mm
                st=max(-fyd,min(fyd,2e5*eps_t))
                tb=-As*0  # placeholder
                # basınç çubukları y=+900 -> uzaklık t_=100 (ucundan)
                eps_c=ec*(c-100)/c; sc=max(-fyd,min(fyd,2e5*eps_c))
                Fb=.85*fcd*t*min(a_,2000)
                Fc=As*(sc-(.85*fcd if a_>=100 else 0))
                Ft=As*max(-fyd,min(fyd,2e5*eps_t))
                N=Fb+Fc+Ft
                if N<0: lo=c
                else: hi=c
            c=(lo+hi)/2;a_=k1*c;ec=.003
            Fb=.85*fcd*t*a_; yb=1000-a_/2
            sc=max(-fyd,min(fyd,2e5*ec*(c-100)/c)); Fc=As*(sc-(.85*fcd if a_>=100 else 0))
            st=max(-fyd,min(fyd,2e5*ec*(c-1900)/c)); Ft=As*st
            return Fb*yb+Fc*900+Ft*(-900)
        Mh=Mhand(); print('M N=0',r['M0'],Mh); assert near(r['M0'],Mh,2e-3),(r['M0'],Mh)
        print('Nmax',r['Nmax'],.85*fcd*2000*250+4*math.pi*100*(fyd-.85*fcd)); assert near(r['Nmax'],.85*fcd*2000*250+r['A']*(fyd-.85*fcd),1e-9)
        # 2) perdeli bina
        res=await ev(pg,"""(()=>{loadDoc(newDoc());S.ws='gen';wsSet('ins');const c=Object.assign({},BINA0,{nk:4,nb:0,sys:'A15',tem:'tekil'});binaBuild(c);closeModal(false);doc.yuk=Object.assign({},yukDoc(),{ss:1.2,s1:.35,zs:'ZC'});
          const y=yukDoc(),R=feSolve(anaModel(),y,{crack:true});const t0=performance.now();const w=rcAllWall(R,null,{cc:25,pe:8});const ms=performance.now()-t0;
          return {ms,n:w.length,ok:w.filter(r=>r.ok).length,rows:w.slice(0,6).map(r=>({ad:r.ad,lw:r.lw,t:r.t,Hw:r.Hw,sl:r.slender,crit:r.crit,Hcr:r.Hcr,Lb:r.Lb,bars:r.bars&&[r.bars.n,r.bars.ph,r.bars.nL,r.bars.nz],web:r.web,use:r.use&&+r.use.toFixed(3),Md:r.Md,Mr:r.Mr,Ve:r.Ve,hz:r.hz&&{ph:r.hz.ph,s:r.hz.s,Vr:r.hz.Vr,lim:r.hz.lim},sar:r.sar,w:r.w}))}})()""")
        print(json.dumps(res,ensure_ascii=False)[:3500])
        q=await ev(pg,"(()=>{const R=feSolve(anaModel(),yukDoc(),{crack:true});const q=rcQty(R,{cc:25,pe:8});return {kgP:q.kgP,volP:q.volP,nP:q.nP,sk:q.skipped,pb:q.by.pb,pe:q.by.pe,kg:q.kg,sum:q.rows.reduce((s,x)=>s+x.kg,0)}})()")
        print('metraj',q); assert near(q['sum'],q['kg'],1e-9) and q['kgP']>0
        print('perde kg/m3',q['kgP']/q['volP']); assert 40<q['kgP']/q['volP']<250
        await ev(pg,"setTool('donati')"); await pg.wait_for_timeout(1200)
        await ev(pg,"document.getElementById('dnTp').click()"); await pg.wait_for_timeout(3000)
        print('satır',await ev(pg,"document.querySelectorAll('#modal .ckR').length"))
        print((await ev(pg,"$('#modal').innerText.slice(260,900)")))
        await ev(pg,"document.getElementById('dnAll').click()"); await pg.wait_for_timeout(3000)
        print('tüm',await ev(pg,"document.querySelectorAll('#modal .ckR').length"))
        await ev(pg,"document.querySelector('#modal [data-i]').click()"); await pg.wait_for_timeout(800); print('seçili',await ev(pg,"sel.size"))
        print('errs',errs[:4])
        pg2,errs2=await setup(b,390)
        for i in range(40):
            if await ev(pg2,'!!OK'):break
            await pg2.wait_for_timeout(500)
        await ev(pg2,"loadDoc(newDoc());S.ws='gen';wsSet('ins');const c=Object.assign({},BINA0,{nk:4,nb:0,sys:'A15',tem:'tekil'});binaBuild(c);closeModal(false);doc.yuk=Object.assign({},yukDoc(),{ss:1.2,s1:.35,zs:'ZC'})")
        await ev(pg2,"S.lang='en';setTool('donati')"); await pg2.wait_for_timeout(1200)
        await ev(pg2,"document.getElementById('dnTp').click()"); await pg2.wait_for_timeout(3000)
        print('tel',await ev(pg2,"(()=>{const m=$('#modal');const r=m.getBoundingClientRect();return {w:r.width,sw:m.scrollWidth,cw:m.clientWidth}})()"))
        await pg2.screenshot(path='/home/claude/work/perde390.png'); print('errs2',errs2[:4])
        await b.close()
asyncio.run(main())
