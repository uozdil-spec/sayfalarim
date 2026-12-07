# t195 — Yığma hesabı (TBDY 11.2–11.4): fk Tablo 11.2 ara değer, rijitlik 11.2, NRd 11.3, VRd 11.5a/b elle; yük korunumu; kat kesmesi toplamı; öteleme
import asyncio, sys, math
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
ok=True
def chk(ad,c,info=''):
    global ok;ok&=bool(c);print(('GEÇTİ' if c else 'KALDI'),ad,info)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg,errs=await setup(b,1360)
        for i in range(60):
            if await ev(pg,'!!OK'):break
            await pg.wait_for_timeout(500)
        fk=await ev(pg,"[ygFk({fb:10,fm:5,grp:'I'},'ytugla').v,ygFk({fb:12.5,fm:15,grp:'II'},'ytugla').v,ygFk({fb:7,harc:'ince',grp:'I'},'ygaz').v,ygFvko({fm:5},'ytugla'),ygFvko({fm:10},'ygaz'),ygFvko({harc:'ince'},'ytas')]")
        e1=3.6+(5.3-3.6)*(5-2.5)/6.5; ii=lambda a,b,f:a+(b-a)*f
        e2=ii(ii(4.5,5.5,.5),ii(6.0,7.4,.5),.5); e3=ii(3.1,5.7,.4)
        chk('Tablo 11.2 ara değer (harç sınıfı + fb doğrusal)',abs(fk[0]-e1)<1e-9 and abs(fk[1]-e2)<1e-9 and abs(fk[2]-e3)<1e-9,(fk[:3],e1,e2,e3))
        chk('Tablo 11.3 fvko',fk[3]==.2 and fk[4]==.2 and fk[5] is None,fk[3:])
        base="Object.assign({},BINA0,{nb:0,hz:3,hn:3,dos:'12',bc:'C25',ss:'0.8',s1:'0.25',zs:'ZC',bks:3,duv:true,pf:false,mer:false,ymal:'ytugla',yt:''})"
        await ev(pg,f"binaBuild(Object.assign({base},{{sys:'E22',nk:2,dx:'2*5',dy:'4.5'}}));closeModal(false);Object.assign(yukDoc().yg=yukDoc().yg||{{}},{{fb:10,fm:5,harc:'genel',grp:'I',gam:18}});true")
        R=await ev(pg,"""(()=>{const R=ygCalc();if(R.err)return {err:R.err};const P=R.kat.flatMap(k=>k.piers);
          /* yük korunumu: en alt kat parçalarına inen G = tüm katların döşeme+betonarme+duvar G */
          const Gtot=(()=>{const u3=Math.pow(um(),3),y=yukDoc();let g=0;for(const e of doc.entities){if(e.kat==null)continue;if(isTasW(e))g+=18*okVol(e)*u3;else if(e.st&&e.st.k==='doseme'&&e.st.zt==null){const Pm=e.st.P.map(p=>[p[0]*um(),p[1]*um()]),a=Math.abs(Pm.reduce((s,p,i)=>{const r=Pm[(i+1)%Pm.length];return s+p[0]*r[1]-r[0]*p[1];},0))/2;g+=25*okVol(e)*u3+(+y.g||1.5)*a;}else if((e.st&&e.st.k!=='doseme'&&e.st.k!=='temel'&&e.st.zt==null)||(e.ar&&e.ar.k==='lento'))g+=25*okVol(e)*u3;}return g;})();
          const low=R.kat[0].piers.reduce((a,p)=>a+p.G,0);
          const sumV=R.kat.map(k=>[0,1].map(d=>k.piers.filter(p=>p.dir===d).reduce((a,p)=>a+p.VE,0)));
          const pp=P.find(p=>p.VEd!=null);return {Gtot,low,sumV,Vk:R.Vk,Vt:R.Vt,Wt:R.Wt,T:R.T,E:R.E,fk:R.fk,fd:R.fd,fvko:R.fvko,gm:R.gm,
            p:{l:pp.l,t:pp.t,H:pp.H,k:pp.k,G:pp.G,Q:pp.Q,lam:pp.lam,NEd:pp.NEd,NRd:pp.NRd,VEd:pp.VEd,sh:pp.sh},dr:R.kat.map(k=>k.dir.map(d=>d.dr)),ok:R.ok,
            n:P.length,lam:[...new Set(P.map(p=>p.lam))]};})()""")
        if 'err' in R: chk('hesap çalıştı',False,R['err']);
        else:
            chk('yük korunumu: en alt kat duvar parçalarına inen G = tüm G (döşeme + hatıl + lento + duvar)',abs(R['low']-R['Gtot'])<1e-6*R['Gtot'],(R['low'],R['Gtot']))
            # kat kesmesi: burulmasız toplam ≥ V (burulma payı eklenir), simetrik binada X yönünde Σ = V + burulma; en az V
            chk('her kat ve doğrultuda Σ duvar kesmesi ≥ kat kesmesi',all(s>=R['Vk'][i]-1e-6 for i,k in enumerate(R['sumV']) for s in k),(R['sumV'],R['Vk']))
            p0=R['p'];E=R['E'];G=.4*E;I=p0['t']*p0['l']**3/12;A=p0['t']*p0['l']
            k=.5/(p0['H']**3/(12*E*I)+p0['H']/(1.2*G*A))
            chk('rijitlik Denk. 11.2 × 0,5 elle',abs(k-p0['k'])<1e-9*k,(k,p0['k']))
            r=p0['H']/p0['t'];lam=1 if r<=6 else .8 if r<=10 else .7
            NRd=lam*A*R['fd']*1e3
            chk('NRd = λ·A·fk/γm elle',abs(NRd-p0['NRd'])<1e-6 and p0['lam']==lam,(NRd,p0['NRd'],lam))
            chk('NEd = max(1,4G+1,6Q, G+Q)',abs(p0['NEd']-max(1.4*p0['G']+1.6*p0['Q'],p0['G']+p0['Q']))<1e-9)
            sh=p0['sh'];N=sh['N'];M=p0['VEd']*p0['H']/2;e=M/N;lc=max(0,min(p0['l'],3*(p0['l']/2-e)));sd=N/(p0['t']*lc)/1e3 if lc>0 else 0
            fvk=min(R['fvko']+.4*sd,.10*10);fvd=fvk/R['gm'];bb=min(1.5,max(1,p0['H']/p0['l']));fvdo=R['fvko']/R['gm']
            Va=fvd*1e3*p0['t']*lc;Vb=p0['l']*p0['t']*(1.5*fvdo*1e3/bb)*math.sqrt(1+N/(1.5*p0['l']*p0['t']*fvdo*1e3))
            chk('VRd = min(11.5a, 11.5b) elle (ℓc, σd, fvk ≤ 0,10fb, b sınırı)',abs(min(Va,Vb)-sh['Vr'])<1e-6*max(1,sh['Vr']),(min(Va,Vb),sh['Vr'],Va,Vb))
            # deprem: T ve Vt elle
            T=.07*6**.75
            chk('T = 0,07·HN^0,75 (HN = 6 m)',abs(R['T']-T)<1e-9,(R['T'],T))
            chk('öteleme oranları hesaplandı, 0,007 ile karşılaştırılıyor',all(x>0 for k in R['dr'] for x in k),R['dr'])
            print('bilgi',{k:R[k] for k in ['Wt','Vt','fk','ok','n']},R['lam'])
        # pencere: EKSİK veri
        await ev(pg,"yukDoc().yg={};true")
        e=await ev(pg,"(ygCalc().err||[]).join(' | ')")
        chk('veri yoksa EKSİK: fb, fm, γ',all(x in e for x in ['fb','fvko','γ']),e)
        n=await ev(pg,"Object.assign(yukDoc().yg,{fb:10,fm:5,gam:18});showSolve();document.querySelectorAll('#modal table tr').length")
        chk('Analiz et yığmada hesap penceresini açar, tablo dolu',n>5,n)
        await ev(pg,"closeModal(false);true")
        # kuşatılmış: hatıl katkısı > 0; donatılı: donatı katkısı
        for sy in ('E21','E11'):
            await ev(pg,f"binaBuild(Object.assign({base},{{sys:'{sy}',nk:2,dx:'2*5',dy:'4.5',ymal:'ygaz'}}));closeModal(false);yukDoc().yg={{fb:5,fm:10,harc:'ince',grp:'I',gam:8}};true")
            a=await ev(pg,"(()=>{const R=ygCalc();return R.err?R.err:R.kat.flatMap(k=>k.piers).filter(p=>p.sh&&p.sh.add>0).length;})()")
            chk(f'{sy}: kesme dayanımına hatıl/donatı katkısı eklenir',isinstance(a,int) and a>0,a)
        chk('hata kaydı boş',not errs,errs[:3])
        await b.close()
    print('SONUÇ:', 'GEÇTİ' if ok else 'KALDI')
asyncio.run(main())
