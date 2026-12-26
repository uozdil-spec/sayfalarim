async function T(ev,log,W){const wait=ms=>new Promise(r=>setTimeout(r,ms));const J=c=>{try{return JSON.parse(ev(`JSON.stringify((()=>{${c}})())`));}catch(e){return 'ERR '+e.message;}};
  ev(`(()=>{try{tourEnd();}catch(e){}S.tourDone=1;S.howHide=true;loadDoc(newDoc());closeModal(false);wsSet('gen');})()`);await wait(500);
  const b=J(`return addEnt({t:'box',p:[0,0,0],sx:20,sy:20,sz:10}).id`);log('b '+b);
  log(JSON.stringify(J(`const e=byId(${b}),h=occShape(e);return [h,OK.getVolume(h)]`)));
  log(JSON.stringify(J(`const e=byId(${b}),h=occShape(e),E=OK.getSubShapes(h,'edge');return E.length`)));
  log(JSON.stringify(J(`const e=byId(${b}),h=occShape(e),E=OK.getSubShapes(h,'edge');const r=OK.filletVariable(h,E[0],1,3);return [r,OK.getVolume(r)]`)));
  log(JSON.stringify(J(`const e=byId(${b}),q=vfilletEdge(e,0,1,3);return q.ok?[q.h,OK.getVolume(q.h)]:q.msg`)));
}
