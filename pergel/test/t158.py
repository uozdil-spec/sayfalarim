# t158: üç durumlu sonuç (istinat), radye boşluğu sessiz hata uyarısı, mesh yedeği uyarısı
import asyncio, sys
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg, errs = await setup(b, 1360)
        for i in range(40):
            if await ev(pg,'!!OK'):break
            await pg.wait_for_timeout(500)
        # 1) istinat durumu
        r=await ev(pg,"""(()=>{insSample1(true);closeModal&&closeModal(false);doc.entities=[];S.ar=S.ar||{};
          const run=(o,z,seis)=>{S.ar.istinat=o;istSetD(z);const R=istCalc(istSet(),istDoc());return {st:R.st,ok:R.ok,eks:R.eks};};
          const T={tip:'T',H:4,tu:.25,ta:.4,b1:.8,b2:1.6,hf:.4,dd:0,sd:1};
          const Z={g:18,phi:30,qt:300,q:0,beta:0,r:1,tb:.6,gd:1.3};
          const Y=yukDoc();const ss0=Y.ss,s10=Y.s1;Y.ss=0;Y.s1=0;const a=run(T,Z);
          const Zno=Object.assign({},Z,{qt:0});const b2=run(T,Zno);
          const ag=run(Object.assign({},T,{tip:'ag'}),Z);
          Y.ss=ss0;Y.s1=s10;const sk=run(T,Z);const k=run({tip:'T',H:8,tu:.25,ta:.4,b1:.1,b2:.3,hf:.4,dd:0,sd:1},Z);
          Y.ss=0;Y.s1=0;S.ar.istinat=T;istSetD(Z);showIst();Y.ss=ss0;Y.s1=s10;const txt=document.querySelector('#modal')?document.querySelector('#modal').innerText:'';
          return {a,b2,ag,k,sk,txt:txt.slice(-420)};})()""")
        print(r)
        assert r['a']['ok'] is True and r['a']['st']=='eksik' and any('TBDY 16.13' in x for x in r['a']['eks']) and any('deprem' in x for x in r['a']['eks']), r['a']
        assert r['sk']['st']=='kaldi', r['sk']   # depremli durum çözülemeyen duvar KALDI sayılmalı
        assert r['b2']['st']=='eksik' and any('qt' in x for x in r['b2']['eks']), r['b2']
        assert r['ag']['st']=='eksik' and any('gövde' in x for x in r['ag']['eks']), r['ag']
        assert r['k']['ok'] is False and r['k']['st']=='kaldi', r['k']
        assert 'EKSİK' in r['txt'] and 'GEÇTİ' not in r['txt'], r['txt']
        # 2) boşluk kesilemezse uyarı
        r=await ev(pg,"""(()=>{const C=[],o=toast;toast=(m)=>C.push(m);
          const e={t:'extrude',l:doc.layers[0]&&doc.layers[0].id,pts:[[0,0],[4,0],[4,4],[0,4]],z:0,h:1,holes:[[[1,1],[2,1],[3,1]]]};
          const h=occShape(e);const e2={t:'extrude',pts:[[0,0],[4,0],[4,4],[0,4]],z:0,h:1,holes:[[[1,1],[2,1],[2,2],[1,2]]]};const h2=occShape(e2);
          toast=o;return {C,shape:!!h,vol:h?OK.getVolume(h):null,vol2:h2?OK.getVolume(h2):null};})()""")
        print(r)
        assert len(r['C'])==1 and 'boşluk' in r['C'][0].lower(), r
        assert abs(r['vol2']-15)<1e-9, r   # geçerli boşluk: 16-1 = 15, uyarı yok
        # 3) OpenCascade yokken mesh yedeği: yaklaşık uyarısı
        r=await ev(pg,"""(()=>{const C=[],o=toast;toast=(m)=>C.push(m);const keep=OK;OK=null;
          const A={t:'box',p:[0,0,0],sx:2,sy:2,sz:2,l:doc.layers[0]&&doc.layers[0].id},B={t:'box',p:[1,0,0],sx:2,sy:2,sz:2,l:A.l};
          addEnt(A);addEnt(B);let en=null;try{en=boolRun('u',A,[B]);}catch(er){}OK=keep;window.__C=C;window.__o=o;return {en:!!en};})()""")
        print(r)
        await pg.wait_for_timeout(3800)
        r2=await ev(pg,"(()=>{toast=window.__o;return window.__C;})()")
        print(r2)
        assert r['en'] and any('YAKLAŞIK' in m for m in r2), r2
        print('errs',errs)
        assert not errs, errs
        await b.close()
asyncio.run(main())
