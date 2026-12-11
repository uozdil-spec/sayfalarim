# t214 — ahşap kesit denetimi (Esaslar 2024): elle hesapla karşılaştırma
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
        # --- masif C24 10x20, L=4, g=1, q=.5, KS1 kalıcı, yanal destek yok → tam
        r=await ev(pg,"(()=>{const r=ahBeam({mal:'kereste',sn:'C24',b:10,h:20,L:4,g:1,q:.5,nem:'az',sure:'kalici',Le:0});return {sw:r.sw,wd:r.wd,Md:r.Md,Vd:r.Vd,smd:r.smd,fmd:r.fmd,fvd:r.fvd,tau:r.tau,cb:r.cb,v:r.rows.map(x=>x.v)}})()")
        sw=420*9.81/1000*.1*.2; wd=1.35*(1+sw)+1.5*.5; Md=wd*16/8; Vd=wd*(2-.2)
        smd=Md*1e6/(100*200*200/6); cb=min((150/200)**.2,1.3) if 200<150 else 1
        fmd=.6/1.3*24; fvd=.6/1.3*4; tau=1.5*Vd*1e3/(.67*100*200)
        chk('öz ağırlık, wd, Md, Vd elle',abs(r['sw']-sw)<1e-12 and abs(r['wd']-wd)<1e-12 and abs(r['Md']-Md)<1e-12 and abs(r['Vd']-Vd)<1e-12,r)
        chk('σ, fmd, fvd, τ elle (CB=1 çünkü h≥150)',abs(r['smd']-smd)<1e-9 and abs(r['fmd']-fmd)<1e-12 and abs(r['fvd']-fvd)<1e-12 and abs(r['tau']-tau)<1e-9 and r['cb']==1)
        chk('oranlar',abs(r['v'][0]-smd/fmd)<1e-12 and abs(r['v'][2]-tau/fvd)<1e-12 and abs(r['v'][1]-.7*smd/fmd)<1e-12,r['v'])
        # --- CB küçük kesit
        c=await ev(pg,"[ahCB('kereste',100),ahCB('kereste',20),ahCB('lamine',200),ahCB('lamine',400),ahCB('lamine',700)]")
        chk('CB Denk 2.1/2.2',abs(c[0]-(1.5)**.2)<1e-12 and c[1]==1.3 and c[2]==1.1 and abs(c[3]-1.5**.1)<1e-12 and c[4]==1,c)
        # --- burulma sabiti: kare 0.1406 b^4 ; ince kesit → h b^3/3
        t=await ev(pg,"[ahIt(100,100)/1e8,ahIt(1,100)/(100*1)*3]")
        chk('It kare ≈ 0,1406 b⁴ (kesin seri), ince → hb³/3',abs(t[0]-.1406)<2e-4 and abs(t[1]-1)<.02,t)
        # --- yanal burkulma (glulam, Denk 4.8) elle
        g=await ev(pg,"(()=>{const r=ahBeam({mal:'lamine',sn:'GL24h',b:10,h:30,L:5,g:1,q:1,nem:'az',sure:'kalici',Le:5});return {syb:r.syb,lam:r.lam,cyb:r.cyb,cb:r.cb}})()")
        b_,h_=100,300; Iy=h_*b_**3/12; Wx=b_*h_**2/6
        # It elle (seri)
        sm=sum(math.tanh(n*math.pi*h_/(2*b_))/n**5 for n in range(1,400,2)); It=h_*b_**3/3*(1-192/math.pi**5*(b_/h_)*sm)
        syb=math.pi*math.sqrt(9600*Iy*540*It)/(5000*Wx); lam=math.sqrt(24/syb); cyb=1 if lam<=.75 else (1.56-.75*lam if lam<=1.4 else 1/lam**2)
        chk('Denk 4.8 σyb, λ, CYB elle',abs(g['syb']-syb)<1e-9 and abs(g['lam']-lam)<1e-9 and abs(g['cyb']-cyb)<1e-9,(g,syb,lam,cyb))
        chk('glulam CB h=300',abs(g['cb']-(600/300)**.1)<1e-12)
        # --- masif Denk 4.9
        m=await ev(pg,"(()=>{const r=ahBeam({mal:'kereste',sn:'C24',b:6,h:16,L:3,g:.5,q:.5,nem:'orta',sure:'orta',Le:3});return {syb:r.syb,lam:r.lam,cyb:r.cyb,v:r.rows[3].v,smd:r.smd,fmd:r.fmd}})()")
        ly=3000*math.sqrt(12)/60; sy=2.7*60*7400/(160*ly); lm=math.sqrt(24/sy)
        chk('Denk 4.9 σyb elle',abs(m['syb']-sy)<1e-9 and abs(m['lam']-lm)<1e-9,(m,sy))
        chk('yanal burkulma oranı = σ/(CYB·fmd)',abs(m['v']-m['smd']/(m['cyb']*m['fmd']))<1e-12)
        # --- UI kartı çizilir (makas/kiriş üyesi seçili)
        await ev(pg,"S.ahsap=Object.assign({},YON_AH.sab,{tur:'portal',L:4,W:4,H:2.6,ar:2,kol:'12x12',kir:'10x20',tal:'5x10'});ahBuild(S.ahsap);true");await pg.wait_for_timeout(2500)
        k=await ev(pg,"(()=>{const e=doc.entities.find(x=>x.ah&&x.ah.k==='kiris');if(!e)return 'yok';const c=ahChkCard(e);return c&&c.textContent.includes('Eğilme')?1:c?c.textContent.slice(0,80):0})()")
        chk('Özellikler kartı çizilir',k==1,k)
        # --- çentik bağlantısı (t214b): onaysız → denetlenmedi; EC5/NDS/min → elle
        n=await ev(pg,"(()=>{const base={mal:'kereste',sn:'C24',b:10,h:20,L:4,g:1,q:.5,nem:'az',sure:'kalici',Le:0};const a=ahBeam(Object.assign({},base,{notch:{dn:5,tens:true,src:''}}));const e=ahBeam(Object.assign({},base,{notch:{dn:5,tens:true,src:'EN 1995-1-1 6.5.2'}}));const nd=ahBeam(Object.assign({},base,{notch:{dn:5,tens:true,src:'NDS 3.4.3.2(a) (ABD)'}}));const mn=ahBeam(Object.assign({},base,{notch:{dn:5,tens:true,src:'min'}}));const co=ahBeam(Object.assign({},base,{notch:{dn:5,tens:false,src:'EN 1995-1-1 6.5.1(2)'}}));const l=r=>r.rows.find(x=>x.k.indexOf('çentikli uç')>=0&&x.k.indexOf('YERLİ')<0);const yer=e.rows.find(x=>x.k.indexOf('YERLİ')>=0);return {yer:yer.v,a:(l(a)?1:0),yerc:co.rows.find(x=>x.k.indexOf('YERLİ')>=0).v,e:l(e).v,nd:l(nd).v,mn:l(mn).v,co:l(co).v,Vd:e.Vd,fvd:e.fvd,kv:ahKv(200,150,0,0,5),hef:e.hef}})()")
        Vd=n['Vd'];fvd=n['fvd'];tn=1.5*Vd*1e3/(.67*100*150)
        kv=5/(math.sqrt(200)*(math.sqrt(.75*.25)))
        chk('yerli Denk 4.29: τ=tn·(h/hef), çekme yüzü',abs(n['yer']-tn*(200/150)/fvd)<1e-9,n['yer'])
        chk('kural seçilmedi → yalnız yerli satır (yabancı satır yok)',n['a']==0,n)
        chk('EC5 kv ile çentikli uç elle',abs(n['kv']-min(1,kv))<1e-12 and abs(n['e']-tn/(min(1,kv)*fvd))<1e-9,(n['e'],tn/(min(1,kv)*fvd)))
        chk('NDS (dn/d)² elle',abs(n['nd']-tn/((150/200)**2*fvd))<1e-9,n['nd'])
        chk('min = en elverişsiz (en büyük oran)',abs(n['mn']-max(n['e'],n['nd']))<1e-9 and n['mn']>=n['e'],n['mn'])
        chk('basınç yüzü: yabancı kv=1 ve yerli çarpan 1',abs(n['co']-tn/fvd)<1e-9 and abs(n['yerc']-tn/fvd)<1e-9,n)
        m=await ev(pg,"(()=>{const base={mal:'lamine',sn:'GL24h',b:10,h:30,L:4,g:1,q:.5,nem:'az',sure:'kalici',Le:0};const r=ahBeam(Object.assign({},base,{notch:{dn:6,tens:true,src:'',i:2,x:10}}));const y=r.rows.find(x=>x.k.indexOf('YERLİ')>=0&&x.k.indexOf('çentikli')>=0);return {v:y.v,tn:r.tn,fvd:r.fvd,hef:r.hef}})()")
        h_=300.;he=240.;al=he/h_;cv=min(1,6.5*(1+1.1*2**1.5/math.sqrt(h_))/(math.sqrt(h_)*(math.sqrt(al*(1-al))+.8*(100/h_)*math.sqrt(1/al-al*al))))
        chk('yerli Denk 4.33 (eğimli, lamine Cn=6,5) elle',abs(m['v']-m['tn']/(cv*m['fvd']))<1e-9,(m['v'],m['tn']/(cv*m['fvd'])))
        chk('hata kaydı boş',not errs,errs[:3])
        await b.close()
asyncio.run(main());print('TAMAM' if ok else 'HATA')
