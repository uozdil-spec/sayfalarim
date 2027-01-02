"""Pergel'den bağımsız denetim çözücüsü (yalnız numpy): esneklik yöntemiyle Timoshenko çubuk, yoğun matris, kısıt dönüşümüyle rijit kat diyaframı,
kütle/kütle merkezi örnekleme noktalarından, TBDY 2018 spektrumu + 4.7 eşdeğer deprem yükü + ±%5 ek dışmerkezlik + Dbi elden yazıldı.
Girdi: dump.json (Pergel'in modeli ve sonuçları). Çıktı: en büyük bağıl farklar."""
import json,sys,math
import numpy as np
g=9.81
FsC=([.25,.5,.75,1,1.25,1.5],[1.3,1.3,1.2,1.2,1.2,1.2]);F1C=([.1,.2,.3,.4,.5,.6],[1.5,1.5,1.5,1.5,1.5,1.4])  # Tablo 2.1, 2.2 ZC
SYS={'A11':(8,3,.1),'A15':(7,2.5,.07),'C11':(8,3,.08)}  # Tablo 4.1, 4.7.3.4
gp,gw=np.polynomial.legendre.leggauss(12)
def sec(s,k,crack,bag=0):
    if 'pr' in s: p=s['pr'];return dict(E=p['E'],G=p['G'],A=p['A'],I3=p['I3'],I2=p['I2'],J=p['J'],As2=p['As'],As3=p['As'],w=None)
    a,b=s['t3'],s['t2'];fck=float(s['mat'][1:]);E=(3250*math.sqrt(fck)+14000)*1e3
    c={'kiris':.15 if bag else .35,'kolon':.7,'perde':.5}[k] if crack else 1;cv=.5 if crack and k=='perde' else 1
    hi,lo=max(a,b),min(a,b)
    # dikdörtgen burulma sabiti: seri çözüm (Timoshenko–Goodier)
    Jt=hi*lo**3/3*(1-192*lo/(math.pi**5*hi)*sum(math.tanh(n*math.pi*hi/(2*lo))/n**5 for n in range(1,200,2)))
    return dict(E=E,G=E/2.4,A=a*b,I3=b*a**3/12*c,I2=a*b**3/12*c,J=Jt,As2=a*b*5/6*cv,As3=a*b*5/6*cv)
def plane(L,EI,GA):  # j ucunda [v,θ] ← [V,M]; konsol i'de ankastre
    return np.linalg.inv(np.array([[L**3/(3*EI)+L/GA,L*L/(2*EI)],[L*L/(2*EI),L/EI]]))
def elem(L,s):
    Kj=np.zeros((6,6));Kj[0,0]=s['E']*s['A']/L;Kj[3,3]=s['G']*s['J']/L
    a=plane(L,s['E']*s['I3'],s['G']*s['As2']);Kj[np.ix_([1,5],[1,5])]=a
    b=plane(L,s['E']*s['I2'],s['G']*s['As3']);S=np.diag([1,-1]);Kj[np.ix_([2,4],[2,4])]=S@b@S
    H=np.eye(6);H[5,1]=L;H[4,2]=-L   # i ucundaki denge: S_i = -H S_j
    B=np.vstack([-H,np.eye(6)]);return B@Kj@B.T,Kj,B
def fef(L,s,pts,q):  # q(x): yerel yayılı yük vektörü (x,y,z) kN/m → uç kuvvetleri (elemanın düğüme değil, düğümün elemana uyguladığı)
    Kj=elem(L,s)[1];u=np.zeros(6);P=np.zeros(3);M=np.zeros(3)
    for a,b in zip(pts[:-1],pts[1:]):
        for t,w in zip(gp,gw):
            x=(a+b)/2+(b-a)/2*t;dx=w*(b-a)/2;p=q(x)*dx;P+=p;M+=np.array([0,-x*p[2],x*p[1]])
            # konsolda x'teki tekil p için j ucu yer değiştirmesi
            u[0]+=p[0]*x/(s['E']*s['A'])
            for c,(EI,GA),r,sg in ((1,(s['E']*s['I3'],s['G']*s['As2']),5,1),(2,(s['E']*s['I2'],s['G']*s['As3']),4,-1)):
                th=x*x/(2*EI);u[c]+=p[c]*(x**3/(3*EI)+x/GA+th*(L-x));u[r]+=sg*p[c]*th
    Sj=-Kj@u;Si=np.zeros(6);Si[:3]=-P-Sj[:3];Si[3]=-Sj[3];Si[4]=-M[1]-Sj[4]+L*Sj[2];Si[5]=-M[2]-Sj[5]-L*Sj[1]
    return np.concatenate([Si,Sj])
