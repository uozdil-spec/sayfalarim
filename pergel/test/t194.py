# t194 — Yığma kural denetimi (Denetim aracı): sihirbaz binası temiz; bozulan yerler yakalanır; elle çizilen taşıyıcı duvar
import asyncio, sys
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
ok=True
def chk(ad,c,info=''):
    global ok;ok&=bool(c);print(('GEÇTİ' if c else 'KALDI'),ad,info)
W="yigmaCheck(null).map(r=>(r[0].ad||'')+': '+r[1])"
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg,errs=await setup(b,1360)
        for i in range(60):
            if await ev(pg,'!!OK'):break
            await pg.wait_for_timeout(500)
        base="Object.assign({},BINA0,{nk:2,nb:0,hz:3,hn:3,dx:'3*5',dy:'2*4.5',dos:'12',bc:'C25',ss:'1.0',s1:'0.3',zs:'ZC',bks:3,duv:true,pf:false,mer:false})"
        for sy,m in (('E22','ytugla'),('E21','ygaz'),('E11','ybeton')):
            await ev(pg,f"binaBuild(Object.assign({base},{{sys:'{sy}',ymal:'{m}',yt:''}}));closeModal(false);true")
            w=await ev(pg,W)
            chk(f'{sy}: sihirbaz binasında yığma uyarısı yok',not w,w[:4])
        # E21 binasını boz
        await ev(pg,f"binaBuild(Object.assign({base},{{sys:'E21',ymal:'ygaz',yt:''}}));closeModal(false);true")
        r=await ev(pg,"""(()=>{const E=doc.entities,K=bldDoc().k.find(k=>k.kot===0);katSet(K.id);
          /* 1) bir lentoyu sil  2) bir pencereyi köşeye kaydır  3) 3,5 m boşluk  4) kapı yanındaki düşey hatılı sil */
          S.lenAuto=false;const lns=E.filter(e=>e.ar&&e.ar.k==='lento'&&e.kat===K.id);const L0=lns[0],w0=byId(L0.ar.wid);doc.entities=doc.entities.filter(e=>e!==L0);wallRebuild(w0);
          const w1=E.find(e=>e.ar&&e.ar.k==='duvar'&&e.kat===K.id&&e!==w0&&(e.ar.ac||[]).some(o=>o.k==='pencere'));const o1=w1.ar.ac.find(o=>o.k==='pencere');o1.s=stCm(o1.w)/2+stCm(50);wallRebuild(w1);
          const w2=E.find(e=>e.ar&&e.ar.k==='duvar'&&e.kat===K.id&&e!==w0&&e!==w1&&(e.ar.ac||[]).some(o=>o.k==='pencere'));const o2=w2.ar.ac.find(o=>o.k==='pencere');o2.w=350;wallRebuild(w2);
          const dh=E.filter(e=>e.st&&e.st.tip==='hatil'&&e.st.k==='kolon'&&e.kat===K.id&&/DH\\d9/.test(e.ad||''));doc.entities=doc.entities.filter(e=>!dh.includes(e));
          return [w0.ad,w1.ad,w2.ad,dh.length];})()""")
        w=await ev(pg,W);j=' | '.join(w)
        chk('lentosu silinen boşluk yakalanır',any(r[0] in x and 'lento yok' in x for x in w),r)
        chk('köşeye 0,5 m pencere yakalanır (≥ 1,5 m)',any(r[1] in x and 'köşeye' in x for x in w))
        chk('3,5 m boşluk yakalanır (≤ 3 m) ve toplam > 0,40 ln',any(r[2] in x and '3.5 m > 3' in x.replace(',','.') for x in w) and any(r[2] in x and '0,40' in x for x in w),[x for x in w if r[2] in x])
        chk('kapı yanındaki düşey hatıl silinince yakalanır (11.5.5-b)',r[3]>=1 and any('11.5.5-b' in x for x in w),r[3])
        # 7,5 m açıklık: E22'de > 5,5 m; E21'de hatıllarla ≤ 16 m
        await ev(pg,f"binaBuild(Object.assign({base},{{sys:'E22',dx:'7.5',dy:'4',ymal:'ytugla'}}));closeModal(false);true")
        w=await ev(pg,W)
        chk('E22: 7,5 m duvar > 5,5 m yakalanır',any('Şekil 11.2' in x and '7.5' in x.replace(',','.') for x in w),w[:3])
        await ev(pg,f"binaBuild(Object.assign({base},{{sys:'E21',dx:'7.5',dy:'4',ymal:'ygaz'}}));closeModal(false);true")
        w=await ev(pg,W)
        chk('E21: 7,5 m duvar düşey hatıllarla izinli (≤ 16 m)',not any('Şekil 11.2' in x for x in w),w[:3])
        # elle çizim: boş inşaat çizimi, 19 cm taşıyıcı tuğla, hatıl yok
        r=await ev(pg,"""(()=>{loadDoc(newDoc());wsSet('ins');closeModal(false);const k=1/um(),B=bldDoc();B.k=[{id:1,ad:'Zemin',kot:0,h:3}];B.nk=2;B.ak=1;katSet(1);
          const C=[[0,0],[5,0],[5,4],[0,4]].map(q=>[q[0]*k,q[1]*k]),ws=[];for(let i=0;i<4;i++){const e=wallMake(C[i],C[(i+1)%4],{tip:'ytugla',t:19});if(e)ws.push(e);}commit(ws);
          return ws.map(e=>!!e.ar.tas);})()""")
        w=await ev(pg,W);j=' | '.join(w)
        chk('elle çizilen taşıyıcı tuğla duvar taşıyıcı sayılır',r==[True]*4,r)
        chk('elle: sistem yok notu, 19 < 24 cm, narinlik, yatay hatıl yok',all(x in j for x in ['E22','Tablo 11.4','narinlik','yatay hatıl']),j[:300])
        # Denetim penceresi açılır ve satırlar görünür
        n=await ev(pg,"showCheck();document.querySelectorAll('#modal .ckR').length")
        chk('Denetim penceresinde yığma satırları',n>=4,n)
        await ev(pg,"closeModal(false);true")
        chk('hata kaydı boş',not errs,errs[:3])
        await b.close()
    print('SONUÇ:', 'GEÇTİ' if ok else 'KALDI')
asyncio.run(main())
