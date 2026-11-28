import asyncio, sys, json, math
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
def near(a,b,t=1e-6): return abs(a-b)<=t*max(1,abs(b))
BU="loadDoc(newDoc());S.ws='gen';wsSet('ins');binaBuild(Object.assign({},BINA0,{nk:4,nb:0,sys:'A15',tem:'%s'}));closeModal(false);doc.yuk=Object.assign({},yukDoc(),{ss:1.2,s1:.35,zs:'ZC'})"
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg, errs = await setup(b, 1360)
        for i in range(40):
            if await ev(pg,'!!OK'):break
            await pg.wait_for_timeout(500)
        # 1) kiriş çözücü: 3 eşit yük, L=9
        r=await ev(pg,"""(()=>{const N=100,Ls=9,P=3*N,q=P/Ls,sol=temBeamSolve([{s:-4.5,N,cs:.4},{s:0,N,cs:.4},{s:4.5,N,cs:.4}],Ls,s=>q);const i0=sol.S.findIndex(s=>Math.abs(s)<1e-9),im=sol.S.findIndex(s=>Math.abs(s+2.25)<1e-9);return {M0:sol.M[i0],Mm:sol.M[im],Vend:sol.V[sol.V.length-1],Mend:sol.M[sol.M.length-1],Mmin:Math.min(...sol.M)}})()""")
        print(r); assert abs(r['M0']+112.5)<.01 and abs(r['Mm']+140.625)<.01 and abs(r['Vend'])<1e-6 and abs(r['Mend'])<1e-6,r
        # 2) sürekli temel
        await ev(pg,BU%'surekli'); await pg.wait_for_timeout(1500)
        s=await ev(pg,"""(()=>{const R=feSolve(anaModel(),yukDoc(),{crack:true}),s=rcAllStrip(R,null,{sem:300});return s.map(r=>({ad:r.ad,ok:r.ok,tie:r.tie,Mb:r.Mb,Mt:r.Mt,B:r.B,H:r.H,n:r.nCol,w:r.w,cap:r.bot&&!r.bot.fail?[rcMr(r.m,r.B*1000,r.bot.d,r.bot.d*.1,r.bot.As,0),rcMr(r.m,r.B*1000,r.top.d,r.top.d*.1,r.top.As,0)]:null}))})()""")
        print(len(s),'ok',sum(1 for x in s if x['ok']),[ (x['ad'],x['w']) for x in s if not x['ok']][:3])
        assert len(s)>=8 and all(x['ok'] for x in s),[x for x in s if not x['ok']][:2]
        for x in s:
            if x['cap']: assert x['cap'][0]>=x['Mb']-1e-6 and x['cap'][1]>=x['Mt']-1e-6,x
        assert sum(1 for x in s if not x['tie'])>=4
        q=await ev(pg,"(()=>{const R=feSolve(anaModel(),yukDoc(),{crack:true});const q=rcQty(R,{cc:25,pe:8,sem:300,mom:'auto'});return {kgT:q.kgT,volT:q.volT,sum:q.rows.reduce((s,x)=>s+x.kg,0),kg:q.kg,tb:q.by.tb,tt:q.by.tt,ts:q.by.ts}})()")
        print('strip qty',q); assert near(q['sum'],q['kg'],1e-9) and q['kgT']>0
        # 3) radye
        await ev(pg,BU%'radye'); await pg.wait_for_timeout(1500)
        r=await ev(pg,"""(()=>{const R=feSolve(anaModel(),yukDoc(),{crack:true}),s=rcAllRaft(R,null,{sem:300}),r=s[0];return {n:s.length,ok:r.ok,W:r.W,Hh:r.Hh,H:r.H,nCol:r.nCol,M:r.M,pun:r.pun,w:r.w,fctd:r.m.fctd,
          cap:[['bx',r.M.bx],['by',r.M.by],['tx',r.M.tx],['ty',r.M.ty]].map(([k,M])=>{const b=r[k],As=1000*Math.PI*b.ph*b.ph/4/b.s;return [rcMr(r.m,1000,b.d,b.d*.1,As,0),M]}),shear:r.shear,A:r.A}})()""")
        print(r); assert r['n']==1 and r['ok'] and r['nCol']==12,r
        for c in r['cap']: assert c[0]>=c[1]-1e-6,c
        assert near(r['A'],r['W']*r['Hh'],1e-9)
        q=await ev(pg,"(()=>{const R=feSolve(anaModel(),yukDoc(),{crack:true});const q=rcQty(R,{cc:25,pe:8,sem:300});return {kgT:q.kgT,volT:q.volT,sum:q.rows.reduce((s,x)=>s+x.kg,0),kg:q.kg}})()")
        print('raft qty',q); assert near(q['sum'],q['kg'],1e-9) and 40<q['kgT']/q['volT']<250,q
        # UI
        for W,lang,tem in ((1360,'tr','surekli'),(390,'tr','radye'),(1360,'en','radye')):
            pg2,e2=await setup(b,W,lang)
            for i in range(40):
                if await ev(pg2,'!!OK'):break
                await pg2.wait_for_timeout(500)
            if lang=='en': await ev(pg2,"S.lang='en'")
            await ev(pg2,BU%tem); await pg2.wait_for_timeout(1200)
            await ev(pg2,"(()=>{S.don={cc:25,pe:8,all:true,t:'temel',sem:300,mom:'auto'};showDonati()})()"); await pg2.wait_for_timeout(700)
            txt=await ev(pg2,"document.querySelector('#modal').innerText")
            assert ('Ø' in txt) and (('raft' if tem=='radye' else 'strip') in txt.lower() if lang=='en' else ('radye' if tem=='radye' else 'sürekli') in txt.lower()),(W,lang,txt[:400])
            assert not await ev(pg2,"(()=>{const m=document.querySelector('#modal');return m.scrollWidth>m.clientWidth+4})()"),('taşma',W,lang)
            print(W,lang,tem,'ok',e2[:2]); await pg2.close()
        print('errs',errs[:4]); await b.close()
asyncio.run(main())
