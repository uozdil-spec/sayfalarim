# Pergel TET10 ağını OpenSees TenNodeTetrahedron ile çöz, yer değiştirmeleri karşılaştır
import json, sys, numpy as np
import openseespy.opensees as ops
D=json.load(open(sys.argv[1]));out={}
for name,m in D.items():
    X=np.array(m['X']).reshape(-1,3);T=np.array(m['T']).reshape(-1,10);nn=len(X);fix=np.array(m['fix']).reshape(-1,3);F=np.array(m['F']).reshape(-1,3)
    ops.wipe();ops.model('basic','-ndm',3,'-ndf',3)
    for i,p in enumerate(X):ops.node(i+1,*p)
    for i in range(nn):
        if fix[i].any():ops.fix(i+1,*[int(v) for v in fix[i]])
    ops.nDMaterial('ElasticIsotropic',1,m['E'],m['nu'])
    for e,t in enumerate(T):ops.element('TenNodeTetrahedron',e+1,*[int(k)+1 for k in t],1)
    ops.timeSeries('Linear',1);ops.pattern('Plain',1,1)
    for i in range(nn):
        if np.any(F[i]!=0):ops.load(i+1,*F[i])
    ops.constraints('Plain');ops.numberer('RCM');ops.system('UmfPack');ops.algorithm('Linear');ops.integrator('LoadControl',1);ops.analysis('Static');ops.analyze(1)
    u=np.array([ops.nodeDisp(i+1) for i in range(nn)]);uP=np.array(m['u']).reshape(-1,3)
    out[name]={'fark':float(np.max(np.abs(u-uP))/np.max(np.abs(uP))),'umax_os':float(np.max(np.abs(u))),'umax_pg':float(np.max(np.abs(uP)))}
    print(name,out[name])
json.dump(out,open(sys.argv[2],'w'))
