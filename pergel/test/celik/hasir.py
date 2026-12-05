import re,json
T=open('/home/claude/work/yon/kaynak/Standart Çelik Hasırlar (TS 4559).txt').read()
bar={}  # çap -> (kg/m, cm2)
for m in re.finditer(r'^\s+(\d+\.\d)\s+(0\.\d+)\s+(\d\.\d+)\s',T,re.M): bar[float(m.group(1))]=(float(m.group(2)),float(m.group(3)))
out=[];fix=[]
def wsheet(tip,db,dd,de):
    nb=15*(2 if dd else 1);ne=20 if tip=='R' else 33
    return (nb*5.0*bar[db][0]+ne*2.15*bar[de][0])/(5*2.15)
for m in re.finditer(r'^\s*R\s*(\d+)\s+150\s*/\s*250\s+([\d.]+)(d?)\s*/\s*([\d.]+)\s+([\d.]+)\s*/?\s*([\d.]+)\s+([\d.]+)',T,re.M):
    db,dd,de=float(m.group(2)),m.group(3)=='d',float(m.group(4));aB,aE,w=float(m.group(5)),float(m.group(6)),float(m.group(7))
    out.append(dict(t='R',sb=150,se=250,db=db,dd=dd,de=de,aB=aB,aE=aE,w=w))
for m in re.finditer(r'^\s*[Q0]\s*(\d+)/(\d+)\s+150\s+150\s+([\d.]+)(d?)\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)',T,re.M):
    db,dd,de=float(m.group(3)),m.group(4)=='d',float(m.group(5));aB,aE,w=float(m.group(6)),float(m.group(7)),float(m.group(8))
    out.append(dict(t='Q',sb=150,se=150,db=db,dd=dd,de=de,aB=aB,aE=aE,w=w,src_ad=m.group(0).split()[0]+' '+m.group(1)+'/'+m.group(2)))
res=[]
for e in out:
    # kesit alanı çap ve aralıktan: As = n·A1·1000/s
    aB=(2 if e['dd'] else 1)*bar[e['db']][1]*1000/e['sb'];aE=bar[e['de']][1]*1000/e['se']
    if abs(aB-e['aB'])>.02 or abs(aE-e['aE'])>.02: print('ALAN?',e)
    ad=('%s %d'%(e['t'],round(e['aB']*100))) if e['t']=='R' else ('Q %d/%d'%(round(e['aB']*100),round(e['aE']*100)))
    if e.get('src_ad') and e['src_ad'].replace('0 ','Q ')!=ad: fix.append((e['src_ad'],ad))
    ws=wsheet(e['t'],e['db'],e['dd'],e['de'])
    res.append([ad,e['t'],e['sb'],e['se'],e['db'],1 if e['dd'] else 0,e['de'],e['aB'],e['aE'],e['w'],round(ws,3)])
names=[r[0] for r in res];dup=[n for n in names if names.count(n)>1]
print(len(res),'hasır; ad düzeltmesi',fix,'yinelenen',set(dup))
for r in res:
    q=r[9]/r[10]
    if abs(q-1)>.06: print('AĞIRLIK?',r,round(q,3))
json.dump(res,open('hasir.json','w'),separators=(',',':'),ensure_ascii=False)
