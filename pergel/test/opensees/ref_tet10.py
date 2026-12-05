# Bağımsız denetim: Pergel'in TET10 ağını ve yük/mesnet vektörlerini scipy ile ayrı yazılmış bir TET10 çözücüsünde çöz
# (şekil fonksiyonları ayrı yazıldı, 5 noktalı Keast kuralı (derece 3) — Pergel 4 noktalı kullanır, doğrudan seyrek çözüm — Pergel PCG)
import json, sys, numpy as np, scipy.sparse as sp, scipy.sparse.linalg as sl
D=json.load(open(sys.argv[1]));out={}
E10=[(0,1),(1,2),(0,2),(0,3),(1,3),(2,3)]
def dN(L):
    # L: 4 barisentrik; d/d(xi,eta,zeta) with L0=1-xi-eta-zeta
    dLd=np.array([[-1,1,0,0],[-1,0,1,0],[-1,0,0,1]],float)
    dNdL=np.zeros((10,4))
    for k in range(4): dNdL[k,k]=4*L[k]-1
    for w,(a,b) in enumerate(E10): dNdL[4+w,a]=4*L[b];dNdL[4+w,b]=4*L[a]
    return dNdL@dLd.T   # 10×3
QP=[((.25,.25,.25,.25),-4/5),((1/2,1/6,1/6,1/6),9/20),((1/6,1/2,1/6,1/6),9/20),((1/6,1/6,1/2,1/6),9/20),((1/6,1/6,1/6,1/2),9/20)]
for name,m in D.items():
    X=np.array(m['X']).reshape(-1,3);T=np.array(m['T']).reshape(-1,10);n=len(X);E,nu=m['E'],m['nu']
    lam=E*nu/((1+nu)*(1-2*nu));mu=E/(2*(1+nu));C=np.zeros((6,6));C[:3,:3]=lam;C[[0,1,2],[0,1,2]]+=2*mu;C[[3,4,5],[3,4,5]]=mu
    rows=[];cols=[];vals=[]
    for t in T:
        xe=X[t];Ke=np.zeros((30,30))
        for L,w in QP:
            d=dN(L);J=d.T@xe;dx=d@np.linalg.inv(J).T;det=np.linalg.det(J)
            B=np.zeros((6,30))
            for k in range(10):
                gx,gy,gz=dx[k];B[0,3*k]=gx;B[1,3*k+1]=gy;B[2,3*k+2]=gz;B[3,3*k]=gy;B[3,3*k+1]=gx;B[4,3*k+1]=gz;B[4,3*k+2]=gy;B[5,3*k]=gz;B[5,3*k+2]=gx
            Ke+=B.T@C@B*det*w/6
        dof=np.array([[3*i,3*i+1,3*i+2] for i in t]).ravel()
        rows.append(np.repeat(dof,30));cols.append(np.tile(dof,30));vals.append(Ke.ravel())
    K=sp.csr_matrix((np.concatenate(vals),(np.concatenate(rows),np.concatenate(cols))),shape=(3*n,3*n))
    fx=np.array(m['fix'],bool);F=np.array(m['F']);free=np.where(~fx)[0]
    u=np.zeros(3*n);u[free]=sl.spsolve(K[free][:,free].tocsc(),F[free])
    uP=np.array(m['u']);out[name]={'fark':float(np.max(np.abs(u-uP))/np.max(np.abs(uP))),'umin_ref':float(u[2::3].min()),'umin_pg':float(uP[2::3].min())}
    print(name,out[name])
json.dump(out,open(sys.argv[2],'w'))
