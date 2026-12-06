# t188 — Canlandırma (Göster): 10 araç boş sahnede çalışır, beklenen nesneleri üretir; sonunda kullanıcının çizimi, geri al geçmişi ve görünümü aynen döner; Durdur; tarayıcı hatası yok
import asyncio, sys, json
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
ok=True
def chk(ad,c,info=''):
    global ok;ok&=bool(c);print(('GEÇTİ' if c else 'KALDI'),ad,info)
EXP={'line':('line',2),'rect':('poly',1),'pushpull':('mesh',1),'move':('poly',1),'measure':('poly',1),'axgrid':('axg',1),'kolon':('kolon',12),'yenibina':('kolon',12),'analiz':('kolon',1),'insmetraj':('kolon',1)}
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg,errs=await setup(b,1360)
        for i in range(60):
            if await ev(pg,'!!OK'):break
            await pg.wait_for_timeout(500)
        await ev(pg,"closeModal(false);DEMO.k=0.15;true")
        # kullanıcının çizimi: bir kutu + bir çizgi, geri al geçmişi
        await ev(pg,"(()=>{const k=1/um();pushUndo();addEnt({t:'line',l:doc.active,p1:[0,0,0],p2:[2*k,0,0]});pushUndo();addEnt({t:'box',l:doc.active,p:[0,1*k,0],sx:k,sy:k,sz:k});rebuildAll();return 1})()")
        base=await ev(pg,"({e:JSON.stringify(doc.entities),u:undoStack.length,sid:doc.sid,V:[V.d,V.az,V.el,V.t.x,V.t.y],ws:S.ws})")
        for t,(k,nmin) in EXP.items():
            await ev(pg,f"howDemo('{t}');true")
            for i in range(200):
                if not await ev(pg,"DEMO.on"):break
                await pg.wait_for_timeout(200)
            r=await ev(pg,"(()=>({res:DEMO.res,e:JSON.stringify(doc.entities),u:undoStack.length,sid:doc.sid,V:[V.d,V.az,V.el,V.t.x,V.t.y],ws:S.ws,demo:!!$('#demoL')&&!$('#demoL').hidden}))()")
            cnt=None
            res=r['res'] or {}
            chk(f'{t}: sahnede beklenen ({k})',k in (res.get('k') or []),res)
            if res.get('e'):
                E=json.loads(res['e'])
                if t=='line':
                    L=[((q['p2'][0]-q['p1'][0])**2+(q['p2'][1]-q['p1'][1])**2)**.5 for q in E if q['t']=='line']
                    chk('line: 300 cm + yazılan 200 cm',sorted(round(x,6) for x in L)==[200,300],L)
                if t=='rect':
                    P=[q for q in E if q['t']=='poly'][0]['pts'];xs=[a[0] for a in P];ys=[a[1] for a in P]
                    chk('rect: @300,200 → 300 × 200',round(max(xs)-min(xs),6)==300 and round(max(ys)-min(ys),6)==200,P)
            if t=='pushpull':chk('pushpull: 3 × 2 m × 1 m = 6 m³',res['vol'] and abs(res['vol'][0]-6)<1e-6,res['vol'])
            chk(f'{t}: çizim, geri al, görünüm ve çalışma alanı aynen döndü',r['e']==base['e'] and r['u']==base['u'] and r['sid']==base['sid'] and all(abs(a-c)<1e-6 for a,c in zip(r['V'],base['V'])) and r['ws']==base['ws'] and not r['demo'],(r['u'],base['u'],r['ws']))
        # Durdur
        await ev(pg,"DEMO.k=1;howDemo('line');true");await pg.wait_for_timeout(900)
        await pg.click('#demoL .dStop');
        for i in range(60):
            if not await ev(pg,"DEMO.on"):break
            await pg.wait_for_timeout(200)
        r=await ev(pg,"({e:JSON.stringify(doc.entities),on:DEMO.on})")
        chk('Durdur: hemen biter, çizim aynen döner',not r['on'] and r['e']==base['e'])
        # kart düğmesi
        await ev(pg,"setTool('line');true")
        chk('kartta ▶ Göster düğmesi',await ev(pg,"!!$('#howC .hcD')"))
        await ev(pg,"setTool('circle');true")
        chk('canlandırması olmayan araçta düğme yok',not await ev(pg,"!!$('#howC .hcD')"))
        chk('tarayıcı hata kaydı boş',not errs,errs)
        await b.close()
    print('SONUÇ',ok);sys.exit(0 if ok else 1)
asyncio.run(main())
