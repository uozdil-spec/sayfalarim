# t171 — Pergel çözücüsü OpenSees ile çapraz doğrulama (bağımsız program)
# Kurulum: pip install openseespy --break-system-packages ; sunucu 8765 ; t3.py /home/claude/work'te
import subprocess, json, sys, os
H=os.path.dirname(os.path.abspath(__file__)); W='/home/claude/work'
def run(*a): subprocess.run([sys.executable,'-u']+list(a),check=True,cwd=W,stderr=subprocess.DEVNULL)
run(f'{H}/osdump.py',f'{W}/os_in.json'); run(f'{H}/osrun.py',f'{W}/os_in.json',f'{W}/os_out.json')
run(f'{H}/osdump_pd.py',f'{W}/os_pd.json'); run(f'{H}/osrun_pd.py',f'{W}/os_pd.json',f'{W}/os_pd_out.json')
run(f'{H}/osdump_kab.py',f'{W}/os_kab.json'); run(f'{H}/osrun_kab.py',f'{W}/os_kab.json',f'{W}/os_kab_out.json')
A=json.load(open(f'{W}/os_out.json'));P=json.load(open(f'{W}/os_pd_out.json'));K=json.load(open(f'{W}/os_kab_out.json'))
ok=True
def chk(ad,v,lim):
    global ok;g=v<=lim;ok&=g;print(('GEÇTİ' if g else 'KALDI'),ad,'%.2e'%v,'≤',lim)
for n in ('ornek','perdeli','kat12'):
    r=A[n];chk(n+' periyot',r['T_fark'],1e-9);chk(n+' düşey yer değiştirme (OpenSees yük bölme 1/96²)',r['u_grav'],2e-4);chk(n+' uç kuvvetleri',r['kuvvet'],1e-4)
    chk(n+' deprem X',r['u_X'],1e-8);chk(n+' deprem Y',r['u_Y'],1e-8);chk(n+' tepki',abs(r['Rz'][0]/r['Rz'][1]-1),1e-8)
for n in ('ornek_pd','kat12_pd'):
    chk(n+' P-Delta X',P[n]['u_X'],2e-4);chk(n+' P-Delta Y',P[n]['u_Y'],2e-4)
k=K['ShellDKGQ'];chk('kabuk perde periyot (DKGQ)',k['T_fark'],3e-3);chk('kabuk perde tepe X',abs(k['tepe_fark_X']),2e-3);chk('kabuk perde tepe Y',abs(k['tepe_fark_Y']),2e-3);chk('kabuk düşey',k['u_grav'],1e-2)
print('SONUÇ',ok);sys.exit(0 if ok else 1)
