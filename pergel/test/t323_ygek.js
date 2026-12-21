/* yığma: “Ne yapılmalı” — ek duvar boyu (YAKLAŞIK, elle), Şekil 11.3 kaydırma önerisi uygulanınca kural kalkar, temel önerisi formülle + en küçük, EN, telefon 390 */
async function T(ev,log,W){
  const errs=[];W.addEventListener('error',e=>errs.push(e.message));const wait=ms=>new Promise(r=>setTimeout(r,ms));
  ev(`(()=>{try{tourEnd();}catch(e){}try{closeModal(false);}catch(e){}})()`);
  ev(`insSampleYG()`);
  for(let i=0;i<300;i++){await wait(500);const s=ev(`(()=>{const m=document.querySelector('#modal');return m&&getComputedStyle(m).display!=='none'&&m.textContent||''})()`);if(/hazır|ready/.test(s)&&!/hazırlanıyor/.test(s))break;}
  ev(`closeModal(false)`);
  log('a1 SS 0,3: '+ev(`(()=>{YGC=null;dirtyN++;const R=ygCache();return JSON.stringify({ok:R.ok,todo:ygTodoHtml(R).length})})()`));
  const H=`(()=>{YGC=null;dirtyN++;const R=ygCache(),out=[];let bad=0;
    for(const k of R.kat)for(const d of k.dir){const P=k.piers.filter(p=>p.dir===d.d),sve=P.reduce((a,p)=>a+p.VEd,0),sl=P.reduce((a,p)=>a+p.l,0),sv=P.reduce((a,p)=>a+p.sh.Vr,0),df=P.reduce((a,p)=>a+Math.max(0,p.VEd-p.sh.Vr,p.v2?p.VEd-2e3*p.l*p.t:0),0),q=sv/sl,nf=P.filter(p=>!p.okV).length,dL=nf?Math.max(0,sve-sv)/q:0;
      if(Math.abs(dL-d.dL)>1e-9*(1+dL)||Math.abs(q-d.qm)>1e-9*q||d.nF!==P.filter(p=>!p.okV).length)bad++;out.push(k.K.ad+' '+(d.d?'Y':'X')+': nF '+d.nF+' ΣVEd '+Math.round(sve)+' ΣVr '+Math.round(sv)+' def '+Math.round(df)+' q '+q.toFixed(1)+' ΔL '+dL.toFixed(2)+' / Σℓ '+sl.toFixed(2));}
    return 'elle fark '+bad+' | '+out.join(' · ');})()`;
  ev(`Object.assign(yukDoc(),{ss:'1.2',s1:'0.35'})`);
  log('a2 SS 1,2 '+ev(H));
  /* temel önerisi: formülle yeniden + 5 cm küçüğü yetmez */
  log('a3 temel: '+ev(`(()=>{const R=ygCache(),Z=fndSoil(fndOpt({})),T=YON.ts500,out=[];let bad=0;
    for(const f of R.fnd.filter(f=>!f.ok)){if(!f.sug){out.push(f.ad+' öneri yok');continue;}const m=rcMat(f.e.st.bc||'C25',f.e.st.sc||'B420C');
      const ev=(B,H)=>{const wf=25*B*H/1000,sS=(f.qG+f.qQ+wf)/B,sD=(1.4*(f.qG+wf)+1.6*f.qQ)/B,sE=(f.qE+wf)/B,sN=(1.4*f.qG+1.6*f.qQ)/B,c=Math.max(0,(B-f.tw)/2),M=sN*c*c/2,tr=temBar(m,H,M,false),d=tr.fail?H-T.temCc-6:tr.d,Vd=Math.max(0,sN*(c-d/1000)),Vc=.65*m.fctd*d;
        return (Z.sem==null||sS<=Z.sem+1e-9)&&(Z.qt==null||Math.max(sD,sE)<=Z.qt+1e-9)&&Vd<=Vc+1e-9&&!tr.fail;};
      const ok=ev(f.sug.B,f.sug.H),sm=f.sug.B-.05>=f.B-1e-9&&f.sug.H===Math.max(f.H,Math.ceil(f.H/50-1e-9)*50)?ev(f.sug.B-.05,f.sug.H):false;if(!ok||sm)bad++;out.push(f.ad+' '+f.B.toFixed(2)+'×'+f.H+' → '+f.sug.B+'×'+f.sug.H);}
    return 'hata '+bad+' | '+out.join(' · ');})()`));
  /* Şekil 11.3 önerisi uygulanınca */
  log('a4 köşe: '+ev(`(()=>{const C=yigmaCheck(null).filter(x=>/Şekil 11\\.3/.test(x[1])),msg=C.map(x=>x[1]),mv=[];
    for(const [w,m] of C){const r=m.match(/^(\\S+): köşeye.*?öneri: (?:köşe tarafından )?(\\d+) cm (duvarın ortasına|daraltın)(?: \\(köşe tarafından (\\d+) cm, öbür taraftan (\\d+) cm)?/);if(!r)continue;const o=w.ar.ac.find(o=>o.ad===r[1]),o0={s:o.s,w:o.w},c=+r[2],a=r[4]?+r[4]:c,bb=r[5]?+r[5]:0;let okk=false;
      for(const sg of [1,-1]){o.s=o0.s;o.w=o0.w;if(r[3]==='daraltın'){o.w-=a+bb;o.s+=sg*stCm(a-bb)/2/stCm(1)*1;}else o.s+=sg*c;if(!yigmaCheck(null).some(x=>x[1].startsWith(r[1]+': köşeye'))){okk=true;break;}}
      if(okk)mv.push(r[1]+(r[3]==='daraltın'?' −'+(a+bb):' →'+c));}
    const C2=yigmaCheck(null).filter(x=>/Şekil 11\\.3/.test(x[1]));return 'önce '+C.length+' (öneri '+msg.filter(m=>/öneri/.test(m)).length+'), uygulanan '+mv.length+' '+mv.join(',')+', sonra '+C2.length+' | '+msg[0]+(C2.length?' | kalan: '+C2.map(x=>x[1]).join(' ; '):'');})()`));
  /* rapor: TR, EN, telefon */
  ev(`(()=>{YGC=null;dirtyN++;showYigma();})()`);await wait(400);
  log('a5 TR: '+ev(`(()=>{const m=document.querySelector('#modal'),f=[...m.querySelectorAll('fieldset')].find(x=>/Ne yapılmalı/.test(x.textContent));return f?('taşma '+(f.scrollWidth>f.clientWidth+1)+' gen '+f.clientWidth+'/'+innerWidth+' | '+f.textContent.slice(0,700)):'YOK'})()`));
  ev(`closeModal(false)`);ev(`S.lang='en';try{applyLang&&applyLang();}catch(e){}`);ev(`(()=>{YGC=null;dirtyN++;showYigma();})()`);await wait(400);
  log('a6 EN: '+ev(`(()=>{const m=document.querySelector('#modal'),f=[...m.querySelectorAll('fieldset')].find(x=>/What to change/.test(x.textContent));if(!f)return 'YOK';const t=f.textContent.replace(/[A-ZÇĞİÖŞÜ]+\\d+|Fig\\. 11\\.3|ℓ|Σ|ΣVRd/g,'');return 'tr harf '+(t.match(/[çğıöşüÇĞİÖŞÜ]/g)||[]).length+' | '+f.textContent.slice(0,300)})()`));
  ev(`closeModal(false)`);ev(`S.lang='tr';try{applyLang&&applyLang();}catch(e){}`);
  log('hatalar: '+JSON.stringify(errs));}
