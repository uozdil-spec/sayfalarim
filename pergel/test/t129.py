import asyncio, sys, json, math
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
def near(a,b,t=1e-6): return abs(a-b)<=t*max(1,abs(b))
TB={'c4':([.033,.040,.045,.050,.054,.059,.071,.083],[.025,.030,.034,.038,.041,.045,.053,.062],.033,.025),
'c3':([.042,.047,.053,.057,.061,.065,.075,.085],[.031,.035,.040,.043,.046,.049,.056,.064],.041,.031),
'c2a':([.049,.056,.062,.066,.070,.073,.082,.090],[.037,.042,.047,.050,.053,.055,.062,.068],.049,.037)}
R_=[1,1.1,1.2,1.3,1.4,1.5,1.75,2]
def interp(a,r):
    for i in range(7):
        if r<=R_[i+1]:
            t=(r-R_[i])/(R_[i+1]-R_[i]); return a[i]*(1-t)+a[i+1]*t
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg, errs = await setup(b, 1360)
        for i in range(40):
            if await ev(pg,'!!OK'):break
            await pg.wait_for_timeout(500)
        await ev(pg,"insSample1&&insSample1(true)"); await pg.wait_for_timeout(1500)
        r=await ev(pg,"""(()=>{const y=yukDoc(),R=feSolve(anaModel(),y,{crack:true}),s=rcAllSlab(R,null,{cc:25,pe:8});
          return {g:y.g,q:y.q,n:s.length,ok:s.filter(r=>r.ok).length,rows:s.map(r=>({ad:r.ad,h:r.h,ls:r.ls,ll:r.ll,lsn:r.lsn,ratio:r.ratio,cs:r.case,nd:r.nd,pd:r.pd,M:r.M,sb:r.shortBot,lb:r.longBot,w:r.w,top:r.edges.map(e=>[e.cont,e.isLong,e.top&&e.top.ph,e.top&&e.top.s,e.M])}))}})()""")
        print('n',r['n'],'ok',r['ok'],'g',r['g'],'q',r['q'])
        for x in r['rows'][:6]: print(json.dumps(x,ensure_ascii=False)[:700])
        # elle: her döşeme için moment
        for x in r['rows']:
            if x['cs'] in TB:
                an,ap,ln,lp=TB[x['cs']]
                pd=1.4*(x['h']/100*25+r['g'])+1.6*r['q']; assert near(pd,x['pd'],1e-9),(pd,x['pd'])
                Ms=interp(ap,x['ratio'])*pd*x['lsn']**2; assert near(Ms,x['M']['Msp'],1e-9),(x['ad'],Ms,x['M']['Msp'])
                Mn=interp(an,x['ratio'])*pd*x['lsn']**2; assert near(Mn,x['M']['Msn'],1e-9)
                Ml=lp*pd*x['lsn']**2; assert near(Ml,x['M']['Mlp'],1e-9)
        # donatı kapasitesi >= moment (m=1000 şerit)
        chk=await ev(pg,"""(()=>{const y=yukDoc(),R=feSolve(anaModel(),y,{crack:true}),s=rcAllSlab(R,null,{cc:25,pe:8});return s.map(r=>{const m=r.m,sb=r.shortBot,d=sb.d,As=1000*Math.PI*sb.ph*sb.ph/4/sb.s;return {ad:r.ad,Mr:rcMr(m,1000,d,d*.1,As,0),Msp:r.M.Msp}})})()""")
        for c in chk: assert c['Mr']>=c['Msp']-1e-6,c
        q=await ev(pg,"(()=>{const R=feSolve(anaModel(),yukDoc(),{crack:true});const q=rcQty(R,{cc:25,pe:8});return {kgD:q.kgD,volD:q.volD,nD:q.nD,db:q.by.db,dt:q.by.dt,sum:q.rows.reduce((s,x)=>s+x.kg,0),kg:q.kg,sk:q.skipped}})()")
        print('metraj',q); assert near(q['sum'],q['kg'],1e-9) and q['kgD']>0
        print('döşeme kg/m3',q['kgD']/q['volD']); assert 40<q['kgD']/q['volD']<220

        # UI: sekme, telefon, EN
        for W,lang in ((1360,'tr'),(390,'tr'),(1360,'en')):
            pg2,e2=await setup(b,W,lang)
            for i in range(40):
                if await ev(pg2,'!!OK'):break
                await pg2.wait_for_timeout(500)
            if lang=='en': await ev(pg2,"S.lang='en'")
            await ev(pg2,"insSample1(true)"); await pg2.wait_for_timeout(1200)
            await ev(pg2,"(()=>{const R=feSolve(anaModel(),yukDoc(),{crack:true});S.don={cc:25,pe:8,all:true,t:'doseme'};showDonati()})()")
            await pg2.wait_for_timeout(600)
            txt=await ev(pg2,"document.querySelector('#modal').innerText")
            assert ('D101' in txt) and ('Ø8/' in txt),(W,lang,txt[:300])
            assert ('slabs' in txt.lower()) if lang=='en' else ('döşemeler' in txt.lower()),(W,lang,txt[:400])
            ov=await ev(pg2,"(()=>{const m=document.querySelector('#modal');return m.scrollWidth>m.clientWidth+4})()")
            assert not ov,('taşma',W,lang)
            await ev(pg2,"document.querySelector('#dnTq').click()"); await pg2.wait_for_timeout(300)
            t2=await ev(pg2,"document.querySelector('#modal').innerText"); assert ('Döşeme' in t2 or 'Slab' in t2),t2[:200]
            print(W,lang,'ok',e2[:2]); await pg2.close()
        print('errs',errs[:4]); await b.close()
asyncio.run(main())
