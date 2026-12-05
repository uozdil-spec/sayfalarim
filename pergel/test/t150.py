import asyncio, sys, math
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
def near(a,b,t=1e-6): return abs(a-b)<=t*max(1,abs(b))
# bağımsız lif yöntemiyle daire kesit M(N) (dikdörtgen blok)
def mr_fiber(D,bars,fcd,fyd,k1,N,Es=2e5,ecu=.003,nf=4000):
    r=D/2
    def F(c):
        a=k1*c;f=0;M=0;h=D/nf
        for i in range(nf):
            y=r-(i+.5)*h
            if r-y>a: break
            w=2*math.sqrt(max(0,r*r-y*y));f+=.85*fcd*w*h;M+=.85*fcd*w*h*y
        for (x,y,ar) in bars:
            s=max(-fyd,min(fyd,Es*ecu*(c-(r-y))/c))-(.85*fcd if (r-y)<a else 0);f+=s*ar;M+=s*ar*y
        return f/1e3,M/1e6
    lo,hi=1e-6*D,50*D
    for _ in range(60):
        c=(lo+hi)/2
        if F(c)[0]<N: lo=c
        else: hi=c
    return F((lo+hi)/2)[1]
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg, errs = await setup(b, 1360)
        for i in range(40):
            if await ev(pg,'!!OK'):break
            await pg.wait_for_timeout(500)
        r=await ev(pg,"""(()=>{insSample1(true);closeModal&&closeModal(false);doc.entities=doc.entities.filter(e=>!(e.st&&e.st.k==='temel'));
          S.str=S.str||{};S.str.temel={tip:'kazikli',ks:'60/15/4'};katSet(lowKat());strBulk('temel');
          const out={};doc.yuk=Object.assign(yukDoc(),{zs:'ZC'});out.m0=kzMethod();doc.yuk.zs='ZE';out.m1=kzMethod();
          kzSet({t:{'Ø60/15':{Qks:1500,Qku:900,Qty:150}}});let R=feSolve(anaModel(),yukDoc(),{crack:true});out.noKh=rcAllPile(R,null,{})[0].lat;
          kzSet({kh:20000,t:{'Ø60/15':{Qks:1500,Qku:900,Qty:150,Mk:250,Vk:40}}});R=feSolve(anaModel(),yukDoc(),{crack:true});const A=rcAllPile(R,null,{}),g=A[0];
          const m=g.m,ps=doc.entities.filter(k=>k.st&&k.st.k==='kazik'&&k.st.col===g.e.st.col),mU=um(),P=ps.map(k=>[k.c[0]*mU,k.c[1]*mU]);
          const q=g.pr[0],bars=kzBars(600,false,q.bar.n,q.bar.ph,YON.uyg.kzCc,q.sp.ph,0);
          out.sec={mr0:kzSecMr(m,600,false,bars,0),mr1:kzSecMr(m,600,false,bars,1500),bars:bars.map(b=>[b.x,b.y,b.a]),fcd:m.fcd,fyd:m.fyd,k1:m.k1,fck:m.fck};
          out.lat=g.lat;out.rows=g.rows.map(x=>({H:x.H,eq:x.eq,n:x.n}));out.P=P;out.w=g.w;out.bg=kzBetaG(P,.6);
          out.bg2=kzBetaG([[0,0],[1.8,0],[3.6,0],[5.4,0],[7.2,0]],.6);out.bg6=kzBetaG([[0,0],[3.6,0]],.6);
          return out;})()""")
        print(r['m0'],r['m1']); assert r['m0']['m']==0 and r['m1']['m'] in (2,3) and r['m1']['zs']=='ZE'
        assert any('kh' in w for w in r['noKh']['w'])
        # βG: 4 kazık 2×2, s = 1,8/0,6 = 3, 2 sıra βG1 .45 → 0,2[(0,55)3−(1−2,7)] = 0,67
        assert near(r['bg'],.2*(.55*3-(1-6*.45))), r['bg']
        assert near(r['bg2'],.2*(.8*3-(1-6*.2))) and r['bg6']==1
        # kesit dayanımı: bağımsız lif yöntemi
        s=r['sec']; bars=s['bars']
        for N,k in ((0,'mr0'),(1500,'mr1')):
            ref=mr_fiber(600,bars,s['fcd'],s['fyd'],s['k1'],N); print(N,s[k],ref); assert abs(s[k]-ref)/ref<.005
        # M0 = H/(2λ) elle
        L=r['lat']; p0=L['p'][0]; fck=s['fck']; Ec=(3250*math.sqrt(fck)+14000)*1e3; EI=Ec*math.pi*.6**4/64; k=r['bg']*20000*.6; lam=(k/(4*EI))**.25
        assert near(p0['EI'],EI) and near(p0['lam'],lam)
        Hm=max(x['H'] for x in r['rows'] if x['eq']); Mexp=Hm/(2*lam)+250/2.5
        w=p0['w']; print(p0['w'],Mexp); assert near(w['Md'],w['M0']+(100 if any(x['n']==w['c'] and x['eq'] for x in r['rows']) else 0))
        Mmax=max(x['H']/(2*lam)+(100 if x['eq'] else 0) for x in r['rows'])
        assert w['Md']<=Mmax+1e-9 and p0['fit']
        assert near(p0['Vmax'],max(x['H']+(40 if x['eq'] else 0) for x in r['rows']))
        print('errs',errs); assert not errs
        # arayüz: donatı penceresi Temeller sekmesi telefonda
        pg2,e2=await setup(b,390)
        for i in range(40):
            if await ev(pg2,'!!OK'):break
            await pg2.wait_for_timeout(500)
        await ev(pg2,"""(()=>{insSample1(true);closeModal&&closeModal(false);doc.entities=doc.entities.filter(e=>!(e.st&&e.st.k==='temel'));S.str=S.str||{};S.str.temel={tip:'kazikli',ks:'60/15/4'};katSet(lowKat());strBulk('temel');doc.yuk=Object.assign(yukDoc(),{zs:'ZE'});kzSet({kh:20000});return 1;})()""")
        await pg2.wait_for_timeout(1500)
        await ev(pg2,"""(()=>{closeModal(false);showDonati();const b=[...document.querySelectorAll('#modal button')].find(x=>/^Temeller|^Foundations/.test(x.textContent.trim()));b&&b.click();return 1;})()""")
        await pg2.wait_for_timeout(1500)
        t=await ev(pg2,"(()=>{const m=document.querySelector('#modal');return {txt0:m.innerText.slice(0,300),cls:m.className,kh:!!m.querySelector('#kzKh'),txt:m.innerText.includes('Yöntem'),ow:m.scrollWidth-m.clientWidth}})()")
        print(t,e2); assert t['kh'] and t['txt'] and t['ow']<=2
        await ev(pg2,"document.querySelector('#kzKh').scrollIntoView()");await pg2.wait_for_timeout(300);await pg2.screenshot(path='/tmp/t150m.png')
        print('errs2',e2); assert not e2
asyncio.run(main())
