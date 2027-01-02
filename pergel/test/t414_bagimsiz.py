# bağımsız 3B çerçeve çözümü (numpy, sık ağ), Pergel kodundan hiçbir şey kullanmaz
import numpy as np,sys
E=(3250*30**.5+14000)*1e3;G=E/2.4
def sec(b,h):
    a,c=max(b,h),min(b,h);return b*h,b*h**3/12,h*b**3/12,a*c**3*(1/3-.21*c/a*(1-c**4/(12*a**4)))
def ke(L,s,sh):
    A,I3,I2,J=s;As=A*5/6 if sh else 0;k=np.zeros((12,12))
    def f(i,j,v):
        k[i,j]+=v
        if i!=j:k[j,i]+=v
    for (a,b,v) in((0,6,E*A/L),(3,9,G*J/L)):f(a,a,v);f(b,b,v);f(a,b,-v)
    for (v1,t1,v2,t2,I,sg) in((1,5,7,11,I3,1),(2,4,8,10,I2,-1)):
        p=12*E*I/(G*As*L*L) if sh else 0;c=E*I/L**3/(1+p)
        f(v1,v1,12*c);f(v2,v2,12*c);f(v1,v2,-12*c);f(v1,t1,sg*6*c*L);f(v1,t2,sg*6*c*L);f(v2,t1,-sg*6*c*L);f(v2,t2,-sg*6*c*L);f(t1,t1,(4+p)*c*L*L);f(t2,t2,(4+p)*c*L*L);f(t1,t2,(2-p)*c*L*L)
    return k
def solve(beams,h=3.,sh=False,dia=True,wc=25*.16):
    nodes=[];ix={}
    def nd(p):
        q=tuple(round(v,6) for v in p)
        if q not in ix:ix[q]=len(nodes);nodes.append(q)
        return ix[q]
    els=[]
    for c in((0,0),(6,0),(6,6),(0,6)):els.append((nd((*c,0)),nd((*c,h)),sec(.4,.4),wc,'c'))
    pts=[];
    def cut(a,b,o):
        out={0.,1.};a,b=np.array(a,float),np.array(b,float);d=b-a
        for p,q in o:
            p,q=np.array(p,float),np.array(q,float);e=q-p;D=d[0]*e[1]-d[1]*e[0]
            if abs(D)<1e-9:continue
            w=p-a;t=(w[0]*e[1]-w[1]*e[0])/D;r=(w[0]*d[1]-w[1]*d[0])/D
            if 1e-6<t<1-1e-6 and -1e-6<=r<=1+1e-6:out.add(round(t,9))
        return sorted(out)
    bi=[]
    for a,b in beams:
        ts=cut(a,b,[x for x in beams if x!=(a,b)]);a0,b0=np.array(a,float),np.array(b,float);seg=[]
        for s0,s1 in zip(ts,ts[1:]):
            p,q=a0+(b0-a0)*s0,a0+(b0-a0)*s1;seg.append(len(els));els.append((nd((*p,h)),nd((*q,h)),sec(.25,.5),3.125,'b'))
        bi.append(seg)
    n=len(nodes);K=np.zeros((6*n,6*n));F=np.zeros(6*n);ld=[]
    for (i,j,s,w,t) in els:
        P,Q=np.array(nodes[i]),np.array(nodes[j]);L=np.linalg.norm(Q-P);x=(Q-P)/L
        y=np.array([1.,0,0]) if t=='c' else np.array([0,0,1.]);z=np.cross(x,y);R=np.array([x,y,z]);T=np.kron(np.eye(4),R)
        k=ke(L,s,sh);d=np.r_[i*6:i*6+6,j*6:j*6+6];K[np.ix_(d,d)]+=T.T@k@T
        g=R@np.array([0,0,-w]);f=np.zeros(12);f[[0,6]]=g[0]*L/2;f[[1,7]]=g[1]*L/2;f[5]=g[1]*L*L/12;f[11]=-f[5];f[[2,8]]=g[2]*L/2;f[4]=-g[2]*L*L/12;f[10]=-f[4]
        F[d]+=T.T@f;ld.append((d,T,k,f,g[1],L))
    fix=[6*i+c for i,p in enumerate(nodes) if p[2]==0 for c in range(6)]
    if dia:  # rijit diyafram: ana serbestlik T matrisi
        top=[i for i,p in enumerate(nodes) if p[2]>0];c=np.mean([nodes[i][:2] for i in top],0)
        keep=[6*i+a for i in range(n) for a in range(6) if nodes[i][2]==0 or a in(2,3,4)]
        Tm=np.zeros((6*n,len(keep)+3));[Tm.__setitem__((k,a),1) for a,k in enumerate(keep)]
        for i in top:
            m=len(keep);dx,dy=nodes[i][0]-c[0],nodes[i][1]-c[1];Tm[6*i,m]=1;Tm[6*i,m+2]=-dy;Tm[6*i+1,m+1]=1;Tm[6*i+1,m+2]=dx;Tm[6*i+5,m+2]=1
        fr=[a for a in range(Tm.shape[1]) if not(a<len(keep) and keep[a] in set(fix))];Tm=Tm[:,fr]
    else:
        fr=[a for a in range(6*n) if a not in set(fix)];Tm=np.eye(6*n)[:,fr]
    u=Tm@np.linalg.solve(Tm.T@K@Tm,Tm.T@F)
    out=[]
    for seg in bi:
        M=[];V=[]
        for e in seg:
            d,T,k,f,q,L=ld[e];r=k@(T@u[d])-f
            for x in np.linspace(0,L,4001):M.append(-(r[5]-r[1]*x-q*x*x/2));V.append(r[1]+q*x)
        out.append((min(M),max(M),V[0],V[-1]))
    return out
main=[((0,0),(6,0)),((6,0),(6,6)),((0,6),(6,6)),((0,0),(0,6))]
for nm,k in (('yok',[]),('iki uc',[((3,0),(3,6))]),('bir uc kolonda',[((0,0),(6,3))]),('kesisen',[((3,0),(3,6)),((0,2),(6,2))])):
    for sh in(False,True):
        print(nm,'kayma' if sh else 'euler',[tuple(round(float(v),4) for v in r) for r in solve(main+k,sh=sh)])
