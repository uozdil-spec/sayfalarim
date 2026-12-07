# t193 — Yığma bina kurulumu (TBDY 2018 Bölüm 11): E22 / E21, duvar, yatay hatıl, düşey hatıl, lento, döşeme, sürekli temel; çakışma 0; kural uyarıları
import asyncio, sys, json
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
ok=True
def chk(ad,c,info=''):
    global ok;ok&=bool(c);print(('GEÇTİ' if c else 'KALDI'),ad,info)
SUM="""(()=>{const n=f=>doc.entities.filter(f).length,E=doc.entities;
 const cl=clashFind(true)||[];
 const W=E.filter(e=>e.ar&&e.ar.k==='duvar');
 const ln=E.filter(e=>e.ar&&e.ar.k==='lento');
 /* lento duvarın içinde ve duvarla ortak hacim 0 */
 let lnOv=0;for(const l of ln){const w=E.find(q=>q.id===l.ar.wid);if(!w){lnOv=99;continue;}try{lnOv+=OK.getVolume(OK.common(occShape(l),occShape(w)));}catch(_){}}
 const lnV=ln.map(e=>okVol(e)*Math.pow(um(),3));
 return {w:W.length,tas:W.filter(e=>e.ar.tas).length,t:[...new Set(W.map(e=>e.ar.t))],hat:n(e=>e.st&&e.st.k==='kiris'&&e.st.tip==='hatil'),dh:n(e=>e.st&&e.st.k==='kolon'&&e.st.tip==='hatil'),kol:n(e=>e.st&&e.st.k==='kolon'&&e.st.tip!=='hatil'),
  dos:n(e=>e.st&&e.st.k==='doseme'),tem:n(e=>e.st&&e.st.k==='temel'),ln:ln.length,lnV,lnOv,ac:W.reduce((a,e)=>a+(e.ar.ac||[]).length,0),clash:cl.length,sys:yukDoc().sys,
  names:[...new Set(E.filter(e=>e.ad).map(e=>e.ad.replace(/\\d+/g,'')))].sort()};})()"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg,errs=await setup(b,1360)
        for i in range(60):
            if await ev(pg,'!!OK'):break
            await pg.wait_for_timeout(500)
        base="Object.assign({},BINA0,{nk:2,nb:0,hz:3,hn:3,dx:'3*5',dy:'2*4.5',dos:'12',bc:'C25',ss:'1.0',s1:'0.3',zs:'ZC',bks:3,duv:true,pf:false,mer:false})"
        await ev(pg,f"binaBuild(Object.assign({base},{{sys:'E22',ymal:'ytugla',yt:''}}));closeModal(false);true")
        r=await ev(pg,SUM)
        # 2 kat × (4×3 + 3×4 = 17 aks parçası)
        chk('E22: 2 kat × 17 taşıyıcı duvar, 29 cm, 17×2 yatay hatıl, kolon yok',r['w']==34 and r['tas']==34 and r['t']==[29] and r['hat']==34 and r['kol']==0 and r['dh']==0,r)
        chk('E22: 6×2 döşeme, sürekli temel, sistem E22',r['dos']==12 and r['tem']>0 and r['sys']=='E22',(r['dos'],r['tem']))
        chk('E22: her boşlukta lento, lento duvarla çakışmıyor (ortak hacim 0)',r['ln']==r['ac'] and r['ac']>0 and r['lnOv']<1e-9,(r['ln'],r['ac'],r['lnOv']))
        # lento hacmi: (w + 2·0,20) × 0,29 × 0,20
        lv=[round(v,5) for v in r['lnV']]
        exp={round((1.2+.4)*.29*.2,5),round((1.0+.4)*.29*.2,5)}
        chk('E22: lento hacmi (w+0,40)·t·0,20 elle aynı',set(lv)<=exp,(set(lv),exp))
        chk('E22: Denetim çakışma 0',r['clash']==0,r['clash'])
        # duvar hacmi: brüt boy × t × (h - hatıl - döşeme) - boşluklar; kesin katı OCC ortak hacim ile duvar–hatıl–döşeme çakışması 0
        ov=await ev(pg,"""(()=>{const E=doc.entities,W=E.filter(e=>e.ar&&e.ar.k==='duvar'),S=E.filter(e=>e.st&&(e.st.k==='kiris'||e.st.k==='doseme'||e.st.k==='temel'||e.st.k==='kolon'));let v=0;
          for(const w of W)for(const q of S){if(q.kat!==w.kat&&!(q.st.k==='temel'))continue;try{const c=OK.common(occShape(w),occShape(q));v+=OK.getVolume(c);}catch(_){}}return v*Math.pow(um(),3);})()""")
        chk('E22: duvar ile hatıl/döşeme/temel ortak hacmi 0 (üst üste binme yok)',ov<1e-6,ov)
        z=await ev(pg,"""(()=>{const E=doc.entities,K=bldDoc().k.find(k=>k.kot===0),w=E.find(e=>e.ar&&e.ar.k==='duvar'&&e.kat===K.id),h=E.find(e=>e.st&&e.st.tip==='hatil'&&e.kat===K.id),bw=occBB(w),bh=occBB(h);return [bw.z[1]*um(),bh.z[0]*um(),bh.z[1]*um()];})()""")
        chk('E22: duvar üstü = hatıl altı = 3,00 − 0,42 (hatıl 30 + döşeme 12)',abs(z[0]-2.58)<1e-6 and abs(z[1]-2.58)<1e-6 and abs(z[2]-3.0)<1e-6,z)
        al=await ev(pg,"(()=>{const E=doc.entities.filter(e=>(e.ar&&e.ar.k==='duvar')||(e.st&&e.st.tip==='hatil'));let bad=0;for(const e of E){const b=occBB(e);if(!b)continue;if(b.P[0][0]<-1e-6||b.P[0][1]<-1e-6||b.P[2][0]>15/um()+1e-6||b.P[2][1]>9/um()+1e-6)bad++;}return bad;})()")
        chk('E22: dış akslarda duvar/hatıl aksı geçmiyor',al==0,al)
        await ev(pg,f"binaBuild(Object.assign({base},{{sys:'E21',ymal:'ygaz',yt:''}}));closeModal(false);true")
        r=await ev(pg,SUM)
        chk('E21: düşey hatıl düğümlerde (12) + kapı iki yanı (2), 4 m aralık 5 m açıklıkta ara hatıl (açıklık başına 1)',r['dh']>=2*12+2 and r['t']==[25],(r['dh'],r['t']))
        chk('E21: çakışma 0',r['clash']==0,r['clash'])
        chk('E21: adlar YD/YH/DH/LN',all(x in r['names'] for x in ['YD','YH','DH','LN']),r['names'])
        # kural uyarıları
        w=await ev(pg,"binaInfo(Object.assign({},BINA0,{sys:'E22',nk:3,hz:3,hn:3,dx:'6.5',dy:'4',dos:'8',yt:'19',ymal:'ytugla',bc:'C20'})).w.join(' | ')")
        chk('Kurallar: 3 kat BYS, 19 cm < 24, narinlik, 6,5 m > 5,5, döşeme 8 < 10, C20',all(x in w for x in ['BYS','Tablo 11.4','Narinlik','Şekil 11.2','100 mm','C25']),w[:400])
        w2=await ev(pg,"binaInfo(Object.assign({},BINA0,{sys:'E11',nk:3,hz:3,hn:3,dx:'6.5',dy:'4',dos:'12',yt:'25',ymal:'ytugla',bc:'C25'})).w.join(' | ')")
        chk('Kurallar: E11 3 kat izinli, 6,5 m ≤ 5,5·1,2',w2=='' ,w2)
        chk('hata kaydı boş',not errs,errs[:3])
        await b.close()
    print('SONUÇ:', 'GEÇTİ' if ok else 'KALDI')
asyncio.run(main())
