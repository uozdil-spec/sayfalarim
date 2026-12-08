# t198 — Yeni bina kolay aks girişi: açıklık sayısı × boy, farklı açıklık listesi, aks adları, önizleme, gelişmiş yazımla eşleşme, kurulan aks ağı
import asyncio, sys
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
ok=True
def chk(ad,c,info=''):
    global ok;ok&=bool(c);print(('GEÇTİ' if c else 'KALDI'),ad,info)
async def setv(pg,sel,v,evn='input'):
    await ev(pg,f"(()=>{{const x=document.querySelector({sel!r});x.value={v!r};x.dispatchEvent(new Event('{evn}',{{bubbles:true}}));}})()")
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        for w in (1360,390):
            pg,errs=await setup(b,w)
            for i in range(60):
                if await ev(pg,'!!OK'):break
                await pg.wait_for_timeout(500)
            await ev(pg,"closeModal(false);S.bina=null;showBina();true")
            r=await ev(pg,"[...document.querySelectorAll('.axD .axN')].map(x=>x.value).concat([...document.querySelectorAll('.axD .axL')].map(x=>x.value))")
            chk(f'{w}: varsayılan 3*5 / 2*4.5 kutulara açılır (3 × 5, 2 × 4,5)',r[0]=='3' and r[1]=='2' and r[2] in('5',) and r[3] in ('4,5','4.5'),r)
            await setv(pg,'.axD[data-d="x"] .axN','4');await setv(pg,'.axD[data-d="x"] .axL','5,5')
            chk(f'{w}: 4 açıklık × 5,5 → gelişmiş yazım 4*5.5',await ev(pg,"$('#bnDx').value")=='4*5.5',await ev(pg,"$('#bnDx').value"))
            await ev(pg,"(()=>{const c=document.querySelector('.axD[data-d=\"x\"] .axF');c.checked=true;c.dispatchEvent(new Event('change',{bubbles:true}));})()")
            n=await ev(pg,"document.querySelectorAll('.axD[data-d=\"x\"] .axList .axI').length")
            await setv(pg,'.axD[data-d="x"] .axList input[data-i="1"]','4')
            chk(f'{w}: Açıklıklar farklı → 4 satır, 2. satır 4 → 5.5 4 5.5 5.5',n==4 and await ev(pg,"$('#bnDx').value")=='5.5 4 5.5 5.5',(n,await ev(pg,"$('#bnDx').value")))
            await ev(pg,"document.querySelector('.axD[data-d=\"x\"] .axList .axA').click();true")
            await ev(pg,"document.querySelector('.axD[data-d=\"x\"] .axList .axX[data-i=\"0\"]').click();true")
            chk(f'{w}: + Açıklık ekle / × sil',await ev(pg,"$('#bnDx').value")=='4 5.5 5.5 5.5',await ev(pg,"$('#bnDx').value"))
            lab=await ev(pg,"[...document.querySelectorAll('.axD[data-d=\"x\"] .axList .axI span')].map(x=>x.textContent)")
            chk(f'{w}: satır etiketleri 1–2, 2–3 …',lab[:2]==['1–2','2–3'],lab)
            # aks adları: X harf → Y otomatik sayı
            await setv(pg,'.axD[data-d="x"] .axK','a','change')
            r=await ev(pg,"[$('#bnNx').value,$('#bnNy').value,[...document.querySelectorAll('#bnAxP text')].map(t=>t.textContent).slice(0,8)]")
            chk(f'{w}: X adları harf → Y sayı; önizlemede A B C … ve 1 2 3',r[0]=='A' and r[1]=='1' and 'A' in r[2] and 'B' in r[2],r)
            # gelişmiş yazım → kutular
            await ev(pg,"document.querySelector('.axAdv').open=true;true")
            await pg.fill('#bnDy','3*4')
            r=await ev(pg,"[document.querySelector('.axD[data-d=\"y\"] .axN').value,document.querySelector('.axD[data-d=\"y\"] .axL').value,document.querySelector('.axD[data-d=\"y\"] .axF').checked]")
            chk(f'{w}: yazılan 3*4 kutulara yansır',r[0]=='3' and r[1]=='4' and r[2]==False,r)
            if w==390:
                await ev(pg,"document.querySelector('.axD').scrollIntoView();true");await pg.screenshot(path='/home/claude/work/ax390.png')
            ov=await ev(pg,"[...document.querySelectorAll('.axD input,.axD select,#bnAxP')].filter(x=>{const r=x.getBoundingClientRect(),m=document.querySelector('#modal .mbody,#modal .box,#modal')?.getBoundingClientRect();return r.right>innerWidth+1;}).length")
            chk(f'{w}: taşma yok',ov==0,ov)
            # kur: aks ağı doğru
            await ev(pg,"(()=>{const m=$('#bnMer');if(m){m.checked=false;m.dispatchEvent(new Event('change',{bubbles:true}));}})()");await ev(pg,"(()=>{const bs=[...document.querySelectorAll('#modal button')];const k=bs.find(b=>/Binayı kur|Build/.test(b.textContent));k&&k.click();})()")
            await pg.wait_for_timeout(1500);await ev(pg,"closeModal(false);true");await pg.wait_for_timeout(300);await ev(pg,"closeModal(false);true")
            r=await ev(pg,"(()=>{const g=doc.entities.find(e=>e.t==='axg');if(!g)return null;const {X,Y}=axPos(g);return [g.nx,g.ny,X.map(v=>+(v*um()).toFixed(3)),Y.map(v=>+(v*um()).toFixed(3))];})()")
            chk(f'{w}: kurulan aks ağı: X A–E 4 5,5 5,5 5,5, Y 1–4 3×4',r and r[0]=='A' and r[1]=='1' and r[2]==[0,4,9.5,15,20.5] and r[3]==[0,4,8,12],r)
            chk(f'{w}: hata kaydı boş',not errs,errs[:3])
            await pg.close()
        await b.close()
    print('SONUÇ:', 'GEÇTİ' if ok else 'KALDI')
asyncio.run(main())
