import asyncio, sys, math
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
        r=await ev(pg,"""(()=>{insSample1(true);closeModal&&closeModal(false);const S0=doc.entities.filter(e=>e.st&&e.st.k==='doseme'&&e.st.zt==null);for(const e of S0){e.st.tip='kaset';e.st.b=32;}
          const R=feSolve(anaModel(),yukDoc(),{crack:true}),o=Object.assign({},RCDEF),A=rcAllRib(R,null,o),y=yukDoc(),Q=rcQty(R,o),T=YON.ts500;
          const x=A.find(r=>r.dirs&&r.case==='c2a')||A.find(r=>r.dirs);const tb=T.c111,c=tb[x.case];
          const ap=dosCoef(tb,c.pos,x.ratio),an=dosCoef(tb,c.neg,x.ratio);
          const cap=D=>D.bot.As*x.m.fyd*D.bot.d*.9/1e6;
          return {n:A.length,ok:A.filter(r=>r.ok).length,case:x.case,ratio:x.ratio,ax:x.ax,vol:x.vol,g:x.g,gy:+y.g||0,q:x.q,pd:x.pd,ls:x.ln,ll:x.lln,ap,an,lp:c.lp,lnc:c.ln,
            Mp:x.dirs[0].Mp,Mn:x.dirs[0].Mn,MpL:x.dirs[1].Mp,capS:cap(x.dirs[0]),capL:cap(x.dirs[1]),dS:x.dirs[0].bot.d,dL:x.dirs[1].bot.d,phS:x.dirs[0].bot.ph,
            rows:Q.rows?Q.rows.filter(z=>z.kind==='db'||z.kind==='dt').length:-1,w:x.w,slab:rcAllSlab(R,null,o).length}})()""")
        print(r)
        ax=(40+12)/100; bw=.12; hr=(32-7)/100
        vol=.07+2*bw*hr/ax-bw*bw*hr/ax**2
        assert near(r['ax'],ax) and near(r['vol'],vol) and near(r['g'],25*vol+r['gy']) and near(r['pd'],1.4*r['g']+1.6*r['q'])
        assert near(r['Mp'],r['ap']*r['pd']*r['ls']**2*ax) and near(r['Mn'],r['an']*r['pd']*r['ls']**2*ax) and near(r['MpL'],r['lp']*r['pd']*r['ls']**2*ax)
        assert r['capS']>=r['Mp'] and r['capL']>=r['MpL'] and near(r['dS']-r['dL'],r['phS'])
        assert r['ok']==r['n'] and r['rows']>0 and r['slab']==0
        r2=await ev(pg,"""(()=>{const S0=doc.entities.filter(e=>e.st&&e.st.k==='doseme'&&e.st.zt==null),M1=anaModel(),mU=um();let exp=0;for(const e of S0)exp+=25*okVol(e)*mU*mU*mU*(1-ribF(e));
          const sv=S0.map(e=>e.st.tip);for(const e of S0)e.st.tip='kirisli';const M0=anaModel();const q0=insQ(S0).find(r=>/beton|concrete/i.test(r.type)).vol;S0.forEach((e,i)=>e.st.tip=sv[i]);const Q1=insQ(S0),q1=Q1.find(r=>/beton|concrete/i.test(r.type)).vol,bl=Q1.find(r=>/dolgu|void/i.test(r.type));
          let A=0;for(const e of S0)A+=strNet(e).net/(e.st.b/mU/100)*mU*mU;
          return {dG:M0.W.G-M1.W.G,exp,rf:ribF(S0[0]),q0,q1,bl:bl&&bl.area,A}})()""")
        print(r2)
        hh=.32; rf=vol/hh
        assert near(r2['rf'],rf) and near(r2['dG'],r2['exp'],1e-9) and near(r2['q1'],r2['q0']*rf,1e-9) and near(r2['bl'],r2['A']*(.4/.52)**2,1e-9)
        # Donatı penceresi açılıyor mu
        u=await ev(pg,"""(()=>{showDonati();const b=[...document.querySelectorAll('#modal button')].find(x=>/Döşeme|Slab/.test(x.textContent));b&&b.click();return (document.querySelector('#modal')||document.body).innerText.includes('iki doğrultu')})()""")
        print('ui',u); assert u
        print('errs',errs); assert not errs
asyncio.run(main())
