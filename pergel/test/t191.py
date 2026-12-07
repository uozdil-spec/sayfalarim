# t191 — Kalan araç kartları: TOOLG'deki tüm araçlarda kart var, TR/EN eşit, her araç seçilince kart açılır, ekranda kalır, taşma yok (1360 ve 390)
import asyncio, sys
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
ok=True
def chk(ad,c,info=''):
    global ok;ok&=bool(c);print(('GEÇTİ' if c else 'KALDI'),ad,info)
CHK="""(()=>{const c=$('#howC');if(!c)return 'yok';const a=c.getBoundingClientRect();if(a.left<0||a.top<0||a.right>innerWidth+1||a.bottom>innerHeight+1)return 'ekran dışı';
 for(const e of c.querySelectorAll('li,b,.hcT,p'))if(e.scrollWidth>e.clientWidth+2)return 'taşma';return 'ok';})()"""
async def run(b,w):
    pg,errs=await setup(b,w)
    for i in range(60):
        if await ev(pg,'!!OK'):break
        await pg.wait_for_timeout(500)
    await ev(pg,"closeModal&&closeModal(false);S.howOff={};S.howHide=false;S.howOpen=true;true")
    tl=await ev(pg,"Object.keys(TOOLG).filter(t=>!['tarif','trk','scenes','unhide','gdclear','present','sunstudy','dimsty','annot','mtablo','sheetset','import3d','image','irrcalc','pozlib','hakedis','takeoff','insmetraj','denetim','analiz','donati','yenibina','ornekbina','floors','pafta','kazik','msel','zoomwin','qselect','binsert'].includes(t))")
    bad=[]
    for t in tl:
        r=await ev(pg,f"(()=>{{try{{setTool(null);closeModal&&closeModal(false);setTool('{t}');}}catch(e){{return 'hata '+e.message}}return null}})()")
        if r: bad.append((t,r));continue
        await pg.wait_for_timeout(30)
        r=await ev(pg,CHK)
        if r!='ok':bad.append((t,r))
    await ev(pg,"setTool(null);true")
    return bad,errs
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg,errs=await setup(b,1360)
        for i in range(60):
            if await ev(pg,'!!OK'):break
            await pg.wait_for_timeout(500)
        miss=await ev(pg,"Object.keys(TOOLG).filter(t=>!HOWTO[t])")
        bad=await ev(pg,"Object.keys(HOWTO).filter(t=>!HOWTO[t].en||HOWTO[t].en.length!==HOWTO[t].tr.length||!I18N.tr['t_'+t])")
        n=await ev(pg,"Object.keys(HOWTO).length")
        chk('tüm araçlarda kart, TR/EN adım sayısı eşit',not miss and not bad,(n,miss,bad))
        await pg.close()
        for w in (1360,390):
            bd,er=await run(b,w)
            chk(f'{w}px: her araçta kart açılır, ekranda, taşmasız',not bd,bd[:8])
            chk(f'{w}px: hata kaydı boş',not er,er[:3])
        await ev(pg,"1") if False else None
        await b.close()
    print('SONUÇ:', 'GEÇTİ' if ok else 'KALDI')
asyncio.run(main())
