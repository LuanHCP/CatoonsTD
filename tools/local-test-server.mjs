import http from 'node:http';
import {createReadStream,statSync,readFileSync} from 'node:fs';
import {extname,join,normalize} from 'node:path';
const root=process.cwd(),port=Number(process.argv[2]||4192);
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.mp3':'audio/mpeg','.wav':'audio/wav'};
http.createServer((request,response)=>{
  try{
    const requestUrl=new URL(request.url,'http://localhost');
    // Test-only hooks exist in this loopback server, never in the distributed game.
    if(requestUrl.pathname==='/__test/game.js'){
      response.writeHead(200,{'Content-Type':mime['.js'],'Cache-Control':'no-store'});
      response.end(readFileSync(join(root,'src/game.js'),'utf8').replace('lan.onMessage(message=>{','lan.onMessage(window.__CatoonsMessageHandler=message=>{').replace('personalTd={reset,','window.__CatoonsTest={state,eventRules,matchRounds,enemyKind,pickEnemyPath,recordLeak,damageEnemy,makeDailyBoss,update,canControlTarget,lanSnapshot,pointAt,activateMasteryAbility,applyEclipseAuras,sellSelectedTower,moveRepositionedTower,processFarmIncome,litterTeamBonuses,showResult,completeMap,objectiveStats,applyLanSnapshot,rejectLockedLanMode,buyHeroLevel,upgradePrice,upgradeFrostPath,completeBossEvent,placeHero,placeTower,usePower,towerStats,upgradeBurstPath,marketReason,marketModifiers,acceptMarketDeal,settleMarketDeals,openMarket,closeMarket,makeEnemy,makeMiniBoss,makeBoss,captureCheckpoint,resumeCheckpoint,draw,drawTower,spawnDamageNumber,spawnImpactFx,triggerAttackFx,fxOptions,upgradeExpansionPath,makeCampaignColossus,updateCampaignAuras,updatePilot,summonShadowBalloon,updateShadowBloons,startRogue,rogueRules,rogueCardCandidates,ensureRogueDraft,applyRogueCard,advanceRogueStage,completeRogueStage,placeRogueReserve,activateRelic,relicDps,closeSacrifice,openRogueDraft,closeRogueModal,distPath,obstacleAt,currentMap,pathTotal,closePauseMenu,renderRelics,baseTowerStats,hasLineOfSight,perchAt};\npersonalTd={reset,'));return;
    }
    if(requestUrl.pathname==='/'&&requestUrl.searchParams.has('testHooks')){
      response.writeHead(200,{'Content-Type':mime['.html'],'Cache-Control':'no-store'});
      response.end(readFileSync(join(root,'index.html'),'utf8').replace(/src="src\/game\.js(?:\?[^"]*)?"/,'src="/__test/game.js"'));return;
    }
    const relative=decodeURIComponent(new URL(request.url,'http://localhost').pathname).replace(/^\/+/, '')||'index.html';
    const file=normalize(join(root,relative));if(!file.startsWith(root))throw new Error('invalid path');
    if(!statSync(file).isFile())throw new Error('not a file');
    response.writeHead(200,{'Content-Type':mime[extname(file).toLowerCase()]||'application/octet-stream','Cache-Control':'no-store'});createReadStream(file).pipe(response);
  }catch(_){response.writeHead(404);response.end('Not found');}
}).listen(port,'127.0.0.1',()=>console.log(`Catoons test server: http://127.0.0.1:${port}`));
