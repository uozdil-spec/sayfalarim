# t231 — U, IPN ve L profil dayanım denetimi (Çelik Esaslar 2018) — bağımsız elle hesapla karşılaştırma
import asyncio, sys, math, json
import numpy as np
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
ok=True
def chk(ad,c,info=''):
    global ok;ok&=bool(c);print(('GEÇTİ' if c else 'KALDI'),ad,info)
E=200000.;G=77200.;pi=math.pi
def fcr(Fy,Fe): return .658**(Fy/Fe)*Fy if Fy/Fe<=2.25 else .877*Fe
def near(a,b,t=1e-6): return abs(a/b-1)<t
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg,errs=await setup(b,1360)
        for i in range(90):
            if await ev(pg,'!!OK'):break
            await pg.wait_for_timeout(500)
        await ev(pg,"closeModal(false);true")
        S=lambda n: ev(pg,"(()=>{const p=stlGet(%s),s=stlSec(p);return {A:s.A,Ixx:s.Ixx,Iyy:s.Iyy,cx:s.cx,cy:s.cy,Zx:s.Zx,Zy:s.Zy,Iw:s.Iw,Iz:s.Iz,B:s.B,Iwz:s.Iwz,ph:s.ph,e:s.ext,eP:s.extP,p:{h:p.h,b:p.b,tw:p.tw,tf:p.tf,t:p.t,r:p.r,r2:p.r2},hw:p.f==='L'?0:stlHw(p),tfm:p.f==='L'?0:stlTfm(p)}})()"%json.dumps(n))
        C=lambda o: ev(pg,"(()=>{const r=stlChk(%s);return {err:r.err,Pc:r.Pc,Tc:r.Tc,Mcx:r.Mcx,Mcy:r.Mcy,comb:r.comb,ok:r.ok,J:r.J,w0:r.w0,z0:r.z0,bw:r.bw,rows:(r.rows||[]).map(x=>[x.k,x.v]),uy:r.uy}})()"%json.dumps(o))
        # --- 1) genel plastik modül = analitik (IPE/HE) ; alan/atalet = stlProps ---
        r=await ev(pg,"(()=>{let m=0,n=0;for(const p of stlAll().values()){if(!['IPE','HE','HL','HD'].includes(p.f))continue;const s=stlSec(p),z=stlZ(p);m=Math.max(m,Math.abs(s.Zx/1e3/z.Zx-1),Math.abs(s.Zy/1e3/z.Zy-1));n++;}return [m,n]})()")
        chk('kesin plastik modül (alan ikiye bölme, Green) = analitik formül, tüm I/H',r[0]<1e-9,r)
        # --- 2) UPN 200 üretici karşılaştırması: Wpl,y 228 cm³ (ArcelorMittal) ---
        u=await S('UPN 200');chk('UPN 200 Wpl,y ≈ 228 cm³ (üretici, ≤%1)',abs(u['Zx']/1e3/228-1)<.01,u['Zx']/1e3)
        pp=u['p'];h,bb,tw,tf=pp['h'],pp['b'],pp['tw'],pp['tf']
        tfm=tf+.08*(bb/2-(bb+tw)/2);chk('UPN 200 orta nokta başlık kalınlığı',near(u['tfm'],tfm,1e-12),(u['tfm'],tfm))
        # --- 3) UPN 200 S275 basınç L=3 m, P=200 kN ---
        Fy=275.;A=u['A'];Ix=u['Ixx'];Iy=u['Iyy'];L=3000.
        b1=bb-tw/2;h1=h-tfm;e=3*b1*b1*tfm/(6*b1*tfm+h1*tw);J=(2*b1*tfm**3+h1*tw**3)/3;Cw=tfm*b1**3*h1*h1/12*(3*b1*tfm+2*h1*tw)/(6*b1*tfm+h1*tw)
        x0=u['cx']+bb/2-tw/2+e;ro2=x0*x0+(Ix+Iy)/A;H=1-x0*x0/ro2
        Fex=pi**2*E/(L/math.sqrt(Ix/A))**2;Fey=pi**2*E/(L/math.sqrt(Iy/A))**2;Fez=(pi**2*E*Cw/L**2+G*J)/(A*ro2)
        Fft=(Fex+Fez)/(2*H)*(1-math.sqrt(1-4*Fex*Fez*H/(Fex+Fez)**2))   # Denk 8.6, x simetri ekseni
        Fe=min(Fey,Fft);Pc=.9*fcr(Fy,Fe)*A
        r=await C({'n':'UPN 200','kl':'S275','yon':'ydkt','L':3,'P':200})
        chk('UPN 200 basınç Pc (Denk 8.6 kapalı biçim ile)',r['Pc'] and near(r['Pc'],Pc,1e-6),(r['Pc']/1e3,Pc/1e3,'Fey',Fey,'Fft',Fft))
        # --- 4) UPN 200 eğilme Lb=3 m Cb=1 ---
        Wx=Ix/(h/2);Mp=Fy*u['Zx'];ho=h-tfm;iy=math.sqrt(Iy/A);c=ho/2*math.sqrt(Iy/Cw);its=math.sqrt(math.sqrt(Iy*Cw)/Wx);jc=J*c/(Wx*ho)
        Lp=1.76*iy*math.sqrt(E/Fy);Lr=1.95*its*E/(.7*Fy)*math.sqrt(jc+math.sqrt(jc*jc+6.76*(.7*Fy/E)**2));Lb=3000
        if Lb<=Lp: Mn=Mp
        elif Lb<=Lr: Mn=min(Mp,Mp-(Mp-.7*Fy*Wx)*(Lb-Lp)/(Lr-Lp))
        else: Mn=min(Mp,pi**2*E/(Lb/its)**2*math.sqrt(1+.078*jc*(Lb/its)**2)*Wx)
        r=await C({'n':'UPN 200','kl':'S275','yon':'ydkt','L':3,'Mx':10,'Vx':50})
        chk('UPN 200 eğilme Mcx (c Denk 9.7b, Lp/Lr)',near(r['Mcx'],.9*Mn,1e-6),(r['Mcx']/1e6,.9*Mn/1e6,'Lp',Lp,'Lr',Lr))
        hw=u['hw'];Vn=.6*Fy*h*tw*(1 if hw/tw<=1.10*math.sqrt(5.34*E/Fy) else 1.10*math.sqrt(5.34*E/Fy)/(hw/tw))
        vrow=[x for x in r['rows'] if x[0].startswith('Kesme')][0];chk('UPN kesme φv = 0,90 (hadde I değil, 10.2.1b)',near(vrow[1],.9*Vn/1e3,1e-9),(vrow[1],.9*Vn/1e3))
        # --- 5) eşit kollu L kafes örgüsü (8.15/8.16) uzun koldan ---
        l=await S('L 100x100x10');pp=l['p'];t=pp['t'];A=l['A'];ia=math.sqrt(l['Iyy']/A);L=2000.;rr=L/ia
        lc=72+.75*rr if rr<=80 else min(200,32+1.25*rr);Fy=275.
        r=await C({'n':'L 100x100x10','kl':'S275','L':2,'P':100,'kaf':'duz','kol':'uzun'})
        chk('L 100x100x10 düzlem kafes etkin narinlik (8.15/8.16)',near(r['Pc'],.9*fcr(Fy,pi**2*E/lc**2)*A,1e-9),(r['Pc']/1e3,lc))
        chk('L 100x100x10 asal I = İMO tablosu (Iu 280,7 / Iv 72,65, ≤%1)',abs(l['Iw']/1e4/280.7-1)<.01 and abs(l['Iz']/1e4/72.65-1)<.01,(l['Iw']/1e4,l['Iz']/1e4))
        # --- 6) farklı kollu, kısa koldan bağlı (artış + 0,95 L/iz) ---
        l=await S('L 120x80x8');pp=l['p'];A=l['A'];hh,bb2=pp['h'],pp['b'];ia=math.sqrt((l['Ixx'] if hh>=bb2 else l['Iyy'])/A);iz=math.sqrt(l['Iz']/A);rr=L/ia
        lc=(72+.75*rr if rr<=80 else min(200,32+1.25*rr))+4*((max(hh,bb2)/min(hh,bb2))**2-1);lc=max(lc,.95*L/iz)
        r=await C({'n':'L 120x80x8','kl':'S275','L':2,'P':50,'kaf':'duz','kol':'kisa'})
        chk('L 120x80x8 kısa koldan bağlı: artış ve 0,95L/iz alt sınırı',near(r['Pc'],.9*fcr(Fy,pi**2*E/lc**2)*A,1e-9),(r['Pc']/1e3,lc))
        # --- 7) L 200x100x10 S355 genel: eğilmeli-burulmalı burkulma, kübik Denk 8.7 (numpy kökleri) ---
        l=await S('L 200x100x10');pp=l['p'];t=pp['t'];A=l['A'];Fy=355.;L=2500.
        r=await C({'n':'L 200x100x10','kl':'S355','L':2.5,'P':100,'kaf':'gen'})
        w0,z0=r['w0'],r['z0'];bl,bs=max(pp['h'],pp['b']),min(pp['h'],pp['b'])
        # kayma merkezi bağımsız: köşe orta çizgisi noktası asal eksenlere dönüşüm
        X=-pp['b']/2+t/2-l['cx'];Y=-pp['h']/2+t/2-l['cy'];ph=l['ph'];w0h=X*math.cos(ph)+Y*math.sin(ph);z0h=-X*math.sin(ph)+Y*math.cos(ph)
        chk('kayma merkezi koordinatları (asal eksen)',abs(w0-w0h)<1e-9 and abs(z0-z0h)<1e-9,(w0,z0))
        J=(bl+bs-t)*t**3/3;Cw=t**3/36*((bl-t/2)**3+(bs-t/2)**3);ro2=w0*w0+z0*z0+(l['Iw']+l['Iz'])/A
        Fw=pi**2*E/(L/math.sqrt(l['Iw']/A))**2;Fz=pi**2*E/(L/math.sqrt(l['Iz']/A))**2;Ft=(pi**2*E*Cw/L**2+G*J)/(A*ro2)
        a_,b_=w0*w0/ro2,z0*z0/ro2
        # (F-Fw)(F-Fz)(F-Ft) - F²(F-Fz)a - F²(F-Fw)b = 0 → polinom katsayıları
        P1=np.poly1d([1,-Fw]);P2=np.poly1d([1,-Fz]);P3=np.poly1d([1,-Ft]);F2=np.poly1d([1,0,0])
        poly=P1*P2*P3-F2*P2*a_-F2*P1*b_;roots=[x.real for x in poly.r if abs(x.imag)<1e-9 and x.real>0];Fe=min(min(roots),Fw,Fz)
        lr=.45*math.sqrt(E/Fy);Fc=fcr(Fy,Fe);Ae=A
        for bw_,lam in [(pp['h'],pp['h']/t),(pp['b'],pp['b']/t)]:
            if lam>lr*math.sqrt(Fy/Fc):
                Fel=(1.49*lr/lam)**2*Fy;be=bw_*(1-.22*math.sqrt(Fel/Fc))*math.sqrt(Fel/Fc);Ae-=max(0,bw_-be)*t
        chk('L 200x100x10 FTB kübik kökü + narin kol etkin alanı (8.24)',near(r['Pc'],.9*Fc*Ae,1e-7),(r['Pc']/1e3,.9*Fc*Ae/1e3,'Fe',Fe,min(roots),'Ae/A',Ae/A))
        # --- 8) L 150x100x10 eğilme w (Denk 9.65–9.70), Lb=2 m ---
        l=await S('L 150x100x10');pp=l['p'];t=pp['t'];A=l['A'];Fy=275.;Lb=2000.
        r=await C({'n':'L 150x100x10','kl':'S275','L':2,'Mx':5})
        eP=l['eP'];Myw=Fy*l['Iw']/max(-eP['y0'],eP['y1']);iz=math.sqrt(l['Iz']/A)
        bw=l['B']/l['Iw']-2*r['z0'];Mn=1.5*Myw
        for s in (1,-1):
            q=4.4*s*abs(bw)*iz/(Lb*t);Mcr=9*E*A*iz*t/(8*Lb)*(math.sqrt(1+q*q)+q)
            m=min((1.92-1.17*math.sqrt(Myw/Mcr))*Myw,1.5*Myw) if Myw/Mcr<=1 else (.92-.17*Mcr/Myw)*Mcr
            Mn=min(Mn,m)
        # kol yerel burkulması: 150/10 = 15 > 0,54√(E/Fy) → kompakt değil; uç noktalar sayfadan
        toes=await ev(pg,"(()=>{const p=stlGet('L 150x100x10'),S=stlSec(p),lp=stlLoops(p).loops[0].L;return [lp.filter(q=>Math.abs(q[0]-p.b/2)<1e-9).map(q=>S.toP(q[0],q[1])),lp.filter(q=>Math.abs(q[1]-p.h/2)<1e-9).map(q=>S.toP(q[0],q[1]))]})()")
        lamp=.54*math.sqrt(E/Fy);lamr=.91*math.sqrt(E/Fy)
        for tp,lam in [(toes[0],pp['b']/t),(toes[1],pp['h']/t)]:
            if lam<=lamp: continue
            for s in (1,-1):
                d=max(s*q[1] for q in tp)
                if d<=0: continue
                Sc=l['Iw']/d;Mn=min(Mn,Fy*Sc*(2.43-1.72*lam*math.sqrt(Fy/E)) if lam<=lamr else .71*E/lam**2*Sc)
        chk('L 150x100x10 kuvvetli asal eksen Mn (akma, YBB βw, kol yerel)',near(r['Mcx'],.9*Mn,1e-9),(r['Mcx']/1e6,.9*Mn/1e6,'βw',bw))
        chk('βw ≈ AISC tablo işareti/büyüklüğü makul (|βw| < h)',abs(bw)<pp['h'],bw)
        # --- 9) tüm IPN/UPN/UPE/L: NaN yok ---
        r=await ev(pg,"(()=>{const bad=[];for(const p of stlAll().values()){if(!['IPN','UPN','UPE','L'].includes(p.f))continue;for(const P of [80,-80]){const r=stlChk({n:p.n,kl:'S355',yon:'gkt',L:3,P,Mx:2,My:.5,Vx:5,Vy:5,kaf:p.f==='L'?'uzay':undefined});const v=[r.Pc,r.Tc,r.Mcx,r.Mcy,r.comb].filter(x=>x!=null);if(r.err||v.some(x=>!isFinite(x)||x<=0)||r.rows.some(x=>x.v!=null&&!isFinite(x.v)))bad.push(p.n+' '+(r.err||''));}}return bad})()")
        chk('tüm U/IPN/L profillerinde sonlu sonuç',not r,r[:5])
        # --- 10) IPN 200 kesmede φ=1,0 (hadde I) ve gövde h geometriden ---
        n=await S('IPN 200');r=await C({'n':'IPN 200','kl':'S275','L':3,'Vx':50})
        lw=n['hw']/n['p']['tw'];chk('IPN 200 kesme (hadde I, φ = 1,0 koşulu)',near([x for x in r['rows'] if x[0].startswith('Kesme')][0][1],(1.0 if lw<=2.24*math.sqrt(E/275) else .9)*.6*275*200*n['p']['tw']/1e3,1e-9),lw)
        # --- 11) kart L seçenekleri ---
        r=await ev(pg,"(()=>{stlBuild(Object.assign({},STL0,{tur:'cerceve',nx:1,ny:1,nk:1,cp:'L 100x100x10'}));const e=doc.entities.find(e=>e.stl&&e.stl.n==='L 100x100x10')||doc.entities.find(e=>e.stl);e.stl.n='L 100x100x10';const c=stlCkCard(e);document.body.appendChild(c);const ss=[...c.querySelectorAll('select')].length;const tx=c.textContent;c.remove();return [ss,/Bağlı kol/.test(tx),/Eğilme w|Enkesit/.test(tx)]})()")
        chk('kart: korniyer seçenekleri',r[0]>=5 and r[1],r)
        chk('konsol hatası yok',not errs,errs)
        print('TAMAM' if ok else 'HATA VAR')
        await b.close()
asyncio.run(main())
