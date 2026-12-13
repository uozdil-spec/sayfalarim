import re,sys,subprocess,tempfile,os
h=open(sys.argv[1],encoding='utf-8').read()
bad=0
for k,s in enumerate(re.findall(r'<script(?![^>]*\bsrc=)[^>]*>(.*?)</script>',h,re.S)):
    if not s.strip(): continue
    f=tempfile.mktemp(suffix='.js');open(f,'w').write(s)
    r=subprocess.run(['node','--check',f],capture_output=True,text=True)
    if r.returncode: bad+=1;print('HATA betik',k,r.stderr[:600])
print('betik denetimi:', 'TAMAM' if not bad else 'HATALI')
sys.exit(1 if bad else 0)
