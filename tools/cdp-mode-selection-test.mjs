import {writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';

const endpoint=process.argv[2]||'http://127.0.0.1:9231';
const base=process.argv[3]||'http://127.0.0.1:4200';
const url=base+'/?testHooks=1';
const target=await (await fetch(endpoint+'/json/new?'+encodeURIComponent(url),{method:'PUT'})).json();
const socket=new WebSocket(target.webSocketDebuggerUrl);
const pending=new Map(),errors=[];
let id=0;
socket.addEventListener('message',event=>{
  const m=JSON.parse(event.data);
  if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);
  const request=pending.get(m.id);
  if(request){pending.delete(m.id);m.error?request.reject(new Error(m.error.message)):request.resolve(m.result);}
});
await new Promise(resolve=>socket.addEventListener('open',resolve,{once:true}));
const call=(method,params={})=>new Promise((resolve,reject)=>{
  const key=++id;pending.set(key,{resolve,reject});socket.send(JSON.stringify({id:key,method,params}));
});
const run=async expression=>{
  const r=await call('Runtime.evaluate',{expression,returnByValue:true});
  if(r.exceptionDetails)throw new Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);
  return r.result.value;
};
async function waitFor(expression){
  for(let i=0;i<80;i++){
    if(await run(expression))return;
    await new Promise(resolve=>setTimeout(resolve,50));
  }
  throw new Error('Timed out: '+expression);
}
const click=selector=>run(`document.querySelector(${JSON.stringify(selector)}).click()`);
const screen=name=>waitFor(`document.body?.dataset.screen==='${name}'`);
async function pointer(selector,mobile=false){
  await run(`document.querySelector(${JSON.stringify(selector)})?.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'})`);
  const target=await run(`(()=>{
    const b=document.querySelector(${JSON.stringify(selector)});
    if(!b)return {missing:true};
    const r=b.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2;
    return {x,y,rect:r.toJSON(),hit:document.elementFromPoint(x,y)?.id,
      reachable:r.height>=28&&x>0&&y>0&&x<innerWidth&&y<innerHeight&&document.elementFromPoint(x,y)?.closest('button')===b};
  })()`);
  assert(target.reachable,'Button is unreachable: '+selector+' '+JSON.stringify(target));
  const {x,y}=target;
  if(mobile){
    await call('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});
    await call('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  }else{
    await call('Input.dispatchMouseEvent',{type:'mousePressed',x,y,button:'left',clickCount:1});
    await call('Input.dispatchMouseEvent',{type:'mouseReleased',x,y,button:'left',clickCount:1});
  }
}
try{
  await call('Runtime.enable');
  await waitFor('Boolean(window.__CatoonsTest)');
  await run("localStorage.setItem('catoonsTD_lang','pt')");
  await call('Page.reload',{ignoreCache:true});
  await waitFor("Boolean(window.__CatoonsTest)");
  await run("profile=cloneDefaultProfile();profile.level=20;profile.matchTutorialSeen=true;saveProfile();setScreen('hub')");
  const choices=[
    ['[data-select-mode="campaign"]','play','campaign'],
    ['[data-select-mode="infinite"]','play','infinite'],
    ['[data-select-mode="random"]','play','random'],
    ['[data-go-screen="event"]','event'],
    ['[data-scenario-action="details"]','missions'],
    ['[data-go-screen="training"]','training']
  ];
  const sizes=[[1366,768,1,false],[998,581,1.25,false],[844,390,1,true],[390,844,1,true],[320,568,1,true]];
  for(const [width,height,deviceScaleFactor,mobile] of sizes){
    await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor,mobile});
    await call('Emulation.setTouchEmulationEnabled',{enabled:mobile});
    await run("setScreen('hub')");
    assert.equal(await run("document.querySelectorAll('#screen-hub .hub-mode-card').length"),6);
    assert(await run("[...document.querySelectorAll('#screen-hub .hub-mode-card')].every(button=>button.getBoundingClientRect().height>=44)"));
    assert(await run("!document.querySelector('#screen-hub [data-scenario-action=\"intro\"]').hidden"));
    assert(await run(`(()=>{
      const hub=document.querySelector('#screen-hub'),shell=document.querySelector('.game-shell');
      return document.documentElement.scrollWidth<=innerWidth+2&&hub.scrollWidth<=hub.clientWidth+2&&shell.scrollWidth<=shell.clientWidth+2;
    })()`),'Horizontal overflow at '+width);
    if(width===1366||width===390){
      await run("window.scrollTo({top:0,behavior:'instant'})");
      await call('Runtime.evaluate',{
        expression:"Promise.all([...document.querySelectorAll('#screen-hub img')].map(img=>img.decode().catch(()=>{})))",
        awaitPromise:true
      });
      const {data}=await call('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});
      writeFileSync('release/preview/catoons-v0343-central-'+width+'.png',Buffer.from(data,'base64'));
    }
    for(const [selector,destination,mode] of choices){
      await pointer('#screen-hub .hub-mode-grid '+selector,mobile);
      await screen(destination);
      if(mode)assert.equal(await run('lobbySelection.mode'),mode);
      await run("setScreen('hub')");
    }
    // The handlers must still work after returning from play and redrawing the grid.
    await run("profile.scenarios.introWon=true;renderHub()");
    assert.equal(await run("document.querySelector('#screen-hub [data-scenario-action=\"intro\"]')"),null);
    await pointer('#screen-hub [data-select-mode="random"]',mobile);
    await screen('play');
    assert.equal(await run('lobbySelection.mode'),'random');
    await run("profile.scenarios.introWon=false;setScreen('hub')");
    console.log('OK: six choices and redraw at '+width+'x'+height);
  }
  await call('Emulation.setDeviceMetricsOverride',{width:844,height:390,deviceScaleFactor:1,mobile:true});
  await call('Emulation.setTouchEmulationEnabled',{enabled:true});
  for(const mode of ['campaign','infinite','random']){
    await run("profile.checkpoints={};setScreen('hub')");
    await pointer('#screen-hub [data-select-mode="'+mode+'"]',true);
    await pointer('#play-enter',true);
    await screen('game');
    assert.equal(await run('__CatoonsTest.state.mode'),mode);
    await waitFor("!document.querySelector('#loading-screen').classList.contains('visible')");
    await pointer('#td-exit',true);
    await waitFor("document.querySelector('#pause-menu').classList.contains('visible')");
    const saveAndReturn=await run("!document.querySelector('#menu-save-lobby').hidden");
    await pointer(saveAndReturn?'#menu-save-lobby':'#menu-lobby',true);
    await screen(saveAndReturn?'hub':'play');
  }
  await run("localStorage.setItem('catoonsTD_lang','en')");
  await call('Page.reload',{ignoreCache:true});
  await waitFor("Boolean(window.__CatoonsTest)");
  await run("setScreen('hub')");
  assert.deepEqual(await run("[...document.querySelectorAll('.hub-mode-copy b')].map(e=>e.textContent)"),
    ['Campaign','Endless','Mystery Box','Daily boss','Weekly challenge','Training mode']);
  await pointer('#screen-hub [data-go-screen="training"]',true);
  await screen('training');
  assert.deepEqual(errors,[]);
  console.log('OK: campaign, endless and mystery start through touch controls, and all six labels are translated.');
}finally{try{await call('Page.close');}catch{}socket.close();}
