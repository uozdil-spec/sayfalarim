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
        r=await ev(pg,"""(()=>{const R=feSolve(anaModel(),yukDoc(),{crack:true}),s=rcAllFoot(R,null,{sem:200,mom:'N'});
          return s.map(r=>({ad:r.ad,ok:r.ok,B:r.B,L:r.L,H:r.H,cx:r.cx,cy:r.cy,MB:r.MB,ML:r.ML,Nu:r.Nu,chk:r.chk,bB:r.bB,bL:r.bL,fck:r.m.fck,fctd:r.m.fctd,qS:r.qS,aB:r.aB,aL:r.aL,Vcrchk:r.chk&&r.chk.Vcr}))})()""")
        assert len(r)==12 and all(x['ok'] for x in r), [x['ad'] for x in r if not x['ok']]
        # elle: eksenel yalnız; en büyük Nu için
        for x in r:
            A=x['B']*x['L'];q=x['Nu']/A  # Nu en elverişsiz bileşimden (zımbalama oranı) -> moment için en büyük N ayrı; ölçü: ML,MB >= elle(Nu)
            aB=(x['B']-x['cx'])/2; aL=(x['L']-x['cy'])/2
            assert x['MB']>=q*aB*aB/2-1e-6 and x['ML']>=q*aL*aL/2-1e-6,(x['ad'],x['MB'],q*aB*aB/2)
            # zımbalama elle (aynı bileşim)
            d=x['chk']['d']/1000; bx=x['cx']+d; by=x['cy']+d; up=2*(bx+by)
            Vpd=x['Nu']*(1-bx*by/A); assert near(Vpd,x['chk']['Vpd'],1e-9),(Vpd,x['chk']['Vpd'])
            Vpr=1.0*x['fctd']*1000*up*d  # eksenel: γ=1 (yalnız eksenel modda e=0)
            assert near(Vpr,x['chk']['Vpr'],1e-6),(Vpr,x['chk']['Vpr'])
            assert near(x['chk']['Vcr'],.65*x['fctd']*1000*x['chk']['d']/1e3,1e-9)
            # donatı kapasitesi ≥ moment
            for bar,M in ((x['bB'],x['MB']),(x['bL'],x['ML'])):
                assert bar['As']>=.002*1000*bar['d']-1e-6 and bar['s']<=250
        print('12 temel elle tamam')
        # en büyük moment için tam eşitlik: en yüksek Nu'lu temel
        mx=max(r,key=lambda x:x['MB']); print('maks MB',mx['ad'],mx['MB'],mx['Nu'])
        chk=await ev(pg,"""(()=>{const R=feSolve(anaModel(),yukDoc(),{crack:true}),s=rcAllFoot(R,null,{sem:200,mom:'N'});return s.map(r=>{const m=r.m,b=r.bB,d=b.d,As=1000*Math.PI*b.ph*b.ph/4/b.s;return {ad:r.ad,Mr:rcMr(m,1000,d,d*.1,As,0),M:r.MB}})})()""")
        for c in chk: assert c['Mr']>=c['M']-1e-6,c
        # bağ kirişsiz: momentli mod daha büyük/eşit
        cmp=await ev(pg,"""(()=>{const R=feSolve(anaModel(),yukDoc(),{crack:true}),a=rcAllFoot(R,null,{sem:200,mom:'N'}),b2=rcAllFoot(R,null,{sem:200,mom:'NM'});return a.map((x,i)=>[x.MB,b2[i].MB])})()""")
        assert all(m2>=m1-1e-9 for m1,m2 in cmp)
        # metraj
        q=await ev(pg,"(()=>{const R=feSolve(anaModel(),yukDoc(),{crack:true});const q=rcQty(R,{cc:25,pe:8,sem:200,mom:'N'});return {kgT:q.kgT,volT:q.volT,tb:q.by.tb,sum:q.rows.reduce((s,x)=>s+x.kg,0),kg:q.kg}})()")
        print(q); assert near(q['sum'],q['kg'],1e-9) and q['kgT']>0 and 20<q['kgT']/q['volT']<200
        # T04 çubuk boyu elle
        x=r[3]; ph=x['bB']['ph']; hk=max(12*ph,150); n=math.floor((x['L']*1000-100)/x['bB']['s'])+1; ln=x['B']*1000-100+2*hk
        row=await ev(pg,"(()=>{const R=feSolve(anaModel(),yukDoc(),{crack:true});return rcQty(R,{cc:25,pe:8,sem:200,mom:'N'}).rows.filter(r=>r.kind==='tb'&&r.ad==='%s')})()"%x['ad'])
        tot=sum(rr['len'] for rr in row); ph2=x['bL']['ph']; hk2=max(12*ph2,150); n2=math.floor((x['B']*1000-100)/x['bL']['s'])+1; ln2=x['L']*1000-100+2*hk2
        assert near(tot,(n*ln+n2*ln2)/1e3,1e-9),(tot,(n*ln+n2*ln2)/1e3)
        # UI
        for W,lang in ((1360,'tr'),(390,'tr'),(1360,'en')):
            pg2,e2=await setup(b,W,lang)
            for i in range(40):
                if await ev(pg2,'!!OK'):break
                await pg2.wait_for_timeout(500)
            if lang=='en': await ev(pg2,"S.lang='en'")
            await ev(pg2,"insSample1(true)"); await pg2.wait_for_timeout(1200)
            await ev(pg2,"(()=>{S.don={cc:25,pe:8,all:true,t:'temel',sem:200,mom:'auto'};showDonati()})()"); await pg2.wait_for_timeout(600)
            txt=await ev(pg2,"document.querySelector('#modal').innerText")
            assert 'T01' in txt and 'Ø' in txt and ('footings' in txt.lower() if lang=='en' else 'temeller' in txt.lower()),(W,lang,txt[:300])
            assert not await ev(pg2,"(()=>{const m=document.querySelector('#modal');return m.scrollWidth>m.clientWidth+4})()"),('taşma',W,lang)
            await ev(pg2,"document.querySelector('#zmV').value=40;document.querySelector('#zmV').onchange({target:document.querySelector('#zmV')})"); await pg2.wait_for_timeout(400)
            t2=await ev(pg2,"document.querySelector('#modal').innerText"); assert ('qt 40' in t2 and 'qo' in t2),t2[-900:]
            await ev(pg2,"(()=>{const b=document.querySelector('#zmTur');b.value='orta_kum';b.onchange({target:b});})()");await pg2.wait_for_timeout(400)
            await ev(pg2,"document.querySelector('[data-ks]').click()");await pg2.wait_for_timeout(400)
            t3=await ev(pg2,"[zemDoc().ks,document.querySelector('#modal').innerText]");assert t3[0]==44800 and ('oturma' in t3[1] or 'settlement' in t3[1]),t3[1][:600]
            await ev(pg2,"zemSet({v:null,ks:null,tur:''})")
            print(W,lang,'ok',e2[:2]); await pg2.close()
        print('errs',errs[:4]); await b.close()
asyncio.run(main())
