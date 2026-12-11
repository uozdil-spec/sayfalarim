# t222 — bulon eksenel (Esaslar 4.11.4.2): pul 3·fc90 + bulon çekme (yabancı)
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
        await ev(pg,"closeModal(false);true")
        r=await ev(pg,"(()=>{const r=ahAxial({mal:'kereste',sn:'C24',nem:'az',sure:'kalici',tur:'bulon',d:16,kl:'4.6',n:2,tpl:0,Fax:10});return {Rd:r.Rd,Rp:r.Rpul,Rb:r.Rbulon,uy:r.uy,oran:r.oran}})()")
        d3=16-1.22687*2;Ac=math.pi*d3*d3/4;Ft=.9*400*Ac/1.25*2/1000
        dw=64;Aw=math.pi*(dw*dw-17*17)/4;Fw=3*2.5*Aw*2*.6/1.3/1000
        chk('bulon çekme elle',abs(r['Rb']-Ft)<1e-9,(r['Rb'],Ft))
        chk('pul 3·fc90·A·CN·CY/γM elle (dw=4d)',abs(r['Rp']-Fw)<1e-9,(r['Rp'],Fw))
        chk('Rd = min',abs(r['Rd']-min(Ft,Fw))<1e-9 and abs(r['oran']-10/min(Ft,Fw))<1e-9,r['Rd'])
        chk('yabancı uyarı yazılı',any('YABANCI' in x for x in r['uy']))
        r=await ev(pg,"(()=>{const r=ahAxial({mal:'kereste',sn:'C24',tur:'bulon',d:16,n:1,tpl:4});return r.rows[0].d})()")
        chk('pul çapı min(12t, 4d)=48',('48' in r),r)
        h=await ev(pg,"(()=>{const e={ah:{k:'kiris',b:10,h:20,mal:'kereste',sn:'C24',len:3}};const w=ahAxCard(e);e.ah.ax.tur='bulon';e.ah.ax.d=16;const w2=ahAxCard(e);return [w2.textContent.includes('YABANCI')]})()")
        chk('kart çizilir',h==[True],h)
        chk('konsol hata yok',not errs,errs)
        print('TAMAM' if ok else 'HATA');await b.close()
asyncio.run(main())
