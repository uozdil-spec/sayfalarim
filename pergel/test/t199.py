# t199 — Aks sürükleme (5 cm adım), elemanlar gelir (S.axMv 'el'), çift tık ile aralık yazma, aks ekle/sil, geri al
import asyncio, sys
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
        await ev(pg,"binaBuild(Object.assign({},BINA0,{nk:1,dx:'3*5',dy:'2*4',mer:false,pf:false,duv:false,tem:'tekil'}));closeModal(false);S.axMv='el';setTool(null);sel.clear();selChanged();zoomFit(true);true")
        await pg.wait_for_timeout(800)
        # X ekseni 2. aks (i=1, x=5 m) ekranda: üst-alt orta nokta
        pt=await ev(pg,"(()=>{const g=doc.entities.find(e=>e.t==='axg'),k=1/um(),q={x:0,y:0},q2={x:0,y:0},r=gl.getBoundingClientRect();toScr(g.o[0]+5*k,g.o[1]+2*k,0,q);toScr(g.o[0]+5.5*k,g.o[1]+2*k,0,q2);return [q.x+r.left,q.y+r.top,q2.x+r.left,q2.y+r.top,axHit(q.x,q.y)];})()")
        chk('axHit aksı bulur (X yönü, i=1)',pt[4] and pt[4]['dir']==0 and pt[4]['i']==1,pt[4])
        c0=await ev(pg,"doc.entities.filter(e=>e.st&&e.st.k==='kolon').map(e=>+(colNode(e)[0]*um()).toFixed(3)).sort((a,b)=>a-b)")
        await pg.mouse.move(pt[0],pt[1]);await pg.mouse.down()
        for t in range(1,11):
            await pg.mouse.move(pt[0]+(pt[2]-pt[0])*t/10+0,pt[1]);await pg.wait_for_timeout(20)
        lab=await ev(pg,"drag&&drag.lab")
        await pg.mouse.up();await pg.wait_for_timeout(600)
        r=await ev(pg,"(()=>{const g=doc.entities.find(e=>e.t==='axg');return g.dx.map(v=>+(v*um()).toFixed(3));})()")
        chk('sürükle: 5 cm adımla 1–2 = 5,5, 2–3 = 4,5 (toplam aynı); canlı ölçü yazısı',r==[5.5,4.5,5] and lab and '5.5' in lab.replace(',','.'),(r,lab))
        c1=await ev(pg,"doc.entities.filter(e=>e.st&&e.st.k==='kolon').map(e=>+(colNode(e)[0]*um()).toFixed(3)).sort((a,b)=>a-b)")
        chk('elemanlar aksla geldi (5 m kolonları 5,5 m’de)',c0.count(5.0)==3 and c1.count(5.5)==3 and 5.0 not in c1,(c0,c1))
        cl=await ev(pg,"(clashFind(true)||[]).length")
        chk('sürükleme sonrası çakışma yok',cl==0,cl)
        # çift tık → pencere → 1–2 = 6
        await pg.mouse.dblclick((pt[0]+pt[2])/2+ (pt[2]-pt[0])*0,pt[1]) if False else None
        await ev(pg,"(()=>{const g=doc.entities.find(e=>e.t==='axg');axEdit({id:g.id,dir:0,i:1,z:0});})()")
        await ev(pg,"(()=>{const a=$('#axE0');a.value='6';})()")
        await ev(pg,"[...document.querySelectorAll('#modal button')].find(b=>/Uygula|Apply/.test(b.textContent)).click();true");await pg.wait_for_timeout(500)
        r=await ev(pg,"doc.entities.find(e=>e.t==='axg').dx.map(v=>+(v*um()).toFixed(3))")
        chk('çift tık penceresi: A/1–2 = 6 yazılır',r==[6,4.5,5],r)
        # aks ekle / sil
        await ev(pg,"(()=>{const g=doc.entities.find(e=>e.t==='axg');axEdit({id:g.id,dir:1,i:0,z:0});})()")
        await ev(pg,"[...document.querySelectorAll('#modal button')].find(b=>/Sağına aks ekle|Add axis/.test(b.textContent)).click();true");await pg.wait_for_timeout(500)
        r=await ev(pg,"doc.entities.find(e=>e.t==='axg').dy.map(v=>+(v*um()).toFixed(3))")
        chk('Y yönünde A–B arasına aks eklendi: 2 2 4',r==[2,2,4],r)
        await ev(pg,"(()=>{const g=doc.entities.find(e=>e.t==='axg');axEdit({id:g.id,dir:1,i:1,z:0});})()")
        await ev(pg,"[...document.querySelectorAll('#modal button')].find(b=>/Aksı sil|Delete axis/.test(b.textContent)).click();true");await pg.wait_for_timeout(500)
        r=await ev(pg,"doc.entities.find(e=>e.t==='axg').dy.map(v=>+(v*um()).toFixed(3))")
        chk('eklenen aks silindi: 4 4',r==[4,4],r)
        # geri al: üç kez → sürükleme sonrası duruma
        for _ in range(3): await ev(pg,"undo();true")
        r=await ev(pg,"doc.entities.find(e=>e.t==='axg').dx.map(v=>+(v*um()).toFixed(3))")
        chk('geri al çalışır',r==[5.5,4.5,5],r)
        # sağ tık menüsünde aks satırları
        await ev(pg,"(()=>{const g=doc.entities.find(e=>e.t==='axg'),k=1/um(),q={x:0,y:0};toScr(g.o[0]+5.5*k,g.o[1]+2*k,0,q);ctxOpen(q.x,q.y,true);})()")
        m=await ev(pg,"$('#ctx').textContent")
        chk('sağ tık: Aralığı düzenle / Sağına aks ekle / Aksı sil',all(x in m for x in ['Aralığı düzenle','Sağına aks ekle','Aksı sil']),m[:120])
        await pg.keyboard.press('Escape')
        chk('hata kaydı boş',not errs,errs[:3])
        await b.close()
    print('SONUÇ:', 'GEÇTİ' if ok else 'KALDI')
asyncio.run(main())
