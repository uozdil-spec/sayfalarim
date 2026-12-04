import re
U=r'(?:km2|km²|dekar|m²-m³|m3-km|hm³|m³|m3|m²|m2|mt|metre|km|ton|kg|adet|ad\.?|sa|saat|gün|lt|litre|dm³|sefer|takım|tk\.?|set|ha|hektar|da|m³-km|ton-km|kwh|nokta|numune|deney|rapor|götürü|çift|kişi|m|%|sondaj|delik|kuyu|parsel|pafta|blok|bina|daire)'
UNIT_RE=re.compile(r'^(?:\d+\s?)?'+U+r'$',re.I)
UNIT_TAIL=re.compile(r'\s((?:\d+\s)?'+U+r')$',re.I)
PRICE_RE=re.compile(r'^₺?\s?[\d.]+,\d{2}$')
STD_RE=re.compile(r'^(TS|ASTM|EN|AASHTO|KTŞ|BS|ISO|DIN|TSE|NF|IEC|API|ISRM|CEN|UNE|KGM|Karayolları|AGT|TSE)\b')
def cells(l): return [c.strip() for c in re.split(r'\s{2,}',l.strip()) if c.strip()]
def noise(s): return len(s)<=2 or re.match(r'^(-\s*\d+\s*-|\d{1,4}|\d{2}\.\d{2}\.\d{4}|[0-9A-Z]{1,2}-?[0-9A-Z]?)$',s)
def header(s):
    letters=[c for c in s if c.isalpha()]
    if len(letters)>=4 and all(not c.islower() for c in letters): return True
    if re.match(r'^(Poz No|POZ NO|Yapılacak İşin Cinsi|Birim Fiyat|İMALATIN CİNSİ|BİRİMİ|BR FİYATI|Montaj|Montajlı|\(TL\)|TL|Sıra No)',s): return True
    return False
def split_line(l,P,stdcol):
    c=cells(l)
    if not c: return None
    m=P.match(c[0])
    if not m:
        # bazen poz ile ilk kelime tek boşlukla bitişik
        m2=re.match(r'^[A-Za-zıİ]?('+P.pattern[2:-2]+r')\s+(.*)$',c[0]) if False else None
    pr=0
    while c and PRICE_RE.match(c[-1]): c=c[:-1];pr+=1
    unit=''
    if c and len(c)>1 and UNIT_RE.match(c[-1]): unit=c[-1];c=c[:-1]
    elif c and pr:
        mt=UNIT_TAIL.search(c[-1])
        if mt and len(c[-1])>len(mt.group(0))+3: unit=mt.group(1);c[-1]=c[-1][:mt.start()]
    if stdcol: c=[x for x in c if not STD_RE.match(x)]
    return c,unit,pr
def parse_seq(path,src,pozre,keep,stdcol=False):
    """ÇŞB düzeni: tanım poz satırında başlar, alt satırlarda devam eder; '000'/'00' ile biten fiyatsız poz = üst başlık (iki kademe)"""
    P=re.compile(r'^[A-Za-zıİ]?('+pozre+r')$')
    out=[];cur=None;P3=None;P2=None;last=None
    LL=[l for l in open(path,encoding='utf-8').read().split('\n') if l.strip() and not noise(l.strip())]
    for li,l in enumerate(LL):
        s=l.strip()
        r=split_line(l,P,stdcol)
        if not r: continue
        c,unit,pr=r
        m=P.match(c[0]) if c else None
        if m:
            poz=m.group(1);txt=' '.join(c[1:])
            if not pr and poz.endswith('00'):
                mu=OLCU.search(txt);par={'p':poz,'t':OLCU.sub('',txt).strip(' :;'),'u':mu.group(1) if mu else ''}
                if poz.endswith('000'):par['base']=poz[:-3];P3=par;P2=None
                else:
                    par['base']=poz[:-2];P2=par
                    if P3 and not poz.startswith(P3['base']):P3=None
                last=par;cur=None;continue
            cur={'s':src,'p':poz,'a':[txt] if txt else [],'b':unit}
            pp=[x for x in (P2,P3) if x and poz.startswith(x['base'])]
            cur['par']=pp
            if not pp:P2=P3=None
            out.append(cur);last=None;continue
        if header(s) or re.search(r'\b\d{2}\.\d{3}\.-',s):
            cur=None;last=None;continue
        txt=' '.join(c)
        # alt başlık: büyük harfle başlayıp hemen ardından poz satırı gelen satır (devam satırı değil)
        if cur is not None and txt[:1].isupper() and li+1<len(LL):
            nc=cells(LL[li+1])
            if nc and P.match(nc[0]) and not re.search(r'[,;(]$',cur['a'][-1] if cur['a'] else ''):
                cur=None;continue
        if last is not None:
            mu=OLCU.search(txt)
            if mu and not last['u']: last['u']=mu.group(1)
            continue
        if cur is not None: cur['a'].append(txt)
    res=[]
    for e in out:
        if not keep(e['p']):continue
        a=re.sub(r'\s+',' ',' '.join(e['a'])).strip()
        u=e['b']
        pp=e.get('par') or []
        if pp:
            pt=pp[0]['t'].strip()
            if pt: a=(pt[:1]+pt[1:].lower() if pt.isupper() else pt).rstrip(':;., ')+': '+a
            if not u:
                for x in pp:
                    if x['u']:u=x['u'];break
        if not u:
            mu=OLCU.search(a)
            if mu:u=mu.group(1);a=OLCU.sub(' ',a)
        a=re.sub(r'(?<=[a-zçğıöşü,)]) [ıroaNS] (?=[a-zçğıöşü(])',' ',a)
        a=re.sub(r'\s+',' ',a).strip()
        res.append({'s':src,'p':e['p'],'a':a,'b':normu(u)})
    return res
