import json,math
A=json.load(open('ihu.json'));B=json.load(open('diger.json'))
FIX={('HE 360 AA','a'):106.6,('IPN 200','tf'):11.3,('HD 260x142','Iy'):24330,('IPN 500','Iy'):68740,('HE 180 AA','Iy'):1967,('UPE 180','iy'):7.34,('L 160x160x15','g'):36.2}
fixed=[]
for e in A+B:
    for (n,k),v in FIX.items():
        if e['n']==n and k in e and e[k]!=v: fixed.append((n,k,e[k],v));e[k]=v
def ageo(e):
    t=e.get('t');k=e['k']
    if k=='kutu': return 2*t*(e['h']+e['b']-2*t)/100
    if k=='boru': return math.pi*(e['d']-t)*t/100
    if k=='L': return t*(e['h']+e['b']-t)/100
    h,b,tw,tf,r=e['h'],e['b'],e['tw'],e['tf'],e['r'] or 0
    return (2*b*tf+(h-2*tf)*tw+((4-math.pi) if k=='I' else (4-math.pi)/2)*r*r)/100
lib={};drop=[]
pri={'İMO L eşit':0,'İMO L farklı':0,'DIN 1028':1}
for e in A+B:
    q1=e['g']/(.785*e['a']);q2=e['a']/ageo(e);k=e['k']
    lo,hi={'kutu':(.90,1.005),'boru':(.97,1.03),'L':(.97,1.08),'I':(.94,1.06),'U':(.94,1.06)}[k]
    ok=abs(q1-1)<=.025 and lo<=q2<=hi
    if e.get('Iy') and e.get('iy') and abs(math.sqrt(e['Iy']/e['a'])/e['iy']-1)>.03: ok=False
    if not ok: drop.append((e.get('src',e['n'].split()[0]),e['n']));continue
    n=e['n']+('|'+e['src'] if e['k']=='kutu' else '')
    if n in lib and pri.get(lib[n].get('src'),0)<=pri.get(e.get('src'),0): continue
    lib[n]=e
fam=lambda n:('HE '+n.split()[2]) if n.startswith('HE ') and len(n.split())>2 else ('HE B' if n.startswith('HE ') and False else n.split()[0])
rows=[]
for n0,e in lib.items():
    n=e['n'];f=n.split()[0]
    if f=='HE': f='HE'+(n.split()[2] if len(n.split())>2 else '')
    if f=='Kutu': f='Kutu'
    r=lambda x:None if x is None else round(x,4)
    rows.append([n,f,r(e['g']),r(e['a']),r(e.get('h') or e.get('d')),r(e.get('b')),r(e.get('tw') or e.get('t')),r(e.get('tf')),r(e.get('Iy') or e.get('I')),r(e.get('Wy') or e.get('W')),r(e.get('iy') or e.get('i')),r(e.get('Iz')),r(e.get('Wz')),r(e.get('iz')),e.get('src') or {'IPE':'İMO IPE','IPN':'İMO IPN','UPN':'İMO UPN','UPE':'İMO UPE','HD':'İMO HD','HL':'İMO HL'}.get(f,'İMO HE')])
order=['IPE','IPN','HEAA','HEA','HEB','HEM','HD','HL','UPN','UPE','L','Kutu','Boru']
import re
def key(r):
    f=r[1];i=order.index(f) if f in order else 50
    nums=[float(x) for x in re.findall(r'[\d.]+',r[0].split(' ',1)[1] if ' ' in r[0] else r[0])]
    return (i,nums)
rows.sort(key=key)
from collections import Counter
print('toplam',len(rows),Counter(r[1] for r in rows));print('düzeltilen',len(fixed));[print(' ',x) for x in fixed]
print('atılan (tutarsız kaynak satırı)',len(drop),drop)
json.dump(rows,open('prf.json','w'),separators=(',',':'),ensure_ascii=False)
print(len(open('prf.json').read()),'bayt')
