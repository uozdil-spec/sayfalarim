/* Binaya gir: kapının önünden içeri yürünür mü (perdeli/perdesiz yeni bina). Kapıdan içeriye doğru 10 cm adımlarla 5 m yürünür, göz duvar çizgisini en az 1 m geçmeli. */
async function T(ev,log,W){const wait=ms=>new Promise(r=>setTimeout(r,ms));let ok=0,n=0;const chk=(a,c,x)=>{n++;if(c)ok++;log((c?'✓ ':'✗ ')+a+(x!==undefined?' '+x:''));};
  ev(`(()=>{try{tourEnd();}catch(e){}S.tourDone=1;S.howHide=true;})()`);
  for(const [sys,dx] of [['A11','3*5'],['A13','3*5'],['A15','5'],['A12','4*5']]){
    ev(`(()=>{if(WALK)walkStop&&walkStop();loadDoc(newDoc());wsSet('ins');try{closeModal(false);}catch(_){}binaBuild(Object.assign({},BINA0,{sys:'${sys}',dx:'${dx}',dy:'2*4.5',nk:2,nb:0,duv:true,mer:true,pf:false}));try{closeModal(false);}catch(_){}S.p2d=false;wkEnter();})()`);await wait(1800);
    const r=JSON.parse(ev(`JSON.stringify((()=>{const d=wkDoor(),e0=walkEye(),u=ucm();const inn=[-d.out[0],-d.out[1]];let e=e0;for(let i=0;i<50;i++){wkMove(inn[0]*10*u,inn[1]*10*u);e=walkEye();}
      const wall=[d.p[0]-d.out[0]*150*u,d.p[1]-d.out[1]*150*u],past=((e[0]-wall[0])*inn[0]+(e[1]-wall[1])*inn[1])/u;return {d:d.p.map(v=>+v.toFixed(1)),out:d.out,e0:e0.slice(0,2).map(v=>+(v/u).toFixed(0)),e:e.slice(0,2).map(v=>+(v/u).toFixed(0)),past:+past.toFixed(0)};})())`));
    log(sys+' '+dx+' '+JSON.stringify(r));
    const cb=JSON.parse(ev(`JSON.stringify((()=>{const d=wkDoor(),u=ucm(),inn=[-d.out[0],-d.out[1]],tg=[inn[1],-inn[0]];walkSet([d.p[0]+tg[0]*150*u,d.p[1]+tg[1]*150*u,walkEye()[2]]);walkSet([d.p[0]+tg[0]*150*u,d.p[1]+tg[1]*150*u,walkEye()[2]]);const e0=walkEye();for(let i=0;i<50;i++)wkMove(inn[0]*10*u,inn[1]*10*u);const e=walkEye();return +(((e[0]-e0[0])*inn[0]+(e[1]-e0[1])*inn[1])/u).toFixed(0);})())`));
    chk(`${sys} ${dx}: denetim — kapının 1,5 m yanından yürüyünce duvar durduruyor (${cb} cm ilerledi)`,cb<150);chk(`${sys} ${dx}: kapıdan içeri girildi (duvarı ${r.past} cm geçti)`,r.past>=100);
  }
  ev(`(()=>{try{walkStop&&walkStop();}catch(_){}})()`);log('SONUÇ '+ok+'/'+n);}