def run(D):
    M,y,cr,R=D['M'],D['y'],D['crack'],D['r'];J=np.array([[p['x'],p['y'],p['z']] for p in M['J']]);nJ=len(J);SE=dict(M['SEC']);sup=set(M['sup'])
    n=.3;K=np.zeros((6*nJ,6*nJ));F={c:np.zeros(6*nJ) for c in 'DGQ'};EL=[];lv=[J[d['js'][0]-1,2] for d in M['dia']];ms=[[] for _ in lv];ext=[[] for _ in lv]
    LD={}
    for l in M['LD']: LD.setdefault(l['f'],[]).append(l)
    for idx,f in enumerate(M['F'],1):
        a,b=J[f['i']-1],J[f['j']-1];d=b-a;L=np.linalg.norm(d);x=d/L;s=sec(SE[f['sec']],f['k'],cr,f.get('bg',0))
        if abs(x[2])>.999: t=math.radians(f['ang']);yv=np.array([math.cos(t),math.sin(t),0])
        else: z=np.array([0,0,1.]);yv=z-x*(x@z);yv/=np.linalg.norm(yv)
        Rm=np.array([x,yv,np.cross(x,yv)]);T=np.kron(np.eye(4),Rm);k,_,_=elem(L,s)
        w=25*s['A'];gz=lambda v:Rm@np.array([0,0,-v])
        fe={'D':fef(L,s,[0,L],lambda X:gz(w)),'G':np.zeros(12),'Q':np.zeros(12)};pts=[(w,0,L,1,w)]
        for l in LD.get(idx,[]):
            A0,B0=l['ra']*L,l['rb']*L;q=lambda X,l=l,A0=A0,B0=B0:l['wa']+(l['wb']-l['wa'])*(X-A0)/(B0-A0)
            fe[l['pat']]=fe[l['pat']]+fef(L,s,[A0,B0],lambda X:gz(q(X)));
            for t,ww in zip(gp,gw):
                X=(A0+B0)/2+(B0-A0)/2*t;ms_=(1 if l['pat']=='G' else n)*q(X)*ww*(B0-A0)/2
                ms[[i for i,z in enumerate(lv) if abs(z-a[2])<1e-6][0]].append((ms_,*(a+x*X)[:2]))
        dof=[(f['i']-1)*6+c for c in range(6)]+[(f['j']-1)*6+c for c in range(6)]
        K[np.ix_(dof,dof)]+=T.T@k@T
        for c in 'DGQ': F[c][dof]-=T.T@fe[c]
        EL.append((dof,T,k,fe))
        W=w*L
        if f['k']=='kiris':
            i=[i for i,z in enumerate(lv) if abs(z-a[2])<1e-6][0]
            for t,ww in zip(gp,gw): ms[i].append((W*ww/2,*(a+d*(1+t)/2)[:2]))
        else:
            S=SE[f['sec']];u=yv[:2];v=np.array([-u[1],u[0]])
            for P in (a,b):
                for i,z in enumerate(lv):
                    if abs(z-P[2])>1e-6: continue
                    for s1 in(-1,1):
                        for s2 in(-1,1): ext[i].append(P[:2]+s1*S['t3']/2*u+s2*S['t2']/2*v)
                    if 'pr' in S: ms[i].append((W/2,P[0],P[1]))
                    else:
                        for t,w1 in zip(gp,gw):
                            for t2,w2 in zip(gp,gw): ms[i].append((W/2*w1*w2/4,*(P[:2]+t*S['t3']/2*u+t2*S['t2']/2*v)))
    N=len(lv);mas=[]
    for i in range(N):
        A=np.array(ms[i]);m=A[:,0].sum();xc=(A[:,0]@A[:,1])/m;yc=(A[:,0]@A[:,2])/m;r2=(A[:,0]@((A[:,1]-xc)**2+(A[:,2]-yc)**2))/m;E=np.array(ext[i]);mas.append((m/g,xc,yc,r2,np.ptp(E[:,0]),np.ptp(E[:,1])))
    # kısıt dönüşümü u = C q
    free=[];C=[];lev={j-1:i for i,d in enumerate(M['dia']) for j in d['js']};cols=0;rows=[]
    ent=[];nq=3*N
    for j in range(nJ):
        if j+1 in sup: continue
        if j in lev:
            i=lev[j];m=mas[i];b=3*i;ent+=[(6*j,b,1),(6*j,b+2,-(J[j,1]-m[2])),(6*j+1,b+1,1),(6*j+1,b+2,J[j,0]-m[1]),(6*j+5,b+2,1)];r=[2,3,4]
        else: r=range(6)
        for c in r: ent.append((6*j+c,nq,1));nq+=1
    C=np.zeros((6*nJ,nq))
    for r,c,v in ent: C[r,c]=v
    for q in M.get('rig',[]):  # rijit kol (TBDY 4.5.3.8): s düğümü w düğümüyle rijit cisim gibi; yatay hareket ve θz zaten diyaframdan
        a,b=q['w']-1,q['s']-1;d=J[b]-J[a];C[6*b+2]=C[6*a+2]+C[6*a+3]*d[1]-C[6*a+4]*d[0];C[6*b+3]=C[6*a+3];C[6*b+4]=C[6*a+4]
    use=np.abs(C).sum(0)>0;pos=np.cumsum(use)-1;C=C[:,use];nq=C.shape[1];assert use[:3*N].all()
    Kq=C.T@K@C;inv=lambda f:C@np.linalg.solve(Kq,f)
    U={c:inv(C.T@F[c]) for c in 'DGQ'}
    # modlar
    m0=3*N;Kc=Kq[:m0,:m0]-Kq[:m0,m0:]@np.linalg.solve(Kq[m0:,m0:],Kq[m0:,:m0]);Md=np.array([v for m in mas for v in (m[0],m[0],m[0]*m[3])]);h=1/np.sqrt(Md)
    w2,ph=np.linalg.eigh(h[:,None]*Kc*h);phi=h[:,None]*ph;TT=2*math.pi/np.sqrt(w2);ma=np.array([m[0] for m in mas]);mt=ma.sum()
    SDS=y['ss']*np.interp(y['ss'],*FsC);SD1=y['s1']*np.interp(y['s1'],*F1C);TA,TB=.2*SD1/SDS,SD1/SDS;RR,DD,Ct=SYS[y['sys']]
    def Sae(T,SDS=SDS,SD1=SD1):
        TA,TB=.2*SD1/SDS,SD1/SDS;return (.4+.6*T/TA)*SDS if T<TA else SDS if T<=TB else SD1/T if T<=6 else SD1*6/T/T
    SaR=lambda T:Sae(T)/(RR if T>TB else DD+(RR-DD)*T/TB)
    H=np.array(lv)-min(J[:,2]);out={'T':TT[::1][:6],'mas':mas,'elf':{}}
    ver=[(k-1) for k in ()]
    vert=[(f['i']-1,f['j']-1) for f in M['F'] if f['k']!='kiris'];stl=y['sys'][0]=='C'
    for ci,d in enumerate('XY'):
        part=[(ma@phi[[3*i+ci for i in range(N)],k])**2 for k in range(m0)];T1=TT[int(np.argmax(part))];TpA=Ct*max(H)**.75;Tp=min(T1,1.4*TpA)
        V=max(mt*SaR(Tp)*g,.04*mt*SDS*g);dF=.0075*N*V;Fi=(V-dF)*ma*H/(ma@H);Fi[-1]+=dF
        e=np.array([.05*(m[5] if ci==0 else m[4]) for m in mas])
        def sol(f,t):
            q=np.zeros(nq);q[[3*i+ci for i in range(N)]]=f;q[[3*i+2 for i in range(N)]]=t;return inv(q)
        def drift(u): return [[u[6*b+ci]-u[6*a+ci] for a,b in vert if abs(J[b,2]-z)<1e-6] for z in lv]
        eta=np.zeros(N)
        for sg in(1,-1):
            for i,q in enumerate(drift(sol(Fi,sg*Fi*e))): eta[i]=max(eta[i],max(q)/((max(q)+min(q))/2))
        Db=np.where(eta>1.2,(eta/1.2)**2,1);up,um=sol(Fi,Fi*e*Db),sol(Fi,-Fi*e*Db)
        kd=mt*SaR(T1)*g/V;dr=[RR*kd*max(max(map(abs,a)),max(map(abs,b))) for a,b in zip(drift(up),drift(um))]
        # Ch, κ: 4.9.2.2, 4.9.1.4
        Ch=1 if stl else .5;hk=np.diff(np.concatenate([[0],H]));Vi=np.cumsum(Fi[::-1])[::-1]*kd
        th=[kd*max(abs(np.mean(a)),abs(np.mean(b)))*ma[i:].sum()*g/(Vi[i]*hk[i]) for i,(a,b) in enumerate(zip(drift(up),drift(um)))];lim=.12*DD/(Ch*RR);bII=max(1,.88+Ch*RR*max(th)/DD) if max(th)>lim else 1
        U['E'+d]=up*bII;U['E'+d+'m']=um*bII;S3,S31=y['ss3'],y['s13'];lam=Sae(T1,S3*np.interp(S3,*FsC),S31*np.interp(S31,*F1C))/Sae(T1)
        out['elf'][d]=dict(V=V,Fi=Fi,T1=T1,eta=eta,Dbi=Db,dr=dr,lim=.008*(.5 if stl else 1),lam=lam,th=th,tl=lim,bII=bII)
    out['el']={c:np.array([k@(T@u[dof])+(fe[c] if c in 'DGQ' else 0) for dof,T,k,fe in EL]) for c,u in U.items()}
    return out
