# Kabuk eleman doğrulama: index.html içindeki SKY + FEM-SHELL kodunu çıkarır, node ile kitap çözümlerine karşı çalıştırır
import re, subprocess, sys, os
H=os.path.join(os.path.dirname(__file__),'..','..','index.html'); D=os.path.dirname(os.path.abspath(__file__))
s=open(H,encoding='utf-8').read()
a=s.index('const SKYMAX');b=s.index('function cholF(a,n)');c=s.index('function cholS(L,n,b)');d=s.index('\n',c)
e=s.index('/* FEM-SHELL BEGIN */');f=s.index('/* FEM-SHELL END */')
base="const TRE=(a,b)=>a;\n"+s[a:b]+s[b:s.index('\n',s.index('\n',b)+1)]+"\n"+s[c:d]+"\n"
open('/tmp/fem_base.js','w').write(base);open('/tmp/fem_shell.js','w').write(s[e:f])
rc=0
for t in ['kabuk-test.js','yama-test.js']:
    src=open(os.path.join(D,t),encoding='utf-8').read().replace('/home/claude/work/fem/base.js','/tmp/fem_base.js').replace('/home/claude/work/fem/shell.js','/tmp/fem_shell.js').replace("'base.js'","'/tmp/fem_base.js'").replace("'shell.js'","'/tmp/fem_shell.js'")
    open('/tmp/_'+t,'w').write(src);r=subprocess.run(['node','/tmp/_'+t]);print(t,'rc',r.returncode);rc|=r.returncode
sys.exit(rc)
