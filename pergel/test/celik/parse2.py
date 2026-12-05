import re, json, math
T=open('/home/claude/work/yon/kaynak/profiller_imo.txt').read().split('\n')
def num(s):
    s=s.replace(',','.').replace('*','').strip()
    try: return float(s)
    except: return None
lib=[]
# ---- TS 6475 ince etli kutu (satır 209..~290)
TC={38:1,46:1.25,54:1.5,65:2,78:2.5,89:3,96:4,103:5}
rows=[]
for i in range(209,400):
    l=T[i]
    if 'TS 5317' in l: break
    toks=[(m.start(),m.group()) for m in re.finditer(r'\S+',l)]
    if not toks: continue
    H=None;B=None;vals=[]
    for p,t in toks:
        if p<8 and re.match(r'^\d+$',t): H=float(t)
        elif 8<=p<20 and re.match(r'^\d+$',t): B=float(t)
        elif p>=34:
            v=num(t)
            if v is None: continue
            c=min(TC,key=lambda c:abs(c-p))
            if abs(c-p)<=4: vals.append((TC[c],v))
    rows.append(dict(H=H,B=B,vals=vals))
labels=[k for k,r in enumerate(rows) if r['H'] is not None]
def sharp(H,B,t): return .785*2*t*(H+B-2*t)/100
for k,r in enumerate(rows):
    if r['B'] is None or not r['vals']: continue
    cand=set()
    if r['H'] is not None: cand.add(r['H'])
    prv=[rows[j]['H'] for j in labels if j<k];nxt=[rows[j]['H'] for j in labels if j>k]
    if prv: cand.add(prv[-1])
    if nxt: cand.add(nxt[0])
    t0,v0=r['vals'][0]
    H=min(cand,key=lambda h:abs(sharp(h,r['B'],t0)/v0-1) if h>=r['B'] else 9)
    for t,v in r['vals']:
        lib.append(dict(n='Kutu %gx%gx%g'%(H,r['B'],t),k='kutu',h=H,b=r['B'],t=t,g=v,a=round(v/.785,3),src='TS 6475'))
# ---- TS 5317 kalın etli dikdörtgen + kare (iki sütun)
start=[i for i,l in enumerate(T) if 'Kalın Etli Dikdörtgen' in l][0]
end=[i for i,l in enumerate(T) if l.strip().startswith('Borular')][0]
cur={0:None,1:None}
for i in range(start,end):
    l=T[i]
    if 'Kalın Etli Kare' in l: cur={0:None,1:None}
    for side,(a,b) in enumerate(((0,47),(47,200))):
        seg=l[a:b].split()
        if not seg: continue
        if re.match(r'^\d+x\d+$',seg[0]): cur[side]=seg[0];seg=seg[1:]
        v=[num(s) for s in seg]
        if len(v)==3 and None not in v and cur[side]:
            H,B=map(float,cur[side].split('x'));t,g,A=v
            lib.append(dict(n='Kutu %gx%gx%g'%(H,B,t),k='kutu',h=H,b=B,t=t,g=g,a=A,src='TS 5317'))
# ---- Borular
for i in range(end,end+250):
    l=T[i].replace('*',' ')
    s=l.split()
    if len(s)>=11 and all(num(x) is not None for x in s[:11]):
        D,t,M,A,AS,I,ii,W,Wp,It,Ct=[num(x) for x in s[:11]]
        if D<10 or t>D/2: continue
        lib.append(dict(n='Boru Ø%gx%g'%(D,t),k='boru',d=D,t=t,g=M,a=A,I=I,i=ii,W=W,Wp=Wp,src='İMO boru'))
# ---- Köşebentler (L): eşit ve farklı kollu, DIN 1028 küçükler ayrı
for l in T:
    m=re.match(r'^\s*L\s*(\d+)x(\d+)x(\d+)\s+(.*)$',l)
    if not m: continue
    a,b,t=map(float,m.group(1,2,3));v=[num(x) for x in m.group(4).split()]
    if None in v: continue
    if a==b:
        G,h,tt,r1,r2,A=v[:6];I=v[10] if len(v)>10 else None;W=v[11] if len(v)>11 else None;ii=v[12] if len(v)>12 else None
        lib.append(dict(n='L %gx%gx%g'%(a,b,t),k='L',h=a,b=b,t=t,g=G,a=A,Iy=I,Wy=W,iy=ii,src='İMO L eşit'))
    else:
        G,h,bb,tt,r1,r2,A,Iy,Wy,iy,Iz,Wz,iz=v[:13]
        lib.append(dict(n='L %gx%gx%g'%(a,b,t),k='L',h=a,b=b,t=t,g=G,a=A,Iy=Iy,Wy=Wy,iy=iy,Iz=Iz,Wz=Wz,iz=iz,src='İMO L farklı'))
# küçük eşit köşebentler (DIN 1028): kol boyu grup ortasındaki 'NNx' satırında; satırlar önceki/sonraki etikete alan uyumuyla atanır
s0=[i for i,l in enumerate(T) if 'Çeliği (DIN 1028)' in l][0];rows=[];labs=[]
for i in range(s0,s0+400):
    l=T[i];s=l.split()
    if not s: continue
    if re.match(r'^L\s*\d+x',l.strip()): break
    m=re.match(r'^(\d+)x$',s[0])
    if m:
        a=float(m.group(1));labs.append((len(rows),a));v=[num(x) for x in s[1:]]
        if len(v)>=7 and None not in v[:7] and v[0]==v[2]: rows.append((v[0],v[5],v[6]))
        continue
    v=[num(x) for x in s]
    if len(v)>=4 and None not in v[:4] and v[0]==v[1] and v[0]<=30: rows.append((v[0],v[2],v[3]))
for k,(t,F,G) in enumerate(rows):
    prv=[a for j,a in labs if j<=k];nxt=[a for j,a in labs if j>k];cand=([prv[-1]] if prv else [])+([nxt[0]] if nxt else [])
    a=min(cand,key=lambda a:abs(F/(t*(2*a-t)/100)-1.0))
    lib.append(dict(n='L %gx%gx%g'%(a,a,t),k='L',h=a,b=a,t=t,g=G,a=F,src='DIN 1028'))
json.dump(lib,open('/home/claude/work/celik/diger.json','w'))
from collections import Counter;print(Counter(e['src'] for e in lib))
