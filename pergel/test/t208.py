# t208 — zımbalama kenar/köşe: Şekil 8.5 küçük çevre + Denk 8.22; iç kolon 8.24; bağımsız sayısal Wm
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
        m="{fctd:1}"
        R=lambda a,ex=0,ey=0:ev(pg,f"temPunch(500,10,.4,.4,200,{a},{m},{ex},{ey})")
        # iç kolon (a büyük): 8.24
        r=await R("[9,9,9,9]",.05,.02);bx=.6;g=1/(1+1.5*.07/bx)
        chk('iç kolon: up=2.4, γ Denk 8.24',abs(r['up']-2.4)<1e-9 and abs(r['g']-g)<1e-9,r)
        # kenar, serbest kenar x− 0.05 (<d/2): zorunlu U; box bx=.55, by=.6
        r=await R("[.05,9,9,9]",.0,.0)
        chk('kenar U: up=1.7, Vpd=N−q·bx·by',abs(r['up']-1.7)<1e-9 and abs(r['Vpd']-(500-10*.55*.6))<1e-9 and .9<r['g']<1,r)
        # bağımsız sayısal Wm, e=0.1 x yönü
        xl,xr,yb,yt=-.25,.3,-.3,.3;N=4000
        pts=[]
        for k in range(N):
            t=(k+.5)/N;pts+=[(xr,yb+(yt-yb)*t,(yt-yb)/N),(xl+(xr-xl)*t,yb,(xr-xl)/N),(xl+(xr-xl)*t,yt,(xr-xl)/N)]
        up=sum(w for _,_,w in pts);xg=sum(x*w for x,_,w in pts)/up;Wm=sum(abs(x-xg)*w for x,_,w in pts)
        eta=1/(1+math.sqrt(.6/.55));g=1/(1+eta*(.1+abs(xg))*up*.2/Wm)
        r=await R("[.05,9,9,9]",.1,0)
        chk('kenar: γ Denk 8.22 bağımsız Wm ile',abs(r['g']-g)<2e-4,(r['g'],g))
        # iki seçenek: a=0.12 (>d/2=.1): tam çevre up=2.4 vs U up=2*bx'+by... küçük olan seçilmeli
        r=await R("[.12,9,9,9]")
        bxU=.4+.12+.1;byU=.6;upU=byU+2*bxU;chk('iki seçenekten küçüğü',abs(r['up']-min(2.4,upU))<1e-9,(r['up'],upU))
        # köşe
        r=await R("[.05,9,.05,9]")
        chk('köşe: iki kenar U, up = bx+by',abs(r['up']-((.4+.05+.1)+(.4+.05+.1)))<1e-9,r)
        r=await R("[.05,9,9,9]",.1,0)
        r2=await ev(pg,"temPunch(500,10,.8,.2,200,[.05,9,9,9],{fctd:1},.1,0)")
        chk('η koşulu b2<0,7·b1 işaretlenir',r['v7'] is True and r2['v7'] is False,(r['v7'],r2['v7']))
        chk('hata kaydı boş',not errs,errs[:3])
        await b.close()
    print('SONUÇ:', 'GEÇTİ' if ok else 'KALDI')
asyncio.run(main())
