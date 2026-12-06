# t182 — Asansör kuyu dibi çukuru: derinlik, hacim formülle, radyede kuyu içi boşluk, çakışma 0 (radye + tekil), metrajda beton
import asyncio, sys, json
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
ok=True
def chk(ad,c,info=''):
    global ok;ok&=bool(c);print(('GEÇTİ' if c else 'KALDI'),ad,info)
Q=r"""(()=>{const m=um(),U=YON.uyg,P=doc.entities.filter(e=>e.ar&&e.ar.k==='kuyudibi'),R=doc.entities.find(e=>e.st&&e.st.k==='temel'&&e.st.tip==='radye'),lo=bldDoc().k.slice().sort((a,b)=>a.kot-b.kot)[0];
  const r=P.map(e=>{const b=OK.getBoundingBox(occShape(e)),mn=b.min?[b.min.x??b.min[0],b.min.y??b.min[1],b.min.z??b.min[2]]:[b.xmin,b.ymin,b.zmin],mx=b.max?[b.max.x??b.max[0],b.max.y??b.max[1],b.max.z??b.max[2]]:[b.xmax,b.ymax,b.zmax];
    const X=(mx[0]-mn[0])*m,Y=(mx[1]-mn[1])*m,Hh=(mx[2]-mn[2])*m,t=U.kuyuT/100,tb=e.ar.tb/100,tt=stCm(U.kuyuT),Pb=[[mn[0],mn[1]],[mx[0],mn[1]],[mx[0],mx[1]],[mn[0],mx[1]]],Pi=[[mn[0]+tt,mn[1]+tt],[mx[0]-tt,mn[1]+tt],[mx[0]-tt,mx[1]-tt],[mn[0]+tt,mx[1]-tt]],ring=OK.cut(stPrism(Pb,mn[2],mx[2]),stPrism(Pi,mn[2]+stCm(e.ar.tb),mx[2]+1));let fo=0;for(const q of doc.entities)if(q.st&&q.st.k==='temel'&&q.st.tip!=='radye'){try{fo+=OK.getVolume(OK.common(ring,occShape(q)))*m**3;}catch(er){}}const vf=X*Y*Hh-(X-2*t)*(Y-2*t)*(Hh-tb)-fo;return {v:okVol(e)*m**3,vf,top:mx[2]*m,bot:mn[2]*m,zv:(e.ar.z[0])*m+tb};});
  const cl=clashFind();let ov=[];for(const P0 of P)for(const q of doc.entities.filter(e=>(e.st||e.ar)&&e!==P0&&(e.t==='box'||e.t==='extrude'||e.br))){let v=0;try{v=OK.getVolume(OK.common(occShape(P0),occShape(q)))}catch(er){}if(v*m**3>1e-6)ov.push([q.ad,v*m**3]);}const q=insQ(doc.entities.filter(e=>e.st||e.ar)).filter(x=>/Betonarme betonu/.test(x.type)).reduce((a,x)=>a+x.vol,0);
  return {n:P.length,r,holes:R?(R.holes||[]).length:-1,Rz:R?[R.z*m,(R.z+R.h)*m]:null,lo:lo.kot,cl:cl.length,cls:cl.slice(0,4).map(c=>[c.a.ad,c.b.ad,c.v]),ov,msg:$('#modal')?$('#modal').textContent.match(/Kuyu dibi[^.]*\./g):null,q,dip:U.kuyuDip/100};})()"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg,errs=await setup(b,1360)
        for i in range(60):
            if await ev(pg,'!!OK'):break
            await pg.wait_for_timeout(500)
        for tem in ['radye','tekil','surekli']:
            await ev(pg,f"(()=>{{loadDoc(newDoc());S.ws='gen';wsSet('ins');binaBuild(Object.assign({{}},BINA0,{{nk:5,duv:false,pf:false,tem:'{tem}'}}));return 1}})()");await pg.wait_for_timeout(800)
            r=await ev(pg,Q);await ev(pg,'closeModal(false)');print(tem,json.dumps(r,ensure_ascii=False)[:700])
            chk(tem+': 1 kuyu dibi, iç boşluk tabanı en alt duraktan 1,30 m aşağıda',r['n']==1 and abs(r['r'][0]['zv']-(r['lo']-r['dip']))<1e-6,r['r'])
            chk(tem+': hacim = dış kutu − iç boşluk − temelle ortak kısım',abs(r['r'][0]['v']-r['r'][0]['vf'])<1e-6*r['r'][0]['vf'],r['r'][0])
            if tem=='radye':chk('radyede kuyu içi boşluk, çukur radyenin altında',r['holes']==1 and abs(r['r'][0]['top']-r['Rz'][0])<1e-6,(r['holes'],r['Rz'],r['r'][0]['top']))
            chk(tem+': çakışma yok (denetim + tüm elemanlarla kesin katı ortak hacmi 0)',r['cl']==0 and not r['ov'],(r['cls'],r['ov'],r['msg']))
        chk('tarayıcı hata kaydı boş',not errs,errs)
        await b.close()
    print('SONUÇ',ok);sys.exit(0 if ok else 1)
asyncio.run(main())
