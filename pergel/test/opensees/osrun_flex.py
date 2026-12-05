# Esnek döşeme: OpenSees ile bağımsız çözüm (ShellDKGQ kabuk döşeme, ElasticTimoshenkoBeam, perde rijit bağı = rigidDiaphragm(perde düğümü), Pergel düğüm kütleleri)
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
ec=lambda fck:(3250*math.sqrt(fck)+14000)*1000
def build(m):
    ops.wipe();ops.model('basic','-ndm',3,'-ndf',6)
    for i,p in enumerate(m['J']): ops.node(i+1,*p)
    for s in m['sup']: ops.fix(s,1,1,1,1,1,1)
    for k,f in enumerate(m['F']):
        A=m['J'][f['i']-1];B=m['J'][f['j']-1];L,R=axes(A,B,f['ang']);E=ec(f['fck']);G=E/2.4;t2,t3=f['t2'],f['t3'];Ar=t2*t3
        ops.geomTransf('Linear',k+1,*R[2]);ops.element('ElasticTimoshenkoBeam',k+1,f['i'],f['j'],E,G,Ar,tJ(t3,t2),t3*t2**3/12,t2*t3**3/12,Ar*5/6,Ar*5/6,k+1)
    sec={};et=len(m['F'])
    for e in m['SH']:
        key=(e['E'],e['t'])
        if key not in sec: sec[key]=len(sec)+1;ops.section('ElasticMembranePlateSection',sec[key],e['E'],e['nu'],e['t'],0.0)
        et+=1;ops.element('ShellDKGQ',et,*e['n'],sec[key])
    grp={}
    for j,jw in m['slv']: grp.setdefault(jw,[]).append(j)
    for jw,js in grp.items(): ops.rigidDiaphragm(3,jw,*js)
    for ms in m['masters']:
        for j,mm in ms['mw']: ops.mass(j,mm,mm,0,0,0,0)
def an():
    ops.constraints('Transformation');ops.numberer('RCM');ops.system('UmfPack');ops.algorithm('Linear');ops.integrator('LoadControl',1);ops.analysis('Static')
res={};ok=True
for name,m in D.items():
    build(m);n=6;lam=ops.eigen(n);T=[2*math.pi/math.sqrt(l) for l in lam];Tp=m['T'][:n]
    r={'T_os':T,'T_pg':Tp,'T_fark':max(abs(a-b)/b for a,b in zip(T,Tp))}
    for d,ci in (('X',0),('Y',1)):
        build(m);E=m['elf'][d];ops.timeSeries('Linear',1);ops.pattern('Plain',1,1)
        for i,ms in enumerate(m['masters']):
            f=E['Fi'][i];Mt=f*.05*(ms['Lx'] if ci else ms['Ly'])
            for j,mm in ms['mw']:
                x,y=m['J'][j-1][0],m['J'][j-1][1];F=[0.]*6;F[ci]+=f*mm/ms['mt'];F[0]+=-Mt*mm*(y-ms['yc'])/ms['Ip'];F[1]+=Mt*mm*(x-ms['xc'])/ms['Ip'];ops.load(j,*F)
        an();ops.analyze(1);nJ=len(m['J']);u=np.array([ops.nodeDisp(j+1) for j in range(nJ)]).ravel();uP=np.array(E['u'])/E['bII']
        ix=np.r_[0:nJ*6].reshape(nJ,6)[:,:2].ravel()
        r['u_'+d]=float(np.max(np.abs(u[ix]-uP[ix]))/np.max(np.abs(uP[ix])));r['tepe_'+d]=(float(np.max(np.abs(u[ci::6]))),float(np.max(np.abs(uP[ci::6]))))
    res[name]=r;print(name,json.dumps(r))
json.dump(res,open(sys.argv[2],'w'),indent=1)
