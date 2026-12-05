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
        O="{cc:25,pe:8,all:false,sem:200,mom:'auto',dw:12,de:40,dt:7}"
        # 1) örnek bina: sehim/çatlak alanları
        r=await ev(pg,"""(()=>{insSample1(true);closeModal&&closeModal(false);const R=feSolve(anaModel(),yukDoc(),{crack:true});const S0=rcAllSlab(R,null,%s);const x=S0.find(q=>q.sh);
          return {n:S0.length,sh:x.sh,cr:x.cr,h:x.h,As:x.shortBot.As,req:x.shortBot.req,d:x.shortBot.d,s:x.shortBot.s,fck:x.m.fck,fctd:x.m.fctd,fyd:x.m.fyd,pd:x.pd,Msp:x.M.Msp,lsn:x.lsn,g:yukDoc().g,q:yukDoc().q,two:x.two,edges:x.edges.map(e=>({isLong:e.isLong,cont:e.cont,M:e.M,top:e.top&&{As:e.top.As,req:e.top.req,d:e.top.d}})),Msn:x.M.Msn}})()"""%O)
        print('sh',r['sh'],'cr',r['cr'])
        # çatlak elle: ω=1,3·(At·c)^(1/3)·0,7fyd·1e-5·(req/As if As>1.2req)
        a=r['h']*10-r['d'];At=2*a*r['s'];red=r['req']/r['As'] if r['As']>1.2*r['req'] else 1
        w=1.3*(At*20)**(1/3)*0.7*r['fyd']*1e-5*red; assert near(r['cr']['w'],w,1e-9),(r['cr']['w'],w)
        # sehim elle (kısa şerit, Ie ortalaması)
        fck=r['fck'];Ec=3250*math.sqrt(fck)+14000;n=2e5/Ec;h=r['h']*10;bb=1000;Ic=bb*h**3/12;Mcr=2.5*r['fctd']*Ic/(h/2)/1e6
        def Icr(As,d):
            nA=n*As;x=(-nA+math.sqrt(nA*nA+2*bb*nA*d))/bb;return bb*x**3/3+nA*(d-x)**2
        def Ie(M,As,d):
            if M<=Mcr: return Ic
            k=(Mcr/M)**3;return min(Ic,k*Ic+(1-k)*Icr(As,d))
        L2=[e for e in r['edges'] if e['isLong']];ms=[(e['M'] or r['Msn']) if e['cont'] else 0 for e in L2];Ma=ms[0] if ms else 0;Mb=ms[1] if len(ms)>1 else 0
        tops=[e['top'] for e in L2 if e['cont'] and e['top']];Ast=sum((t['As'] or t['req']) for t in tops)/len(tops) if tops else 0;dt=tops[0]['d'] if tops else h-30
        l=r['lsn']*1000
        def dl(s):
            Ms=r['Msp']*s;Mn=(Ma+Mb)/2*s;Isp=Ie(Ms,r['As'],r['d']);I=(Isp+Ie(Mn,Ast,dt))/2 if Mn>0 and Ast>0 else Isp
            return max(0,5*l*l/(48*Ec*I)*(Ms-.1*(Ma+Mb)*s)*1e6)
        g=r['h']/100*25+r['g'];q=r['q'];di=dl((g+q)/r['pd']);dg=dl(g/r['pd']);dq=di-dg;dlt=2*dg+dq
        print('defl',dq,dlt,r['sh']['dq'],r['sh']['dlt']);assert near(r['sh']['dlt'],dlt,1e-9) and near(r['sh']['dq'],dq,1e-9)
        # 2) 0,8 kuralı: bir döşemeyi 30 cm yap
        r=await ev(pg,"""(()=>{const ds=doc.entities.filter(e=>e.st&&e.st.k==='doseme'&&e.st.zt==null&&e.kat===doc.bld.k[0].id);ds[0].st.b=30;const R=feSolve(anaModel(),yukDoc(),{crack:true});const S0=rcAllSlab(R,null,%s);
          const out=[];for(const x of S0)for(const e of x.edges)if(e.bal){const nb=S0.find(q=>q.e.id===e.nb);let best=null,bd=1e18;for(const e2 of nb.edges){const dd=Math.hypot(e2.mid[0]-e.mid[0],e2.mid[1]-e.mid[1]);if(dd<bd){bd=dd;best=e2;}}
            out.push({M:e.M,M0:e.M0,hA:x.h,hB:nb.h,lA:e.isLong?x.lsn:x.Lln,lB:best.isLong?nb.lsn:nb.Lln});}ds[0].st.b=15;return out;})()"""%O)
        print('bal',r[:2]); assert len(r)>0
        for x in r:
            mine,th=x['M0'];kM=x['hA']**3/x['lA'];kT=x['hB']**3/x['lB'];big=max(mine,th);sm=min(mine,th);assert sm<0.8*big
            kb,ks=(kM,kT) if mine>=th else (kT,kM);f=2/3*(big-sm);exp=max(big-f*kb/(kb+ks),sm+f*ks/(kb+ks));assert near(x['M'],exp,1e-9),(x,exp)
        # 3) konsol: dış kenara 1,5 m çıkma döşemesi
        r=await ev(pg,"""(()=>{const k0=doc.bld.k[1].id,ds=doc.entities.filter(e=>e.st&&e.st.k==='doseme'&&e.st.zt==null&&e.kat===k0);let s=ds[0],y0=1e18;for(const e of ds){const ym=Math.min(...e.st.P.map(p=>p[1]));if(ym<y0){y0=ym;s=e;}}
          const P=s.st.P,xs=P.map(p=>p[0]),x0=Math.min(...xs),x1=Math.max(...xs),D=stCm(150);const c=JSON.parse(JSON.stringify(s));c.id=Math.max(...doc.entities.map(e=>e.id))+1;c.ad='KON';c.st.P=[[x0,y0-D],[x1,y0-D],[x1,y0],[x0,y0]];if(c.pts)c.pts=c.st.P.map(p=>[p[0],p[1]]);delete c.br;doc.entities.push(c);
          const M=anaModel(),R=feSolve(M,yukDoc(),{crack:true});const S0=rcAllSlab(R,null,%s),k=S0.find(q=>q.ad==='KON');
          const Q=rcQty(R,%s);let applied=0;for(const L of M.LD){const f=M.F.find(z=>z.id===L.f),A=M.J[f.i-1],B=M.J[f.j-1],Lm=Math.hypot(B.x-A.x,B.y-A.y,B.z-A.z);if(L.pat==='G')applied+=Lm*(L.rb-L.ra)*(L.wa+L.wb)/2;}
          return {kons:!!k.kons,lkn:k.lkn,Md:k.M.Msn,pd:k.pd,bw:k.info.bwid,top:k.kons&&k.kons.top,lost:M.lost,applied,WG:M.W.G,sh:k.sh,kg:Q.kgD,w:k.w}})()"""%(O,O))
        print('kons',r)
        assert r['kons'] and near(r['lkn'],1.5-r['bw']/2,1e-9) and near(r['Md'],r['pd']*r['lkn']**2/2,1e-9) and r['lost']==0
        # yük dengesi: duvarsız döşeme G toplamı = modele aktarılan; konsol eklenince fark = g·A
        r2=await ev(pg,"""(()=>{const y0=doc.yuk;doc.yuk=Object.assign({},yukDoc(),{duv:{}});const M=anaModel();let a=0;for(const L of M.LD){const f=M.F.find(z=>z.id===L.f),A=M.J[f.i-1],B=M.J[f.j-1],Lm=Math.hypot(B.x-A.x,B.y-A.y,B.z-A.z);if(L.pat==='G')a+=Lm*(L.rb-L.ra)*(L.wa+L.wb)/2;}doc.yuk=y0;return {a,WG:M.W.G,lost:M.lost}})()""")
        print('denge',r2); assert near(r2['a'],r2['WG'],1e-9) and r2['lost']==0
        # 4) asmolen
        r=await ev(pg,"""(()=>{const k0=doc.bld.k[1].id,s=doc.entities.find(e=>e.st&&e.st.k==='doseme'&&e.st.zt==null&&e.kat===k0&&e.ad!=='KON');s.st.tip='asmolen';s.st.b=32;const R=feSolve(anaModel(),yukDoc(),{crack:true});const A=rcAllRib(R,null,%s);const x=A[0];s.st.tip='kirisli';s.st.b=15;
          return {n:A.length,ln:x.ln,ax:x.ax,vol:x.vol,pd:x.pd,wr:x.wr,nc:x.nc,Mp:x.Mp,Mn:x.Mn,bot:x.bot,top:x.top,stir:x.stir,ok:x.ok,w:x.w,g:yukDoc().g,q:yukDoc().q,ls:x.ls,bwid:x.info.bwid,nRib:x.nRib,ll:x.ll,nTr:x.nTr}})()"""%O)
        print('rib',r)
        vol=.07+.12*(.32-.07)/.52; g=25*vol+r['g']; pd=1.4*g+1.6*r['q']; assert near(r['vol'],vol) and near(r['pd'],pd)
        wr=pd*.52; ln=r['ls']-r['bwid']; L2=wr*ln*ln; den={0:8,1:11,2:15}[r['nc']]; assert near(r['Mp'],L2/den) and r['ok']
        # 5) kirişsiz: 3x3 bina, zemin katta tüm döşemeler kirişsiz
        r=await ev(pg,"""(()=>{loadDoc(newDoc());S.ws='gen';wsSet('ins');binaBuild(Object.assign({},BINA0,{nk:2,nb:0,sys:'A11',tem:'tekil',ax:'5*3',ay:'5*3'}));closeModal(false);doc.yuk=Object.assign({},yukDoc(),{ss:1.2,s1:.35,zs:'ZC'});
          const k0=doc.bld.k[0].id;const ds=doc.entities.filter(e=>e.st&&e.st.k==='doseme'&&e.st.zt==null&&e.kat===k0);ds.forEach(e=>{e.st.tip='kirissiz';e.st.b=25;});
          const R=feSolve(anaModel(),yukDoc(),{crack:true});const F=rcAllFlat(R,null,%s),P=F.filter(x=>x.kind==='kirissiz'),Z=F.filter(x=>x.kind==='zim');const x=P.find(p=>p.dir.u.ends.every(s=>s.ed.cont))||P[0];
          return {np:P.length,nz:Z.length,D:x.dir.u,pd:x.pd,c:x.c,la:x.info.la,lb:x.info.lb,ok:x.ok,w:x.w,z:Z.map(z=>({typ:z.typ,Vpd:z.Vpd,Vpr:z.Vpr,A:z.A,up:z.up,g:z.g,d:z.d,ok:z.ok})),fctd:x.m.fctd,nd:ds.length}})()"""%O)
        D=r['D'];print('flat np',r['np'],'nz',r['nz'],'Mo',D['Mo'],'ok',r['ok'],r['w'][:3]); print('zim',r['z'][:3])
        ln=max(D['l1']-r['c'][0],.65*D['l1']); assert near(D['Mo'],r['pd']*D['l2']*ln*ln/8,1e-9)
        cs=min(D['l1'],D['l2'])/2; e0=D['ends'][0]; print('ends',[(s['c'],s['Mcs'],s['Mms']) for s in D['ends']])
        assert r['np']==r['nd'] and r['nz']>0
        zi=[z for z in r['z'] if z['typ']=='ic']
        if zi:
            z=zi[0];assert z['Vpr']>0 and near(z['Vpr'],z['g']*r['fctd']*1000*z['up']*z['d']/1000,1e-9)
        # 6) pencere: döşeme sekmesi, telefon + EN
        await ev(pg,"S.don=Object.assign({},RCDEF,{t:'doseme',all:true});showDonati()");await pg.wait_for_timeout(2500)
        txt=await ev(pg,"document.querySelector('#modal').innerText.slice(0,400)");print(txt[:300])
        await ev(pg,"closeModal(false);S.don.t='metraj';showDonati()");await pg.wait_for_timeout(2500)
        pg2,e2=await setup(b,390)
        for i in range(40):
            if await ev(pg2,'!!OK'):break
            await pg2.wait_for_timeout(500)
        await ev(pg2,"S.lang='en';insSample1(true);closeModal&&closeModal(false);S.don=Object.assign({},RCDEF,{t:'doseme'});showDonati()");await pg2.wait_for_timeout(2500)
        ow=await ev(pg2,"(()=>{const m=document.querySelector('#modal');return [m.scrollWidth,m.clientWidth,m.innerText.slice(0,200)]})()");print('tel',ow[:2],ow[2][:120])
        print('errs',errs,e2); assert not errs and not e2
asyncio.run(main())
