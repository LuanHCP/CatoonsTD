/* Shared, code-native artwork. These helpers never modify combat or economy rules. */
(()=>{
  'use strict';
  const glyphs={
    spear:'<path d="m3 21 13-13m-1 1 1-7 6 0v6l-7 1Zm-8 6 4 4M5 17l2 2"/><path class="icon-solid" d="m16 8 6-6-6 0Z"/>',
    sacrifice:'<path d="m12 1 2 6 6-3-3 6 6 2-6 2 3 6-6-3-2 6-2-6-6 3 3-6-6-2 6-2-3-6 6 3Z"/><circle class="icon-solid" cx="12" cy="12" r="3"/>',
    salmon:'<path class="icon-solid" d="M3 12C6 5 14 5 19 10l3-3v10l-3-3C14 19 6 19 3 12Z"/><path d="M8 8c-2 3-2 5 0 8m3-8 2 2m-2 4 2 2"/><circle class="icon-eye" cx="5.7" cy="11" r=".7"/>',
    coin:'<circle class="icon-solid" cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="6.6"/><path d="m9 14 1.2-2h3.6l1.2 2-3 1.5Z"/><path d="M8 10v.2m3-2v.2m3 0v.2m2 1.8v.2"/>',
    can:'<path class="icon-solid" d="M5 6h14v14H5Z"/><ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 18c3 2 11 2 14 0M10 5h4"/><path d="m8 12 3-2 4 2-4 3-3-2-2 1v-3Z"/>',
    heart:'<path class="icon-solid" d="M12 21 3.5 12.5C-2 6 7 0 12 7c5-7 14-1 8.5 5.5Z"/>',
    home:'<path d="m3 11 9-8 9 8M5 9v12h5v-7h4v7h5V9"/>',
    play:'<path class="icon-solid" d="m8 4 13 8-13 8Z"/>',
    collection:'<path d="M5 5h14v16H5ZM8 2h8M8 9l2-2 2 2 2-2 2 2v5c-1 4-7 4-8 0Z"/><path d="M10 12h.1m3.9 0h.1M11 15h2"/>',
    missions:'<path d="M8 5H5v16h14V5h-3M9 3h6v4H9Z"/><path d="m8 12 1 1 2-2m2 1h3m-8 5h8"/>',
    more:'<circle class="icon-solid" cx="5" cy="12" r="1.4"/><circle class="icon-solid" cx="12" cy="12" r="1.4"/><circle class="icon-solid" cx="19" cy="12" r="1.4"/>',
    star:'<path class="icon-solid" d="m12 2 3 6.5 7 1-5 5 1 7-6-3.5L6 22l1-7-5-5 7-1Z"/>',
    trophy:'<path d="M7 3h10v7c0 7-10 7-10 0ZM7 5H3v4c0 3 3 4 5 4m9-8h4v4c0 3-3 4-5 4m-4 2v5m-5 1h10"/>',
    profile:'<circle cx="12" cy="8" r="4"/><path d="M4 22v-3c0-7 16-7 16 0v3"/>',
    crown:'<path d="m3 5 5 5 4-7 4 7 5-5-2 14H5ZM6 22h12"/>',
    power:'<path class="icon-solid" d="m14 2-10 12h7l-1 8 10-12h-7Z"/>',
    book:'<path d="M12 5C9 3 5 3 2 4v16c3-1 7-1 10 1 3-2 7-2 10-1V4c-3-1-7-1-10 1Zm0 0v16M5 8h4m6 0h4M5 12h4m6 0h4"/>',
    settings:'<path d="m9 3 6 0 1 3 3 1 2 5-2 5-3 1-1 3H9l-1-3-3-1-2-5 2-5 3-1Z"/><circle cx="12" cy="12" r="3"/>',
    globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18M5 7h14M5 17h14"/>',
    cart:'<path d="M2 3h3l3 13h11l3-10H6M9 10h11M12 6v10m5-10v10"/><circle cx="10" cy="21" r="1"/><circle cx="18" cy="21" r="1"/>',
    flag:'<path d="M5 22V3m0 0c5-4 9 5 15 0v10c-6 5-10-4-15 0"/>',
    infinity:'<path d="M12 12C3-1-2 16 5 18c3 1 5-3 7-6s4-7 7-6c7 2 2 19-7 6Z"/>',
    mystery:'<path d="m3 7 9-5 9 5v11l-9 5-9-5Zm0 0 9 5 9-5M12 12v11M8 5l9 5"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v7l4 2"/>',
    target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 1v4m0 14v4M1 12h4m14 0h4"/>',
    level:'<path d="m8 3 4 4 4-4v7H8Z"/><circle cx="12" cy="16" r="6"/><path d="m12 12 1 3 3 1-3 1-1 3-1-3-3-1 3-1Z"/>'
  };
  const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function icon(name,label=''){
    return '<svg class="game-icon icon-'+escape(name)+'" viewBox="0 0 24 24" focusable="false" '+(label?'role="img" aria-label="'+escape(label)+'"':'aria-hidden="true"')+'>'+ (glyphs[name]||glyphs.star)+'</svg>';
  }
  function mount(root=document){
    for(const el of root.querySelectorAll('[data-icon]'))if(el.dataset.mountedIcon!==el.dataset.icon){el.innerHTML=icon(el.dataset.icon);el.dataset.mountedIcon=el.dataset.icon;}
  }
  const currency={'🐟':['salmon','salmões'],'🪙':['coin','moedas'],'🥫':['can','latas de salmão']};
  function currencyMarkup(html){
    const english=typeof document!=='undefined'&&document.documentElement.lang==='en';
    return String(html).split(/(<[^>]*>)/).map((part,i)=>i%2?part:part.replace(/🐟|🪙|🥫/gu,char=>{
      const [name,label]=currency[char];return icon(name,english?({salmon:'salmon',coin:'coins',can:'salmon cans'})[name]:label);
    })).join('');
  }
  function hydrateCurrency(root=document.body){
    if(!root)return;
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];
    while(walker.nextNode()){
      const node=walker.currentNode;
      if(/🐟|🪙|🥫/u.test(node.nodeValue)&&!node.parentElement.closest('svg,script,style,textarea,option,[contenteditable]'))nodes.push(node);
    }
    for(const node of nodes){const t=document.createElement('template');t.innerHTML=currencyMarkup(escape(node.nodeValue));node.replaceWith(t.content);}
  }
  // All preview geometry comes from the same coordinates used by the simulation.
  function previewRoutes(map,width=1100,height=620){
    return (map.paths||[map.path]).filter(Boolean).map((points,index)=>{
      const inset=16,clamp=(v,max)=>Math.max(inset,Math.min(max-inset,v));
      const first=points[0],last=points[points.length-1];
      return {index,points:points.map(p=>({x:p.x,y:p.y})),start:{x:clamp(first.x,width),y:clamp(first.y,height)},end:{x:clamp(last.x,width),y:clamp(last.y,height)}};
    });
  }
  function routePreview(map,label,width=1100,height=620){
    const routes=previewRoutes(map,width,height);
    return '<svg class="map-route-preview" viewBox="0 0 '+width+' '+height+'" preserveAspectRatio="none" role="img" aria-label="'+escape(label)+'">'+routes.map(route=>{
      const color=route.index?'#f2bf91':'#a9e8d4',points=route.points.map(p=>p.x+','+p.y).join(' '),s=route.start,e=route.end;
      return '<polyline class="route-shadow" points="'+points+'"/><polyline class="route-line" style="--route-color:'+color+'" points="'+points+'"/><circle class="route-entry" cx="'+s.x+'" cy="'+s.y+'" r="13"/><path class="route-exit" d="M'+(e.x-10)+' '+(e.y-10)+'l20 20m0-20-20 20"/>';
    }).join('')+'</svg>';
  }
  function evolution(unit){
    const paths=Array.isArray(unit.paths)?unit.paths.map(n=>Math.max(0,Math.min(5,Number(n)||0))):null;
    const tier=paths?Math.max(...paths):Math.max(1,Math.min(4,Number(unit.level)||1));
    const branch=paths?paths.indexOf(tier):0;
    return {tier,branch:Math.max(0,branch),stage:tier>=4?2:tier>=2?1:0,apex:paths?tier>=5:tier>=4};
  }
  const unitCache=new Map();
  function drawEvolvedUnit(ctx,image,unit,r,size,color,foot,mastered=false){
    const style=evolution(unit);if(!style.stage||!image.complete||!image.naturalWidth)return false;
    const key=[image.src,unit.type,style.tier,style.branch,(unit.paths||[]).map(Boolean).join(''),r,size,color,foot,mastered].join(':');
    let composite=unitCache.get(key);
    if(!composite){
      const side=2*Math.ceil(Math.max(size-foot,Math.abs(foot),size*.5,r*1.7)+8),scale=2;
      composite=document.createElement('canvas');composite.width=composite.height=side*scale;
      const c=composite.getContext('2d');c.scale(scale,scale);c.translate(side/2,side/2);
      paintRegalia(c,unit,r,color,'back');
      c.fillStyle='#0710189c';c.strokeStyle=color+'ac';c.lineWidth=1.6;c.beginPath();c.ellipse(0,foot-1,size*.41,size*.12,0,0,Math.PI*2);c.fill();c.stroke();
      if(mastered)c.filter='sepia(.6) saturate(1.5)';
      c.drawImage(image,-size/2,foot-size,size,size);c.filter='none';
      paintRegalia(c,unit,r,color,'front');
      unitCache.set(key,composite);if(unitCache.size>96)unitCache.delete(unitCache.keys().next().value);
    }
    const side=composite.width/2;ctx.drawImage(composite,-side/2,-side/2,side,side);return true;
  }
  function paintRegalia(ctx,unit,r,color,layer){
    const style=evolution(unit);if(!style.stage)return;
    if(unit.type==='litter'){
      ctx.save();ctx.strokeStyle=color;ctx.lineWidth=2;ctx.fillStyle='#163d3b';
      if(layer==='back'){ctx.beginPath();ctx.roundRect(-r-8,-r*.9,r*2+16,r*1.7,5);ctx.fill();ctx.stroke();}
      else for(let i=0;i<3;i++){ctx.fillStyle=(unit.paths?.[i]||0)>0?['#ead2a1','#9ce4d9','#c0d994'][i]:'#4a6267';ctx.fillRect(-r+6+i*(r*.65),r*.42,Math.max(4,r*.4),4+style.stage);}
      ctx.restore();return;
    }
    const {stage,branch}=style,tech=['laser','electric','sniper','burst','ninja'].includes(unit.type),support=['salmon','litter','alchemist'].includes(unit.type);
    ctx.save();ctx.lineWidth=1.1;ctx.lineJoin='round';ctx.strokeStyle='#d6e5df';
    if(layer==='back'){
      const cloth=ctx.createLinearGradient(-r,0,r,r*1.3);cloth.addColorStop(0,tech?'#172730':support?'#12372a':'#241d35');cloth.addColorStop(.5,tech?'#39505a':support?'#35604a':'#534363');cloth.addColorStop(1,tech?'#172730':support?'#12372a':'#241d35');ctx.fillStyle=cloth;
      ctx.beginPath();ctx.moveTo(-r*.6,1);ctx.lineTo(-r*(stage===2?1.05:.85),r*1.18);
      ctx.lineTo(0,r*(branch===1?1.2:1.4));ctx.lineTo(r*(stage===2?1.05:.85),r*1.18);ctx.lineTo(r*.6,1);ctx.closePath();ctx.fill();ctx.stroke();
      ctx.strokeStyle=color;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-r*.7,r*.9);ctx.lineTo(0,r*1.16);ctx.lineTo(r*.7,r*.9);ctx.stroke();
      if(stage===2){
        // Different silhouettes identify the chosen path without covering the face.
        for(const side of [-1,1]){
          ctx.save();ctx.scale(side,1);ctx.fillStyle=color;ctx.strokeStyle='#0c1821';
          ctx.beginPath();ctx.moveTo(r*.65,2);ctx.lineTo(r*1.18,branch===0?-r*.65:-r*.25);
          ctx.lineTo(r*(branch===2?1.35:1.12),r*.42);ctx.lineTo(r*.7,r*.65);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();
        }
      }
    }else{
      const armor=ctx.createLinearGradient(0,r*.3,0,r*.85);armor.addColorStop(0,tech?'#566e78':support?'#4d7860':'#766483');armor.addColorStop(.45,tech?'#283e4d':support?'#204e40':'#3a3150');armor.addColorStop(1,'#15272d');ctx.fillStyle=armor;ctx.strokeStyle=color;ctx.lineWidth=1.3;
      // Collar and shoulder armor sit below the eyes of every base portrait.
      ctx.beginPath();ctx.moveTo(-r*.62,r*.33);ctx.lineTo(0,r*.64);ctx.lineTo(r*.62,r*.33);ctx.lineTo(r*.44,r*.78);ctx.lineTo(-r*.44,r*.78);ctx.closePath();ctx.fill();ctx.stroke();
      ctx.fillStyle=stage===2?'#e4eee6':color;ctx.beginPath();
      const y=r*.66;
      if(branch===0){ctx.moveTo(0,y-3);ctx.lineTo(3,y+2);ctx.lineTo(-3,y+2);}
      else if(branch===1){ctx.rect(-2.6,y-2.6,5.2,5.2);}
      else ctx.arc(0,y,3,0,Math.PI*2);
      ctx.fill();
      if(style.apex){ctx.strokeStyle=color;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-5,r*1.25);ctx.lineTo(0,r*1.42);ctx.lineTo(5,r*1.25);ctx.stroke();}
    }
    ctx.restore();
  }
  function fxBudget(level='balanced',reduced=false,crowded=false){
    const mode=reduced?'low':['low','balanced','high'].includes(level)?level:'balanced';
    const values={low:{impacts:16,muzzles:8,numbers:7,particles:60,shake:0},balanced:{impacts:36,muzzles:20,numbers:14,particles:120,shake:.65},high:{impacts:64,muzzles:32,numbers:22,particles:180,shake:1}};
    return {...values[mode],quiet:mode==='low'||crowded,mode};
  }
  function addDamageLabel(labels,{x,y,amount,crit=false,color},budget){
    if(!Number.isFinite(amount)||amount<=0)return;
    const existing=labels.find(label=>label.dmg&&label.age<.14&&Math.abs(label.x-x)<36&&Math.abs(label.y-y)<26);
    const format=n=>n>=10?String(Math.round(n)):String(Number(n.toFixed(1)));
    if(existing){existing.amount+=amount;existing.crit=existing.crit||crit;existing.text=(existing.crit?'✦ ':'')+'−'+format(existing.amount);if(crit)existing.color=color;existing.life=Math.min(existing.maxLife,existing.life+.06);return;}
    if(labels.filter(label=>label.dmg).length>=budget.numbers)return;
    labels.push({x,y,amount,crit,text:(crit?'✦ ':'')+'−'+format(amount),color,life:crit?.72:.56,maxLife:crit?.72:.56,age:0,dmg:true});
  }
  globalThis.CatoonsVisuals={icon,mount,currencyMarkup,hydrateCurrency,previewRoutes,routePreview,evolution,drawEvolvedUnit,fxBudget,addDamageLabel};
})();
