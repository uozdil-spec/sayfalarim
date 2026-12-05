# t169: SAP2000 .s2k kabuk alanları — tablo tutarlılığı ve yük toplamları Pergel modeliyle aynı
import asyncio, sys, json, re, math
sys.path.insert(0,'/home/claude/work')
from t3 import *
from playwright.async_api import async_playwright
def parse(txt):
    T={};cur=None
    for ln in txt.split('\n'):
        m=re.match(r'^TABLE:\s+"(.+)"',ln)
        if m: cur=m.group(1);T.setdefault(cur,[]);continue
        if cur and ln.startswith('   '):
            d={};
            for k,v in re.findall(r'(\w+)=("[^"]*"|\S+)',ln): d[k]=v.strip('"')
            T[cur].append(d)
    return T
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg, errs = await setup(b, 1360)
        for i in range(40):
            if await ev(pg,'!!OK'):break
            await pg.wait_for_timeout(500)
        r=await ev(pg,r"""(()=>{doc.entities=[];binaBuild(Object.assign({},BINA0,{nk:2,dx:'3*5',dy:'2*5',sys:'A15',duv:true,mer:false,pf:false,ss:'1.2',s1:'.35'}));const y=yukDoc();y.kab=true;y.dos=true;y.crack=true;
          const M=s2kModel(y),txt=s2kText(M,y,depSp(y));const Lf=f=>{const a=M.J[f.i-1],b=M.J[f.j-1];return Math.hypot(b.x-a.x,b.y-a.y,b.z-a.z);},FI=new Map(M.F.map(f=>[f.id,f]));
          let ld=0;for(const l of M.LD)ld+=(l.wa+l.wb)/2*(l.rb-l.ra)*Lf(FI.get(l.f));let pl=0;for(const q of M.PL||[])pl+=q.P;let ar=0;const area=e=>{const P=e.n.map(i=>M.J[i-1]);const c=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],d1=[P[2].x-P[0].x,P[2].y-P[0].y,P[2].z-P[0].z],d2=[P[3].x-P[1].x,P[3].y-P[1].y,P[3].z-P[1].z];return Math.hypot(...c(d1,d2))/2;};
          for(const e of M.SH)if(e.pq)ar+=(e.pq.G+e.pq.Q)*area(e);
          return {txt,nSH:M.SH.length,nWall:M.SH.filter(e=>!e.slab).length,nSlab:M.SH.filter(e=>e.slab).length,ld,pl,ar,nJ:M.J.length,coords:M.J.map(j=>[j.x,j.y,j.z])};})()""")
        T=parse(r['txt'])
        A=T.get('CONNECTIVITY - AREA',[]);print('areas',len(A),'walls',r['nWall'],'slabs',r['nSlab'])
        assert len(A)==r['nSH']>0 and r['nWall']>0 and r['nSlab']>0
        js={int(d['Joint']) for d in T['JOINT COORDINATES']}; assert len(js)==r['nJ']
        for d in A: assert all(int(d['Joint'+str(k)]) in js for k in range(1,5)), d
        secs={d['Section']:d for d in T['AREA SECTION PROPERTIES']}; mats={d['Material'] for d in T['MATERIAL PROPERTIES 01 - GENERAL']}
        for s,d in secs.items(): assert d['Material'] in mats, s
        asg=T['AREA SECTION ASSIGNMENTS']; assert len(asg)==len(A) and all(d['Section'] in secs for d in asg)
        mod=T['AREA STIFFNESS MODIFIERS']; assert len(mod)==len(A)
        wl=[d for d in mod if float(d['WMod'])==1]; sl=[d for d in mod if float(d['WMod'])==0]
        assert len(wl)==r['nWall'] and len(sl)==r['nSlab']
        assert all(float(d['f11'])==.5 and float(d['m11'])==.25 for d in wl) and all(float(d['f11'])==.25 and float(d['m11'])==.25 for d in sl), 'TBDY Tablo 4.2'
        frames={int(d['Frame']) for d in T['CONNECTIVITY - FRAME']}
        fl=T['FRAME LOADS - DISTRIBUTED']; assert all(int(d['Frame']) in frames for d in fl)
        sfl=sum((float(d['FOverLA'])+float(d['FOverLB']))/2*(float(d['AbsDistB'])-float(d['AbsDistA'])) for d in fl)
        # alan yükü: s2k'daki UnifLoad × alan (koordinatlardan)
        C={int(d['Joint']):(float(d['XorR']),float(d['Y']),float(d['Z'])) for d in T['JOINT COORDINATES']};con={int(d['Area']):[int(d['Joint'+str(k)]) for k in range(1,5)] for d in A}
        def ar(i):
            P=[C[j] for j in con[i]];d1=[P[2][k]-P[0][k] for k in range(3)];d2=[P[3][k]-P[1][k] for k in range(3)];c=[d1[1]*d2[2]-d1[2]*d2[1],d1[2]*d2[0]-d1[0]*d2[2],d1[0]*d2[1]-d1[1]*d2[0]];return math.hypot(*c)/2
        sal=sum(float(d['UnifLoad'])*ar(int(d['Area'])) for d in T.get('AREA LOADS - UNIFORM',[]))
        spl=sum(-float(d['F3']) for d in T.get('JOINT LOADS - FORCE',[]))
        print('çubuk yükü',round(sfl,3),'/',round(r['ld'],3),' alan yükü',round(sal,3),'/',round(r['ar'],3),' düğüm',round(spl,3),'/',round(r['pl'],3))
        assert abs(sfl-r['ld'])<1e-3*max(1,r['ld']) and abs(sal-r['ar'])<1e-3*r['ar'] and abs(spl-r['pl'])<1e-3*max(1,r['pl'])
        # perdelerin çubuk hâli dosyada yok, kiriş parçaları var
        print('frames',len(frames),'restraints',len(T['JOINT RESTRAINT ASSIGNMENTS']),'diaphragm joints',len(T['JOINT CONSTRAINT ASSIGNMENTS']))
        open('/tmp/pergel_kabuk.s2k','w').write(r['txt'])
        print('errs',errs); assert not errs, errs
        await b.close()
asyncio.run(main())