OLCU=re.compile(r'\(?\s*Ölçü\s*(?::\s*|\s+(?=(?:Ad|Adet|m|m2|m²|m3|m³|Tk|kg|%)\b))([A-Za-zçÇğĞıİöÖşŞüÜ²³0-9%]+)\.?\s*:?\s*\)?\s*:?',re.I)
def normu(u):
    u=u.strip().rstrip('.:')
    m={'m3':'m³','m2':'m²','ad':'Ad','adet':'Ad','ton':'ton','tk':'Tk','takım':'Tk','mt':'m','metre':'m'}
    p=re.match(r'^(\d+\s?)?(.*)$',u);n=(p.group(1) or '').strip();b=p.group(2)
    b=m.get(b.lower(),b)
    return (n+' '+b).strip() if n else b
def parse_center(path,src,pozre,keep,stdcol=False):
    P=re.compile(r'^[A-Za-zıİ]?('+pozre+r')$')
    rows=[]
    for l in open(path,encoding='utf-8').read().split('\n'):
        s=l.strip()
        if not s or noise(s): rows.append(None);continue
        r=split_line(l,P,stdcol)
        c,unit,pr=r
        m=P.match(c[0]) if c else None
        if m: rows.append(('p',m.group(1),' '.join(c[1:]),unit))
        elif header(s): rows.append(None)
        else: rows.append(('t',' '.join(c)))
    blocks=[];cur=[]
    for r in rows:
        if r is None:
            if cur:blocks.append(cur);cur=[]
        else: cur.append(r)
    if cur:blocks.append(cur)
    out=[]
    for b in blocks:
        idx=[i for i,r in enumerate(b) if r[0]=='p']
        if not idx: continue
        prev=0
        for k,i in enumerate(idx):
            ab=[b[t][1] for t in range(prev,i)]
            j=idx[k+1] if k+1<len(idx) else len(b)
            gap=list(range(i+1,j))
            nb=min(len(ab),len(gap)) if k+1<len(idx) else len(gap)
            d=ab+([b[i][2]] if b[i][2] else [])+[b[t][1] for t in gap[:nb]]
            out.append({'s':src,'p':b[i][1],'a':re.sub(r'\s+',' ',' '.join(d)).strip(),'b':normu(b[i][3])})
            prev=i+1+nb
    return [e for e in out if keep(e['p'])]
def parse_near(path,src,pozre,keep,stdcol=False,caps_header=False,maxd=6,prefix=True,tie='case'):
    """ortalanmış tablo düzeni: her açıklama satırı (boş satır aşmadan) en yakın poz satırına; poz üstündeki satır sayısı altındakinden fazla olamaz (başlıklar elenir)"""
    P=re.compile(r'^'+(r'[A-Za-zıİ]?' if prefix else '')+'('+pozre+r')$')
    rows=[]
    for l in open(path,encoding='utf-8').read().split('\n'):
        s=l.strip()
        if not s or noise(s): rows.append(None);continue
        c,unit,pr=split_line(l,P,stdcol)
        m=P.match(c[0]) if c else None
        if m: rows.append(['p',m.group(1),' '.join(c[1:]),unit,[],[]])
        elif (caps_header and header(s)) or re.match(r'^(Poz No|POZ NO|İMALATIN CİNSİ|BİRİMİ|BR FİYATI|Sayfa|İLLER BANKASI A\.Ş\. 20)',s,re.I): rows.append(('h',))
        else: rows.append(('t',' '.join(c)))
    pz=[i for i,r in enumerate(rows) if r and r[0]=='p']
    import bisect
    for i,r in enumerate(rows):
        if not r or r[0]!='t':continue
        k=bisect.bisect_left(pz,i);cand=[]
        if k>0:cand.append(pz[k-1])
        if k<len(pz):cand.append(pz[k])
        # aradaki başlık satırı varsa o poz geçersiz
        def blocked(j):
            a,b=sorted((i,j))
            return any((rows[t] is None) or rows[t][0]=='h' for t in range(a+1,b))
        cand=[j for j in cand if abs(j-i)<=maxd and not blocked(j)]
        if not cand:continue
        if len(cand)==2 and abs(cand[0]-i)==abs(cand[1]-i):
            j=cand[0] if (tie=='prev' or (tie=='case' and r[1][:1].islower())) else cand[1]
        else: j=min(cand,key=lambda j:abs(j-i))
        (rows[j][4] if i<j else rows[j][5]).append(i)
    out=[]
    for j in pz:
        r=rows[j];ab=sorted(r[4]);be=sorted(r[5])
        if not be and not r[2]: ab=ab[-1:]  # yalnız üstte tek satır
        while len(ab)>len(be):
            if len(ab)==len(be)+1 and len(ab)>1 and rows[ab[1]][1][:1].islower(): break
            ab=ab[1:]
        d=[rows[t][1] for t in ab]+([r[2]] if r[2] else [])+[rows[t][1] for t in be]
        a=re.sub(r'\s+',' ',' '.join(d)).strip()
        out.append({'s':src,'p':r[1],'a':a,'b':normu(r[3])})
    return [e for e in out if keep(e['p'])]
