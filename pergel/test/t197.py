# t197 — Yığma bina aracı + Betonarme|Yığma seçimi görünür ve çalışır (1360, 390)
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
        for w in (1360,390):
            pg,errs=await setup(b,w)
            for i in range(60):
                if await ev(pg,'!!OK'):break
                await pg.wait_for_timeout(500)
            await ev(pg,"closeModal(false);wsSet('ins');true");await pg.wait_for_timeout(600);await ev(pg,"closeModal(false);true")
            vis=await ev(pg,"(()=>{const b=document.querySelector('[data-tool=\"yigmabina\"]');return !!b&&b.offsetParent!==null;})()")
            chk(f'{w}: İnşaat araçlarında Yığma bina düğmesi görünür',vis)
            await ev(pg,"setTool('yigmabina');true");await pg.wait_for_timeout(300)
            r=await ev(pg,"[$('#bnSys').value,$('#bnYg').hidden,[...document.querySelectorAll('#bnTur button')].map(b=>b.classList.contains('pri'))]")
            chk(f'{w}: araç pencereyi yığma (E22) ile açar, yığma kutuları görünür, Yığma düğmesi seçili',r[0]=='E22' and r[1]==False and r[2]==[False,True],r)
            await ev(pg,"document.querySelector('#bnTur [data-t=\"b\"]').click();true");await pg.wait_for_timeout(200)
            r=await ev(pg,"[$('#bnSys').value,$('#bnYg').hidden,[...document.querySelectorAll('#bnTur button')].map(b=>b.classList.contains('pri'))]")
            chk(f'{w}: Betonarme düğmesi betonarme sisteme döner, yığma kutuları gizlenir',not r[0].startswith('E') and r[1]==True and r[2]==[True,False],r)
            await ev(pg,"document.querySelector('#bnTur [data-t=\"y\"]').click();true");await pg.wait_for_timeout(200)
            r=await ev(pg,"$('#bnSys').value")
            chk(f'{w}: Yığma düğmesi E22 seçer',r=='E22',r)
            if w==390: await pg.screenshot(path='/home/claude/work/yb390.png')
            chk(f'{w}: hata kaydı boş',not errs,errs[:3])
            await pg.close()
        await b.close()
    print('SONUÇ:', 'GEÇTİ' if ok else 'KALDI')
asyncio.run(main())
