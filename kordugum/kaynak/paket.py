import json,base64,struct
import os,sys
g=lambda n:json.load(open(f'Y_{n}.json' if os.path.exists(f'Y_{n}.json') else f'L_{n}.json'))
def enc(l): return {'k':l['k'],'h':l['h'],'e':sum(l['e'],[]),'f':l['f'],'p':sum(l['p'],[]),'x':base64.b64encode(b''.join(struct.pack('b',v) for r in l['x'] for v in r)).decode()}
def sec(L,n): 
    L=sorted(L,key=lambda l:(len(l['p'])*2+l['d'])); return [enc(l) for l in L[:n]] if len(L)<=n else [enc(L[round(i*(len(L)-1)/(n-1))]) for i in range(n)]
B=[sec(sum([g(x) for x in b.split('+')],[]),20) for b in ['b1','b2','b3','b4','b5','b6']]
S=[[enc(l) for l in g('s1')],[enc(l) for l in g('s2')],[enc(l) for l in g('s3')]]
G=[enc(l) for l in g('g')]
open('bolumler.js','w').write('/* Kördüğüm · bölümler: her biri fizik motoruyla çözülerek doğrulandı (by uozdil) */\nwindow.KB='+json.dumps({'b':B,'s':S,'g':G},separators=(',',':'))+';\n')
print([len(b) for b in B],[len(x) for x in S],len(G),[[len(l['p'])//3 for l in b] for b in B])
