/* Original campaign encounters and unit rules. Pure simulation helpers. */
(()=>{
 'use strict';
 const rounds={beginner:20,medium:35,hardmaps:50,impossible:60};
 const paths={
  demonking:[
   {name:'Necromante',color:'#b394f5',tiers:[
    ['Ecos Famintos',360,'Sombras causam 40% mais dano e resistem a mais contatos.'],
    ['Legião Persistente',650,'Até 12 sombras, com vida dobrada e ataques antiblindagem.'],
    ['Ascensão Sombria',1150,'Abates próprios também invocam sombras; exército mais forte.'],
    ['Arautos do Abismo',2300,'Sombras de elite com mais vida, dano e tempo de permanência.'],
    ['Corte dos Renascidos',4800,'Até 22 sombras; inimigos grandes originam Arautos Reais.']
   ]},
   {name:'A Vingança do Rei',color:'#ef8d99',tiers:[
    ['Orgulho Ferido',340,'Até +30% de dano conforme as vidas perdidas.'],
    ['Memória da Queda',610,'Até +60% de dano e fogo sombrio mais forte.'],
    ['Coroa Rachada',1100,'Até +100% de dano; detecta camuflados e rompe blindagens.'],
    ['Último Juramento',2200,'Até +160% de dano e ataques 15% mais rápidos.'],
    ['O Rei Não Se Curva',4700,'Até +240% de dano; fúria cresce sem causar perda de vidas.']
   ]},
   {name:'Soberano do Medo',color:'#aee3cf',tiers:[
    ['Presença Real',320,'Amplia a aura de medo e sua duração.'],
    ['Selo da Submissão',590,'Amedrontados recebem mais dano de toda a defesa.'],
    ['Trono da Penumbra',1050,'Medo mais frequente e recuo maior de balões comuns.'],
    ['Comando do Abismo',2150,'Aura ampla, vulnerabilidade maior e fogo em área reforçado.'],
    ['Domínio da Coroa',4550,'Medo a cada 5s; marca até chefes, com recuo reduzido neles.']
   ]}
  ],
  pilot:[
   {name:'Esquadrão de Pulso',color:'#f4b67e',tiers:[
    ['Capacitor Duplo',230,'Disparos mais rápidos.'],['Pulso Concentrado',430,'Mais dano por projétil.'],
    ['Munição Ionizada',760,'Rompe blindagens e aumenta o dano.'],['Bateria de Bordo',1450,'Rajadas de dois pulsos por ataque.'],
    ['Comandante Estelar',3100,'Três pulsos por rajada e alto dano sustentado.']
   ]},
   {name:'Resgate Orbital',color:'#9ce7d5',tiers:[
    ['Scanner de Carga',250,'Detecta camuflados.'],['Feixe de Reboque',480,'A cada 18s, recua até dois balões comuns.'],
    ['Portão de Retorno',850,'Devolve até três balões ao início da própria rota.'],['Guincho Gravitacional',1650,'Até cinco balões, incluindo blindados; recarga de 16s.'],
    ['Terminal de Devoluções',3400,'Até oito balões por vez; recarga de 14s. Chefes são imunes.']
   ]},
   {name:'Farol de Reconhecimento',color:'#b9b0f3',tiers:[
    ['Radar de Bordo',240,'Detecta camuflados durante a patrulha.'],['Rastro Luminoso',450,'Acertos marcam alvos para receberem +8% de dano.'],
    ['Sinal Partilhado',820,'Marca +14% de dano e desacelera os alvos atingidos.'],['Vigia da Atmosfera',1550,'Marca +20% e tiros atravessam blindagens.'],
    ['Horizonte Aberto',3250,'Marca +28%, mais cadência e lentidão prolongada.']
   ]}
  ]
 };
 const definitions=(type,translate=x=>x)=>paths[type].map((p,i)=>({name:translate(p.name),icon:(type==='pilot'?['➤','◎','◉']:['♜','♛','✦'])[i],color:p.color,tiers:p.tiers.map(([name,cost,description])=>({name:translate(name),cost,description:translate(description)}))}));
 function unitPaths(t){return [0,1,2].map(i=>Math.max(0,Math.min(5,Math.floor(Number(t.paths?.[i])||0))));}
 function lock(t,path){const p=unitPaths(t);if(!Number.isInteger(path)||path<0||path>2)return 'Caminho inválido';if(p[path]>=5)return 'Caminho completo';if(!p[path]&&p.filter(n=>n>0).length>=2)return 'Máximo de 2 caminhos';if(p[path]>=3&&p.some((n,i)=>i!==path&&n>=4))return 'Caminho secundário limitado ao T3';return '';}
 function demonStats(base,t,lives,maxLives){
  const p=unitPaths(t),legacy=Math.max(0,Math.min(3,(t.level||1)-1));
  const out={...base,damage:base.damage*Math.pow(1.70,legacy),rate:base.rate*Math.pow(.82,legacy),range:Math.round(base.range*(1+legacy*.16)),burn:{...base.burn}};
  const missing=Math.max(0,Math.min(1,1-Math.max(0,lives)/Math.max(1,maxLives)));
  out.revengeMultiplier=1+[0,.30,.60,1,1.60,2.40][p[1]]*missing;
  out.damage*=out.revengeMultiplier*(1+p[2]*.05);out.rate*=p[1]>=4?1/1.15:1;
  out.burn.damage=(base.burn.damage+legacy*.38)*(1+p[1]*.12+p[2]*.07)*out.revengeMultiplier;
  out.burn.ticks=4+legacy;out.shadowCap=[8,10,12,14,18,22][p[0]]+legacy;
  out.shadowDamageMult=[1,1.4,1.8,2.5,3.6,5][p[0]]*(1+legacy*.18);out.shadowHpMult=[1,1.4,2,2.6,3.6,5][p[0]];
  out.shadowElite=p[0]>=4;out.shadowRoyal=p[0]>=5;out.summonOnKill=p[0]>=3;out.shadowLife=p[0]>=4?26:18;
  out.fearInterval=Math.min([11,10,9,8,6.5,5][p[2]],11-legacy*1.05);out.fearRadius=158+p[2]*22+legacy*14;out.fearDuration=5+p[2]*.7+legacy*.45;
  out.fearBack=52+p[2]*13+legacy*9;out.fearVuln=Math.max([.15,.17,.22,.28,.34,.40][p[2]],.15+legacy*.035);out.splash=base.splash+legacy*12+(p[2]>=4?22:0);
  out.breaksArmor=p[0]>=2||p[1]>=3||legacy>=2;out.detectsCamo=p[1]>=3||p[2]>=3||legacy>=3;return out;
 }
 function pilotStats(base,t){const p=unitPaths(t),out={...base};out.damage*= [1,1,1.35,1.9,2.3,3][p[0]];out.rate*= [1,.86,.86,.82,.78,.72][p[0]]*(p[2]>=5?.85:1);if((t.masteryBuffTimer||0)>0)out.rate/=1.35;out.multiShot=p[0]>=5?3:p[0]>=4?2:1;out.breaksArmor=p[0]>=3||p[2]>=4;out.detectsCamo=p[1]>=1||p[2]>=1;out.markBonus=[0,0,.08,.14,.20,.28][p[2]];out.markDuration=4;out.slow=p[2]>=5?2:p[2]>=3?1:0;out.slowFactor=.8;out.tractorCount=[0,0,2,3,5,8][p[1]];out.tractorCooldown=p[1]>=5?14:p[1]>=4?16:18;out.tractorReturn=p[1]>=3;out.tractorArmor=p[1]>=4;return out;}
 const colossi=[
  {id:'tin',name:'Casulo de Lata',color:'#91b8c8',scale:22,pace:.58,sigil:'◇',description:'Carapaça reduz o dano recebido enquanto estiver acima de metade da vida.'},
  {id:'tide',name:'Caravela da Maré',color:'#59d4c4',scale:36,pace:.53,sigil:'≋',description:'Alterna navegação lenta com arrancadas curtas.'},
  {id:'furnace',name:'Fornalha Errante',color:'#ee9b65',scale:50,pace:.49,sigil:'♨',description:'Recupera parte da vida de balões comuns próximos.'},
  {id:'beacon',name:'Farol do Silêncio',color:'#a89be9',scale:68,pace:.45,sigil:'◉',description:'A aura aumenta em 25% o intervalo entre ataques dos gatos próximos.'},
  {id:'crown',name:'Coroa do Vazio',color:'#e9c786',scale:90,pace:.41,sigil:'♛',description:'Alterna avanço protegido com uma janela lenta de maior vulnerabilidade.'}
 ];
 function encounter(round,final=false){if(round<20||!final&&(round-20)%10!==0)return null;return colossi[Math.min(4,Math.floor((round-20)/10))];}
 function motion(e){const phase=(e.colossusTime||0)%12;return e.colossus==='tide'?(phase<3?1.65:.78):e.colossus==='crown'?(phase<6?1.30:.65):1;}
 function resistance(e){return e.colossus==='tin'&&e.hp>e.maxHp*.5?.75:e.colossus==='crown'?((e.colossusTime||0)%12<6?.70:1.25):1;}
 function flight(t,time,width,height){const a=time*.36+(t.id||0)*1.7,x=width*.5+Math.sin(a)*(width*.39),y=height*.48+Math.sin(a*2)*(height*.30),mix=Math.max(0,Math.min(1,time/2));return{x:Number.isFinite(t.x)?t.x+(x-t.x)*mix:x,y:Number.isFinite(t.y)?t.y+(y-t.y)*mix:y};}
 function drawPilot(ctx,t,time,width,height,image,selected){
  const q=flight(t,time,width,height),p=unitPaths(t),branch=p.indexOf(Math.max(...p)),color=['#f4b67e','#9ce7d5','#b9b0f3'][branch];
  ctx.save();ctx.translate(t.x,t.y);ctx.strokeStyle=selected?'#efffff':'#8da9b7';ctx.fillStyle='#1a3446';ctx.lineWidth=selected?3:1.5;ctx.beginPath();ctx.ellipse(0,0,24,15,0,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.fillStyle='#9be6e9';ctx.font='bold 12px Arial';ctx.textAlign='center';ctx.fillText('A',0,4);ctx.restore();
  ctx.save();ctx.translate(q.x,q.y);ctx.fillStyle='#041d2933';ctx.beginPath();ctx.ellipse(0,32,25,8,0,0,Math.PI*2);ctx.fill();ctx.rotate(Math.sin(time*.4)*.1);
  if(image.complete&&image.naturalWidth)ctx.drawImage(image,-39,-41,78,78);else{ctx.fillStyle='#80cee8';ctx.beginPath();ctx.ellipse(0,0,30,15,0,0,Math.PI*2);ctx.fill();}
  if(Math.max(...p)>0){ctx.strokeStyle=color;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(0,8,34,9,0,0,Math.PI*2);ctx.stroke();}
  if(p[0]>=4){ctx.fillStyle=color;ctx.fillRect(-28,9,5,12);ctx.fillRect(23,9,5,12);}
  if(p[1]>=2){ctx.strokeStyle='#a3efda';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(-8,22);ctx.lineTo(-15,32);ctx.moveTo(8,22);ctx.lineTo(15,32);ctx.stroke();}
  if(p[2]>=2){ctx.strokeStyle='#c8bfff';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(0,-27,10,-2.6,-.5);ctx.stroke();ctx.beginPath();ctx.arc(0,-27,15,-2.6,-.5);ctx.stroke();}
  ctx.restore();
 }
 function drawColossus(ctx,e,time){
  const index=colossi.findIndex(c=>c.id===e.colossus),def=colossi[index],r=29+index*4;ctx.save();ctx.translate(0,Math.sin(time*2)*3);
  const g=ctx.createLinearGradient(-r,-r,r,r);g.addColorStop(0,def.color);g.addColorStop(.45,'#354859');g.addColorStop(1,'#111d2f');ctx.fillStyle=g;ctx.strokeStyle=def.color;ctx.lineWidth=3;
  ctx.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4-Math.PI/8,x=Math.cos(a)*r*(index===1?1.35:1),y=Math.sin(a)*r; i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.closePath();ctx.fill();ctx.stroke();
  ctx.strokeStyle=def.color+'99';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(0,0,r*.68,0,Math.PI*2);ctx.stroke();
  ctx.fillStyle=def.color;ctx.font='bold '+(22+index*2)+'px Segoe UI Symbol,Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(def.sigil,0,1);
  for(const x of [-1,1]){ctx.fillStyle='#1a2c3e';ctx.strokeStyle=def.color;ctx.beginPath();ctx.roundRect(x*r*.85-7,-12,14,31,4);ctx.fill();ctx.stroke();ctx.fillStyle=def.color;ctx.fillRect(x*r*.85-3,19,6,5+Math.sin(time*7)*3);}
  if(index===0){ctx.strokeStyle='#d6e7ed';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(-r*.5,-r*.6);ctx.lineTo(-r*.2,r*.7);ctx.moveTo(r*.5,-r*.6);ctx.lineTo(r*.2,r*.7);ctx.stroke();}
  if(index===2){ctx.fillStyle='#f5b266';for(let i=-1;i<=1;i++){ctx.beginPath();ctx.moveTo(i*13-4,-r+5);ctx.quadraticCurveTo(i*13-8,-r-8,i*13,-r-18);ctx.quadraticCurveTo(i*13+8,-r-5,i*13+4,-r+5);ctx.fill();}}
  if(index===3){ctx.strokeStyle=def.color+'55';ctx.setLineDash([5,7]);ctx.beginPath();ctx.arc(0,0,125,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);}
  if(index===4){ctx.strokeStyle=def.color;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(0,0,r+14,r*.5,time*.2,0,Math.PI*2);ctx.stroke();ctx.beginPath();ctx.moveTo(-20,-r+1);ctx.lineTo(-22,-r-16);ctx.lineTo(-8,-r-9);ctx.lineTo(0,-r-24);ctx.lineTo(8,-r-9);ctx.lineTo(22,-r-16);ctx.lineTo(20,-r+1);ctx.closePath();ctx.fillStyle='#725d3b';ctx.fill();ctx.stroke();}
  ctx.restore();
 }
 const english={
  'Necromante':'Necromancer','A Vingança do Rei':"The King's Revenge",'Soberano do Medo':'Sovereign of Fear','Esquadrão de Pulso':'Pulse Squadron','Resgate Orbital':'Orbital Rescue','Farol de Reconhecimento':'Reconnaissance Beacon',
  'Gato Astro':'Astro Cat','Patrulha aérea / 3 caminhos':'Air patrol / 3 paths','árvore de especialização':'specialization tree','Vingança':'Revenge','SOMBRAS':'SHADOWS','RETORNO':'RETURN',
  'Órbita de Emergência':'Emergency Orbit','Patrulha acelerada: +35% de cadência por 10 segundos.':'Accelerated patrol: +35% attack speed for 10 seconds.',
  'Uma nave tripulada patrulha o mapa com tiros leves e rápidos. A plataforma marca sua posição de seleção. Resgate Orbital devolve balões comuns à entrada; chefes são imunes.':'A piloted ship patrols the map with light, rapid shots. Its pad is the selection point. Orbital Rescue returns regular balloons to their entrance; bosses are immune.',
  'Casulo de Lata':'Tin Cocoon','Caravela da Maré':'Tide Caravel','Fornalha Errante':'Wandering Furnace','Farol do Silêncio':'Beacon of Silence','Coroa do Vazio':'Crown of the Void',
  'Carapaça reduz o dano recebido enquanto estiver acima de metade da vida.':'Its shell reduces incoming damage while above half health.',
  'Alterna navegação lenta com arrancadas curtas.':'Alternates slow sailing with short bursts of speed.',
  'Recupera parte da vida de balões comuns próximos.':'Restores some health to nearby regular balloons.',
  'A aura aumenta em 25% o intervalo entre ataques dos gatos próximos.':'Cats inside the aura have 25% longer attack intervals.',
  'Alterna avanço protegido com uma janela lenta de maior vulnerabilidade.':'Alternates protected advance with a slow, vulnerable window.',
  'Caminho inválido':'Invalid path','Caminho completo':'Path complete','Máximo de 2 caminhos':'Maximum of 2 paths','Caminho secundário limitado ao T3':'Secondary path limited to T3'
 };
 const tierEnglish={
  demonking:[
   [['Hungry Echoes','Shadows deal 40% more damage and survive more contacts.'],['Persistent Legion','Up to 12 shadows, double health and armor-breaking attacks.'],['Shadow Ascension','Own kills also summon stronger shadows.'],['Abyssal Heralds','Elite shadows gain health, damage and lifetime.'],['Court of the Reborn','Up to 22 shadows; large enemies create Royal Heralds.']],
   [['Wounded Pride','Up to +30% damage based on lost lives.'],['Memory of the Fall','Up to +60% damage and stronger shadow fire.'],['Cracked Crown','Up to +100% damage; detects camo and breaks armor.'],['Final Oath','Up to +160% damage and 15% faster attacks.'],['The King Will Not Bow','Up to +240% damage; gains fury without removing lives.']],
   [['Royal Presence','Increases fear radius and duration.'],['Seal of Submission','Feared enemies take more damage from the entire defense.'],['Throne of Dusk','More frequent fear and greater regular-balloon knockback.'],['Abyssal Command','Wide aura, greater vulnerability and stronger area fire.'],['Dominion of the Crown','Fear every 5s; also marks bosses, with reduced knockback.']]
  ],
  pilot:[
   [['Dual Capacitor','Faster shots.'],['Focused Pulse','More damage per projectile.'],['Ionized Ammunition','Breaks armor and increases damage.'],['Onboard Battery','Two pulses per attack.'],['Stellar Commander','Three pulses per burst and high sustained damage.']],
   [['Cargo Scanner','Detects camo.'],['Towing Beam','Every 18s, pushes back up to two regular balloons.'],['Return Gate','Returns up to three balloons to their own route entrance.'],['Gravity Winch','Up to five balloons, including armored ones; 16s cooldown.'],['Returns Terminal','Up to eight balloons at once; 14s cooldown. Bosses are immune.']],
   [['Onboard Radar','Detects camo during patrol.'],['Luminous Trail','Hits mark targets to take +8% damage.'],['Shared Signal','Marks for +14% damage and slows targets hit.'],['Atmospheric Watch','Marks for +20% and shots break armor.'],['Open Horizon','Marks for +28%, faster shots and longer slows.']]
  ]
 };
 for(const type of Object.keys(paths))paths[type].forEach((p,i)=>p.tiers.forEach(([name,,description],j)=>{english[name]=tierEnglish[type][i][j][0];english[description]=tierEnglish[type][i][j][1];}));
 globalThis.CatoonsExpansion={rounds,definitions,unitPaths,lock,demonStats,pilotStats,colossi,encounter,motion,resistance,flight,drawPilot,drawColossus,english};
})();
