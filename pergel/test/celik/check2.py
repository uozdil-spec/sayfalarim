import json,math,sys
L=json.load(open('/home/claude/work/celik/diger.json'))
def ageo(e):
    t=e['t']
    if e['k']=='kutu': return 2*t*(e['h']+e['b']-2*t)/100
    if e['k']=='boru': return math.pi*(e['d']-t)*t/100
    return t*(e['h']+e['b']-t)/100
bad=[]
for e in L:
    q1=e['g']/(.785*e['a']);q2=e['a']/ageo(e)
    lo={'kutu':.90,'boru':.97,'L':.97}[e['k']];hi={'kutu':1.005,'boru':1.03,'L':1.08}[e['k']]
    if abs(q1-1)>.025 or not(lo<=q2<=hi): bad.append((e['src'],e['n'],e['g'],e['a'],round(ageo(e),3),round(q1,3),round(q2,3)))
for b in bad: print(b)
print(len(bad),'/',len(L))
