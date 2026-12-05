import re, json, math
T=open('/home/claude/work/yon/kaynak/profiller_imo.txt').read().split('\n')
def num(s):
    s=s.replace(',','.').replace('*','')
    try: return float(s)
    except: return None
out=[]
def clean(line):
    line=re.sub(r'\bM (\d{2})(?=\s)',r'M\1',line)            # 'M 16' -> 'M16'
    line=line.replace('İPE','IPE').replace('H D','HD').replace('İ','I')
    return line
fam=None
for raw in T:
    l=clean(raw).strip()
    if not l: continue
    m=re.match(r'^(IPE|IPN|HE|HD|HL|UPN|UPE)\s*(.+)$',l)
    if not m: continue
    f=m.group(1); rest=m.group(2)
    # ad: ilk sayı (ve isteğe bağlı ek: A, AA, B, M, O, R, x..., *) 
    mm=re.match(r'^(\d+(?:x[\d.]+)?\*?(?:\s+(?:AA|A|B|M|O|0|R))?)\s+(.*)$',rest)
    if not mm: continue
    nm=f+' '+mm.group(1).replace('*','').replace(' 0',' O'); tok=mm.group(2).split()
    vals=[t for t in tok if not re.match(r'^(M\d+|-)$',t)]
    v=[num(t) for t in vals]
    if None in v: continue
    if f=='IPN':
        if len(v)<17: continue
        G,h,b,tw,tf,r1,r2,A,d,Iy,Wy,Wpy,iy,Avz,Iz,Wz,Wpz,iz=v[:18] if len(v)>=18 else v+[None]
        e=dict(n=nm,g=G,a=A,h=h,b=b,tw=tw,tf=tf,r=r1,Iy=Iy,Wy=Wy,iy=iy,Iz=Iz,Wz=Wz,iz=iz,Wpy=Wpy,Wpz=Wpz)
    elif f in('UPN',):
        G,h,b,tw,tf,r1,r2,A,d,Iy,Wy,iy,Iz,Wz,iz=v[:15];e=dict(n=nm,g=G,a=A,h=h,b=b,tw=tw,tf=tf,r=r1,Iy=Iy,Wy=Wy,iy=iy,Iz=Iz,Wz=Wz,iz=iz)
    else:
        if len(v)<14: continue
        G,h,b,tw,tf,r,A,d,Iy,Wy,iy,Iz,Wz,iz=v[:14];e=dict(n=nm,g=G,a=A,h=h,b=b,tw=tw,tf=tf,r=r,Iy=Iy,Wy=Wy,iy=iy,Iz=Iz,Wz=Wz,iz=iz)
    e['k']={'IPE':'I','IPN':'I','HE':'I','HD':'I','HL':'I','UPN':'U','UPE':'U'}[f]
    out.append(e)
seen={};res=[]
for e in out:
    if e['n'] in seen: continue
    seen[e['n']]=1;res.append(e)
print(len(res));from collections import Counter;print(Counter(e['n'].split()[0] for e in res))
json.dump(res,open('/home/claude/work/celik/ihu.json','w'))
