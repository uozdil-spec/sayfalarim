# t163: analiz penceresi genel durum (GEÇTİ/KALDI/EKSİK)
import asyncio, sys, json
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
async def main():
    W=int(sys.argv[1]) if len(sys.argv)>1 else 1360
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg, errs = await setup(b, W)
        # motor yüklenmeden örnek bina: çökmemeli, 'yükleniyor' demeli
        g=await ev(pg,"(()=>{const k=OK;OK=null;const C=[],o=toast;toast=m=>C.push(m);let er=null;try{insSample1(true);showBina();}catch(x){er=String(x)}toast=o;OK=k;return {er,C,n:doc.entities.length};})()")
        print('guard',g); assert g['er'] is None and len(g['C'])>=1, g
        for i in range(40):
            if await ev(pg,'!!OK'):break
            await pg.wait_for_timeout(500)
        r=await ev(pg,"""(()=>{insSample1(true);closeModal&&closeModal(false);const y=yukDoc(),o={};
          const run=()=>{const R=feSolve(anaModel(),y,{crack:!!y.crack});return solveStat(R);};
          o.base=run();
          const s0=y.ss,s1=y.s1;y.ss=0;y.s1=0;o.noSeis=run();y.ss=s0;y.s1=s1;
          y.ss3=y.ss*.5;y.s13=y.s1*.5;o.lam=run();
          showSolve();const m=document.querySelector('#modal');o.txt=m?m.innerText.slice(0,400):'';closeModal(false);
          // denge bozulursa KALDI (sahte sonuç)
          const R=feSolve(anaModel(),y,{});R.stat.applied+=10;o.bad=solveStat(R);return o;})()""")
        print(json.dumps(r,ensure_ascii=False,indent=1)[:2500])
        assert r['base']['st'] in ('eksik','gecti','kaldi')
        assert r['noSeis']['st']=='eksik' and any('deprem verisi' in m for k,m in r['noSeis']['it']), r['noSeis']
        assert r['bad']['st']=='kaldi', r['bad']
        assert ('GEÇTİ' in r['txt']) or ('EKSİK' in r['txt']) or ('KALDI' in r['txt']), r['txt']
        print('errs',errs); assert not errs, errs
        await b.close()
asyncio.run(main())
