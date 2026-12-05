# OpenSees ile bağımsız çözüm ve Pergel karşılaştırması
import json, sys, math, numpy as np
import openseespy.opensees as ops
D=json.load(open(sys.argv[1]))
def axes(A,B,ang):
    d=np.array(B)-np.array(A);L=np.linalg.norm(d);x=d/L
    if abs(x[2])>.999: a=math.radians(ang);y=np.array([math.cos(a),math.sin(a),0.])
    else: y=np.array([-x[2]*x[0],-x[2]*x[1],1-x[2]*x[2]]);y/=np.linalg.norm(y)
    return L,np.array([x,y,np.cross(x,y)])
def tJ(a,b):
    if a<b:a,b=b,a
    return a*b**3*(1/3-.21*b/a*(1-b**4/(12*a**4)))
def ec(fck): return (3250*math.sqrt(fck)+14000)*1000
NSUB=96
def build(m, pdelta=False, crack=None, noload=False, shell='ShellMITC4'):
    ops.wipe();ops.model('basic','-ndm',3,'-ndf',6)
    J=m['J'];nJ=len(J)
    for i,p in enumerate(J): ops.node(i+1,*p)
    for s in m['sup']: ops.fix(s,1,1,1,1,1,1)
    nxt=[nJ+1]
    def newnode(p):
        t=nxt[0];nxt[0]+=1;ops.node(t,*p);return t
    # diyafram ana düğümleri
    mst=[]
    for k,(js,ms) in enumerate(zip(m['dia'],m['masters'])):
        t=newnode([ms['xc'],ms['yc'],ms['z']]);ops.fix(t,0,0,1,1,1,0);ops.rigidDiaphragm(3,t,*js);mst.append(t)
    ld={}
    for l in m['LD']: ld.setdefault(l['f'],[]).append(l)
    ops.timeSeries('Linear',1);ops.pattern('Plain',1,1)
    eles={};tt=[0];et=[0]
    for f in m['F']:
        A=J[f['i']-1];B=J[f['j']-1];L,R=axes(A,B,f['ang'])
        E=ec(f['fck']);G=E/2.4;t2,t3=f['t2'],f['t3'];Ar=t2*t3;cm=(crack or {}).get(f['k'],1)
        Iz=t2*t3**3/12*cm;Iy=t3*t2**3/12*cm;Jt=tJ(t3,t2);As=Ar*5/6
        tt[0]+=1;ops.geomTransf('PDelta' if pdelta else 'Linear',tt[0],*R[2])
        loads=[] if noload else ld.get(f['id'],[])
        brk=sorted(set([0,1]+[l['ra'] for l in loads]+[l['rb'] for l in loads]+[i/NSUB for i in range(NSUB+1)])) if loads else [0,1]
        brk=[b for i,b in enumerate(brk) if i==0 or b-brk[i-1]>1e-9]
        nodes=[f['i']]+[newnode(list(np.array(A)+(np.array(B)-np.array(A))*b)) for b in brk[1:-1]]+[f['j']]
        ids=[]
        for s in range(len(brk)-1):
            et[0]+=1;ops.element('ElasticTimoshenkoBeam',et[0],nodes[s],nodes[s+1],E,G,Ar,Jt,Iy,Iz,As,As,tt[0])
            a,b=brk[s],brk[s+1];xm=(a+b)/2
            w=25*Ar*f['wf']
            for l in loads:
                if l['ra']-1e-9<=xm<=l['rb']+1e-9:
                    # parça ortalaması (doğrusal yükün parça üzerindeki ortalaması = orta nokta değeri)
                    w+=l['wa']+(l['wb']-l['wa'])*(xm-l['ra'])/max(l['rb']-l['ra'],1e-12)
            ql=R@np.array([0,0,-w])
            ops.eleLoad('-ele',et[0],'-type','-beamUniform',ql[1],ql[2],ql[0])
            ids.append(et[0])
        eles[f['id']]=ids
    sec={}
    for e in m.get('SH',[]):
        key=(e['E'],e['t'])
        if key not in sec:
            sec[key]=len(sec)+1;ops.section('ElasticMembranePlateSection',sec[key],e['E'],e['nu'],e['t'],0.0)
        et[0]+=1;ops.element(shell,et[0],*e['n'],sec[key])
        if not noload:
            for n in e['n']: ops.load(n,0,0,-e['w']/4,0,0,0)
    for p in m['PL']: ops.load(p['j'],0,0,-p['P'],0,0,0)
    for k,t in enumerate(mst):
        ms=m['masters'][k];mm=m['mass'][k];ops.mass(t,mm,mm,0,0,0,mm*(ms['Lx']**2+ms['Ly']**2)/12 or mm)
    return mst,eles,nJ
def setup_an():
    ops.constraints('Transformation');ops.numberer('RCM');ops.system('UmfPack');ops.algorithm('Linear');ops.integrator('LoadControl',1);ops.analysis('Static')
def rel(a,b):
    a=np.asarray(a,float);b=np.asarray(b,float);return float(np.max(np.abs(a-b))/max(np.max(np.abs(b)),1e-30))
res={}
m=D['perdeli_kab']
for shell in ('ShellDKGQ','ShellMITC4'):
    r={}
    mst,eles,nJ=build(m,shell=shell);setup_an();ops.analyze(1);ops.reactions()
    u=np.array([ops.nodeDisp(j+1) for j in range(nJ)]).ravel();uP=np.array(m['uS'])
    r['Rz']=(sum(ops.nodeReaction(s)[2] for s in m['sup']),m['Rz']['z'])
    r['u_grav']=rel(u,uP);r['dz']=(float(u[2::6].min()),float(uP[2::6].min()))
    build(m,noload=True,shell=shell);lam=ops.eigen(6);T=[2*math.pi/math.sqrt(l) for l in lam];r['T_os']=T;r['T_pg']=m['T'][:6];r['T_fark']=max(abs(a-b)/b for a,b in zip(T,m['T'][:6]))
    for d,ci in (('X',0),('Y',1)):
        E=m['elf'][d];mst,eles,nJ=build(m,shell=shell);ops.remove('loadPattern',1)
        ops.timeSeries('Linear',5);ops.pattern('Plain',5,5)
        for k,t in enumerate(mst):
            f=E['Fi'][k];tq=f*.05*(E['Lx'][k] if ci else E['Ly'][k]);F=[0]*6;F[ci]=f;F[5]=tq;ops.load(t,*F)
        setup_an();ops.analyze(1);ue=np.array([ops.nodeDisp(j+1) for j in range(nJ)]).ravel();uPe=np.array(E['u'])/E['bII']
        r['tepe_'+d]=(float(np.max(np.abs(ue[ci::6]))),float(np.max(np.abs(uPe[ci::6]))));r['tepe_fark_'+d]=r['tepe_'+d][0]/r['tepe_'+d][1]-1
    res[shell]=r;print(shell,json.dumps(r))
json.dump(res,open(sys.argv[2],'w'),indent=1)