def rel(a,b):
    a,b=np.asarray(a,float),np.asarray(b,float);return float(np.max(np.abs(a-b))/max(1e-9,np.max(np.abs(b))))
def izd(a,s):  # iç kuvvet özeti: sabit katsayılı üç toplam (eleman i, bileşen c)
    a=np.asarray(a,float);i,c=np.indices(a.shape);return [float((a*np.cos(s*1.7+i*(.37+.11*s)+c*(1.3-.2*s))).sum()) for s in range(3)]
def tam(D):  # TBDY 4.5.8.3: depremsiz düşey yük (D0, G0, Q0) brüt kesitle
    o=run(D)
    if D['crack']:
        b=run(dict(D,crack=False))['el']
        for c in 'DGQ': o['el'][c+'0']=b[c]
    return o
if __name__=='__main__':
    X=json.load(open(sys.argv[1]));bad=0
    for k,D in X.items():
        o,r=tam(D),D['r'];res={'T':rel(r['T'],o['T'][:len(r['T'])]),'kütle':rel([m['m'] for m in r['masters']],[m[0] for m in o['mas']]),'merkez':max(abs(a['x']-b[1])+abs(a['y']-b[2]) for a,b in zip(r['masters'],o['mas'])),'Iθ/m':rel([m['r2'] for m in r['masters']],[m[3] for m in o['mas']]),'kat boyutu':max(abs(a['Lx']-b[4])+abs(a['Ly']-b[5]) for a,b in zip(r['masters'],o['mas']))}
        for d in 'XY':
            for q in ('V','Fi','T1','eta','Dbi','dr','lim','lam','th','tl','bII'): res[q+d]=rel(r['elf'][d][q],o['elf'][d][q])
        for c in o['el']: res['iç kuvvet '+c]=rel(r['el'][c],o['el'][c])
        w=sorted(res.items(),key=lambda t:-t[1]);tol=1e-6;n=[x for x in w if x[1]>tol];bad+=len(n)
        print(k,len(res),'büyüklük; en büyük fark','%s %.1e'%w[0],'| ηbi X %.3f Y %.3f'%(max(o['elf']['X']['eta']),max(o['elf']['Y']['eta'])),'|','TAMAM' if not n else 'FARKLI: '+', '.join('%s %.1e'%x for x in n[:12]))
    if len(sys.argv)>2:
        B={}
        for k,D in X.items():
            o=tam(D);f=lambda v:[float('%.10g'%x) for x in np.ravel(v)]
            B[k]=dict(T=f(o['T']),m=f([m[0] for m in o['mas']]),x=f([m[1] for m in o['mas']]),y=f([m[2] for m in o['mas']]),r2=f([m[3] for m in o['mas']]),elf={d:{q:f(v) for q,v in e.items()} for d,e in o['elf'].items()},el={c:f(izd(a,0)) for c,a in o['el'].items()})
        json.dump(B,open(sys.argv[2],'w'),separators=(',',':'))
    print('TAMAM' if not bad else 'FARKLI %d'%bad);sys.exit(bool(bad))
