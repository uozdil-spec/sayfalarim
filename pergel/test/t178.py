# t178 — Merdiven: İmar Yön. md. 31 (a ≤ 16/18, 2a+b 60–64, b ≥ 27, kol/sahanlık ≥ 1,20), sahanlıklı U merdiven, cephe gözü + kat holü, sığmazsa tasarım değişir, döşeme boşluğu, çakışma yok
import asyncio, sys, json
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
ok=True
def chk(ad,c,info=''):
    global ok;ok&=bool(c);print(('GEÇTİ' if c else 'KALDI'),ad,info)
Q=r"""(()=>{const st=doc.entities.filter(e=>e.ar&&e.ar.k==='merdiven'),mU=um(),out=st.map(e=>{const a=e.ar,F=planFoot(e).map(p=>p.map(v=>v*mU)),bb=new THREE.Box3().setFromObject(e._mesh||new THREE.Object3D());return {tip:a.tip,n:a.n,n1:a.n1,n2:a.n2,a:a.rr,b:a.g,kw:a.kw,W:a.w,L:a.L,La:a.La,F,vol:okVol(e)*mU**3,kat:e.kat};});
  const sl=doc.entities.filter(e=>isSL(e)&&e.st.zt==null),dor=doc.entities.filter(e=>e.ar&&e.ar.k==='duvar').flatMap(e=>(e.ar.ac||[]).filter(q=>q.k==='kapi').map(q=>({x:(e.wa.a[0]+(e.wa.b[0]-e.wa.a[0])*q.s/Math.hypot(e.wa.b[0]-e.wa.a[0],e.wa.b[1]-e.wa.a[1]))*mU,y:e.wa.a[1]*mU})));
  return {st:out,clash:clashFind(null).length,dx:S.axg&&S.axg.dx,dy:S.axg&&S.axg.dy,door:dor,msg:$('#modal')?$('#modal').textContent:'',nk:bldDoc().k.length};})()"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg,errs=await setup(b,1360)
        for i in range(60):
            if await ev(pg,'!!OK'):break
            await pg.wait_for_timeout(500)
        d=await ev(pg,"[stairDesign(3,{asn:false}),stairDesign(3,{asn:true}),stairDesign(3.2,{asn:false})]")
        for x in d:
            chk('tasarım H=%s asn=%s: a %.2f ≤ %d, 2a+b %.2f, b %.1f ≥ 27, hata yok'%(x['H'],x['asn'],x['a'],x['amax'],2*x['a']+x['b'],x['b']),x['a']<=x['amax']+1e-9 and 60<=2*x['a']+x['b']<=64 and x['b']>=27 and not x['err'] and abs(x['n']*x['a']-x['H'])<1e-9)
        chk('asansörsüz 3 m: 19 rıht 15,79 cm, U kolları 10+9',d[0]['n']==19 and d[0]['n1']==10 and d[0]['n2']==9,(d[0]['n'],d[0]['a']))
        chk('denetim: 17 cm asansörsüz, 2a+b 66, b 26, kol 100 → 3 uyarı',len(await ev(pg,"stairChk(17,32,100,false)"))==3 and len(await ev(pg,"stairChk(17,26,100,false)"))==3)
        # örnek bina
        await ev(pg,"doc.entities=[];insSample();true");await pg.wait_for_timeout(1500)
        r=await ev(pg,Q);print(json.dumps(r,ensure_ascii=False)[:900])
        s=r['st']
        chk('örnek: 2 merdiven (2 kat; en üst kattan çatıya çıkış, md. 31/1-b), tip U',len(s)==2 and all(q['tip']=='U' for q in s))
        x=s[0];xs=[p[0] for p in x['F']];ys=[p[1] for p in x['F']]
        chk('örnek: merdiven arka cephe orta gözde (x 5–10, y 4,5–9), net içinde',min(xs)>=5.2-1e-6 and max(xs)<=9.8+1e-6 and max(ys)<=9-.3+1e-6 and min(ys)>=4.5+.15-1e-6,(min(xs),max(xs),min(ys),max(ys)))
        chk('örnek: iç tarafta ≥1,20 m kat holü',min(ys)-(4.5+.15)>=1.2-1e-6,min(ys))
        chk('örnek: giriş kapısı merdivenle aynı gözde (ön cephe x 5–10)',any(5<q['x']<10 and abs(q['y'])<1e-6 for q in r['door']),r['door'])
        chk('örnek: çakışma yok',r['clash']==0,r['clash'])
        V=await ev(pg,"(()=>{const e=doc.entities.find(e=>e.ar&&e.ar.k==='merdiven'),a=e.ar,mU=um(),A=a.rr/100,B=a.g/100,w=a.kw/100,ts=a.ts/100;return okVol(e)*mU**3;})()")
        a=x['a']/100;bb=x['b']/100;w=x['kw']/100;ts=.15;import math
        def uprof(n,a,b,ts,eS,eE,tL):
            H=n*a;Lx=(n-1)*b;dz=ts*math.hypot(a,b)/b;zs=lambda X:a+a/b*X-dz;xz=lambda z:(z-a+dz)*b/a;P=[]
            if eS>0:P+= [(-eS,-tL),(-eS,0)]
            P.append((0,0))
            for i in range(n):
                P.append((i*b,(i+1)*a))
                if i<n-1:P.append(((i+1)*b,(i+1)*a))
            if eE>0:
                P+=[(Lx+eE,H),(Lx+eE,H-tL)];P.append((min(xz(H-tL),Lx+eE-1e-6),H-tL))
            else:P.append((Lx,zs(Lx)))
            if eS>0:P.append((max(xz(-tL),-eS+1e-6),-tL))
            else:
                x0=xz(0)
                if x0>b*.05:P.append((x0,0))
                else:P+=[(b*.5,zs(b*.5)),(b*.5,0)]
            return P
        def area(P):return abs(sum(P[i][0]*P[(i+1)%len(P)][1]-P[(i+1)%len(P)][0]*P[i][1] for i in range(len(P))))/2
        def clip(P,keep):
            out=[]
            for i in range(len(P)):
                A=P[i];B=P[(i+1)%len(P)];ia=keep(A)>=0;ib=keep(B)>=0
                if ia:out.append(A)
                if ia!=ib:
                    t=keep(A)/(keep(A)-keep(B));out.append((A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t))
            return out
        land=x['La']/100*x['W']/100*ts
        eS=max(.30,ts*3);P1=uprof(x['n1'],a,bb,ts,0,.10,ts);P2=uprof(x['n2'],a,bb,ts,eS,0,ts);Lx1=(x['n1']-1)*bb
        exp=(area(P1)-area(clip(P1,lambda p:p[0]-Lx1)))*w+(area(P2)-area(clip(P2,lambda p:-p[0])))*w+land
        fl=lambda n:0
        print('hacim',V,exp)
        ns=await ev(pg,"OK.getSubShapes(occShape(doc.entities.find(e=>e.ar&&e.ar.k==='merdiven')),'solid').length")
        chk('örnek: merdiven tek kesin katı (kollar ve sahanlık birleşik), hacim = kollar + sahanlık − bindirmeler (elle, ±%0,1)',ns==1 and abs(V/exp-1)<1e-3,(ns,V,exp))
        h=await ev(pg,"(()=>{const k2=bldDoc().k.find(k=>k.kot>0).id,mU=um(),sl=doc.entities.filter(e=>isSL(e)&&e.kat===k2&&e.st.zt==null);return sl.reduce((t,e)=>t+okVol(e)*mU**3,0);})()")
        h1=await ev(pg,"(()=>{const k1=bldDoc().k.find(k=>k.kot===0).id,mU=um(),sl=doc.entities.filter(e=>isSL(e)&&e.kat===k1&&e.st.zt==null);return sl.reduce((t,e)=>t+okVol(e)*mU**3,0);})()")
        print('döşeme hacmi zemin/üst',h1,h)
        full=await ev(pg,"(()=>{const mU=um();return doc.entities.filter(e=>isSL(e)&&e.st.zt==null).reduce((t,e)=>t+ (e.st.P?Math.abs(e.st.P.reduce((a,p,i,P)=>a+p[0]*P[(i+1)%P.length][1]-P[(i+1)%P.length][0]*p[1],0))/2*mU*mU*.15:0),0);})()")
        print('kaba döşeme',full)
        chk('döşeme boşluğu: her katta (boşluk boyu)×W×0,15 düşer (zemin ve çatı döşemesi)',abs(h-h1)<1e-6 and abs((16.713-h1)-x['L']*x['W']/100*.15)<1e-6,(16.713-h1,x['L']*x['W']/100*.15))
        kv=await ev(pg,"(()=>{const e=doc.entities.find(e=>e.ar&&e.ar.k==='kova');if(!e)return null;const mU=um(),top=bldDoc().k.reduce((a,k)=>k.kot>a.kot?k:a);return {z:e.ar.z.map(v=>v*mU),zr:top.kot+top.h,vol:okVol(e)*mU**3,L:e.ar.L,w:e.ar.w};})()")
        print('kova',kv)
        chk('çatıda merdiven evi (kova): çatı kotundan 2,52 m, kapı boşluklu',kv and abs(kv['z'][0]-kv['zr'])<1e-6 and abs(kv['z'][1]-kv['zr']-2.52)<1e-6,kv)
        if kv:
            Lo=kv['L'];Wo=kv['w']/100;t=.19
            Vfull=Lo*Wo*2.52-(Lo-2*t)*(Wo-2*t)*2.40-.9*t*2.1
            chk('kova hacmi = dış kutu − iç boşluk − kapı (elle)',abs(kv['vol']-Vfull)<1e-6,(kv['vol'],Vfull))
        # sığmayan tasarım → değişir
        await ev(pg,"(()=>{const c=Object.assign({},BINA0,{nk:2,dx:'3*4',dy:'2*3.5',duv:false,pf:false});binaBuild(c);return true;})()");await pg.wait_for_timeout(800)
        r2=await ev(pg,Q);print(r2['dx'],r2['dy'],r2['msg'][:300])
        chk('küçük göz: tasarım değişti (açıklık büyütüldü), merdiven yönetmeliğe uygun konuldu, çakışma yok',r2['dx']!='3*4' or r2['dy']!='2*3.5',(r2['dx'],r2['dy']))
        chk('küçük göz: uyarı penceresinde açıklama',('Tasarım değiştirildi' in r2['msg']) and len(r2['st'])==2 and r2['clash']==0,len(r2['st']))
        # 5 kat → asansörlü, a ≤ 18
        await ev(pg,"(()=>{const c=Object.assign({},BINA0,{nk:5,duv:false,pf:false});binaBuild(c);return true;})()");await pg.wait_for_timeout(800)
        r3=await ev(pg,Q);print([ (q['n'],q['a']) for q in r3['st']])
        chk('5 kat: asansörlü bina, 5 merdiven (çatıya dahil), a ≤ 18, aynı göz üst üste',len(r3['st'])==5 and all(q['a']<=18 for q in r3['st']) and len({json.dumps([round(v,3) for p in q['F'] for v in p]) for q in r3['st']})==1 and r3['clash']==0)
        OV=r"""(()=>{const mU=um(),K=OK,A=doc.entities.filter(e=>e.ar&&(e.ar.k==='asansor'||e.ar.k==='kova'||e.ar.k==='merdiven')),S2=doc.entities.filter(e=>e.st&&e.st.zt==null&&(e.st.k==='kolon'||e.st.k==='kiris'||e.st.k==='perde'||e.st.k==='doseme'));let v=0,bad=[];
          for(const a of A)for(const b of S2){if(a.kat!==b.kat&&!(a.ar.k==='kova'))continue;let w=0;try{w=Math.abs(K.getVolume(K.common(occShape(a),occShape(b))));}catch(er){}if(w*mU**3>1e-6){v+=w*mU**3;bad.push(a.ad+'/'+b.ad);}}
          const sh=doc.entities.filter(e=>e.ar&&e.ar.k==='asansor'),tp=sh.filter(e=>e.ar.tepe);return {tp:tp.length,tz:tp.map(e=>+((e.ar.z[1]-e.ar.z[0])*mU*100).toFixed(3)),n:sh.length,yer:sh.filter(e=>e.ar.yer).length,v,bad:bad.slice(0,6),msg:$('#modal').textContent};})()"""
        a5=await ev(pg,OV);print('asansör 5',{k:a5[k] for k in ('n','tp','tz','yer','v','bad')})
        chk('5 kat: her katta asansör kuyusu (5) + çatıda kuyu üst boşluğu (360 − 300 + 12 kapak = 72 cm), çakışma 0',a5['n']==6 and a5['tp']==1 and abs(a5['tz'][0]-72)<1e-6 and a5['yer']==0 and a5['v']<1e-6,a5)
        chk('5 kat: pencerede asansör (md. 5/27, 34) bilgisi',('asansör zorunlu' in a5['msg']),a5['msg'][-300:])
        await ev(pg,"(()=>{const c=Object.assign({},BINA0,{nk:3,duv:false,pf:false});binaBuild(c);return true;})()");await pg.wait_for_timeout(800)
        a3=await ev(pg,OV);print('asansör 3',{k:a3[k] for k in ('n','yer','v','bad')})
        chk('3 kat: asansör YERİ (3 kuyu, döşeme kesilmez, tepe yok), çakışma 0',a3['n']==3 and a3['tp']==0 and a3['yer']==3 and a3['v']<1e-6 and 'YERİ' in a3['msg'],a3)
        await ev(pg,"(()=>{const c=Object.assign({},BINA0,{nk:8,dx:'4*5',duv:false,pf:false});binaBuild(c);return true;})()");await pg.wait_for_timeout(800)
        r8=await ev(pg,Q);print('8 kat',len(r8['st']),r8['msg'][-400:])
        chk('8 kat (yapı yük. 24 m > 21,50): 2 merdiven grubu (16) ya da açıklama',len(r8['st'])==16 or 'ikinci merdivene uygun' in r8['msg'],len(r8['st']))
        # elle merdiven aracı uyarısı
        t=await ev(pg,"(()=>{S.ar=Object.assign(S.ar||{},{merdiven:{w:100,r:18,g:27,ts:15}});setTool('merdiven');const n0=doc.entities.length;tool.point([0,0,0]);tool.point([5/um(),0,0]);const m=$('#toast').textContent;setTool(null);return m+' |n '+(doc.entities.length-n0);})()")
        print(t);chk('elle merdiven: yönetmelik uyarısı (rıht, kol genişliği)',('md. 31' in t),t)
        chk('tarayıcı hata kaydı boş',not errs,errs)
        await b.close()
    print('SONUÇ',ok);sys.exit(0 if ok else 1)
asyncio.run(main())
