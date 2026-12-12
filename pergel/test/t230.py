# t230 — çelik eleman dayanım denetimi (Çelik Esaslar 2018) — bağımsız elle hesapla karşılaştırma
import asyncio, sys, math
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
ok=True
def chk(ad,c,info=''):
    global ok;ok&=bool(c);print(('GEÇTİ' if c else 'KALDI'),ad,info)
E=200000.;G=77200.
def spand(r): return (1-math.pi/4)*r*r, r**3*(5/6-math.pi/4), r**4*(1-5*math.pi/16)
def Isec(h,b,tw,tf,r):
    a,Q,I2=spand(r);A=2*b*tf+(h-2*tf)*tw+4*a;yc=h/2-tf
    Ix=2*(b*tf**3/12+b*tf*(h/2-tf/2)**2)+tw*(h-2*tf)**3/12+4*(yc*yc*a-2*yc*Q+I2)
    zc=tw/2;Iy=2*tf*b**3/12+(h-2*tf)*tw**3/12+4*(zc*zc*a+2*zc*Q+I2)
    Zx=2*(b*tf*(h-tf)/2+tw*(h/2-tf)**2/2+2*(yc*a-Q));Zy=2*(2*tf*(b/2)**2/2+(h-2*tf)*(tw/2)**2/2+2*(zc*a+Q))
    al=(tw/tf)*(.145+.1*r/tf);D=((r+tw/2)**2+(r+tf)**2-r*r)/(2*r+tf);J=2/3*(b-.63*tf)*tf**3+1/3*(h-2*tf)*tw**3+2*al*D**4
    return A,Ix,Iy,Zx,Zy,J
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg,errs=await setup(b,1360)
        for i in range(90):
            if await ev(pg,'!!OK'):break
            await pg.wait_for_timeout(500)
        await ev(pg,"closeModal(false);true")
        # üretici tablosu karşılaştırması (ArcelorMittal): IPE 300 It 20.12, Wpl,y 628.4, Wpl,z 125.2; HE 200 B It 59.28, Wpl,y 642.5, Wpl,z 305.8
        r=await ev(pg,"[stlJ(stlGet('IPE 300')),stlZ(stlGet('IPE 300')),stlJ(stlGet('HE 200 B')),stlZ(stlGet('HE 200 B'))]")
        chk('IPE 300: J 20,12 / Wpl 628,4 / 125,2 (üretici tablosu, ≤%0,5)',abs(r[0]/20.12-1)<.005 and abs(r[1]['Zx']/628.4-1)<.005 and abs(r[1]['Zy']/125.2-1)<.005,r[:2])
        chk('HE 200 B: J 59,28 / Wpl 642,5 / 305,8',abs(r[2]/59.28-1)<.005 and abs(r[3]['Zx']/642.5-1)<.005 and abs(r[3]['Zy']/305.8-1)<.005,r[2:])
        # IPE 300 S275 L=6 m, P=300 kN basınç, Mx=80 kNm, V=60 kN, Lb=6, Cb=1
        h,bb,tw,tf,rr=300,150,7.1,10.7,15;A,Ix,Iy,Zx,Zy,J=Isec(h,bb,tw,tf,rr);Fy=275.
        ix=math.sqrt(Ix/A);iy=math.sqrt(Iy/A);L=6000
        Fex=math.pi**2*E/(L/ix)**2;Fey=math.pi**2*E/(L/iy)**2;ho=h-tf;Cw=Iy*ho*ho/4;Fez=(math.pi**2*E*Cw/L**2+G*J)/(Ix+Iy)
        Fe=min(Fex,Fey,Fez);Fcr=.658**(Fy/Fe)*Fy if Fy/Fe<=2.25 else .877*Fe
        hw=h-2*tf-2*rr;lw=hw/tw;lr=1.49*math.sqrt(E/Fy);Ae=A
        if lw>lr*math.sqrt(Fy/Fcr):
            Fel=(1.31*lr/lw)**2*Fy;be=hw*(1-.18*math.sqrt(Fel/Fcr))*math.sqrt(Fel/Fcr);Ae=A-(hw-be)*tw
        Pc=.9*Fcr*Ae
        Wx=Ix/(h/2);Mp=Fy*Zx;Lp=1.76*iy*math.sqrt(E/Fy);its=math.sqrt(math.sqrt(Iy*Cw)/Wx);jc=J/(Wx*ho)
        Lr=1.95*its*E/(.7*Fy)*math.sqrt(jc+math.sqrt(jc*jc+6.76*(.7*Fy/E)**2))
        Lb=6000
        if Lb<=Lp: Mn=Mp
        elif Lb<=Lr: Mn=min(Mp,Mp-(Mp-.7*Fy*Wx)*(Lb-Lp)/(Lr-Lp))
        else: Mn=min(Mp,math.pi**2*E/(Lb/its)**2*math.sqrt(1+.078*jc*(Lb/its)**2)*Wx)
        Mc=.9*Mn;Vc=1.0*.6*Fy*h*tw  # h/tw = 300/7.1? -> kontrol: lw = hw/tw ≤ 2.24√(E/Fy)
        q=300e3/Pc;comb=q+8/9*(80e6/Mc) if q>=.2 else q/2+80e6/Mc
        r=await ev(pg,"(()=>{const r=stlChk({n:'IPE 300',kl:'S275',L:6,P:300,Mx:80,Vx:60});return {Pc:r.Pc,Mcx:r.Mcx,comb:r.comb,rows:r.rows.map(x=>[x.k,x.v])}})()")
        chk('basınç Pc elle (8.2/8.3 + 8.5 + Fez)',abs(r['Pc']/Pc-1)<1e-9,(r['Pc'],Pc,Fex,Fey,Fez,Ae))
        chk('eğilme Mcx elle (9.2, Lb=6 m)',abs(r['Mcx']/Mc-1)<1e-9,(r['Mcx'],Mc,Lp,Lr))
        chk('bileşik 11.1 elle',abs(r['comb']/comb-1)<1e-9,(r['comb'],comb))
        vrow=[x for x in r['rows'] if x[0].startswith('Kesme')][0]
        chk('kesme φ=1, 0,6·Fy·d·tw',abs(vrow[1]*1000/Vc-1)<1e-9,(vrow,Vc))
        # Cb hesabı: düzgün yük, basit kiriş: M(max)=1, A=.75, B=1, C=.75 → 1,136
        r=await ev(pg,"stlChk({n:'IPE 300',kl:'S275',L:6,Mx:50,Mm:1,MA:.75,MB:1,MC:.75}).rows.find(x=>/Eğilme x/.test(x.k)).d")
        chk('Cb (Denk 9.1) = 1,136',' Cb = 1.136' in r,r[-120:])
        # çekme: S355 HE 200 B, P=-800, U=.9, dA=2*22*15
        A2=Isec(200,200,9,15,18)[0];Tn1=.9*355*A2;Tn2=.75*510*.9*(A2-660)
        r=await ev(pg,"stlChk({n:'HE 200 B',kl:'S355',L:4,P:-800,U:.9,dA:660}).Tc")
        chk('çekme min(akma 7.2, kırılma 7.3)',abs(r/min(Tn1,Tn2)-1)<1e-9,(r,Tn1,Tn2))
        # boru: 114.3x4 ERW 0.93t, S235, L=3, P=100
        D,t=114.3,4*.93;Ab=math.pi*(D*D-(D-2*t)**2)/4;ib=math.sqrt((D*D+(D-2*t)**2)/16);Fe=math.pi**2*E/(3000/ib)**2;Fcr=.658**(235/Fe)*235 if 235/Fe<=2.25 else .877*Fe
        r=await ev(pg,"stlChk({n:'Boru 114.3x4',kl:'S235H (EN 10219)',L:3,P:100}).Pc")
        chk('boru basınç (ERW 0,93t)',abs(r/(.9*Fcr*Ab)-1)<1e-9,(r,.9*Fcr*Ab))
        # GKT: Ω
        r=await ev(pg,"[stlChk({n:'IPE 300',kl:'S275',L:6,P:300,yon:'gkt'}).Pc,stlChk({n:'IPE 300',kl:'S275',L:6,P:300}).Pc]")
        chk('GKT Pn/1,67 = YDKT/0,9/1,67',abs(r[0]-r[1]/.9/1.67)<1e-6,r)
        r=await ev(pg,"(()=>{const out=[];for(const n of ['Kutu 200x100x4','Kutu 250x150x4','Kutu 100x100x2.6','Boru 168.3x3','HE 1000 A','IPE 600','HL 1100 R']){const r=stlChk({n,kl:'S355',L:5,P:200,Mx:30,My:5,Vx:40,Vy:10});out.push([n,r.err||null,(r.rows||[]).filter(x=>x.v!=null&&!isFinite(x.v)).length,r.comb])}return out})()")
        chk('kutu/boru/büyük I: hata ve NaN yok',all(x[1] is None and x[2]==0 and x[3] is not None and x[3]==x[3] for x in r),r)
        r=await ev(pg,"(()=>{const p=stlGet('Kutu 250x150x4'),pr=stlProps(p),W=pr.Wy*1e3;return [stlWe(p,0,1),W]})()")
        chk('stlWe(Δb=0) = Wx',abs(r[0]/r[1]-1)<1e-9,r)
        # kart
        await ev(pg,"doc.entities.length=0;stlBuild(Object.assign({},STL0,{tur:'cerceve',nx:1,ny:1,nk:1}));true")
        h_=await ev(pg,"(()=>{const e=doc.entities.find(e=>e.stl&&e.stl.k==='kolon');return stlCkCard(e).textContent.includes('Malzeme')})()")
        chk('Özellikler kartı çizilir',h_ is True)
        chk('konsol hata yok',not errs,errs)
        print('TAMAM' if ok else 'HATA');await b.close()
asyncio.run(main())
