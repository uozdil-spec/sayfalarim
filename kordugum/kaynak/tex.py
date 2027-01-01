import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as gf, zoom
rng=np.random.default_rng(7)
N=2048
def noise(sx,sy,n=N,wrap=True):
    a=rng.standard_normal((n,n)); a=gf(a,(sy,sx),mode='wrap' if wrap else 'reflect'); return (a-a.mean())/a.std()
def mix(stops,t):
    t=np.clip(t,0,1); xs=[s[0] for s in stops]; return np.stack([np.interp(t,xs,[s[1][k] for s in stops]) for k in range(3)],-1)
def save(a,n,q=80): Image.fromarray(np.clip(a,0,255).astype(np.uint8)).save(f'tex/{n}.webp',quality=q,method=6)
yy,xx=np.mgrid[0:N,0:N]/N
def wood(name,stops,freq,warp,pore,figure,cx=.35,cy=-1.3,contrast=1.):
    # kesme tahta: uzaktaki özden çıkan halkalar + lif boyunca uzun bozulma (lif yönü x)
    w=noise(520,92)*warp+noise(240,32)*warp*.32+noise(160,9)*warp*.05
    d=np.sqrt(((xx-cx)*.34)**2+(yy-cy)**2)+w*.02
    p=d*freq; fr=p-np.floor(p)
    late=np.where(fr<.78,(fr/.78)**2.4,1-(fr-.78)/.22)            # yaz odunu: yavaş koyulaşır, keskin biter
    k=np.floor(p).astype(int); amp=(np.sin(k*12.9898)*43758.5453)%1; late=late*(.45+.55*amp)
    fib=noise(120,.7)*.6+noise(34,.5)*.45+noise(300,4)*.5
    flame=noise(52,180)*figure
    t=.5+contrast*(.42*(late-.35))+.085*fib+.05*noise(600,240)+.05*flame
    c=mix(stops,t)
    # gözenekler: lif boyunca kısa koyu çizikler
    s=(rng.random((N,N))>1-.0013*pore).astype(float); s=gf(s,(.5,9)); s=s/s.max(); s*= .5+.5*late
    c*= (1-np.clip(s*1.9,0,.62))[...,None]
    save(c,name); return t
wood('ceviz',[(0,(132,90,60)),(.35,(102,66,42)),(.6,(76,47,30)),(.85,(50,30,19)),(1,(30,17,11))],17,1.5,1.1,.9)
wood('mese',[(0,(222,184,132)),(.35,(203,160,106)),(.6,(182,137,85)),(.85,(150,107,62)),(1,(118,80,44))],22,1.0,1.9,.5,contrast=.9)
wood('abanoz',[(0,(70,54,44)),(.4,(44,34,29)),(.7,(27,21,18)),(1,(13,10,9))],26,1.1,.8,.5)
wood('zeytin',[(0,(214,170,104)),(.3,(190,140,78)),(.55,(160,110,56)),(.8,(104,66,32)),(1,(62,37,18))],11,3.6,.35,1.2,contrast=1.25)
# mermer: koyu zemin, altın/beyaz damar
def ridged(sc): 
    a=sum(noise(sc/2**o,sc/2**o)/2**(o*.9) for o in range(7)); a/=a.std(); return a
a=ridged(300); b=ridged(190); v1=np.exp(-(np.abs(a)/.03)); v2=np.exp(-(np.abs(b+.5)/.022)); cl=ridged(240)
base=mix([(0,(13,15,19)),(.5,(24,27,33)),(1,(46,50,58))],.5+.2*cl)
m=np.clip(.5+.5*noise(140,140),0,1)
base=base*.8; base=base+(np.array([196,154,92])-base)*(v1*m)[...,None]*1.25; base=base+(np.array([214,214,212])-base)*(v2*(1-m))[...,None]*.85
save(base,'mermer')
def nrm(h,k,name,q=90):
    gx=(np.roll(h,-1,1)-np.roll(h,1,1))*k; gy=(np.roll(h,1,0)-np.roll(h,-1,0))*k; l=np.sqrt(gx**2+gy**2+1)
    save(np.stack([(-gx/l*.5+.5)*255,(-gy/l*.5+.5)*255,(1/l*.5+.5)*255],-1),name,q)
# keten dokuma 256 (döşenebilir): 32 tel
n=256; T=32; Y,X=np.mgrid[0:n,0:n]; u=X/n*T; v=Y/n*T
def tn(ax): 
    r=rng.normal(1,.10,T); return r
ru=tn(0); rv=tn(1); iu=np.floor(u).astype(int)%T; iv=np.floor(v).astype(int)%T
fu=u%1-.5; fv=v%1-.5; over=((iu+iv)%2==0)
hx=np.sqrt(np.clip(1-(fu*2/ru[iu])**2,0,1))*(.55+.45*np.cos(fv*np.pi)*np.where(over,1,-.6)); hy=np.sqrt(np.clip(1-(fv*2/rv[iv])**2,0,1))*(.55+.45*np.cos(fu*np.pi)*np.where(over,-.6,1))
h=np.maximum(hx,hy)+gf(rng.standard_normal((n,n)),.6,mode='wrap')*.12
nrm(h,1.6,'keten_n'); g=np.clip(h/h.max(),0,1); save(np.repeat((90+165*g)[...,None],3,-1),'keten',88)
# ip lifi 256 (döşenebilir): u boyunca eğik iplikçikler
def fibre(name,cnt,amp,k,slant):
    ph=(v/T*cnt+u/T*slant); f=ph%1; idx=np.floor(ph).astype(int)%cnt; j=rng.normal(1,.16,cnt)[idx]
    h=np.sqrt(np.clip(1-((f-.5)*2)**2,0,1))*j
    lif=gf(rng.standard_normal((n,n)),(.5,5),mode='wrap'); lif/=lif.std(); h=h+lif*amp
    nrm(h,k,name+'_n'); g=(h-h.min())/(h.max()-h.min()); save(np.repeat((255*(.42+.58*g))[...,None],3,-1),name,88)
fibre('pamuk',9,.22,2.1,4); fibre('jut',7,.42,2.6,4); fibre('ipek',18,.07,1.,5)
