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
        chk('örnek: 1 merdiven (2 kat), tip U',len(s)==1 and s[0]['tip']=='U')
        x=s[0];xs=[p[0] for p in x['F']];ys=[p[1] for p in x['F']]
        chk('örnek: merdiven arka cephe orta gözde (x 5–10, y 4,5–9), net içinde',min(xs)>=5.2-1e-6 and max(xs)<=9.8+1e-6 and max(ys)<=9-.3+1e-6 and min(ys)>=4.5+.15-1e-6,(min(xs),max(xs),min(ys),max(ys)))
        chk('örnek: iç tarafta ≥1,20 m kat holü',min(ys)-(4.5+.15)>=1.2-1e-6,min(ys))
        chk('örnek: giriş kapısı merdivenle aynı gözde (ön cephe x 5–10)',any(5<q['x']<10 and abs(q['y'])<1e-6 for q in r['door']),r['door'])
        chk('örnek: çakışma yok',r['clash']==0,r['clash'])
        V=await ev(pg,"(()=>{const e=doc.entities.find(e=>e.ar&&e.ar.k==='merdiven'),a=e.ar,mU=um(),A=a.rr/100,B=a.g/100,w=a.kw/100,ts=a.ts/100;return okVol(e)*mU**3;})()")
        a=x['a']/100;bb=x['b']/100;w=x['kw']/100;ts=.15;import math
        def fl(n):
            # profil alanı (stairProf): basamak üçgenleri + plak
            H=n*a;L=(n-1)*bb;ca=bb/math.hypot(bb,a);dz=ts/ca;x0=dz*bb/a
            P=[(0,0)]
            for i in range(n):
                P.append((i*bb,(i+1)*a))
                if i<n-1:P.append(((i+1)*bb,(i+1)*a))
            P.append((L,H-dz));P.append((min(x0,L*.5),0))
            return abs(sum(P[i][0]*P[(i+1)%len(P)][1]-P[(i+1)%len(P)][0]*P[i][1] for i in range(len(P)))/2)*w
        land=x['La']/100*x['W']/100*ts
        print('hacim',V,fl(x['n1'])+fl(x['n2'])+land)
        chk('örnek: merdiven hacmi ≤ iki kol + sahanlık (birleşimde örtüşme düşer), %2 içinde',V<=fl(x['n1'])+fl(x['n2'])+land+1e-9 and V>.98*(fl(x['n1'])+fl(x['n2'])+land),V)
        h=await ev(pg,"(()=>{const k2=bldDoc().k.find(k=>k.kot>0).id,mU=um(),sl=doc.entities.filter(e=>isSL(e)&&e.kat===k2&&e.st.zt==null);return sl.reduce((t,e)=>t+okVol(e)*mU**3,0);})()")
        h1=await ev(pg,"(()=>{const k1=bldDoc().k.find(k=>k.kot===0).id,mU=um(),sl=doc.entities.filter(e=>isSL(e)&&e.kat===k1&&e.st.zt==null);return sl.reduce((t,e)=>t+okVol(e)*mU**3,0);})()")
        print('döşeme hacmi zemin/üst',h1,h)
        chk('döşeme boşluğu: merdivenli kat döşemesi = üst kat döşemesi − boşluk (L×W×0,15)',abs((h-h1)-x['L']*x['W']/100*.15)<1e-3,(h-h1,x['L']*x['W']/100*.15))
        # sığmayan tasarım → değişir
        await ev(pg,"(()=>{const c=Object.assign({},BINA0,{nk:2,dx:'3*4',dy:'2*3.5',duv:false,pf:false});binaBuild(c);return true;})()");await pg.wait_for_timeout(800)
        r2=await ev(pg,Q);print(r2['dx'],r2['dy'],r2['msg'][:300])
        chk('küçük göz: tasarım değişti (açıklık büyütüldü), merdiven yönetmeliğe uygun konuldu, çakışma yok',r2['dx']!='3*4' or r2['dy']!='2*3.5',(r2['dx'],r2['dy']))
        chk('küçük göz: uyarı penceresinde açıklama',('Tasarım değiştirildi' in r2['msg']) and len(r2['st'])==1 and r2['clash']==0,len(r2['st']))
        # 5 kat → asansörlü, a ≤ 18
        await ev(pg,"(()=>{const c=Object.assign({},BINA0,{nk:5,duv:false,pf:false});binaBuild(c);return true;})()");await pg.wait_for_timeout(800)
        r3=await ev(pg,Q);print([ (q['n'],q['a']) for q in r3['st']])
        chk('5 kat: asansörlü bina, 4 merdiven, a ≤ 18, aynı göz üst üste',len(r3['st'])==4 and all(q['a']<=18 for q in r3['st']) and len({json.dumps([round(v,3) for p in q['F'] for v in p]) for q in r3['st']})==1 and r3['clash']==0)
        # elle merdiven aracı uyarısı
        t=await ev(pg,"(()=>{S.ar=Object.assign(S.ar||{},{merdiven:{w:100,r:18,g:27,ts:15}});setTool('merdiven');const n0=doc.entities.length;tool.point([0,0,0]);tool.point([5/um(),0,0]);const m=$('#toast').textContent;setTool(null);return m+' |n '+(doc.entities.length-n0);})()")
        print(t);chk('elle merdiven: yönetmelik uyarısı (rıht, kol genişliği)',('md. 31' in t),t)
        chk('tarayıcı hata kaydı boş',not errs,errs)
        await b.close()
    print('SONUÇ',ok);sys.exit(0 if ok else 1)
asyncio.run(main())
