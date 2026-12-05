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
        await ev(pg,"insSample1(true)"); await pg.wait_for_timeout(1500)
        r=await ev(pg,"""(()=>{const y=yukDoc(),sp=depSp(y),R=feSolve(anaModel(),y,{crack:true}),s=rcAllTie(R,null,{});return {SDS:sp.SDS,n:s.length,rows:s.map(r=>({ad:r.ad,ok:r.ok,b:r.b,h:r.h,L:r.L,Nk:r.Nk,Nb:r.Nb,asT:r.asT,asMin:r.asMin,bars:r.bars,fyd:r.m.fyd,fcd:r.m.fcd,Nr:r.Nr,w:r.w,nm:r.nm}))}})()""")
        print(r['n'],'SDS',r['SDS']); assert r['n']>=4
        for x in r['rows']:
            assert x['ok'],x
            assert near(x['Nb'],.1*r['SDS']*x['Nk'],1e-9),x
            assert near(x['asMin'],.005*x['b']*x['h']*100,1e-9)
            assert near(x['asT'],x['Nb']*1000/x['fyd'],1e-9)
            assert x['bars']['As']>=max(x['asMin'],x['asT'])-1e-9 and x['bars']['n']>=4 and x['bars']['n']%2==0
        print(json.dumps(r['rows'][0],ensure_ascii=False)[:400])
        q=await ev(pg,"(()=>{const R=feSolve(anaModel(),yukDoc(),{crack:true});const q=rcQty(R,{cc:25,pe:8,sem:200,mom:'auto'});return {gb:q.by.gb,gs:q.by.gs,sum:q.rows.reduce((s,x)=>s+x.kg,0),kg:q.kg,rows:q.rows.filter(x=>x.kind==='gb'||x.kind==='gs').length}})()")
        print(q); assert near(q['sum'],q['kg'],1e-9) and q['gb'] and q['gs']
        # bir bağ kirişi için boyuna boy elle
        row=await ev(pg,"""(()=>{const R=feSolve(anaModel(),yukDoc(),{crack:true});const s=rcAllTie(R,null,{})[0],q=rcQty(R,{cc:25,pe:8,sem:200,mom:'auto'});return {t:s.ad,lb:rcLb(s.m,s.bars.ph,false),L:s.L,n:s.bars.n,len:q.rows.filter(x=>x.kind==='gb'&&x.ad===s.ad).reduce((a,x)=>a+x.len,0)}})()""")
        assert near(row['len'],row['n']*(row['L']*1000+2*row['lb'])/1000,1e-9),row
        # ZA: bağ kirişi yapılmayabilir uyarısı
        z=await ev(pg,"""(()=>{doc.yuk=Object.assign({},yukDoc(),{zs:'ZA'});const R=feSolve(anaModel(),yukDoc(),{crack:true});return rcAllTie(R,null,{})[0].w.join('|')})()""")
        assert 'ZA' in z,z
        for W,lang in ((1360,'tr'),(390,'tr'),(1360,'en')):
            pg2,e2=await setup(b,W,lang)
            for i in range(40):
                if await ev(pg2,'!!OK'):break
                await pg2.wait_for_timeout(500)
            if lang=='en': await ev(pg2,"S.lang='en'")
            await ev(pg2,"insSample1(true)"); await pg2.wait_for_timeout(1200)
            await ev(pg2,"(()=>{S.don={cc:25,pe:8,all:true,t:'temel',sem:200,mom:'auto'};showDonati()})()"); await pg2.wait_for_timeout(700)
            txt=await ev(pg2,"document.querySelector('#modal').innerText")
            assert ('tie beam' in txt.lower() if lang=='en' else 'bağ kirişi' in txt.lower()) and 'Nb' in txt,(W,lang,txt[:300])
            assert not await ev(pg2,"(()=>{const m=document.querySelector('#modal');return m.scrollWidth>m.clientWidth+4})()"),('taşma',W,lang)
            print(W,lang,'ok',e2[:2]); await pg2.close()
        print('errs',errs[:4]); await b.close()
asyncio.run(main())
