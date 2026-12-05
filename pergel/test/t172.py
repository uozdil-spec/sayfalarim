# t172 — Malzeme tabloları: profil kg, hasır levha/kg/poz, sac, yoğunluk, liste → hakediş keşfi; ekran 1360/390, EN, koyu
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
        r=await ev(pg,"""(()=>{const o={};o.n=PRF.length;o.ipe=prfGet('IPE 200');o.heb=prfGet('heb300');o.he360=prfGet('HE 360 AA');o.ipn200=prfGet('IPN 200');
          let worst=0,wn='';for(const x of PRF){const q=Math.abs(x[2]/(.785*x[3])-1);if(q>worst){worst=q;wn=x[0];}}o.worst=[worst,wn];
          const H=HASIR.find(h=>h[0]==='Q 221/188');o.h=H;o.lap=hasirLap(H);o.q=hasirQty(H,100,{});o.q2=hasirQty(H,100,{aB:2,aE:1.5});o.pick=hasirPick(2.0,1.5,'Q');o.pickR=hasirPick(3.3,0,'R');
          o.sac=sacKg('celik',2,10);o.kur=sacKg('kur',1.5,1);o.nh=HASIR.length;o.names=new Set(HASIR.map(h=>h[0])).size;return o;})()""")
        chk('profil sayısı',r['n']>=900,r['n'])
        chk('IPE 200 = 22,4 kg/m, A 28,48',r['ipe'][2]==22.4 and r['ipe'][3]==28.48)
        chk('HEB 300 arama (heb300) = 117 kg/m',r['heb'] and r['heb'][2]==117,r['heb'] and r['heb'][0])
        chk('HE 360 AA alan düzeltildi 106,6',r['he360'][3]==106.6)
        chk('IPN 200 tf düzeltildi 11,3',r['ipn200'][7]==11.3)
        chk('tüm profiller kg/m ≈ 0,785·A (%2,5)',r['worst'][0]<=.025,r['worst'])
        H=r['h'];eff=(5-.45)*(2.15-.45);n=math.ceil(100/eff);kg=n*10.75*3.28
        chk('Q 221/188 bindirme 450/450 mm',r['lap']=={'b':450,'e':450},r['lap'])
        chk('100 m² levha sayısı elle',r['q']['n']==n and abs(r['q']['kg']-kg)<1e-6,(r['q']['n'],n,round(r['q']['kg'],2),round(kg,2)))
        chk('hasır poz 3,28 kg/m² → 15.160.1002',r['q']['poz']=='15.160.1002')
        lb=math.ceil(max(450,400*1.5*2/2.21)/10)*10;chk('TS 500 9.2.5 bindirme artışı (As oranı<1,5)',r['q2']['lb']==lb,(r['q2']['lb'],lb))
        chk('en hafif Q (2,0/1,5) = Q 221/158',r['pick'][0]=='Q 221/158',r['pick'][0])
        chk('en hafif R (3,3) = R 335',r['pickR'][0]=='R 335',r['pickR'][0])
        chk('sac çelik 2 mm 10 m² = 157 kg',abs(r['sac']-157)<1e-9);chk('kurşun 1,5 mm = 17,1 kg/m²',abs(r['kur']-17.1)<1e-9)
        chk('hasır 59 tip, adlar tekil',r['nh']==59 and r['names']==59)
        # pencere + liste + hakediş
        await ev(pg,"doc.mlist=[];setTool('mtablo')")
        await pg.wait_for_timeout(300)
        for t in ('pr','ha','sa','yo','li'):
            await pg.click(f'[data-mt="{t}"]');await pg.wait_for_timeout(120)
        await pg.click('[data-mt="pr"]');await pg.fill('#mtQ','ipe 300');await pg.wait_for_timeout(450)
        await pg.click('[data-pi="0"]');await pg.fill('#mtL','12');await pg.dispatch_event('#mtL','change');await pg.fill('#mtN','4');await pg.dispatch_event('#mtN','change');await pg.click('#mtAddP')
        await pg.click('[data-mt="ha"]');await pg.fill('#mtA','100');await pg.dispatch_event('#mtA','change');await pg.click('[data-hs="Q 221/188"]');await pg.click('#mtAddH')
        await pg.click('[data-mt="li"]')
        L=await ev(pg,"doc.mlist.map(r=>[r.ad,r.kg,r.poz])")
        print(L)
        chk('profil satırı IPE 300 A? (ilk sonuç) 4×12 m',abs(L[0][1]-48*await ev(pg,"prfGet(doc.mlist[0].ad.split(' — ')[0])[2]"))<1e-6)
        await pg.fill('[data-mp="0"]','15.165.1003');await pg.dispatch_event('[data-mp="0"]','change')
        K=await ev(pg,"hkKesif(false).filter(x=>/^15\\.1(60|65)/.test(x.poz))")
        print(K)
        chk('hakediş keşfine aktarım (Ton)',len(K)==2 and all(x['u']=='Ton' for x in K))
        # ekranlar
        for w,lang,th in ((390,'tr','light'),(1360,'en','dark'),(390,'en','dark')):
            await pg.set_viewport_size({'width':w,'height':800})
            await ev(pg,f"S.lang='{lang}';buildStatic&&buildStatic();document.documentElement.dataset.theme='{th}';closeModal&&closeModal(false);setTool('mtablo')")
            await pg.wait_for_timeout(250)
            for t in ('pr','ha','sa','yo','li'):
                await pg.click(f'[data-mt="{t}"]');await pg.wait_for_timeout(100)
                ov=await ev(pg,"(()=>{const m=$('#modal'),b=m.getBoundingClientRect();let n=0;m.querySelectorAll('button,input,select,label,p,legend,b').forEach(e=>{if(e.closest('[style*=overflow]'))return;const r=e.getBoundingClientRect();if(r.width&&(r.right>innerWidth+1||r.left<-1))n++;});return n;})()")
                if ov: chk(f'taşma {w} {lang} {th} {t}',False,ov)
            await pg.screenshot(path=f'/home/claude/work/mt_{w}_{lang}.png')
        chk('tarayıcı hata kaydı boş',not errs,errs)
        await b.close()
    print('SONUÇ',ok);sys.exit(0 if ok else 1)
asyncio.run(main())
