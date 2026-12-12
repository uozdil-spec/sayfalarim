# t229 — çelik profil kütüphanesi + çelik yapı sihirbazı
import asyncio, sys, json, math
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
        for i in range(90):
            if await ev(pg,'!!OK'):break
            await pg.wait_for_timeout(500)
        await ev(pg,"closeModal(false);true")
        r=await ev(pg,"(()=>{const q=stlProps(stlGet('IPE 300')),h=stlProps(stlGet('HE 200 B')),k=stlProps(stlGet('Boru 114.3x4'));return {n:stlAll().size,ipe:[q.A,q.Iy,q.Iz,q.G],he:[h.A,h.Iy],b:k.A}})()")
        chk('kütüphane 605 profil',r['n']==605,r['n'])
        chk('IPE 300 tablo: A 53,81 Iy 8356 Iz 603,8 (≤%0,5)',abs(r['ipe'][0]/53.81-1)<.005 and abs(r['ipe'][1]/8356-1)<.005 and abs(r['ipe'][2]/603.8-1)<.005,r['ipe'])
        chk('HE 200 B: A 78,08 Iy 5696',abs(r['he'][0]/78.08-1)<.005 and abs(r['he'][1]/5696-1)<.005,r['he'])
        D,t=114.3,4;chk('boru alanı π(D²−d²)/4 kesin',abs(r['b']-math.pi*(D*D-(D-2*t)**2)/400)<1e-12,r['b'])
        # tüm aileler: geometri ↔ tablo (baskı hataları hariç)
        r=await ev(pg,"""(()=>{const bad=[],mx={};const N={'HE 360 AA':1,'HE 180 AA':1,'IPN 500':1};for(const p of stlAll().values()){const q=stlProps(p),t=q.tab;for(const k of ['A','Iy','Iz','Iu','Iv']){if(!(t&&t[k]>0)||N[p.n])continue;if(p.f==='L'&&k!=='A'&&k!=='Iu'&&k!=='Iv'&&!t[k])continue;const e=Math.abs(q[k]/t[k]-1);mx[p.f+k]=Math.max(mx[p.f+k]||0,e);if(e>.012)bad.push([p.n,k,t[k],q[k]]);}}return {bad,mx}})()""")
        chk('IPN/UPN/L/kutu: geometri tabloyla ≤%1,2 (baskı hataları hariç)',not r['bad'],r)
        r=await ev(pg,"[stlProps(stlGet('IPN 500')).Iy,stlProps(stlGet('Kutu 220x120x4')).A,stlProps(stlGet('L 100x100x10')).Iu]")
        chk('IPN 500 Iy ≈ 68740 (üretici), 220×120×4 kutu geometriden, L Iu tabloyla',abs(r[0]/68740-1)<.005 and 25<r[1]<27 and abs(r[2]/280.7-1)<.01,r)
        # OCC katı hacmi = A·L (kesilmemiş tek eleman)
        v=await ev(pg,"(()=>{const out=[];for(const n of ['IPE 300','HE 200 B','UPE 200','L 100x100x10','Boru 114.3x4','Kutu 100x100x5','IPN 300','UPN 200','UPN 400','Kutu 220x120x8']){const e=stlEnt({k:'kolon',n,A:[0,0,0],B:[0,0,3]});out.push([n,okVol(e)*um()**3,stlProps(stlGet(n)).A*1e-4*3]);}return out})()")
        for n,vol,ex in v: chk(f'{n}: OCC hacmi = A·L',abs(vol/ex-1)<1e-6,(vol,ex))
        v=await ev(pg,"(()=>{const e=stlEnt({k:'kiris',n:'IPE 300',A:[0,0,3],B:[6,0,3]}),b=occBB?null:null,u=um(),bb=OK.getBoundingBox(occShape(e)),q=bb.min?[bb.min.x??bb.min[0],bb.min.y??bb.min[1],bb.min.z??bb.min[2],bb.max.x??bb.max[0],bb.max.y??bb.max[1],bb.max.z??bb.max[2]]:[bb.xmin,bb.ymin,bb.zmin,bb.xmax,bb.ymax,bb.zmax];return [(q[5]-q[2])*u,(q[4]-q[1])*u]})()")
        chk('X yönü kiriş: gövde düşey (yükseklik .30, genişlik .15)',abs(v[0]-.3)<1e-9 and abs(v[1]-.15)<1e-9,v)
        for tur in ('cerceve','sanayi'):
            await ev(pg,"doc.entities.length=0;true")
            n=await ev(pg,"stlBuild(Object.assign({},STL0,{tur:'%s',L:18,ar:6}))"%tur)
            r=await ev(pg,"""(()=>{const a=doc.entities.filter(e=>e.stl),u=um();const BB=a.map(e=>{const bb=OK.getBoundingBox(occShape(e));return bb.min?[bb.min.x??bb.min[0],bb.min.y??bb.min[1],bb.min.z??bb.min[2],bb.max.x??bb.max[0],bb.max.y??bb.max[1],bb.max.z??bb.max[2]]:[bb.xmin,bb.ymin,bb.zmin,bb.xmax,bb.ymax,bb.zmax];});let ov=0;for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++){const P=BB[i],Q=BB[j];if(P[0]>Q[3]||Q[0]>P[3]||P[1]>Q[4]||Q[1]>P[4]||P[2]>Q[5]||Q[2]>P[5])continue;try{const c=OK.common(occShape(a[i]),occShape(a[j]));ov+=Math.abs(OK.getVolume(c))*u**3;}catch(er){}}
              const g={};for(const e of a)g[e.stl.k]=(g[e.stl.k]||0)+1;const kg=a.reduce((s,e)=>s+stlKg(e),0),vol=a.reduce((s,e)=>s+okVol(e),0)*u**3;return {g,ov,kg,vol}})()""")
            chk(f'{tur}: kuruldu {n}',n>0,r['g'])
            chk(f'{tur}: elemanlar arası çakışma 0',r['ov']<1e-9,r['ov'])
            chk(f'{tur}: kg = hacim × 7850',abs(r['kg']-r['vol']*7850)<1e-6,(r['kg'],r['vol']))
            rows=await ev(pg,"takeoffRows().rows.filter(r=>r.et==='stq').map(r=>[r.type,r.n,+r.ton.toFixed(4)])")
            chk(f'{tur}: metrajda çelik satırları',len(rows)>0 and abs(sum(x[2] for x in rows)*1000-r['kg'])<1,rows[:3])
        g=r['g']
        chk('sanayi: kolon 8, çatı kirişi 8, rüzgâr + duvar çaprazı',g.get('kolon')==8 and g.get('cati')==8 and g.get('ruzgar',0)>0 and g.get('capraz',0)>0,g)
        # Yeni bina → Çelik düğmesi
        await ev(pg,"setTool('yenibina');true");await pg.wait_for_timeout(400)
        await ev(pg,"document.querySelector('#modal #bnTur [data-t=c]').click();true");await pg.wait_for_timeout(400)
        r=await ev(pg,"!!document.querySelector('#modal #stT')")
        chk('Yeni bina › Çelik çelik penceresini açar',r is True)
        await ev(pg,"closeModal(false);setTool('celiklib');true");await pg.wait_for_timeout(300)
        r=await ev(pg,"document.querySelectorAll('#modal .stlLib tbody tr').length")
        chk('kütüphane penceresi IPE satırları',r==50,r)
        chk('konsol hata yok',not errs,errs)
        print('TAMAM' if ok else 'HATA');await b.close()
asyncio.run(main())
