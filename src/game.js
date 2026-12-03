'use strict';
const EventRules=window.CatoonsEvents;
const Fieldwork=window.CatoonsFieldwork;
const Visuals=window.CatoonsVisuals;
const Rogue=window.CatoonsRogue;
const Expansion=window.CatoonsExpansion;
let rogueVariant='normal';
let collectionClass='all',matchClass='all';
// ===== i18n (v0.29.0) =====
// Idioma: escolha salva > idioma do navegador (pt* = português) > inglês.
// Textos do jogo continuam escritos em português no código; $t('...') e $T`...`
// trocam cada trecho pelo equivalente em inglês do dicionário I18N_EN quando o
// idioma ativo é 'en'. Trocar de idioma salva a escolha e recarrega a página.
const I18N_LANG_KEY='catoonsTD_lang';
const I18N_LANG=(()=>{
  try{const s=localStorage.getItem(I18N_LANG_KEY);if(s==='pt'||s==='en')return s;}catch(e){}
  const nav=(navigator.languages&&navigator.languages[0])||navigator.language||'en';
  return /^pt/i.test(nav)?'pt':'en';
})();
const I18N_EN={
  ...Expansion.english,
  "Roguelike e relíquias":"Roguelike and relics",
  "EXPEDIÇÃO SOLO":"SOLO EXPEDITION","Travessia das Relíquias":"Relic Expedition",
  "Quatro mapas. Uma reserva de vidas. Gatinhos aleatórios e aprimoramentos conquistados por cartas.":"Four maps. One shared life pool. Random kittens and upgrades earned through cards.",
  "Dificuldade da expedição":"Expedition difficulty","Aprenda a montar sua equipe":"Learn to build your team","Conquiste as quatro relíquias":"Earn all four relics",
  "Seis rodadas por etapa. Os gatos e upgrades seguem na viagem; reposicione-os gratuitamente no próximo mapa. Até seis gatos na equipe.":"Six rounds per stage. Cats and upgrades travel with you; redeploy them for free on the next map. Up to six cats per team.",
  "Novos sorteios custam 200 salmões. Cartas evoluem uma unidade e oferecem até três escolhas válidas. T4 libera na terceira etapa; T5, na quarta.":"New draws cost 200 salmon. Each card upgrades one unit with up to three legal choices. T4 unlocks at stage three; T5 at stage four.",
  "Maestria normalizada, sem heróis, poderes da mochila ou relíquias durante a expedição. As relíquias conquistadas são usadas na campanha.":"Mastery is normalized. No heroes, backpack powers or relics during the expedition. Earned relics are used in campaign.",
  "Iniciar expedição":"Start expedition","Continuar expedição salva":"Resume saved expedition","Relíquias da campanha":"Campaign relics",
  "Conquiste cada etapa na Extrema. Equipe até duas antes da partida. No cooperativo, o anfitrião escolhe pela equipe.":"Clear each stage on Extreme. Equip up to two before a match. In co-op, the host chooses for the team.",
  "Relíquias":"Relics","Ver relíquias e roguelike":"View relics and roguelike","Relíquias da equipe":"Team relics","equipadas":"equipped","Conquistada":"Earned","Vença na Extrema":"Win on Extreme","✓ Equipada":"✓ Equipped","Equipar na campanha":"Equip for campaign",
  "Conquiste relíquias na expedição Extrema.":"Earn relics in the Extreme expedition.","Saia da sala cooperativa para jogar a expedição solo.":"Leave the co-op room to play the solo expedition.",
  "Extrema: mais balões e velocidade. Cada etapa vencida conquista uma relíquia permanente.":"Extreme: more balloons and speed. Each cleared stage earns a permanent relic.",
  "Normal: aprenda as cartas e a travessia. Relíquias são conquistadas na Extrema.":"Normal: learn the cards and the expedition. Relics are earned on Extreme.",
  "Quatro mapas, cartas e relíquias para a campanha.":"Four maps, cards and relics for campaign.","EQUIPE DA EXPEDIÇÃO":"EXPEDITION TEAM",
  "Evolução de unidade":"Unit evolution","Aumenta um nível deste gatinho sem gastar salmões.":"Raises this kitten by one level without spending salmon.",
  "Olhar de Cerco":"Siege Sight","Este gatinho passa a enxergar camuflados e romper blindagens.":"This kitten can detect camo and break armor.",
  "ESCOLHA SEU CAMINHO":"CHOOSE YOUR PATH","Cartas de aprimoramento":"Upgrade cards","Escolha uma melhoria para uma unidade. As outras opções são descartadas.":"Choose one upgrade for one unit. The other options are discarded.",
  "cartas disponíveis":"cards available","Posicione seus gatos. Se todos já atingiram o limite da etapa, as cartas ficam guardadas para o próximo mapa.":"Place your cats. If all have reached this stage's limit, cards are saved for the next map.",
  "Estoure balões para conquistar a próxima carta.":"Pop balloons to earn the next card.","Aplicar carta":"Apply card","ETAPA CONCLUÍDA":"STAGE CLEARED",
  "Sua equipe e aprimoramentos seguem na viagem. Reposicione os gatos sem custo.":"Your team and upgrades travel with you. Redeploy your cats for free.",
  "Relíquia conquistada para a campanha!":"Campaign relic earned!","Conquiste esta relíquia vencendo a etapa na Extrema.":"Earn this relic by clearing the stage on Extreme.",
  "Seguir para o próximo mapa":"Continue to next map","Reposicione sua equipe da reserva antes de iniciar.":"Redeploy your reserve team before starting.","Escolha um local livre, fora do caminho.":"Choose a free spot away from the road.",
  "RESERVA · GRÁTIS":"RESERVE · FREE","Sortear novo gatinho · 200 salmões":"Draw a new kitten · 200 salmon","camadas":"layers","cartas":"cards","Cartas":"Cards",
  "Fortuna do Rei":"King's Fortune","Lança do Herói":"Hero's Spear","Domínio Temporal":"Temporal Domain","Sacrifício Mútuo":"Mutual Sacrifice",
  "Dobra os salmões dos balões, fazendas e bônus da próxima rodada. Dois usos por partida. Vendas e transferências mantêm o valor.":"Doubles salmon from balloons, farms and the next round's clear bonus. Two uses per match. Sales and transfers keep their value.",
  "Dobra o dano por 10 segundos de jogo. Recarga de 180 segundos de combate.":"Doubles damage for 10 game seconds. Recharges in 180 combat seconds.",
  "Paralisa balões e chefes por 15 segundos de jogo. Os gatos continuam atacando. Um uso por partida.":"Freezes balloons and bosses for 15 game seconds. Cats keep attacking. One use per match.",
  "Consome todos os gatos e o herói, sem devolver compras ou upgrades. Cada inimigo presente recebe 10× o DPS atual da equipe. Um uso por partida.":"Consumes all cats and the hero without refunding purchases or upgrades. Each enemy present receives 10× the team's current DPS. One use per match.",
  "Fortuna preparada para a próxima rodada.":"Fortune is ready for the next round.","Todos os gatos e o herói serão consumidos sem reembolso.":"All cats and the hero will be consumed without a refund.",
  "Dano para cada inimigo presente":"Damage to each enemy present","Isso afeta a equipe inteira.":"This affects the entire team.","O anfitrião ativa as relíquias.":"The host activates relics.",
  "SACRIFÍCIO MÚTUO":"MUTUAL SACRIFICE","Consumir a equipe?":"Consume the team?","Sacrificar e liberar dano":"Sacrifice and unleash damage","Salvar e sair":"Save and exit",
  "Sorteie seus gatos e use cartas para evoluir. Vidas e equipe seguem pelos quatro mapas.":"Draw your cats and use cards to upgrade. Lives and team carry across all four maps.",
  "Evolua pelas cartas":"Upgrade through cards","Guardião da Travessia":"Expedition Guardian","Relíquias conquistadas permanecem na sua coleção.":"Earned relics remain in your collection.",
  "Coleção":"Collection","Mais":"More","Mais opções":"More options","SUA EQUIPE":"YOUR TEAM","EXPLORAR":"EXPLORE","PREFERÊNCIAS":"PREFERENCES",
  "Efeitos visuais":"Visual effects","Leves":"Light","Equilibrados":"Balanced","Intensos":"Intense",
  "Altera partículas e números de dano. Os ataques mantêm o mesmo alcance e dano.":"Changes particles and damage labels. Attack range and damage stay the same.",
  "Trajeto dos balões":"Balloon route","Entrada":"Entrance","Saída":"Exit",
  "Mercado de Peixes":"Fish Market",
  "🛒 Mercado de Peixes":"🛒 Fish Market",
  "ACORDOS DE RISCO":"RISK DEALS",
  "Fechar mercado":"Close market",
  "Até 3 negociações por partida e 1 por rodada. Cada risco dura as próximas 2 rodadas. Efeitos simultâneos se somam e não alteram bosses.":"Up to 3 deals per match and 1 per round. Each risk lasts for the next 2 rounds. Overlapping effects add together and do not affect bosses.",
  "O anfitrião negocia pela equipe. Cada jogador recebe os salmões e, na vitória, suas moedas.":"The host negotiates for the team. Each player receives the salmon and, on victory, their coins.",
  "Voltar ao jogo":"Back to game",
  "Aceitar acordo":"Accept deal",
  "Acordos desta partida":"Deals this match",
  "Adiantamento arriscado":"Risky advance",
  "Caravana lotada":"Crowded caravan",
  "Contrato de prestígio":"Prestige contract",
  "ao vencer as 2 rodadas":"after clearing the 2 rounds",
  "somente ao vencer a partida":"only on match victory",
  "% velocidade":"% speed",
  "% balões":"% balloons",
  "Concluído · recompensa recebida":"Completed · reward received",
  "Encerrado · adiantamento recebido":"Ended · advance received",
  "Encerrado sem recompensa":"Ended without reward",
  "Risco concluído · moedas na vitória":"Risk cleared · coins on victory",
  "Risco nas rodadas":"Risk on rounds",
  "Adiantamento recebido":"Advance received",
  "Disponível na Campanha, Caixinha Misteriosa e eventos de bosses.":"Available in Campaign, Mystery Box and boss events.",
  "Esta partida já terminou.":"This match has ended.",
  "Somente o anfitrião pode aceitar um acordo.":"Only the host can accept a deal.",
  "Aguarde a reconexão da equipe.":"Wait for the team to reconnect.",
  "Limite de 3 negociações atingido.":"The limit of 3 deals has been reached.",
  "Você já negociou nesta rodada. Conclua a próxima para negociar novamente.":"You already made a deal this round. Clear the next round to negotiate again.",
  "Limpe o campo para negociar entre rodadas.":"Clear the field to negotiate between rounds.",
  "Conclua 2 rodadas para negociar.":"Clear 2 rounds to negotiate.",
  "São necessárias pelo menos 2 rodadas restantes.":"At least 2 rounds must remain.",
  "concluída ·":"cleared ·",
  "negociações restantes":"deals remaining",
  "Risco nas próximas 2 rodadas. Pode repetir a oferta em outra rodada.":"Risk for the next 2 rounds. You can repeat an offer on another round.",
  "Confirmar":"Confirm",
  "Risco total com os acordos ativos":"Total risk including active deals",
  "Acordos aceitos não podem ser cancelados.":"Accepted deals cannot be canceled.",
  "Não foi possível salvar o acordo. Tente novamente.":"Could not save the deal. Please try again.",
  "/3 acordos":"/3 deals",
  "concluídos":"completed",
  "Os inimigos atravessaram sua defesa.":"The enemies broke through your defenses.",
  "Veja o resultado da partida.":"View the match results.",
  "A aura atordoa a categoria marcada e alimenta a cura do boss.":"The aura stuns the marked class and feeds the boss's healing.",
  "Quatro etapas com escudos de antiblindagem, camuflagem, fogo/laser e dano livre.":"Four stages with armor-breaking, camo detection, fire/laser and unrestricted damage shields.",
  "30 rodadas · 1 boss":"30 rounds · 1 boss",
  "latas por invasão":"cans per invasion",
  "Identidade do mapa":"Map identity",
  "Frentes alternadas":"Alternating fronts",
  "A partir da rodada 5, uma frente concentra 75% dos balões, depois a outra; a terceira rodada divide a pressão igualmente.":"From round 5, one front takes 75% of the balloons, then the other; the third round splits the pressure evenly.",
  "Rajadas da tempestade":"Storm gusts",
  "A cada 4 rodadas, os balões chegam em salvas compactas de cinco, com rápidos misturados e intervalos entre as salvas.":"Every 4 rounds, balloons arrive in compact volleys of five, with fast balloons mixed in and breaks between volleys.",
  "Embuçadas na neblina":"Fog ambushes",
  "Após o primeiro terço da fase, cada terceira rodada concentra camuflados. Nas dificuldades Normal e Difícil, as emboscadas finais também trazem camuflados blindados.":"After the first third of the stage, every third round concentrates camo balloons. On Normal and Hard, late ambushes also bring armored camo balloons.",
  "Procissões protegidas":"Protected processions",
  "A partir da rodada 8, cada quarta rodada começa com um Anjo e um Curandeiro em cada rota. Os bancos mantêm a visão por cima dos pilares.":"From round 8, every fourth round starts with an Angel and a Healer on each route. Benches keep sightlines clear above the pillars.",
  "Bônus de primeira vitória":"First victory bonus",
  "incluído no total":"included in total",
  "Primeira vitória nesta dificuldade":"First victory on this difficulty",
  "Balão que mais tirou vidas":"Balloon that cost the most lives",
  "Balões que mais tiraram vidas":"Balloons that cost the most lives",
  "Vidas retiradas":"Lives lost",
  "Quantidade que escapou":"Escaped count",
  "Empate na maior perda de vidas.":"Tie for the most lives lost.",
  "Desde a retomada deste save.":"Since this save was resumed.",
  "Uma invasão na rodada 30.":"One invasion at round 30.",
  "Três invasões nas rodadas 20, 40 e 60.":"Three invasions at rounds 20, 40 and 60.",
  "Vida: 50% / 75% / 100%.":"Health: 50% / 75% / 100%.",
  "Rodadas dos bosses":"Boss rounds",
  "Invasões vencidas":"Invasions defeated",
  "regras anteriores":"previous rules",
  "Sinergias":"Synergies",
  "Seções do Almanaque":"Almanac sections",
  "GUIA DE COMBINAÇÕES":"COMBINATION GUIDE",
  "Mantenha os participantes em campo. A combinação habilita a sinergia; o efeito acontece quando a condição da ficha é atendida.":"Keep the participants on the field. The combination enables the synergy; its effect triggers when the condition on the card is met.",
  "Os participantes podem ficar separados. Para combinar ataques no mesmo inimigo, sobreponha a cobertura deles. Resistências e detecção de camuflados continuam valendo.":"Participants can stand apart. Overlap their coverage to combine attacks on the same enemy. Resistances and camo detection still apply.",
  "Participantes":"Participants",
  "Como funciona":"How it works",
  "Disponível para montar":"Ready to build",
  "Ativa em campo":"Active on the field",
  "Sinergia secreta":"Secret synergy",
  "Gatinho secreto":"Secret kitten",
  "Descubra o gatinho secreto para revelar esta combinação.":"Discover the secret kitten to reveal this combination.",
  "combinações":"combinations",
  "reveladas":"revealed",
  "Consultar sinergias":"Synergy guide",
  "Libera no nível":"Unlocks at level",
  "Nível da conta":"Account level",
  "Continue na campanha para liberar este modo.":"Keep playing the campaign to unlock this mode.",
  "Este requisito vale para cada jogador da equipe.":"Every player on the team must meet this requirement.",
  "Todos os jogadores precisam atingir o nível exigido. Aguardando confirmação da equipe.":"All players must reach the required level. Waiting for team confirmation.",
  "Objetivos opcionais":"Optional objectives",
  "Objetivos opcionais do mapa":"Optional map objectives",
  "Equipe enxuta":"Small team",
  "Economia de salmões":"Salmon saver",
  "Sem despedidas":"No goodbyes",
  "Vença colocando até 3 unidades no total. Herói e gatinhos vendidos também contam.":"Win with at most 3 units placed in total. Heroes and sold kittens count too.",
  "Vença sem vender nenhum gatinho.":"Win without selling any kittens.",
  "Vença gastando até":"Win spending at most",
  "Compras, upgrades e níveis comprados do herói contam. Vendas não devolvem orçamento.":"Purchases, upgrades and purchased hero levels count. Sales do not restore the budget.",
  "Bônus da campanha solo, por mapa e dificuldade. Pode concluir em vitórias diferentes. Cada objetivo paga uma vez.":"Solo campaign bonuses, per map and difficulty. Complete them across different victories. Each objective pays once.",
  "Concluído anteriormente":"Previously completed",
  "Condição mantida":"Condition still met",
  "Tente na próxima partida":"Try again next match",
  "Novo objetivo concluído":"New objective completed",
  "Os objetivos estarão disponíveis na próxima partida. Este save é de uma versão anterior.":"Objectives will be available next match. This checkpoint is from an earlier version.",
  "unidades colocadas":"units placed",
  "salmões gastos":"salmon spent",
  "vendas":"sales",
  "Campanha":"Campaign",
  "Infinito":"Endless",
  "Boss diário":"Daily boss",
  "Escolha seu modo de jogo":"Choose your game mode",
  "Preparar equipe":"Prepare your team",
  "Comece por aqui":"Start here",
  "Aprenda o básico em 7 rodadas.":"Learn the basics in 7 rounds.",
  "Escolha um mapa e conquiste estrelas.":"Choose a map and earn stars.",
  "Veja até onde sua defesa aguenta.":"See how far your defense can go.",
  "Sorteie sua equipe com caixas de 200 salmões.":"Draw your team from boxes costing 200 salmon.",
  "Enfrente o chefe do dia, solo ou com amigos.":"Face today's boss solo or with friends.",
  "Equipe limitada e recompensa semanal.":"Limited roster and a weekly reward.",
  "Experimente gatinhos e inimigos livremente.":"Try out kittens and enemies freely.",
  "Modo treino":"Training",
  "Cosméticos":"Cosmetics",
  "Personalize seu perfil":"Customize your profile",
  "Caixinha Misteriosa":"Mystery Box",
  "Jogar solo":"Play solo",
  "Uma caixa, um gatinho surpresa.":"One box, one mystery kitten.",
  "Vença a fase.":"Clear the map.",
  "Supere seu recorde.":"Beat your record.",
  "Escolher mapa":"Choose a map",
  "Escolher mapa →":"Choose a map →",
  "Monte sua defesa":"Build your defense",
  "Jogar":"Play",
  "Solo ou em equipe":"Solo or co-op",
  "Modos de jogo":"Game modes",
  "Modo de jogo":"Game mode",
  "Equipe e herói":"Team and hero",
  "Sala cooperativa":"Co-op room",
  "O modo Caixinha Misteriosa é solo. Saia da sala para iniciar.":"Mystery Box is solo. Leave the room to start.",
  "Cada caixa custa 200 salmões. Escolha o lugar antes de descobrir o gatinho.":"Each box costs 200 salmon. Choose a spot before you find out which kitten it holds.",
  "A primeira caixa traz um gatinho de ataque. Gatinhos secretos podem sair durante a partida.":"The first box contains an attacking kitten. Secret kittens can appear during the match.",
  "Escolha um ponto do mapa para revelar o gatinho.":"Choose a spot on the map to reveal the kitten.",
  "Todos os gatinhos elegíveis atingiram o limite.":"All eligible kittens are at their limit.",
  "Caixinha revelada":"Mystery box opened",
  "Primeira Patrulha":"First Patrol",
  "Última Missa":"Last Mass",
  "Travessia Elétrica":"Thunder Crossing",
  "Turno da Meia-Noite":"Midnight Shift",
  "Desafio semanal":"Weekly challenge",
  "Primeira partida":"First match",
  "Aprenda a posicionar e evoluir gatinhos. Derrube o Mini Dirigível na última rodada.":"Learn to place and upgrade kittens. Take down the Mini Blimp in the final round.",
  "Equipe fixa, sem heróis, poderes ou bônus de maestria.":"Fixed roster, with no heroes, powers or mastery bonuses.",
  "Equipe disponível":"Available kittens",
  "por tipo":"per type",
  "em campo":"on the field",
  "Primeira vitória":"First win",
  "Começar patrulha":"Start patrol",
  "Inicie a rodada quando sua defesa estiver pronta. Use 2× ou 3× para acelerar a partida.":"Start the round when your defense is ready. Use 2× or 3× to speed up the match.",
  "Detalhes do desafio":"Challenge details",
  "Jogar desafio":"Play challenge",
  "Jogar de novo":"Play again",
  "Recompensa recebida":"Reward claimed",
  "Saia da sala cooperativa para jogar esta missão solo.":"Leave the co-op room to play this solo mission.",
  "Gatinho fora da equipe desta missão.":"This kitten is outside the mission roster.",
  "Limite de gatinhos em campo atingido.":"You've reached the limit for kittens on the field.",
  "Aguarde o fim da rodada atual.":"Wait for the current round to end.",
  "Em andamento":"In progress",
  "Heróis e poderes ficam fora desta missão.":"Heroes and powers are unavailable in this mission.",
  "Mini Dirigível na última rodada.":"Mini Blimp in the final round.",
  "Dirigível na última rodada.":"Boss blimp in the final round.",
  "Toda segunda, à meia-noite de Brasília.":"Rotates every Monday at midnight, Brasília time.",
  "Todos":"All",
  "Padrão":"Standard",
  "Mágico":"Magic",
  "Tecnológico":"Tech",
  "Filtrar coleção por categoria":"Filter collection by category",
  "Filtrar gatinhos por categoria":"Filter kittens by category",
  "Save na nuvem":"Cloud save",
  "Entrar com Google":"Sign in with Google",
  "Sincronizar agora":"Sync now",
  "Sair da conta":"Sign out",
  "Baixar cópia anterior":"Download previous copy",
  "Progresso deste aparelho":"Progress on this device",
  "Progresso da nuvem":"Cloud progress",
  "Vincular este progresso":"Link this progress",
  "Usar o progresso deste aparelho":"Use progress from this device",
  "Usar o progresso da nuvem":"Use cloud progress",
  "Tentar conectar":"Try connecting",
  "Jogue como visitante ou entre com Google para sincronizar seu progresso.":"Play as a guest or sign in with Google to sync your progress.",
  "Abra o jogo no GitHub Pages para entrar com Google.":"Open the game on GitHub Pages to sign in with Google.",
  "Carregando o login com Google…":"Loading Google sign-in…",
  "Conclua o login na janela do Google.":"Finish signing in in the Google window.",
  "Sincronizando com a nuvem…":"Syncing with the cloud…",
  "Progresso sincronizado.":"Progress synced.",
  "Progresso salvo neste aparelho. A sincronização continua quando a conexão voltar ou ao abrir o perfil.":"Progress is saved on this device. Sync resumes when the connection returns or you open your profile.",
  "O navegador não conseguiu guardar a cópia local.":"The browser could not store the local copy.",
  "O Firebase recusou o acesso ao save.":"Firebase denied access to the save.",
  "Não foi possível conectar ao Firebase. Tente novamente.":"Could not connect to Firebase. Try again.",
  "Permita a abertura da janela do Google neste site e tente novamente.":"Allow the Google pop-up for this site and try again.",
  "Login com Google interrompido. Tente novamente.":"Google sign-in was interrupted. Try again.",
  "Não foi possível sair da conta. Tente novamente.":"Could not sign out. Try again.",
  "Escolha o progresso que deseja vincular.":"Choose which progress to link.",
  "Há dois saves diferentes. Escolha qual usar.":"Two saves differ. Choose which one to use.",
  "Vincule o progresso deste aparelho à conta Google. A cópia de visitante fica disponível neste navegador.":"Link this device’s progress to your Google account. The guest copy stays available in this browser.",
  "A versão escolhida passa a ser o save da conta. A outra fica disponível para download neste aparelho.":"Your choice becomes the account save. The other copy is available to download on this device.",
  "Conta conectada":"Signed in",
  "Saia da conta para apagar o progresso de visitante.":"Sign out to reset guest progress.",
  "Importar este arquivo substitui o progresso desta conta neste aparelho e envia a alteração ao sincronizar. Continuar?":"Importing this file replaces this account’s local progress and sends the change when syncing. Continue?",
  "📋 Missões":"📋 Missions",
  "📖 Almanaque":"📖 Almanac",
  "PROGRESSO SOLO":"SOLO PROGRESS",
  "Missões diárias":"Daily missions",
  "As missões mudam à meia-noite de Brasília. As moedas entram automaticamente ao concluir.":"Missions rotate at midnight Brasília time. Coins are awarded automatically on completion.",
  "Conclua rodadas":"Clear rounds",
  "Estoure balões":"Pop balloons",
  "Rompa blindagens":"Break armor layers",
  "Estoure balões camuflados":"Pop camouflaged balloons",
  "Vença um mapa da campanha":"Win a campaign map",
  "Derrote uma invasão do evento ou um chefão da campanha":"Defeat an event invasion or a campaign boss",
  "Vença na campanha com duas categorias de gatinhos em campo":"Win a campaign map with two cat classes on the field",
  "✓ Recebido":"✓ Received",
  "Patrulha da Semana":"Weekly Patrol",
  "Conclua 10 missões entre segunda e domingo. O primeiro resgate também libera o broche no perfil.":"Finish 10 missions from Monday to Sunday. The first completion also unlocks the profile medal.",
  "Progresso semanal":"Weekly progress",
  "Prêmio semanal":"Weekly reward",
  "✓ Concluído":"✓ Completed",
  "ALMANAQUE":"ALMANAC",
  "Inimigos e bosses":"Enemies and bosses",
  "Encontre cada inimigo em uma partida para liberar a ficha com suas resistências e estratégias.":"Encounter each enemy in a match to unlock its strengths and counter strategies.",
  "fichas":"entries",
  "Encontre em uma partida para liberar a ficha.":"Encounter it in a match to unlock this entry.",
  "Balão comum":"Basic balloon",
  "A cor indica a resistência do balão e quantas vidas ele tira se escapar.":"The color tells you how tough the balloon is and how many lives it costs if it escapes.",
  "Gatos Dardo e Bombinha cobrem grupos. Gelinho ajuda a segurar a fila.":"Dart and Bomb cats handle groups. Frost helps slow them down.",
  "Aparece na última rodada de cada mapa, com 75× a vida do inimigo regular mais resistente.":"Appears in the final round with 75× the health of the toughest regular enemy.",
  "Concentre dano. O Cipó reduz sua velocidade. Se escapar, a partida acaba.":"Focus damage. Vine slows the boss down. The match ends if it escapes.",
  "Quatro escudos em sequência: antiblindagem, detecção de camuflados, fogo ou laser, e qualquer dano.":"Four shields in sequence: armor-breaking, camouflage detection, fire or laser, and any damage.",
  "Prepare Bombinha, Sniper e Laser ou um Mago com fogo. O Cipó ajuda a ganhar tempo entre os escudos.":"Bring Bomb, Sniper and Laser or a fire Wizard. Vine helps buy time between shields.",
  "A aura atordoa uma categoria por etapa e recupera vida enquanto ela estiver no alcance. A cura é limitada à etapa atual.":"The aura stuns one class per phase and heals while it is in range. Healing is capped at the current phase.",
  "Padrão → Mágico → Tecnológico → Suporte. Reposicione a categoria marcada durante o aviso de 3 s. Heróis ficam livres da aura.":"Standard → Magic → Tech → Support. Move the marked class during the 3-second warning. Heroes are immune.",
  "🥷 Primeiros camuflados: prepare um Sniper ou detecção":"🥷 First camo: prepare a Sniper or detection",
  "🛡️ Primeiros blindados: prepare um Bombinha ou quebra de blindagem":"🛡️ First armor: prepare a Bomb cat or armor-breaking",
  "Modo treino":"Training mode",
  "🧪 Modo treino":"🧪 Training mode",
  "Experimente defesas e inimigos":"Try defenses and enemies",
  "LABORATÓRIO DE DEFESA":"DEFENSE LAB",
  "Teste gatinhos desbloqueados com 100.000 salmões de treino. O treino usa poderes de teste e fica separado do progresso.":"Test unlocked cats with 100,000 training salmon. The lab uses test powers and stays separate from progression.",
  "Entrar no treino":"Enter training",
  "Inimigo do treino":"Training enemy",
  "Quantidade ou invasão":"Count or invasion",
  "1 alvo":"1 target",
  "10 alvos":"10 targets",
  "Invasão 20":"Invasion 20",
  "Invasão 40":"Invasion 40",
  "Invasão 60":"Invasion 60",
  "Limpar alvos":"Clear targets",
  "Chamar alvos de treino":"Spawn training targets",
  "Chamar alvos":"Spawn targets",
  "Carga de teste":"Test charge",
  "Chefão da campanha":"Campaign boss",
  "Monte sua defesa e selecione os alvos. Use o botão Chamar alvos para começar.":"Build your defense and pick your targets. Use Spawn targets to start.",
  "Saia da sala cooperativa para entrar no treino.":"Leave the co-op room to enter training.",
  "Alvos limpos. Sua defesa continua no mapa.":"Targets cleared. Your defense stays on the map.",
  "🧪 Alvos de treino:":"🧪 Training targets:",
  "Teste encerrado. Ajuste sua defesa ou chame novos alvos.":"Test finished. Adjust your defense or spawn new targets.",
  "PARTIDA SOLO SALVA":"SAVED SOLO MATCH",
  "Partidas salvas":"Saved matches",
  "▶ Continuar partida":"▶ Continue match",
  "💾 Salvar e voltar à central":"💾 Save and return to hub",
  "Começar de novo substitui a partida solo salva deste modo. Continuar?":"Starting over replaces the solo save for this mode. Continue?",
  "Saia da sala cooperativa para continuar a partida solo.":"Leave the co-op room to continue your solo match.",
  "Ao retomar, você volta ao intervalo salvo antes do combate. Voltar à central?":"Resuming takes you back to the saved break before combat. Return to the hub?",
  "Moedas e latas entram quando o campo ficar livre.":"Coins and cans are awarded once the field is clear.",
  "Próxima rodada:":"Next round:",
  "💾 Partida retomada. Próxima rodada:":"💾 Match resumed. Next round:",
  "Volte ao lobby para importar um save.":"Return to the lobby to import a save.",
  "O navegador não conseguiu guardar a partida.":"The browser could not save the match.",
  "moedas de missões":"mission coins",
  "Enfrente o boss da rotação nas rodadas 20, 40 e 60, sozinho ou em equipe.":"Fight the rotating boss on rounds 20, 40 and 60, solo or as a team.",
  "Imobiliza inimigos comuns e reduz em 35% a velocidade de bosses e mini-bosses. Raízes Profundas chega a 60%; a lentidão não se soma entre Cipós.": "Roots regular enemies and slows bosses and mini-bosses by 35%. Deep Roots reaches 60%; multiple Vine Cats do not stack their slows.",
  "Prende +1 alvo por vez. Bosses e mini-bosses recebem lentidão, nunca prisão.": "Controls +1 target at a time. Bosses and mini-bosses are slowed, never rooted.",
  "Cada tier de Raízes Profundas fortalece a lentidão contra bosses em 5 pontos percentuais (até 60%).": "Each Deep Roots tier strengthens the boss slow by 5 percentage points (up to 60%).",
  "Prende todos os inimigos comuns por 4s e reduz em 65% a velocidade dos bosses por 4s, sem imobilizá-los.": "Roots all regular enemies for 4s and slows bosses by 65% for 4s without immobilizing them.",
  "🌿 lento": "🌿 slowed",
  "comuns • Bosses: lentidão": "regular enemies • Boss slow",
  "% • Duração": "% • Duration",
  "s • bosses: lentidão": "s • boss slow",
  "Não causa dano por padrão: prende inimigos comuns e desacelera bosses sem pará-los. Combine com torres de dano.": "Deals no damage by default: roots regular enemies and slows bosses without stopping them. Combine with damage towers.",
  "O último escudo aceita todos os ataques. O Cipó desacelera bosses sem prendê-los.": "The last shield accepts every attack. Vine Cat slows bosses without rooting them.",
  "NAVEGADOR • v0.41.0 BETA": "BROWSER • v0.41.0 BETA",
  "🧪 Beta v0.41.0": "🧪 Beta v0.41.0",
  "FICHA DE UPGRADES": "UPGRADE SHEET",
  "CAMINHO": "PATH",
  "EVOLUÇÃO": "PROGRESSION",
  "Caminho linear": "Linear progression",
  "Base": "Base",
  "Upgrade para nível": "Upgrade to level",
  "Abrir caminhos e upgrades de": "Open paths and upgrades for",
  "Fechar detalhes do gatinho": "Close kitten details",
  "Preço de colocação por categoria de mapa": "Placement price by map category",
  "Escolha até 2 caminhos: um pode chegar ao T5 e o caminho secundário fica limitado ao T3.": "Choose up to 2 paths: one can reach T5 and the secondary path is limited to T3.",
  "📏 Alcance global": "📏 Global range",
  "🛡️ Quebra blindagem": "🛡️ Breaks armor",
  "🥷 Detecta camuflados": "🥷 Detects Camo",
  "alcance global": "global range",
  "detecta Camo": "detects Camo",
  "quebra blindagem": "breaks armor",
  "recarga": "cooldown",
  "cadência": "rate",
  "💥 Dano:": "💥 Damage:",
  "📏 Alcance:": "📏 Range:",
  "⚡ Cadência:": "⚡ Fire rate:",
  "💣 Área:": "💣 Area:",
  "⚡ Cadeia:": "⚡ Chain:",
  "🎣 Renda: 🐟": "🎣 Income: 🐟",
  "🌱 Iniciantes:": "🌱 Beginner:",
  "🧭 Medianos:": "🧭 Medium:",
  "🔥 Difíceis:": "🔥 Hard:",
  "💀 Impossíveis:": "💀 Impossible:",
  "• 🎮 jogando Minecraft": "• 🎮 playing Minecraft",
  "• ⏱️ desiste em": "• ⏱️ quits in",
  "🎮 Sem upgrades": "🎮 No upgrades",
  "Gatinho Mister": "Mister Kitten",
  "Gamer / dano simbólico": "Gamer / token damage",
  "Gatinho secreto. Custa 999, dá 1 de dano com alcance minúsculo e, depois de 30 segundos em campo, larga a defesa para jogar Minecraft.": "Secret kitten. Costs 999, deals 1 damage with a tiny range and, after 30 seconds on the field, abandons the defense to play Minecraft.",
  "Só mais uma partida": "Just one more game",
  "Mister promete que vai ajudar: volta a dar 1 de dano por 10 segundos antes de voltar pro Minecraft.": "Mister promises to help: deals 1 damage again for 10 seconds before going back to Minecraft.",
  "Não conte com ele. Alcance de 5, 1 de dano e, depois de 30 segundos, nenhum.": "Don't count on him. Range 5, 1 damage and, after 30 seconds, none at all.",
  "🎮 Saiu pra jogar": "🎮 Gone gaming",
  "Mister largou a defesa: agora ele só quer saber de Minecraft.": "Mister abandoned the defense: now all he cares about is Minecraft.",
  "Mister não aceita upgrades. Ele está ocupado demais jogando.": "Mister doesn't take upgrades. He's way too busy gaming.",
  "🎮 Só mais uma...": "🎮 Just one more...",
  "Amo jogar minecraft por 14h seguidas": "I love playing Minecraft for 14 hours straight",
  "Gatinho Mister, 999 salmões": "Mister Kitten, 999 salmon",
  "Fácil": "Easy",
  "Começa com 🐟 350 salmões. +3 vidas e sem blindados. Rodadas definidas pela categoria do mapa.": "Starts with 🐟 350 salmon. +3 lives and no armored enemies. Map category determines the round limit.",
  "Começa com 🐟 350 salmões. Ondas mais cheias, inimigos mais rápidos e blindados a partir daqui.": "Starts with 🐟 350 salmon. Fuller waves, faster enemies and armored enemies from here on.",
  "Difícil": "Hard",
  "Começa com 🐟 350 salmões. Inimigos muito rápidos e margem pequena para erro. Rodadas definidas pela categoria do mapa.": "Starts with 🐟 350 salmon. Very fast enemies and little room for error. Map category determines the round limit.",
  "Bosque dos Gatinhos": "Kitten Grove",
  "Curvas abertas, árvores iluminadas e um grande gancho ao redor do bosque central — o mapa mais simples para aprender as tropas.": "Wide curves, glowing trees and a big hook around the central grove — the simplest map for learning your troops.",
  "Serra Felina": "Feline Ridge",
  "Montanhas, neblina e uma estrada de montanha com duas curvas fechadas em ziguezague.": "Mountains, fog and a mountain road with two tight zigzag turns.",
  "Pedágio da Meia-Noite": "Midnight Tollbooth",
  "Cidade ao fundo, postes de luz e uma volta quase completa ao redor da praça do pedágio — o trecho mais pesado dos mapas Iniciantes.": "A city in the background, street lamps and an almost full loop around the toll plaza — the toughest stretch of the Beginner maps.",
  "Prado das Patinhas": "Paw Meadow",
  "Pradaria aberta com curvas largas e poucos bloqueios. Introduz posicionamento em ambos os lados da rota sem apertar demais a economia.": "Open grassland with wide curves and few obstacles. Introduces placing on both sides of the track without squeezing your economy too much.",
  "Riacho do Novelo": "Yarn Creek",
  "Uma rota sinuosa acompanha um riacho. As curvas aumentam o tempo no alcance, mas pedras começam a criar pontos cegos importantes.": "A winding track follows a creek. The curves keep enemies in range longer, but rocks start creating important blind spots.",
  "Jardim das Lanternas": "Lantern Garden",
  "O último treino antes dos mapas Médios: rota longa ao redor de jardins e lanternas, com vários bloqueios de visão próximos às melhores curvas.": "The last practice before the Medium maps: a long track around gardens and lanterns, with several line-of-sight blockers near the best curves.",
  "Desfiladeiro Escaldante": "Scorching Canyon",
  "Mapa mediano: rota bem mais longa e sinuosa entre as rochas, mais rodadas e mais balões por onda que os mapas iniciantes.": "Medium map: a much longer, winding track between the rocks, with more rounds and more balloons per wave than the beginner maps.",
  "Porto das Sardinhas": "Sardine Harbor",
  "Cais estreitos e contêineres criam corredores de tiro. Mais balões por onda e uma rota que muda de direção várias vezes.": "Narrow docks and containers create firing lanes. More balloons per wave and a track that changes direction several times.",
  "Ruínas do Ronrom": "Purr Ruins",
  "Ruínas antigas dividem as melhores linhas de tiro. A rota faz um grande oito e exige coberturas que funcionem em mais de uma passagem.": "Ancient ruins split the best firing lines. The track makes a big figure eight and demands coverage that works on more than one pass.",
  "Fábrica de Brinquedos": "Toy Factory",
  "Esteiras imaginárias, máquinas e curvas de 90°. É o mapa Mediano mais pesado e prepara o jogador para defender setores separados.": "Imaginary conveyor belts, machines and 90° turns. The toughest Medium map, preparing you to defend separate sectors.",
  "Vale Bifurcado": "Forked Valley",
  "Mapa Difícil: duas trilhas separadas por uma cordilheira central, cada uma exigindo sua própria defesa. As 2 primeiras rodadas vêm só pela trilha de cima, as 2 seguintes só pela de baixo — a partir da rodada 5 as duas trilhas recebem balões ao mesmo tempo.": "Hard map: two tracks separated by a central mountain range, each needing its own defense. The first 2 rounds come only through the top track, the next 2 only through the bottom — from round 5 on, both tracks get balloons at the same time.",
  "Ponte da Tempestade": "Storm Bridge",
  "Mapa Difícil: duas pontes longas atravessam a tempestade. As rotas pressionam lados opostos e os rochedos centrais reduzem as linhas de tiro cruzadas.": "Hard map: two long bridges cross the storm. The tracks press opposite sides and the central boulders cut down cross-fire lines.",
  "Passagem Cega": "Blind Pass",
  "Mapa Impossível: as mesmas duas trilhas paralelas do Vale Bifurcado, agora numa neblina espessa cheia de rochedos que bloqueiam a visão das torres — e com 10% menos salmões para trabalhar.": "Impossible map: the same two parallel tracks from Forked Valley, now in thick fog full of boulders that block your towers' line of sight — and with 10% less salmon to work with.",
  "Festa na Igreja": "Church Festival",
  "Mapa Impossível: duas procissões entram por portas diferentes e se cruzam no centro da igreja. Os pilares bloqueiam a visão, mas gatinhos colocados sobre os bancos enxergam por cima deles.": "Impossible map: two processions enter through different doors and cross in the middle of the church. The pillars block line of sight, but kittens placed on the pews can see over them.",
  "Iniciantes": "Beginner",
  "6 mapas de aprendizado com pressão crescente: rotas simples no começo e mais obstáculos/economia apertada perto do final.": "6 learning maps with rising pressure: simple tracks at first, then more obstacles and a tighter economy near the end.",
  "Medianos": "Medium",
  "4 mapas com mais densidade, rotas longas, bloqueios de visão e decisões de posicionamento mais exigentes.": "4 maps with more density, long tracks, line-of-sight blockers and more demanding placement decisions.",
  "Difíceis": "Hard",
  "2 mapas de duas rotas: a defesa precisa ser dividida e pouco espaço pode ser desperdiçado.": "2 dual-track maps: your defense has to be split and there is little space to waste.",
  "Impossíveis": "Impossible",
  "2 desafios máximos de duas rotas: neblina ou caminhos em cruz, visão bloqueada, pouca economia e inimigos mais fortes.": "2 ultimate dual-track challenges: fog or crossing paths, blocked vision, a tight economy and stronger enemies.",
  "Vermelho": "Red",
  "Azul": "Blue",
  "Verde": "Green",
  "Amarelo": "Yellow",
  "Rosa": "Pink",
  "Preto": "Black",
  "Gatinho Dardo": "Dart Cat",
  "Versátil / 3 caminhos": "Versatile / 3 paths",
  "Possui árvore própria de upgrades: Arqueiro, Lanceiro de Fogo ou Suporte. Pode usar até 2 caminhos; um chega ao T5 e o secundário ao T3.": "Has its own upgrade tree: Archer, Fire Lancer or Support. Can use up to 2 paths; one reaches T5 and the secondary reaches T3.",
  "Gato Gelinho": "Frosty Cat",
  "Controle em área": "Area control",
  "FULL AOE: a cada ataque acerta e reduz a velocidade de todos os alvos válidos dentro do alcance.": "FULL AOE: every attack hits and slows all valid targets within range.",
  "Gato Bombinha": "Bomb Cat",
  "Blindagem + área / 3 caminhos": "Armor + area / 3 paths",
  "Sempre quebra blindagem (incluindo pesados e camuflados-revelados) e causa dano em área. Possui árvore própria: Barril Reforçado, Fragmentação ou Nuvem Tóxica. Pode usar até 2 caminhos; um chega ao T5 e o secundário ao T3.": "Always breaks armor (including heavy and revealed camo) and deals area damage. Has its own tree: Reinforced Barrel, Fragmentation or Toxic Cloud. Can use up to 2 paths; one reaches T5 and the secondary reaches T3.",
  "Gato Laser": "Laser Cat",
  "Ataque muito rápido / 3 caminhos": "Very fast attack / 3 paths",
  "Alta cadência para limpar grupos de balões comuns. Possui árvore própria: Foco de Precisão, Superaquecimento ou Grade de Plasma. Pode usar até 2 caminhos; um chega ao T5 e o secundário ao T3.": "High fire rate to clear groups of regular balloons. Has its own tree: Precision Focus, Overheat or Plasma Grid. Can use up to 2 paths; one reaches T5 and the secondary reaches T3.",
  "Gato Ninja": "Ninja Cat",
  "Dano explosivo / 3 caminhos": "Burst damage / 3 paths",
  "Ataques rápidos com alto dano por alvo. Possui árvore própria: Lâminas Afiadas, Kunai Envenenado ou Sombra Assassina. Pode usar até 2 caminhos; um chega ao T5 e o secundário ao T3.": "Fast attacks with high single-target damage. Has its own tree: Sharp Blades, Poisoned Kunai or Assassin Shadow. Can use up to 2 paths; one reaches T5 and the secondary reaches T3.",
  "Gato Mago": "Wizard Cat",
  "Magia em área / 3 caminhos": "Area magic / 3 paths",
  "Projéteis mágicos com splash e controle leve. Possui árvore própria: Arcano Amplificado, Chamas Arcanas ou Runas de Fraqueza. Pode usar até 2 caminhos; um chega ao T5 e o secundário ao T3.": "Magic projectiles with splash and light control. Has its own tree: Amplified Arcana, Arcane Flames or Runes of Weakness. Can use up to 2 paths; one reaches T5 and the secondary reaches T3.",
  "Gato Volts": "Volts Cat",
  "Dano em cadeia / 3 caminhos": "Chain damage / 3 paths",
  "O raio salta entre até 4 alvos próximos. Possui árvore própria: Sobrecarga, Corrente Ampliada ou Tempestade Estática. Pode usar até 2 caminhos; um chega ao T5 e o secundário ao T3.": "The lightning jumps between up to 4 nearby targets. Has its own tree: Overload, Amplified Current or Static Storm. Can use up to 2 paths; one reaches T5 and the secondary reaches T3.",
  "Gato Cipó": "Vine Cat",
  "Controle pesado": "Heavy control",
  "Imobiliza até 3 inimigos comuns ou 1 boss por 2 segundos. Recarga começa em 6s e cai até 4s no nível máximo.": "Roots up to 3 regular enemies or 1 boss for 2 seconds. Cooldown starts at 6s and drops to 4s at max level.",
  "Gato Pescador de Salmão": "Salmon Fisher Cat",
  "Farm / economia": "Farm / economy",
  "Não ataca. A cada rodada concluída, pesca salmões para a partida. Upgrades aumentam a renda.": "Doesn't attack. After each completed round, it fishes salmon for the match. Upgrades increase income.",
  "Gato Sniper": "Sniper Cat",
  "Especialista / 3 caminhos": "Specialist / 3 paths",
  "Possui árvore própria: Atirador de Elite, Caçador ou Observador. O Sniper sempre enxerga Camo para si; revelar Camo para TODA a defesa passa a ser função do caminho Observador.": "Has its own tree: Marksman, Hunter or Spotter. The Sniper always sees Camo for itself; revealing Camo for the WHOLE defense is the Spotter path's job.",
  "Gato Bumerangue": "Boomerang Cat",
  "Perfuração / retorno": "Piercing / return",
  "Gatinho secreto. O bumerangue atravessa vários inimigos e volta causando um segundo impacto. Quanto mais evoluído, mais alvos alcança e mais forte fica o retorno.": "Secret kitten. The boomerang pierces several enemies and comes back for a second hit. The more it is upgraded, the more targets it reaches and the stronger the return.",
  "Gato Alquimista": "Alchemist Cat",
  "Combos / dano contínuo": "Combos / damage over time",
  "Gatinho secreto. Alterna Veneno → Fraqueza → Explosão no mesmo alvo. No terceiro estágio detona uma área e reinicia o ciclo.": "Secret kitten. Cycles Poison → Weakness → Explosion on the same target. On the third stage it detonates an area and restarts the cycle.",
  "Gato Cronomante": "Chronomancer Cat",
  "Controle temporal": "Time control",
  "Gatinho secreto. Marca o inimigo no tempo e, após alguns segundos, o devolve à posição em que estava. Chefões sofrem um retorno reduzido.": "Secret kitten. Marks an enemy in time and, after a few seconds, sends it back to where it was. Bosses get a reduced rewind.",
  "Gatinho Rei Demônio": "Demon King Kitten",
  "Área / Medo / Invocação": "Area / Fear / Summoning",
  "Secreto do modo Impossível. Dispara Fogo Sombrio em área; sua aura causa Medo periodicamente, recua inimigos e aumenta o dano que recebem. Inimigos que morrem amedrontados renascem como Balões Sombrios aliados.": "Impossible-tier secret. Shoots Shadow Fire in an area; its aura periodically causes Fear, pushing enemies back and increasing the damage they take. Enemies that die frightened are reborn as allied Shadow Balloons.",
  "Gato Celestial": "Celestial Cat",
  "Drones / suporte ofensivo": "Drones / offensive support",
  "Gatinho Exclusivo da Roleta Celestial. Ele não ataca diretamente: comanda drones que perseguem os balões. A cada 2 upgrades em um caminho ganha +1 drone. Caminhos: Ataque Orbital, Bombardeio e Purificação.": "Exclusive kitten from the Celestial Wheel. It doesn't attack directly: it commands drones that chase the balloons. Every 2 upgrades in one path grant +1 drone. Paths: Orbital Strike, Bombardment and Purification.",
  "Rei Bigodes": "King Whiskers",
  "Comandante / suporte": "Commander / support",
  "Comando Real: gatinhos dentro da aura recebem +10% Range e +10% velocidade de ataque.": "Royal Command: kittens inside the aura get +10% Range and +10% attack speed.",
  "Ordem Real": "Royal Order",
  "Por 8s, gatinhos dentro da aura recebem +25% dano e +25% velocidade de ataque.": "For 8s, kittens inside the aura get +25% damage and +25% attack speed.",
  "Decreto da Coroa": "Crown Decree",
  "Por 10s, TODA a defesa recebe +20% dano, +20% Range e +20% velocidade de ataque.": "For 10s, the WHOLE defense gets +20% damage, +20% Range and +20% attack speed.",
  "Miaurício": "Meowricio",
  "Guerreiro / dano": "Warrior / damage",
  "Instinto de Execução: ataques causam 2,5× dano em inimigos comuns abaixo de 12% da vida.": "Execution Instinct: attacks deal 2.5× damage to regular enemies below 12% health.",
  "Golpe Heroico": "Heroic Strike",
  "Ataca o inimigo mais forte no alcance causando 5× o dano atual.": "Attacks the strongest enemy in range for 5× current damage.",
  "Mil Cortes": "Thousand Cuts",
  "Quatro cortes em todos os inimigos no alcance, cada um causando 125% do dano atual.": "Four slashes on every enemy in range, each dealing 125% of current damage.",
  "Feiticeira / controle": "Sorceress / control",
  "Maldição Lunar: cada ataque desacelera o alvo e o deixa 10% mais vulnerável por alguns segundos.": "Lunar Curse: every attack slows the target and makes it 10% more vulnerable for a few seconds.",
  "Passo Lunar": "Lunar Step",
  "Empurra até 3 inimigos fortes no alcance para trás na rota.": "Pushes up to 3 strong enemies in range back along the track.",
  "Eclipse Total": "Total Eclipse",
  "Por 8s, todos os inimigos ficam extremamente lentos e recebem +25% de dano de toda a defesa.": "For 8s, all enemies become extremely slow and take +25% damage from the whole defense.",
  "Dom Salmão": "Don Salmon",
  "Mercador / economia": "Merchant / economy",
  "Mercado de Peixes: Pescadores próximos recebem +20% de renda e Dom Salmão gera salmões ao fim de cada rodada.": "Fish Market: nearby Fishers get +20% income and Don Salmon generates salmon at the end of each round.",
  "Barganha Real": "Royal Bargain",
  "Gera salmões instantaneamente para a partida.": "Instantly generates salmon for the match.",
  "Tesouro Real": "Royal Treasure",
  "Gera um grande tesouro e dobra a renda dos Pescadores nas próximas 2 rodadas concluídas.": "Generates a big treasure and doubles the Fishers' income for the next 2 completed rounds.",
  "Tempestade Congelante": "Freezing Storm",
  "Volts atingindo inimigos desacelerados pelo Gelinho descarrega uma explosão elétrica gelada em área.": "Volts hitting enemies slowed by Frosty discharges an icy electric blast in an area.",
  "Caçada Silenciosa": "Silent Hunt",
  "Ninja causa +50% de dano em alvos que estejam marcados especificamente por um Sniper.": "Ninja deals +50% damage to targets specifically marked by a Sniper.",
  "Artilharia Improvisada": "Makeshift Artillery",
  "Bombinha deixa pólvora nos alvos; o próximo acerto de Dardo consome a pólvora e espalha estilhaços ao redor.": "Bomb leaves gunpowder on targets; the next Dart hit consumes the gunpowder and scatters shrapnel around.",
  "Floresta Encantada": "Enchanted Forest",
  "Magias lançadas contra inimigos presos pelo Cipó florescem em uma explosão arcana ao redor do alvo.": "Spells cast at enemies held by Vine bloom into an arcane explosion around the target.",
  "Mercado de Peixes": "Fish Market",
  "A cada 5 rodadas concluídas, Pescadores + Dom Salmão realizam um Festival do Salmão e ganham +35% de renda naquele pagamento.": "Every 5 completed rounds, Fishers + Don Salmon hold a Salmon Festival and get +35% income on that payout.",
  "Catalisador de Plasma": "Plasma Catalyst",
  "Quatro acertos de Laser em um alvo preparado pelo Alquimista detonam uma reação química em área.": "Four Laser hits on a target prepared by the Alchemist detonate an area chemical reaction.",
  "Paradoxo Arcano": "Arcane Paradox",
  "Magias acumulam energia em alvos marcados no tempo; quando o rewind acontece, a energia explode no ponto de retorno.": "Spells build up energy on time-marked targets; when the rewind happens, the energy explodes at the return point.",
  "Retorno Glacial": "Glacial Return",
  "A volta do Bumerangue causa +35% de dano em inimigos desacelerados e reforça a lentidão por um instante.": "The Boomerang's return deals +35% damage to slowed enemies and briefly reinforces the slow.",
  "preço normal": "normal price",
  "% no preço": "% price",
  "Arqueiro": "Archer",
  "Bandana de Caça": "Hunting Bandana",
  "+dano e +alcance. O Dardo recebe uma bandana.": "+damage and +range. The Dart gets a bandana.",
  "Arco Felino": "Feline Bow",
  "Troca o dardo por arco. Ataca mais rápido e a flecha salta em cadeia; dano-base 2.": "Swaps the dart for a bow. Attacks faster and the arrow chains; base damage 2.",
  "Flecha Reforçada": "Reinforced Arrow",
  "+alcance e +1 de dano (3 de dano-base no arco).": "+range and +1 damage (3 base damage on the bow).",
  "Flechas Gêmeas": "Twin Arrows",
  "Dispara 2 flechas por ataque.": "Shoots 2 arrows per attack.",
  "Mestre Arqueiro": "Master Archer",
  "+velocidade de ataque e +alcance.": "+attack speed and +range.",
  "Lanceiro": "Lancer",
  "Olhos de Caçador": "Hunter's Eyes",
  "Visão Camuflada": "Camo Vision",
  "Passa a enxergar Camo e recebe mais alcance.": "Can now see Camo and gets more range.",
  "Lança Pesada": "Heavy Spear",
  "Usa uma lança: 4 de dano bruto na cadência do Dardo normal.": "Uses a spear: 4 raw damage at the normal Dart's fire rate.",
  "Lança Brutal": "Brutal Spear",
  "+2 de dano e +alcance (6 de dano-base).": "+2 damage and +range (6 base damage).",
  "Lança de Fogo": "Fire Spear",
  "6 de dano + Burn: 1 de dano a cada 2s por 4 ticks.": "6 damage + Burn: 1 damage every 2s for 4 ticks.",
  "Suporte": "Support",
  "Comando Felino": "Feline Command",
  "+alcance próprio e +10% de dano aos gatinhos próximos.": "+own range and +10% damage to nearby kittens.",
  "Salmão Extra": "Extra Salmon",
  "+15% na renda dos Pescadores de Salmão próximos.": "+15% income for nearby Salmon Fishers.",
  "Olho de Equipe": "Team Eye",
  "+10% de alcance aos gatinhos próximos.": "+10% range to nearby kittens.",
  "Ritmo de Batalha": "Battle Rhythm",
  "+10% de velocidade de ataque aos gatinhos próximos.": "+10% attack speed to nearby kittens.",
  "Banquete da Tropa": "Troop Feast",
  "Salmão sobe para +30%; dano/range/velocidade passam a +15%.": "Salmon goes up to +30%; damage/range/speed go to +15%.",
  "Atirador de Elite": "Marksman",
  "Munição Magnum": "Magnum Ammo",
  "+3 de dano bruto por disparo.": "+3 raw damage per shot.",
  "Projétil Perfurante": "Piercing Round",
  "+3 de dano e o tiro atravessa até 2 inimigos.": "+3 damage and the shot pierces up to 2 enemies.",
  "Mira Crítica": "Critical Aim",
  "20% de crítico (2× dano) e perfuração sobe para 3 alvos.": "20% crit (2× damage) and piercing goes up to 3 targets.",
  "Canhão de Precisão": "Precision Cannon",
  "+6 de dano, 30% de crítico (2,5×) e atravessa até 4 alvos.": "+6 damage, 30% crit (2.5×) and pierces up to 4 targets.",
  "Atirador Supremo": "Supreme Marksman",
  "+8 de dano, +20% velocidade, 40% de crítico (3×) e atravessa até 6 alvos.": "+8 damage, +20% speed, 40% crit (3×) and pierces up to 6 targets.",
  "Caçador": "Hunter",
  "Olhos na Sombra": "Eyes in the Shadow",
  "+35% de dano contra Camo e inimigos especiais.": "+35% damage against Camo and special enemies.",
  "Caça de Elite": "Elite Hunt",
  "+50% contra especiais e +15% contra Boss.": "+50% against specials and +15% against Bosses.",
  "Marca do Caçador": "Hunter's Mark",
  "Cada acerto marca o alvo por 6s: ele recebe +15% de dano de TODA a defesa.": "Every hit marks the target for 6s: it takes +15% damage from the WHOLE defense.",
  "Munição Anti-Couraça": "Anti-Armor Ammo",
  "Passa a quebrar blindagem; +75% contra especiais, +30% contra Boss e marca +25%.": "Now breaks armor; +75% against specials, +30% against Bosses and mark +25%.",
  "Predador de Chefões": "Boss Predator",
  "+100% contra especiais, +75% contra Boss e marca +35% por 8s.": "+100% against specials, +75% against Bosses and mark +35% for 8s.",
  "Observador": "Spotter",
  "Telêmetro Global": "Global Rangefinder",
  "Todos os gatinhos recebem +5% de range.": "All kittens get +5% range.",
  "Radar de Camuflagem": "Camo Radar",
  "Camo avistado pelo Sniper fica revelado para TODA a defesa.": "Camo spotted by the Sniper is revealed to the WHOLE defense.",
  "Coordenadas Precisas": "Precise Coordinates",
  "Buff global sobe para +10% range e +5% dano de precisão.": "Global buff goes up to +10% range and +5% precision damage.",
  "Designador de Alvos": "Target Designator",
  "Acertos marcam o alvo por 5s (+15% dano recebido) e precisão global sobe para +7% dano.": "Hits mark the target for 5s (+15% damage taken) and global precision goes up to +7% damage.",
  "Comando Aéreo": "Air Command",
  "+15% range, +10% dano global e chama um avião a cada 2 rodadas OU 25s de combate para bombardear o inimigo mais forte.": "+15% range, +10% global damage and calls a plane every 2 rounds OR 25s of combat to bomb the strongest enemy.",
  "Nevasca": "Blizzard",
  "Rajada Gelada": "Icy Gust",
  "+dano em cada ataque (o Gelinho continua acertando todos os alvos válidos no alcance).": "+damage on every attack (Frosty still hits all valid targets in range).",
  "Nevasca Intensa": "Intense Blizzard",
  "Explosão de Gelo": "Ice Blast",
  "+dano; inimigos que já estavam lentos recebem +25% de dano deste ataque.": "+damage; enemies that were already slowed take +25% damage from this attack.",
  "+dano considerável e cadência mais rápida.": "Considerable +damage and a faster fire rate.",
  "Nevasca Absoluta": "Absolute Blizzard",
  "Dano no máximo; um alvo já lento é congelado quase por completo por 1s a cada acerto.": "Maximum damage; an already slowed target is almost completely frozen for 1s on every hit.",
  "Ventania Ártica": "Arctic Gale",
  "Correntes de Vento": "Wind Currents",
  "Rajada Contínua": "Continuous Gust",
  "Ataca mais rápido.": "Attacks faster.",
  "Vórtice Gélido": "Icy Vortex",
  "+alcance; cada alvo atingido fica marcado (+12% de dano recebido de TODA a defesa por alguns segundos).": "+range; every target hit is marked (+12% damage taken from the WHOLE defense for a few seconds).",
  "Ventania Total": "Total Gale",
  "+alcance considerável e mais velocidade de ataque.": "Considerable +range and more attack speed.",
  "Olho da Tempestade": "Eye of the Storm",
  "Alcance cobre praticamente o mapa inteiro e a marca sobe para +20% de dano.": "Range covers practically the whole map and the mark goes up to +20% damage.",
  "Coração Glacial": "Glacial Heart",
  "Gelo Espesso": "Thick Ice",
  "A lentidão dura mais tempo.": "The slow lasts longer.",
  "Frio Penetrante": "Piercing Cold",
  "A lentidão fica mais forte (o inimigo anda mais devagar do que antes).": "The slow gets stronger (the enemy walks slower than before).",
  "Núcleo Congelante": "Freezing Core",
  "Lentidão ainda mais forte e mais duradoura.": "An even stronger and longer slow.",
  "Estase": "Stasis",
  "Inimigos atingidos ficam quase parados enquanto durar o efeito.": "Enemies hit are almost stopped while the effect lasts.",
  "Pulso Glacial": "Glacial Pulse",
  "Cada acerto imobiliza quase por completo — a linha de frente praticamente para.": "Every hit almost fully immobilizes — the front line practically stops.",
  "Raízes Profundas": "Deep Roots",
  "Raízes Longas": "Long Roots",
  "A prisão dura mais tempo.": "The hold lasts longer.",
  "Enraizamento Amplo": "Wide Rooting",
  "Prende +1 inimigo comum por vez (ou continua prendendo 1 Boss sozinho).": "Holds +1 regular enemy at a time (or still holds 1 Boss alone).",
  "Garras da Selva": "Jungle Claws",
  "+duração da prisão e recarrega mais rápido.": "+hold duration and faster cooldown.",
  "Floresta Prendedora": "Snaring Forest",
  "Prende ainda mais inimigos comuns de uma vez e +duração.": "Holds even more regular enemies at once and +duration.",
  "Domínio da Selva": "Jungle Dominion",
  "Prende um grupo bem maior, por mais tempo, com a recarga mais curta possível.": "Holds a much larger group, for longer, with the shortest possible cooldown.",
  "Espinhos Venenosos": "Poison Thorns",
  "Espinhos": "Thorns",
  "Quem fica preso sofre um veneno leve enquanto dura a prisão.": "Held enemies take light poison while the hold lasts.",
  "Seiva Tóxica": "Toxic Sap",
  "+dano do veneno.": "+poison damage.",
  "Toxina Concentrada": "Concentrated Toxin",
  "O veneno tica mais vezes e mais rápido.": "The poison ticks more times and faster.",
  "Praga Verde": "Green Plague",
  "+dano do veneno bem mais forte.": "Much stronger +poison damage.",
  "Floração Mortal": "Deadly Bloom",
  "Veneno no auge: dano máximo, tica muitas vezes enquanto o inimigo estiver preso.": "Poison at its peak: maximum damage, ticking many times while the enemy is held.",
  "Vinha Selvagem": "Wild Vine",
  "Vinhas Fracas": "Weakening Vines",
  "Quem fica preso recebe +dano de TODA a defesa por alguns segundos.": "Held enemies take +damage from the WHOLE defense for a few seconds.",
  "Amarras Sufocantes": "Choking Bonds",
  "+dano recebido enquanto marcado.": "+damage taken while marked.",
  "Estrangulamento": "Strangle",
  "+dano recebido e a marca dura mais.": "+damage taken and the mark lasts longer.",
  "Vinha Predatória": "Predatory Vine",
  "+dano recebido bem mais alto e marca ainda mais duradoura.": "Much higher +damage taken and an even longer mark.",
  "Fúria da Selva": "Jungle Fury",
  "Quem é preso pelo Cipó fica extremamente vulnerável ao resto da defesa.": "Anything held by Vine becomes extremely vulnerable to the rest of the defense.",
  "Barril Reforçado": "Reinforced Barrel",
  "+dano e +raio da explosão.": "+damage and +blast radius.",
  "Carga Dupla": "Double Charge",
  "+dano e +raio da explosão, de novo.": "+damage and +blast radius, again.",
  "Casco de Aço": "Steel Shell",
  "+raio da explosão e recarrega mais rápido.": "+blast radius and faster reload.",
  "Bomba Sísmica": "Seismic Bomb",
  "+dano considerável, +raio da explosão e ainda mais rápido para recarregar.": "Considerable +damage, +blast radius and an even faster reload.",
  "Barril Colossal": "Colossal Barrel",
  "Explosão no tamanho e dano máximos, com a recarga mais rápida do caminho.": "Maximum blast size and damage, with the fastest reload of the path.",
  "Fragmentação": "Fragmentation",
  "Estilhaços em Chamas": "Flaming Shrapnel",
  "Quem é atingido pega fogo e sofre dano contínuo leve; recarrega um pouco mais rápido.": "Targets hit catch fire and take light damage over time; reloads a little faster.",
  "Napalm Leve": "Light Napalm",
  "+dano do fogo.": "+fire damage.",
  "Barril Incendiário": "Incendiary Barrel",
  "+dano do fogo, tica mais vezes e recarrega mais rápido.": "+fire damage, ticks more times and reloads faster.",
  "Inferno Compacto": "Compact Inferno",
  "+dano do fogo bem mais forte e recarrega ainda mais rápido.": "Much stronger +fire damage and an even faster reload.",
  "Chuva de Estilhaços": "Shrapnel Rain",
  "Fogo no auge: dano alto, tica muitas vezes, além de +dano no impacto direto.": "Fire at its peak: high damage, ticking many times, plus +damage on direct impact.",
  "Nuvem Tóxica": "Toxic Cloud",
  "Gás Lacrimogêneo": "Tear Gas",
  "O impacto direto deixa o alvo mais lento por um tempo.": "The direct impact slows the target for a while.",
  "Névoa Corrosiva": "Corrosive Mist",
  "O alvo atingido fica marcado e recebe mais dano de TODA a defesa por alguns segundos.": "The target hit is marked and takes more damage from the WHOLE defense for a few seconds.",
  "Gás Mostarda": "Mustard Gas",
  "A lentidão fica bem mais forte e dura mais.": "The slow gets much stronger and lasts longer.",
  "Nuvem Densa": "Dense Cloud",
  "Lentidão e marca mais fortes e mais duradouras.": "Stronger and longer slow and mark.",
  "Zona Morta": "Dead Zone",
  "O alvo atingido quase para no lugar e fica extremamente vulnerável ao resto da defesa.": "The target hit almost stops in place and becomes extremely vulnerable to the rest of the defense.",
  "Lâminas Afiadas": "Sharp Blades",
  "Ataques mais rápidos e um pouco mais de dano.": "Faster attacks and a bit more damage.",
  "Kit de Arremesso": "Throwing Kit",
  "Reflexos de Sombra": "Shadow Reflexes",
  "+dano e ainda mais velocidade de ataque.": "+damage and even more attack speed.",
  "Fúria Silenciosa": "Silent Fury",
  "+dano considerável, +alcance e mais velocidade de ataque.": "Considerable +damage, +range and more attack speed.",
  "Tempestade de Lâminas": "Blade Storm",
  "Dano e velocidade de ataque no máximo — praticamente uma chuva de shurikens.": "Maximum damage and attack speed — practically a shuriken rain.",
  "Kunai Envenenado": "Poisoned Kunai",
  "O alvo atingido diretamente sofre veneno leve.": "The target hit directly takes light poison.",
  "Veneno Reforçado": "Reinforced Poison",
  "Lâminas Corrosivas": "Corrosive Blades",
  "+dano do veneno, tica mais vezes e mais rápido; recarrega um pouco mais rápido.": "+poison damage, ticks more times and faster; reloads a little faster.",
  "Toxina Mortal": "Deadly Toxin",
  "Veneno Ancestral": "Ancient Poison",
  "Veneno no auge, tica muitas vezes, além de +dano no impacto direto.": "Poison at its peak, ticking many times, plus +damage on direct impact.",
  "Sombra Assassina": "Assassin Shadow",
  "Olhos na Escuridão": "Eyes in the Dark",
  "O Ninja passa a enxergar inimigos Camuflados.": "The Ninja can now see Camo enemies.",
  "Golpe Certeiro": "Precise Strike",
  "+dano contra inimigos especiais (Camuflado, Blindado, Rápido, Regenerador, Elite).": "+damage against special enemies (Camo, Armored, Fast, Regen, Elite).",
  "Marca da Sombra": "Shadow Mark",
  "Cada acerto marca o alvo por alguns segundos: ele recebe mais dano de TODA a defesa.": "Every hit marks the target for a few seconds: it takes more damage from the WHOLE defense.",
  "Caçador Noturno": "Night Hunter",
  "+dano contra especiais e contra Boss; a marca fica mais forte.": "+damage against specials and Bosses; the mark gets stronger.",
  "Lâmina Fantasma": "Phantom Blade",
  "Passa a quebrar blindagem; dano máximo contra especiais e Boss, e a marca no auge.": "Now breaks armor; maximum damage against specials and Bosses, and the mark at its peak.",
  "Foco de Precisão": "Precision Focus",
  "+dano e dispara mais rápido.": "+damage and fires faster.",
  "Lente Refinada": "Refined Lens",
  "+dano e dispara ainda mais rápido.": "+damage and fires even faster.",
  "Emissor Duplo": "Dual Emitter",
  "+dano e mais velocidade de disparo.": "+damage and more fire rate.",
  "Núcleo Instável": "Unstable Core",
  "+dano considerável e mais velocidade de disparo.": "Considerable +damage and more fire rate.",
  "Raio Contínuo": "Continuous Beam",
  "Dano e cadência no máximo — quase um feixe contínuo.": "Maximum damage and fire rate — almost a continuous beam.",
  "Superaquecimento": "Overheat",
  "O alvo atingido diretamente sofre queimadura leve.": "The target hit directly takes a light burn.",
  "Feixe Térmico": "Thermal Beam",
  "+dano da queimadura.": "+burn damage.",
  "+dano da queimadura, tica mais vezes e mais rápido; dispara mais rápido.": "+burn damage, ticks more times and faster; fires faster.",
  "Fusão Parcial": "Partial Meltdown",
  "+dano da queimadura bem mais forte.": "Much stronger +burn damage.",
  "Plasma Ardente": "Blazing Plasma",
  "Queimadura no auge, tica muitas vezes, além de +dano no impacto direto.": "Burn at its peak, ticking many times, plus +damage on direct impact.",
  "Grade de Plasma": "Plasma Grid",
  "O raio passa a saltar para um segundo alvo próximo.": "The beam now jumps to a second nearby target.",
  "Condutor Amplo": "Wide Conductor",
  "O salto alcança alvos um pouco mais distantes.": "The jump reaches slightly farther targets.",
  "Tripla Descarga": "Triple Discharge",
  "O raio salta para um terceiro alvo.": "The beam jumps to a third target.",
  "Grade Expandida": "Expanded Grid",
  "Salta para mais um alvo (4 no total) e alcança mais longe.": "Jumps to one more target (4 in total) and reaches farther.",
  "Grade de Plasma Total": "Total Plasma Grid",
  "O salto alcança bem mais longe e ganha +dano no impacto — cada um dos 4 alvos continua recebendo o dano cheio, sem redução.": "The jump reaches much farther and gains +impact damage — each of the 4 targets keeps taking full damage, with no reduction.",
  "Arcano Amplificado": "Amplified Arcana",
  "+dano e +raio da explosão mágica.": "+damage and +magic blast radius.",
  "Prisma de Poder": "Power Prism",
  "Ressonância": "Resonance",
  "Convergência": "Convergence",
  "+dano considerável, +raio da explosão e mais velocidade de disparo.": "Considerable +damage, +blast radius and more fire rate.",
  "Explosão Cósmica": "Cosmic Blast",
  "Dano e raio da explosão no máximo do caminho.": "Maximum damage and blast radius for the path.",
  "Chamas Arcanas": "Arcane Flames",
  "O alvo atingido diretamente pega fogo mágico.": "The target hit directly catches magic fire.",
  "Fogo Fátuo": "Will-o'-the-Wisp",
  "Combustão": "Combustion",
  "+dano do fogo, tica mais vezes; dispara mais rápido.": "+fire damage, ticks more times; fires faster.",
  "Inferno Arcano": "Arcane Inferno",
  "+dano do fogo bem mais forte.": "Much stronger +fire damage.",
  "Chamas Eternas": "Eternal Flames",
  "Fogo no auge, tica muitas vezes, além de +dano no impacto direto.": "Fire at its peak, ticking many times, plus +damage on direct impact.",
  "Runas de Fraqueza": "Runes of Weakness",
  "Runa de Fraqueza": "Rune of Weakness",
  "Grimório Gélido": "Frozen Grimoire",
  "A lentidão do Mago fica mais forte.": "The Wizard's slow gets stronger.",
  "Marca Arcana": "Arcane Mark",
  "+dano recebido pela marca; a lentidão dura mais.": "+damage taken from the mark; the slow lasts longer.",
  "Selo do Vazio": "Void Seal",
  "Lentidão ainda mais forte e marca mais duradoura.": "An even stronger slow and a longer mark.",
  "Colapso Dimensional": "Dimensional Collapse",
  "Sobrecarga": "Overload",
  "+dano do raio.": "+lightning damage.",
  "Amperagem Alta": "High Amperage",
  "Núcleo Voltaico": "Voltaic Core",
  "Descarga Bruta": "Raw Discharge",
  "Tempestade Voltaica": "Voltaic Storm",
  "Dano e cadência no máximo do caminho.": "Maximum damage and fire rate for the path.",
  "Corrente Ampliada": "Amplified Current",
  "O raio alcança alvos um pouco mais distantes.": "The lightning reaches slightly farther targets.",
  "Elo Extra": "Extra Link",
  "O raio salta para +1 alvo e alcança mais longe.": "The lightning jumps to +1 target and reaches farther.",
  "Condutor Reforçado": "Reinforced Conductor",
  "Alcança bem mais longe; dispara mais rápido.": "Reaches much farther; fires faster.",
  "Malha Elétrica": "Electric Mesh",
  "O raio salta para +1 alvo e alcança ainda mais longe.": "The lightning jumps to +1 target and reaches even farther.",
  "Rede Total": "Total Network",
  "O raio salta para +2 alvos, alcançando o máximo, além de +dano no impacto direto.": "The lightning jumps to +2 targets, reaching the maximum, plus +damage on direct impact.",
  "Tempestade Estática": "Static Storm",
  "Estática Residual": "Residual Static",
  "Todo alvo atingido pelo raio fica marcado e recebe mais dano de TODA a defesa por alguns segundos.": "Every target hit by the lightning is marked and takes more damage from the WHOLE defense for a few seconds.",
  "Choque Prolongado": "Prolonged Shock",
  "+dano recebido pela marca.": "+damage taken from the mark.",
  "Campo Eletrizado": "Electrified Field",
  "+dano recebido e a marca dura mais; o raio alcança um pouco mais longe.": "+damage taken and the mark lasts longer; the lightning reaches a little farther.",
  "Paralisia Parcial": "Partial Paralysis",
  "Todo alvo atingido também fica mais lento por um instante; marca mais forte.": "Every target hit is also briefly slowed; stronger mark.",
  "A lentidão e a marca chegam ao auge em todos os alvos atingidos pelo raio.": "The slow and the mark reach their peak on every target hit by the lightning.",
  "Ataque Orbital": "Orbital Strike",
  "Canhões Reforçados": "Reinforced Cannons",
  "+1 de dano por disparo dos drones.": "+1 damage per drone shot.",
  "Propulsores Celestes": "Celestial Thrusters",
  "+velocidade de voo e +1 drone.": "+flight speed and +1 drone.",
  "Canhão de Pulso": "Pulse Cannon",
  "+2 de dano e drones atacam mais rápido.": "+2 damage and drones attack faster.",
  "Hiperpropulsão": "Hyperdrive",
  "Muito mais velocidade de voo e +1 drone.": "Much more flight speed and +1 drone.",
  "Esquadrão Celestial": "Celestial Squadron",
  "Dano e cadência chegam ao auge do caminho.": "Damage and fire rate reach the path's peak.",
  "Bombardeio": "Bombardment",
  "Scanner de Longo Alcance": "Long-Range Scanner",
  "+25 de range do Gato Celestial.": "+25 range for the Celestial Cat.",
  "Micromísseis": "Micromissiles",
  "Ataques ganham dano em área e +1 drone.": "Attacks gain area damage and +1 drone.",
  "Matriz Expandida": "Expanded Matrix",
  "+range e explosões maiores.": "+range and bigger explosions.",
  "Chuva de Meteoros": "Meteor Shower",
  "Explosões muito maiores e +1 drone.": "Much bigger explosions and +1 drone.",
  "Bombardeio Orbital": "Orbital Bombardment",
  "Máximo range e dano em área do caminho.": "Maximum range and area damage for the path.",
  "Purificação": "Purification",
  "Radar Espectral": "Spectral Radar",
  "Drones passam a detectar Camuflados.": "Drones can now detect Camo.",
  "Sinal Revelador": "Revealing Signal",
  "Camo atingido é revelado para toda a defesa e +1 drone.": "Camo hit is revealed to the whole defense and +1 drone.",
  "Pulso Antiblindagem": "Anti-Armor Pulse",
  "Drones passam a quebrar blindagem.": "Drones can now break armor.",
  "Desmaterializador": "Dematerializer",
  "A cada 3 acertos dos drones no mesmo Blindado, remove a blindagem. +1 drone.": "Every 3 drone hits on the same Armored enemy remove its armor. +1 drone.",
  "Campo de Normalização": "Normalization Field",
  "A cada 1,5s normaliza 1 Camo/Blindado no alcance, exceto chefões e especiais.": "Every 1.5s normalizes 1 Camo/Armored in range, except bosses and specials.",
  "Patinhas Frenéticas": "Frantic Paws",
  "Todas as torres atacam 2× mais rápido por 10 segundos.": "All towers attack 2× faster for 10 seconds.",
  "Instinto Predador": "Predator Instinct",
  "Todas as torres causam 2× de dano por 10 segundos.": "All towers deal 2× damage for 10 seconds.",
  "Nevasca Felina": "Feline Blizzard",
  "Todos os inimigos ficam com 35% da velocidade por 8 segundos.": "All enemies move at 35% speed for 8 seconds.",
  "Cofre de Sardinhas": "Sardine Vault",
  "Receba +350 salmões imediatamente dentro da partida.": "Get +350 salmon immediately in the match.",
  "Nove Vidas": "Nine Lives",
  "Recupera até 6 vidas perdidas no mapa atual.": "Restores up to 6 lives lost on the current map.",
  "Gata Maga Élfica": "Elven Mage Cat",
  "Visual experimental do Gato Mago com pelagem clara, cabelos prateados, traje verde-petróleo e magia azul-dourada.": "Experimental look for the Wizard Cat with light fur, silver hair, teal outfit and blue-and-gold magic.",
  "Chuva de Dardos": "Dart Rain",
  "Todos os inimigos no mapa recebem 50% do dano atual deste Dardo.": "Every enemy on the map takes 50% of this Dart's current damage.",
  "Tiro de Execução": "Execution Shot",
  "Dispara no inimigo de maior vida e causa 10× o dano atual do Sniper.": "Shoots the highest-health enemy for 10× the Sniper's current damage.",
  "Zero Absoluto": "Absolute Zero",
  "Congela inimigos comuns por 3s; chefões ficam extremamente lentos por 4s.": "Freezes regular enemies for 3s; bosses become extremely slow for 4s.",
  "Bombardeio Felino": "Feline Bombardment",
  "Cinco explosões atingem a região do inimigo mais forte, cada uma com 100% do dano atual.": "Five explosions hit the strongest enemy's area, each dealing 100% of current damage.",
  "Tempestade Elétrica": "Electric Storm",
  "Quatro pulsos globais de raio causam 75% do dano atual por pulso.": "Four global lightning pulses deal 75% of current damage per pulse.",
  "Floresta Prisional": "Prison Forest",
  "Prende todos os inimigos comuns por 4s e chefões por 2s.": "Holds all regular enemies for 4s and bosses for 2s.",
  "Pesca Milagrosa": "Miraculous Catch",
  "Gera instantaneamente 3× a renda atual por rodada deste Pescador.": "Instantly generates 3× this Fisher's current per-round income.",
  "Clones das Sombras": "Shadow Clones",
  "Por 10s, dois clones atacam junto: o dano total do Ninja fica aproximadamente 2× maior.": "For 10s, two clones attack alongside: the Ninja's total damage becomes roughly 2× higher.",
  "Cataclismo Arcano": "Arcane Cataclysm",
  "Explode a área do inimigo mais forte e causa 300% do dano atual em grande área.": "Blows up the strongest enemy's area, dealing 300% of current damage in a large area.",
  "Por 8s, dobra a cadência do Laser e faz seus disparos saltarem entre mais inimigos.": "For 8s, doubles the Laser's fire rate and makes its shots jump between more enemies.",
  "Tornado de Bumerangues": "Boomerang Tornado",
  "Uma tempestade de bumerangues atravessa o mapa em 5 rajadas, atingindo todos os inimigos.": "A storm of boomerangs sweeps the map in 5 bursts, hitting every enemy.",
  "Pedra Filosofal": "Philosopher's Stone",
  "Por 10s, cada ataque aplica Veneno, Fraqueza e Explosão de uma vez.": "For 10s, every attack applies Poison, Weakness and Explosion at once.",
  "Reverter o Tempo": "Rewind Time",
  "Todos os inimigos voltam aproximadamente 5 segundos na rota; chefões voltam menos.": "All enemies go back roughly 5 seconds along the track; bosses go back less.",
  "Reino do Rei Demônio": "Demon King's Realm",
  "Espalha Medo por todo o mapa, intensifica o Fogo Sombrio e fortalece o exército de sombras.": "Spreads Fear across the whole map, intensifies Shadow Fire and strengthens the shadow army.",
  "Frota Celestial": "Celestial Fleet",
  "Por 12s, ganha +2 drones temporários, drones atacam 35% mais rápido e o campo revela Camo no alcance.": "For 12s, gains +2 temporary drones, drones attack 35% faster and the field reveals Camo in range.",
  "Dano • -": "Damage • -",
  "% intervalo de ataque": "% attack interval",
  "Um novo Gatinho Secreto foi descoberto e agora pode ser usado nas partidas.": "A new Secret Kitten has been discovered and can now be used in matches.",
  "Todos os gatinhos atuais já foram liberados.": "All current kittens are already unlocked.",
  "Próximo:": "Next:",
  "no nível": "at level",
  "concluído": "completed",
  "não concluído": "not completed",
  "Nível": "Level",
  "Estrelas de dificuldade": "Difficulty stars",
  "Vitórias": "Wins",
  "Moedas": "Coins",
  "em breve": "coming soon",
  "Mapas": "Maps",
  "em desenvolvimento": "in development",
  "Esta categoria já está preparada para receber novos mapas sem misturar com os três mapas Iniciantes.": "This category is ready to receive new maps without mixing them with the three Beginner maps.",
  "∞ sem limite • recorde": "∞ no limit • record",
  "Infinito: não existe rodada final. A vida, velocidade e composição dos inimigos escalam continuamente; a cada 10 rodadas concluídas você recebe moedas permanentes.": "Infinite: there is no final round. Enemy health, speed and composition scale continuously; every 10 completed rounds you earn permanent coins.",
  "Campanha: conclua a fase, derrote o dirigível boss e conquiste a estrela da dificuldade.": "Campaign: clear the stage, defeat the boss blimp and earn the difficulty star.",
  "Escalada mais lenta e mais vidas; no Infinito todas as cores aparecem e blindados entram só depois da rodada 20.": "Slower scaling and more lives; in Infinite all colors appear and armored enemies only show up after round 20.",
  "Escalada padrão do Infinito, com blindados e ameaças especiais chegando mais cedo.": "Standard Infinite scaling, with armored enemies and special threats arriving earlier.",
  "Escalada mais agressiva, menos salmões/vidas e crescimento de vida/velocidade mais rápido.": "More aggressive scaling, less salmon/lives and faster health/speed growth.",
  "∞ Recorde: rodada": "∞ Record: round",
  "A dificuldade define sua economia inicial, vidas e velocidade de escalada.": "Difficulty sets your starting economy, lives and scaling speed.",
  "Cada mapa pode ser jogado em Fácil, Normal ou Difícil; a categoria do mapa é independente da dificuldade escolhida.": "Every map can be played on Easy, Normal or Hard; the map category is independent of the chosen difficulty.",
  "Escolha uma categoria com mapas disponíveis para selecionar a dificuldade.": "Pick a category with available maps to select the difficulty.",
  "Jogar Infinito": "Play Infinite",
  "Entrar no mapa": "Enter map",
  "• em desenvolvimento": "• in development",
  "SKIN MAESTRIA DOURADA": "GOLDEN MASTERY SKIN",
  "VISUAL DO GATINHO": "KITTEN LOOK",
  "MAESTRIA INDIVIDUAL": "INDIVIDUAL MASTERY",
  "⭐ MÁX 50": "⭐ MAX 50",
  "Maestria concluída": "Mastery complete",
  "🎣 Bônus atual:": "🎣 Current bonus:",
  "💥 Dano:": "💥 Damage:",
  "% no intervalo": "% interval",
  "🔒 Desbloqueia no nível 50": "🔒 Unlocks at level 50",
  "✨ Skin dourada equipada automaticamente • recompensa de nível 50 recebida": "✨ Golden skin equipped automatically • level 50 reward received",
  "🎁 Nível 50: skin dourada + habilidade exclusiva + 🪙": "🎁 Level 50: golden skin + exclusive ability + 🪙",
  "⭐ Maestria Máxima • Skin Dourada": "⭐ Max Mastery • Golden Skin",
  "Maestria": "Mastery",
  "✓ Liberado para jogar": "✓ Unlocked to play",
  "🔒 Libera no nível": "🔒 Unlocks at level",
  "• você está no": "• you are at",
  "HERÓI GATINHO": "HERO KITTEN",
  "✨ Passiva": "✨ Passive",
  "🔓 Nv.5 •": "🔓 Lv.5 •",
  "⭐ Nv.10 •": "⭐ Lv.10 •",
  "Cada partida começa no nível 1. XP do herói é ganho durante o mapa e não substitui a Maestria dos gatinhos normais.": "Every match starts at level 1. Hero XP is earned during the map and doesn't replace regular kittens' Mastery.",
  "✓ Herói equipado": "✓ Hero equipped",
  "Equipar": "Equip",
  "base • habilidade Nv.5 • Ultimate Nv.10": "base • ability Lv.5 • Ultimate Lv.10",
  "neste mapa • Nv.5": "on this map • Lv.5",
  "• Nv.10": "• Lv.10",
  "Barato e flexível — boa escolha logo no início em qualquer mapa. O caminho Lanceiro é a única forma de enxergar Camuflados fora do Sniper e do Ninja.": "Cheap and flexible — a good early pick on any map. The Lancer path is the only way to see Camo besides the Sniper and the Ninja.",
  "Não escolhe um alvo: atinge todos os inimigos válidos no alcance a cada ataque. Ótimo pra segurar grupos e deixa todo mundo mais lento.": "Doesn't pick a target: hits every valid enemy in range on each attack. Great for holding groups and slows everyone down.",
  "Sempre quebra blindagem, mesmo sem investir em nenhum caminho — a primeira escolha natural contra Blindados e Blindados Pesados.": "Always breaks armor, even without investing in any path — the natural first pick against Armored and Heavy Armored.",
  "A maior cadência de tiro do jogo. Forte contra muitos balões fracos ao mesmo tempo, principalmente com o caminho Grade de Plasma.": "The highest fire rate in the game. Strong against many weak balloons at once, especially with the Plasma Grid path.",
  "O maior dano por acerto entre as torres rápidas. O caminho Sombra Assassina é a única forma, além do Sniper, de enxergar Camuflado e quebrar blindagem ao mesmo tempo.": "The highest damage per hit among the fast towers. The Assassin Shadow path is the only way, besides the Sniper, to see Camo and break armor at the same time.",
  "Dano em área com uma lentidão leve já de fábrica — caro, mas já nasce pronto pra ajudar contra grupos.": "Area damage with a light built-in slow — pricey, but ready to help against groups from the start.",
  "O raio salta entre vários alvos próximos sozinho — ótimo contra balões enfileirados ou agrupados.": "The lightning jumps between several nearby targets on its own — great against lined-up or grouped balloons.",
  "Não causa dano por padrão: imobiliza inimigos por alguns segundos. Combine com torres de dano pra aproveitar a deixa parada.": "Deals no damage by default: it roots enemies for a few seconds. Combine it with damage towers to take advantage of the opening.",
  "Não ataca — gera salmões extras a cada rodada concluída. Ajuda a bancar as outras torres mais caras.": "Doesn't attack — generates extra salmon after each completed round. Helps pay for the pricier towers.",
  "Alcance cobre o mapa inteiro e sempre enxerga Camuflados sozinho. Caro, mas nunca precisa se preocupar com posicionamento.": "Range covers the whole map and it always sees Camo on its own. Pricey, but never needs to worry about placement.",
  "Não ataca diretamente: os drones fazem o trabalho. A cada 2 upgrades no mesmo caminho a frota ganha +1 drone.": "Doesn't attack directly: the drones do the work. Every 2 upgrades in the same path give the fleet +1 drone.",
  "Camuflado": "Camo",
  "Invisível para a maioria das torres — passa despercebido até ser detectado.": "Invisible to most towers — goes unnoticed until it is detected.",
  "Detectado por: Sniper (sempre), Dardo (caminho Lanceiro, T2+), Ninja (caminho Sombra Assassina, T1+) e pelo Observador do Sniper (T2+, revela pra toda a defesa).": "Detected by: Sniper (always), Dart (Lancer path, T2+), Ninja (Assassin Shadow path, T1+) and the Sniper's Spotter (T2+, reveals for the whole defense).",
  "Blindado": "Armored",
  "Tem uma camada extra de blindagem por fora. A maioria dos ataques não avança até ela quebrar.": "Has an extra outer layer of armor. Most attacks don't get through until it breaks.",
  "Quebra blindagem: Bombinha (sempre), Sniper (caminho Caçador, T4+), Ninja (caminho Sombra Assassina, T5).": "Breaks armor: Bomb (always), Sniper (Hunter path, T4+), Ninja (Assassin Shadow path, T5).",
  "Blindado Pesado": "Heavy Armored",
  "A versão reforçada do Blindado — a camada externa aguenta bem mais dano antes de quebrar. Aparece a partir da dificuldade Normal.": "The reinforced version of Armored — the outer layer takes much more damage before breaking. Appears from Normal difficulty on.",
  "As mesmas fontes que quebram blindagem comum funcionam, só que leva mais tempo pra derrubar a camada.": "The same sources that break regular armor work, it just takes longer to bring the layer down.",
  "Camuflado + Blindado": "Camo + Armored",
  "Combina os dois ao mesmo tempo: invisível E blindado.": "Combines both at once: invisible AND armored.",
  "Precisa de detecção de Camuflado E de uma fonte que quebre blindagem — nem sempre é a mesma torre.": "Needs Camo detection AND an armor-breaking source — not always the same tower.",
  "Rápido": "Fast",
  "Menos vida que o normal, mas atravessa a rota bem mais rápido — passa rápido pelo alcance das torres.": "Less health than normal, but crosses the track much faster — it passes through tower range quickly.",
  "Lentidão (Gelinho, Cipó, Mago) ajuda a mantê-lo no alcance por mais tempo.": "Slows (Frosty, Vine, Wizard) help keep it in range longer.",
  "Regenerador": "Regen",
  "Recupera vida aos poucos quando fica um tempo sem ser atingido.": "Slowly recovers health when it goes a while without being hit.",
  "Dano constante e rápido (Laser, Dardo, Ninja) não dá espaço pra ele regenerar.": "Constant, fast damage (Laser, Dart, Ninja) leaves it no room to regenerate.",
  "Curandeiro": "Healer",
  "Regenera 1 camada por segundo dos balões próximos em um raio pequeno.": "Regenerates 1 layer per second for nearby balloons in a small radius.",
  "Priorize o Curandeiro antes que uma formação inteira comece a recuperar camadas.": "Prioritize the Healer before a whole formation starts recovering layers.",
  "Atrapalhão": "Bumbler",
  "Pode estourar 1 camada do balão à frente, mas o impacto atordoa gatinhos próximos por 1,2s.": "Can pop 1 layer of the balloon in front, but the impact stuns nearby kittens for 1.2s.",
  "Evite concentrar toda a defesa colada no mesmo ponto quando ele estiver chegando.": "Avoid stacking your whole defense on the same spot when it is coming.",
  "Bobo da Corte": "Court Jester",
  "Tem apenas 1 de vida. O dano do tiro que o acerta tira salmões da partida.": "Has only 1 health. The damage of the shot that hits it takes salmon from the match.",
  "O prejuízo é limitado a 500 salmões por acerto. Torres fracas/rápidas podem ser mais econômicas do que um tiro enorme de Sniper.": "The loss is capped at 500 salmon per hit. Weak/fast towers can be cheaper than a huge Sniper shot.",
  "Anjo": "Angel",
  "Dá 1 escudo a um balão próximo. O escudo bloqueia um ataque inteiro, mas reduz em 18% a velocidade do protegido.": "Gives 1 shield to a nearby balloon. The shield blocks a whole attack, but slows the protected one by 18%.",
  "Ataques baratos e rápidos quebram o escudo antes dos seus golpes pesados.": "Cheap, fast attacks break the shield before your heavy hits.",
  "Demônio": "Demon",
  "Rouba até 1 camada de balões próximos e converte isso em vida máxima própria.": "Steals up to 1 layer from nearby balloons and turns it into its own max health.",
  "Mate cedo: ele pode crescer até 2× a vida máxima original se ficar cercado de aliados.": "Kill it early: it can grow to 2× its original max health if surrounded by allies.",
  "Não é bem um tipo novo — é uma versão fortalecida (+45% de vida) de qualquer balão comum ou especial, a partir da rodada 3.": "Not exactly a new type — it is a strengthened version (+45% health) of any regular or special balloon, from round 3 on.",
  "Fica mais fácil de notar pela barra de vida maior; trate como o tipo base, só que mais resistente.": "Easier to spot by its bigger health bar; treat it like the base type, just tougher.",
  "Na rodada 15 do Normal e do Difícil surge com 30× a vida do inimigo regular mais resistente disponível até ali.": "On round 15 of Normal and Hard it appears with 30× the health of the toughest regular enemy available so far.",
  "É um teste de dano no meio da fase. Se escapar, tira 8 vidas em vez de encerrar a partida inteira.": "It is a damage check mid-stage. If it escapes, it takes 8 lives instead of ending the whole match.",
  "Chefão": "Boss",
  "Aparece na última rodada de cada mapa. Tem 75× a vida do inimigo regular mais resistente e anda 30% mais devagar do que antes.": "Appears on the last round of every map. Has 75× the health of the toughest regular enemy and walks 30% slower than before.",
  "É um tanque de verdade. Se escapar, tira TODAS as suas vidas restantes na hora.": "A real tank. If it escapes, it takes ALL your remaining lives at once.",
  "Economia • não ataca": "Economy • doesn't attack",
  "Controle • imobiliza": "Control • roots",
  "Dano": "Damage",
  "range GLOBAL": "GLOBAL range",
  "• resistência": "• toughness",
  "Disponível agora": "Available now",
  "🎁 Seu giro gratuito diário está disponível.": "🎁 Your free daily spin is available.",
  "⏳ Próximo giro grátis em": "⏳ Next free spin in",
  "🎁 Giro gratuito": "🎁 Free spin",
  "ROLETA CELESTIAL": "CELESTIAL WHEEL",
  "1,5% Gatinho Exclusivo • 30% moedas • 68,5% XP de Maestria para um gatinho à escolha.": "1.5% Exclusive Kitten • 30% coins • 68.5% Mastery XP for a kitten of your choice.",
  "Aplicar XP": "Apply XP",
  "Gato Celestial desbloqueado": "Celestial Cat unlocked",
  "1,5% • Gato Celestial": "1.5% • Celestial Cat",
  "⭐ Você tem": "⭐ You have",
  "esperando para ser aplicado.": "waiting to be applied.",
  "Você recebe 1 giro grátis a cada 24h. Giros extras custam moedas do jogo.": "You get 1 free spin every 24h. Extra spins cost in-game coins.",
  "Faltam": "You need",
  "moedas para girar novamente.": "more coins to spin again.",
  "🛸 O Gato Celestial já era seu: duplicata convertida em 🪙 500 moedas.": "🛸 You already had the Celestial Cat: duplicate converted into 🪙 500 coins.",
  "🛸✨ GARANTIA DO 50º GIRO! Gato Celestial desbloqueado permanentemente!": "🛸✨ 50TH SPIN GUARANTEE! Celestial Cat permanently unlocked!",
  "🛸✨ PRÊMIO MÁXIMO! Gato Celestial desbloqueado permanentemente!": "🛸✨ TOP PRIZE! Celestial Cat permanently unlocked!",
  "🪙 Você ganhou": "🪙 You won",
  "moedas permanentes.": "permanent coins.",
  "⭐ Você ganhou": "⭐ You won",
  "XP de Maestria. Escolha abaixo quem recebe.": "Mastery XP. Choose below who gets it.",
  "Na mochila:": "In your bag:",
  "• Comprar 1 carga": "• Buy 1 charge",
  "instantâneo": "instant",
  "XP • próximo nível exige": "XP • next level requires",
  "Skin de:": "Skin for:",
  "Adquirida": "Owned",
  "Teste gratuito": "Free trial",
  "🪙 0 • Adquirir grátis": "🪙 0 • Get for free",
  "GATINHOS • MÁX 4 •": "KITTENS • MAX 4 •",
  "Bloqueado:": "Locked:",
  "libera no nível": "unlocks at level",
  ": limite de": ": limit of",
  "unidade": "unit",
  "atingido.": "reached.",
  "salmões (": "salmon (",
  "no mapa •": "on the map •",
  "Apagar moedas, nível, XP, estrelas, vitórias e poderes comprados?": "Erase coins, level, XP, stars, wins and purchased powers?",
  "🗗 Sair da tela cheia": "🗗 Exit fullscreen",
  "🖥️ Tela cheia": "🖥️ Fullscreen",
  "Não foi possível entrar em tela cheia neste navegador.": "Couldn't enter fullscreen in this browser.",
  "✓ Save exportado. Guarde o arquivo .json em um lugar seguro.": "✓ Save exported. Keep the .json file somewhere safe.",
  "Não foi possível exportar o save.": "Couldn't export the save.",
  "✓ Save importado: nível": "✓ Save imported: level",
  "moedas,": "coins,",
  "estrelas.": "stars.",
  "Arquivo inválido — não parece um save do Catoons TD.": "Invalid file — this doesn't look like a Catoons TD save.",
  "Comece escolhendo um gatinho na barra. O Dardo é barato e ótimo para aprender.": "Start by choosing a kitten from the bar. The Dart is cheap and great for learning.",
  "Escolha qualquer gatinho na barra da direita.": "Choose any kitten from the bar on the right.",
  "Agora coloque o gatinho fora da estrada e longe de obstáculos. A área válida é confirmada no próprio mapa.": "Now place the kitten off the road and away from obstacles. The valid area is confirmed right on the map.",
  "Clique em um ponto válido do mapa para posicionar.": "Click a valid spot on the map to place it.",
  "Clique no gatinho que você acabou de colocar. É aqui que você abre upgrades, venda, reposicionamento e Maestria.": "Click the kitten you just placed. This is where you open upgrades, selling, repositioning and Mastery.",
  "Clique em uma torre já colocada.": "Click a tower you already placed.",
  "Sua defesa está pronta. Chame a primeira rodada; depois você pode usar 2×/3× ou até sobrepor ondas quando quiser mais ritmo.": "Your defense is ready. Call the first round; later you can use 2×/3× or even overlap waves when you want a faster pace.",
  "Clique em Rodada 1.": "Click Round 1.",
  "O Herói equipado é único por partida. Ele sobe do Nv.1 ao Nv.10 no próprio mapa, libera habilidade no Nv.5 e Ultimate no Nv.10.": "The equipped Hero is unique per match. It goes from Lv.1 to Lv.10 on the map itself, unlocking an ability at Lv.5 and an Ultimate at Lv.10.",
  "Herói: 1 por partida. Você pode colocá-lo quando tiver salmões.": "Hero: 1 per match. You can place it when you have enough salmon.",
  "Poderes gastam cargas da mochila e são temporários. Guarde-os para uma onda difícil, um Boss ou quando a defesa estiver perto de romper.": "Powers spend charges from your bag and are temporary. Save them for a hard wave, a Boss or when your defense is about to break.",
  "Poderes são consumíveis; usar é opcional.": "Powers are consumables; using them is optional.",
  "Por fim, o Menu pausa a partida e dá acesso a som, tamanho da interface, save e saída. Pronto: o resto você descobre jogando. 🐱": "Finally, the Menu pauses the match and gives access to sound, interface size, save and exit. That's it: you'll figure out the rest by playing. 🐱",
  "Tutorial concluído.": "Tutorial complete.",
  "Treinamento •": "Training •",
  "Faça a ação destacada": "Do the highlighted action",
  "Concluir tutorial 🐱": "Finish tutorial 🐱",
  "Próximo →": "Next →",
  "Dica: gatinhos Sniper enxergam qualquer camuflado do mapa, de qualquer posição.": "Tip: Sniper kittens see any camo on the map, from any position.",
  "Dica: só o Gato Bombinha quebra a blindagem dos balões blindados.": "Tip: only the Bomb Cat breaks armored balloons' armor.",
  "Dica: o Gato Gelinho é FULL AOE — cada ataque acerta todos os alvos no alcance.": "Tip: the Frosty Cat is FULL AOE — every attack hits all targets in range.",
  "Dica: quanto mais forte o balão, mais salmões ele rende ao estourar.": "Tip: the stronger the balloon, the more salmon it gives when popped.",
  "Dica: a cor do balão mostra quantos tiros ele aguenta — Vermelho é 1, e vai subindo até o Preto. Uma torre bem upada pode estourar várias cores de uma vez.": "Tip: a balloon's color shows how many hits it can take — Red is 1, going up to Black. A well-upgraded tower can pop several colors at once.",
  "Dica: as rodadas ficam mais difíceis com o tempo — reforce a defesa antes de avançar.": "Tip: rounds get harder over time — reinforce your defense before moving on.",
  "Dica: você pode chamar a próxima rodada mesmo com inimigos ainda em campo.": "Tip: you can call the next round even with enemies still on the field.",
  "Dica: use a velocidade 2× ou 3× para acelerar rodadas mais tranquilas.": "Tip: use 2× or 3× speed to speed up calmer rounds.",
  "Dica: poderes da mochila só duram alguns segundos — use no momento certo.": "Tip: bag powers only last a few seconds — use them at the right moment.",
  "Dica: árvores, pedras e obstáculos grandes bloqueiam a linha de visão dos gatinhos. Posicionamento agora importa mais.": "Tip: trees, rocks and large obstacles block your kittens' line of sight. Placement matters more now.",
  "∞ Infinito •": "∞ Infinite •",
  "• sem rodada final": "• no final round",
  "Escolha um mapa e uma dificuldade no lobby Play.": "Pick a map and a difficulty in the Play lobby.",
  "🧪 Painel de playtest ativado. Pressione F8 para ocultar.": "🧪 Playtest panel enabled. Press F8 to hide.",
  "⚠ FPS baixo": "⚠ Low FPS",
  "Velocidade": "Speed",
  "Rodada": "Round",
  "Rodada com mais vidas perdidas": "Round with the most lives lost",
  "vida perdida": "life lost",
  "vidas perdidas": "lives lost",
  "Rota única": "Single route",
  "Rota superior": "Upper route",
  "Rota inferior": "Lower route",
  "Saída à direita": "Right exit",
  "Saída embaixo": "Bottom exit",
  "Inimigos que escaparam": "Enemies that got through",
  "Vidas": "Lives",
  "Salmões": "Salmon",
  "Inimigos": "Enemies",
  "Torres": "Towers",
  "Projéteis": "Projectiles",
  "Efeitos": "Effects",
  "Memória JS": "JS Memory",
  "Herói": "Hero",
  "Sinergias:": "Synergies:",
  "🔗 SINERGIAS ATIVAS": "🔗 ACTIVE SYNERGIES",
  "🔗 SINERGIA ATIVADA:": "🔗 SYNERGY ACTIVATED:",
  "🦸 NÍVEL": "🦸 LEVEL",
  "chegou ao nível": "reached level",
  "Coloque um Herói em campo antes de upar com salmões.": "Place a Hero on the field before leveling up with salmon.",
  "🦸 Herói já está no nível máximo.": "🦸 Hero is already at max level.",
  "Faltam 🐟": "You need 🐟",
  "para upar": "more to level up",
  "PARTIDA PAUSADA": "MATCH PAUSED",
  "Ajuste o som ou escolha o que fazer com a partida atual.": "Adjust the sound or choose what to do with the current match.",
  "Continuar": "Resume",
  "Pausar": "Pause",
  "CONFIGURAÇÕES": "SETTINGS",
  "Som": "Sound",
  "Ajuste o volume dos efeitos e da música — vale pra qualquer tela do jogo.": "Adjust effects and music volume — applies to every screen in the game.",
  "Próxima fase:": "Next stage:",
  "Próxima dificuldade:": "Next difficulty:",
  "FASE CONCLUÍDA": "STAGE CLEARED",
  "MODO INFINITO ENCERRADO": "INFINITE MODE OVER",
  "DEFESA ROMPIDA": "DEFENSE BROKEN",
  "Vitória!": "Victory!",
  "Fim do Infinito": "End of Infinite",
  "Derrota": "Defeat",
  "concluído.": "completed.",
  "Você chegou até a rodada": "You reached round",
  ". Seu recorde fica salvo para a próxima tentativa.": ". Your record is saved for the next attempt.",
  "Os inimigos atravessaram sua defesa. Reorganize as torres e tente novamente.": "The enemies broke through your defense. Rearrange your towers and try again.",
  "/3 no mapa": "/3 on the map",
  "XP conta +": "Account XP +",
  "🐾 Maestria +": "🐾 Mastery +",
  "rodadas concluídas": "rounds completed",
  "∞ Recorde": "∞ Record",
  "Próxima fase →": "Next stage →",
  "↻ Jogar novamente": "↻ Play again",
  "↻ Tentar novamente": "↻ Try again",
  "📊 Renda gerada 🐟": "📊 Income generated 🐟",
  "• Maestria": "• Mastery",
  "/50 • Investido 🐟": "/50 • Invested 🐟",
  "• Venda 🐟": "• Sell 🐟",
  "📊 Dano causado": "📊 Damage dealt",
  "• Eliminações": "• Kills",
  "Posicionamento de": "Placing",
  "cancelado.": "canceled.",
  "Reposicionamento de": "Repositioning",
  "já está em campo. Só é permitido 1 herói por partida.": "is already on the field. Only 1 hero is allowed per match.",
  "Painel de upgrades fechado.": "Upgrade panel closed.",
  ": escolha um novo ponto válido. Reposicionar é grátis. ESC cancela.": ": choose a new valid spot. Repositioning is free. ESC cancels.",
  "vendido por": "sold for",
  "salmões — 50% dos": "salmon — 50% of the",
  "investidos.": "invested.",
  "↔ Reposicionamento: muito perto da estrada. Escolha outro ponto.": "↔ Repositioning: too close to the road. Choose another spot.",
  "↔ Reposicionamento: há um obstáculo nesse ponto.": "↔ Repositioning: there is an obstacle at that spot.",
  "↔ Reposicionamento: muito perto de outra torre.": "↔ Repositioning: too close to another tower.",
  "reposicionado sobre um banco: visão elevada, sem bloqueio dos pilares.": "repositioned onto a pew: elevated view, no pillar blocking.",
  "reposicionado sem custo.": "repositioned for free.",
  "Nível máximo": "Max level",
  "Máximo de 2 caminhos": "Max of 2 paths",
  "Secundário limitado ao T": "Secondary limited to T",
  "Ainda não escolhido.": "Not chosen yet.",
  "• caminho completo": "• path complete",
  "Nenhuma torre selecionada": "No tower selected",
  "Clique em um gatinho colocado para abrir os upgrades aqui.": "Click a placed kitten to open its upgrades here.",
  "⭐ Habilidade Nv.50": "⭐ Lv.50 Ability",
  "🔥 Lança de Fogo": "🔥 Fire Spear",
  "🗡️ Lança": "🗡️ Spear",
  "🥷 vê Camo": "🥷 sees Camo",
  "projéteis": "projectiles",
  "aura dano +": "damage aura +",
  "salmão +": "salmon +",
  "aura range +": "range aura +",
  "aura vel. +": "speed aura +",
  "• Vel.": "• Spd.",
  "/s • caminhos": "/s • paths",
  "/2 escolhidos": "/2 chosen",
  "crítico": "crit",
  "💥 quebra blindagem": "💥 breaks armor",
  "👁 revela Camo p/ todos": "👁 reveals Camo for all",
  "global precisão +": "global precision +",
  "✈ avião 2 rodadas/25s": "✈ plane 2 rounds/25s",
  "• árvore de especialização": "• specialization tree",
  "• Range GLOBAL • Vel.": "• GLOBAL Range • Spd.",
  "% vs. já lentos": "% vs. already slowed",
  "❄️ congela quem já está lento": "❄️ freezes already slowed enemies",
  "lentidão": "slow",
  "% da velocidade": "% of speed",
  "/s • lentidão": "/s • slow",
  "s • caminhos": "s • paths",
  "☠️ veneno": "☠️ poison",
  "vulnerável +": "vulnerable +",
  "Prende": "Holds",
  "(ou 1 Boss) • Duração": "(or 1 Boss) • Duration",
  "s • Recarga": "s • Cooldown",
  "🔥 queimadura": "🔥 burn",
  "🧪 veneno": "🧪 poison",
  "♨️ queimadura": "♨️ burn",
  "🔥 fogo": "🔥 fire",
  "• Cadeia": "• Chain",
  "alvos (raio": "targets (radius",
  "👁 detecta Camo": "👁 detects Camo",
  "revela Camo": "reveals Camo",
  "✨ normaliza Camo/Blindado": "✨ normalizes Camo/Armored",
  "• comandante de drones": "• drone commander",
  "drone(s) • Dano": "drone(s) • Damage",
  "• Cadência": "• Fire rate",
  "/s • voo": "/s • flight",
  "• caminhos": "• paths",
  "• área": "• area",
  "por rodada": "per round",
  "• 🎯 Range GLOBAL": "• 🎯 GLOBAL Range",
  "• 💥 Quebra blindagem": "• 💥 Breaks armor",
  "• 🌿 Segura": "• 🌿 Holds",
  "ou 1 boss por": "or 1 boss for",
  "alvos + retorno ×": "targets + return ×",
  "• 🧪 Veneno → Fraqueza → Explosão": "• 🧪 Poison → Weakness → Explosion",
  "• ⏳ Retorno temporal em": "• ⏳ Time rewind in",
  "• ⚡ 2× velocidade ATIVO": "• ⚡ 2× speed ACTIVE",
  "• 🔥 2× dano ATIVO": "• 🔥 2× damage ACTIVE",
  "• 🐟 buff de Suporte ativo": "• 🐟 Support buff active",
  "• 🛰️ buff de Observador ativo": "• 🛰️ Spotter buff active",
  "• nível": "• level",
  "Renda 🐟": "Income 🐟",
  "/rodada": "/round",
  "Recarga": "Cooldown",
  "Vel.": "Spd.",
  "• não ataca •": "• doesn't attack •",
  "• limite": "• limit",
  "por tipo •": "per type •",
  "nível máximo": "max level",
  "próximo upgrade 🐟": "next upgrade 🐟",
  "Controle": "Control",
  "Range GLOBAL": "GLOBAL Range",
  "🔥 2× dano •": "🔥 2× damage •",
  "🌨️ inimigos a 35% da velocidade •": "🌨️ enemies at 35% speed •",
  "A cada 1s regenera 1 camada dos balões próximos em um raio pequeno.": "Every 1s regenerates 1 layer of nearby balloons in a small radius.",
  "Às vezes estoura 1 camada do balão da frente e atordoa gatinhos próximos por 1,2s.": "Sometimes pops 1 layer of the balloon in front and stuns nearby kittens for 1.2s.",
  "Tem apenas 1 de vida. O dano do tiro que o acerta vira perda de salmões, limitada a 500.": "Has only 1 health. The damage of the shot that hits it becomes a salmon loss, capped at 500.",
  "Concede 1 escudo a um balão próximo. O escudo bloqueia um ataque, mas deixa o protegido 18% mais lento.": "Grants 1 shield to a nearby balloon. The shield blocks one attack, but makes the protected one 18% slower.",
  "Rouba camadas de balões próximos para aumentar permanentemente sua vida máxima, até 2× a vida original.": "Steals layers from nearby balloons to permanently increase its max health, up to 2× its original health.",
  "⚡ Rápido": "⚡ Fast",
  "🤡 Atrapalhão": "🤡 Bumbler",
  "🃏 Bobo da Corte": "🃏 Court Jester",
  "😈 Demônio": "😈 Demon",
  "Última rodada chamada": "Last round called",
  "Termine os inimigos restantes.": "Finish off the remaining enemies.",
  "moedas permanentes ao concluir": "permanent coins when completed",
  ": marco do Infinito": ": Infinite milestone",
  ": vem coisa nova": ": something new is coming",
  ": sem novos tipos": ": no new types",
  "As ameaças conhecidas continuam, só ficam mais numerosas/fortes.": "Known threats continue, just in greater numbers/strength.",
  "Em campo • Nv.": "On the field • Lv.",
  "• pronto para entrar": "• ready to deploy",
  "Ultimate liberada": "Ultimate unlocked",
  "• Renda própria: +🐟": "• Own income: +🐟",
  "🐟 Upar com salmões •": "🐟 Level up with salmon •",
  "• ∞ Infinito": "• ∞ Infinite",
  "• recorde": "• record",
  "• moedas permanentes a cada 10 rodadas.": "• permanent coins every 10 rounds.",
  "• estrelas do mapa": "• map stars",
  "∞ Modo Infinito •": "∞ Infinite Mode •",
  "• melhor: rodada": "• best: round",
  "⭐ já concluída": "⭐ already completed",
  "☆ estrela ainda não conquistada": "☆ star not yet earned",
  "Mapa concluído": "Map completed",
  "Concluído": "Completed",
  "Final em campo": "Boss on the field",
  "Finalizando": "Finishing",
  "Chamar rodada": "Call round",
  "agora": "now",
  "Iniciar rodada": "Start round",
  ". Não existe rodada final: a dificuldade sobe continuamente e cada 10 rodadas concluídas rende moedas permanentes.": ". There is no final round: difficulty rises continuously and every 10 completed rounds give permanent coins.",
  ". ⛪ Coloque gatinhos nos bancos marcados com patinhas para enxergar por cima dos pilares. As duas rotas se cruzam no centro.": ". ⛪ Place kittens on the pews marked with paws to see over the pillars. The two tracks cross in the center.",
  ". Obstáculos grandes bloqueiam a visão. Chame as rodadas no seu ritmo — você pode sobrepor ondas.": ". Large obstacles block line of sight. Call rounds at your own pace — you can overlap waves.",
  "Sem cargas de": "No charges of",
  ". Compre no lobby Poderes.": ". Buy some in the Powers lobby.",
  "é temporário. Inicie uma rodada antes de usar.": "is temporary. Start a round before using it.",
  "já está ativo.": "is already active.",
  "Suas vidas já estão cheias.": "Your lives are already full.",
  "Dirigível do Bosque": "Grove Blimp",
  "Dirigível do Prado": "Meadow Blimp",
  "Dirigível do Riacho": "Creek Blimp",
  "Dirigível da Neblina": "Fog Blimp",
  "Dirigível das Lanternas": "Lantern Blimp",
  "Dirigível do Pedágio": "Tollbooth Blimp",
  "Dirigível do Porto": "Harbor Blimp",
  "Dirigível do Desfiladeiro": "Canyon Blimp",
  "Dirigível Ancestral": "Ancient Blimp",
  "Dirigível Mecânico": "Mechanical Blimp",
  "Dirigível Gêmeo": "Twin Blimp",
  "Dirigível da Tempestade": "Storm Blimp",
  "Dirigível das Sombras": "Shadow Blimp",
  "Dirigível do Sino Partido": "Broken Bell Blimp",
  "Mini Dirigível": "Mini Blimp",
  "já foi concluído. Reinicie ou escolha outra dificuldade.": "is already completed. Restart or choose another difficulty.",
  "A rodada final já foi chamada. Termine os inimigos restantes.": "The final round has already been called. Finish off the remaining enemies.",
  "rápido(s)": "fast",
  "🪙 MARCO: conclua a rodada": "🪙 MILESTONE: complete round",
  "para receber +": "to get +",
  "🚀 Rodada chamada antecipadamente!": "🚀 Round called early!",
  "com": "with",
  "HP — 30× o inimigo mais resistente até aqui.": "HP — 30× the toughest enemy so far.",
  "RODADA FINAL! 👑": "FINAL ROUND! 👑",
  "chegou com": "arrived with",
  "HP — 75× a vida do inimigo regular mais resistente e anda a 55% da velocidade-base!": "HP — 75× the health of the toughest regular enemy and moves at 55% of base speed!",
  "🐾 Limite atingido: no máximo": "🐾 Limit reached: at most",
  "por mapa.": "per map.",
  "salmões para": "salmon for",
  "neste tier de mapa.": "on this map tier.",
  "Muito perto da estrada. Escolha outro ponto para confirmar.": "Too close to the road. Choose another spot to confirm.",
  "🌳 Esse obstáculo ocupa o espaço e também bloquearia a visão. Escolha outro ponto.": "🌳 That obstacle takes up the space and would also block line of sight. Choose another spot.",
  "Muito perto de outra unidade. Escolha outro ponto.": "Too close to another unit. Choose another spot.",
  "posicionado.": "placed.",
  "deste tipo. Para colocar outro, selecione o gatinho novamente na barra.": "of this type. To place another one, select the kitten again in the bar.",
  "🦸 Só é permitido 1 Herói Gatinho por partida.": "🦸 Only 1 Hero Kitten is allowed per match.",
  "para colocar": "to place",
  "O herói está muito perto da estrada. Escolha outro ponto.": "The hero is too close to the road. Choose another spot.",
  "🌳 Esse obstáculo ocupa o espaço do herói. Escolha outro ponto.": "🌳 That obstacle takes up the hero's space. Choose another spot.",
  "Muito perto de outro gatinho. Escolha outro ponto.": "Too close to another kitten. Choose another spot.",
  "entrou em campo! Ele sobe do nível 1 ao 10 nesta partida. Habilidade no Nv.5 e Ultimate no Nv.10.": "has entered the field! It goes from level 1 to 10 in this match. Ability at Lv.5 and Ultimate at Lv.10.",
  "Selecione um Gatinho Dardo para usar os caminhos de upgrade.": "Select a Dart Cat to use the upgrade paths.",
  "Selecione um Gato Sniper para usar os caminhos de upgrade.": "Select a Sniper Cat to use the upgrade paths.",
  "Selecione um Gato Gelinho para usar os caminhos de upgrade.": "Select a Frosty Cat to use the upgrade paths.",
  "Selecione um Gato Cipó para usar os caminhos de upgrade.": "Select a Vine Cat to use the upgrade paths.",
  "Selecione um Gato Bombinha para usar os caminhos de upgrade.": "Select a Bomb Cat to use the upgrade paths.",
  "Selecione um Gato Ninja para usar os caminhos de upgrade.": "Select a Ninja Cat to use the upgrade paths.",
  "Selecione um Gato Laser para usar os caminhos de upgrade.": "Select a Laser Cat to use the upgrade paths.",
  "Selecione um Gato Mago para usar os caminhos de upgrade.": "Select a Wizard Cat to use the upgrade paths.",
  "Selecione um Gato Volts para usar os caminhos de upgrade.": "Select a Volts Cat to use the upgrade paths.",
  "Selecione um Gato Celestial para usar os caminhos de upgrade.": "Select a Celestial Cat to use the upgrade paths.",
  "Clique primeiro em um gatinho já posicionado.": "First click a kitten that's already placed.",
  "usa a árvore de 3 caminhos na aba de upgrades da direita.": "uses the 3-path tree in the upgrades tab on the right.",
  "já está no nível máximo.": "is already at max level.",
  "salmões para o upgrade.": "salmon for the upgrade.",
  "⬆ nível": "⬆ level",
  "→ nível": "→ level",
  ": renda 🐟": ": income 🐟",
  "por rodada concluída.": "per completed round.",
  ": recarga": ": cooldown",
  "s • imobiliza por": "s • roots for",
  ": dano": ": damage",
  "• velocidade": "• speed",
  "• range continua GLOBAL": "• range stays GLOBAL",
  "recarrega em": "recharges in",
  "Não há inimigos no mapa para usar essa habilidade.": "There are no enemies on the map to use this ability.",
  "💥 EXECUÇÃO ×10": "💥 EXECUTION ×10",
  "está atordoado por mais": "is stunned for another",
  "libera no nível 5 do herói.": "unlocks at hero level 5.",
  "Nenhum inimigo no alcance para o Golpe Heroico.": "No enemy in range for Heroic Strike.",
  "Nenhum inimigo no alcance para o Passo Lunar.": "No enemy in range for Lunar Step.",
  "libera no nível 10 do herói.": "unlocks at hero level 10.",
  "Nenhum inimigo no alcance para Mil Cortes.": "No enemy in range for Thousand Cuts.",
  "👁 Camo revelado!": "👁 Camo revealed!",
  "Primeiro": "First",
  "Último": "Last",
  "Mais forte": "Strongest",
  "Mais fraco": "Weakest",
  "Camuflado primeiro": "Camo first",
  "Blindado primeiro": "Armored first",
  "✈ COMANDO AÉREO": "✈ AIR COMMAND",
  ": avião enviado contra o inimigo mais forte da rodada.": ": plane sent against the round's strongest enemy.",
  "💨 camada perdida": "💨 layer lost",
  "❤️ +1 camada ×": "❤️ +1 layer ×",
  "🛡 ESCUDO DIVINO": "🛡 DIVINE SHIELD",
  "VIDA MÁX": "MAX HP",
  "🌑 ×3 SOMBRAS": "🌑 ×3 SHADOWS",
  "🌑 SOMBRA INVOCADA": "🌑 SHADOW SUMMONED",
  "💥 Blindagem quebrada: saiu um balão normal de dentro!": "💥 Armor broken: a normal balloon came out of it!",
  "👑 Você derrotou": "👑 You defeated",
  "na partida e +🪙": "in the match and +🪙",
  "🎣🐟 Mercado de Peixes: Festival do Salmão! +": "🎣🐟 Fish Market: Salmon Festival! +",
  "salmões de renda extra na rodada": "bonus salmon income this round",
  "🪙 Marco do Infinito! Rodada": "🪙 Infinite Milestone! Round",
  "concluída: +": "completed: +",
  "moedas permanentes. Próximo prêmio na rodada": "permanent coins. Next prize at round",
  "• 🎖️ Subiu para o nível": "• 🎖️ Reached level",
  "concluído!": "completed!",
  "⭐ Nova estrela!": "⭐ New star!",
  "💀 Chefão escapou!": "💀 Boss escaped!",
  "✨ BLINDAGEM REMOVIDA": "✨ ARMOR REMOVED",
  "🌿 BOSS preso": "🌿 BOSS held",
  "🎯 CRÍTICO!": "🎯 CRITICAL!",
  "🎯 ALVO DA CAÇADA": "🎯 HUNT TARGET",
  "🐱💥 ESTILHAÇOS": "🐱💥 SHRAPNEL",
  "🌿✨ FLOR ARCANA": "🌿✨ ARCANE BLOOM",
  "🪃❄️ RETORNO GLACIAL": "🪃❄️ GLACIAL RETURN",
  "💥 REAÇÃO!": "💥 REACTION!",
  "🔥🌑 FOGO SOMBRIO": "🔥🌑 SHADOW FIRE",
  "🎣 Pescadores renderam +🐟": "🎣 Fishers earned +🐟",
  "ao concluir": "on completing",
  "• 🎖️ Nível": "• 🎖️ Level",
  "moedas permanentes": "permanent coins",
  "dos Pescadores": "from Fishers",
  "Campo limpo após a rodada": "Field clear after round",
  "Você pode chamar a próxima.": "You can call the next one.",
  "∞ Fim do Infinito. Você concluiu": "∞ End of Infinite. You completed",
  "rodadas.": "rounds.",
  "Fim de jogo. Reinicie o mapa e tente outra estratégia.": "Game over. Restart the map and try another strategy.",
  "PEDÁGIO": "TOLLBOOTH",
  "FESTA FELINA": "FELINE FEAST",
  "⏩ Velocidade": "⏩ Speed",
  "🏆 MAPA CONCLUÍDO": "🏆 MAP COMPLETED",
  "/3 dificuldades concluídas neste mapa": "/3 difficulties completed on this map",
  "Conta: nível": "Account: level",
  "Fim de jogo": "Game over",
  "Reinicie e reposicione seus gatinhos.": "Restart and reposition your kittens.",
  "• Nv.": "• Lv.",
  "• eliminações": "• kills",
  ". XP e habilidades ficam no painel HERÓI à direita.": ". XP and abilities are in the HERO panel on the right.",
  "selecionado •": "selected •",
  "• os caminhos estão na aba da direita.": "• the paths are in the tab on the right.",
  "• escolha Atirador, Caçador ou Observador na aba da direita.": "• choose Marksman, Hunter or Spotter in the tab on the right.",
  "nível": "level",
  "selecionado. Farm econômico •": "selected. Economy farm •",
  "• upgrades na aba da direita.": "• upgrades in the tab on the right.",
  "selecionado.": "selected.",
  ". Upgrades na aba da direita.": ". Upgrades in the tab on the right.",
  "Painel de upgrades fechado. Clique em um gatinho para posicionar ou em uma unidade para abrir seus upgrades.": "Upgrade panel closed. Click a kitten to place it or a unit to open its upgrades.",
  "Painel do Herói fechado. Clique no herói em campo para reabrir o XP e as habilidades.": "Hero panel closed. Click the hero on the field to reopen its XP and abilities.",
  "Nenhum gatinho ou herói está pronto para posicionar. Selecione uma unidade na barra da direita primeiro.": "No kitten or hero is ready to place. Select a unit from the bar on the right first.",
  "Jogo rodando em": "Game running at",
  "Partida pausada.": "Match paused.",
  "📋 Código Pix copiado.": "📋 Pix code copied.",
  "Não foi possível copiar automaticamente.": "Couldn't copy automatically.",
  "✓ Tutorial guiado será mostrado ao entrar na próxima partida.": "✓ The guided tutorial will be shown when you enter the next match.",
  "Velocidade alterada para": "Speed changed to",
  "já está em campo. O limite é 1 herói por partida.": "is already on the field. The limit is 1 hero per match.",
  "pronto para posicionar por 🐟": "ready to place for 🐟",
  ". Limite: 1 Herói Gatinho por partida.": ". Limit: 1 Hero Kitten per match.",
  "por rodada concluída e não ataca.": "per completed round and doesn't attack.",
  "Alcance GLOBAL e detecção de CAMUFLADOS.": "GLOBAL range and CAMO detection.",
  "FULL AOE: atinge todos os alvos válidos no alcance.": "FULL AOE: hits every valid target in range.",
  "Quebra BLINDADOS.": "Breaks ARMORED.",
  "Clique UMA vez em um local válido do mapa. Depois da colocação, a seleção será cancelada.": "Click ONCE on a valid spot on the map. After placing, the selection is canceled.",
  "🐾 Preparando mapa...": "🐾 Preparing map...",
  "NAVEGADOR • v0.28.5 BETA HOTFIX": "BROWSER • v0.29.0 BETA",
  "Escolha um lobby, evolua sua conta e monte sua defesa felina.": "Choose a lobby, level up your account and build your feline defense.",
  "🎖️ Nível": "🎖️ Level",
  "🐱 Gatinhos": "🐱 Kittens",
  "🦸 Heróis": "🦸 Heroes",
  "⚡ Poderes": "⚡ Powers",
  "Configurações de som": "Settings",
  "⚙️ Som": "⚙️ Settings",
  "CENTRAL FELINA": "FELINE HQ",
  "Escolha para onde ir": "Choose where to go",
  "O progresso é salvo localmente. Vitórias rendem XP e moedas; cada dificuldade concluída acende uma estrela do mapa.": "Progress is saved locally. Wins give XP and coins; every completed difficulty lights up a map star.",
  "Próximo gatinho no nível 2": "Next kitten at level 2",
  "Campanha, modo infinito e dificuldades": "Campaign, infinite mode and difficulties",
  "Gatinhos": "Kittens",
  "Coleção e desbloqueios por nível": "Collection and level unlocks",
  "Poderes": "Powers",
  "Comprar cargas com moedas": "Buy charges with coins",
  "Heróis": "Heroes",
  "Escolha 1 Herói Gatinho para liderar cada partida": "Choose 1 Hero Kitten to lead each match",
  "RESUMO DA CONTA": "ACCOUNT SUMMARY",
  "Seu progresso": "Your progress",
  "Apagar progresso": "Erase progress",
  "Escolha o mapa": "Choose the map",
  "Escolha uma categoria de mapa, depois o mapa, o modo de jogo e a dificuldade. Iniciantes e Medianos ensinam o básico; Difíceis e Impossíveis trazem caminhos duplos e mais desafio.": "Choose a map category, then the map, the game mode and the difficulty. Beginner and Medium teach the basics; Hard and Impossible bring dual tracks and more challenge.",
  "Bosque dos Gatinhos • Campanha • Fácil": "Kitten Grove • Campaign • Easy",
  "Categorias de mapas": "Map categories",
  "MODO DE JOGO": "GAME MODE",
  "Campanha: conclua a fase, derrube o dirigível boss final e conquiste a estrela da dificuldade.": "Campaign: clear the stage, take down the final boss blimp and earn the difficulty star.",
  "🏁 Campanha": "🏁 Campaign",
  "Fases com boss tanque 75×": "Stages with a 75× tank boss",
  "∞ Infinito": "∞ Infinite",
  "Sem rodada final • moedas a cada 10": "No final round • coins every 10",
  "HERÓI EQUIPADO": "EQUIPPED HERO",
  "🦸 Trocar herói": "🦸 Change hero",
  "DIFICULDADE": "DIFFICULTY",
  "Escolha a estrela que quer conquistar.": "Choose the star you want to earn.",
  "EM CAMPO": "ON THE FIELD",
  "Campanha • Fácil • 1 estrela": "Campaign • Easy • 1 star",
  "salmões": "salmon",
  "alvos": "targets",
  "Abrir menu da partida": "Open match menu",
  "PODERES": "POWERS",
  "Cargas da mochila.": "Bag charges.",
  "Rodada 1": "Round 1",
  "Carregando previsão...": "Loading preview...",
  "F8 fecha": "F8 closes",
  "Aguardando métricas...": "Waiting for metrics...",
  "Clique em um gatinho na barra da direita; depois clique uma vez em um local válido para posicioná-lo.": "Click a kitten in the bar on the right; then click once on a valid spot to place it.",
  "Barra de gatinhos, upgrades e controle de rodada": "Kitten bar, upgrades and round control",
  "GATINHOS • MÁX 4": "KITTENS • MAX 4",
  "Escolha um gatinho": "Choose a kitten",
  "Dardo, 77 salmões": "Dart, 77 salmon",
  "Dardo • 77 salmões": "Dart • 77 salmon",
  "Gelinho, 105 salmões": "Frosty, 105 salmon",
  "Gelinho • 105 salmões": "Frosty • 105 salmon",
  "Bombinha, 154 salmões": "Bomb, 154 salmon",
  "Bombinha • 154 salmões": "Bomb • 154 salmon",
  "Laser, 193 salmões": "Laser, 193 salmon",
  "Laser • 193 salmões": "Laser • 193 salmon",
  "Ninja, 231 salmões": "Ninja, 231 salmon",
  "Ninja • 231 salmões": "Ninja • 231 salmon",
  "Mago, 286 salmões": "Wizard, 286 salmon",
  "Mago • 286 salmões": "Wizard • 286 salmon",
  "Volts, 259 salmões": "Volts, 259 salmon",
  "Volts • 259 salmões": "Volts • 259 salmon",
  "Cipó, 248 salmões": "Vine, 248 salmon",
  "Cipó • 248 salmões": "Vine • 248 salmon",
  "Pescador de Salmão, 198 salmões": "Salmon Fisher, 198 salmon",
  "Pescador de Salmão • 198 salmões": "Salmon Fisher • 198 salmon",
  "Sniper, 352 salmões": "Sniper, 352 salmon",
  "Sniper • 352 salmões": "Sniper • 352 salmon",
  "Herói Gatinho da partida": "Match Hero Kitten",
  "HERÓI • LIMITE 1": "HERO • LIMIT 1",
  "🐟 350 • pronto para entrar": "🐟 350 • ready to deploy",
  "Nv. 1": "Lv. 1",
  "Passiva do herói": "Hero passive",
  "Gasta salmões da partida para completar o XP do nível atual na hora": "Spends match salmon to instantly complete the current level's XP",
  "🐟 Upar com salmões • 180": "🐟 Level up with salmon • 180",
  "🔒 Habilidade Nv.5": "🔒 Lv.5 Ability",
  "🔒 Ultimate Nv.10": "🔒 Lv.10 Ultimate",
  "Upgrades do gatinho selecionado": "Selected kitten upgrades",
  "Fechar upgrades": "Close upgrades",
  "Gatinho selecionado": "Selected kitten",
  "Escolha um upgrade.": "Choose an upgrade.",
  "🎯 Foco de ataque": "🎯 Attack focus",
  "Primeiro (padrão)": "First (default)",
  "⭐ Habilidade": "⭐ Ability",
  "↔ Reposicionar": "↔ Reposition",
  "🐟 Vender": "🐟 Sell",
  "Chamar próxima rodada": "Call next round",
  "Velocidade do jogo": "Game speed",
  "Pausar ou continuar": "Pause or resume",
  "Texto do passo.": "Step text.",
  "Ação do tutorial.": "Tutorial action.",
  "Pular tutorial": "Skip tutorial",
  "LÍDER DA DEFESA": "DEFENSE LEADER",
  "Heróis Gatinhos": "Hero Kittens",
  "Escolha": "Choose",
  "1 herói por partida": "1 hero per match",
  ". O herói sobe do nível 1 ao 10 dentro do mapa, libera uma habilidade no nível 5 e uma Ultimate no nível 10.": ". The hero goes from level 1 to 10 within the map, unlocking an ability at level 5 and an Ultimate at level 10.",
  "🦸 Equipado: Rei Bigodes": "🦸 Equipped: King Whiskers",
  "Visualização do herói selecionado": "Selected hero preview",
  "COLEÇÃO": "COLLECTION",
  "Cada gatinho possui": "Every kitten has",
  "Maestria própria até o nível 50": "its own Mastery up to level 50",
  ". Use-o nas partidas para ganhar XP, aumentar seus atributos e desbloquear uma habilidade exclusiva + skin dourada no nível máximo.": ". Use it in matches to earn XP, boost its stats and unlock an exclusive ability + golden skin at max level.",
  "Visualização do gatinho selecionado": "Selected kitten preview",
  "NÍVEL DA CONTA": "ACCOUNT LEVEL",
  "Experiência": "Experience",
  "A cada nível, a experiência necessária aumenta em": "Each level, the required experience increases by",
  "ARSENAL DE PODERES": "POWER ARSENAL",
  "Moedas são permanentes. Comprar adiciona uma carga à mochila; usar durante a partida consome essa carga.": "Coins are permanent. Buying adds a charge to your bag; using it during a match spends that charge.",
  "VISUAIS DOS GATINHOS": "KITTEN LOOKS",
  "Skins mudam apenas a aparência. Os atributos e caminhos de melhoria continuam iguais.": "Skins only change the look. Stats and upgrade paths stay the same.",
  "EXCLUSIVO": "EXCLUSIVE",
  "Roleta Celestial": "Celestial Wheel",
  "Uma chance rara de desbloquear o Gato Celestial. Depois do giro gratuito, novos giros usam moedas permanentes do jogo.": "A rare chance to unlock the Celestial Cat. After the free spin, new spins use permanent in-game coins.",
  "GUIA RÁPIDO": "QUICK GUIDE",
  "Cada gatinho tem um papel diferente. Os que têm árvore própria (🌳) podem investir em até 2 dos 3 caminhos: um vai até o T5, o outro para no T3.": "Each kitten has a different role. Those with their own tree (🌳) can invest in up to 2 of the 3 paths: one goes up to T5, the other stops at T3.",
  "Balões": "Balloons",
  "Todo balão comum segue a mesma escala de cor: quanto mais escura, mais resistente. É a mesma cor que define quantas vidas você perde se ele escapar (Vermelho = 1 até Preto = 6). Alguns também têm um comportamento especial além da cor.": "Every regular balloon follows the same color scale: the darker, the tougher. It's the same color that defines how many lives you lose if it escapes (Red = 1 up to Black = 6). Some also have a special behavior on top of the color.",
  "🔊 Efeitos": "🔊 Effects",
  "🎵 Música": "🎵 Music",
  "🔍 Tamanho da interface": "🔍 Interface size",
  "Pequena — 80%": "Small — 80%",
  "Compacta — 90%": "Compact — 90%",
  "Padrão — 100%": "Default — 100%",
  "Grande — 110%": "Large — 110%",
  "Extra grande — 125%": "Extra large — 125%",
  "📖 Rever tutorial guiado": "📖 Replay guided tutorial",
  "💜 Apoie o criador": "💜 Support the creator",
  "Baixa um arquivo .json com todo o seu progresso": "Downloads a .json file with all your progress",
  "⬇️ Exportar save": "⬇️ Export save",
  "Carrega um arquivo .json de save exportado antes": "Loads a previously exported .json save file",
  "⬆️ Importar save": "⬆️ Import save",
  "Informações do beta": "Beta info",
  "🧪 Beta v0.28.5": "🧪 Beta v0.29.0",
  "O progresso fica salvo somente neste navegador. Exporte seu save regularmente para não perder a evolução ao limpar os dados do navegador ou trocar de computador.": "Progress is saved only in this browser. Export your save regularly so you don't lose it when clearing browser data or switching computers.",
  "🐞 Enviar feedback ou relatar bug": "🐞 Send feedback or report a bug",
  "ℹ Guia dos inimigos": "ℹ Enemy guide",
  "🔴 1 tiro": "🔴 1 hit",
  "🔵 2 tiros": "🔵 2 hits",
  "🟢 3 tiros": "🟢 3 hits",
  "🟡 4 tiros": "🟡 4 hits",
  "🩷 5 tiros": "🩷 5 hits",
  "⚫ 6+ tiros": "⚫ 6+ hits",
  "🛡 Blindado: Bombinha": "🛡 Armored: Bomb",
  "➕ Regenerador": "➕ Regen",
  "🛡🛡 Pesado": "🛡🛡 Heavy",
  "🎈 Boss final: 75× e mais lento": "🎈 Final boss: 75× and slower",
  "🌳 Obstáculo: bloqueia visão": "🌳 Obstacle: blocks vision",
  "⚡ Volts: dano em cadeia": "⚡ Volts: chain damage",
  "🌿 Cipó: imobiliza": "🌿 Vine: roots",
  "Cada balão que escapa tira vidas conforme a cor dele no momento (Vermelho = 1 até Preto = 6). O Mini Boss da rodada 15 tira 8 vidas se escapar; o Boss final tira TODAS as vidas restantes.": "Every balloon that escapes takes lives based on its current color (Red = 1 up to Black = 6). The round 15 Mini Boss takes 8 lives if it escapes; the final Boss takes ALL remaining lives.",
  "🎬 Créditos": "🎬 Credits",
  "Criado por": "Created by",
  "Trilha sonora, efeitos sonoros e toda a arte das torres, heróis e mapas são originais, feitos direto no jogo.": "Soundtrack, sound effects and all the art for towers, heroes and maps are original, made right in the game.",
  "Obrigado por jogar! 🐾": "Thanks for playing! 🐾",
  "▶ Continuar": "▶ Resume",
  "↻ Reiniciar fase": "↻ Restart stage",
  "⌂ Voltar para o lobby": "⌂ Back to lobby",
  "✕ Fechar": "✕ Close",
  "Atalho: Esc abre e fecha este menu.": "Shortcut: Esc opens and closes this menu.",
  "💜 APOIE O CRIADOR": "💜 SUPPORT THE CREATOR",
  "Gostou do Catoons TD?": "Enjoying Catoons TD?",
  "O apoio é totalmente opcional e não concede vantagem, giro ou recompensa dentro do jogo.": "Support is completely optional and gives no advantage, spin or reward in the game.",
  "QR Code Pix para apoiar o criador": "Pix QR Code to support the creator",
  "Escaneie o QR Code para apoiar o criador via Pix. O apoio é opcional e não concede vantagem no jogo.": "Scan the QR Code to support the creator via Pix (Brazil). Support is optional and gives no advantage in the game.",
  "📋 Copiar código Pix": "📋 Copy Pix code",
  "Fechar": "Close",
  "⚠️ Atenção": "⚠️ Warning",
  "Apagar todo o progresso?": "Erase all progress?",
  "Isso apaga moedas, nível, XP, estrelas, vitórias, Maestria e poderes comprados desta conta. Essa ação não pode ser desfeita. Se quiser manter uma cópia, cancele e use \"Exportar save\" na tela de Configurações antes.": "This erases this account's coins, level, XP, stars, wins, Mastery and purchased powers. This can't be undone. If you want to keep a copy, cancel and use \"Export save\" in Settings first.",
  "Cancelar": "Cancel",
  "Apagar tudo": "Erase everything",
  "✨ SEGREDO DESCOBERTO": "✨ SECRET DISCOVERED",
  "Gatinho Secreto": "Secret Kitten",
  "Função especial": "Special role",
  "Um novo Gatinho Secreto foi descoberto.": "A new Secret Kitten has been discovered.",
  "Descobrir gatinho": "Discover kitten",
  "Você concluiu a fase.": "You cleared the stage.",
  "Dica: gatinhos Sniper enxergam qualquer camuflado do mapa.": "Tip: Sniper kittens see any camo on the map.",
  "Configurações": "Settings",
  "⚙️ Configurações": "⚙️ Settings",
  "Ajuste som, idioma, tela e save — vale pra qualquer tela do jogo.": "Adjust sound, language, display and save — applies to every screen in the game.",
  "🌐 Idioma": "🌐 Language",
  "Troque o idioma no lobby (a página recarrega).": "Change the language from the lobby (the page reloads).",
  "NAVEGADOR • v0.29.0 BETA": "BROWSER • v0.29.0 BETA",
  "NAVEGADOR • v0.29.1 BETA": "BROWSER • v0.29.1 BETA",
  "Jogue com o celular deitado": "Play with your phone sideways",
  "O mapa e os controles ficam maiores.": "The map and controls will be larger.",
  "+alcance.": "+range.",
  "+dano e +alcance.": "+damage and +range.",
  "% renda": "% income",
  "• 🐾 Gatinhos:": "• 🐾 Kittens:",
  "rodadas": "rounds",
  "✓ Desbloqueada • cooldown": "✓ Unlocked • cooldown",
  "moedas": "coins",
  "✓ EQUIPADO": "✓ EQUIPPED",
  "🦸 Equipado:": "🦸 Equipped:",
  "ataque(s)/s": "attack(s)/s",
  "recarga": "cooldown",
  "🎰 Girar • 🪙": "🎰 Spin • 🪙",
  "✨ Garantia": "✨ Guarantee",
  "✓ Equipada": "✓ Equipped",
  "✓ Feito!": "✓ Done!",
  "✓ Certo!": "✓ Nice!",
  "liberada!": "unlocked!",
  "• PRINCIPAL": "• MAIN",
  "T5 completo": "T5 complete",
  "➤ Dardo": "➤ Dart",
  "🏹 Arco": "🏹 Bow",
  "• principal C": "• main P",
  "especiais +": "specials +",
  "marca +": "mark +",
  "designador +": "designator +",
  "• ⚡ Cadeia": "• ⚡ Chain",
  "s • 🌑 sombras": "s • 🌑 shadows",
  "• 😨 Medo": "• 😨 Fear",
  "🛡 Blindado": "🛡 Armored",
  "🥷🛡 Camo+Blindado": "🥷🛡 Camo+Armored",
  "❤️ Curandeiro": "❤️ Healer",
  "😇 Anjo": "😇 Angel",
  "• Dano": "• Damage",
  "😵 Atordoado •": "😵 Stunned •",
  "🏁 Campanha •": "🏁 Campaign •",
  "ativado!": "activated!",
  "regenerador(es)": "regen",
  "alvos •": "targets •",
  "blindado(s) •": "armored •",
  "ativada!": "activated!",
  "🌙 RECUO": "🌙 PUSHBACK",
  "🎯 MARCADO +": "🎯 MARKED +",
  "-1 camada": "-1 layer",
  "😈 -1 camada": "😈 -1 layer",
  "😨 MEDO": "😨 FEAR",
  "🛡 BLOQUEADO": "🛡 BLOCKED",
  "LIMITE 🐟 500": "CAP 🐟 500",
  "🔥 queimando": "🔥 burning",
  "✨ PARADOXO!": "✨ PARADOX!",
  "vidas": "lives",
  "👁 NORMALIZADO": "👁 NORMALIZED",
  "🌿 preso": "🌿 held",
  "🔴🧪 CATALISADO!": "🔴🧪 CATALYZED!",
  "🧪 VENENO": "🧪 POISON",
  "⚗️ FRAQUEZA": "⚗️ WEAKNESS",
  "⏳ MARCADO": "⏳ MARKED",
  "👁 REVELADO": "👁 REVEALED",
  "✨ DESBLINDADO": "✨ ARMOR STRIPPED",
  "a rodada": "round",
  "PESADO": "HEAVY",
  "ataques/s": "attacks/s",
  "⭐ Nv. 10 MAX": "⭐ Lv. 10 MAX",
  "escolhidos": "chosen",
  "carga": "charge",
  "mapas": "maps"
};
const I18N_CACHE=new Map();
const I18N_TCACHE=new WeakMap();
function i18nCore(text){
  const m=/^(\s*)([\s\S]*?)(\s*)$/.exec(text);
  if(!m[2])return text;
  const en=I18N_EN[m[2].replace(/\s+/g,' ')];
  return en===undefined?text:m[1]+en+m[3];
}
function i18nSeg(s){
  if(I18N_LANG!=='en'||typeof s!=='string'||!s)return s;
  const hit=I18N_CACHE.get(s);if(hit!==undefined)return hit;
  const parts=s.split(/(<[^>]*>|^[^<>]*>|<[^<>]*$)/);
  for(let i=0;i<parts.length;i++){
    const p=parts[i];if(!p)continue;
    parts[i]=i%2===1
      ?p.replace(/((?:title|aria-label|alt|placeholder|data-tip)=")([^"]*)(")/g,(_,a,v,b)=>a+i18nCore(v)+b)
      :i18nCore(p);
  }
  const out=parts.join('');I18N_CACHE.set(s,out);return out;
}
function $t(s){return i18nSeg(s);}
function $T(strings,...vals){
  let tr=I18N_TCACHE.get(strings);
  if(!tr){tr=I18N_LANG==='en'?strings.map(i18nSeg):strings;I18N_TCACHE.set(strings,tr);}
  let out=tr[0];
  for(let i=0;i<vals.length;i++)out+=String(vals[i])+tr[i+1];
  return out;
}
function i18nTranslateDom(root){
  if(I18N_LANG!=='en'||!root)return;
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
  nodes.forEach(n=>{const v=n.nodeValue;if(v&&v.trim()){const t=i18nCore(v);if(t!==v)n.nodeValue=t;}});
  root.querySelectorAll('[title],[aria-label],[alt],[placeholder],[data-tip]').forEach(el=>{
    ['title','aria-label','alt','placeholder','data-tip'].forEach(a=>{const v=el.getAttribute(a);if(v){const t=i18nCore(v);if(t!==v)el.setAttribute(a,t);}});
  });
}
function setGameLanguage(lang){
  if(lang!=='pt'&&lang!=='en')return;
  try{localStorage.setItem(I18N_LANG_KEY,lang);}catch(e){}
  if(lang!==I18N_LANG)location.reload();
}
document.documentElement.lang=I18N_LANG==='pt'?'pt-BR':'en';
i18nTranslateDom(document.body);
// ===== fim i18n =====

const $ = selector => document.querySelector(selector);
const $$ = selector => Array.from(document.querySelectorAll(selector));

const SAVE_KEY = 'catoonsTD_v066';
const PREVIOUS_SAVE_KEYS = ['catoonsTD_v065','catoonsTD_v064','catoonsTD_v063','catoonsTD_v062','catoonsTD_v061','catoonsTD_v060','catoonsTD_v050','luanCatDefense_v030','luanCatDefense_v020'];

const difficulties = {
  easy:   {name:$t('Fácil'),  star:'★', hp:.90, speed:1.00, startMoney:1.00, extraLives:3, waveReward:.78, xpMultiplier:1.00, coinMultiplier:1.00, clearXp:80,  roundsDelta:-4, description:$t('Começa com 🐟 350 salmões. +3 vidas e sem blindados. Rodadas definidas pela categoria do mapa.')},
  normal: {name:'Normal', star:'★', hp:1.00, speed:1.12, startMoney:.90, extraLives:0, waveReward:.86, xpMultiplier:1.25, coinMultiplier:1.35, clearXp:130, roundsDelta:0,  description:$t('Começa com 🐟 350 salmões. Ondas mais cheias, inimigos mais rápidos e blindados a partir daqui.')},
  hard:   {name:$t('Difícil'),star:'★', hp:1.16, speed:1.28, startMoney:.78, extraLives:-3,waveReward:.95, xpMultiplier:1.55, coinMultiplier:1.75, clearXp:210, roundsDelta:5,  description:$t('Começa com 🐟 350 salmões. Inimigos muito rápidos e margem pequena para erro. Rodadas definidas pela categoria do mapa.')}
};
const difficultyOrder = ['easy','normal','hard'];
const TOWER_LIMIT_PER_TYPE = 4;
const GLOBAL_TOWER_PRICE_MULTIPLIER = 1.10;
const GLOBAL_UPGRADE_PRICE_MULTIPLIER = 1.10;
const MATCH_START_MONEY = 350;
const CELESTIAL_SPIN_COST = 150;
const MISTER_QUIT_SECONDS=30;
const CELESTIAL_FREE_SPIN_MS = 24*60*60*1000;
const CREATOR_PIX_PAYLOAD = '00020126580014BR.GOV.BCB.PIX013651006471-ff57-4ea9-a7f2-60465c8ccd615204000053039865802BR5925Luan Henrique Carvalho Pe6009SAO PAULO62140510FvcLnGIFLM6304F652';

const maps = {
  grove: {
    name:$t('Bosque dos Gatinhos'), rounds:15, startMoney:260, lives:20, hpMultiplier:1, speedMultiplier:1.05, rewardMultiplier:1, clearCoins:40,
    description:$t('Curvas abertas, árvores iluminadas e um grande gancho ao redor do bosque central — o mapa mais simples para aprender as tropas.'),
    obstacles:[
      {x:320,y:280,r:34,type:'tree'},{x:80,y:110,r:26,type:'tree'},
      {x:610,y:340,r:28,type:'tree'},{x:860,y:40,r:22,type:'tree'}
    ],
    sky:['#122a3d','#0d1d1a'], ground:'#142b22', road:'#71675c', shoulder:'#34313a',
    // Um único gancho em U ao redor do bosque central — a rota mais simples das quatro.
    path:[{x:-40,y:200},{x:170,y:200},{x:170,y:400},{x:460,y:400},{x:460,y:150},{x:700,y:110},{x:960,y:170}]
  },
  ridge: {
    name:$t('Serra Felina'), rounds:20, startMoney:290, lives:18, hpMultiplier:1.08, speedMultiplier:1.12, rewardMultiplier:1.05, clearCoins:65,
    description:$t('Montanhas, neblina e uma estrada de montanha com duas curvas fechadas em ziguezague.'),
    obstacles:[
      {x:340,y:130,r:29,type:'pine'},{x:60,y:420,r:31,type:'rock'},
      {x:700,y:250,r:30,type:'pine'},{x:60,y:220,r:27,type:'rock'}
    ],
    sky:['#1b1930','#0d151d'], ground:'#1a271f', road:'#6a625c', shoulder:'#302e38',
    // Duas curvas fechadas em ziguezague, como uma estrada de montanha subindo a serra.
    path:[{x:-40,y:90},{x:160,y:90},{x:260,y:220},{x:150,y:340},{x:280,y:460},{x:470,y:460},{x:560,y:300},{x:430,y:170},{x:620,y:110},{x:820,y:200},{x:960,y:150}]
  },
  toll: {
    name:$t('Pedágio da Meia-Noite'), rounds:25, startMoney:320, lives:16, hpMultiplier:1.14, speedMultiplier:1.18, rewardMultiplier:1.10, clearCoins:90,
    description:$t('Cidade ao fundo, postes de luz e uma volta quase completa ao redor da praça do pedágio — o trecho mais pesado dos mapas Iniciantes.'),
    obstacles:[
      {x:600,y:40,r:26,type:'rock'},{x:80,y:430,r:31,type:'rock'},
      {x:750,y:300,r:26,type:'rock'},{x:780,y:150,r:27,type:'rock'}
    ],
    sky:['#080c1c','#111724'], ground:'#111a22', road:'#59616c', shoulder:'#292f38',
    // Entrada vertical pelo topo — única entre os quatro mapas — dando quase uma volta
    // completa ao redor da praça do pedágio antes da saída pela direita.
    path:[{x:300,y:-40},{x:300,y:120},{x:440,y:210},{x:440,y:340},{x:300,y:430},{x:160,y:360},{x:160,y:200},{x:280,y:110},{x:520,y:120},{x:640,y:250},{x:600,y:400},{x:960,y:430}]
  },
  meadow: {
    name:$t('Prado das Patinhas'), rounds:17, startMoney:275, lives:20, hpMultiplier:1.03, speedMultiplier:1.07, rewardMultiplier:1.01, clearCoins:50,
    description:$t('Pradaria aberta com curvas largas e poucos bloqueios. Introduz posicionamento em ambos os lados da rota sem apertar demais a economia.'),
    obstacles:[
      {x:120,y:110,r:24,type:'tree'},{x:350,y:390,r:24,type:'tree'},{x:630,y:120,r:22,type:'tree'},{x:800,y:410,r:22,type:'rock'}
    ],
    sky:['#17384a','#10271f'], ground:'#25452d', road:'#7b6f62', shoulder:'#3a3b3a',
    path:[{x:-40,y:310},{x:120,y:310},{x:210,y:210},{x:340,y:210},{x:420,y:330},{x:560,y:330},{x:650,y:220},{x:760,y:220},{x:960,y:300}]
  },
  creek: {
    name:$t('Riacho do Novelo'), rounds:19, startMoney:285, lives:19, hpMultiplier:1.06, speedMultiplier:1.10, rewardMultiplier:1.03, clearCoins:58,
    description:$t('Uma rota sinuosa acompanha um riacho. As curvas aumentam o tempo no alcance, mas pedras começam a criar pontos cegos importantes.'),
    obstacles:[
      {x:175,y:115,r:27,type:'rock'},{x:330,y:325,r:24,type:'tree'},{x:545,y:165,r:25,type:'rock'},{x:730,y:365,r:25,type:'tree'}
    ],
    sky:['#123547','#0d2524'], ground:'#173b34', road:'#69746f', shoulder:'#2c3b3b',
    path:[{x:-40,y:145},{x:130,y:145},{x:230,y:260},{x:150,y:390},{x:335,y:445},{x:460,y:335},{x:420,y:190},{x:610,y:125},{x:720,y:245},{x:835,y:390},{x:960,y:345}]
  },
  garden: {
    name:$t('Jardim das Lanternas'), rounds:23, startMoney:310, lives:17, hpMultiplier:1.11, speedMultiplier:1.15, rewardMultiplier:1.07, clearCoins:78,
    description:$t('O último treino antes dos mapas Médios: rota longa ao redor de jardins e lanternas, com vários bloqueios de visão próximos às melhores curvas.'),
    obstacles:[
      {x:280,y:245,r:30,type:'tree'},{x:470,y:245,r:33,type:'tree'},{x:650,y:260,r:30,type:'tree'},{x:820,y:115,r:22,type:'rock'}
    ],
    sky:['#271c3d','#101b2b'], ground:'#20342b', road:'#756b72', shoulder:'#353344',
    path:[{x:-40,y:410},{x:120,y:410},{x:180,y:280},{x:170,y:130},{x:370,y:95},{x:520,y:155},{x:540,y:350},{x:690,y:435},{x:825,y:350},{x:790,y:185},{x:960,y:120}]
  },
  canyon: {
    name:$t('Desfiladeiro Escaldante'), rounds:28, startMoney:340, lives:15, hpMultiplier:1.20, speedMultiplier:1.22, rewardMultiplier:1.15, clearCoins:115, enemyDensity:1.15,
    description:$t('Mapa mediano: rota bem mais longa e sinuosa entre as rochas, mais rodadas e mais balões por onda que os mapas iniciantes.'),
    obstacles:[
      {x:480,y:260,r:95,type:'rock'},
      {x:80,y:150,r:27,type:'rock'},{x:850,y:150,r:28,type:'rock'},
      {x:150,y:420,r:26,type:'rock'},{x:800,y:420,r:27,type:'rock'}
    ],
    sky:['#3a1f18','#1a0f0c'], ground:'#4a2f1f', road:'#8a7360', shoulder:'#3d2e26',
    // A rota dá uma volta quase completa ao redor da grande formação rochosa central
    // (o "quarteirão" do desfiladeiro) antes de seguir para a saída.
    path:[{x:-40,y:260},{x:150,y:260},{x:310,y:260},{x:360,y:140},{x:480,y:90},{x:600,y:140},{x:650,y:260},{x:600,y:380},{x:480,y:430},{x:360,y:380},{x:250,y:470},{x:960,y:470}]
  },
  harbor: {
    name:$t('Porto das Sardinhas'), rounds:27, startMoney:335, lives:15, hpMultiplier:1.18, speedMultiplier:1.20, rewardMultiplier:1.12, clearCoins:105, enemyDensity:1.10,
    description:$t('Cais estreitos e contêineres criam corredores de tiro. Mais balões por onda e uma rota que muda de direção várias vezes.'),
    obstacles:[
      {x:190,y:165,r:31,type:'rock'},{x:370,y:355,r:34,type:'rock'},{x:610,y:160,r:32,type:'rock'},{x:790,y:360,r:34,type:'rock'}
    ],
    sky:['#10283a','#081a28'], ground:'#182a31', road:'#66727b', shoulder:'#2d3942',
    path:[{x:-40,y:390},{x:145,y:390},{x:145,y:250},{x:300,y:250},{x:300,y:115},{x:500,y:115},{x:555,y:300},{x:700,y:300},{x:700,y:445},{x:840,y:445},{x:840,y:240},{x:960,y:240}]
  },
  ruins: {
    name:$t('Ruínas do Ronrom'), rounds:30, startMoney:350, lives:14, hpMultiplier:1.23, speedMultiplier:1.24, rewardMultiplier:1.16, clearCoins:125, enemyDensity:1.16,
    description:$t('Ruínas antigas dividem as melhores linhas de tiro. A rota faz um grande oito e exige coberturas que funcionem em mais de uma passagem.'),
    obstacles:[
      {x:300,y:150,r:44,type:'rock'},{x:300,y:370,r:44,type:'rock'},{x:585,y:260,r:56,type:'rock'},{x:810,y:120,r:28,type:'rock'}
    ],
    sky:['#302b24','#171a19'], ground:'#34372b', road:'#81786a', shoulder:'#414039',
    path:[{x:-40,y:250},{x:130,y:250},{x:230,y:120},{x:410,y:120},{x:500,y:260},{x:410,y:400},{x:220,y:400},{x:165,y:300},{x:420,y:260},{x:650,y:120},{x:805,y:210},{x:760,y:390},{x:960,y:430}]
  },
  factory: {
    name:$t('Fábrica de Brinquedos'), rounds:32, startMoney:360, lives:14, hpMultiplier:1.28, speedMultiplier:1.27, rewardMultiplier:1.18, clearCoins:140, enemyDensity:1.20,
    description:$t('Esteiras imaginárias, máquinas e curvas de 90°. É o mapa Mediano mais pesado e prepara o jogador para defender setores separados.'),
    obstacles:[
      {x:220,y:165,r:36,type:'rock'},{x:420,y:350,r:38,type:'rock'},{x:625,y:155,r:40,type:'rock'},{x:790,y:365,r:38,type:'rock'}
    ],
    sky:['#1c2630','#10161d'], ground:'#293038', road:'#6d7378', shoulder:'#373d44',
    path:[{x:-40,y:100},{x:160,y:100},{x:160,y:310},{x:330,y:310},{x:330,y:455},{x:535,y:455},{x:535,y:235},{x:705,y:235},{x:705,y:80},{x:855,y:80},{x:855,y:330},{x:960,y:330}]
  },
  fork: {
    name:$t('Vale Bifurcado'), rounds:24, startMoney:370, lives:14, hpMultiplier:1.26, speedMultiplier:1.26, rewardMultiplier:1.20, clearCoins:145, enemyDensity:1.20,
    description:$t('Mapa Difícil: duas trilhas separadas por uma cordilheira central, cada uma exigindo sua própria defesa. As 2 primeiras rodadas vêm só pela trilha de cima, as 2 seguintes só pela de baixo — a partir da rodada 5 as duas trilhas recebem balões ao mesmo tempo.'),
    obstacles:[
      {x:320,y:150,r:26,type:'tree'},{x:650,y:200,r:24,type:'tree'},
      {x:340,y:380,r:26,type:'rock'},{x:660,y:330,r:24,type:'rock'},
      {x:150,y:260,r:30,type:'rock'},{x:780,y:260,r:28,type:'tree'}
    ],
    sky:['#241a3a','#120c1f'], ground:'#221a30', road:'#877aa0', shoulder:'#372c4a',
    // Duas trilhas paralelas — uma alta, uma baixa — que nunca se cruzam.
    paths:[
      [{x:-40,y:120},{x:200,y:120},{x:320,y:70},{x:520,y:70},{x:650,y:130},{x:960,y:110}],
      [{x:-40,y:420},{x:200,y:420},{x:340,y:460},{x:540,y:460},{x:660,y:400},{x:960,y:430}]
    ]
  },
  storm: {
    name:$t('Ponte da Tempestade'), rounds:29, startMoney:350, lives:13, hpMultiplier:1.31, speedMultiplier:1.29, rewardMultiplier:1.18, clearCoins:155, enemyDensity:1.24,
    description:$t('Mapa Difícil: duas pontes longas atravessam a tempestade. As rotas pressionam lados opostos e os rochedos centrais reduzem as linhas de tiro cruzadas.'),
    obstacles:[
      {x:270,y:255,r:38,type:'rock'},{x:450,y:255,r:42,type:'rock'},{x:630,y:255,r:38,type:'rock'},{x:810,y:255,r:34,type:'rock'}
    ],
    sky:['#151d2f','#090e18'], ground:'#1d2930', road:'#66788c', shoulder:'#303d4c',
    paths:[
      [{x:-40,y:105},{x:165,y:105},{x:285,y:165},{x:455,y:105},{x:625,y:165},{x:790,y:105},{x:960,y:150}],
      [{x:-40,y:430},{x:165,y:430},{x:285,y:365},{x:455,y:430},{x:625,y:365},{x:790,y:430},{x:960,y:390}]
    ]
  },
  blind: {
    name:$t('Passagem Cega'), rounds:26, startMoney:300, lives:15, hpMultiplier:1.34, speedMultiplier:1.30, rewardMultiplier:0.90, clearCoins:160, enemyDensity:1.25,
    description:$t('Mapa Impossível: as mesmas duas trilhas paralelas do Vale Bifurcado, agora numa neblina espessa cheia de rochedos que bloqueiam a visão das torres — e com 10% menos salmões para trabalhar.'),
    obstacles:[
      {x:250,y:100,r:36,type:'rock'},{x:420,y:190,r:34,type:'pine'},{x:560,y:110,r:32,type:'rock'},
      {x:260,y:420,r:36,type:'rock'},{x:420,y:340,r:34,type:'pine'},{x:560,y:420,r:32,type:'rock'},
      {x:850,y:260,r:40,type:'rock'}
    ],
    sky:['#232a30','#11151a'], ground:'#252c31', road:'#5c6670', shoulder:'#2e363c',
    // As mesmas duas trilhas em espírito do Vale Bifurcado, com curvas mais fechadas —
    // a neblina e os rochedos grandes é que fazem o trabalho pesado de dificultar a visão.
    paths:[
      [{x:-40,y:100},{x:150,y:100},{x:250,y:180},{x:420,y:120},{x:560,y:190},{x:700,y:110},{x:960,y:140}],
      [{x:-40,y:430},{x:150,y:430},{x:260,y:350},{x:420,y:410},{x:560,y:340},{x:700,y:420},{x:960,y:390}]
    ]
  },
  church: {
    name:$t('Festa na Igreja'), rounds:31, startMoney:285, lives:11, hpMultiplier:1.42, speedMultiplier:1.34, rewardMultiplier:.92, clearCoins:190, enemyDensity:1.34,
    description:$t('Mapa Impossível: duas procissões entram por portas diferentes e se cruzam no centro da igreja. Os pilares bloqueiam a visão, mas gatinhos colocados sobre os bancos enxergam por cima deles.'),
    obstacles:[
      {x:275,y:145,r:31,type:'pillar'},{x:645,y:145,r:31,type:'pillar'},
      {x:275,y:375,r:31,type:'pillar'},{x:645,y:375,r:31,type:'pillar'},
      {x:125,y:95,r:25,type:'pillar'},{x:795,y:425,r:25,type:'pillar'}
    ],
    perches:[
      {x:70,y:130,w:145,h:34},{x:315,y:130,w:92,h:34},{x:513,y:130,w:92,h:34},{x:705,y:130,w:145,h:34},
      {x:70,y:356,w:145,h:34},{x:315,y:356,w:92,h:34},{x:513,y:356,w:92,h:34},{x:705,y:356,w:145,h:34}
    ],
    sky:['#24152f','#100c18'], ground:'#2a2030', road:'#9b7a67', shoulder:'#443444',
    paths:[
      [{x:-40,y:260},{x:175,y:260},{x:340,y:260},{x:460,y:260},{x:625,y:260},{x:790,y:260},{x:960,y:260}],
      [{x:460,y:-40},{x:460,y:105},{x:460,y:260},{x:460,y:415},{x:460,y:560}]
    ]
  }
};

// v0.6.6 — campo maior. Os mapas existentes foram desenhados originalmente em 920×520;
// a geometria é ampliada para 1100×620 sem alterar a lógica de posicionamento/linha de visão.
const MAP_DESIGN_W=920,MAP_DESIGN_H=520,MAP_CANVAS_W=1100,MAP_CANVAS_H=620;
const MAP_SCALE_X=MAP_CANVAS_W/MAP_DESIGN_W,MAP_SCALE_Y=MAP_CANVAS_H/MAP_DESIGN_H;
Object.values(maps).forEach(map=>{
  // Mapas de rota única usam `path`; mapas de duas rotas paralelas (Difíceis/Impossíveis)
  // usam `paths` (array de rotas) em vez disso — os dois formatos passam pelo mesmo scale.
  if(map.path)map.path=map.path.map(p=>({x:p.x*MAP_SCALE_X,y:p.y*MAP_SCALE_Y}));
  if(map.paths)map.paths=map.paths.map(onePath=>onePath.map(p=>({x:p.x*MAP_SCALE_X,y:p.y*MAP_SCALE_Y})));
  map.obstacles=(map.obstacles||[]).map(o=>({...o,x:o.x*MAP_SCALE_X,y:o.y*MAP_SCALE_Y,r:o.r*((MAP_SCALE_X+MAP_SCALE_Y)/2)}));
  map.perches=(map.perches||[]).map(p=>({...p,x:p.x*MAP_SCALE_X,y:p.y*MAP_SCALE_Y,w:p.w*MAP_SCALE_X,h:p.h*MAP_SCALE_Y}));
});

// Arena exclusiva do evento diário. Não entra nas categorias, estrelas ou progresso das fases.
const EVENT_ARENA_MAP={
  name:$t('Arena da Maré Blindada'),rounds:60,startMoney:350,lives:30,hpMultiplier:1.18,speedMultiplier:.92,rewardMultiplier:1.08,clearCoins:0,enemyDensity:1,
  description:$t('Uma arena costeira reservada para o chefe diário. O Almirante Espinha retorna mais forte nas rodadas 20, 40 e 60.'),
  sky:['#071b2d','#0c3440'],ground:'#123842',road:'#60777b',shoulder:'#1b4f58',
  obstacles:[{x:300,y:110,r:30,type:'rock'},{x:790,y:500,r:34,type:'rock'},{x:870,y:105,r:27,type:'tree'},{x:230,y:500,r:27,type:'tree'}],
  path:[{x:-45,y:305},{x:130,y:305},{x:210,y:170},{x:410,y:150},{x:500,y:300},{x:420,y:465},{x:690,y:480},{x:790,y:330},{x:700,y:165},{x:930,y:145},{x:1145,y:300}]
};

const ECLIPSE_ARENA_MAP={...EVENT_ARENA_MAP,name:'Arena do Eclipse',sky:['#15122c','#37294a'],ground:'#2c2941',road:'#766a80',shoulder:'#443c56'};
const MAP_CATEGORIES=[
  {id:'beginner',name:$t('Iniciantes'),icon:'🌱',maps:['grove','meadow','creek','ridge','garden','toll'],description:$t('6 mapas de aprendizado com pressão crescente: rotas simples no começo e mais obstáculos/economia apertada perto do final.')},
  {id:'medium',name:$t('Medianos'),icon:'🧭',maps:['harbor','canyon','ruins','factory'],description:$t('4 mapas com mais densidade, rotas longas, bloqueios de visão e decisões de posicionamento mais exigentes.')},
  {id:'hardmaps',name:$t('Difíceis'),icon:'🔥',maps:['fork','storm'],description:$t('2 mapas de duas rotas: a defesa precisa ser dividida e pouco espaço pode ser desperdiçado.')},
  {id:'impossible',name:$t('Impossíveis'),icon:'💀',maps:['blind','church'],description:$t('2 desafios máximos de duas rotas: neblina ou caminhos em cruz, visão bloqueada, pouca economia e inimigos mais fortes.')}
];

const mapArtUrl=id=>`assets/maps/${id}.webp`;
const mapPreviewArt=id=>`<img class="map-preview-image" src="${mapArtUrl(id)}" alt="" decoding="async" width="1320" height="744">${maps[id]?Visuals.routePreview(maps[id],$t('Trajeto dos balões')):''}`;
const catArtUrl=id=>`assets/gatinhos/${id}.${id==='pilot'?'svg':'webp'}`;
const artImages=new Map();
function loadArt(url){
  if(!artImages.has(url)){
    const image=new Image();
    image.src=url;
    artImages.set(url,image);
  }
  return artImages.get(url);
}
function drawCatArt(ctx,id,x,y,size){
  const image=loadArt(catArtUrl(id));
  if(!image.complete||!image.naturalWidth)return false;
  ctx.drawImage(image,x,y,size,size);
  return true;
}
function catPortrait(id,icon){
  return `<span class="cat-portrait" data-cat-art="${id}" aria-hidden="true"><span>${icon}</span><img src="${catArtUrl(id)}" alt="" decoding="async"></span>`;
}
function catSkinArt(id){
  return id==='wizard'&&profile.equippedSkins?.wizard==='elvenMage'?'elven-wizard':id;
}

document.addEventListener('load',event=>{
  const image=event.target;
  const parent=image.parentElement;
  if(parent&&(parent.classList.contains('cat-portrait')||image.classList?.contains('map-preview-image')))parent.classList.add('has-art');
},true);

const SECRET_TOWER_RULES={
  boomerang:'beginner',
  alchemist:'medium',
  chronomancer:'hardmaps',
  demonking:'impossible'
};
function categoryMasteredForProfile(p,categoryId){
  const category=MAP_CATEGORIES.find(c=>c.id===categoryId);if(!category)return false;
  return category.maps.every(mapId=>difficultyOrder.every(d=>Boolean(p.maps?.[mapId]?.cleared?.[d])));
}

// Sistema de camadas ao estilo Bloons: cada balão tem uma "cor" (1 a 6) que indica
// quantos tiros de dano-base ele aguenta. A vida real do balão pode passar de 6
// (elite/blindado/dificuldade), mas visualmente ele nunca passa da cor Preta (a última).
const TIERS=[
  {name:$t('Vermelho'), color:'#ff5b5b', ring:'#ffb3b3'},
  {name:$t('Azul'),      color:'#3fa9f5', ring:'#bfe3ff'},
  {name:$t('Verde'),     color:'#3fd47a', ring:'#b8f5d0'},
  {name:$t('Amarelo'),   color:'#ffd93f', ring:'#fff0b3'},
  {name:$t('Rosa'),      color:'#ff7fd1', ring:'#ffd6f0'},
  {name:$t('Preto'),     color:'#33323d', ring:'#8f8fa8'}
];
function tierIndex(hp){return Math.max(0,Math.min(TIERS.length-1,Math.ceil(hp)-1));}
function tierOf(hp){return TIERS[tierIndex(hp)];}

// New campaigns use the map category. Version 0 preserves checkpoint round limits.
function mapRounds(mapId,diffId,version=1){
  if(version>=1)return Expansion.rounds[mapCategoryForMap(mapId).id];
  const map=maps[mapId]||maps.grove,diff=difficulties[diffId]||difficulties.normal;
  return Math.max(8,map.rounds+(diff.roundsDelta||0));
}

const types = {
  pilot:{name:$t('Gato Astro'),icon:'🚀',role:$t('Patrulha aérea / 3 caminhos'),special:$t('Uma nave tripulada patrulha o mapa com tiros leves e rápidos. A plataforma marca sua posição de seleção. Resgate Orbital devolve balões comuns à entrada; chefes são imunes.'),cost:360,unlockLevel:7,limit:2,range:170,globalRange:true,rate:.18,damage:.65,color:'#88d8ee',fur:'#d3a46f',accent:'#98e1e8',shot:'pilot'},
  dart:   {name:$t('Gatinho Dardo'), icon:'🐱', role:$t('Versátil / 3 caminhos'), special:$t('Possui árvore própria de upgrades: Arqueiro, Lanceiro de Fogo ou Suporte. Pode usar até 2 caminhos; um chega ao T5 e o secundário ao T3.'), cost:70, unlockLevel:1, range:116, rate:.56, damage:1.55, color:'#f3bf67', fur:'#d8a56f', accent:'#f3bf67', shot:'dart'},
  frost:  {name:$t('Gato Gelinho'), icon:'❄️', role:$t('Controle em área'), special:$t('FULL AOE: a cada ataque acerta e reduz a velocidade de todos os alvos válidos dentro do alcance.'), cost:95, unlockLevel:1, range:104, rate:.94, damage:.84, slow:2.0, fullAoe:true, color:'#70caea', fur:'#ffffff', accent:'#70caea', shot:'snow'},
  burst:  {name:$t('Gato Bombinha'), icon:'💥', role:$t('Blindagem + área / 3 caminhos'), special:$t('Sempre quebra blindagem (incluindo pesados e camuflados-revelados) e causa dano em área. Possui árvore própria: Barril Reforçado, Fragmentação ou Nuvem Tóxica. Pode usar até 2 caminhos; um chega ao T5 e o secundário ao T3.'), cost:140, unlockLevel:1, range:138, rate:1.12, damage:3.10, splash:58, color:'#ff7180', fur:'#6f6265', accent:'#ff7180', shot:'bomb', breaksArmor:true},
  laser:  {name:$t('Gato Laser'), icon:'🔴', role:$t('Ataque muito rápido / 3 caminhos'), special:$t('Alta cadência para limpar grupos de balões comuns. Possui árvore própria: Foco de Precisão, Superaquecimento ou Grade de Plasma. Pode usar até 2 caminhos; um chega ao T5 e o secundário ao T3.'), cost:175, unlockLevel:2, range:165, rate:.20, damage:.88, color:'#ff5d6c', fur:'#c99b78', accent:'#ff5d6c', shot:'laser'},
  ninja:  {name:$t('Gato Ninja'), icon:'🥷', role:$t('Dano explosivo / 3 caminhos'), special:$t('Ataques rápidos com alto dano por alvo. Possui árvore própria: Lâminas Afiadas, Kunai Envenenado ou Sombra Assassina. Pode usar até 2 caminhos; um chega ao T5 e o secundário ao T3.'), cost:210, unlockLevel:4, range:112, rate:.34, damage:2.85, color:'#b58cff', fur:'#3d3b47', accent:'#b58cff', shot:'shuriken'},
  wizard: {name:$t('Gato Mago'), icon:'✨', role:$t('Magia em área / 3 caminhos'), special:$t('Projéteis mágicos com splash e controle leve. Possui árvore própria: Arcano Amplificado, Chamas Arcanas ou Runas de Fraqueza. Pode usar até 2 caminhos; um chega ao T5 e o secundário ao T3.'), cost:260, unlockLevel:6, range:154, rate:.92, damage:3.20, slow:.75, splash:72, color:'#c9adff', fur:'#8e78ae', accent:'#c9adff', shot:'magic'},
  electric:{name:$t('Gato Volts'), icon:'⚡', role:$t('Dano em cadeia / 3 caminhos'), special:$t('O raio salta entre até 4 alvos próximos. Possui árvore própria: Sobrecarga, Corrente Ampliada ou Tempestade Estática. Pode usar até 2 caminhos; um chega ao T5 e o secundário ao T3.'), cost:235, unlockLevel:3, range:150, rate:.82, damage:2.15, chainTargets:4, chainRadius:96, color:'#ffe66d', fur:'#c4ab72', accent:'#ffe66d', shot:'electric'},
  vine:   {name:$t('Gato Cipó'), icon:'🌿', role:$t('Controle pesado'), special:$t('Imobiliza inimigos comuns e reduz em 35% a velocidade de bosses e mini-bosses. Raízes Profundas chega a 60%; a lentidão não se soma entre Cipós.'), cost:225, unlockLevel:5, range:145, rate:6, minRate:4, damage:0, rootHold:true, rootDuration:2, rootCount:3, bossSlowFactor:.65, color:'#69d17d', fur:'#98775d', accent:'#69d17d', shot:'vine'},
  salmon: {name:$t('Gato Pescador de Salmão'), icon:'🎣', role:$t('Farm / economia'), special:$t('Não ataca. A cada rodada concluída, pesca salmões para a partida. Upgrades aumentam a renda.'), cost:180, unlockLevel:2, range:0, rate:0, damage:0, farm:true, farmIncome:18, color:'#ff9b73', fur:'#c58b66', accent:'#72c6dd', shot:'salmon'},
  litter: {name:$t('Caixinha de Areia'),icon:'🧺',role:$t('Suporte global / 3 caminhos'),special:$t('Unidade de suporte com limite global de 1. Pode universalizar ataques, ampliar velocidade/range ou aumentar salmões de estouros e fazendas.'),cost:450,unlockLevel:1,limit:1,range:0,rate:0,damage:0,supportOnly:true,color:'#d9b87a',fur:'#d9b87a',accent:'#7de2d3',shot:'litter'},
  sniper: {name:$t('Gato Sniper'), icon:'🎯', role:$t('Especialista / 3 caminhos'), special:$t('Possui árvore própria: Atirador de Elite, Caçador ou Observador. O Sniper sempre enxerga Camo para si; revelar Camo para TODA a defesa passa a ser função do caminho Observador.'), cost:320, unlockLevel:1, range:285, rate:1.72, damage:9.40, globalRange:true, color:'#8fe7a8', fur:'#a79072', accent:'#8fe7a8', shot:'sniper', detectsCamo:true},
  boomerang:{name:$t('Gato Bumerangue'),icon:'🪃',role:$t('Perfuração / retorno'),special:$t('Gatinho secreto. O bumerangue atravessa vários inimigos e volta causando um segundo impacto. Quanto mais evoluído, mais alvos alcança e mais forte fica o retorno.'),cost:285,unlockLevel:1,secret:true,range:158,rate:.78,damage:4.15,color:'#e6a95d',fur:'#b77849',accent:'#f3c168',shot:'boomerang',boomerangTargets:3,returnMultiplier:.58},
  alchemist:{name:$t('Gato Alquimista'),icon:'🧪',role:$t('Combos / dano contínuo'),special:$t('Gatinho secreto. Alterna Veneno → Fraqueza → Explosão no mesmo alvo. No terceiro estágio detona uma área e reinicia o ciclo.'),cost:345,unlockLevel:1,secret:true,range:154,rate:1.02,damage:3.35,splash:58,color:'#8be07b',fur:'#806aa2',accent:'#b7ff75',shot:'alchemist',alchemyPoison:.65,alchemyMark:.14,alchemyExplosion:1.45},
  chronomancer:{name:$t('Gato Cronomante'),icon:'⏳',role:$t('Controle temporal'),special:$t('Gatinho secreto. Marca o inimigo no tempo e, após alguns segundos, o devolve à posição em que estava. Chefões sofrem um retorno reduzido.'),cost:515,unlockLevel:1,secret:true,range:176,rate:1.18,damage:5.10,slow:1.3,color:'#7fd8ff',fur:'#5d638c',accent:'#b7ecff',shot:'chronomancer',temporalDelay:3.2,slowFactor:.72},
  demonking:{name:$t('Gatinho Rei Demônio'),icon:'👑',role:$t('Área / Medo / Invocação'),special:$t('Secreto do modo Impossível. Dispara Fogo Sombrio em área; sua aura causa Medo periodicamente, recua inimigos e aumenta o dano que recebem. Inimigos que morrem amedrontados renascem como Balões Sombrios aliados.'),cost:650,unlockLevel:1,secret:true,limit:1,range:168,rate:1.05,damage:6.20,splash:78,color:'#a64dff',fur:'#211b2b',accent:'#d45cff',shot:'demonking',burn:{damage:1.15,interval:1,ticks:4},fearInterval:11,fearRadius:158,fearBack:52,fearVuln:.15,fearDuration:5,shadowCap:8,shadowDamageMult:1},
  celestial:{name:$t('Gato Celestial'),icon:'🛸',role:$t('Drones / suporte ofensivo'),special:$t('Gatinho Exclusivo da Roleta Celestial. Ele não ataca diretamente: comanda drones que perseguem os balões. A cada 2 upgrades em um caminho ganha +1 drone. Caminhos: Ataque Orbital, Bombardeio e Purificação.'),cost:420,unlockLevel:1,exclusive:true,range:158,rate:1.05,damage:2.5,splash:0,color:'#8fdcff',fur:'#eef5ff',accent:'#9ee7ff',shot:'celestial',droneSpeed:520,droneCount:1},
  mister:{name:$t('Gatinho Mister'),icon:'🎮',role:$t('Gamer / dano simbólico'),special:$t('Gatinho secreto. Custa 999, dá 1 de dano com alcance minúsculo e, depois de 30 segundos em campo, larga a defesa para jogar Minecraft.'),cost:999,fixedCost:true,unlockLevel:1,secret:true,limit:1,range:5,rate:1,damage:1,color:'#59c94b',fur:'#b08a63',accent:'#59c94b',shot:'dart'},
};

const HEROES = {
  king:{
    name:$t('Rei Bigodes'), icon:'👑', role:$t('Comandante / suporte'), cost:500, color:'#f2cf62', fur:'#d9a873', accent:'#f2cf62',
    range:145, rate:.92, damage:2.60, auraRange:172,
    passive:$t('Comando Real: gatinhos dentro da aura recebem +10% Range e +10% velocidade de ataque.'),
    skill:{name:$t('Ordem Real'),icon:'📯',cooldown:28,description:$t('Por 8s, gatinhos dentro da aura recebem +25% dano e +25% velocidade de ataque.')},
    ultimate:{name:$t('Decreto da Coroa'),icon:'👑',cooldown:55,description:$t('Por 10s, TODA a defesa recebe +20% dano, +20% Range e +20% velocidade de ataque.')}
  },
  warrior:{
    name:$t('Miaurício'), icon:'⚔️', role:$t('Guerreiro / dano'), cost:450, color:'#ff8b63', fur:'#b36f52', accent:'#ffcf8a',
    range:112, rate:.58, damage:4.40,
    passive:$t('Instinto de Execução: ataques causam 2,5× dano em inimigos comuns abaixo de 12% da vida.'),
    skill:{name:$t('Golpe Heroico'),icon:'🗡️',cooldown:22,description:$t('Ataca o inimigo mais forte no alcance causando 5× o dano atual.')},
    ultimate:{name:$t('Mil Cortes'),icon:'⚔️',cooldown:48,description:$t('Quatro cortes em todos os inimigos no alcance, cada um causando 125% do dano atual.')}
  },
  luna:{
    name:'Luna', icon:'🌙', role:$t('Feiticeira / controle'), cost:525, color:'#b58cff', fur:'#73628f', accent:'#d7c2ff',
    range:178, rate:1.02, damage:2.15, detectsCamo:true,
    passive:$t('Maldição Lunar: cada ataque desacelera o alvo e o deixa 10% mais vulnerável por alguns segundos.'),
    skill:{name:$t('Passo Lunar'),icon:'🌙',cooldown:25,description:$t('Empurra até 3 inimigos fortes no alcance para trás na rota.')},
    ultimate:{name:$t('Eclipse Total'),icon:'🌑',cooldown:52,description:$t('Por 8s, todos os inimigos ficam extremamente lentos e recebem +25% de dano de toda a defesa.')}
  },
  merchant:{
    name:$t('Dom Salmão'), icon:'🐟', role:$t('Mercador / economia'), cost:400, color:'#ffcf8a', fur:'#c58b66', accent:'#72c6dd',
    range:0, rate:0, damage:0, auraRange:185, farm:true,
    passive:$t('Mercado de Peixes: Pescadores próximos recebem +20% de renda e Dom Salmão gera salmões ao fim de cada rodada.'),
    skill:{name:$t('Barganha Real'),icon:'🤝',cooldown:35,description:$t('Gera salmões instantaneamente para a partida.')},
    ultimate:{name:$t('Tesouro Real'),icon:'💎',cooldown:65,description:$t('Gera um grande tesouro e dobra a renda dos Pescadores nas próximas 2 rodadas concluídas.')}
  }
};

// v0.27.0 — Playtest & Balance. Inclui painel F8 para medir a partida sem alterar o balanceamento.
// v0.26.0 — Sinergias dos Gatinhos. A sinergia só existe enquanto TODOS os participantes
// necessários estão realmente em campo. O objetivo é criar interações de comportamento,
// não apenas empilhar bônus numéricos genéricos.
const SYNERGIES={
  frozenCircuit:{icon:'❄️⚡',name:$t('Tempestade Congelante'),towers:['frost','electric'],description:$t('Volts atingindo inimigos desacelerados pelo Gelinho descarrega uma explosão elétrica gelada em área.')},
  silentHunt:{icon:'🎯🥷',name:$t('Caçada Silenciosa'),towers:['sniper','ninja'],description:$t('Ninja causa +50% de dano em alvos que estejam marcados especificamente por um Sniper.')},
  improvisedArtillery:{icon:'🐱💥',name:$t('Artilharia Improvisada'),towers:['dart','burst'],description:$t('Bombinha deixa pólvora nos alvos; o próximo acerto de Dardo consome a pólvora e espalha estilhaços ao redor.')},
  enchantedForest:{icon:'🌿✨',name:$t('Floresta Encantada'),towers:['vine','wizard'],description:$t('Magias lançadas contra inimigos presos pelo Cipó florescem em uma explosão arcana ao redor do alvo.')},
  fishMarket:{icon:'🎣🐟',name:$t('Mercado de Peixes'),towers:['salmon'],hero:'merchant',description:$t('A cada 5 rodadas concluídas, Pescadores + Dom Salmão realizam um Festival do Salmão e ganham +35% de renda naquele pagamento.')},
  plasmaCatalyst:{icon:'🔴🧪',name:$t('Catalisador de Plasma'),towers:['laser','alchemist'],description:$t('Quatro acertos de Laser em um alvo preparado pelo Alquimista detonam uma reação química em área.')},
  arcaneParadox:{icon:'✨⏳',name:$t('Paradoxo Arcano'),towers:['wizard','chronomancer'],description:$t('Magias acumulam energia em alvos marcados no tempo; quando o rewind acontece, a energia explode no ponto de retorno.')},
  glacialReturn:{icon:'🪃❄️',name:$t('Retorno Glacial'),towers:['boomerang','frost'],description:$t('A volta do Bumerangue causa +35% de dano em inimigos desacelerados e reforça a lentidão por um instante.')}
};

function heroPrice(heroId,mapId){
  const hero=HEROES[heroId]||HEROES.king;
  return Math.max(1,Math.round(hero.cost*towerPriceMultiplier(mapId)));
}

const DART_MAX_TIER = 5;
const DART_SECONDARY_MAX = 3;
// v0.13.0 — preço-base dos gatinhos varia pelo TIER DO MAPA.
// Iniciantes -10%, Medianos = preço normal, Difíceis +10%, Impossíveis +20%.
// A dificuldade escolhida dentro do mapa (Fácil/Normal/Difícil) continua afetando ondas/economia,
// mas NÃO duplica este multiplicador.
const TOWER_PRICE_BY_CATEGORY = {beginner:.90, medium:1.00, hardmaps:1.10, impossible:1.20};

function mapCategoryForMap(mapId){
  return MAP_CATEGORIES.find(c=>c.maps.includes(mapId))||MAP_CATEGORIES[0];
}
function towerPriceMultiplier(mapId){
  const category=mapCategoryForMap(mapId);
  return TOWER_PRICE_BY_CATEGORY[category.id]||1;
}
function towerPrice(typeId,mapId){
  const base=types[typeId];
  if(!base)return 0;
  if(base.fixedCost)return base.cost;
  return Math.max(1,Math.round(base.cost*towerPriceMultiplier(mapId)*GLOBAL_TOWER_PRICE_MULTIPLIER));
}
function towerPriceDeltaLabel(mapId){
  const pct=Math.round((towerPriceMultiplier(mapId)-1)*100);
  return pct===0?$t('preço normal'):$T`${pct>0?'+':''}${pct}% no preço`;
}

const DART_PATHS = [
  {
    id:'bow', icon:'🏹', name:$t('Arqueiro'), color:'#f3bf67',
    tiers:[
      {name:$t('Bandana de Caça'), cost:45, description:$t('+dano e +alcance. O Dardo recebe uma bandana.')},
      {name:$t('Arco Felino'), cost:85, description:$t('Troca o dardo por arco. Ataca mais rápido e a flecha salta em cadeia; dano-base 2.')},
      {name:$t('Flecha Reforçada'), cost:145, description:$t('+alcance e +1 de dano (3 de dano-base no arco).')},
      {name:$t('Flechas Gêmeas'), cost:260, description:$t('Dispara 2 flechas por ataque.')},
      {name:$t('Mestre Arqueiro'), cost:430, description:$t('+velocidade de ataque e +alcance.')}
    ]
  },
  {
    id:'spear', icon:'🔥', name:$t('Lanceiro'), color:'#ff8b63',
    tiers:[
      {name:$t('Olhos de Caçador'), cost:40, description:$t('+alcance.')},
      {name:$t('Visão Camuflada'), cost:80, description:$t('Passa a enxergar Camo e recebe mais alcance.')},
      {name:$t('Lança Pesada'), cost:165, description:$t('Usa uma lança: 4 de dano bruto na cadência do Dardo normal.')},
      {name:$t('Lança Brutal'), cost:285, description:$t('+2 de dano e +alcance (6 de dano-base).')},
      {name:$t('Lança de Fogo'), cost:465, description:$t('6 de dano + Burn: 1 de dano a cada 2s por 4 ticks.')}
    ]
  },
  {
    id:'support', icon:'🐟', name:$t('Suporte'), color:'#6fd7a1',
    tiers:[
      {name:$t('Comando Felino'), cost:55, description:$t('+alcance próprio e +10% de dano aos gatinhos próximos.')},
      {name:$t('Salmão Extra'), cost:100, description:$t('+15% na renda dos Pescadores de Salmão próximos.')},
      {name:$t('Olho de Equipe'), cost:175, description:$t('+10% de alcance aos gatinhos próximos.')},
      {name:$t('Ritmo de Batalha'), cost:315, description:$t('+10% de velocidade de ataque aos gatinhos próximos.')},
      {name:$t('Banquete da Tropa'), cost:520, description:$t('Salmão sobe para +30%; dano/range/velocidade passam a +15%.')}
    ]
  }
];

const SNIPER_MAX_TIER = 5;
const SNIPER_SECONDARY_MAX = 3;
const SNIPER_PATHS = [
  {
    id:'elite', icon:'🎯', name:$t('Atirador de Elite'), color:'#ffd36b',
    tiers:[
      {name:$t('Munição Magnum'), cost:130, description:$t('+3 de dano bruto por disparo.')},
      {name:$t('Projétil Perfurante'), cost:220, description:$t('+3 de dano e o tiro atravessa até 2 inimigos.')},
      {name:$t('Mira Crítica'), cost:360, description:$t('20% de crítico (2× dano) e perfuração sobe para 3 alvos.')},
      {name:$t('Canhão de Precisão'), cost:620, description:$t('+6 de dano, 30% de crítico (2,5×) e atravessa até 4 alvos.')},
      {name:$t('Atirador Supremo'), cost:980, description:$t('+8 de dano, +20% velocidade, 40% de crítico (3×) e atravessa até 6 alvos.')}
    ]
  },
  {
    id:'hunter', icon:'🥷', name:$t('Caçador'), color:'#c58cff',
    tiers:[
      {name:$t('Olhos na Sombra'), cost:115, description:$t('+35% de dano contra Camo e inimigos especiais.')},
      {name:$t('Caça de Elite'), cost:210, description:$t('+50% contra especiais e +15% contra Boss.')},
      {name:$t('Marca do Caçador'), cost:390, description:$t('Cada acerto marca o alvo por 6s: ele recebe +15% de dano de TODA a defesa.')},
      {name:$t('Munição Anti-Couraça'), cost:680, description:$t('Passa a quebrar blindagem; +75% contra especiais, +30% contra Boss e marca +25%.')},
      {name:$t('Predador de Chefões'), cost:1080, description:$t('+100% contra especiais, +75% contra Boss e marca +35% por 8s.')}
    ]
  },
  {
    id:'observer', icon:'🛰️', name:$t('Observador'), color:'#70caea',
    tiers:[
      {name:$t('Telêmetro Global'), cost:120, description:$t('Todos os gatinhos recebem +5% de range.')},
      {name:$t('Radar de Camuflagem'), cost:230, description:$t('Camo avistado pelo Sniper fica revelado para TODA a defesa.')},
      {name:$t('Coordenadas Precisas'), cost:410, description:$t('Buff global sobe para +10% range e +5% dano de precisão.')},
      {name:$t('Designador de Alvos'), cost:720, description:$t('Acertos marcam o alvo por 5s (+15% dano recebido) e precisão global sobe para +7% dano.')},
      {name:$t('Comando Aéreo'), cost:1180, description:$t('+15% range, +10% dano global e chama um avião a cada 2 rodadas OU 25s de combate para bombardear o inimigo mais forte.')}
    ]
  }
];

const FROST_MAX_TIER = 5;
const FROST_SECONDARY_MAX = 3;
const FROST_PATHS = [
  {
    id:'blizzard', icon:'🌨️', name:$t('Nevasca'), color:'#eaf7ff',
    tiers:[
      {name:$t('Rajada Gelada'), cost:50, description:$t('+dano em cada ataque (o Gelinho continua acertando todos os alvos válidos no alcance).')},
      {name:$t('Nevasca Intensa'), cost:95, description:$t('+dano e +alcance.')},
      {name:$t('Explosão de Gelo'), cost:160, description:$t('+dano; inimigos que já estavam lentos recebem +25% de dano deste ataque.')},
      {name:'Avalanche', cost:280, description:$t('+dano considerável e cadência mais rápida.')},
      {name:$t('Nevasca Absoluta'), cost:460, description:$t('Dano no máximo; um alvo já lento é congelado quase por completo por 1s a cada acerto.')}
    ]
  },
  {
    id:'gale', icon:'💨', name:$t('Ventania Ártica'), color:'#c9f0ff',
    tiers:[
      {name:$t('Correntes de Vento'), cost:45, description:$t('+alcance.')},
      {name:$t('Rajada Contínua'), cost:85, description:$t('Ataca mais rápido.')},
      {name:$t('Vórtice Gélido'), cost:150, description:$t('+alcance; cada alvo atingido fica marcado (+12% de dano recebido de TODA a defesa por alguns segundos).')},
      {name:$t('Ventania Total'), cost:265, description:$t('+alcance considerável e mais velocidade de ataque.')},
      {name:$t('Olho da Tempestade'), cost:440, description:$t('Alcance cobre praticamente o mapa inteiro e a marca sobe para +20% de dano.')}
    ]
  },
  {
    id:'heart', icon:'🧊', name:$t('Coração Glacial'), color:'#8fd9ef',
    tiers:[
      {name:$t('Gelo Espesso'), cost:45, description:$t('A lentidão dura mais tempo.')},
      {name:$t('Frio Penetrante'), cost:85, description:$t('A lentidão fica mais forte (o inimigo anda mais devagar do que antes).')},
      {name:$t('Núcleo Congelante'), cost:150, description:$t('Lentidão ainda mais forte e mais duradoura.')},
      {name:$t('Estase'), cost:265, description:$t('Inimigos atingidos ficam quase parados enquanto durar o efeito.')},
      {name:$t('Pulso Glacial'), cost:440, description:$t('Cada acerto imobiliza quase por completo — a linha de frente praticamente para.')}
    ]
  }
];

const VINE_MAX_TIER = 5;
const VINE_SECONDARY_MAX = 3;
const VINE_PATHS = [
  {
    id:'roots', icon:'🌱', name:$t('Raízes Profundas'), color:'#8fd69a',
    tiers:[
      {name:$t('Raízes Longas'), cost:70, description:$t('A prisão dura mais tempo.')},
      {name:$t('Enraizamento Amplo'), cost:130, description:$t('Prende +1 alvo por vez. Bosses e mini-bosses recebem lentidão, nunca prisão.')},
      {name:$t('Garras da Selva'), cost:220, description:$t('+duração da prisão e recarrega mais rápido.')},
      {name:$t('Floresta Prendedora'), cost:380, description:$t('Prende ainda mais inimigos comuns de uma vez e +duração.')},
      {name:$t('Domínio da Selva'), cost:600, description:$t('Prende um grupo bem maior, por mais tempo, com a recarga mais curta possível.')}
    ]
  },
  {
    id:'thorns', icon:'☠️', name:$t('Espinhos Venenosos'), color:'#8bd15a',
    tiers:[
      {name:$t('Espinhos'), cost:70, description:$t('Quem fica preso sofre um veneno leve enquanto dura a prisão.')},
      {name:$t('Seiva Tóxica'), cost:130, description:$t('+dano do veneno.')},
      {name:$t('Toxina Concentrada'), cost:220, description:$t('O veneno tica mais vezes e mais rápido.')},
      {name:$t('Praga Verde'), cost:380, description:$t('+dano do veneno bem mais forte.')},
      {name:$t('Floração Mortal'), cost:600, description:$t('Veneno no auge: dano máximo, tica muitas vezes enquanto o inimigo estiver preso.')}
    ]
  },
  {
    id:'wild', icon:'🥀', name:$t('Vinha Selvagem'), color:'#c9a6ff',
    tiers:[
      {name:$t('Vinhas Fracas'), cost:70, description:$t('Quem fica preso recebe +dano de TODA a defesa por alguns segundos.')},
      {name:$t('Amarras Sufocantes'), cost:130, description:$t('+dano recebido enquanto marcado.')},
      {name:$t('Estrangulamento'), cost:220, description:$t('+dano recebido e a marca dura mais.')},
      {name:$t('Vinha Predatória'), cost:380, description:$t('+dano recebido bem mais alto e marca ainda mais duradoura.')},
      {name:$t('Fúria da Selva'), cost:600, description:$t('Quem é preso pelo Cipó fica extremamente vulnerável ao resto da defesa.')}
    ]
  }
];

const BURST_MAX_TIER = 5;
const BURST_SECONDARY_MAX = 3;
const BURST_PATHS = [
  {
    id:'barrels', icon:'💣', name:$t('Barril Reforçado'), color:'#ffb26b',
    tiers:[
      {name:$t('Barril Reforçado'), cost:60, description:$t('+dano e +raio da explosão.')},
      {name:$t('Carga Dupla'), cost:115, description:$t('+dano e +raio da explosão, de novo.')},
      {name:$t('Casco de Aço'), cost:195, description:$t('+raio da explosão e recarrega mais rápido.')},
      {name:$t('Bomba Sísmica'), cost:340, description:$t('+dano considerável, +raio da explosão e ainda mais rápido para recarregar.')},
      {name:$t('Barril Colossal'), cost:560, description:$t('Explosão no tamanho e dano máximos, com a recarga mais rápida do caminho.')}
    ]
  },
  {
    id:'frag', icon:'🔥', name:$t('Fragmentação'), color:'#ff5f4d',
    tiers:[
      {name:$t('Estilhaços em Chamas'), cost:60, description:$t('Quem é atingido pega fogo e sofre dano contínuo leve; recarrega um pouco mais rápido.')},
      {name:$t('Napalm Leve'), cost:115, description:$t('+dano do fogo.')},
      {name:$t('Barril Incendiário'), cost:195, description:$t('+dano do fogo, tica mais vezes e recarrega mais rápido.')},
      {name:$t('Inferno Compacto'), cost:340, description:$t('+dano do fogo bem mais forte e recarrega ainda mais rápido.')},
      {name:$t('Chuva de Estilhaços'), cost:560, description:$t('Fogo no auge: dano alto, tica muitas vezes, além de +dano no impacto direto.')}
    ]
  },
  {
    id:'toxic', icon:'☣️', name:$t('Nuvem Tóxica'), color:'#b6e66a',
    tiers:[
      {name:$t('Gás Lacrimogêneo'), cost:60, description:$t('O impacto direto deixa o alvo mais lento por um tempo.')},
      {name:$t('Névoa Corrosiva'), cost:115, description:$t('O alvo atingido fica marcado e recebe mais dano de TODA a defesa por alguns segundos.')},
      {name:$t('Gás Mostarda'), cost:195, description:$t('A lentidão fica bem mais forte e dura mais.')},
      {name:$t('Nuvem Densa'), cost:340, description:$t('Lentidão e marca mais fortes e mais duradouras.')},
      {name:$t('Zona Morta'), cost:560, description:$t('O alvo atingido quase para no lugar e fica extremamente vulnerável ao resto da defesa.')}
    ]
  }
];

const NINJA_MAX_TIER = 5;
const NINJA_SECONDARY_MAX = 3;
const NINJA_PATHS = [
  {
    id:'blades', icon:'🗡️', name:$t('Lâminas Afiadas'), color:'#dcdcec',
    tiers:[
      {name:$t('Lâminas Afiadas'), cost:70, description:$t('Ataques mais rápidos e um pouco mais de dano.')},
      {name:$t('Kit de Arremesso'), cost:130, description:$t('+dano e +alcance.')},
      {name:$t('Reflexos de Sombra'), cost:225, description:$t('+dano e ainda mais velocidade de ataque.')},
      {name:$t('Fúria Silenciosa'), cost:440, description:$t('+dano considerável, +alcance e mais velocidade de ataque.')},
      {name:$t('Tempestade de Lâminas'), cost:700, description:$t('Dano e velocidade de ataque no máximo — praticamente uma chuva de shurikens.')}
    ]
  },
  {
    id:'poison', icon:'🧪', name:$t('Kunai Envenenado'), color:'#8fd15a',
    tiers:[
      {name:$t('Kunai Envenenado'), cost:70, description:$t('O alvo atingido diretamente sofre veneno leve.')},
      {name:$t('Veneno Reforçado'), cost:130, description:$t('+dano do veneno.')},
      {name:$t('Lâminas Corrosivas'), cost:225, description:$t('+dano do veneno, tica mais vezes e mais rápido; recarrega um pouco mais rápido.')},
      {name:$t('Toxina Mortal'), cost:390, description:$t('+dano do veneno bem mais forte.')},
      {name:$t('Veneno Ancestral'), cost:620, description:$t('Veneno no auge, tica muitas vezes, além de +dano no impacto direto.')}
    ]
  },
  {
    id:'shadow', icon:'🌑', name:$t('Sombra Assassina'), color:'#8a7fae',
    tiers:[
      {name:$t('Olhos na Escuridão'), cost:70, description:$t('O Ninja passa a enxergar inimigos Camuflados.')},
      {name:$t('Golpe Certeiro'), cost:130, description:$t('+dano contra inimigos especiais (Camuflado, Blindado, Rápido, Regenerador, Elite).')},
      {name:$t('Marca da Sombra'), cost:225, description:$t('Cada acerto marca o alvo por alguns segundos: ele recebe mais dano de TODA a defesa.')},
      {name:$t('Caçador Noturno'), cost:390, description:$t('+dano contra especiais e contra Boss; a marca fica mais forte.')},
      {name:$t('Lâmina Fantasma'), cost:620, description:$t('Passa a quebrar blindagem; dano máximo contra especiais e Boss, e a marca no auge.')}
    ]
  }
];

const LASER_MAX_TIER = 5;
const LASER_SECONDARY_MAX = 3;
const LASER_PATHS = [
  {
    id:'focus', icon:'🔴', name:$t('Foco de Precisão'), color:'#ff8f8f',
    tiers:[
      {name:$t('Foco de Precisão'), cost:55, description:$t('+dano e dispara mais rápido.')},
      {name:$t('Lente Refinada'), cost:100, description:$t('+dano e dispara ainda mais rápido.')},
      {name:$t('Emissor Duplo'), cost:170, description:$t('+dano e mais velocidade de disparo.')},
      {name:$t('Núcleo Instável'), cost:340, description:$t('+dano considerável e mais velocidade de disparo.')},
      {name:$t('Raio Contínuo'), cost:620, description:$t('Dano e cadência no máximo — quase um feixe contínuo.')}
    ]
  },
  {
    id:'overheat', icon:'♨️', name:$t('Superaquecimento'), color:'#ff9d5c',
    tiers:[
      {name:$t('Superaquecimento'), cost:55, description:$t('O alvo atingido diretamente sofre queimadura leve.')},
      {name:$t('Feixe Térmico'), cost:100, description:$t('+dano da queimadura.')},
      {name:'Overdrive', cost:170, description:$t('+dano da queimadura, tica mais vezes e mais rápido; dispara mais rápido.')},
      {name:$t('Fusão Parcial'), cost:300, description:$t('+dano da queimadura bem mais forte.')},
      {name:$t('Plasma Ardente'), cost:500, description:$t('Queimadura no auge, tica muitas vezes, além de +dano no impacto direto.')}
    ]
  },
  {
    id:'grid', icon:'🔷', name:$t('Grade de Plasma'), color:'#7ee0ff',
    tiers:[
      {name:$t('Grade de Plasma'), cost:55, description:$t('O raio passa a saltar para um segundo alvo próximo.')},
      {name:$t('Condutor Amplo'), cost:100, description:$t('O salto alcança alvos um pouco mais distantes.')},
      {name:$t('Tripla Descarga'), cost:170, description:$t('O raio salta para um terceiro alvo.')},
      {name:$t('Grade Expandida'), cost:320, description:$t('Salta para mais um alvo (4 no total) e alcança mais longe.')},
      {name:$t('Grade de Plasma Total'), cost:580, description:$t('O salto alcança bem mais longe e ganha +dano no impacto — cada um dos 4 alvos continua recebendo o dano cheio, sem redução.')}
    ]
  }
];

const WIZARD_MAX_TIER = 5;
const WIZARD_SECONDARY_MAX = 3;
const WIZARD_PATHS = [
  {
    id:'arcane', icon:'✨', name:$t('Arcano Amplificado'), color:'#d9c4ff',
    tiers:[
      {name:$t('Arcano Amplificado'), cost:85, description:$t('+dano e +raio da explosão mágica.')},
      {name:$t('Prisma de Poder'), cost:150, description:$t('+dano e +raio da explosão, de novo.')},
      {name:$t('Ressonância'), cost:260, description:$t('+dano e dispara mais rápido.')},
      {name:$t('Convergência'), cost:440, description:$t('+dano considerável, +raio da explosão e mais velocidade de disparo.')},
      {name:$t('Explosão Cósmica'), cost:720, description:$t('Dano e raio da explosão no máximo do caminho.')}
    ]
  },
  {
    id:'flame', icon:'🔥', name:$t('Chamas Arcanas'), color:'#ffb26b',
    tiers:[
      {name:$t('Chamas Arcanas'), cost:85, description:$t('O alvo atingido diretamente pega fogo mágico.')},
      {name:$t('Fogo Fátuo'), cost:150, description:$t('+dano do fogo.')},
      {name:$t('Combustão'), cost:260, description:$t('+dano do fogo, tica mais vezes; dispara mais rápido.')},
      {name:$t('Inferno Arcano'), cost:440, description:$t('+dano do fogo bem mais forte.')},
      {name:$t('Chamas Eternas'), cost:720, description:$t('Fogo no auge, tica muitas vezes, além de +dano no impacto direto.')}
    ]
  },
  {
    id:'runes', icon:'🔮', name:$t('Runas de Fraqueza'), color:'#9fe0d0',
    tiers:[
      {name:$t('Runa de Fraqueza'), cost:85, description:$t('O alvo atingido fica marcado e recebe mais dano de TODA a defesa por alguns segundos.')},
      {name:$t('Grimório Gélido'), cost:150, description:$t('A lentidão do Mago fica mais forte.')},
      {name:$t('Marca Arcana'), cost:260, description:$t('+dano recebido pela marca; a lentidão dura mais.')},
      {name:$t('Selo do Vazio'), cost:440, description:$t('Lentidão ainda mais forte e marca mais duradoura.')},
      {name:$t('Colapso Dimensional'), cost:720, description:$t('O alvo atingido quase para no lugar e fica extremamente vulnerável ao resto da defesa.')}
    ]
  }
];

const ELECTRIC_MAX_TIER = 5;
const ELECTRIC_SECONDARY_MAX = 3;
const ELECTRIC_PATHS = [
  {
    id:'overload', icon:'⚡', name:$t('Sobrecarga'), color:'#fff0a0',
    tiers:[
      {name:$t('Sobrecarga'), cost:75, description:$t('+dano do raio.')},
      {name:$t('Amperagem Alta'), cost:140, description:$t('+dano e dispara mais rápido.')},
      {name:$t('Núcleo Voltaico'), cost:240, description:$t('+dano e mais velocidade de disparo.')},
      {name:$t('Descarga Bruta'), cost:410, description:$t('+dano considerável e mais velocidade de disparo.')},
      {name:$t('Tempestade Voltaica'), cost:660, description:$t('Dano e cadência no máximo do caminho.')}
    ]
  },
  {
    id:'chain', icon:'🔗', name:$t('Corrente Ampliada'), color:'#ffd76b',
    tiers:[
      {name:$t('Corrente Ampliada'), cost:75, description:$t('O raio alcança alvos um pouco mais distantes.')},
      {name:$t('Elo Extra'), cost:140, description:$t('O raio salta para +1 alvo e alcança mais longe.')},
      {name:$t('Condutor Reforçado'), cost:240, description:$t('Alcança bem mais longe; dispara mais rápido.')},
      {name:$t('Malha Elétrica'), cost:410, description:$t('O raio salta para +1 alvo e alcança ainda mais longe.')},
      {name:$t('Rede Total'), cost:660, description:$t('O raio salta para +2 alvos, alcançando o máximo, além de +dano no impacto direto.')}
    ]
  },
  {
    id:'static', icon:'🌩️', name:$t('Tempestade Estática'), color:'#b6a4ff',
    tiers:[
      {name:$t('Estática Residual'), cost:75, description:$t('Todo alvo atingido pelo raio fica marcado e recebe mais dano de TODA a defesa por alguns segundos.')},
      {name:$t('Choque Prolongado'), cost:140, description:$t('+dano recebido pela marca.')},
      {name:$t('Campo Eletrizado'), cost:240, description:$t('+dano recebido e a marca dura mais; o raio alcança um pouco mais longe.')},
      {name:$t('Paralisia Parcial'), cost:410, description:$t('Todo alvo atingido também fica mais lento por um instante; marca mais forte.')},
      {name:$t('Tempestade Estática'), cost:660, description:$t('A lentidão e a marca chegam ao auge em todos os alvos atingidos pelo raio.')}
    ]
  }
];


const CELESTIAL_MAX_TIER = 5;
const CELESTIAL_SECONDARY_MAX = 3;
const CELESTIAL_PATHS = [
  {id:'assault',icon:'🚀',name:$t('Ataque Orbital'),color:'#8fdcff',tiers:[
    {name:$t('Canhões Reforçados'),cost:95,description:$t('+1 de dano por disparo dos drones.')},
    {name:$t('Propulsores Celestes'),cost:170,description:$t('+velocidade de voo e +1 drone.')},
    {name:$t('Canhão de Pulso'),cost:290,description:$t('+2 de dano e drones atacam mais rápido.')},
    {name:$t('Hiperpropulsão'),cost:490,description:$t('Muito mais velocidade de voo e +1 drone.')},
    {name:$t('Esquadrão Celestial'),cost:790,description:$t('Dano e cadência chegam ao auge do caminho.')}
  ]},
  {id:'bombardment',icon:'🌌',name:$t('Bombardeio'),color:'#c6a4ff',tiers:[
    {name:$t('Scanner de Longo Alcance'),cost:90,description:$t('+25 de range do Gato Celestial.')},
    {name:$t('Micromísseis'),cost:165,description:$t('Ataques ganham dano em área e +1 drone.')},
    {name:$t('Matriz Expandida'),cost:285,description:$t('+range e explosões maiores.')},
    {name:$t('Chuva de Meteoros'),cost:500,description:$t('Explosões muito maiores e +1 drone.')},
    {name:$t('Bombardeio Orbital'),cost:820,description:$t('Máximo range e dano em área do caminho.')}
  ]},
  {id:'purify',icon:'👁️',name:$t('Purificação'),color:'#f5e7a6',tiers:[
    {name:$t('Radar Espectral'),cost:100,description:$t('Drones passam a detectar Camuflados.')},
    {name:$t('Sinal Revelador'),cost:180,description:$t('Camo atingido é revelado para toda a defesa e +1 drone.')},
    {name:$t('Pulso Antiblindagem'),cost:310,description:$t('Drones passam a quebrar blindagem.')},
    {name:$t('Desmaterializador'),cost:520,description:$t('A cada 3 acertos dos drones no mesmo Blindado, remove a blindagem. +1 drone.')},
    {name:$t('Campo de Normalização'),cost:850,description:$t('A cada 1,5s normaliza 1 Camo/Blindado no alcance, exceto chefões e especiais.')}
  ]}
];

const LITTER_MAX_TIER=5;
const LITTER_SECONDARY_MAX=3;
const LITTER_PATHS=[
  {id:'universal',icon:'🧼',name:$t('Areia Universal'),color:'#7de2d3',tiers:[
    {name:$t('Areia Reveladora'),cost:120,description:$t('Todos os gatos passam a enxergar Camuflados.')},
    {name:$t('Grãos Perfurantes'),cost:210,description:$t('Todos os gatos passam a quebrar Blindagem.')},
    {name:$t('Mistura Completa'),cost:360,description:$t('Detecção Camo e antiblindagem ficam disponíveis para toda a equipe.')},
    {name:$t('Filtro de Combate'),cost:610,description:$t('+15% de dano global; toda a equipe mantém detecção Camo e antiblindagem.')},
    {name:$t('Areia Perfeita'),cost:980,description:$t('Todo gato pode atingir qualquer tipo de balão e qualquer escudo do boss.')}
  ]},
  {id:'tempo',icon:'⚡',name:$t('Conforto Tático'),color:'#ffe17a',tiers:[
    {name:$t('Borda Confortável'),cost:110,description:$t('+8% velocidade de ataque e +8% range para todos os gatos.')},
    {name:$t('Areia Macia'),cost:200,description:$t('Bônus globais sobem para +16%.')},
    {name:$t('Caixa Espaçosa'),cost:350,description:$t('Bônus globais sobem para +24%.')},
    {name:$t('Descanso Instantâneo'),cost:590,description:$t('+34% velocidade e range para toda a equipe.')},
    {name:$t('Palácio de Areia'),cost:960,description:$t('+50% velocidade de ataque e +40% range global.')}
  ]},
  {id:'economy',icon:'🐟',name:$t('Areia Rentável'),color:'#ffbf7d',tiers:[
    {name:$t('Moedas Perdidas'),cost:115,description:$t('+10% salmões por estouro e +12% renda de Pescadores.')},
    {name:$t('Peneira de Salmão'),cost:205,description:$t('+18% por estouro e +24% de renda.')},
    {name:$t('Caixa Econômica'),cost:355,description:$t('+28% por estouro e +40% de renda.')},
    {name:$t('Tesouro Enterrado'),cost:600,description:$t('+40% por estouro e +60% de renda.')},
    {name:$t('Fortuna Felina'),cost:990,description:$t('+60% por estouro e +90% de renda de Pescadores.')}
  ]}
];

// A coleção usa as mesmas definições da partida para que nomes, preços e efeitos
// nunca fiquem diferentes entre a ficha do gatinho e a árvore comprável no mapa.
const COLLECTION_TOWER_PATHS={
  demonking:Expansion.definitions('demonking',$t),pilot:Expansion.definitions('pilot',$t),
  dart:DART_PATHS,sniper:SNIPER_PATHS,frost:FROST_PATHS,vine:VINE_PATHS,burst:BURST_PATHS,
  ninja:NINJA_PATHS,laser:LASER_PATHS,wizard:WIZARD_PATHS,electric:ELECTRIC_PATHS,celestial:CELESTIAL_PATHS,litter:LITTER_PATHS
};

const powers = {
  frenzy:{name:$t('Patinhas Frenéticas'),icon:'⚡',cost:70,duration:10,description:$t('Todas as torres atacam 2× mais rápido por 10 segundos.'),effect:'attackSpeed'},
  focus:{name:$t('Instinto Predador'),icon:'🔥',cost:85,duration:10,description:$t('Todas as torres causam 2× de dano por 10 segundos.'),effect:'damage'},
  blizzard:{name:$t('Nevasca Felina'),icon:'🌨️',cost:65,duration:8,description:$t('Todos os inimigos ficam com 35% da velocidade por 8 segundos.'),effect:'slow'},
  cash:{name:$t('Cofre de Sardinhas'),icon:'🐟',cost:45,duration:0,description:$t('Receba +350 salmões imediatamente dentro da partida.'),effect:'cash'},
  heal:{name:$t('Nove Vidas'),icon:'❤️‍🩹',cost:55,duration:0,description:$t('Recupera até 6 vidas perdidas no mapa atual.'),effect:'heal'}
};

const skins = {
  elvenMage:{
    name:$t('Gata Maga Élfica'),icon:'🧝‍♀️',tower:'wizard',cost:0,
    description:$t('Visual experimental do Gato Mago com pelagem clara, cabelos prateados, traje verde-petróleo e magia azul-dourada.')
  }
};

const DEFAULT_PROFILE = {
  version:19,
  coins:250,
  selectedHero:'king',
  secretUnlocks:{boomerang:false,alchemist:false,chronomancer:false,demonking:false,mister:false},
  exclusiveUnlocks:{celestial:false},
  celestialWheel:{nextFreeAt:0,pendingXp:0,spins:0,misses:0},
  level:1,
  xp:0,
  mastery:{
    dart:{level:1,xp:0,maxRewardClaimed:false}, frost:{level:1,xp:0,maxRewardClaimed:false}, burst:{level:1,xp:0,maxRewardClaimed:false},
    laser:{level:1,xp:0,maxRewardClaimed:false}, ninja:{level:1,xp:0,maxRewardClaimed:false}, wizard:{level:1,xp:0,maxRewardClaimed:false},
    electric:{level:1,xp:0,maxRewardClaimed:false}, vine:{level:1,xp:0,maxRewardClaimed:false}, salmon:{level:1,xp:0,maxRewardClaimed:false}, litter:{level:1,xp:0,maxRewardClaimed:false}, sniper:{level:1,xp:0,maxRewardClaimed:false},
    boomerang:{level:1,xp:0,maxRewardClaimed:false}, alchemist:{level:1,xp:0,maxRewardClaimed:false}, chronomancer:{level:1,xp:0,maxRewardClaimed:false}, demonking:{level:1,xp:0,maxRewardClaimed:false}, mister:{level:1,xp:0,maxRewardClaimed:false}, celestial:{level:1,xp:0,maxRewardClaimed:false}
  },
  maps:Object.fromEntries(Object.keys(maps).map(id=>[id,{cleared:{easy:false,normal:false,hard:false},wins:0,objectives:Fieldwork.normalizeMapObjectives()}])),
  inventory:{frenzy:1,focus:0,blizzard:0,cash:0,heal:0},
  ownedSkins:{},
  equippedSkins:{},
  settings:{volume:.65,musicVolume:.35,uiScale:1,visualEffects:'balanced'},
  matchTutorialSeen:false,
  infiniteBest:Object.fromEntries(Object.keys(maps).map(id=>[id,{easy:0,normal:0,hard:0}]))
};

const CHECKPOINT_MODES=['campaign','boss-event','random','rogue'];
const EVENT_RULES_VERSION=1;
const MODE_LEVEL_REQUIREMENTS={infinite:10,'boss-event':15};
let roomPlayerLevels={},reportedModeLevel=null;
function modeUnlocked(mode){return profile.level>=(MODE_LEVEL_REQUIREMENTS[mode]||1);}
function teamModeUnlocked(mode){
  if(!modeUnlocked(mode))return false;
  const required=MODE_LEVEL_REQUIREMENTS[mode],lan=window.CatoonsLan;
  return !required||!lan?.isHost||!lan.connected||lan.players.every(id=>id==='host'||roomPlayerLevels[id]>=required);
}
function modeLevelLabel(mode){return $t('Libera no nível')+' '+MODE_LEVEL_REQUIREMENTS[mode];}
function modeLevelNotice(mode){return '🔒 '+modeLevelLabel(mode)+' · '+$t('Nível da conta')+' '+profile.level+'. '+$t('Continue na campanha para liberar este modo.');}
function teamModeLevelNotice(mode){return modeUnlocked(mode)?'🔒 '+modeLevelLabel(mode)+'. '+$t('Todos os jogadores precisam atingir o nível exigido. Aguardando confirmação da equipe.'):modeLevelNotice(mode);}
function renderRoomLevelBadges(){
  const lan=window.CatoonsLan;if(!lan||lan.role==='solo')return;
  $$('[data-room-panel]').forEach(panel=>panel.querySelectorAll('[data-room-slot]').forEach((slot,index)=>{
    const id=['host','p2','p3','p4'][index];
    const level=id===lan.localPlayerId?profile.level:roomPlayerLevels[id];
    if(level&&slot.classList.contains('occupied')&&!slot.classList.contains('recovering'))slot.querySelector('small').textContent=$t('Nível da conta')+' '+level;
  }));
}
const MYSTERY_BOX_COST=200;
const MYSTERY_START_MONEY=380;
const LOBBY_SCREENS=['hub','play','event','profile','cosmetics','cats','heroes','powers','tutorial','missions','training','rogue'];
const CHECKPOINT_FIELDS=['map','difficulty','mode','eventVariant','eventBossId','matchId','wave','lastClearedWave','lastFarmPaidWave','lives','gameSpeed','nextTowerId','nextEnemyId','hero','towers','soldTowers','bossHealing','progressAwards','effects','masterySession','unitPlacedThisMatch','shadowBloons','airstrikes','bombs','worstLeak','objectivesVersion','eventRulesVersion','leakTotals','leakReportComplete','marketDeals','rogue','relics','campaignRulesVersion','startingLives'];
function normalizeCheckpoints(saved){
  const slots={};
  for(const mode of CHECKPOINT_MODES){
    const slot=saved?.[mode];
    if(slot?.schema!==1||slot.mode!==mode||!Object.hasOwn(maps,slot.map)||!Object.hasOwn(difficulties,slot.difficulty))continue;
    const run=mode==='rogue'?Rogue.normalizeRun(slot.rogue,Object.keys(types)):null;
    if(mode==='rogue'&&(!run||Rogue.maps[run.stage]!==slot.map||run.reserve.length+(slot.towers?.length||0)>6))continue;
    if(mode==='rogue'&&(Boolean(slot.wave===6)!==run.awaiting||slot.difficulty!==(run.variant==='extreme'?'hard':'normal')||slot.hero))continue;
    const rounds=mode==='rogue'?6:mode==='boss-event'?EventRules.eventFormat(slot.eventVariant,slot.eventRulesVersion??0).rounds:mapRounds(slot.map,slot.difficulty,slot.campaignRulesVersion??0);
    if(typeof slot.matchId!=='string'||!slot.matchId||!Number.isInteger(slot.wave)||slot.wave<0||slot.wave>=rounds&&!(run?.awaiting&&slot.wave===6))continue;
    if(!Number.isFinite(slot.money)||slot.money<0||!Number.isFinite(slot.lives)||slot.lives<=0||!Number.isFinite(slot.savedAt))continue;
    if(mode==='boss-event'&&(!Object.hasOwn(EventRules.bosses,slot.eventBossId)||!['easy','normal','insane'].includes(slot.eventVariant)))continue;
    if(!Array.isArray(slot.towers)||!Array.isArray(slot.soldTowers)||!Array.isArray(slot.progressAwards)||!slot.masterySession||!slot.effects)continue;
    if(slot.towers.some(t=>!t||!Object.hasOwn(types,t.type)||!Number.isFinite(t.x)||!Number.isFinite(t.y)))continue;
    if(mode==='rogue'&&new Set([...slot.towers,...run.reserve].map(t=>t.id)).size!==slot.towers.length+run.reserve.length)continue;
    if(slot.soldTowers.some(t=>!t||!Object.hasOwn(types,t.type)&&!(t.sacrificed&&Object.hasOwn(HEROES,t.type?.replace('hero:',''))))||slot.hero&&!Object.hasOwn(HEROES,slot.hero.type))continue;
    slots[mode]={schema:1,money:slot.money,savedAt:slot.savedAt,...Object.fromEntries(CHECKPOINT_FIELDS.filter(key=>Object.hasOwn(slot,key)).map(key=>[key,slot[key]]))};
  }
  return slots;
}
function cloneDefaultProfile(){
  const p=JSON.parse(JSON.stringify(DEFAULT_PROFILE));window.CatoonsIdentity.normalize(p);
  p.missions=Fieldwork.normalize();p.scenarios=Fieldwork.normalizeScenarios();p.discoveries=[];p.checkpoints={};
  p.rogue=Rogue.normalizeProfile();p.mastery.pilot={level:1,xp:0,maxRewardClaimed:false};
  return p;
}
function requiredXp(level){ return Math.round(100*Math.pow(1.30,Math.max(0,level-1))); }

function normalizeProfile(saved){
  const p=cloneDefaultProfile();
  if(!saved||typeof saved!=='object') return p;
  p.rogue=Rogue.normalizeProfile(saved.rogue);
  p.coins=Number.isFinite(Number(saved.coins))?Math.max(0,Math.floor(Number(saved.coins))):p.coins;
  p.level=Math.max(1,Math.floor(Number(saved.level)||1));
  p.xp=Math.max(0,Math.floor(Number(saved.xp)||0));
  p.selectedHero=(saved.selectedHero&&HEROES[saved.selectedHero])?saved.selectedHero:'king';
  for(const id of Object.keys(p.maps)){
    const src=saved.maps&&saved.maps[id];
    if(!src) continue;
    p.maps[id].wins=Math.max(0,Math.floor(Number(src.wins)||0));
    p.maps[id].objectives=Fieldwork.normalizeMapObjectives(src.objectives);
    if(src.cleared){
      for(const d of difficultyOrder) p.maps[id].cleared[d]=Boolean(src.cleared[d]);
    }else if(src.stars!=null){
      const oldStars=Math.max(0,Math.min(3,Number(src.stars)||0));
      difficultyOrder.forEach((d,i)=>p.maps[id].cleared[d]=i<oldStars);
    }
  }
  for(const id of Object.keys(p.secretUnlocks)){
    p.secretUnlocks[id]=Boolean(saved.secretUnlocks&&saved.secretUnlocks[id]);
    if(categoryMasteredForProfile(p,SECRET_TOWER_RULES[id]))p.secretUnlocks[id]=true;
  }
  p.exclusiveUnlocks.celestial=Boolean(saved.exclusiveUnlocks&&saved.exclusiveUnlocks.celestial);
  if(saved.celestialWheel){
    // v17: 1 giro grátis a cada 24h. Saves antigos recebem um giro grátis ao migrar,
    // pois o campo nextFreeAt ainda não existia e não há como saber quando o giro anterior ocorreu.
    p.celestialWheel.nextFreeAt=Number.isFinite(Number(saved.celestialWheel.nextFreeAt))?Math.max(0,Number(saved.celestialWheel.nextFreeAt)):0;
    p.celestialWheel.pendingXp=Math.max(0,Math.floor(Number(saved.celestialWheel.pendingXp)||0));
    p.celestialWheel.spins=Math.max(0,Math.floor(Number(saved.celestialWheel.spins)||0));
    // v18: proteção contra azar. Saves antigos preservam os giros feitos como progresso
    // da garantia, até o limite de 49, desde que o Celestial ainda não tenha sido obtido.
    const savedMisses=Number(saved.celestialWheel.misses);
    p.celestialWheel.misses=p.exclusiveUnlocks.celestial?0:(Number.isFinite(savedMisses)?Math.max(0,Math.min(49,Math.floor(savedMisses))):Math.max(0,Math.min(49,p.celestialWheel.spins)));
  }
  for(const id of Object.keys(p.inventory)){
    if(saved.inventory&&saved.inventory[id]!=null) p.inventory[id]=Math.max(0,Math.floor(Number(saved.inventory[id])||0));
  }
  for(const id of Object.keys(skins))p.ownedSkins[id]=Boolean(saved.ownedSkins&&saved.ownedSkins[id]);
  for(const towerId of Object.keys(types)){
    const skinId=saved.equippedSkins&&saved.equippedSkins[towerId];
    if(skinId&&skins[skinId]?.tower===towerId&&p.ownedSkins[skinId])p.equippedSkins[towerId]=skinId;
  }
  if(saved.settings&&saved.settings.volume!=null){
    p.settings.volume=Math.max(0,Math.min(1,Number(saved.settings.volume)||0));
  }
  if(saved.settings&&saved.settings.musicVolume!=null){
    p.settings.musicVolume=Math.max(0,Math.min(1,Number(saved.settings.musicVolume)||0));
  }
  if(saved.settings&&saved.settings.uiScale!=null){
    p.settings.uiScale=Math.max(.7,Math.min(1.4,Number(saved.settings.uiScale)||1));
  }
  if(['low','balanced','high'].includes(saved.settings?.visualEffects))p.settings.visualEffects=saved.settings.visualEffects;
  if(saved.infiniteBest){
    for(const mapId of Object.keys(p.infiniteBest)){
      for(const d of difficultyOrder){
        p.infiniteBest[mapId][d]=Math.max(0,Math.floor(Number(saved.infiniteBest?.[mapId]?.[d])||0));
      }
    }
  }
  if(saved.mastery){
    for(const id of Object.keys(p.mastery)){
      const src=saved.mastery[id];if(!src)continue;
      p.mastery[id].level=Math.max(1,Math.min(50,Math.floor(Number(src.level)||1)));
      p.mastery[id].xp=p.mastery[id].level>=50?0:Math.max(0,Math.floor(Number(src.xp)||0));
      p.mastery[id].maxRewardClaimed=Boolean(src.maxRewardClaimed||p.mastery[id].level>=50);
    }
  }
  if('matchTutorialSeen' in saved){
    p.matchTutorialSeen=Boolean(saved.matchTutorialSeen);
  }else{
    // Save antigo, de antes deste campo existir: se já tem progresso real, não é a
    // primeira partida do jogador — não mostra o tutorial guiado para quem já joga.
    const experienced=p.level>1||p.xp>0||totalWinsOf(p)||Object.values(p.mastery).some(m=>m.level>1||m.xp>0);
    p.matchTutorialSeen=experienced;
  }
  window.CatoonsIdentity.normalize(p,saved);
  p.missions=Fieldwork.normalize(saved.missions);
  p.scenarios=Fieldwork.normalizeScenarios(saved.scenarios);
  p.discoveries=Fieldwork.discoveries.filter(id=>Array.isArray(saved.discoveries)&&saved.discoveries.includes(id));
  p.checkpoints=normalizeCheckpoints(saved.checkpoints);
  return p;
}
function totalWinsOf(p){ return Object.values(p.maps).some(m=>(m.wins||0)>0||Object.values(m.cleared).some(Boolean)); }

function loadProfile(){
  try{
    const current=localStorage.getItem(SAVE_KEY);
    if(current) return normalizeProfile(JSON.parse(current));
    for(const key of PREVIOUS_SAVE_KEYS){
      const raw=localStorage.getItem(key);
      if(!raw) continue;
      const old=JSON.parse(raw);
      const migrated=normalizeProfile(old);
      if(key==='luanCatDefense_v020'){
        const oldStars=Object.values(old.maps||{}).reduce((sum,m)=>sum+Math.max(0,Math.min(3,Number(m&&m.stars)||0)),0);
        migrated.level=Math.max(1,oldStars);
        migrated.xp=0;
      }
      return migrated;
    }
  }catch(err){ console.warn('Não foi possível ler o save local.',err); }
  return cloneDefaultProfile();
}

const cloudSupported=location.hostname==='localhost'||location.protocol==='https:'&&location.hostname==='luanhcp.github.io';
const cloudStorage={
  getItem:key=>localStorage.getItem(key),
  setItem:(key,value)=>localStorage.setItem(key,value),
  removeItem:key=>localStorage.removeItem(key)
};
const initialAccount=cloudSupported?window.CatoonsCloud.cached(cloudStorage):null;
let cloudSaves=null;
let profile=initialAccount?normalizeProfile(initialAccount.profile):loadProfile();
let personalTd=null;
let lobbySelection={map:'grove',difficulty:'easy',mode:'campaign',category:'beginner'};
function roomBusy(){
  const lan=window.CatoonsLan;
  return Boolean(lan?.isHost||lan?.isGuest||lan?.recovering||['creating','joining'].includes(lan?.status));
}
let eventVariant='easy';
let eventSchedule=EventRules.dailyBoss(),eventBossId=eventSchedule.id;

function initClassFilters(){
  for(const [id,inMatch] of [['collection-class-filters',false],['match-class-filters',true]]){
    const root=document.getElementById(id);if(!root)continue;
    root.innerHTML=EventRules.filters('all',$t);
    root.onclick=event=>{
      const button=event.target.closest('[data-cat-class]');
      if(!button)return;
      const key=button.dataset.catClass;
      for(const item of root.querySelectorAll('[data-cat-class]')){
        item.classList.toggle('selected',item===button);
        item.setAttribute('aria-pressed',String(item===button));
      }
      if(inMatch){matchClass=key;renderUnlocks();}
      else{collectionClass=key;renderCatCollection();}
    };
  }
}
let catCollectionSelection='dart';
let heroCollectionSelection=profile.selectedHero||'king';

const MASTERY_MAX_LEVEL=50;
const MASTERY_MAX_COINS=500;
const MASTERY_ABILITIES={
  pilot:{name:$t('Órbita de Emergência'),icon:'🚀',cooldown:75,description:$t('Patrulha acelerada: +35% de cadência por 10 segundos.')},
  mister:{name:$t('Só mais uma partida'),icon:'🎮',cooldown:60,description:$t('Mister promete que vai ajudar: volta a dar 1 de dano por 10 segundos antes de voltar pro Minecraft.')},
  dart:{name:$t('Chuva de Dardos'),icon:'🌧️',cooldown:40,description:$t('Todos os inimigos no mapa recebem 50% do dano atual deste Dardo.')},
  sniper:{name:$t('Tiro de Execução'),icon:'💥',cooldown:30,description:$t('Dispara no inimigo de maior vida e causa 10× o dano atual do Sniper.')},
  frost:{name:$t('Zero Absoluto'),icon:'🧊',cooldown:45,description:$t('Congela inimigos comuns por 3s; chefões ficam extremamente lentos por 4s.')},
  burst:{name:$t('Bombardeio Felino'),icon:'💣',cooldown:35,description:$t('Cinco explosões atingem a região do inimigo mais forte, cada uma com 100% do dano atual.')},
  electric:{name:$t('Tempestade Elétrica'),icon:'⛈️',cooldown:40,description:$t('Quatro pulsos globais de raio causam 75% do dano atual por pulso.')},
  vine:{name:$t('Floresta Prisional'),icon:'🌳',cooldown:50,description:$t('Prende todos os inimigos comuns por 4s e reduz em 65% a velocidade dos bosses por 4s, sem imobilizá-los.')},
  salmon:{name:$t('Pesca Milagrosa'),icon:'🐟',cooldown:60,description:$t('Gera instantaneamente 3× a renda atual por rodada deste Pescador.')},
  litter:{name:$t('Limpeza Geral'),icon:'🧼',cooldown:65,description:$t('Por 10s, reforça visualmente a equipe; os bônus permanentes continuam definidos pelos caminhos escolhidos.')},
  ninja:{name:$t('Clones das Sombras'),icon:'👥',cooldown:45,description:$t('Por 10s, dois clones atacam junto: o dano total do Ninja fica aproximadamente 2× maior.')},
  wizard:{name:$t('Cataclismo Arcano'),icon:'🔮',cooldown:45,description:$t('Explode a área do inimigo mais forte e causa 300% do dano atual em grande área.')},
  laser:{name:$t('Sobrecarga'),icon:'🔴',cooldown:40,description:$t('Por 8s, dobra a cadência do Laser e faz seus disparos saltarem entre mais inimigos.')},
  boomerang:{name:$t('Tornado de Bumerangues'),icon:'🪃',cooldown:45,description:$t('Uma tempestade de bumerangues atravessa o mapa em 5 rajadas, atingindo todos os inimigos.')},
  alchemist:{name:$t('Pedra Filosofal'),icon:'⚗️',cooldown:50,description:$t('Por 10s, cada ataque aplica Veneno, Fraqueza e Explosão de uma vez.')},
  chronomancer:{name:$t('Reverter o Tempo'),icon:'⏰',cooldown:60,description:$t('Todos os inimigos voltam aproximadamente 5 segundos na rota; chefões voltam menos.')},
  demonking:{name:$t('Reino do Rei Demônio'),icon:'🌑',cooldown:70,description:$t('Espalha Medo por todo o mapa, intensifica o Fogo Sombrio e fortalece o exército de sombras.')},
  celestial:{name:$t('Frota Celestial'),icon:'🛸',cooldown:55,description:$t('Por 12s, ganha +2 drones temporários, drones atacam 35% mais rápido e o campo revela Camo no alcance.')}
};
function requiredMasteryXp(level){
  if(level>=MASTERY_MAX_LEVEL)return 0;
  return Math.round(55+8*level+1.2*Math.pow(level,1.35));
}
function masteryState(id){
  if(!profile.mastery)profile.mastery={};
  if(!profile.mastery[id])profile.mastery[id]={level:1,xp:0,maxRewardClaimed:false};
  return profile.mastery[id];
}
function masteryBonuses(level){
  level=Math.max(1,Math.min(50,Math.floor(level||1)));
  const range=Number((Math.min(level,10)*.3+Math.max(0,Math.min(level,40)-30)*.2).toFixed(1));
  const damage=Number((Math.max(0,Math.min(level,20)-10)*.2+Math.max(0,Math.min(level,49)-40)*.2+(level>=50?1.2:0)).toFixed(1));
  // 21–30 = 2% por nível; 31–40 = 1% por nível. Teto: -30% no intervalo entre ataques.
  const attackReduction=Math.min(.30,Math.max(0,Math.min(level,30)-20)*.02+Math.max(0,Math.min(level,40)-30)*.01);
  return{range,damage,attackReduction};
}
function masteryProgressPct(id){const m=masteryState(id);return m.level>=50?100:Math.max(0,Math.min(100,m.xp/requiredMasteryXp(m.level)*100));}
function grantMasteryXp(id,amount){
  const m=masteryState(id);if(m.level>=50)return{levels:[],coins:0,xp:0};
  const granted=Math.max(0,Math.floor(amount||0));m.xp+=granted;const levels=[];let coins=0;
  while(m.level<50&&m.xp>=requiredMasteryXp(m.level)){
    m.xp-=requiredMasteryXp(m.level);m.level++;levels.push(m.level);
    if(m.level>=50){m.level=50;m.xp=0;if(!m.maxRewardClaimed){m.maxRewardClaimed=true;profile.coins+=MASTERY_MAX_COINS;coins+=MASTERY_MAX_COINS;}break;}
  }
  return{levels,coins,xp:granted};
}
function masteryBonusSummary(id,level=masteryState(id).level){
  const b=masteryBonuses(level);
  if(id==='salmon'){
    const incomePct=Math.round(Math.min(.30,(b.range/5)*.05+(b.damage/5)*.10+b.attackReduction*.5)*100);
    return{...b,incomeBonus:incomePct/100,text:$T`+${incomePct}% renda`};
  }
  return{...b,text:$T`+${b.range.toFixed(1)} Range • +${b.damage.toFixed(1)} Dano • -${Math.round(b.attackReduction*100)}% intervalo de ataque`};
}


// v0.20.2 — "resolução"/tamanho da interface: como o jogo roda dentro do navegador (Edge/
// Chrome), não dá pra trocar a resolução real da tela — o equivalente prático é escalar a
// interface inteira, deixando a pessoa escolher o quanto encolher/ampliar até caber bem na
// tela dela. `zoom` é suportado nos dois navegadores usados pelo launcher.
function applyUiScale(value){
  const v=Math.max(.7,Math.min(1.4,Number(value)||1));
  try{
    document.documentElement.style.setProperty('--ui-scale',String(v));
    document.documentElement.style.zoom=String(v);
  }catch(err){}
}
applyUiScale(profile.settings&&profile.settings.uiScale);

let audioCtx=null;
function audioVolume(){ return Math.max(0,Math.min(1,Number(profile.settings&&profile.settings.volume)||0)); }
function musicVolume(){
  const v=profile.settings&&profile.settings.musicVolume;
  return Math.max(0,Math.min(1,v==null?.35:(Number(v)||0)));
}
function ensureAudioCtx(){
  try{
    const AC=window.AudioContext||window.webkitAudioContext;
    if(!AC)return null;
    if(!audioCtx)audioCtx=new AC();
    if(audioCtx.state==='suspended')audioCtx.resume();
    return audioCtx;
  }catch(err){return null;}
}
function sfx(kind){
  const volume=audioVolume();
  if(volume<=0) return;
  try{
    const ctx=ensureAudioCtx();
    if(!ctx)return;
    const osc=ctx.createOscillator(),gain=ctx.createGain();
    const now=ctx.currentTime;
    const presets={
      ui:[420,.045,'sine'],wave:[520,.11,'triangle'],place:[300,.07,'square'],boss:[125,.32,'sawtooth'],
      win:[720,.34,'triangle'],lose:[145,.34,'sine'],pop:[560,.05,'square'],
      armorbreak:[380,.12,'square'],leak:[260,.18,'triangle'],bossleak:[95,.9,'sawtooth']
    };
    const [freqBase,dur,type]=presets[kind]||presets.ui;
    // Pequena variação de pitch nos pops evita que mortes em sequência soem repetitivas/metronômicas.
    const jitter=kind==='pop'?(.92+Math.random()*.16):1;
    const freq=freqBase*jitter;
    osc.type=type;osc.frequency.setValueAtTime(freq,now);
    if(kind==='win')osc.frequency.exponentialRampToValueAtTime(1180,now+dur);
    if(kind==='lose')osc.frequency.exponentialRampToValueAtTime(85,now+dur);
    if(kind==='boss')osc.frequency.exponentialRampToValueAtTime(72,now+dur);
    if(kind==='leak')osc.frequency.exponentialRampToValueAtTime(130,now+dur);
    if(kind==='bossleak')osc.frequency.exponentialRampToValueAtTime(34,now+dur);
    gain.gain.setValueAtTime(Math.min(.12,volume*.10),now);
    gain.gain.exponentialRampToValueAtTime(.0001,now+dur);
    osc.connect(gain);gain.connect(ctx.destination);osc.start(now);osc.stop(now+dur);
  }catch(err){}
}

// --- Música de fundo: um tema instrumental original por mapa + lobby + luta de chefão ---
// (tudo sintetizado ao vivo via Web Audio, nenhuma melodia de terceiros é reproduzida.)
let musicState=null;
let currentThemeId=null;
const MUSIC_STEPS_PER_BAR=8;
const MUSIC_THEMES={
  // Lobby/menus: alegre e simples, progressão I-V-vi-IV em Dó maior.
  lobby:{bpm:126,
    chords:[{bass:48,tones:[60,64,67,72]},{bass:43,tones:[55,59,62,67]},{bass:45,tones:[57,60,64,69]},{bass:41,tones:[53,57,60,65]}],
    pattern:[0,2,1,2,0,3,2,1],bassSteps:[0,4],melodyType:'triangle',bassType:'sine',
    melodyGain:.085,bassGain:.065,shaker:true,shakerGain:.035},
  // Bosque dos Gatinhos: o mais saltitante/infantil dos mapas Iniciantes, I-IV-V-I.
  grove:{bpm:132,
    chords:[{bass:48,tones:[60,64,67,72]},{bass:41,tones:[53,57,60,65]},{bass:43,tones:[55,59,62,67]},{bass:48,tones:[60,64,67,72]}],
    pattern:[0,1,2,1,0,2,3,2],bassSteps:[0,4],melodyType:'triangle',bassType:'sine',
    melodyGain:.085,bassGain:.06,shaker:true,shakerGain:.03},
  // Serra Felina: mais frio/aéreo — tom mais suave (sine), mais lento, sem shaker.
  ridge:{bpm:116,
    chords:[{bass:45,tones:[57,60,64,69]},{bass:41,tones:[53,57,60,65]},{bass:48,tones:[60,64,67,72]},{bass:43,tones:[55,59,62,67]}],
    pattern:[0,2,3,2,0,1,2,1],bassSteps:[0,4],melodyType:'sine',bassType:'sine',
    melodyGain:.078,bassGain:.058,shaker:false,shakerGain:0},
  // Pedágio da Meia-Noite: clima noturno/meio jazzy — menor, com pausas sincopadas (-1 = silêncio).
  toll:{bpm:110,
    chords:[{bass:45,tones:[57,60,64,69]},{bass:41,tones:[53,56,60,65]},{bass:43,tones:[55,59,62,67]},{bass:45,tones:[57,60,64,69]}],
    pattern:[0,-1,2,1,-1,2,3,-1],bassSteps:[0,4],melodyType:'square',bassType:'sine',
    melodyGain:.058,bassGain:.06,shaker:true,shakerGain:.02},
  // Desfiladeiro Escaldante: mapa Mediano — mais rápido e "quente", baixo em corcheias, tom mais áspero.
  canyon:{bpm:142,
    chords:[{bass:40,tones:[52,55,59,64]},{bass:36,tones:[48,52,55,60]},{bass:43,tones:[55,59,62,67]},{bass:38,tones:[50,53,57,62]}],
    pattern:[0,2,1,3,0,2,1,3],bassSteps:[0,2,4,6],melodyType:'sawtooth',bassType:'sawtooth',
    melodyGain:.065,bassGain:.07,shaker:true,shakerGain:.04},
  // Vale Bifurcado (Difícil): menor, mais urgente que os mapas Iniciantes/Mediano —
  // duas trilhas simultâneas pra defender exigem um clima mais tenso o tempo todo.
  fork:{bpm:136,
    chords:[{bass:38,tones:[50,53,57,62]},{bass:34,tones:[46,50,53,58]},{bass:41,tones:[53,56,60,65]},{bass:36,tones:[48,51,55,60]}],
    pattern:[0,2,1,3,0,2,3,1],bassSteps:[0,4],melodyType:'triangle',bassType:'sawtooth',
    melodyGain:.075,bassGain:.065,shaker:true,shakerGain:.03},
  // Passagem Cega (Impossível): esparso e abafado — poucas notas, bem espaçadas, clima de neblina.
  blind:{bpm:98,
    chords:[{bass:33,tones:[45,48,52,55]},{bass:29,tones:[41,44,48,51]},{bass:31,tones:[43,46,50,53]},{bass:33,tones:[45,48,52,55]}],
    pattern:[0,-1,-1,2,-1,1,-1,-1],bassSteps:[0],melodyType:'sine',bassType:'sine',
    melodyGain:.055,bassGain:.05,shaker:false,shakerGain:0},
  // Chefão: tenso e urgente — menor, andamento acelerado, baixo pulsando em toda corcheia.
  bossFight:{bpm:150,
    chords:[{bass:33,tones:[45,48,52,57]},{bass:33,tones:[45,48,52,57]},{bass:29,tones:[41,44,48,53]},{bass:31,tones:[43,46,50,55]}],
    pattern:[0,3,2,3,0,3,1,3],bassSteps:[0,1,2,3,4,5,6,7],melodyType:'sawtooth',bassType:'square',
    melodyGain:.07,bassGain:.05,shaker:true,shakerGain:.045}
};
// Novos mapas reutilizam famílias musicais compatíveis com seus ambientes, mantendo o jogo leve.
Object.assign(MUSIC_THEMES,{
  meadow:MUSIC_THEMES.grove, creek:MUSIC_THEMES.grove, garden:MUSIC_THEMES.ridge,
  harbor:MUSIC_THEMES.toll, ruins:MUSIC_THEMES.canyon, factory:MUSIC_THEMES.canyon,
  storm:MUSIC_THEMES.fork, church:MUSIC_THEMES.blind
});
function midiFreq(m){ return 440*Math.pow(2,(m-69)/12); }
function musicPluck(ctx,dest,freq,time,dur,peak,type){
  const osc=ctx.createOscillator(),gain=ctx.createGain();
  osc.type=type;osc.frequency.setValueAtTime(freq,time);
  gain.gain.setValueAtTime(.0001,time);
  gain.gain.linearRampToValueAtTime(peak,time+.008);
  gain.gain.exponentialRampToValueAtTime(.0001,time+dur);
  osc.connect(gain);gain.connect(dest);
  osc.start(time);osc.stop(time+dur+.02);
}
function musicShaker(ctx,dest,time,peak){
  const size=Math.floor(ctx.sampleRate*.045);
  const buffer=ctx.createBuffer(1,size,ctx.sampleRate);
  const data=buffer.getChannelData(0);
  for(let i=0;i<size;i++) data[i]=(Math.random()*2-1)*(1-i/size);
  const noise=ctx.createBufferSource();noise.buffer=buffer;
  const hp=ctx.createBiquadFilter();hp.type='highpass';hp.frequency.value=6500;
  const gain=ctx.createGain();
  gain.gain.setValueAtTime(peak||.03,time);
  gain.gain.exponentialRampToValueAtTime(.0001,time+.045);
  noise.connect(hp);hp.connect(gain);gain.connect(dest);
  noise.start(time);noise.stop(time+.05);
}
function scheduleMusicSteps(){
  if(!musicState)return;
  const {ctx,theme}=musicState,stepDur=60/theme.bpm/2;
  while(musicState.nextTime<ctx.currentTime+.15){
    const step=musicState.step%MUSIC_STEPS_PER_BAR;
    const bar=Math.floor(musicState.step/MUSIC_STEPS_PER_BAR)%theme.chords.length;
    const chord=theme.chords[bar],time=musicState.nextTime,toneIdx=theme.pattern[step];
    if(toneIdx>=0)musicPluck(ctx,musicState.gain,midiFreq(chord.tones[toneIdx]),time,stepDur*.92,theme.melodyGain,theme.melodyType);
    if(theme.bassSteps.includes(step))musicPluck(ctx,musicState.gain,midiFreq(chord.bass),time,stepDur*1.8,theme.bassGain,theme.bassType);
    if(theme.shaker&&step%2===1)musicShaker(ctx,musicState.gain,time,theme.shakerGain);
    musicState.step++;musicState.nextTime+=stepDur;
  }
  musicState.timer=setTimeout(scheduleMusicSteps,30);
}
function startThemeAudio(themeId,fadeMs){
  const ctx=ensureAudioCtx();
  if(!ctx)return;
  const theme=MUSIC_THEMES[themeId]||MUSIC_THEMES.lobby;
  const gain=ctx.createGain();
  gain.gain.value=0;
  gain.connect(ctx.destination);
  gain.gain.linearRampToValueAtTime(musicVolume(),ctx.currentTime+(fadeMs||500)/1000);
  musicState={ctx,gain,theme,step:0,nextTime:ctx.currentTime+.05,timer:null};
  currentThemeId=themeId;
  scheduleMusicSteps();
}
function playMusicTheme(themeId){
  if(!MUSIC_THEMES[themeId])themeId='lobby';
  if(musicVolume()<=0){currentThemeId=themeId;return;}
  if(currentThemeId===themeId&&musicState)return;
  const ctx=ensureAudioCtx();
  if(!ctx)return;
  if(musicState){
    const old=musicState;
    musicState=null; // interrompe o scheduler antigo (a checagem no topo de scheduleMusicSteps encerra o loop)
    try{
      const now=old.ctx.currentTime;
      old.gain.gain.cancelScheduledValues(now);
      old.gain.gain.setValueAtTime(old.gain.gain.value,now);
      old.gain.gain.linearRampToValueAtTime(0,now+.4);
    }catch(err){}
    setTimeout(()=>{try{old.gain.disconnect();}catch(err){}},450);
    setTimeout(()=>startThemeAudio(themeId,400),120);
  }else{
    startThemeAudio(themeId,500);
  }
}
function startMusic(){
  if(musicVolume()<=0)return;
  playMusicTheme(currentThemeId||'lobby');
}
function stopMusic(){
  if(!musicState)return;
  clearTimeout(musicState.timer);
  try{musicState.gain.disconnect();}catch(err){}
  musicState=null;
}
function updateMusicVolume(){
  if(!musicState)return;
  musicState.gain.gain.setTargetAtTime(musicVolume(),musicState.ctx.currentTime,.2);
}
function unlockAudioOnce(){
  ensureAudioCtx();
  if(musicVolume()>0)startMusic();
  document.removeEventListener('pointerdown',unlockAudioOnce);
  document.removeEventListener('keydown',unlockAudioOnce);
}
document.addEventListener('pointerdown',unlockAudioOnce,{once:true});
document.addEventListener('keydown',unlockAudioOnce,{once:true});


function saveProfile(refresh=true){
  window.CatoonsIdentity.sync(profile);
  let saved=cloudSaves?.persist(profile);
  if(saved==null){
    try{localStorage.setItem(SAVE_KEY,JSON.stringify(profile));saved=true;}
    catch(err){saved=false;console.warn('Não foi possível salvar o progresso local.',err);}
  }
  if(refresh)renderProfileUi();
  return saved;
}

function mapStars(id){ return difficultyOrder.filter(d=>profile.maps[id].cleared[d]).length; }
function totalStars(){ return Object.keys(maps).reduce((sum,id)=>sum+mapStars(id),0); }
function totalWins(){ return Object.values(profile.maps).reduce((sum,m)=>sum+(m.wins||0),0); }
function isTowerUnlocked(id){ const t=types[id];if(!t)return false;if(t.secret&&!profile.secretUnlocks?.[id])return false;if(t.exclusive&&!profile.exclusiveUnlocks?.[id])return false;return profile.level>=t.unlockLevel; }
function discoverSecretUnlocks(){
  if(!profile.secretUnlocks)profile.secretUnlocks={boomerang:false,alchemist:false,chronomancer:false,demonking:false,mister:false};
  const unlocked=[];
  for(const [id,categoryId] of Object.entries(SECRET_TOWER_RULES)){
    if(profile.secretUnlocks[id])continue;
    if(categoryMasteredForProfile(profile,categoryId)){profile.secretUnlocks[id]=true;unlocked.push(id);}
  }
  return unlocked;
}
let secretRevealQueue=[];
function queueSecretReveals(ids){if(!ids||!ids.length)return;secretRevealQueue.push(...ids);showNextSecretReveal();}
function showNextSecretReveal(){
  const modal=$('#secret-unlock-modal');if(!modal||modal.classList.contains('visible')||!secretRevealQueue.length)return;
  const id=secretRevealQueue.shift(),t=types[id];if(!t)return showNextSecretReveal();
  if($('#secret-unlock-icon'))$('#secret-unlock-icon').innerHTML=catPortrait(id,t.icon);
  if($('#secret-unlock-name'))$('#secret-unlock-name').textContent=t.name;
  if($('#secret-unlock-role'))$('#secret-unlock-role').textContent=t.role;
  if($('#secret-unlock-text'))$('#secret-unlock-text').textContent=$t('Um novo Gatinho Secreto foi descoberto e agora pode ser usado nas partidas.');
  modal.classList.add('visible');modal.setAttribute('aria-hidden','false');sfx('win');
}
function closeSecretReveal(){
  const modal=$('#secret-unlock-modal');if(!modal)return;modal.classList.remove('visible');modal.setAttribute('aria-hidden','true');renderProfileUi();setTimeout(showNextSecretReveal,120);
}

function xpPercent(){
  const need=requiredXp(profile.level);
  return Math.max(0,Math.min(100,(profile.xp/need)*100));
}

function grantXp(amount){
  amount=Math.max(0,Math.floor(amount||0));
  profile.xp+=amount;
  const levels=[];
  let need=requiredXp(profile.level);
  while(profile.xp>=need){
    profile.xp-=need;
    profile.level++;
    levels.push(profile.level);
    need=requiredXp(profile.level);
  }
  return levels;
}

function nextUnlock(){
  const locked=[...Object.values(types).map(t=>({level:t.unlockLevel,name:t.name})),
    ...Object.entries(MODE_LEVEL_REQUIREMENTS).map(([mode,level])=>({level,name:$t(mode==='infinite'?'Infinito':'Boss diário')}))]
    .filter(item=>item.level>profile.level).sort((a,b)=>a.level-b.level);
  if(!locked.length) return $t('Todos os gatinhos atuais já foram liberados.');
  const level=locked[0].level;
  const names=locked.filter(item=>item.level===level).map(item=>item.name).join(', ');
  return $T`Próximo: ${names} no nível ${level}`;
}

function starMarkup(mapId){
  return difficultyOrder.map(d=>`<span class="map-star ${profile.maps[mapId].cleared[d]?'cleared':''}" title="${difficulties[d].name}${profile.maps[mapId].cleared[d]?$t(' concluído'):$t(' não concluído')}">★</span>`).join('');
}

function setScreen(id,pushHistory=true){
  const previous=document.body.dataset.screen;
  const fromMenu=$('#nav-more').contains(document.activeElement);
  $$('button[data-screen]').forEach(btn=>{const active=btn.dataset.screen===id;btn.classList.toggle('active',active);if(active)btn.setAttribute('aria-current','page');else btn.removeAttribute('aria-current');});
  $('.main-tabs>[data-screen="cats"]').classList.toggle('active',['cats','heroes','powers'].includes(id));
  $('#nav-more').open=false;$('#nav-more').classList.toggle('secondary-active',['event','profile','cosmetics','tutorial'].includes(id));
  $$('.screen').forEach(screen=>screen.classList.toggle('active',screen.id===`screen-${id}`));
  document.body.classList.toggle('in-game',id==='game');
  document.body.dataset.screen=id;
  if(id!=='game')hideMatchTutorialOverlay();
  if(pushHistory){
    try{history.pushState({screen:id},'',`#${id}`);}catch(err){}
  }
  if(id==='play') renderMapLobby();
  if(id==='hub') renderHub();
  if(id==='rogue')renderRogueLobby();
  if(id==='event') renderEventLobby();
  if(id==='profile'||id==='cosmetics')window.CatoonsIdentity.render(profile);
  if(id==='cats') renderCatCollection();
  if(id==='heroes') renderHeroCollection();
  if(id==='powers') renderPowerShop();
  if(id==='tutorial') renderTutorial();
  if(id==='missions') renderMissions();
  if(id==='training') personalTd?.renderTrainingLobby();
  // A tela "game" já troca a música pro tema do mapa (via reset()/loadSelection); qualquer
  // outra tela volta pro tema de lobby.
  if(id!=='game') playMusicTheme('lobby');
  const active=$(`#screen-${id}`);if(active)active.scrollTop=0;
  if(['cats','heroes','powers'].includes(id)&&!active.querySelector('.collection-subnav')){
    const nav=document.createElement('nav');nav.className='collection-subnav';nav.setAttribute('aria-label',$t('Coleção'));
    nav.innerHTML=[['cats','collection','Gatinhos'],['heroes','crown','Heróis'],['powers','power','Poderes']].map(([screen,icon,label])=>'<button type="button" data-go-screen="'+screen+'" class="'+(id===screen?'active':'')+'" '+(id===screen?'aria-current="page"':'')+'>'+Visuals.icon(icon)+$t(label)+'</button>').join('');
    active.querySelector('.panel-head').insertAdjacentElement('afterend',nav);
  }
  Visuals.hydrateCurrency(active);Visuals.mount(active);
  if(fromMenu)($('.main-tabs>[data-screen="'+id+'"]')||(['heroes','powers'].includes(id)?$('.main-tabs>[data-screen="cats"]'):$('#nav-more summary'))).focus({preventScroll:true});
  if(id==='profile')cloudSaves?.refresh();
  else if(previous==='game'&&id!=='game')cloudSaves?.resume();
}

function renderHub(){
  renderCheckpoints();
  renderScenarioCards('hub');
  const need=requiredXp(profile.level),pct=xpPercent();
  if($('#hub-level')) $('#hub-level').textContent=profile.level;
  if($('#hub-xp-text')) $('#hub-xp-text').textContent=`${profile.xp}/${need} XP`;
  if($('#hub-next-unlock')) $('#hub-next-unlock').textContent=nextUnlock();
  if($('#hub-xp-fill')) $('#hub-xp-fill').style.width=`${pct}%`;
  const root=$('#hub-summary');
  if(root){
    root.innerHTML=$T`
      <div class="summary-card"><span>Nível</span><b>🎖️ ${profile.level}</b></div>
      <div class="summary-card"><span>Estrelas de dificuldade</span><b>⭐ ${totalStars()}/${Object.keys(maps).length*3}</b></div>
      <div class="summary-card"><span>Vitórias</span><b>🏆 ${totalWins()}</b></div>
      <div class="summary-card"><span>Moedas</span><b>🪙 ${profile.coins}</b></div>`;
  }
}

function renderRelicLoadout(){
  const data=profile.rogue;
  $('#campaign-relics').hidden=lobbySelection.mode!=='campaign';
  $('#campaign-relics-title').textContent=$t('Relíquias')+' · '+data.equipped.length+'/2';
  $('#campaign-relic-options').innerHTML=Rogue.relics.filter(r=>data.owned.includes(r.id)).map(r=>'<button type="button" data-relic-equip="'+r.id+'" aria-pressed="'+data.equipped.includes(r.id)+'" '+(!data.equipped.includes(r.id)&&data.equipped.length>=2?'disabled':'')+' title="'+EventRules.escape($t(r.description))+'">'+Visuals.icon(r.icon)+$t(r.name)+'</button>').join('')||'<p class="objective-help">'+$t('Conquiste relíquias na expedição Extrema.')+'</p>';
}
function renderRogueLobby(){
  const data=profile.rogue;
  $$('[data-rogue-variant]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.rogueVariant===rogueVariant)));
  $('#rogue-route').innerHTML=Rogue.maps.map((id,i)=>'<article><div class="map-preview preview-'+id+'">'+mapPreviewArt(id)+'</div><div><small>'+$t('Etapa')+' '+(i+1)+'/4 · 6 '+$t('rodadas')+'</small><b>'+maps[id].name+'</b><small>'+Visuals.icon(Rogue.relics[i].icon)+' '+$t(Rogue.relics[i].name)+'</small></div></article>').join('');
  $('#relic-equipped-count').textContent=data.equipped.length+'/2 '+$t('equipadas');
  $('#relic-collection').innerHTML=Rogue.relics.map((r,i)=>{const owned=data.owned.includes(r.id),equipped=data.equipped.includes(r.id);return '<article class="relic-card '+(equipped?'equipped':owned?'':'locked')+'"><span>'+Visuals.icon(r.icon)+'</span><h4>'+$t(r.name)+'</h4><p>'+$t(r.description)+'</p><small>'+(owned?$t('Conquistada'):$t('Vença na Extrema')+' · '+maps[Rogue.maps[i]].name)+'</small><button type="button" data-relic-equip="'+r.id+'" '+(!owned||!equipped&&data.equipped.length>=2?'disabled':'')+'>'+$t(equipped?'✓ Equipada':owned?'Equipar na campanha':'Bloqueada')+'</button></article>';}).join('');
  $('#rogue-start').disabled=roomBusy();$('#rogue-resume').hidden=!profile.checkpoints.rogue;$('#rogue-resume').disabled=roomBusy();
  $('#rogue-lobby-status').textContent=roomBusy()?$t('Saia da sala cooperativa para jogar a expedição solo.'):$t(rogueVariant==='extreme'?'Extrema: mais balões e velocidade. Cada etapa vencida conquista uma relíquia permanente.':'Normal: aprenda as cartas e a travessia. Relíquias são conquistadas na Extrema.');
}
function renderCheckpoints(){
  const root=$('#solo-checkpoints');if(!root)return;
  const slots=Object.values(profile.checkpoints);
  root.hidden=!slots.length;
  root.innerHTML=slots.map(slot=>{
    const raid=slot.mode==='boss-event',name=raid?EventRules.bosses[slot.eventBossId].name:maps[slot.map].name;
    const detail=slot.mode==='rogue'?'Roguelike · '+$t(slot.rogue.variant==='extreme'?'Extrema':'Normal')+' · '+$t('Etapa')+' '+(slot.rogue.stage+1)+'/4':raid?($t(EventRules.eventFormat(slot.eventVariant,slot.eventRulesVersion??0).name)+(slot.eventRulesVersion?'':' · '+$t('regras anteriores')))
      :[slot.mode==='random'?$t('Caixinha Misteriosa'):'',difficulties[slot.difficulty].name].filter(Boolean).join(' · ');
    const locked=!modeUnlocked(slot.mode);
    return `<article class="checkpoint-card"><div><small>${$t('PARTIDA SOLO SALVA')}</small><h3>${name} · ${detail}</h3><span>${$T`Próxima rodada: ${slot.wave+1}`} · ❤ ${slot.lives} · 🐟 ${Math.floor(slot.money)}</span></div><button type="button" class="primary" data-checkpoint-mode="${slot.mode}" ${locked?'disabled':''}>${locked?'🔒 '+modeLevelLabel(slot.mode):$t('▶ Continuar partida')}</button></article>`;
  }).join('');
}

function renderScenarioCards(screen,calendar=Fieldwork.period()){
  const root=$(`[data-scenarios="${screen}"]`);
  root.dataset.week=calendar.weekKey;
  const weekly=Fieldwork.weeklyChallenge(calendar),isMissions=screen==='missions';
  if(screen==='hub'){
    const modes=[
      {title:'Campanha',description:'Escolha um mapa e conquiste estrelas.',image:'grove',attribute:'data-select-mode="campaign"',style:'campaign',symbol:'⚑'},
      {title:'Infinito',description:'Veja até onde sua defesa aguenta.',image:'storm',attribute:'data-select-mode="infinite"',style:'infinite',symbol:'∞',mode:'infinite'},
      {title:'Caixinha Misteriosa',description:'Sorteie sua equipe com caixas de 200 salmões.',image:'garden',attribute:'data-select-mode="random"',style:'random',symbol:'?'},
      {title:'Boss diário',description:'Enfrente o chefe do dia, solo ou com amigos.',image:'harbor',attribute:'data-go-screen="event"',style:'boss',symbol:'♛',mode:'boss-event'},
      {title:'Desafio semanal',description:'Equipe limitada e recompensa semanal.',image:weekly.map,attribute:'data-scenario-action="details"',style:'weekly',symbol:'◷'},
      {title:'Modo treino',description:'Experimente gatinhos e inimigos livremente.',image:'meadow',attribute:'data-go-screen="training"',style:'training',symbol:'⚙'},
      {title:'Roguelike',description:'Quatro mapas, cartas e relíquias para a campanha.',image:'church',attribute:'data-go-screen="rogue"',style:'rogue',symbol:'◇'}
    ];
    root.innerHTML=(profile.scenarios.introWon?'':`
      <article class="hub-first-match">
        <div><small>${$t('Comece por aqui')}</small><h3>${$t('Primeira Patrulha')}</h3><p>${$t('Aprenda o básico em 7 rodadas.')}</p></div>
        <button type="button" class="primary" data-scenario-action="intro">${$t('Começar patrulha')} →</button>
      </article>`)+`
      <div class="hub-mode-grid">${modes.map(mode=>`
        <button type="button" class="hub-mode-card mode-${mode.style} ${mode.mode&&!modeUnlocked(mode.mode)?'mode-locked':''}" ${mode.attribute} ${mode.mode&&!modeUnlocked(mode.mode)?'disabled':''}>
          <span class="hub-mode-art" aria-hidden="true"><img src="${mapArtUrl(mode.image)}" alt="" decoding="async"><i>${Visuals.icon(({campaign:'flag',infinite:'infinity',random:'mystery',boss:'crown',weekly:'clock',training:'target',rogue:'book'})[mode.style])}</i></span>
          <span class="hub-mode-copy"><b>${$t(mode.title)}</b><small>${$t(mode.description)}</small>${mode.mode&&!modeUnlocked(mode.mode)?`<strong class="mode-level-label">🔒 ${modeLevelLabel(mode.mode)} · ${profile.level}/${MODE_LEVEL_REQUIREMENTS[mode.mode]}</strong>`:''}</span>
          <span class="hub-mode-arrow" aria-hidden="true">${mode.mode&&!modeUnlocked(mode.mode)?'🔒':'→'}</span>
        </button>`).join('')}</div>`;
    return;
  }
  const cards=screen==='play'||(!isMissions&&!profile.scenarios.introWon)?[Fieldwork.intro,weekly]:[weekly];
  root.innerHTML=cards.map(scenario=>{
    const challenge=Boolean(scenario.weekKey);
    const won=challenge?profile.scenarios.weeklyWins.includes(scenario.weekKey):profile.scenarios.introWon;
    const details=challenge
      ?`<p>${$t('Equipe fixa, sem heróis, poderes ou bônus de maestria.')}</p>
        <p class="scenario-roster">${$t('Equipe disponível')} · ${scenario.roster.map(id=>types[id].name).join(' · ')}</p>
        <small>${$t('Toda segunda, à meia-noite de Brasília.')}</small>`
      :`<p>${$t('Aprenda a posicionar e evoluir gatinhos. Derrube o Mini Dirigível na última rodada.')}</p>`;
    const limits=challenge?`<span>${scenario.limit} ${$t('em campo')} · ${scenario.perType} ${$t('por tipo')}</span><span>♥ ${scenario.lives}</span>`:'';
    const action=challenge&&!isMissions?'details':challenge?'weekly':'intro';
    const label=action==='details'?'Detalhes do desafio':won?'Jogar de novo':challenge?'Jogar desafio':'Começar patrulha';
    return `<article class="scenario-card ${challenge?'scenario-weekly':'scenario-intro'}">
      <img class="scenario-background" src="${mapArtUrl(scenario.map)}" alt="" decoding="async">
      <div class="scenario-copy">
        <span class="eyebrow">${$t(challenge?'Desafio semanal':'Primeira partida')}</span>
        <h3>${$t(scenario.name)}</h3>
        <div class="scenario-stats"><span>${maps[scenario.map].name}</span><span>${$T`${scenario.rounds} rodadas`}</span>${limits}</div>
        ${challenge&&!isMissions?'':details}
        <small>${won?'✓ '+$t('Recompensa recebida'):$t('Primeira vitória')+' · 🪙 '+scenario.coins}</small>
      </div>
      <button type="button" class="primary" data-scenario-action="${action}">${$t(label)} →</button>
    </article>`;
  }).join('');
}

function renderMissions(){
  const root=$('#daily-missions'),weekly=$('#weekly-mission');if(!root||!weekly)return;
  const calendar=Fieldwork.period(),track=Fieldwork.normalize(profile.missions,calendar);
  renderScenarioCards('missions',calendar);
  root.dataset.day=calendar.dayKey;
  const labels={rounds:$t('Conclua rodadas'),pops:$t('Estoure balões'),armor:$t('Rompa blindagens'),camo:$t('Estoure balões camuflados'),win:$t('Vença um mapa da campanha'),boss:$t('Derrote uma invasão do evento ou um chefão da campanha'),mixedWin:$t('Vença na campanha com duas categorias de gatinhos em campo')};
  root.innerHTML=calendar.tasks.map(task=>{
    const progress=track.progress[task.id],done=progress===task.goal;
    return `<article class="fieldwork-card${done?' earned':''}"><h3>${labels[task.id]}</h3><progress value="${progress}" max="${task.goal}" aria-label="${labels[task.id]}"></progress><div><span>${progress}/${task.goal}</span><b>${done?$t('✓ Recebido'):'🪙 +'+task.coins}</b></div></article>`;
  }).join('');
  weekly.classList.toggle('earned',track.weekly===Fieldwork.weeklyGoal);
  weekly.innerHTML=`<h3>🏅 ${$t('Patrulha da Semana')}</h3><p>${$t('Conclua 10 missões entre segunda e domingo. O primeiro resgate também libera o broche no perfil.')}</p><progress value="${track.weekly}" max="${Fieldwork.weeklyGoal}" aria-label="${$t('Progresso semanal')}"></progress><div><span>${track.weekly}/${Fieldwork.weeklyGoal}</span><b>${track.weekly===Fieldwork.weeklyGoal?$t('✓ Recebido'):'🪙 +'+Fieldwork.weeklyCoins}</b></div>`;
}

function infiniteBestFor(mapId,diffId){
  return Math.max(0,Math.floor(Number(profile.infiniteBest?.[mapId]?.[diffId])||0));
}

function mapObjectiveTitle(id){
  return $t({trio:'Equipe enxuta',budget:'Economia de salmões',noSales:'Sem despedidas'}[id]);
}
function mapObjectiveMarkup(map,difficulty,{stats=null,victory=false,earned=[],rounds=null}={}){
  const completed=profile.maps[map].objectives[difficulty];
  const objectives=Fieldwork.mapObjectives(rounds??mapRounds(map,difficulty),towerPriceMultiplier(map));
  const rows=objectives.map(o=>{
    const fresh=earned.some(reward=>reward.id===o.id),done=completed.includes(o.id);
    const met=stats&&Fieldwork.meetsMapObjective(o,stats);
    const description=o.id==='trio'?$t('Vença colocando até 3 unidades no total. Herói e gatinhos vendidos também contam.'):
      o.id==='noSales'?$t('Vença sem vender nenhum gatinho.'):
      $t('Vença gastando até')+' 🐟 '+o.goal.toLocaleString(I18N_LANG==='en'?'en-US':'pt-BR')+'.';
    const amount=stats?(o.id==='trio'?stats.placed+' / 3 · '+$t('unidades colocadas'):
      o.id==='budget'?Math.ceil(stats.spent)+' / '+o.goal+' · '+$t('salmões gastos'):
      stats.sales+' · '+$t('vendas')):'';
    const status=fresh?$t('Novo objetivo concluído')+' · 🪙 +'+o.coins:done?$t('Concluído anteriormente'):
      stats?$t(met&&!victory?'Condição mantida':'Tente na próxima partida'):'🪙 +'+o.coins;
    return `<li data-map-objective="${o.id}" class="${fresh?'objective-new':done?'objective-done':stats&&!met?'objective-missed':''}"><span class="objective-symbol" aria-hidden="true">${done?'✓':stats&&!met?'−':'◇'}</span><div><b>${mapObjectiveTitle(o.id)}</b><p>${description}</p>${amount?`<small>${amount}</small>`:''}<strong class="objective-status">${status}</strong></div></li>`;
  }).join('');
  return '<p class="objective-help">'+$t('Bônus da campanha solo, por mapa e dificuldade. Pode concluir em vitórias diferentes. Cada objetivo paga uma vez.')+'</p><ul class="objective-list">'+rows+'</ul><p class="objective-help">'+$t('Compras, upgrades e níveis comprados do herói contam. Vendas não devolvem orçamento.')+'</p>';
}
function renderMapLobby(){
  renderRelicLoadout();
  renderRoomLevelBadges();
  renderScenarioCards('play');
  const infinite=lobbySelection.mode==='infinite',random=lobbySelection.mode==='random',busy=roomBusy();
  const category=MAP_CATEGORIES.find(c=>c.id===lobbySelection.category)||MAP_CATEGORIES[0];
  const availableMapIds=category.maps.filter(id=>maps[id]);
  const categoryHasMaps=availableMapIds.length>0;

  const categoryPicker=$('#map-category-picker');
  if(categoryPicker){
    categoryPicker.innerHTML=MAP_CATEGORIES.map(c=>`<button type="button" class="map-category-button ${category.id===c.id?'selected':''}" data-map-category="${c.id}" aria-pressed="${category.id===c.id}"><b>${c.name}</b></button>`).join('');
    $$('[data-map-category]').forEach(btn=>btn.onclick=()=>{
      sfx('ui');
      lobbySelection.category=btn.dataset.mapCategory;
      const next=MAP_CATEGORIES.find(c=>c.id===lobbySelection.category)||MAP_CATEGORIES[0];
      if(next.maps.length&&!next.maps.includes(lobbySelection.map))lobbySelection.map=next.maps[0];
      renderMapLobby();
      $('#map-selection-grid').scrollLeft=0;
    });
  }
  const categoryNote=$('#map-category-note');
  if(categoryNote){
    categoryNote.hidden=random||!categoryHasMaps;
    categoryNote.textContent=$T`🐾 Gatinhos: ${towerPriceDeltaLabel(category.maps[0]||'grove')}.`;
  }

  const root=$('#map-selection-grid');
  if(root){
    const visibleMaps=availableMapIds.join(',');
    if(!categoryHasMaps){
      root.innerHTML=$T`<div class="map-category-empty"><span>${category.icon}</span><div><b>Mapas ${category.name} em desenvolvimento</b><p>Esta categoria já está preparada para receber novos mapas sem misturar com os três mapas Iniciantes.</p></div></div>`;
    }else if(root.dataset.visibleMaps!==visibleMaps){
      root.innerHTML=availableMapIds.map(id=>`
        <button type="button" class="map-choice" data-map-choice="${id}">
          <div class="map-preview preview-${id}">${mapPreviewArt(id)}<span class="map-preview-label"></span></div>
          <div class="map-choice-body">
            <h3>${maps[id].name}</h3>
            <div class="map-star-row"></div>
          </div>
        </button>`).join('');
      $$('[data-map-choice]').forEach(btn=>btn.onclick=()=>{
        lobbySelection.map=btn.dataset.mapChoice;
        renderMapLobby();
      });
    }
    root.dataset.visibleMaps=visibleMaps;
    $$('[data-map-choice]').forEach(btn=>{
      const id=btn.dataset.mapChoice,selected=lobbySelection.map===id;
      btn.classList.toggle('selected',selected);
      btn.setAttribute('aria-pressed',String(selected));
      btn.querySelector('.map-preview-label').textContent=infinite
        ?$T`∞ sem limite • recorde ${infiniteBestFor(id,lobbySelection.difficulty)}`
        :$T`${mapRounds(id,lobbySelection.difficulty)} rodadas`;
      const stars=btn.querySelector('.map-star-row');
      stars.hidden=random||infinite;
      if(!stars.hidden)stars.innerHTML=starMarkup(id)+`<small class="map-objective-count" title="${$t('Objetivos opcionais')}">◇ ${profile.maps[id].objectives[lobbySelection.difficulty].length}/3</small>`;
    });
  }

  const modePicker=$('#mode-picker');
  if(modePicker){
    $$('[data-game-mode]').forEach(btn=>{
      const active=btn.dataset.gameMode===lobbySelection.mode;
      const locked=!modeUnlocked(btn.dataset.gameMode);
      btn.disabled=locked;
      btn.textContent=$t(btn.dataset.gameMode==='infinite'?'Infinito':btn.dataset.gameMode==='random'?'Caixinha Misteriosa':'Campanha')+(locked?' · 🔒 '+modeLevelLabel(btn.dataset.gameMode):'');
      btn.classList.toggle('selected',active);btn.setAttribute('aria-pressed',String(active));
    });
    $$('[data-game-mode]').forEach(btn=>btn.onclick=()=>{
      if(!modeUnlocked(btn.dataset.gameMode))return;
      sfx('ui');lobbySelection.mode=btn.dataset.gameMode;renderMapLobby();
    });
  }
  const modeDescription=$('#mode-description');
  if(modeDescription)modeDescription.textContent=random
    ?$t(busy?'O modo Caixinha Misteriosa é solo. Saia da sala para iniciar.':'Cada caixa custa 200 salmões. Escolha o lugar antes de descobrir o gatinho.')
    :$t(infinite?'Supere seu recorde.':'Vença a fase.');

  const modeNotice=$('#play-mode-lock');
  modeNotice.hidden=teamModeUnlocked(lobbySelection.mode);
  modeNotice.textContent=modeNotice.hidden?'':teamModeLevelNotice(lobbySelection.mode);
  const picker=$('#difficulty-picker');
  if(picker){
    picker.innerHTML=difficultyOrder.map(d=>{
      const diff=difficulties[d],cleared=profile.maps[lobbySelection.map]?.cleared?.[d]||false;
      return `<button type="button" class="difficulty-button ${lobbySelection.difficulty===d?'selected':''}" data-difficulty="${d}" aria-pressed="${lobbySelection.difficulty===d}" ${categoryHasMaps?'':'disabled'}>
        <b>${!random&&!infinite&&cleared?'★ ':''}${diff.name}</b>
      </button>`;
    }).join('');
    $$('[data-difficulty]').forEach(btn=>btn.onclick=()=>{
      lobbySelection.difficulty=btn.dataset.difficulty;
      renderMapLobby();
    });
  }

  const objectivePanel=$('#map-objectives');
  const identity=Fieldwork.mapIdentities[lobbySelection.map],identityPanel=$('#map-identity');
  identityPanel.hidden=!identity||infinite;
  if(!identityPanel.hidden)identityPanel.innerHTML='<b>'+$t(identity.name)+'</b><p>'+$t(identity.description)+'</p>';
  objectivePanel.hidden=random||infinite||busy||!categoryHasMaps;
  if(!objectivePanel.hidden){
    const count=profile.maps[lobbySelection.map].objectives[lobbySelection.difficulty].length;
    $('#map-objectives-summary').textContent=$t('Objetivos opcionais')+' · '+count+'/3'+(count===3?' ✓':'');
    $('#map-objectives-list').innerHTML=mapObjectiveMarkup(lobbySelection.map,lobbySelection.difficulty);
  }
  const firstWin=$('#first-victory-bonus');
  firstWin.hidden=random||infinite||profile.maps[lobbySelection.map].cleared[lobbySelection.difficulty];
  if(!firstWin.hidden)firstWin.textContent=$t('Primeira vitória nesta dificuldade')+' · +'+Fieldwork.firstVictoryXp(lobbySelection.difficulty)+' XP';
  const record=$('#infinite-record');
  if(record){
    record.hidden=!infinite||!categoryHasMaps;
    if(infinite&&categoryHasMaps)record.innerHTML=$T`∞ Recorde: rodada <b>${infiniteBestFor(lobbySelection.map,lobbySelection.difficulty)}</b>`;
  }
  const playEnter=$('#play-enter');
  if(playEnter){
    const guest=window.CatoonsLan?.isGuest,loading=playEnter.dataset.loading==='1';
    playEnter.textContent=loading?$t('🐾 Preparando mapa...'):guest?$t('Aguarde o anfitrião iniciar'):$t(random?'Jogar solo':'Jogar')+' →';
    playEnter.disabled=loading||!categoryHasMaps||guest||window.CatoonsLan?.recovering||random&&busy||!teamModeUnlocked(lobbySelection.mode);
    if(!modeUnlocked(lobbySelection.mode))playEnter.textContent='🔒 '+modeLevelLabel(lobbySelection.mode);
  }
  const team=$('#play-team-options');
  team.hidden=random&&!busy;
  if(busy)team.open=true;
  if($('#selected-map-badge')) $('#selected-map-badge').textContent=categoryHasMaps
    ?`${maps[lobbySelection.map].name} · ${difficulties[lobbySelection.difficulty].name}`:'';
  renderPlayHeroSummary();
}

function renderRoomPanels(info){
  const lan=window.CatoonsLan;if(!lan)return;
  const busy=['creating','joining'].includes(info.status),inRoom=info.role!=='solo',isHost=info.role==='host',members=lan.players;
  const labels={offline:'Jogue solo ou reúna sua equipe',creating:'Gerando ID da sala…',joining:'Localizando e conectando…',waiting:'Sala aberta • aguardando equipe',connected:isHost?'Equipe conectada • você é o anfitrião':'Conectado • aguarde o anfitrião',recovering:'Reconectando equipe · vaga reservada por até 60s',error:'Não foi possível conectar',closed:'Sala encerrada','signal-lost':'Serviço de salas desconectado'};
  document.body.classList.toggle('lan-connected',Boolean(info.connected));
  $$('[data-room-panel]').forEach(panel=>{
    panel.querySelector('[data-room-status]').textContent=info.status==='offline'&&panel.closest('#screen-event')?'Jogue solo ou conecte até 3 amigos':labels[info.status]||info.status;
    panel.querySelector('[data-room-status]').className='room-status '+(info.connected?'online':info.status==='error'?'error':'');
    panel.querySelector('[data-room-actions]').hidden=inRoom;
    panel.querySelector('[data-room-active]').hidden=!inRoom;
    const locked=Boolean(panel.closest('#screen-event'))&&!modeUnlocked('boss-event');
    panel.querySelector('[data-room-create]').disabled=busy||locked;
    panel.querySelector('[data-room-connect]').disabled=busy||locked;
    panel.querySelector('[data-room-id]').textContent=info.roomId||'···· ····';
    panel.querySelector('[data-room-copy]').disabled=!info.roomId||busy;
    panel.querySelector('[data-room-close]').textContent=busy?'Cancelar conexão':isHost?'Fechar sala':'Sair da sala';
    panel.querySelector('[data-room-count]').textContent=(info.playerCount||1)+'/4 jogadores';
    panel.querySelector('[data-room-help]').textContent=info.detail||(inRoom?(isHost?'Compartilhe o mesmo ID com até 3 amigos. Você escolhe quando iniciar.':'Você já está na equipe. A partida abre automaticamente quando o anfitrião iniciar.'):'Crie a sala e compartilhe o ID, ou digite o ID de um amigo. Internet para conectar; mesma rede ou VPN para jogar.');
    const slots=panel.querySelectorAll('[data-room-slot]');
    slots.forEach((slot,index)=>{const id=['host','p2','p3','p4'][index],present=inRoom&&members.includes(id),away=info.awayPlayers?.includes(id);slot.classList.toggle('occupied',present);slot.classList.toggle('recovering',Boolean(away));slot.querySelector('b').textContent=present?(id===info.localPlayerId?'Você':index===0?'Anfitrião':'Jogador '+(index+1)):'Vaga livre';slot.querySelector('small').textContent=away?'Reconectando…':present?(index===0?'Líder da equipe':'Conectado'):'Aguardando';});
  });
  renderEventLobby();renderMapLobby();
}

function initLanLobby(){
  const lan=window.CatoonsLan;if(!lan)return;
  $$('[data-room-panel]').forEach(panel=>{
    const help=panel.querySelector('[data-room-help]'),input=panel.querySelector('[data-room-input]');
    const run=async fn=>{if(panel.closest('#screen-event')&&!modeUnlocked('boss-event')){help.textContent=modeLevelNotice('boss-event');return;}try{await fn();}catch(error){help.textContent=error.message||String(error);}};
    panel.querySelector('[data-room-create]').onclick=()=>run(()=>lan.createRoom());
    panel.querySelector('[data-room-connect]').onclick=()=>run(()=>lan.joinRoom(input.value));
    input.addEventListener('input',()=>{input.value=input.value.replace(/\D/g,'').slice(0,8);});
    input.addEventListener('keydown',e=>{if(e.key==='Enter'&&!panel.querySelector('[data-room-connect]').disabled)panel.querySelector('[data-room-connect]').click();});
    panel.querySelector('[data-room-close]').onclick=()=>lan.disconnect();
    panel.querySelector('[data-room-copy]').onclick=async()=>{
      if(!lan.roomId)return;
      try{await navigator.clipboard.writeText(lan.roomId);help.textContent='ID copiado. Envie para seus amigos.';}
      catch(_){input.value=lan.roomId;panel.querySelector('[data-room-actions]').hidden=false;input.focus();input.select();help.textContent='Selecione e copie o ID: '+lan.roomId;}
    };
  });
  lan.onStatus(renderRoomPanels);
}

function initEventLobby(){
  const start=$('#event-start');if(start)start.onclick=()=>personalTd?.startEvent?.();
  $$('[data-event-variant]').forEach(button=>button.onclick=()=>{if(window.CatoonsLan?.isGuest)return;eventVariant=['easy','normal','insane'].includes(button.dataset.eventVariant)?button.dataset.eventVariant:'easy';renderEventLobby();window.CatoonsLan?.send('event-settings',{variant:eventVariant,boss:eventBossId,date:eventSchedule.dateKey});});
}

function eventPlayerCount(playerCount){return Math.max(1,Math.min(4,Number(playerCount)||1));}
function eventTeamScale(playerCount){return 1+(eventPlayerCount(playerCount)-2)*.34;}
function eventStartMoney(playerCount){return({1:650,2:500,3:425,4:350})[eventPlayerCount(playerCount)];}

function renderEventLobby(){
  renderRoomLevelBadges();
  const locked=!teamModeUnlocked('boss-event'),notice=$('#event-level-lock');
  notice.hidden=!locked;
  notice.textContent=locked?teamModeLevelNotice('boss-event')+' '+$t('Este requisito vale para cada jogador da equipe.'):'';
  $$('#screen-event [data-room-create],#screen-event [data-room-connect]').forEach(button=>button.disabled=!modeUnlocked('boss-event')||['creating','joining'].includes(window.CatoonsLan?.status));
  const lan=window.CatoonsLan,start=$('#event-start'),players=eventPlayerCount(lan?.connected?lan.playerCount:1),scale=$('#event-team-scale');
  if(!lan?.isGuest&&document.body.dataset.screen!=='game'){const previous=eventSchedule.dateKey;eventSchedule=EventRules.dailyBoss();eventBossId=eventSchedule.id;if(previous!==eventSchedule.dateKey)lan?.send('event-settings',{variant:eventVariant,boss:eventBossId,date:eventSchedule.dateKey});}
  const boss=EventRules.bosses[eventBossId],next=EventRules.bosses[eventBossId==='spine'?'eclipse':'spine'],format=EventRules.eventFormat(eventVariant);
  if($('#event-title'))$('#event-title').textContent=boss.title;if($('#event-name'))$('#event-name').textContent=boss.name;if($('#event-icon'))$('#event-icon').textContent=boss.icon;
  if($('#event-date'))$('#event-date').textContent='CHEFE ATIVO · '+eventSchedule.dateKey+' · Brasília';
  if($('#event-next-name'))$('#event-next-name').textContent=next.name;if($('#event-next-icon'))$('#event-next-icon').textContent=next.icon;
  $('#screen-event .event-lobby-panel')?.classList.toggle('eclipse',eventBossId==='eclipse');
  const art=$('#screen-event .event-boss-body>span');if(art)art.textContent=boss.icon;
  const insaneInfo=$('[data-event-variant="insane"] small');if(insaneInfo)insaneInfo.textContent=eventBossId==='eclipse'?'5× vida · 3× latas':'5× vida e escudos · 3× latas';
  if($('#event-description'))$('#event-description').textContent=$t(eventVariant==='easy'?'Uma invasão na rodada 30.':'Três invasões nas rodadas 20, 40 e 60.')+(eventVariant==='easy'?'':' '+$t('Vida: 50% / 75% / 100%.'))+' '+(eventBossId==='eclipse'?$t('A aura atordoa a categoria marcada e alimenta a cura do boss.'):$t('Quatro etapas com escudos de antiblindagem, camuflagem, fogo/laser e dano livre.'));
  const preview=$('#screen-event .event-phase-preview');if(preview)preview.innerHTML=eventBossId==='eclipse'?Object.values(EventRules.classes).map((c,i)=>'<span>'+(i+1)+' · '+c.icon+' '+c.name+'</span>').join(''):'<span>1️⃣ 💥 Antiblindagem</span><span>2️⃣ 👁️ Detecta Camo</span><span>3️⃣ 🔥 Fogo/Laser</span><span>4️⃣ 🐾 Todos</span>';
  if(start){start.disabled=Boolean(locked||lan?.isGuest||lan?.recovering||['creating','joining'].includes(lan?.status)||start.dataset.loading==='1');start.textContent=locked?'🔒 '+modeLevelLabel('boss-event'):start.dataset.loading==='1'?'Preparando arena…':lan?.isGuest?'Aguarde o anfitrião':players>1?'Iniciar evento em equipe →':'Jogar solo →';}
  if(scale)scale.textContent=players===1?$T`🐾 Solo • vida ×${eventTeamScale(1).toFixed(2).replace('.',',')} • 🐟 ${eventStartMoney(1)} iniciais`:$T`👥 ${players} jogadores • vida ×${eventTeamScale(players).toFixed(2).replace('.',',')} • 🐟 ${eventStartMoney(players)} para cada`;
  $$('[data-event-variant]').forEach(button=>{button.classList.toggle('selected',button.dataset.eventVariant===eventVariant);button.disabled=Boolean(lan?.isGuest);button.setAttribute('aria-pressed',String(button.dataset.eventVariant===eventVariant));});
  if($('#event-prize-preview'))$('#event-prize-preview').textContent='🥫 '+format.cans.join(' / ')+' '+$t('latas por invasão')+' · '+$t(format.name)+' · '+format.rounds+' '+$t('rodadas');
}
function drawCollectionCat(id){
  const canvas=$('#cat-preview-canvas');if(!canvas)return;
  const c=canvas.getContext('2d'),t=types[id]||types.dart,m=masteryState(id),gold=m.level>=50,W=canvas.width,H=canvas.height;
  c.clearRect(0,0,W,H);
  const bg=c.createRadialGradient(W/2,H*.42,20,W/2,H*.42,180);bg.addColorStop(0,gold?'#5a481f':'#203c50');bg.addColorStop(1,'#081018');c.fillStyle=bg;c.fillRect(0,0,W,H);
  for(let i=0;i<18;i++){const x=(i*71+37)%W,y=(i*43+19)%H;c.globalAlpha=.12+(i%3)*.04;c.fillStyle=gold?'#f5d76d':t.color;c.beginPath();c.arc(x,y,1+(i%2),0,Math.PI*2);c.fill();}c.globalAlpha=1;
  const artId=catSkinArt(id),size=Math.min(W-26,H-50);
  c.save();
  if(gold)c.filter='sepia(.6) saturate(1.5)';
  if(!drawCatArt(c,artId,(W-size)/2,(H-size-34)/2,size)){
    c.font='72px Segoe UI Emoji,Segoe UI';c.textAlign='center';c.fillText(t.icon,W/2,H/2+16);
    const image=loadArt(catArtUrl(artId));
    if(!image.complete)image.addEventListener('load',()=>{if(id===catCollectionSelection)drawCollectionCat(id);},{once:true});
  }
  c.restore();
  c.fillStyle='#f4f7fa';c.font='900 18px Segoe UI,Arial';c.textAlign='center';c.fillText(gold?$t('SKIN MAESTRIA DOURADA'):$t('VISUAL DO GATINHO'),W/2,H-18);
}
function renderCatMasteryDetail(id){
  const root=$('#cat-mastery-info');if(!root)return;
  const t=types[id],m=masteryState(id),b=masteryBonusSummary(id),ability=MASTERY_ABILITIES[id],max=m.level>=50,need=max?0:requiredMasteryXp(m.level),pct=masteryProgressPct(id);
  root.innerHTML=$T`<div class="mastery-detail-head"><div><span class="eyebrow">MAESTRIA INDIVIDUAL</span><h3>${t.name}</h3><small>${t.role}</small></div><span class="mastery-level-badge ${max?'max':''}">${max?$t('⭐ MÁX 50'):`Nv. ${m.level}/50`}</span></div>
    <div class="mastery-xp-line"><span>${max?$t('Maestria concluída'):`${m.xp}/${need} XP`}</span><b>${Math.round(pct)}%</b></div><div class="mastery-big-track"><i style="width:${pct}%"></i></div>
    <div class="mastery-bonus-list">${id==='salmon'?$T`<span>🎣 Bônus atual: <b>${b.text}</b></span>`:$T`<span>📏 Range: <b>+${b.range.toFixed(1)}</b></span><span>💥 Dano: <b>+${b.damage.toFixed(1)}</b></span><span>⚡ Attack Speed: <b>-${Math.round(b.attackReduction*100)}% no intervalo</b></span>`}</div>
    <div class="mastery-ability-card ${max?'':'locked'}"><b>${ability.icon} ${ability.name}</b><br>${ability.description}<br><small>${max?$T`✓ Desbloqueada • cooldown ${ability.cooldown}s`:$t('🔒 Desbloqueia no nível 50')}</small></div>
    <div class="mastery-reward">${max?$t('✨ Skin dourada equipada automaticamente • recompensa de nível 50 recebida'):$t('🎁 Nível 50: skin dourada + habilidade exclusiva + 🪙 ')+MASTERY_MAX_COINS+$t(' moedas')}</div>`;
  drawCollectionCat(id);
}

let catBuildLastTrigger=null;

function collectionBaseStats(id){
  const t=types[id],items=[];
  if(t.farm)items.push($T`🎣 Renda: 🐟 ${t.farmIncome}/rodada`);
  else if(t.damage>0)items.push($T`💥 Dano: ${Number(t.damage).toFixed(2)}`);
  if(t.globalRange)items.push($t('📏 Alcance global'));
  else if(t.range>0)items.push($T`📏 Alcance: ${t.range}`);
  if(t.rate>0&&!t.farm)items.push($T`⚡ Cadência: ${(1/t.rate).toFixed(2)}/s`);
  if(t.splash)items.push($T`💣 Área: ${t.splash}`);
  if(t.chainTargets)items.push($T`⚡ Cadeia: ${t.chainTargets} alvos`);
  if(t.breaksArmor)items.push($t('🛡️ Quebra blindagem'));
  if(t.detectsCamo)items.push($t('🥷 Detecta camuflados'));
  return items;
}

function collectionLinearStats(id,level){
  const base=types[id],step=Math.max(0,level-1),items=[];
  const damage=Number((base.damage*Math.pow(1.70,step)).toFixed(2));
  const range=base.globalRange?base.range:Math.round(base.range*(1+step*.16));
  const normalRate=base.rate?Math.max(base.rate*.48,base.rate*Math.pow(.82,step)):0;
  const rate=base.rootHold?Math.max(base.minRate||4,base.rate-step*((base.rate-(base.minRate||4))/3)):normalRate;
  const farmIncome=base.farmIncome?Math.round(base.farmIncome*Math.pow(1.37,step)):0;
  if(base.farm)items.push($T`🐟 ${farmIncome}/rodada`);
  else if(base.damage>0)items.push($T`Dano ${damage}`);
  if(base.globalRange)items.push($t('alcance global'));
  else if(range>0)items.push($T`alcance ${range}`);
  if(rate>0&&!base.farm)items.push($T`${base.rootHold?$t('recarga'):$t('cadência')} ${base.rootHold?rate.toFixed(1)+'s':(1/rate).toFixed(2)+'/s'}`);
  if(base.splash)items.push($T`área ${base.splash+step*12}`);
  if(id==='boomerang')items.push($T`${(base.boomerangTargets||3)+step} alvos`, $T`retorno ×${((base.returnMultiplier||.58)+step*.09).toFixed(2)}`);
  if(id==='alchemist')items.push($T`veneno ${((base.alchemyPoison||.65)+step*.28).toFixed(2)}`, $T`fraqueza +${Math.round(((base.alchemyMark||.14)+step*.035)*100)}%`, $T`explosão ×${((base.alchemyExplosion||1.45)+step*.18).toFixed(2)}`);
  if(id==='chronomancer')items.push($T`retorno em ${Math.max(2.2,(base.temporalDelay||3.2)-step*.22).toFixed(2)}s`, $T`velocidade inimiga ${Math.round(Math.max(.48,(base.slowFactor||.72)-step*.06)*100)}%`);
  if(id==='demonking')items.push($T`Medo a cada ${Math.max(7.5,(base.fearInterval||11)-step*1.05).toFixed(1)}s`, $T`raio ${Math.round((base.fearRadius||158)+step*14)}`, $T`${(base.shadowCap||8)+step} sombras`);
  if((id==='boomerang'&&step>=2)||(id==='chronomancer'&&step>=2)||(id==='demonking'&&step>=3))items.push($t('detecta Camo'));
  if((id==='boomerang'&&step>=3)||(id==='alchemist'&&step>=3)||(id==='chronomancer'&&step>=2)||(id==='demonking'&&step>=2))items.push($t('quebra blindagem'));
  return items;
}

function collectionUpgradePrice(id,currentLevel){
  return Math.max(1,Math.round(types[id].cost*(.82+currentLevel*.56)*GLOBAL_UPGRADE_PRICE_MULTIPLIER));
}

function renderCollectionPath(path){
  const tiers=path.tiers.map((tier,index)=>`<li><span class="cat-build-tier">T${index+1}</span><div><b>${tier.name}</b><small>${tier.description}</small></div><strong>🐟 ${Math.max(1,Math.round(tier.cost*GLOBAL_UPGRADE_PRICE_MULTIPLIER))}</strong></li>`).join('');
  return `<article class="cat-build-path" style="--path-color:${path.color}"><header><span>${path.icon}</span><div><small>${$t('CAMINHO')}</small><h3>${path.name}</h3></div></header><ol>${tiers}</ol></article>`;
}

function renderCollectionLinear(id){
  const t=types[id];
  if(id==='mister')return `<section class="cat-build-no-upgrades"><b>${$t('🎮 Sem upgrades')}</b><p>${t.special}</p></section>`;
  const levels=Array.from({length:4},(_,index)=>{
    const level=index+1,price=level===1?'':`<strong>🐟 ${collectionUpgradePrice(id,level-1)}</strong>`;
    return `<li><span class="cat-build-tier">N${level}</span><div><b>${level===1?$t('Base'):$T`Upgrade para nível ${level}`}</b><small>${collectionLinearStats(id,level).join(' • ')}</small></div>${price}</li>`;
  }).join('');
  return `<article class="cat-build-path linear" style="--path-color:${t.color}"><header><span>📈</span><div><small>${$t('EVOLUÇÃO')}</small><h3>${$t('Caminho linear')}</h3></div></header><ol>${levels}</ol></article>`;
}

function openCatBuildModal(id,trigger){
  const modal=$('#cat-build-modal'),root=$('#cat-build-content'),t=types[id];if(!modal||!root||!t)return;
  const paths=COLLECTION_TOWER_PATHS[id]||null,prices=MAP_CATEGORIES.map(category=>`<span>${category.icon} ${category.name}: <b>🐟 ${towerPrice(id,category.maps[0])}</b></span>`).join('');
  const body=paths
    ?`<div class="cat-build-rule">${$t('Escolha até 2 caminhos: um pode chegar ao T5 e o caminho secundário fica limitado ao T3.')}${id==='vine'?'<br>'+$t('Cada tier de Raízes Profundas fortalece a lentidão contra bosses em 5 pontos percentuais (até 60%).'):''}</div><div class="cat-build-paths">${paths.map(renderCollectionPath).join('')}</div>`
    :`<div class="cat-build-paths one">${renderCollectionLinear(id)}</div>`;
  root.innerHTML=`<header class="cat-build-hero" style="--cat-color:${t.color}"><div class="cat-build-icon">${catPortrait(catSkinArt(id),t.icon)}</div><div><span class="eyebrow">${$t('FICHA DE UPGRADES')}</span><h2 id="cat-build-title">${t.name}</h2><p>${t.role}</p></div></header>
    ${EventRules.badge(id,$t)}<p class="cat-build-special">${t.special}</p>
    <div class="cat-build-base">${collectionBaseStats(id).map(item=>`<span>${item}</span>`).join('')}</div>
    <section class="cat-build-prices"><b>${$t('Preço de colocação por categoria de mapa')}</b><div>${prices}</div></section>${body}`;
  catBuildLastTrigger=trigger||document.activeElement;
  modal.classList.add('visible');modal.setAttribute('aria-hidden','false');document.body.classList.add('cat-build-open');
  requestAnimationFrame(()=>$('#cat-build-close')?.focus());
}

function closeCatBuildModal(){
  const modal=$('#cat-build-modal');if(!modal||!modal.classList.contains('visible'))return false;
  modal.classList.remove('visible');modal.setAttribute('aria-hidden','true');document.body.classList.remove('cat-build-open');
  if(catBuildLastTrigger?.isConnected)catBuildLastTrigger.focus();catBuildLastTrigger=null;return true;
}

function renderCatCollection(){
  if($('#cats-level')) $('#cats-level').textContent=profile.level;
  const root=$('#cat-collection');if(!root)return;
  if(!types[catCollectionSelection]||((types[catCollectionSelection].secret||types[catCollectionSelection].exclusive)&&!isTowerUnlocked(catCollectionSelection)))catCollectionSelection='dart';
  const visibleTypes=Object.entries(types).filter(([id,t])=>(!(t.secret||t.exclusive)||isTowerUnlocked(id))&&(collectionClass==='all'||EventRules.categoryOf(id)===collectionClass));
  if(visibleTypes.length&&!visibleTypes.some(([id])=>id===catCollectionSelection))catCollectionSelection=visibleTypes[0][0];
  root.innerHTML=visibleTypes.map(([id,t])=>{const unlocked=isTowerUnlocked(id),m=masteryState(id),pct=masteryProgressPct(id),max=m.level>=50,need=max?0:requiredMasteryXp(m.level);
    return `<article class="cat-card mastery-card ${unlocked?'':'locked'} ${max?'mastered':''} ${catCollectionSelection===id?'selected':''}" data-mastery-cat="${id}" role="button" tabindex="0" aria-haspopup="dialog" aria-label="${$T`Abrir caminhos e upgrades de ${t.name}`}" style="--cat-glow:${max?'#f2cf62':t.color}33">
      <div class="cat-head"><div class="cat-avatar">${unlocked?catPortrait(catSkinArt(id),t.icon):'🔒'}</div><div><h3>${t.name}</h3><small>${t.role} • base 🐟 ${Math.round(t.cost*GLOBAL_TOWER_PRICE_MULTIPLIER)}</small></div></div>
      ${EventRules.badge(id,$t)}<p class="cat-role">${max?$t('<span class="mastery-gold-label">⭐ Maestria Máxima • Skin Dourada</span>'):$T`Maestria ${m.level}/50`} • ${masteryBonusSummary(id).text}</p>
      <div class="mastery-mini-track"><i style="width:${pct}%"></i></div><div class="mastery-mini-text"><span>${max?'MAX':`${m.xp}/${need} XP`}</span><span>${Math.round(pct)}%</span></div>
      <div class="cat-unlock">${unlocked?$t('✓ Liberado para jogar'):$T`🔒 Libera no nível ${t.unlockLevel} • você está no ${profile.level}`}</div></article>`;}).join('');
  $$('[data-mastery-cat]').forEach(card=>{
    const open=()=>{catCollectionSelection=card.dataset.masteryCat;$$('[data-mastery-cat]').forEach(item=>item.classList.toggle('selected',item===card));renderCatMasteryDetail(catCollectionSelection);openCatBuildModal(catCollectionSelection,card);};
    card.onclick=open;
    card.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open();}};
  });
  renderCatMasteryDetail(catCollectionSelection);
}

function drawHeroPreview(heroId){
  const canvas=$('#hero-preview-canvas');if(!canvas)return;
  const h=HEROES[heroId]||HEROES.king,c=canvas.getContext('2d'),W=canvas.width,H=canvas.height;
  c.clearRect(0,0,W,H);
  const bg=c.createRadialGradient(W/2,H*.44,20,W/2,H*.44,220);bg.addColorStop(0,h.color+'55');bg.addColorStop(1,'#071018');c.fillStyle=bg;c.fillRect(0,0,W,H);
  for(let i=0;i<24;i++){const x=(i*83+31)%W,y=(i*47+13)%H;c.globalAlpha=.1+(i%4)*.035;c.fillStyle=h.color;c.beginPath();c.arc(x,y,1+(i%3)*.55,0,Math.PI*2);c.fill();}c.globalAlpha=1;
  c.save();c.translate(W/2,H*.54);
  c.shadowColor=h.color;c.shadowBlur=24;c.fillStyle=h.color+'22';c.beginPath();c.arc(0,-6,92,0,Math.PI*2);c.fill();c.shadowBlur=0;
  const size=Math.min(W-36,H-64);
  if(!drawCatArt(c,heroId,-size/2,(H-60-size)/2-H*.54,size)){
    c.font='80px Segoe UI Emoji,Segoe UI Symbol';c.textAlign='center';c.fillText(h.icon,0,15);
    const image=loadArt(catArtUrl(heroId));
    if(!image.complete)image.addEventListener('load',()=>{if(heroId===heroCollectionSelection)drawHeroPreview(heroId);},{once:true});
  }
  c.restore();
  c.fillStyle='#f6f4ff';c.font='900 22px Segoe UI,Arial';c.textAlign='center';c.fillText(h.name,W/2,H-32);
  c.fillStyle='#b9cad3';c.font='600 13px Segoe UI,Arial';c.fillText(h.role,W/2,H-12);
}

function renderHeroDetail(heroId){
  const root=$('#hero-detail-info');if(!root)return;
  const h=HEROES[heroId]||HEROES.king;
  root.innerHTML=$T`<div class="hero-detail-head"><div><span class="eyebrow">HERÓI GATINHO</span><h3>${h.icon} ${h.name}</h3><small>${h.role}</small></div><span class="hero-cost-chip">🐟 ${h.cost} base</span></div>
    <div class="hero-passive-card"><b>✨ Passiva</b><p>${h.passive}</p></div>
    <div class="hero-skill-grid"><div><b>🔓 Nv.5 • ${h.skill.icon} ${h.skill.name}</b><p>${h.skill.description}</p><small>Cooldown: ${h.skill.cooldown}s</small></div><div class="ultimate"><b>⭐ Nv.10 • ${h.ultimate.icon} ${h.ultimate.name}</b><p>${h.ultimate.description}</p><small>Cooldown: ${h.ultimate.cooldown}s</small></div></div>
    <button type="button" id="hero-equip" class="primary big-action">${profile.selectedHero===heroId?$t('✓ Herói equipado'):$t('Equipar ')+h.name}</button>
    <small class="hero-note">Cada partida começa no nível 1. XP do herói é ganho durante o mapa e não substitui a Maestria dos gatinhos normais.</small>`;
  const btn=$('#hero-equip');if(btn)btn.onclick=()=>{profile.selectedHero=heroId;heroCollectionSelection=heroId;saveProfile();sfx('ui');renderHeroCollection();renderMapLobby();};
  drawHeroPreview(heroId);
}

function renderHeroCollection(){
  const root=$('#hero-collection');if(!root)return;
  if(!HEROES[heroCollectionSelection])heroCollectionSelection=profile.selectedHero||'king';
  root.innerHTML=Object.entries(HEROES).map(([id,h])=>$T`<article class="hero-card ${profile.selectedHero===id?'equipped':''} ${heroCollectionSelection===id?'selected':''}" data-hero-choice="${id}" style="--hero-color:${h.color}">
    <div class="hero-card-icon">${catPortrait(id,h.icon)}</div><div class="hero-card-copy"><h3>${h.name}</h3><small>${h.role}</small><p>${h.passive}</p><span>🐟 ${h.cost} base • habilidade Nv.5 • Ultimate Nv.10</span></div>${profile.selectedHero===id?$t('<b class="hero-equipped-label">✓ EQUIPADO</b>'):''}</article>`).join('');
  $$('[data-hero-choice]').forEach(card=>card.onclick=()=>{sfx('ui');heroCollectionSelection=card.dataset.heroChoice;renderHeroCollection();});
  if($('#hero-equipped-chip'))$('#hero-equipped-chip').textContent=$T`🦸 Equipado: ${(HEROES[profile.selectedHero]||HEROES.king).name}`;
  renderHeroDetail(heroCollectionSelection);
}

function renderPlayHeroSummary(){
  const root=$('#play-hero-summary');if(!root)return;
  const h=HEROES[profile.selectedHero]||HEROES.king,price=heroPrice(profile.selectedHero,lobbySelection.map);
  root.innerHTML=$T`<span class="play-hero-icon">${catPortrait(profile.selectedHero,h.icon)}</span><span><b>${h.name}</b><small>${h.role} • 🐟 ${price} neste mapa • Nv.5 ${h.skill.name} • Nv.10 ${h.ultimate.name}</small></span>`;
}

const TOWER_TIPS={
  dart:$t('Barato e flexível — boa escolha logo no início em qualquer mapa. O caminho Lanceiro é a única forma de enxergar Camuflados fora do Sniper e do Ninja.'),
  frost:$t('Não escolhe um alvo: atinge todos os inimigos válidos no alcance a cada ataque. Ótimo pra segurar grupos e deixa todo mundo mais lento.'),
  burst:$t('Sempre quebra blindagem, mesmo sem investir em nenhum caminho — a primeira escolha natural contra Blindados e Blindados Pesados.'),
  laser:$t('A maior cadência de tiro do jogo. Forte contra muitos balões fracos ao mesmo tempo, principalmente com o caminho Grade de Plasma.'),
  ninja:$t('O maior dano por acerto entre as torres rápidas. O caminho Sombra Assassina é a única forma, além do Sniper, de enxergar Camuflado e quebrar blindagem ao mesmo tempo.'),
  wizard:$t('Dano em área com uma lentidão leve já de fábrica — caro, mas já nasce pronto pra ajudar contra grupos.'),
  electric:$t('O raio salta entre vários alvos próximos sozinho — ótimo contra balões enfileirados ou agrupados.'),
  vine:$t('Não causa dano por padrão: prende inimigos comuns e desacelera bosses sem pará-los. Combine com torres de dano.'),
  salmon:$t('Não ataca — gera salmões extras a cada rodada concluída. Ajuda a bancar as outras torres mais caras.'),
  sniper:$t('Alcance cobre o mapa inteiro e sempre enxerga Camuflados sozinho. Caro, mas nunca precisa se preocupar com posicionamento.'),
  celestial:$t('Não ataca diretamente: os drones fazem o trabalho. A cada 2 upgrades no mesmo caminho a frota ganha +1 drone.'),
  mister:$t('Não conte com ele. Alcance de 5, 1 de dano e, depois de 30 segundos, nenhum.')
};

const BALLOON_GUIDE={
  normal:{icon:'🎈',name:$t('Balão comum'),color:'#ff7180',desc:$t('A cor indica a resistência do balão e quantas vidas ele tira se escapar.'),counter:$t('Gatos Dardo e Bombinha cobrem grupos. Gelinho ajuda a segurar a fila.')},
  camo:{icon:'🥷',name:$t('Camuflado'),color:'#547b59',desc:$t('Invisível para a maioria das torres — passa despercebido até ser detectado.'),counter:$t('Detectado por: Sniper (sempre), Dardo (caminho Lanceiro, T2+), Ninja (caminho Sombra Assassina, T1+) e pelo Observador do Sniper (T2+, revela pra toda a defesa).')},
  armored:{icon:'🛡️',name:$t('Blindado'),color:'#9ba4b4',desc:$t('Tem uma camada extra de blindagem por fora. A maioria dos ataques não avança até ela quebrar.'),counter:$t('Quebra blindagem: Bombinha (sempre), Sniper (caminho Caçador, T4+), Ninja (caminho Sombra Assassina, T5).')},
  heavyArmored:{icon:'🛡️🛡️',name:$t('Blindado Pesado'),color:'#4a525c',desc:$t('A versão reforçada do Blindado — a camada externa aguenta bem mais dano antes de quebrar. Aparece a partir da dificuldade Normal.'),counter:$t('As mesmas fontes que quebram blindagem comum funcionam, só que leva mais tempo pra derrubar a camada.')},
  camoArmored:{icon:'🥷🛡️',name:$t('Camuflado + Blindado'),color:'#5c7a63',desc:$t('Combina os dois ao mesmo tempo: invisível E blindado.'),counter:$t('Precisa de detecção de Camuflado E de uma fonte que quebre blindagem — nem sempre é a mesma torre.')},
  fast:{icon:'⚡',name:$t('Rápido'),color:'#ffe066',desc:$t('Menos vida que o normal, mas atravessa a rota bem mais rápido — passa rápido pelo alcance das torres.'),counter:$t('Lentidão (Gelinho, Cipó, Mago) ajuda a mantê-lo no alcance por mais tempo.')},
  regen:{icon:'➕',name:$t('Regenerador'),color:'#5fd88a',desc:$t('Recupera vida aos poucos quando fica um tempo sem ser atingido.'),counter:$t('Dano constante e rápido (Laser, Dardo, Ninja) não dá espaço pra ele regenerar.')},
  healer:{icon:'❤️',name:$t('Curandeiro'),color:'#62d887',desc:$t('Regenera 1 camada por segundo dos balões próximos em um raio pequeno.'),counter:$t('Priorize o Curandeiro antes que uma formação inteira comece a recuperar camadas.')},
  trickster:{icon:'🤡',name:$t('Atrapalhão'),color:'#ff9f5d',desc:$t('Pode estourar 1 camada do balão à frente, mas o impacto atordoa gatinhos próximos por 1,2s.'),counter:$t('Evite concentrar toda a defesa colada no mesmo ponto quando ele estiver chegando.')},
  jester:{icon:'🃏',name:$t('Bobo da Corte'),color:'#ce78ff',desc:$t('Tem apenas 1 de vida. O dano do tiro que o acerta tira salmões da partida.'),counter:$t('O prejuízo é limitado a 500 salmões por acerto. Torres fracas/rápidas podem ser mais econômicas do que um tiro enorme de Sniper.')},
  angel:{icon:'😇',name:$t('Anjo'),color:'#f4efc7',desc:$t('Dá 1 escudo a um balão próximo. O escudo bloqueia um ataque inteiro, mas reduz em 18% a velocidade do protegido.'),counter:$t('Ataques baratos e rápidos quebram o escudo antes dos seus golpes pesados.')},
  demon:{icon:'😈',name:$t('Demônio'),color:'#a94455',desc:$t('Rouba até 1 camada de balões próximos e converte isso em vida máxima própria.'),counter:$t('Mate cedo: ele pode crescer até 2× a vida máxima original se ficar cercado de aliados.')},
  elite:{icon:'⭐',name:'Elite',color:'#ffd36b',desc:$t('Não é bem um tipo novo — é uma versão fortalecida (+45% de vida) de qualquer balão comum ou especial, a partir da rodada 3.'),counter:$t('Fica mais fácil de notar pela barra de vida maior; trate como o tipo base, só que mais resistente.')},
  miniBoss:{icon:'👹',name:'Mini Boss',color:'#f29b54',desc:$t('Na rodada 15 do Normal e do Difícil surge com 30× a vida do inimigo regular mais resistente disponível até ali.'),counter:$t('É um teste de dano no meio da fase. Se escapar, tira 8 vidas em vez de encerrar a partida inteira.')},
  campaignBoss:{icon:'👑',name:$t('Chefão'),color:'#ffb347',desc:$t('Aparece na última rodada de cada mapa, com 75× a vida do inimigo regular mais resistente.'),counter:$t('Concentre dano. O Cipó reduz sua velocidade. Se escapar, a partida acaba.')},
  spine:{icon:'🦈',name:EventRules.bosses.spine.name,color:EventRules.bosses.spine.color,desc:$t('Quatro escudos em sequência: antiblindagem, detecção de camuflados, fogo ou laser, e qualquer dano.'),counter:$t('Prepare Bombinha, Sniper e Laser ou um Mago com fogo. O Cipó ajuda a ganhar tempo entre os escudos.')},
  eclipse:{icon:'🌑',name:EventRules.bosses.eclipse.name,color:EventRules.bosses.eclipse.color,desc:$t('A aura atordoa uma categoria por etapa e recupera vida enquanto ela estiver no alcance. A cura é limitada à etapa atual.'),counter:$t('Padrão → Mágico → Tecnológico → Suporte. Reposicione a categoria marcada durante o aviso de 3 s. Heróis ficam livres da aura.')}
};

function synergyGuideMarkup(activeIds=[],matchTypes=[]){
  const hiddenType=type=>types[type].secret&&!profile.secretUnlocks[type]&&!matchTypes.includes(type);
  return Object.entries(SYNERGIES).map(([id,syn])=>{
    const hidden=syn.towers.some(hiddenType);
    const ready=!hidden&&syn.towers.every(type=>isTowerUnlocked(type)||matchTypes.includes(type)),active=activeIds.includes(id);
    const required=Math.max(...syn.towers.map(type=>types[type].unlockLevel));
    const participants=syn.towers.map(type=>{
      const secret=hiddenType(type);
      return `<span>${secret?'🔒 '+$t('Gatinho secreto'):types[type].icon+' '+types[type].name}</span>`;
    });
    if(syn.hero)participants.push(`<span>${HEROES[syn.hero].icon} ${HEROES[syn.hero].name}</span>`);
    return `<article class="synergy-guide-card ${active?'synergy-guide-active':''} ${hidden?'synergy-guide-secret':''}" data-synergy-guide="${id}">
      <h3>${hidden?'🔒 '+$t('Sinergia secreta'):syn.icon+' '+syn.name}</h3>
      <small>${$t('Participantes')}</small><div class="synergy-participants">${participants.join('<i aria-hidden="true">＋</i>')}</div>
      <h4>${$t('Como funciona')}</h4><p>${hidden?$t('Descubra o gatinho secreto para revelar esta combinação.'):syn.description}</p>
      ${hidden?'':`<strong class="synergy-guide-status">${active?'✓ '+$t('Ativa em campo'):ready?$t('Disponível para montar'):'🔒 '+$t('Libera no nível')+' '+required}</strong>`}
    </article>`;
  }).join('');
}
function renderTutorial(){
  $('#synergy-guide').innerHTML=synergyGuideMarkup();
  const revealed=Object.values(SYNERGIES).filter(syn=>!syn.towers.some(type=>types[type].secret&&!profile.secretUnlocks[type])).length;
  $('#synergy-guide-count').textContent=revealed+'/'+Object.keys(SYNERGIES).length+' '+$t('reveladas');
  const towerRoot=$('#tutorial-towers');
  if(towerRoot){
    towerRoot.innerHTML=Object.entries(types).filter(([id,t])=>!(t.secret||t.exclusive)||isTowerUnlocked(id)).map(([id,t])=>{
      const cadence=t.farm?$T`+🐟 ${t.farmIncome}/rodada`:t.rootHold?$T`recarga ${t.rate.toFixed(1)}s`:$T`${(1/t.rate).toFixed(1)} ataque(s)/s`;
      return `<article class="cat-card" style="--cat-glow:${t.color}33">
        <div class="cat-head">
          <div class="cat-avatar">${catPortrait(catSkinArt(id),t.icon)}</div>
          <div><h3>${t.name}</h3><small>${t.role} • base 🐟 ${Math.round(t.cost*GLOBAL_TOWER_PRICE_MULTIPLIER)}</small></div>
        </div>
        <p class="cat-role">${t.farm?$t('Economia • não ataca'):t.rootHold?$t('Controle • imobiliza'):$T`Dano ${t.damage.toFixed(2)}`} • ${t.globalRange?$t('range GLOBAL'):`range ${t.range}`} • ${cadence}.</p>
        <div class="tutorial-tip">💡 ${TOWER_TIPS[id]||t.special}</div>
      </article>`;
    }).join('');
  }
  const tierRoot=$('#tutorial-tiers');
  if(tierRoot){
    tierRoot.innerHTML=TIERS.map((tier,i)=>$T`<span class="tier-chip"><b style="background:${tier.color};--ring:${tier.ring}55"></b>${tier.name} • resistência ${i+1}</span>`).join('');
  }
  const balloonRoot=$('#tutorial-balloons');
  if(balloonRoot){
    $('#almanac-count').textContent=$T`${profile.discoveries.length}/${Fieldwork.discoveries.length} fichas`;
    balloonRoot.innerHTML=Object.entries(BALLOON_GUIDE).map(([id,b])=>profile.discoveries.includes(id)?`<article class="balloon-card">
      <div class="balloon-head">
        <div class="balloon-avatar">${b.icon}<b style="background:${b.color}"></b></div>
        <h3>${b.name}</h3>
      </div>
      <p class="balloon-desc">${b.desc}</p>
      <div class="balloon-counter">🎯 ${b.counter}</div>
    </article>`:`<article class="balloon-card undiscovered"><div class="balloon-head"><div class="balloon-avatar">🔒</div><h3>${b.name}</h3></div><p>${$t('Encontre em uma partida para liberar a ficha.')}</p></article>`).join('');
  }
}

function celestialFreeSpinReady(){return Date.now()>=(profile.celestialWheel?.nextFreeAt||0);}
function celestialWheelCost(){return celestialFreeSpinReady()?0:CELESTIAL_SPIN_COST;}
function celestialFreeSpinRemaining(){return Math.max(0,(profile.celestialWheel?.nextFreeAt||0)-Date.now());}
function formatCelestialCooldown(ms){
  if(ms<=0)return $t('Disponível agora');
  const totalMinutes=Math.ceil(ms/60000),hours=Math.floor(totalMinutes/60),minutes=totalMinutes%60;
  if(hours>=1)return `${hours}h ${String(minutes).padStart(2,'0')}min`;
  return `${minutes}min`;
}
function celestialXpTargets(){return Object.entries(types).filter(([id])=>isTowerUnlocked(id)).map(([id,t])=>({id,name:t.name,icon:t.icon}));}
function updateCelestialWheelClock(){
  const clock=$('#celestial-free-clock'),spin=$('#celestial-spin');if(!clock||!spin)return;
  const pending=profile.celestialWheel?.pendingXp||0,ready=celestialFreeSpinReady(),remaining=celestialFreeSpinRemaining();
  clock.textContent=ready?$t('🎁 Seu giro gratuito diário está disponível.'):$T`⏳ Próximo giro grátis em ${formatCelestialCooldown(remaining)}.`;
  spin.textContent=ready?$t('🎁 Giro gratuito'):$T`🎰 Girar • 🪙 ${CELESTIAL_SPIN_COST}`;
  spin.disabled=Boolean(pending);
}
function renderCelestialWheel(){
  const root=$('#celestial-wheel');if(!root)return;
  const unlocked=Boolean(profile.exclusiveUnlocks?.celestial),cost=celestialWheelCost(),pending=profile.celestialWheel?.pendingXp||0;
  const pity=Math.max(0,Math.min(49,profile.celestialWheel?.misses||0));
  root.innerHTML=$T`<div class="celestial-wheel-core"><div class="celestial-orb">${catPortrait('celestial',types.celestial.icon)}</div><div><span class="eyebrow">ROLETA CELESTIAL</span><h3>${unlocked?$t('Gato Celestial desbloqueado'):$t('1,5% • Gato Celestial')}</h3><p>1,5% Gatinho Exclusivo • 30% moedas • 68,5% XP de Maestria para um gatinho à escolha.</p></div></div>
    <div class="celestial-odds"><span>🛸 1,5%</span><span>🪙 30%</span><span>⭐ 68,5%</span>${unlocked?'':$T`<span>✨ Garantia ${pity}/50</span>`}</div>
    <button type="button" id="celestial-spin" class="primary big-action" ${pending?'disabled':''}>${cost===0?$t('🎁 Giro gratuito'):$t('🎰 Girar • 🪙 ')+cost}</button>
    <div id="celestial-free-clock" class="celestial-free-clock">${cost===0?$t('🎁 Seu giro gratuito diário está disponível.'):$t('⏳ Próximo giro grátis em ')+formatCelestialCooldown(celestialFreeSpinRemaining())+'.'}</div>
    <div id="celestial-wheel-result" class="celestial-wheel-result">${pending?$T`⭐ Você tem <b>${pending} XP</b> esperando para ser aplicado.`:$t('Você recebe 1 giro grátis a cada 24h. Giros extras custam moedas do jogo.')}</div>
    <div id="celestial-xp-assign" class="celestial-xp-assign" ${pending?'':'hidden'}><select id="celestial-xp-target">${celestialXpTargets().map(x=>`<option value="${x.id}">${x.icon} ${x.name}</option>`).join('')}</select><button type="button" id="celestial-xp-apply">Aplicar XP</button></div>`;
  const spin=$('#celestial-spin');if(spin)spin.onclick=spinCelestialWheel;
  const apply=$('#celestial-xp-apply');if(apply)apply.onclick=applyCelestialWheelXp;
}
function spinCelestialWheel(){
  if((profile.celestialWheel?.pendingXp||0)>0)return;
  const free=celestialFreeSpinReady(),cost=free?0:CELESTIAL_SPIN_COST;
  if(profile.coins<cost){const r=$('#celestial-wheel-result');if(r)r.textContent=$T`Faltam ${cost-profile.coins} moedas para girar novamente.`;return;}
  if(cost)profile.coins-=cost;
  else profile.celestialWheel.nextFreeAt=Date.now()+CELESTIAL_FREE_SPIN_MS;
  profile.celestialWheel.spins=(profile.celestialWheel.spins||0)+1;
  const pityDue=!profile.exclusiveUnlocks.celestial&&(profile.celestialWheel.misses||0)>=49;
  const roll=Math.random()*100;let msg='';
  if(pityDue||roll<1.5){
    if(profile.exclusiveUnlocks.celestial){profile.coins+=500;msg=$t('🛸 O Gato Celestial já era seu: duplicata convertida em 🪙 500 moedas.');}
    else{profile.exclusiveUnlocks.celestial=true;profile.celestialWheel.misses=0;catCollectionSelection='celestial';msg=pityDue?$t('🛸✨ GARANTIA DO 50º GIRO! Gato Celestial desbloqueado permanentemente!'):$t('🛸✨ PRÊMIO MÁXIMO! Gato Celestial desbloqueado permanentemente!');}
  }else if(roll<31.5){profile.celestialWheel.misses=(profile.celestialWheel.misses||0)+1;const coins=80+Math.floor(Math.random()*81);profile.coins+=coins;msg=$T`🪙 Você ganhou ${coins} moedas permanentes.`;}
  else{profile.celestialWheel.misses=(profile.celestialWheel.misses||0)+1;const xp=80+Math.floor(Math.random()*81);profile.celestialWheel.pendingXp=xp;msg=$T`⭐ Você ganhou ${xp} XP de Maestria. Escolha abaixo quem recebe.`;}
  saveProfile();sfx('win');renderPowerShop();const r=$('#celestial-wheel-result');if(r)r.textContent=msg;
}

function applyCelestialWheelXp(){
  const amount=profile.celestialWheel?.pendingXp||0,target=$('#celestial-xp-target')?.value;if(!amount||!target||!types[target])return;
  grantMasteryXp(target,amount);profile.celestialWheel.pendingXp=0;saveProfile();sfx('ui');renderPowerShop();renderCatCollection();
}

function renderPowerShop(){
  if($('#shop-coins')) $('#shop-coins').textContent=profile.coins;
  const root=$('#power-shop');
  if(root){
    root.innerHTML=Object.entries(powers).map(([id,p])=>{
      const qty=profile.inventory[id]||0,affordable=profile.coins>=p.cost;
      return $T`<article class="shop-card">
        <div class="shop-card-head"><div class="shop-card-icon">${p.icon}</div><div><h3>${p.name}</h3><p>${p.description}</p></div></div>
        <div class="shop-card-meta"><span>Na mochila: <b>${qty}</b></span><span>${p.duration?`${p.duration}s`:$t('instantâneo')}</span></div>
        <button type="button" data-buy-power="${id}" class="${affordable?'affordable':''}" ${affordable?'':'disabled'}>🪙 ${p.cost} • Comprar 1 carga</button>
      </article>`;
    }).join('');
    $$('[data-buy-power]').forEach(btn=>btn.onclick=()=>buyPower(btn.dataset.buyPower));
  }
  const need=requiredXp(profile.level),pct=xpPercent();
  if($('#powers-level')) $('#powers-level').textContent=profile.level;
  if($('#powers-xp-text')) $('#powers-xp-text').textContent=$T`${profile.xp}/${need} XP • próximo nível exige ${requiredXp(profile.level+1)} XP`;
  if($('#powers-xp-fill')) $('#powers-xp-fill').style.width=`${pct}%`;
  renderSkinShop();
  renderCelestialWheel();
}

function renderSkinShop(){
  const root=$('#skin-shop');if(!root)return;
  root.innerHTML=Object.entries(skins).map(([id,skin])=>{
    const owned=Boolean(profile.ownedSkins[id]),equipped=profile.equippedSkins[skin.tower]===id;
    return $T`<article class="shop-card ${equipped?'skin-equipped':''}">
      <div class="shop-card-head"><div class="shop-card-icon">${catPortrait('elven-wizard',skin.icon)}</div><div><h3>${skin.name}</h3><p>${skin.description}</p></div></div>
      <div class="shop-card-meta"><span>Skin de: <b>${types[skin.tower].name}</b></span><span>${equipped?$t('✓ Equipada'):owned?$t('Adquirida'):$t('Teste gratuito')}</span></div>
      <button type="button" data-skin-action="${id}" class="affordable">${equipped?$t('✓ Equipada'):owned?$t('Equipar'):$t('🪙 0 • Adquirir grátis')}</button>
    </article>`;
  }).join('');
  $$('[data-skin-action]').forEach(btn=>btn.onclick=()=>unlockOrEquipSkin(btn.dataset.skinAction));
}

function unlockOrEquipSkin(id){
  const skin=skins[id];if(!skin)return;
  profile.ownedSkins[id]=true;
  profile.equippedSkins[skin.tower]=id;
  saveProfile();sfx('ui');renderPowerShop();
}

function buyPower(id){
  const p=powers[id];
  if(!p||profile.coins<p.cost) return;
  profile.coins-=p.cost;
  profile.inventory[id]=(profile.inventory[id]||0)+1;
  saveProfile();
}

function renderUnlocks(){
  const mapId=personalTd&&personalTd.mapId?personalTd.mapId():lobbySelection.map;
  const category=mapCategoryForMap(mapId),mult=towerPriceMultiplier(mapId);
  const sideLabel=$('#td-side-label');
  const rules=personalTd?.scenarioRules(),teamFull=rules&&personalTd.scenarioTeamFull();
  const random=personalTd?.isMystery?.()??personalTd?.isRandom(),box=$('#td-mystery-box');
  box.hidden=!random;
  if(random)box.disabled=!personalTd.canDrawMysteryBox();
  if(sideLabel){
    const pct=Math.round((mult-1)*100);
    sideLabel.textContent=rules?.rogue?$t('EQUIPE DA EXPEDIÇÃO')+' · '+personalTd.scenarioTeamStatus():random?$t('Caixinha Misteriosa'):rules?personalTd.scenarioTeamStatus():$T`GATINHOS • MÁX 4 • ${category.name.toUpperCase()} ${pct===0?'NORMAL':`${pct>0?'+':''}${pct}%`}`;
  }
  $$('.td-tower-picker [data-td-tower]').forEach(btn=>{
    const id=btn.dataset.tdTower,t=types[id],price=towerPrice(id,mapId);
    const unlocked=rules?rules.roster.includes(id):isTowerUnlocked(id);
    btn.hidden=random||(rules?!unlocked:Boolean((t.secret||t.exclusive)&&!unlocked)||(matchClass!=='all'&&EventRules.categoryOf(id)!==matchClass));
    if(!btn.querySelector('.cat-class-badge'))btn.insertAdjacentHTML('beforeend',EventRules.badge(id,$t));
    const placed=personalTd&&personalTd.towerCount?personalTd.towerCount(id):0;
    const limit=rules?.perType||t.limit||TOWER_LIMIT_PER_TYPE,maxed=placed>=limit||Boolean(teamFull);
    btn.disabled=!unlocked||maxed;
    btn.classList.toggle('locked',!unlocked);
    btn.classList.toggle('maxed',maxed);
    const portrait=btn.querySelector('.tower-icon'),artId=catSkinArt(id);
    if(portrait&&portrait.firstElementChild?.dataset.catArt!==artId)portrait.innerHTML=catPortrait(artId,t.icon);
    const small=btn.querySelector('small');
    if(small){const html='<span class="tower-price">'+Visuals.icon('salmon',$t('salmões'))+` ${price}</span><span class="tower-count">${placed}/${limit}</span>`;if(small.__priceHtml!==html){small.innerHTML=html;small.__priceHtml=html;}}
    btn.title=!unlocked
      ?$T`Bloqueado: ${t.name} libera no nível ${t.unlockLevel}.`
      :teamFull?$t('Limite de gatinhos em campo atingido.'):maxed
        ?$T`${t.name}: limite de ${limit} unidade${limit===1?'':'s'} atingido.`
        :$T`${t.name} • 🐟 ${price} salmões (${category.name}) • ${placed}/${limit} no mapa • ${t.special}`;
  });
}

function renderProfileUi(){
  const lan=window.CatoonsLan;
  if(lan?.connected&&lan.isGuest&&reportedModeLevel!==profile.level){reportedModeLevel=profile.level;lan.send('player-level',{level:profile.level});}
  window.CatoonsIdentity.render(profile);
  const need=requiredXp(profile.level),pct=xpPercent();
  if($('#profile-level')) $('#profile-level').textContent=profile.level;
  if($('#profile-coins')) $('#profile-coins').textContent=profile.coins;
  if($('#profile-stars')) $('#profile-stars').textContent=totalStars();
  if($('#profile-stars-total')) $('#profile-stars-total').textContent=Object.keys(maps).length*3;
  if($('#header-xp-text')) $('#header-xp-text').textContent=`${profile.xp}/${need} XP`;
  if($('#header-xp-fill')) $('#header-xp-fill').style.width=`${pct}%`;
  renderHub();renderMapLobby();renderEventLobby();renderCatCollection();renderHeroCollection();renderPowerShop();renderUnlocks();
  if(personalTd) personalTd.renderHotbar();
  renderRogueLobby();
  Visuals.hydrateCurrency();Visuals.mount();
}

function initNavigation(){
  $('#rogue-start').onclick=()=>personalTd?.startRogue(rogueVariant);
  $('#rogue-resume').onclick=()=>personalTd?.resumeRogue();
  document.addEventListener('click',e=>{
    const variant=e.target.closest('[data-rogue-variant]');if(variant){rogueVariant=variant.dataset.rogueVariant;renderRogueLobby();return;}
    const equip=e.target.closest('[data-relic-equip]');if(equip&&!equip.disabled&&Rogue.equip(profile.rogue,equip.dataset.relicEquip)){sfx('ui');saveProfile();}
  });
  const more=$('#nav-more'),summary=more.querySelector('summary');
  more.addEventListener('click',e=>{if(e.target.closest('button'))more.open=false;});
  const positionMenu=()=>{if(!more.open)return;const r=summary.getBoundingClientRect(),scale=Number(getComputedStyle(document.documentElement).zoom)||1;more.style.setProperty('--nav-menu-top',Math.min(innerHeight-100,r.bottom+8)/scale+'px');more.style.setProperty('--nav-menu-right',Math.max(12,innerWidth-r.right)/scale+'px');};
  summary.onclick=e=>{e.preventDefault();more.open=!more.open;positionMenu();};
  summary.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();more.open=!more.open;positionMenu();}else if(e.key==='ArrowDown'){e.preventDefault();more.open=true;positionMenu();more.querySelector('button').focus();}};
  more.addEventListener('toggle',positionMenu);window.addEventListener('resize',positionMenu);
  document.addEventListener('click',e=>{if(more.open&&!more.contains(e.target))more.open=false;});
  document.addEventListener('keydown',e=>{if(!more.open)return;if(e.key==='Escape'){e.preventDefault();more.open=false;summary.focus();}else if(e.key==='ArrowDown'&&document.activeElement===summary){e.preventDefault();more.querySelector('button').focus();}});
  $('.game-shell').addEventListener('click',event=>{
    const guide=event.target.closest('[data-almanac-section]');
    if(guide){sfx('ui');setScreen('tutorial');document.getElementById(guide.dataset.almanacSection)?.scrollIntoView({block:'start'});return;}
    const button=event.target.closest('button[data-screen],button[data-go-screen],button[data-select-mode]');
    if(!button)return;
    sfx('ui');
    if(button.dataset.selectMode){
      if(!modeUnlocked(button.dataset.selectMode))return;
      lobbySelection.mode=button.dataset.selectMode;
      setScreen('play');
    }else setScreen(button.dataset.screen||button.dataset.goScreen);
  });
  $$('[data-scenarios]').forEach(root=>root.onclick=event=>{
    const action=event.target.closest('[data-scenario-action]')?.dataset.scenarioAction;
    if(!action)return;
    if(action==='details')setScreen('missions');
    else personalTd?.startScenario(action);
  });
  window.addEventListener('popstate',e=>{
    const id=(e.state&&e.state.screen)||(location.hash||'#hub').slice(1);
    if(document.body.dataset.screen==='game'&&id!=='game')personalTd?.leaveMatch(false);
    if(LOBBY_SCREENS.includes(id))setScreen(id,false);
  });
}

function doResetSave(){
  if(cloudSaves?.owner())return;
  profile=cloneDefaultProfile();
  lobbySelection={map:'grove',difficulty:'easy',mode:'campaign',category:'beginner'};
  saveProfile();
  if(personalTd) personalTd.loadSelection('grove','easy','campaign');
}
// v0.18.0 — troca o confirm() nativo do navegador (que não combina com o resto da UI e em
// alguns navegadores/atalhos é fácil de confirmar sem querer) por um modal temático próprio.
function initResetSave(){
  const btn=$('#reset-save'),modal=$('#confirm-delete-modal'),cancelBtn=$('#confirm-delete-cancel'),okBtn=$('#confirm-delete-ok');
  if(!btn) return;
  const closeModal=()=>{ if(modal){modal.classList.remove('visible');modal.setAttribute('aria-hidden','true');} };
  btn.onclick=()=>{
    if(!modal){ if(confirm($t('Apagar moedas, nível, XP, estrelas, vitórias e poderes comprados?')))doResetSave(); return; }
    modal.classList.add('visible');modal.setAttribute('aria-hidden','false');
  };
  if(cancelBtn) cancelBtn.onclick=()=>{sfx('ui');closeModal();};
  if(okBtn) okBtn.onclick=()=>{sfx('ui');doResetSave();closeModal();};
}

// v0.18.0 — resto da "tela de configurações completa": tela cheia/janela e exportar/importar
// save (backup manual entre trocas de PC ou reinstalação, já que hoje o save só vive no
// localStorage do navegador/perfil do launcher).
function showSaveIoStatus(text,isError=false){
  const el=$('#menu-save-io-status');
  if(!el) return;
  el.textContent=text;el.hidden=false;el.classList.toggle('io-error',isError);
  clearTimeout(showSaveIoStatus._t);
  showSaveIoStatus._t=setTimeout(()=>{el.hidden=true;},6000);
}

function downloadProfile(data,filename){
  const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});
  const url=URL.createObjectURL(blob),link=document.createElement('a');
  link.href=url;link.download=filename;
  document.body.appendChild(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),4000);
}

function initCloudSaves(){
  const status=$('#cloud-status'),signIn=$('#cloud-sign-in'),signOut=$('#cloud-sign-out'),sync=$('#cloud-sync');
  if(!cloudSupported){
    status.textContent=$t('Abra o jogo no GitHub Pages para entrar com Google.');
    return;
  }
  const accountLabel=$('#cloud-user'),backup=$('#cloud-backup'),choices=$('#cloud-choice');
  const useLocal=$('#cloud-use-local'),useRemote=$('#cloud-use-remote');
  const messages={
    guest:'Jogue como visitante ou entre com Google para sincronizar seu progresso.',
    loading:'Carregando o login com Google…',
    'signing-in':'Conclua o login na janela do Google.',
    syncing:'Sincronizando com a nuvem…',
    synced:'Progresso sincronizado.',
    pending:'Progresso salvo neste aparelho. A sincronização continua quando a conexão voltar ou ao abrir o perfil.',
    storage:'O navegador não conseguiu guardar a cópia local.',
    denied:'O Firebase recusou o acesso ao save.',
    unavailable:'Não foi possível conectar ao Firebase. Tente novamente.',
    unsupported:'Abra o jogo no GitHub Pages para entrar com Google.',
    popup:'Permita a abertura da janela do Google neste site e tente novamente.',
    'sign-in-error':'Login com Google interrompido. Tente novamente.',
    'sign-out-error':'Não foi possível sair da conta. Tente novamente.',
    link:'Escolha o progresso que deseja vincular.',
    conflict:'Há dois saves diferentes. Escolha qual usar.'
  };
  const summary=p=>{
    const stars=Object.values(p.maps).reduce((n,map)=>n+Object.values(map.cleared).filter(Boolean).length,0);
    return `🎖️ ${$t('Nível')} ${p.level} · ${p.xp} XP · ⭐ ${stars} · 🪙 ${p.coins}`;
  };
  cloudSaves=window.CatoonsCloud.create({
    storage:cloudStorage,initial:initialAccount,normalize:normalizeProfile,fresh:cloneDefaultProfile,
    guest:loadProfile,current:()=>profile,
    canSwitch:()=>document.body.dataset.screen!=='game'&&!$('#loading-screen')?.classList.contains('visible'),
    apply:data=>{
      profile=normalizeProfile(data);applyUiScale(profile.settings.uiScale);
      if($('#menu-ui-scale'))$('#menu-ui-scale').value=String(profile.settings.uiScale);
      $('#profile-name-input').value=profile.identity.name;
      updateMusicVolume();renderProfileUi();
      if(document.body.dataset.screen==='missions')renderMissions();
      if(document.body.dataset.screen==='tutorial')renderTutorial();
    },
    load:()=>import('./firebase-web.js?v=0.32.2').then(module=>module.service),
    view:state=>{
      const {user,active,busy,ready,choice,local}=state;
      status.textContent=$t(messages[state.status]);
      accountLabel.hidden=!user;
      accountLabel.textContent=user?.displayName?`${$t('Conta conectada')} · ${user.displayName}`:$t('Conta conectada');
      signIn.hidden=Boolean(user||active||!ready);signIn.disabled=busy;
      signOut.hidden=!user;signOut.disabled=busy;
      sync.hidden=Boolean((!user&&ready)||state.status==='loading'||choice);
      sync.disabled=busy;
      sync.textContent=$t(ready?'Sincronizar agora':'Tentar conectar');
      backup.hidden=!state.backup;backup.disabled=busy;
      choices.hidden=!choice;
      if(choice){
        const conflict=choice.kind==='conflict';
        $('#cloud-choice-text').textContent=$t(conflict
          ?'A versão escolhida passa a ser o save da conta. A outra fica disponível para download neste aparelho.'
          :'Vincule o progresso deste aparelho à conta Google. A cópia de visitante fica disponível neste navegador.');
        $('#cloud-other-option').hidden=!conflict;
        $('#cloud-local-summary').textContent=summary(local);
        if(conflict)$('#cloud-remote-summary').textContent=summary(choice.other);
        useLocal.textContent=$t(conflict?'Usar o progresso deste aparelho':'Vincular este progresso');
        useLocal.disabled=useRemote.disabled=busy;
      }
      $('#reset-save').disabled=Boolean(active);
      $('#reset-save').title=active?$t('Saia da conta para apagar o progresso de visitante.'):'';
    }
  });
  signIn.onclick=()=>cloudSaves.signIn();
  signOut.onclick=()=>cloudSaves.signOut();
  sync.onclick=()=>cloudSaves.refresh();
  useLocal.onclick=()=>cloudSaves.sync('local');
  useRemote.onclick=()=>cloudSaves.sync('cloud');
  backup.onclick=()=>{
    const previous=cloudSaves.backup();
    if(previous)downloadProfile(previous,'catoons-td-save-anterior.json');
  };
  const retry=()=>{if(cloudSaves.owner()||document.body.dataset.screen==='profile')cloudSaves.refresh();};
  window.addEventListener('online',retry);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)retry();});
  cloudSaves.show();retry();
}

function initSettingsExtras(){
  const fsBtn=$('#menu-fullscreen');
  const syncFsLabel=()=>{ if(fsBtn) fsBtn.textContent=document.fullscreenElement?$t('🗗 Sair da tela cheia'):$t('🖥️ Tela cheia'); };
  if(fsBtn){
    fsBtn.onclick=()=>{
      sfx('ui');
      if(document.fullscreenElement){ document.exitFullscreen().catch(()=>{}); }
      else if(document.documentElement.requestFullscreen){ document.documentElement.requestFullscreen().catch(()=>showSaveIoStatus($t('Não foi possível entrar em tela cheia neste navegador.'),true)); }
    };
  }
  document.addEventListener('fullscreenchange',syncFsLabel);
  syncFsLabel();

  const langSel=$('#menu-language');
  if(langSel){
    langSel.value=I18N_LANG;
    langSel.onchange=e=>{sfx('ui');setGameLanguage(e.target.value);};
  }
  const langBtn=$('#hub-language-btn');
  if(langBtn){
    langBtn.innerHTML=Visuals.icon('globe')+(I18N_LANG==='en'?'PT':'EN');
    langBtn.onclick=()=>{sfx('ui');setGameLanguage(I18N_LANG==='en'?'pt':'en');};
  }

  const scaleSel=$('#menu-ui-scale');
  if(scaleSel){
    scaleSel.value=String(profile.settings&&profile.settings.uiScale||1);
    scaleSel.onchange=e=>{
      sfx('ui');
      const v=Math.max(.7,Math.min(1.4,Number(e.target.value)||1));
      profile.settings.uiScale=v;saveProfile();applyUiScale(v);
    };
  }
  $('#menu-visual-effects').onchange=e=>{profile.settings.visualEffects=e.target.value;saveProfile();};

  const exportBtn=$('#menu-export-save');
  if(exportBtn) exportBtn.onclick=()=>{
    sfx('ui');
    try{
      downloadProfile(profile,`catoons-td-save-${new Date().toISOString().slice(0,10)}.json`);
      showSaveIoStatus($t('✓ Save exportado. Guarde o arquivo .json em um lugar seguro.'));
    }catch(err){ console.warn('Falha ao exportar save.',err); showSaveIoStatus($t('Não foi possível exportar o save.'),true); }
  };

  const importInput=$('#menu-import-save-input'),importBtn=$('#menu-import-save');
  if(importBtn&&importInput){
    importBtn.onclick=()=>{
      sfx('ui');
      if(document.body.dataset.screen==='game'){showSaveIoStatus($t('Volte ao lobby para importar um save.'),true);return;}
      importInput.click();
    };
    importInput.onchange=()=>{
      const file=importInput.files&&importInput.files[0];
      if(!file) return;
      const owner=cloudSaves?.owner();
      const reader=new FileReader();
      reader.onload=()=>{
        if(document.body.dataset.screen==='game'||owner!==cloudSaves?.owner()){importInput.value='';return;}
        try{
          const parsed=JSON.parse(String(reader.result));
          if(owner&&!confirm($t('Importar este arquivo substitui o progresso desta conta neste aparelho e envia a alteração ao sincronizar. Continuar?'))){
            importInput.value='';return;
          }
          profile=normalizeProfile(parsed);
          saveProfile();
          applyUiScale(profile.settings&&profile.settings.uiScale);
          if($('#menu-ui-scale'))$('#menu-ui-scale').value=String(profile.settings&&profile.settings.uiScale||1);
          renderHub();
          if(personalTd&&personalTd.renderHotbar) personalTd.renderHotbar();
          showSaveIoStatus($T`✓ Save importado: nível ${profile.level}, ${profile.coins} moedas, ${totalStars()} estrelas.`);
        }catch(err){
          console.warn('Falha ao importar save.',err);
          showSaveIoStatus($t('Arquivo inválido — não parece um save do Catoons TD.'),true);
        }
        importInput.value='';
      };
      reader.readAsText(file);
    };
  }
}

// v0.22.0 — Tutorial 2.0: as primeiras etapas validam a ação real do jogador.
// O cartão não bloqueia o jogo; quando a ação pedida acontece, a etapa avança sozinha.
const MATCH_TUTORIAL_STEPS=[
  {id:'pick',sel:'.td-tower-picker',action:'towerSelected',text:$t('Comece escolhendo um gatinho na barra. O Dardo é barato e ótimo para aprender.'),task:$t('Escolha qualquer gatinho na barra da direita.')},
  {id:'place',sel:'.canvas-wrap',action:'towerPlaced',text:$t('Agora coloque o gatinho fora da estrada e longe de obstáculos. A área válida é confirmada no próprio mapa.'),task:$t('Clique em um ponto válido do mapa para posicionar.')},
  {id:'inspect',sel:'.canvas-wrap',action:'towerInspected',text:$t('Clique no gatinho que você acabou de colocar. É aqui que você abre upgrades, venda, reposicionamento e Maestria.'),task:$t('Clique em uma torre já colocada.')},
  {id:'wave',sel:'.td-side-controls',action:'waveStarted',text:$t('Sua defesa está pronta. Chame a primeira rodada; depois você pode usar 2×/3× ou até sobrepor ondas quando quiser mais ritmo.'),task:$t('Clique em Rodada 1.')},
  {id:'hero',sel:'.td-hero-slot',text:$t('O Herói equipado é único por partida. Ele sobe do Nv.1 ao Nv.10 no próprio mapa, libera habilidade no Nv.5 e Ultimate no Nv.10.'),task:$t('Herói: 1 por partida. Você pode colocá-lo quando tiver salmões.')},
  {id:'powers',sel:'.power-hotbar-wrap',text:$t('Poderes gastam cargas da mochila e são temporários. Guarde-os para uma onda difícil, um Boss ou quando a defesa estiver perto de romper.'),task:$t('Poderes são consumíveis; usar é opcional.')},
  {id:'menu',sel:'#td-exit',text:$t('Por fim, o Menu pausa a partida e dá acesso a som, tamanho da interface, save e saída. Pronto: o resto você descobre jogando. 🐱'),task:$t('Tutorial concluído.')}
];
let matchTutorialIndex=0,matchTutorialActive=false,matchTutorialAdvanceTimer=null,matchTutorialSteps=MATCH_TUTORIAL_STEPS;
function clearTutorialSpotlight(){ $$('.tutorial-spotlight').forEach(el=>el.classList.remove('tutorial-spotlight')); }
function hideMatchTutorialOverlay(){
  clearTutorialSpotlight();
  if(matchTutorialAdvanceTimer){clearTimeout(matchTutorialAdvanceTimer);matchTutorialAdvanceTimer=null;}
  const overlay=$('#match-tutorial');if(overlay)overlay.hidden=true;
  matchTutorialActive=false;
}
function renderMatchTutorialStep(){
  clearTutorialSpotlight();
  const step=matchTutorialSteps[matchTutorialIndex];
  if(!step){ endMatchTutorial(); return; }
  matchTutorialActive=true;
  const target=$(step.sel);if(target)target.classList.add('tutorial-spotlight');
  if($('#match-tutorial-step'))$('#match-tutorial-step').textContent=$T`Treinamento • ${matchTutorialIndex+1}/${matchTutorialSteps.length}`;
  if($('#match-tutorial-text'))$('#match-tutorial-text').textContent=step.text;
  if($('#match-tutorial-task')){$('#match-tutorial-task').textContent=step.task||'';$('#match-tutorial-task').classList.toggle('done',false);}
  const nextBtn=$('#match-tutorial-next');
  if(nextBtn){
    if(step.action){nextBtn.disabled=true;nextBtn.textContent=$t('Faça a ação destacada');}
    else{nextBtn.disabled=false;nextBtn.textContent=matchTutorialIndex>=matchTutorialSteps.length-1?$t('Concluir tutorial 🐱'):$t('Próximo →');}
  }
}
function startMatchTutorial(short=false){
  matchTutorialSteps=short?[...MATCH_TUTORIAL_STEPS.slice(0,3),{
    ...MATCH_TUTORIAL_STEPS[3],text:$t('Inicie a rodada quando sua defesa estiver pronta. Use 2× ou 3× para acelerar a partida.')
  }]:MATCH_TUTORIAL_STEPS;
  matchTutorialIndex=0;const overlay=$('#match-tutorial');if(!overlay)return;
  overlay.hidden=false;renderMatchTutorialStep();
}
function advanceMatchTutorial(){
  matchTutorialIndex++;
  if(matchTutorialIndex>=matchTutorialSteps.length){endMatchTutorial();return;}
  renderMatchTutorialStep();
}
function notifyMatchTutorialAction(action){
  if(!matchTutorialActive)return;
  const step=matchTutorialSteps[matchTutorialIndex];
  if(!step||step.action!==action)return;
  if($('#match-tutorial-task')){$('#match-tutorial-task').textContent=$t('✓ Feito!');$('#match-tutorial-task').classList.add('done');}
  const nextBtn=$('#match-tutorial-next');if(nextBtn){nextBtn.disabled=true;nextBtn.textContent=$t('✓ Certo!');}
  clearTutorialSpotlight();
  if(matchTutorialAdvanceTimer)clearTimeout(matchTutorialAdvanceTimer);
  matchTutorialAdvanceTimer=setTimeout(()=>{matchTutorialAdvanceTimer=null;advanceMatchTutorial();},520);
}
function endMatchTutorial(){
  hideMatchTutorialOverlay();
  if(!profile.matchTutorialSeen){profile.matchTutorialSeen=true;saveProfile();}
}
function maybeStartMatchTutorial(short=false){
  if(profile.matchTutorialSeen)return;
  setTimeout(()=>{if(!profile.matchTutorialSeen&&document.body.dataset.screen==='game'&&
    (personalTd?.scenarioRules()===Fieldwork.intro)===short)startMatchTutorial(short);},450);
}
function initMatchTutorial(){
  if($('#match-tutorial-next'))$('#match-tutorial-next').onclick=()=>{const step=matchTutorialSteps[matchTutorialIndex];if(step&&step.action)return;sfx('ui');advanceMatchTutorial();};
  if($('#match-tutorial-skip'))$('#match-tutorial-skip').onclick=()=>{sfx('ui');endMatchTutorial();};
}

const loadingTips=[
  $t('Dica: gatinhos Sniper enxergam qualquer camuflado do mapa, de qualquer posição.'),
  $t('Dica: só o Gato Bombinha quebra a blindagem dos balões blindados.'),
  $t('Dica: o Gato Gelinho é FULL AOE — cada ataque acerta todos os alvos no alcance.'),
  $t('Dica: quanto mais forte o balão, mais salmões ele rende ao estourar.'),
  $t('Dica: a cor do balão mostra quantos tiros ele aguenta — Vermelho é 1, e vai subindo até o Preto. Uma torre bem upada pode estourar várias cores de uma vez.'),
  $t('Dica: as rodadas ficam mais difíceis com o tempo — reforce a defesa antes de avançar.'),
  $t('Dica: você pode chamar a próxima rodada mesmo com inimigos ainda em campo.'),
  $t('Dica: use a velocidade 2× ou 3× para acelerar rodadas mais tranquilas.'),
  $t('Dica: poderes da mochila só duram alguns segundos — use no momento certo.'),
  $t('Dica: árvores, pedras e obstáculos grandes bloqueiam a linha de visão dos gatinhos. Posicionamento agora importa mais.')
];

function runMapLoading(mapId,diffId,onReady,modeId='campaign',rules=null){
  const overlay=$('#loading-screen');
  if(!overlay){onReady();return;}
  const map=maps[mapId]||maps.grove,diff=difficulties[diffId]||difficulties.easy;
  const preview=$('#loading-preview');
  const arena=modeId==='boss-event',previewId=arena||!Object.hasOwn(maps,mapId)?'grove':mapId;
  if(!arena)loadArt(mapArtUrl(previewId));
  if(preview){
    preview.className=`loading-preview preview-${previewId}`;
    preview.innerHTML=arena?'':mapPreviewArt(previewId);
  }
  if($('#loading-map-name')) $('#loading-map-name').textContent=modeId==='boss-event'?'Arena · '+EventRules.bosses[eventBossId].title:map.name;
  if($('#loading-diff-name')) $('#loading-diff-name').textContent=rules?$t(rules.name)+' · '+$T`${rules.rounds} rodadas`:modeId==='infinite'?$T`∞ Infinito • ${diff.name} • sem rodada final`:modeId==='boss-event'?$t('👑 Evento diário • 60 rodadas • chefes em 20/40/60'):$T`${diff.name} • ${mapRounds(mapId,diffId)} rodadas`;
  if($('#loading-tip')) $('#loading-tip').textContent=rules
    ?$t(rules.weekKey?'Equipe fixa, sem heróis, poderes ou bônus de maestria.':'Aprenda a posicionar e evoluir gatinhos. Derrube o Mini Dirigível na última rodada.')
    :loadingTips[Math.floor(Math.random()*loadingTips.length)];
  const fill=$('#loading-bar-fill');
  if(fill) fill.style.width='0%';
  overlay.classList.add('visible');
  overlay.setAttribute('aria-hidden','false');
  requestAnimationFrame(()=>overlay.classList.add('show'));

  const duration=900+Math.random()*500;
  const start=performance.now();
  let done=false;
  function step(ts){
    const pct=Math.min(100,((ts-start)/duration)*100);
    if(fill) fill.style.width=`${pct}%`;
    if(pct<100){requestAnimationFrame(step);return;}
    if(done)return;
    done=true;
    onReady();
    overlay.classList.remove('show');
    setTimeout(()=>{overlay.classList.remove('visible');overlay.setAttribute('aria-hidden','true');},220);
  }
  requestAnimationFrame(step);
}

function initPersonalTd(){
  const canvas=$('#personal-td-canvas');
  if(!canvas||personalTd) return;
  const ctx=canvas.getContext('2d'),W=canvas.width,H=canvas.height,MAX_LEVEL=4;
  const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
  let fxCacheKey='',fxCache;
  function fxOptions(){
    const key=(profile.settings.visualEffects||'balanced')+':'+reducedMotion.matches;
    if(key!==fxCacheKey){fxCacheKey=key;fxCache=Visuals.fxBudget(profile.settings.visualEffects,reducedMotion.matches);}
    return fxCache;
  }
  const state={
    map:'grove',difficulty:'easy',mode:'campaign',eventVariant:'normal',eventBossId:'spine',soldTowers:[],bossHealing:0,matchPlayers:1,matchId:'',progressAwards:[],connectionPaused:false,money:720,lives:25,wave:0,lastClearedWave:0,lastFarmPaidWave:0,selected:null,selectedTower:null,selectedHero:false,repositionTower:null,hero:null,
    nextTowerId:1,nextEnemyId:1,paused:false,menuOpen:false,defeatShown:false,gameSpeed:1,waveActive:false,completed:false,rewardGranted:false,
    enemies:[],towers:[],shots:[],spawn:[],shadowBloons:[],pulses:[],lightning:[],airstrikes:[],bombs:[],floatTexts:[],particles:[],impactFx:[],muzzleFx:[],particleTimer:0,screenShake:0,last:0,
    pendingClearCash:0,pendingWaveXp:0,paidMilestones:new Set(),worstLeak:null,eventRulesVersion:EVENT_RULES_VERSION,leakTotals:{},leakReportComplete:true,campaignRulesVersion:1,startingLives:1,marketDeals:[],rogue:null,relics:Rogue.newRelics([]),
    masteryXpGranted:false,masterySession:Object.fromEntries(Object.keys(types).map(id=>[id,{used:false,damage:0,pops:0,income:0,actions:0}])),
    effects:{frenzy:0,focus:0,blizzard:0},powerUiClock:0,synergyAnnounced:{},
    playtest:{visible:false,frames:0,fps:0,lastFpsAt:performance.now(),lastPanelAt:0},
    msg:$t('Escolha um mapa e uma dificuldade no lobby Play.')
  };
  const leaksByRound=new Map();
  let scenario=null,scenarioLoading=false;
  let rogueCardApplying=false,rogueModalOpen=false,roguePauseBefore=false,rogueCardSelection='',rogueRenderKey='',relicRenderKey='',sacrificeOpen=false,sacrificePauseBefore=false;
  let marketOpen=false,marketPauseBefore=null,marketSelection='',marketRenderKey='',marketNotice='';
  let hudPaintAt=0,hudPaintKey='';
  function paintFrameStats(){
    const now=performance.now(),key=[state.lives,state.wave,state.waveActive,state.completed,state.selectedTower,state.selectedHero].join(':');
    if(key!==hudPaintKey||now-hudPaintAt>=100){hudPaintAt=now;hudPaintKey=key;updateStats();}
  }

  const lan=window.CatoonsLan;
  let lanSnapshotAt=0;
  let guestMatchLoading=false,queuedGuestSnapshot=null,guestResultMatchId='';
  const lanGuest=()=>Boolean(lan?.connected&&lan.isGuest);
  const lanHost=()=>Boolean(lan?.connected&&lan.isHost);
  let walletActorId='host';
  const initialMatchMoney=state.money;
  state.playerWallets={host:initialMatchMoney};
  delete state.money;
  const localWalletId=()=>lan?.isGuest?(lan.localPlayerId||'p2'):walletActorId;
  const activeWalletIds=()=>lan?.connected&&Array.isArray(lan.players)&&lan.players.length?lan.players:['host'];
  const walletAmount=id=>Math.max(0,Number(state.playerWallets?.[id])||0);
  const setWallet=(id,value)=>{if(!state.playerWallets)state.playerWallets={};state.playerWallets[id]=Math.max(0,Number(value)||0);};
  const addWallet=(id,value)=>setWallet(id,walletAmount(id)+(Number(value)||0));
  const addAllWallets=value=>activeWalletIds().forEach(id=>addWallet(id,value));
  Object.defineProperty(state,'money',{enumerable:true,configurable:true,get(){return walletAmount(localWalletId());},set(value){setWallet(localWalletId(),value);}});
  const requestLanAction=(action,payload={})=>{if(!lan?.isGuest)return false;if(!lan.recovering)lan.send('action',{action,...payload});return true;};
  function lanSnapshot(){
    return{
      map:state.map,difficulty:state.difficulty,mode:state.mode,eventVariant:state.eventVariant,eventBossId:state.eventBossId,soldTowers:state.soldTowers,bossHealing:state.bossHealing,matchPlayers:state.matchPlayers,matchId:state.matchId,progressAwards:state.progressAwards,connectionPaused:state.connectionPaused,playerWallets:{...state.playerWallets},lives:state.lives,wave:state.wave,
      lastClearedWave:state.lastClearedWave,lastFarmPaidWave:state.lastFarmPaidWave,nextTowerId:state.nextTowerId,nextEnemyId:state.nextEnemyId,
      paused:state.paused,defeatShown:state.defeatShown,gameSpeed:state.gameSpeed,waveActive:state.waveActive,completed:state.completed,
      rewardGranted:state.rewardGranted,pendingClearCash:state.pendingClearCash,pendingWaveXp:state.pendingWaveXp,
      paidMilestones:[...state.paidMilestones],effects:state.effects,hero:state.hero,
      worstLeak:state.defeatShown?state.worstLeak:null,eventRulesVersion:state.eventRulesVersion,campaignRulesVersion:state.campaignRulesVersion,startingLives:state.startingLives,marketDeals:state.marketDeals,relics:state.relics,
      leakTotals:state.defeatShown?state.leakTotals:{},leakReportComplete:state.leakReportComplete,
      towers:state.towers,enemies:state.enemies,spawn:state.spawn,shadowBloons:state.shadowBloons,
      pulses:state.pulses.slice(-24),lightning:state.lightning.slice(-24),airstrikes:state.airstrikes.slice(-12),bombs:state.bombs.slice(-20),
      msg:state.msg
    };
  }
  function broadcastLanSnapshot(force=false){
    if(!lanHost()||document.body.dataset.screen!=='game')return;
    const now=performance.now();if(!force&&now-lanSnapshotAt<120)return;lanSnapshotAt=now;
    lan.send('snapshot',lanSnapshot());
  }
  function applyLanSnapshot(next){
    if(!lanGuest()||!next)return;
    if(rejectLockedLanMode(next.mode))return false;
    if(guestMatchLoading){queuedGuestSnapshot=next;return;}
    const mapChanged=state.map!==next.map||state.mode!==next.mode;
    const localSelection={selected:state.selected,selectedTower:state.selectedTower,selectedHero:state.selectedHero,repositionTower:state.repositionTower};
    Object.assign(state,next);
    state.relics=Rogue.normalizeRelics(next.relics);state.campaignRulesVersion=next.campaignRulesVersion??0;state.startingLives=next.startingLives||Math.max(1,currentMap().lives+currentDifficulty().extraLives);
    state.marketDeals=Fieldwork.normalizeMarketDeals(next.marketDeals,matchRounds());
    state.paidMilestones=new Set(next.paidMilestones||[]);
    state.shots=[];state.floatTexts=[];state.particles=[];state.impactFx=[];state.muzzleFx=[];
    Object.assign(state,localSelection);
    let profileChanged=Fieldwork.discover(profile.discoveries,state.enemies);
    let firstClearBonusXp=0;
    for(const reward of next.progressAwards||[]){
      const first=reward.mapClear&&profile.maps[reward.mapClear]&&!profile.maps[reward.mapClear].cleared[reward.difficulty];
      const accepted=window.CatoonsIdentity.grant(profile,reward);
      if(accepted&&first&&reward.firstClearXp===Fieldwork.firstVictoryXp(reward.difficulty)){
        firstClearBonusXp+=reward.firstClearXp;grantXp(reward.firstClearXp);
      }
      profileChanged=accepted||profileChanged;
    }
    if(profileChanged)saveProfile();
    if(mapChanged)configurePath();
    updateStats();renderUnlocks();renderHeroHud();renderSynergies();updateUpgradePanel();
    if((next.completed||next.defeatShown)&&guestResultMatchId!==next.matchId){guestResultMatchId=next.matchId;showResult(Boolean(next.completed),{coins:state.progressAwards.reduce((sum,reward)=>sum+(reward.marketCoins||0),0),xp:firstClearBonusXp,firstClearBonusXp});}
  }
  function recordProgressReward(reward,persist=true){
    const entry={...reward,id:state.matchId+':'+reward.key};delete entry.key;
    if(!state.progressAwards.some(item=>item.id===entry.id))state.progressAwards.push(entry);
    const granted=window.CatoonsIdentity.grant(profile,entry);
    if(granted&&persist)saveProfile();
    return granted;
  }
  function selectLanTower(id){state.selectedTower=Number(id)||null;state.selectedHero=false;return selectedTower();}
  function handleLanAction(data,actorId='host'){
    if(!lanHost()||!data)return;
    const previousActor=walletActorId;walletActorId=actorId;
    try{
      const action=data.action;
      const ownedTower=()=>{const tower=selectLanTower(data.towerId);return tower&&(!tower.owner||tower.owner===actorId)?tower:null;};
      if(action==='placeTower'){
        const before=state.selected;state.selected=data.towerType;placeTower(Number(data.x),Number(data.y));state.selected=before;
      }else if(action==='startWave')startWave();
      else if(action==='placeHero')placeHero(Number(data.x),Number(data.y));
      else if(action==='speed'){
        state.gameSpeed=Math.max(1,Math.min(3,Number(data.speed)||1));updateSpeedButtons();
      }else if(action==='sell'&&ownedTower())sellSelectedTower();
      else if(action==='upgrade'&&ownedTower())upgradeTower();
      else if(action==='upgradePath'&&ownedTower()){
        const handlers={dart:upgradeDartPath,sniper:upgradeSniperPath,frost:upgradeFrostPath,vine:upgradeVinePath,burst:upgradeBurstPath,ninja:upgradeNinjaPath,laser:upgradeLaserPath,wizard:upgradeWizardPath,electric:upgradeElectricPath,celestial:upgradeCelestialPath,litter:upgradeLitterPath,demonking:upgradeExpansionPath,pilot:upgradeExpansionPath};
        const tower=selectedTower();if(tower&&handlers[tower.type])handlers[tower.type](Number(data.path));
      }else if(action==='priority'&&ownedTower()){
        const tower=selectedTower();tower.priority=TARGET_PRIORITIES.includes(data.priority)?data.priority:'first';
      }else if(action==='move'&&ownedTower()){
        state.repositionTower=Number(data.towerId);state.selectedTower=null;moveRepositionedTower(Number(data.x),Number(data.y));
      }
    }finally{
      walletActorId=previousActor;updateStats();broadcastLanSnapshot(true);
    }
  }
  if(lan){
    let announcedReady=false;
    lan.onStatus(info=>{
      if(document.body.dataset.screen==='rogue')renderRogueLobby();
      state.connectionPaused=Boolean(info.recovering);document.body.classList.toggle('connection-paused',state.connectionPaused&&document.body.dataset.screen==='game');renderConnectionRecovery();
      if(info.connected&&!announcedReady){announcedReady=true;lan.send('ready',{role:info.role,level:profile.level});}
      if(!info.connected){announcedReady=false;roomPlayerLevels={};reportedModeLevel=null;}
      if(['closed','error'].includes(info.status)&&document.body.dataset.screen==='game'&&!info.connected){closeMarket(false,false);state.paused=true;hideGameModal('#pause-menu');setScreen(isBossEvent()?'event':'play');}
    });
    lan.onMessage(message=>{
      if(message.type==='ready'&&lanHost()){
        roomPlayerLevels[message.from]=Math.max(1,Math.floor(Number(message.payload?.level)||1));
        renderMapLobby();renderEventLobby();
        if(document.body.dataset.screen==='game')lan.sendTo(message.from,'resume',{snapshot:lanSnapshot()});
        else{renderEventLobby();lan.send('lobby',{...lobbySelection});lan.send('event-settings',{variant:eventVariant,boss:eventBossId,date:eventSchedule.dateKey});}
      }
      else if(message.type==='player-level'&&lanHost()){
        roomPlayerLevels[message.from]=Math.max(1,Math.floor(Number(message.payload?.level)||1));
        renderMapLobby();renderEventLobby();
      }else if(message.type==='lobby'&&lanGuest()){
        const next=message.payload||{};lobbySelection.map=next.map||lobbySelection.map;lobbySelection.difficulty=next.difficulty||lobbySelection.difficulty;lobbySelection.mode=next.mode||lobbySelection.mode;renderMapLobby();
      }else if(message.type==='resume'&&lanGuest()){
        guestMatchLoading=false;queuedGuestSnapshot=null;const next=message.payload?.snapshot;if(next&&applyLanSnapshot(next)!==false){if(document.body.dataset.screen!=='game')setScreen('game');state.connectionPaused=Boolean(lan.recovering);renderConnectionRecovery();}
      }else if(message.type==='event-settings'&&lanGuest()){
        eventVariant=['easy','normal','insane'].includes(message.payload?.variant)?message.payload.variant:'easy';eventBossId=message.payload?.boss==='eclipse'?'eclipse':'spine';eventSchedule={id:eventBossId,dateKey:message.payload?.date||eventSchedule.dateKey};renderEventLobby();
      }else if(message.type==='start'&&lanGuest()){
        const next=message.payload||{};
        if(rejectLockedLanMode(next.mode))return;
        guestMatchLoading=true;queuedGuestSnapshot=null;
        runMapLoading(next.map,next.difficulty,()=>{if(!lanGuest()||!loadSelection(next.map,next.difficulty,next.mode,next.variant,next.boss)){guestMatchLoading=false;queuedGuestSnapshot=null;return;}setScreen('game');guestMatchLoading=false;if(queuedGuestSnapshot){const snapshot=queuedGuestSnapshot;queuedGuestSnapshot=null;applyLanSnapshot(snapshot);}setMsg($t('🐾 Cooperativo conectado. Cada jogador tem seus próprios salmões; vidas, mapa e ondas são compartilhados.'));},next.mode);
      }else if(message.type==='return-lobby'&&lanGuest()){
        closeMarket(false,false);state.paused=true;closePauseMenu(false);hideGameModal('#result-screen');setScreen(message.payload?.screen==='event'?'event':'play');
      }else if(message.type==='action')handleLanAction(message.payload,message.from);
      else if(message.type==='snapshot')applyLanSnapshot(message.payload);
    });
  }
  function rejectLockedLanMode(mode){
    if(mode!=='rogue'&&modeUnlocked(mode))return false;
    closeMarket(false,false);
    guestMatchLoading=false;queuedGuestSnapshot=null;
    lan?.disconnect();state.paused=true;hideGameModal('#pause-menu');hideGameModal('#result-screen');
    if(mode!=='boss-event'&&mode!=='rogue')lobbySelection.mode=mode;
    setScreen(mode==='rogue'?'rogue':mode==='boss-event'?'event':'play');
    return true;
  }
  function renderConnectionRecovery(){
    const root=$('#connection-recovery');if(!root)return;
    const active=Boolean(lan?.recovering&&document.body.dataset.screen==='game');root.hidden=!active;
    document.body.classList.toggle('connection-paused',active);
    if(active&&$('#connection-recovery-text'))$('#connection-recovery-text').textContent='Tentando restabelecer a conexão · '+Math.max(0,Math.ceil((lan.recoveryUntil-Date.now())/1000))+'s. Seus gatos, salmões e a rodada ficam preservados. A equipe continua automaticamente quando a conexão voltar.';
  }
  setInterval(renderConnectionRecovery,500);
  if($('#connection-abandon'))$('#connection-abandon').onclick=()=>{lan?.disconnect();state.connectionPaused=false;renderConnectionRecovery();state.paused=true;setScreen(isBossEvent()?'event':'play');};

  // A maioria dos mapas tem uma única rota (`map.path`). Mapas com duas rotas paralelas
  // (Difíceis/Impossíveis) usam `map.paths` (array de rotas) em vez de `map.path`; `path`/
  // `segs`/`total` abaixo sempre refletem a rota de índice 0, mantidos por compatibilidade
  // com todo o código que já assumia uma única rota. `pathsList`/`segsList`/`totalsList`
  // guardam TODAS as rotas do mapa atual, indexadas por `enemy.path` (0 = primeira rota,
  // 1 = segunda rota; balões sem `.path` definido usam a rota 0, ou seja, mapas antigos
  // continuam funcionando sem qualquer mudança).
  let path=[],segs=[],total=0;
  let pathsList=[],segsList=[],totalsList=[];

  function currentMap(){return isBossEvent()?(state.eventBossId==='eclipse'?ECLIPSE_ARENA_MAP:EVENT_ARENA_MAP):maps[state.map];}
  function currentDifficulty(){return difficulties[state.difficulty];}
  function isInfinite(){return state.mode==='infinite';}
  function isRandom(){return state.mode==='random';}
  function isRogue(){return state.mode==='rogue';}
  function isMystery(){return isRandom()||isRogue();}
  function expandedCampaign(){return state.campaignRulesVersion>=1&&!scenario&&!isInfinite()&&!isBossEvent()&&!isTraining();}
  function isBossEvent(){return state.mode==='boss-event';}
  function isTraining(){return state.mode==='training';}
  function startScenario(mode){
    if(scenarioLoading||!['intro','weekly'].includes(mode))return;
    if(roomBusy()){alert($t('Saia da sala cooperativa para jogar esta missão solo.'));return;}
    const rules=mode==='intro'?Fieldwork.intro:Fieldwork.weeklyChallenge();
    sfx('ui');scenarioLoading=true;
    runMapLoading(rules.map,rules.difficulty,()=>{
      scenarioLoading=false;
      if(roomBusy())return;
      loadSelection(rules.map,rules.difficulty,mode,eventVariant,eventBossId,rules);
      setScreen('game');
      if(mode==='intro')maybeStartMatchTutorial(true);
    },mode,rules);
  }
  function scenarioTeamFull(){return Boolean(scenario&&state.towers.length>=scenario.limit);}
  function scenarioTeamStatus(){
    return `${state.towers.length}/${scenario.limit} ${$t('em campo')} · ${scenario.perType} ${$t('por tipo')}`;
  }
  function allowedMatchTower(id){return scenario?scenario.roster.includes(id):isTowerUnlocked(id);}
  function matchTowerLimit(id){return scenario?.perType||types[id].limit||TOWER_LIMIT_PER_TYPE;}
  function matchMasteryLevel(id){return scenario?1:masteryState(id).level;}
  function canCheckpoint(){return state.matchPlayers===1&&!roomBusy()&&CHECKPOINT_MODES.includes(state.mode);}
  function captureCheckpoint(){
    if(!canCheckpoint()||state.waveActive||state.lives<=0||state.completed)return false;
    const snapshot=Object.fromEntries(CHECKPOINT_FIELDS.map(key=>[key,state[key]]));
    profile.checkpoints[state.mode]={...structuredClone(snapshot),schema:1,money:state.money,savedAt:Date.now()};
    return true;
  }
  function clearCheckpoint(){
    if(profile.checkpoints[state.mode]?.matchId===state.matchId)delete profile.checkpoints[state.mode];
  }
  function confirmReplacement(mode){
    return roomBusy()||!profile.checkpoints[mode]||confirm($t('Começar de novo substitui a partida solo salva deste modo. Continuar?'));
  }
  function resumeCheckpoint(mode){
    if(!modeUnlocked(mode))return;
    if(roomBusy()){alert($t('Saia da sala cooperativa para continuar a partida solo.'));return;}
    const slot=normalizeCheckpoints(profile.checkpoints)[mode];
    if(!slot)return;
    loadSelection(slot.map,slot.difficulty,slot.mode,slot.eventVariant,slot.eventBossId,slot.mode==='rogue'?rogueRules(slot.rogue.variant,slot.rogue.stage):null);
    for(const key of CHECKPOINT_FIELDS)if(Object.hasOwn(slot,key))state[key]=structuredClone(slot[key]);
    for(const tower of state.towers)tower.elevated=Boolean(perchAt(tower.x,tower.y));
    state.money=slot.money;state.missionSettledWave=slot.wave;
    state.objectivesVersion=slot.objectivesVersion??0;
    state.eventRulesVersion=slot.eventRulesVersion??0;state.campaignRulesVersion=slot.campaignRulesVersion??0;state.startingLives=slot.startingLives||Math.max(1,currentMap().lives+currentDifficulty().extraLives);
    state.leakTotals=slot.leakTotals||{};state.leakReportComplete=slot.leakReportComplete===true;
    state.marketDeals=Fieldwork.normalizeMarketDeals(slot.marketDeals,matchRounds());
    state.relics=Rogue.normalizeRelics(slot.relics);
    if(isRogue()){state.rogue=Rogue.normalizeRun(slot.rogue,Object.keys(types));scenario=rogueRules(state.rogue.variant,state.rogue.stage);configurePath();}
    setScreen('game');renderUnlocks();renderHeroHud();renderEffects();updateStats();
    setMsg($T`💾 Partida retomada. Próxima rodada: ${state.wave+1}.`);
    if(isRogue()&&state.rogue.awaiting)openRogueStage();
  }
  function countMission(id,amount=1){
    if(!scenario&&!isTraining()&&state.matchPlayers===1&&!roomBusy())state.missionCounts[id]=(state.missionCounts[id]||0)+amount;
  }
  function settleMissionCounts(){
    if(scenario)return 0;
    const coins=Fieldwork.advance(profile,state.missionCounts);
    state.missionCounts={};
    return coins;
  }
  function settleCheckpointProgress(){
    for(const reward of state.pendingBossRewards){
      if(recordProgressReward(reward,false))profile.coins+=reward.coins;
    }
    state.pendingBossRewards=[];
    for(const [id,amount] of Object.entries(state.pendingPowers))profile.inventory[id]=Math.max(0,profile.inventory[id]-amount);
    state.pendingPowers={};
  }
  function eventRules(){return EventRules.eventFormat(state.eventVariant,state.eventRulesVersion??0);}
  function matchRounds(){return scenario?.rounds||(isBossEvent()?eventRules().rounds:mapRounds(state.map,state.difficulty,state.campaignRulesVersion));}
  function mapWaveRule(round,index){
    return !scenario&&!isBossEvent()&&!isTraining()&&!isInfinite()
      ?Fieldwork.mapWaveRule(state.map,round,index,matchRounds(),state.difficulty):{};
  }
  function rogueRules(variant,stage=0){return {rogue:true,variant,stage,name:$t('Travessia das Relíquias'),rounds:6,money:500,lives:30,limit:6,perType:4,roster:Object.keys(types)};}
  function startRogue(variant='normal'){
    if(roomBusy()||!confirmReplacement('rogue'))return;
    const rules=rogueRules(variant);
    runMapLoading('grove',variant==='extreme'?'hard':'normal',()=>{if(roomBusy())return;loadSelection('grove',variant==='extreme'?'hard':'normal','rogue','normal','spine',rules);setScreen('game');captureCheckpoint();saveProfile();},'rogue',rules);
  }
  function rogueCardCandidates(){
    if(!isRogue())return [];
    const choices=[];
    for(const t of state.towers){
      const paths=COLLECTION_TOWER_PATHS[t.type];
      if(paths){for(let path=0;path<3;path++)if(Rogue.pathAllowed(t,path,state.rogue.stage)){
        const tier=(t.paths?.[path]||0)+1,data=paths[path].tiers[tier-1];
        choices.push({id:t.id+':path:'+path+':'+tier,unit:t.id,kind:'path',path,tier,name:data.name,text:data.description});
      }}else if(t.type!=='mister'&&(t.level||1)<Rogue.maxLevel(state.rogue.stage))choices.push({id:t.id+':level:'+((t.level||1)+1),unit:t.id,kind:'level',tier:(t.level||1)+1,name:$t('Evolução de unidade'),text:$t('Aumenta um nível deste gatinho sem gastar salmões.')});
      const stats=towerStats(t);
      if(state.rogue.stage>=1&&!t.rogueAdapt&&stats.damage>0&&(!stats.detectsCamo||!stats.breaksArmor))choices.push({id:t.id+':adapt',unit:t.id,kind:'adapt',name:$t('Olhar de Cerco'),text:$t('Este gatinho passa a enxergar camuflados e romper blindagens.')});
    }
    return choices;
  }
  function ensureRogueDraft(){
    const r=state.rogue,candidates=rogueCardCandidates();
    if(!r?.pendingCards||!candidates.length)return [];
    if(r.draft?.length&&r.draft.every(c=>candidates.some(valid=>valid.id===c.id))){r.draft=r.draft.map(c=>candidates.find(valid=>valid.id===c.id));return r.draft;}
    const upgrades=candidates.filter(c=>c.kind!=='adapt');r.draft=Rogue.shuffle(r,upgrades).slice(0,3);
    const continuations=upgrades.filter(c=>c.kind==='path'&&c.tier>1||c.kind==='level'&&c.tier>2),highest=Math.max(0,...continuations.map(c=>c.tier));
    const continuation=Rogue.shuffle(r,continuations.filter(c=>c.tier===highest))[0];
    if(continuation&&!r.draft.some(c=>c.id===continuation.id))r.draft=[continuation,...r.draft.slice(0,2)];
    if(r.stage>=1&&state.towers.filter(t=>{const st=towerStats(t);return st.damage>0&&st.detectsCamo&&st.breaksArmor;}).length<(currentMap().paths?.length||1)){
      const score=c=>{const st=towerStats(state.towers.find(t=>t.id===c.unit));return (st.damage||0)/Math.max(.1,st.rate||1)*(st.fullAoe?3:st.splash?2:1);};
      const adapt=candidates.filter(c=>c.kind==='adapt').sort((a,b)=>score(b)-score(a))[0];if(adapt&&!r.draft.some(c=>c.id===adapt.id))r.draft=[adapt,...r.draft.slice(0,2)];
    }
    if(!r.draft.length)r.draft=Rogue.shuffle(r,candidates.filter(c=>c.kind==='adapt')).slice(0,3);
    captureCheckpoint();saveProfile(false);return r.draft;
  }
  function openRogueDraft(){
    if(!isRogue()||state.waveActive||state.enemies.length||state.spawn.length||state.completed||state.lives<=0)return;
    if(state.rogue.awaiting){openRogueStage();return;}
    const choices=ensureRogueDraft();rogueCardSelection='';
    if(!rogueModalOpen){roguePauseBefore=state.paused;state.paused=true;rogueModalOpen=true;}
    $('#rogue-modal-kicker').textContent=$t('ESCOLHA SEU CAMINHO');$('#rogue-modal-title').textContent=$t('Cartas de aprimoramento');
    $('#rogue-modal-text').textContent=choices.length?$t('Escolha uma melhoria para uma unidade. As outras opções são descartadas.')+' · '+state.rogue.pendingCards+' '+$t('cartas disponíveis'):state.rogue.pendingCards?$t('Posicione seus gatos. Se todos já atingiram o limite da etapa, as cartas ficam guardadas para o próximo mapa.'):$t('Estoure balões para conquistar a próxima carta.');
    $('#rogue-draft').innerHTML=choices.map(c=>{const t=state.towers.find(t=>t.id===c.unit);return '<button type="button" data-rogue-card="'+EventRules.escape(c.id)+'" aria-pressed="false">'+catPortrait(catSkinArt(t.type),types[t.type].icon)+'<small>'+types[t.type].name+(c.tier?' · '+(c.kind==='path'?'T':'Nv. ')+c.tier:'')+'</small><b>'+c.name+'</b><span>'+c.text+'</span></button>';}).join('');
    $('#rogue-modal-close').hidden=false;$('#rogue-modal-action').textContent=$t('Aplicar carta');$('#rogue-modal-action').disabled=true;
    showGameModal('#rogue-modal');$('#rogue-modal-close').focus();
  }
  function closeRogueModal(resume=true){
    if(!rogueModalOpen)return false;hideGameModal('#rogue-modal');rogueModalOpen=false;if(resume)state.paused=roguePauseBefore;rogueCardSelection='';return true;
  }
  function applyRogueCard(id){
    if(!isRogue()||!state.rogue.pendingCards||state.waveActive||state.enemies.length||state.spawn.length||state.rogue.awaiting)return false;
    const card=state.rogue.draft?.find(c=>c.id===id),valid=rogueCardCandidates().find(c=>c.id===id);if(!card||!valid)return false;
    const t=state.towers.find(t=>t.id===card.unit),before=JSON.stringify([t.paths,t.level,t.rogueAdapt]),selected=state.selectedTower;
    rogueCardApplying=true;state.selectedTower=t.id;
    try{
      if(card.kind==='adapt')t.rogueAdapt=true;
      else if(card.kind==='level')upgradeTower();
      else({dart:upgradeDartPath,sniper:upgradeSniperPath,frost:upgradeFrostPath,vine:upgradeVinePath,burst:upgradeBurstPath,ninja:upgradeNinjaPath,laser:upgradeLaserPath,wizard:upgradeWizardPath,electric:upgradeElectricPath,celestial:upgradeCelestialPath,litter:upgradeLitterPath,demonking:upgradeExpansionPath,pilot:upgradeExpansionPath})[t.type](card.path);
    }finally{rogueCardApplying=false;state.selectedTower=selected;}
    if(before===JSON.stringify([t.paths,t.level,t.rogueAdapt]))return false;
    state.rogue.pendingCards--;state.rogue.draft=null;captureCheckpoint();saveProfile();
    if(state.rogue.pendingCards&&rogueCardCandidates().length)openRogueDraft();else closeRogueModal(true);
    updateStats();updateUpgradePanel();return true;
  }
  function openRogueStage(){
    if(!isRogue()||!state.rogue.awaiting)return;
    if(!rogueModalOpen){roguePauseBefore=state.paused;rogueModalOpen=true;}state.paused=true;
    const r=state.rogue,relic=Rogue.relics[r.stage];
    $('#rogue-modal-kicker').textContent=$t('ETAPA CONCLUÍDA');$('#rogue-modal-title').textContent=maps[state.map].name+' ✓';
    $('#rogue-modal-text').textContent=$t('Vidas')+': '+state.lives+' · '+$t('salmões')+': '+Math.floor(state.money)+' · '+$t('Próximo mapa')+': '+maps[Rogue.maps[r.stage+1]].name+'. '+$t('Sua equipe e aprimoramentos seguem na viagem. Reposicione os gatos sem custo.');
    $('#rogue-draft').innerHTML='<article class="relic-card"><span>'+Visuals.icon(relic.icon)+'</span><h4>'+$t(relic.name)+'</h4><p>'+$t(relic.description)+'</p><small>'+$t(r.variant==='extreme'?'Relíquia conquistada para a campanha!':'Conquiste esta relíquia vencendo a etapa na Extrema.')+'</small></article>';
    $('#rogue-modal-close').hidden=true;$('#rogue-modal-action').disabled=false;$('#rogue-modal-action').textContent=$t('Seguir para o próximo mapa');
    showGameModal('#rogue-modal');$('#rogue-modal-action').focus();
  }
  function advanceRogueStage(){
    if(!isRogue()||!state.rogue.awaiting||state.rogue.stage>=3)return false;
    closeRogueModal(false);const r=state.rogue;r.reserve=structuredClone(state.towers);r.stage++;r.awaiting=false;r.pendingCards+=r.stage>=2?2:1;r.draft=null;
    state.map=Rogue.maps[r.stage];scenario=rogueRules(r.variant,r.stage);state.wave=0;state.lastClearedWave=0;state.lastFarmPaidWave=0;state.missionSettledWave=0;
    state.towers=[];state.enemies=[];state.spawn=[];state.shots=[];state.shadowBloons=[];state.airstrikes=[];state.bombs=[];state.pulses=[];state.lightning=[];state.floatTexts=[];state.impactFx=[];state.muzzleFx=[];
    state.selected=null;state.selectedTower=null;state.repositionTower=null;state.paused=false;state.pendingClearCash=0;state.pendingWaveXp=0;
    configurePath();playMusicTheme(state.map);captureCheckpoint();saveProfile();renderUnlocks();updateStats();setMsg($t('Reposicione sua equipe da reserva antes de iniciar.'));return true;
  }
  function completeRogueStage(){
    const r=state.rogue;if(!r||r.awaiting||state.rewardGranted)return;
    if(r.variant==='extreme')Rogue.unlock(profile.rogue,r.stage);
    if(r.stage<3){r.awaiting=true;captureCheckpoint();saveProfile();updateStats();openRogueStage();return;}
    state.rewardGranted=true;state.completed=true;clearCheckpoint();const reward=Rogue.finish(profile.rogue,state.matchId,r.variant);
    if(reward){profile.coins+=reward.coins;grantXp(reward.xp);}saveProfile();updateStats();showResult(true,reward||{});
  }
  function placeRogueReserve(id,x,y){
    if(!isRogue()||state.waveActive||!Number.isFinite(x)||!Number.isFinite(y)||x<0||x>W||y<0||y>H)return false;
    const index=state.rogue.reserve.findIndex(t=>t.id===id);if(index<0)return false;
    if(distPath(x,y)<43||obstacleAt(x,y,24)||state.towers.some(t=>Math.hypot(t.x-x,t.y-y)<46)){setMsg($t('Escolha um local livre, fora do caminho.'));return false;}
    const unit=state.rogue.reserve.splice(index,1)[0];Object.assign(unit,{x,y,cool:0,elevated:Boolean(perchAt(x,y))});state.towers.push(unit);cancelPlacement(true);captureCheckpoint();saveProfile(false);renderUnlocks();updateStats();return true;
  }
  function renderRogueHud(){
    const hud=$('#rogue-hud'),bench=$('#rogue-reserve');hud.hidden=bench.hidden=!isRogue();document.body.dataset.run=isRogue()?'rogue':'';if(!isRogue())return;
    const r=state.rogue;$('#rogue-stage-label').textContent=$t('Etapa')+' '+(r.stage+1)+'/4 · '+$t(r.variant==='extreme'?'Extrema':'Normal');
    $('#rogue-card-progress').textContent=Math.floor(r.layers)+'/'+Rogue.nextCard(r)+' '+$t('camadas')+' · '+r.pendingCards+' '+$t('cartas');
    $('#rogue-open-cards').disabled=state.waveActive;$('#rogue-open-cards').textContent=$t('Cartas')+' '+r.pendingCards;
    const key=JSON.stringify([r.reserve.map(t=>t.id),state.selected]);
    if(key!==rogueRenderKey){rogueRenderKey=key;bench.innerHTML=r.reserve.length?'<small>'+$t('RESERVA · GRÁTIS')+'</small>'+r.reserve.map(t=>'<button type="button" data-rogue-reserve="'+t.id+'">'+catPortrait(catSkinArt(t.type),types[t.type].icon)+'<span>'+types[t.type].name+'</span></button>').join(''):'';}
    const box=$('#td-mystery-box');box.disabled=state.towers.length+r.reserve.length>=6;box.title=$t('Sortear novo gatinho · 200 salmões');
  }
  function relicIncome(value,round){return Math.max(0,Math.round(value*(isRogue()?.75:Rogue.fortuneMultiplier(state.relics,round))));}
  function relicDps(){const list=state.towers.map(t=>towerStats(t));if(state.hero)list.push(heroStats(state.hero));return Rogue.teamDps(list)*(effectActive('focus')?2:1)*(effectActive('frenzy')?2:1)*(state.relics.spear>0?2:1);}
  function activateRelic(id,confirmed=false){
    const r=state.relics;
    if(state.mode!=='campaign'||scenario||lanGuest()||state.connectionPaused||lan?.recovering||state.completed||state.lives<=0||!r.ids.includes(id))return false;
    if(id==='fortune'){
      if(state.waveActive||state.enemies.length||state.spawn.length||r.fortuneWaves.length>=2||state.wave>=matchRounds()||r.fortuneWaves.includes(state.wave+1))return false;
      r.fortuneWaves.push(state.wave+1);captureCheckpoint();saveProfile(false);setMsg($t('Fortuna preparada para a próxima rodada.'));
    }else{
      if(!state.waveActive||!state.enemies.some(e=>!e.dead)&&!state.spawn.length)return false;
      if(id==='spear'){if(r.spearCooldown>0)return false;r.spear=10;r.spearCooldown=180;}
      if(id==='domain'){if(r.domainUsed)return false;r.domainUsed=true;r.domain=15;}
      if(id==='sacrifice'){
        if(r.sacrificeUsed||!state.towers.length&&!state.hero||!state.enemies.some(e=>!e.dead))return false;
        if(!confirmed){sacrificePauseBefore=state.paused;if(!lan?.connected)state.paused=true;sacrificeOpen=true;$('#relic-confirm-text').textContent=$t('Todos os gatos e o herói serão consumidos sem reembolso.')+' '+$t('Dano para cada inimigo presente')+': '+Math.round(relicDps()*10)+'. '+(lan?.connected?$t('Isso afeta a equipe inteira.'):'');showGameModal('#relic-confirm-modal');$('#relic-confirm-cancel').focus();return false;}
        const amount=relicDps()*10;r.sacrificeUsed=true;
        state.soldTowers.push(...state.towers.map(t=>({...t,sacrificed:true})));if(state.hero)state.soldTowers.push({...state.hero,type:'hero:'+state.hero.type,sacrificed:true});
        state.towers=[];state.hero=null;state.shots=[];state.bombs=[];state.airstrikes=[];state.shadowBloons=[];state.selectedTower=null;state.selectedHero=false;
        for(const enemy of [...state.enemies])if(!enemy.dead)damageEnemy(enemy,amount,{sourceType:'relic',breaksArmor:true,detectsCamo:true,universalPop:true});
        state.pulses.push({x:W/2,y:H/2,range:Math.max(W,H),life:1,maxLife:1,color:'#e8bd8b'});canvas.classList.remove('relic-sacrifice-flash');void canvas.offsetWidth;canvas.classList.add('relic-sacrifice-flash');renderUnlocks();updateUpgradePanel();
      }
    }
    sfx('ui');updateStats();broadcastLanSnapshot(true);return true;
  }
  function closeSacrifice(resume=true){if(!sacrificeOpen)return false;sacrificeOpen=false;hideGameModal('#relic-confirm-modal');if(resume&&!lan?.connected)state.paused=sacrificePauseBefore;return true;}
  function renderRelics(){
    const root=$('#td-relics'),r=state.relics;root.hidden=state.mode!=='campaign'||Boolean(scenario)||!r.ids.length;if(root.hidden)return;
    const busy=state.waveActive&&(state.enemies.length+state.spawn.length>0),guest=lanGuest();
    const key=JSON.stringify([r.ids,r.fortuneWaves,r.domainUsed,r.sacrificeUsed,Math.ceil(r.spear),Math.ceil(r.spearCooldown),Math.ceil(r.domain),busy,guest,state.wave,state.completed,state.connectionPaused,Boolean(state.towers.length||state.hero)]);if(key===relicRenderKey)return;relicRenderKey=key;
    if(root.__loadout!==r.ids.join(',')){root.__loadout=r.ids.join(',');root.innerHTML=r.ids.map(id=>'<button type="button" data-activate-relic="'+id+'">'+Visuals.icon(Rogue.relics.find(r=>r.id===id).icon)+'<small></small></button>').join('');}
    for(const id of r.ids){const def=Rogue.relics.find(r=>r.id===id);let disabled=guest||state.completed||state.lives<=0||state.connectionPaused,status='';
      if(id==='fortune'){status=(2-r.fortuneWaves.length)+'/2';disabled=disabled||busy||r.fortuneWaves.length>=2||r.fortuneWaves.includes(state.wave+1)||state.wave>=matchRounds();if(r.fortuneWaves.includes(state.wave+1))status=$t('Pronta');}
      if(id==='spear'){status=r.spear>0?Math.ceil(r.spear)+'s':r.spearCooldown>0?Math.ceil(r.spearCooldown)+'s':$t('Pronta');disabled=disabled||!busy||r.spearCooldown>0;}
      if(id==='domain'){status=r.domain>0?Math.ceil(r.domain)+'s':r.domainUsed?'0/1':'1/1';disabled=disabled||!busy||r.domainUsed;}
      if(id==='sacrifice'){status=r.sacrificeUsed?'0/1':'1/1';disabled=disabled||!busy||r.sacrificeUsed||!state.towers.length&&!state.hero;}
      const button=root.querySelector('[data-activate-relic="'+id+'"]');button.disabled=Boolean(disabled);button.classList.toggle('active',Boolean(id==='spear'&&r.spear>0||id==='domain'&&r.domain>0));button.setAttribute('aria-label',$t(def.name)+' · '+status);button.title=$t(def.name)+': '+$t(def.description)+(guest?' · '+$t('O anfitrião ativa as relíquias.'):'');const small=button.querySelector('small');if(small.textContent!==status)small.textContent=status;
    }
  }
  function marketReason(){
    return Fieldwork.marketAvailability({mode:state.mode,scenario:Boolean(scenario),wave:state.wave,rounds:matchRounds(),
      busy:state.waveActive||Boolean(state.enemies.length||state.spawn.length),finished:state.completed||state.lives<=0,
      recovering:state.connectionPaused||Boolean(lan?.recovering),guest:lanGuest()||walletActorId!=='host',deals:state.marketDeals});
  }
  function marketModifiers(round){
    return !scenario&&['campaign','random','boss-event'].includes(state.mode)?Fieldwork.marketModifiers(state.marketDeals,round):{speed:1,count:1};
  }
  function marketGain(offer){
    return offer.timing==='now'?$T`+🐟 ${offer.salmon} agora`:offer.timing==='clear'
      ?$T`+🐟 ${offer.salmon} ao vencer as 2 rodadas`:$T`+🪙 ${offer.coins} somente ao vencer a partida`;
  }
  function marketRisk(offer){
    return [offer.speed?$T`+${Math.round(offer.speed*100)}% velocidade`:'',offer.count?$T`+${Math.round(offer.count*100)}% balões`:''].filter(Boolean).join(' · ');
  }
  function marketDealStatus(deal){
    const offer=Fieldwork.marketOffer(deal.offerId);
    if(deal.rewarded&&deal.cleared)return $t('Concluído · recompensa recebida');
    if(state.lives<=0||state.defeatShown)return deal.rewarded?$t('Encerrado · adiantamento recebido'):$t('Encerrado sem recompensa');
    if(deal.cleared)return $t('Risco concluído · moedas na vitória');
    return $T`Risco nas rodadas ${deal.acceptedWave+1} e ${deal.acceptedWave+2}`+(offer.timing==='now'?' · '+$t('Adiantamento recebido'):'');
  }
  function renderMarket(){
    const button=$('#td-market'),supported=!scenario&&['campaign','random','boss-event'].includes(state.mode);
    button.hidden=!supported;
    const counter=state.marketDeals.length+'/3';
    if($('#market-count').textContent!==counter)$('#market-count').textContent=counter;
    button.setAttribute('aria-label',$t('Mercado de Peixes')+' · '+counter);
    if(!marketOpen)return;
    const reason=marketReason(),key=JSON.stringify([reason,state.wave,state.marketDeals,marketSelection,marketNotice,Boolean(lan?.connected)]);
    if(key===marketRenderKey)return;marketRenderKey=key;
    const reasons={mode:'Disponível na Campanha, Caixinha Misteriosa e eventos de bosses.',finished:'Esta partida já terminou.',host:'Somente o anfitrião pode aceitar um acordo.',
      connection:'Aguarde a reconexão da equipe.',limit:'Limite de 3 negociações atingido.',round:'Você já negociou nesta rodada. Conclua a próxima para negociar novamente.',
      busy:'Limpe o campo para negociar entre rodadas.',early:'Conclua 2 rodadas para negociar.',late:'São necessárias pelo menos 2 rodadas restantes.'};
    $('#market-status').textContent=marketNotice||(reason?$t(reasons[reason]):$T`Rodada ${state.wave} concluída · ${3-state.marketDeals.length} negociações restantes`);
    $('#market-coop').hidden=!lan?.connected;
    // Keep the offer buttons stable across snapshots and pointerdown/up.
    if(!$('#market-offers').children.length)$('#market-offers').innerHTML=Fieldwork.marketOffers.map(offer=>
      '<button type="button" class="market-offer" data-market-offer="'+offer.id+'" aria-pressed="false"><b>'+offer.icon+' '+$t(offer.name)+'</b><span class="market-gain">'+marketGain(offer)+'</span><span class="market-risk">'+marketRisk(offer)+'</span><small>'+$t('Risco nas próximas 2 rodadas. Pode repetir a oferta em outra rodada.')+'</small></button>').join('');
    Visuals.hydrateCurrency($('#market-offers'));
    for(const card of $$('#market-offers button')){
      card.disabled=Boolean(reason);card.setAttribute('aria-pressed',String(card.dataset.marketOffer===marketSelection));
    }
    const selected=Fieldwork.marketOffer(marketSelection),confirmation=$('#market-confirmation');
    confirmation.hidden=!selected||Boolean(reason);
    if(selected&&!reason){
      const proposed=[...state.marketDeals,{offerId:selected.id,acceptedWave:state.wave}];
      confirmation.textContent=$t('Confirmar')+': '+$t(selected.name)+' · '+marketGain(selected)+'. '+$t('Risco total com os acordos ativos')+': '+[state.wave+1,state.wave+2].map(round=>{
        const mod=Fieldwork.marketModifiers(proposed,round);
        return $T`Rodada ${round}`+' — '+$T`+${Math.round((mod.speed-1)*100)}% velocidade`+' · '+$T`+${Math.round((mod.count-1)*100)}% balões`;
      }).join('; ')+'. '+$t('Acordos aceitos não podem ser cancelados.');
    }
    $('#market-accept').disabled=Boolean(reason)||!selected;
    $('#market-history').hidden=!state.marketDeals.length;
    $('#market-history-list').innerHTML=state.marketDeals.map(deal=>'<article><b>'+Fieldwork.marketOffer(deal.offerId).icon+' '+$t(Fieldwork.marketOffer(deal.offerId).name)+'</b><span>'+marketDealStatus(deal)+'</span></article>').join('');
  }
  function openMarket(){
    if(state.completed||state.lives<=0||state.menuOpen||marketOpen||scenario||!['campaign','random','boss-event'].includes(state.mode))return;
    hideMatchTutorialOverlay();marketOpen=true;marketSelection='';marketNotice='';marketRenderKey='';
    marketPauseBefore=lan?.connected?null:state.paused;
    if(marketPauseBefore!==null)state.paused=true;
    showGameModal('#market-modal');renderMarket();$('#market-close').focus();
  }
  function closeMarket(resume=true,focus=true){
    if(!marketOpen)return false;
    marketOpen=false;hideGameModal('#market-modal');
    if(resume&&marketPauseBefore!==null)state.paused=marketPauseBefore;
    marketPauseBefore=null;marketSelection='';marketNotice='';marketRenderKey='';
    if(focus&&!$('#td-market').hidden)$('#td-market').focus();
    return true;
  }
  function acceptMarketDeal(id){
    const offer=Fieldwork.marketOffer(id);
    if(!offer||marketReason())return false;
    const previousDeals=structuredClone(state.marketDeals),previousWallets={...state.playerWallets},previousSlot=profile.checkpoints[state.mode];
    const deal={offerId:id,acceptedWave:state.wave,cleared:false,rewarded:offer.timing==='now'};
    state.marketDeals.push(deal);
    if(offer.timing==='now')addAllWallets(offer.salmon);
    // Persist cash and the used negotiation together; a reload cannot reissue the advance.
    if(captureCheckpoint()&&!saveProfile(false)){
      state.marketDeals=previousDeals;state.playerWallets=previousWallets;
      if(previousSlot)profile.checkpoints[state.mode]=previousSlot;else delete profile.checkpoints[state.mode];
      marketNotice=$t('Não foi possível salvar o acordo. Tente novamente.');marketRenderKey='';renderMarket();return false;
    }
    marketSelection='';marketNotice='';updateStats();broadcastLanSnapshot(true);return true;
  }
  function settleMarketDeals(victory=false){
    let coins=0;
    if(lanGuest()||scenario||state.lives<=0||state.waveActive||state.enemies.length||state.spawn.length)return 0;
    if(victory&&!state.completed)return 0;
    for(const deal of state.marketDeals){
      const offer=Fieldwork.marketOffer(deal.offerId);
      if(state.wave>=deal.acceptedWave+2){
        deal.cleared=true;
        if(offer.timing==='clear'&&!deal.rewarded){deal.rewarded=true;addAllWallets(offer.salmon);}
      }
      if(victory&&deal.cleared&&offer.timing==='victory'&&!deal.rewarded){
        deal.rewarded=true;
        if(recordProgressReward({key:'market-'+deal.acceptedWave,cans:0,marketCoins:offer.coins},false))coins+=offer.coins;
      }
    }
    return coins;
  }
  function currentHeroDef(){return HEROES[profile.selectedHero]||HEROES.king;}
  function towerTypePresent(typeId){return state.towers.some(t=>t.type===typeId&&!t.eclipseStunned);}
  function togglePlaytestDebug(force){
    const panel=$('#playtest-debug');if(!panel)return;
    state.playtest.visible=typeof force==='boolean'?force:!state.playtest.visible;
    panel.hidden=!state.playtest.visible;
    if(state.playtest.visible){state.playtest.lastPanelAt=0;setMsg($t('🧪 Painel de playtest ativado. Pressione F8 para ocultar.'));}
  }
  function renderPlaytestDebug(ts){
    if(!state.playtest)return;
    state.playtest.frames++;
    const elapsed=ts-state.playtest.lastFpsAt;
    if(elapsed>=500){state.playtest.fps=Math.round(state.playtest.frames*1000/elapsed);state.playtest.frames=0;state.playtest.lastFpsAt=ts;}
    if(!state.playtest.visible||ts-state.playtest.lastPanelAt<220)return;
    state.playtest.lastPanelAt=ts;
    const body=$('#playtest-debug-body');if(!body)return;
    const alive=state.enemies.filter(e=>!e.dead);
    const bosses=alive.filter(e=>e.kind==='boss');
    const boss=bosses.sort((a,b)=>(b.hp||0)-(a.hp||0))[0];
    const projectileCount=state.shots.length+state.lightning.length+state.bombs.length+state.airstrikes.length;
    const fxCount=state.particles.length+state.pulses.length+state.impactFx.length+state.muzzleFx.length+state.floatTexts.length;
    const syn=activeSynergies().map(([,v])=>`${v.icon} ${v.name}`);
    const heroText=state.hero?`${HEROES[state.hero.type]?.name||state.hero.type} Nv.${state.hero.level||1}`:'—';
    const mem=performance.memory&&performance.memory.usedJSHeapSize?`${Math.round(performance.memory.usedJSHeapSize/1048576)} MB`:'n/d';
    const bossText=boss?`${Math.max(0,Math.ceil(boss.hp||0))}/${Math.max(1,Math.ceil(boss.maxHp||boss.hp||1))}`:'—';
    const warn=state.playtest.fps&&state.playtest.fps<45?$t(' <span class="playtest-debug-warn">⚠ FPS baixo</span>'):'';
    body.innerHTML=$T`
      <div class="playtest-debug-row"><span>FPS</span><b>${state.playtest.fps||'…'}${warn}</b></div>
      <div class="playtest-debug-row"><span>Velocidade</span><b>${state.gameSpeed}×</b></div>
      <div class="playtest-debug-row"><span>Rodada</span><b>${state.wave}/${isInfinite()?'∞':matchRounds()}</b></div>
      <div class="playtest-debug-row"><span>Vidas</span><b>${state.lives}</b></div>
      <div class="playtest-debug-row"><span>Salmões</span><b>🐟 ${Math.floor(state.money)}</b></div>
      <div class="playtest-debug-row"><span>Inimigos</span><b>${alive.length} + ${state.spawn.length}</b></div>
      <div class="playtest-debug-row"><span>Torres</span><b>${state.towers.length}</b></div>
      <div class="playtest-debug-row"><span>Projéteis</span><b>${projectileCount}</b></div>
      <div class="playtest-debug-row"><span>Efeitos</span><b>${fxCount}</b></div>
      <div class="playtest-debug-row"><span>Memória JS</span><b>${mem}</b></div>
      <div class="playtest-debug-row"><span>Boss HP</span><b>${bossText}</b></div>
      <div class="playtest-debug-row"><span>Herói</span><b>${heroText}</b></div>
      <div class="playtest-debug-wide playtest-debug-synergy"><b>Sinergias:</b> ${syn.length?syn.join(' • '):'nenhuma'}</div>`;
  }

  function synergyActive(id){
    const syn=SYNERGIES[id];if(!syn)return false;
    if(syn.towers&&!syn.towers.every(towerTypePresent))return false;
    if(syn.hero&&state.hero?.type!==syn.hero)return false;
    return true;
  }
  function activeSynergies(){return Object.entries(SYNERGIES).filter(([id])=>synergyActive(id));}
  function renderSynergies(){
    const root=$('#td-synergy-panel');if(!root)return;
    const active=activeSynergies();
    root.hidden=!active.length;
    const html=active.length?$T`<div class="synergy-head"><span>🔗 SINERGIAS ATIVAS</span><b>${active.length}</b></div><div class="synergy-pills">${active.map(([id,syn])=>`<span class="synergy-pill" title="${syn.description}">${syn.icon} ${syn.name}</span>`).join('')}</div>`:'';
    if(root.__lastHtml!==html){root.innerHTML=html;root.__lastHtml=html;}
  }
  function announceNewSynergies(){
    const fresh=activeSynergies().filter(([id])=>!state.synergyAnnounced[id]);
    fresh.forEach(([id])=>state.synergyAnnounced[id]=true);
    renderSynergies();
    if(fresh.length){
      const names=fresh.map(([,syn])=>`${syn.icon} ${syn.name}`).join(' • ');
      setMsg($T`🔗 SINERGIA ATIVADA: ${names}`);sfx('ui');
    }
    return fresh.length;
  }
  function heroRequiredXp(level){return level>=10?0:45+(Math.max(1,level)-1)*15;}
  function heroStats(hero=state.hero){
    if(!hero)return null;
    const base=HEROES[hero.type]||HEROES.king,lv=Math.max(1,Math.min(10,hero.level||1)),litterBuff=litterTeamBonuses();
    const out={...base,
      damage:Number(((base.damage||0)*(1+(lv-1)*.13)).toFixed(2)),
      range:base.range?Math.round((base.range+(lv-1)*4)*(1+(litterBuff.teamRange||0))):0,
      rate:base.rate?Number((base.rate*Math.max(.66,1-(lv-1)*.035)/(1+(litterBuff.teamAttack||0))).toFixed(3)):0,
      auraRange:base.auraRange?Math.round(base.auraRange+(lv-1)*4):0,
      farmIncome:base.farm?Math.round((28+(lv-1)*7)*(1+(litterBuff.farmIncomeBonus||0))):0,
      detectsCamo:Boolean(base.detectsCamo||hero.type==='warrior'&&lv>=7||litterBuff.detectsCamo),
      breaksArmor:Boolean(hero.type==='warrior'&&lv>=6||litterBuff.breaksArmor),
      universalPop:Boolean(litterBuff.universalPop),popRewardMultiplier:1+(litterBuff.popRewardBonus||0),level:lv,isHeroSource:true,heroType:hero.type
    };if(out.damage&&litterBuff.teamDamage)out.damage=Number((out.damage*(1+litterBuff.teamDamage)).toFixed(2));return out;
  }
  function grantHeroXp(amount){
    const h=state.hero;if(!h||h.level>=10)return[];
    h.xp=Math.max(0,(h.xp||0)+Math.max(0,Math.floor(amount||0)));
    const gained=[];
    while(h.level<10&&h.xp>=heroRequiredXp(h.level)){
      h.xp-=heroRequiredXp(h.level);h.level++;gained.push(h.level);sfx('ui');
      spawnFloatText(h.x,h.y-42,$T`🦸 NÍVEL ${h.level}!`,HEROES[h.type].color);
    }
    if(gained.length){
      const unlock=gained.includes(10)?$T` ⭐ ULTIMATE ${HEROES[h.type].ultimate.name} liberada!`:gained.includes(5)?$T` ${HEROES[h.type].skill.icon} ${HEROES[h.type].skill.name} liberada!`:'';
      setMsg($T`🦸 ${HEROES[h.type].name} chegou ao nível ${h.level}!${unlock}`);
    }
    renderHeroHud();return gained;
  }
  // Upar o Herói gastando salmões da partida em vez de esperar XP em combate — sempre mais caro que
  // um upgrade de gatinho comum no mesmo estágio; a curva começa em 180 salmões e sobe rápido.
  function heroLevelUpCost(level){return Math.round(180+(Math.max(1,level)-1)*70);}
  function buyHeroLevel(){
    const h=state.hero;
    if(!h){setMsg($t('Coloque um Herói em campo antes de upar com salmões.'));return;}
    if(h.level>=10){setMsg($t('🦸 Herói já está no nível máximo.'));return;}
    const cost=heroLevelUpCost(h.level);
    if(state.money<cost){setMsg($T`Faltam 🐟 ${cost-Math.floor(state.money)} para upar ${HEROES[h.type].name}.`);return;}
    state.money-=cost;
    h.spent=(h.spent||0)+cost;
    const missing=Math.max(0,heroRequiredXp(h.level)-(h.xp||0));
    grantHeroXp(missing);
    updateStats();
  }
  function infiniteMilestoneReward(wave){
    const step=Math.max(1,Math.floor(wave/10));
    return Math.round((40+(step-1)*10)*currentDifficulty().coinMultiplier);
  }

  function configurePath(){
    const map=currentMap();
    pathsList=map.paths||[map.path];
    segsList=pathsList.map(p=>{
      const s=[];let t=0;
      for(let i=0;i<p.length-1;i++){
        const a=p[i],b=p[i+1],len=Math.hypot(b.x-a.x,b.y-a.y);
        s.push({a,b,len,start:t});t+=len;
      }
      return s;
    });
    totalsList=segsList.map(s=>s.length?s[s.length-1].start+s[s.length-1].len:0);
    path=pathsList[0];segs=segsList[0];total=totalsList[0];
  }

  function pathTotal(pathIndex){
    const t=totalsList[pathIndex||0];
    return t!=null?t:total;
  }

  function pointAt(d,pathIndex){
    const s2=segsList[pathIndex||0]||segs;
    let s=s2[s2.length-1];
    for(const x of s2){if(d<=x.start+x.len){s=x;break;}}
    const t=Math.max(0,Math.min(1,(d-s.start)/s.len));
    return{x:s.a.x+(s.b.x-s.a.x)*t,y:s.a.y+(s.b.y-s.a.y)*t};
  }

  function distPath(x,y){
    // Distância até a rota mais próxima (dentre TODAS as rotas do mapa) — usada para
    // impedir posicionar torre em cima de qualquer uma delas.
    let best=Infinity;
    for(const segsForPath of segsList){
      for(const s of segsForPath){
        const vx=s.b.x-s.a.x,vy=s.b.y-s.a.y,l2=vx*vx+vy*vy;
        const t=Math.max(0,Math.min(1,((x-s.a.x)*vx+(y-s.a.y)*vy)/l2));
        const px=s.a.x+vx*t,py=s.a.y+vy*t;
        const dd=Math.hypot(x-px,y-py);
        if(dd<best)best=dd;
      }
    }
    return best;
  }

  function currentObstacles(){return currentMap().obstacles||[];}

  function segmentHitsCircle(ax,ay,bx,by,cx,cy,r){
    const vx=bx-ax,vy=by-ay,l2=vx*vx+vy*vy;
    if(l2<=.0001)return Math.hypot(ax-cx,ay-cy)<=r;
    const t=Math.max(0,Math.min(1,((cx-ax)*vx+(cy-ay)*vy)/l2));
    const px=ax+vx*t,py=ay+vy*t;
    return Math.hypot(px-cx,py-cy)<=r;
  }

  function hasLineOfSight(tower,point){
    if(tower.type==='pilot')return true;
    if(tower&&tower.elevated)return true;
    return !currentObstacles().some(o=>segmentHitsCircle(tower.x,tower.y,point.x,point.y,o.x,o.y,o.r));
  }

  // Distância, a partir de (ox,oy) na direção "angle", até o primeiro obstáculo que bloqueia
  // a linha de tiro (ou null se nada bloquear dentro de maxDist). Usado para: 1) girar o
  // gatinho para a direção realmente livre e 2) desenhar a "zona morta" vermelha no alcance.
  function raycastBlockDistance(ox,oy,angle,maxDist){
    const dx=Math.cos(angle),dy=Math.sin(angle);
    let minT=null;
    for(const o of currentObstacles()){
      const cx=o.x-ox,cy=o.y-oy;
      const proj=cx*dx+cy*dy;
      if(proj<-o.r||proj>maxDist+o.r)continue;
      const perp2=cx*cx+cy*cy-proj*proj,r2=o.r*o.r;
      if(perp2>r2)continue;
      const thc=Math.sqrt(Math.max(0,r2-perp2));
      let tEnter=proj-thc;
      if(tEnter<0)tEnter=0;
      if(tEnter<maxDist&&(minT===null||tEnter<minT))minT=tEnter;
    }
    return minT;
  }

  function stepAngleTowards(current,target,maxDelta){
    let diff=((target-current+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;
    if(diff>maxDelta)diff=maxDelta;else if(diff<-maxDelta)diff=-maxDelta;
    return current+diff;
  }

  function currentPerches(){return currentMap().perches||[];}
  function perchAt(x,y,padding=0){
    return currentPerches().find(p=>x>=p.x-padding&&x<=p.x+p.w+padding&&y>=p.y-padding&&y<=p.y+p.h+padding)||null;
  }

  function obstacleAt(x,y,padding=0){
    return currentObstacles().find(o=>Math.hypot(x-o.x,y-o.y)<o.r+padding)||null;
  }

  function setMsg(text){
    state.msg=text;
    const el=$('#td-message');if(el)el.textContent=text;
  }

  function showGameModal(selector){
    const el=$(selector);if(!el)return;
    Visuals.hydrateCurrency(el);Visuals.mount(el);
    el.classList.add('visible');el.setAttribute('aria-hidden','false');
  }
  function hideGameModal(selector){
    const el=$(selector);if(!el)return;
    el.classList.remove('visible');el.setAttribute('aria-hidden','true');
  }
  function syncVolumeUi(){
    const value=Math.round(audioVolume()*100),slider=$('#menu-volume'),label=$('#menu-volume-value');
    if(slider)slider.value=String(value);if(label)label.textContent=`${value}%`;
    const mValue=Math.round(musicVolume()*100),mSlider=$('#menu-music'),mLabel=$('#menu-music-value');
    if(mSlider)mSlider.value=String(mValue);if(mLabel)mLabel.textContent=`${mValue}%`;
    const scaleSel=$('#menu-ui-scale');
    if(scaleSel)scaleSel.value=String(profile.settings&&profile.settings.uiScale||1);
    $('#menu-visual-effects').value=profile.settings.visualEffects||'balanced';
  }
  function openPauseMenu(){
    if(state.completed||state.lives<=0)return;
    closeRogueModal(true);closeSacrifice(true);
    closeMarket(true,false);
    hideMatchTutorialOverlay();
    state.menuOpen=true;state.paused=true;syncVolumeUi();
    $$('.match-only-action').forEach(btn=>btn.hidden=false);
    const identity=Fieldwork.mapIdentities[state.map],identityPanel=$('#match-map-identity');
    identityPanel.hidden=!identity||isInfinite()||isTraining()||isBossEvent()||Boolean(scenario);
    if(!identityPanel.hidden)identityPanel.innerHTML='<b>'+$t(identity.name)+'</b><p>'+$t(identity.description)+'</p>';
    $('#match-synergy-guide-list').innerHTML=synergyGuideMarkup(activeSynergies().map(([id])=>id),
      [...state.towers,...state.soldTowers].map(t=>t.type).concat(scenario?.roster||[]));
    const objectivePanel=$('#match-map-objectives');
    objectivePanel.hidden=!isObjectiveCampaign();
    if(!objectivePanel.hidden)$('#match-map-objectives-list').innerHTML=state.objectivesVersion===1
      ?mapObjectiveMarkup(state.map,state.difficulty,{stats:objectiveStats(),rounds:matchRounds()})
      :'<p class="objective-help">'+$t('Os objetivos estarão disponíveis na próxima partida. Este save é de uma versão anterior.')+'</p>';
    $('#menu-save-lobby').hidden=!canCheckpoint();
    $('#menu-lobby').hidden=canCheckpoint();
    $$('.settings-only-action').forEach(btn=>btn.hidden=true);
    if($('#menu-language')){$('#menu-language').disabled=true;}
    if($('#menu-language-hint'))$('#menu-language-hint').style.display='';
    if($('#menu-kicker'))$('#menu-kicker').textContent=$t('PARTIDA PAUSADA');
    if($('#menu-title'))$('#menu-title').textContent='Menu';
    if($('#menu-subtitle'))$('#menu-subtitle').textContent=$t('Ajuste o som ou escolha o que fazer com a partida atual.');
    showGameModal('#pause-menu');
    if($('#td-pause')){$('#td-pause').textContent='▶';$('#td-pause').title=$t('Continuar');}
  }
  function closePauseMenu(resume=true){
    state.menuOpen=false;hideGameModal('#pause-menu');
    if(resume){state.paused=false;if($('#td-pause')){$('#td-pause').textContent='⏸';$('#td-pause').title=$t('Pausar');}}
  }
  // Acessível pelo botão "⚙️ Configurações" da barra de navegação — mesmas duas barras de volume,
  // fora de uma partida (esconde os botões "Continuar/Reiniciar/Voltar", que não fazem
  // sentido sem uma partida em andamento, e mostra só um botão de fechar).
  function openSettingsModal(){
    syncVolumeUi();
    $$('.match-only-action').forEach(btn=>btn.hidden=true);
    $$('.settings-only-action').forEach(btn=>btn.hidden=false);
    if($('#menu-kicker'))$('#menu-kicker').textContent='LOBBY';
    if($('#menu-title'))$('#menu-title').textContent=$t('Configurações');
    if($('#menu-subtitle'))$('#menu-subtitle').textContent=$t('Ajuste som, idioma, tela e save — vale pra qualquer tela do jogo.');
    if($('#menu-language')){$('#menu-language').disabled=false;}
    if($('#menu-language-hint'))$('#menu-language-hint').style.display='none';
    showGameModal('#pause-menu');
  }
  function nextStageSelection(){
    const ids=MAP_CATEGORIES.flatMap(c=>c.maps).filter(id=>maps[id]),index=ids.indexOf(state.map);
    if(index>=0&&index<ids.length-1)return{map:ids[index+1],difficulty:state.difficulty,label:$T`Próxima fase: ${maps[ids[index+1]].name}`};
    const dIndex=difficultyOrder.indexOf(state.difficulty);
    if(dIndex>=0&&dIndex<difficultyOrder.length-1)return{map:ids[0],difficulty:difficultyOrder[dIndex+1],label:$T`Próxima dificuldade: ${difficulties[difficultyOrder[dIndex+1]].name}`};
    return null;
  }
  function showResult(victory,details={}){
    closeRogueModal(false);closeSacrifice(false);
    closeMarket(false,false);
    hideMatchTutorialOverlay();
    state.paused=true;state.menuOpen=false;hideGameModal('#pause-menu');
    const masteryRewards=masteryMatchRewards(),masteryXpTotal=masteryRewards.reduce((sum,r)=>sum+r.xp,0),masteryCoinTotal=masteryRewards.reduce((sum,r)=>sum+r.coins,0);
    const endless=isInfinite(),raid=isBossEvent();
    const random=isRandom();
    const next=victory&&!scenario&&!endless&&!raid&&!random?nextStageSelection():null;
    const resultCard=$('#result-screen .result-card');
    if(resultCard){resultCard.classList.toggle('victory',victory);resultCard.classList.toggle('defeat',!victory);}
    if($('#result-icon'))$('#result-icon').textContent=victory?'🏆':(endless?'∞':'💔');
    if($('#result-kicker'))$('#result-kicker').textContent=victory?$t(random?'Caixinha Misteriosa':raid?'EVENTO CONCLUÍDO':'FASE CONCLUÍDA'):$t(endless?'MODO INFINITO ENCERRADO':'DEFESA ROMPIDA');
    if($('#result-title'))$('#result-title').textContent=victory?$t('Vitória!'):(endless?$t('Fim do Infinito'):$t('Derrota'));
    if($('#result-text'))$('#result-text').textContent=victory
      ?(scenario?$t(scenario.name)+' · '+$T`${scenario.rounds} rodadas`+' ✓':raid?EventRules.bosses[state.eventBossId].name+' · '+$t(eventRules().name)+' · '+eventRules().bossRounds.length+'/'+eventRules().bossRounds.length+' '+$t('Invasões vencidas'):$T`${currentMap().name} • ${currentDifficulty().name} concluído.`)
      :(endless?$T`Você chegou até a rodada ${Math.max(state.wave,state.lastClearedWave)}. Seu recorde fica salvo para a próxima tentativa.`:$t('Os inimigos atravessaram sua defesa.'));
    if($('#result-summary'))$('#result-summary').innerHTML=victory
      ?(scenario?`<span>✓ ${$T`${scenario.rounds} rodadas`}</span><span>${details.coins?'🪙 +'+details.coins:$t('Recompensa recebida')}</span>`:
        (raid?$T`<span>⚔️ ${eventRules().bossRounds.length}/${eventRules().bossRounds.length} ${$t("Invasões vencidas")}</span>`:random?'':$T`<span>⭐ ${mapStars(state.map)}/3 no mapa</span>`)+
        $T`<span>🪙 +${(details.coins||0)+masteryCoinTotal}</span><span>XP conta +${details.xp||0}</span><span>🐾 Maestria +${masteryXpTotal} XP</span>`)
      :(endless
        ?$T`<span>✓ ${state.lastClearedWave} rodadas concluídas</span><span>∞ Recorde ${infiniteBestFor(state.map,state.difficulty)}</span><span>🐾 Maestria +${masteryXpTotal} XP</span>`
        :$T`<span>Rodada ${state.wave}/${matchRounds()}</span><span>Torres ${state.towers.length}</span><span>🐾 Maestria +${masteryXpTotal} XP</span>`);
    if(details.firstClearBonusXp)$('#result-summary').insertAdjacentHTML('beforeend','<span>'+$t('Bônus de primeira vitória')+': +'+details.firstClearBonusXp+' XP ('+$t('incluído no total')+')</span>');
    if(state.marketDeals.length){
      const marketCoins=state.progressAwards.reduce((sum,reward)=>sum+(reward.marketCoins||0),0);
      $('#result-summary').insertAdjacentHTML('beforeend','<span>🛒 '+$T`${state.marketDeals.length}/3 acordos`+' · '+$T`${state.marketDeals.filter(deal=>deal.cleared).length} concluídos`+(marketCoins?' · +🪙 '+marketCoins+' ('+$t('incluído no total')+')':'')+'</span>');
    }
    const earnedCans=state.progressAwards.reduce((sum,reward)=>sum+(reward.cans||0),0);
    if(earnedCans&&$('#result-summary'))$('#result-summary').insertAdjacentHTML('beforeend','<span>🥫 +'+earnedCans+' latas recebidas nesta partida</span>'+(raid&&victory?'<span>◈ '+(state.eventBossId==='eclipse'?'Conquistas do Eclipse liberadas':state.eventVariant==='insane'?'Lenda Abissal':state.eventVariant==='easy'?'Primeira Maré':'Guardião da Maré')+' · veja o Perfil</span>':''));
    renderMatchReport(victory,details.objectiveAwards||[]);
    if(isRogue()){
      $('#result-kicker').textContent=$t('EXPEDIÇÃO ROGUELIKE');
      $('#result-text').textContent=$t(state.rogue.variant==='extreme'?'Extrema':'Normal')+' · '+$t('Etapa')+' '+(state.rogue.stage+1)+'/4 · '+maps[state.map].name;
      $('#result-summary').innerHTML='<span>'+(victory?'4/4 '+$t('etapas concluídas'):$t('Rodada')+' '+state.wave+'/6')+'</span><span>'+state.rogue.cardsEarned+' '+$t('cartas conquistadas')+'</span><span>'+Visuals.icon('coin')+' +'+(details.coins||0)+'</span><span>XP +'+(details.xp||0)+'</span>';
      if(state.rogue.variant==='extreme')$('#result-summary').insertAdjacentHTML('beforeend','<span>'+$t('Relíquias conquistadas permanecem na sua coleção.')+'</span>');
      $('#result-next').hidden=true;
    }
    const nextBtn=$('#result-next');if(nextBtn){nextBtn.hidden=!next;nextBtn.textContent=next?`${next.label} →`:$t('Próxima fase →');nextBtn.dataset.nextMap=next?next.map:'';nextBtn.dataset.nextDifficulty=next?next.difficulty:'';}
    if($('#result-retry'))$('#result-retry').textContent=victory?$t('↻ Jogar novamente'):$t('↻ Tentar novamente');
    showGameModal('#result-screen');
    $('#result-screen .result-content').scrollTop=0;
    sfx(victory?'win':'lose');
  }

  function effectActive(id){return(state.effects[id]||0)>0;}

  function spawnFloatText(x,y,text,color){
    if(state.floatTexts.length>60)return; // evita acumular texto demais em combates grandes
    state.floatTexts.push({x,y,text,color:color||'#ffe89a',life:.9,maxLife:.9});
  }

  // v0.20.0: número de dano flutuante em CADA acerto que sobrevive (não só nos eventos
  // especiais que já tinham texto próprio) — antes o jogador só via "quanto" um ataque
  // fez quando o balão morria (a recompensa em salmões); agora todo hit relevante mostra
  // "-N" na hora, com destaque maior pra acertos que tiram uma fatia grande da vida.
  function spawnDamageNumber(enemy,actual,opts){
    if(!enemy||actual<=0)return;
    opts=opts||{};
    const p=pointAt(enemy.d,enemy.path),jitterX=(Math.random()-.5)*14,big=actual>=(enemy.maxHp||actual)*.4;
    Visuals.addDamageLabel(state.floatTexts,{x:p.x+jitterX,y:p.y-20,amount:actual,crit:Boolean(opts.crit),color:opts.crit?'#f5d18b':big?'#f1b8a7':'#e3eee8'},fxOptions());
  }

  const attackArt={
    dart:{color:'#ffc785',shape:'strike'},
    burst:{color:'#ffab60',shape:'blast'},
    frost:{color:'#9ee9ff',shape:'ice'},
    electric:{color:'#ffe679',shape:'spark'},
    laser:{color:'#ff788f',shape:'beam'},
    vine:{color:'#8ee5a4',shape:'leaf'},
    sniper:{color:'#a8fad2',shape:'strike'},
    ninja:{color:'#c7a7ff',shape:'slash'},
    boomerang:{color:'#ffd387',shape:'slash'},
    wizard:{color:'#c4aaff',shape:'rune'},
    luna:{color:'#c9b8ff',shape:'rune'},
    alchemist:{color:'#b4f881',shape:'vial'},
    chronomancer:{color:'#96f1ed',shape:'clock'},
    celestial:{color:'#8bdeff',shape:'star'},
    demonking:{color:'#d48aff',shape:'flame'},
    fireSpear:{color:'#ff9a57',shape:'flame'}
  };
  // Visual effects are short and capped for dense waves.
  function triggerAttackFx(unit,st,kind='shot'){
    if(!unit||reducedMotion.matches)return;
    unit.recoil=Math.max(unit.recoil||0,kind==='sniper'?.16:kind==='burst'?.13:.09);
    unit.attackFlash=.12;
    if(state.muzzleFx.length<fxOptions().muzzles&&!st?.fullAoe&&!st?.rootHold){
      const a=unit.angle||0,dist=kind==='sniper'?33:kind==='burst'?28:24;
      const art=attackArt[st?.weapon==='fireSpear'?'fireSpear':unit.type];
      state.muzzleFx.push({x:unit.x+Math.cos(a)*dist,y:unit.y+Math.sin(a)*dist,angle:a,
        color:art?.color||st?.color||'#f3bf67',kind,shape:art?.shape,life:.12,maxLife:.12});
    }
  }
  function spawnImpactFx(enemy,amount,source){
    if(!enemy||amount<=0||state.impactFx.length>=fxOptions().impacts)return;
    const p=pointAt(enemy.d,enemy.path);
    const type=source?.weapon==='fireSpear'?'fireSpear':source?.heroType||source?.sourceType;
    const art=attackArt[type],big=amount>=Math.max(4,(enemy.maxHp||amount)*.28);
    const shape=art?.shape||'strike',color=art?.color||source?.color||'#ffc785';
    const life=shape==='blast'?.32:big?.25:.19;
    state.impactFx.push({x:p.x,y:p.y,color,life,maxLife:life,big,shape,seed:Math.random()*Math.PI*2});
    if(!reducedMotion.matches){
      enemy.hitFlash=Math.max(enemy.hitFlash||0,big?.085:.05);
      if(big&&shape==='blast')state.screenShake=Math.max(state.screenShake,Math.min(1.2,.35+amount*.015)*fxOptions().shake);
    }
  }

  function earlyWaveEconomyMultiplier(round=state.wave){
    if(isRogue())return 1;
    return state.difficulty!=='easy'&&round>=1&&round<=5 ? .80 : 1;
  }

  function popReward(hp,opts){
    opts=opts||{};
    const diff=currentDifficulty(),map=currentMap(),earlyMult=earlyWaveEconomyMultiplier();
    let bonus=5;
    if(opts.elite)bonus+=4;
    if(opts.camo)bonus+=2;
    if(opts.armored)bonus+=3;
    if(opts.heavy)bonus+=3;
    if(opts.fast)bonus+=2;
    if(opts.regen)bonus+=3;
    if(opts.boss)bonus+=40;
    // hp agora é pequeno e limitado (camadas estilo Bloons), então escala linear em vez de raiz.
    return Math.max(1,Math.round((1+bonus*.18+Math.max(0,hp)*1.15)*map.rewardMultiplier*diff.waveReward*earlyMult));
  }

  const MAP_PARTICLE_KIND={grove:'leaf',ridge:'snow',toll:'ember'};

  function makeMapParticle(){
    const kind=MAP_PARTICLE_KIND[state.map]||'leaf';
    if(kind==='leaf'){
      const leafColors=['#e2a24b','#d97b4f','#e8c34f','#7fae4a'];
      return{kind,x:Math.random()*W,y:-14,vx:(Math.random()-.5)*22,vy:26+Math.random()*20,
        rot:Math.random()*Math.PI*2,rotSpeed:(Math.random()-.5)*3.4,sway:Math.random()*Math.PI*2,
        swaySpeed:1.1+Math.random()*1.3,size:4+Math.random()*3.4,color:leafColors[Math.floor(Math.random()*leafColors.length)],life:99};
    }
    if(kind==='snow'){
      return{kind,x:Math.random()*W,y:-10,vx:(Math.random()-.5)*10,vy:16+Math.random()*16,
        sway:Math.random()*Math.PI*2,swaySpeed:.7+Math.random()*.8,size:1.6+Math.random()*2.4,life:99};
    }
    return{kind,x:Math.random()*W,y:H+10,vx:(Math.random()-.5)*6,vy:-(14+Math.random()*18),
      size:1.2+Math.random()*2,flicker:Math.random()*Math.PI*2,
      color:Math.random()<.5?'#f3bf67':'#ff9d6c',life:99};
  }

  function updateParticles(dt){
    const rate=state.map==='toll'?.16:.11;
    state.particleTimer+=dt;
    while(state.particleTimer>=rate&&state.particles.length<Math.min(70,fxOptions().particles/2)){
      state.particleTimer-=rate;
      state.particles.push(makeMapParticle());
    }
    state.particles.forEach(p=>{
      if(p.kind==='leaf'){
        p.sway+=p.swaySpeed*dt;p.rot+=p.rotSpeed*dt;
        p.x+=(p.vx+Math.sin(p.sway)*26)*dt;p.y+=p.vy*dt;
      }else if(p.kind==='snow'){
        p.sway+=p.swaySpeed*dt;p.x+=(p.vx+Math.sin(p.sway)*14)*dt;p.y+=p.vy*dt;
      }else{
        p.flicker+=dt*4;p.x+=p.vx*dt;p.y+=p.vy*dt;
      }
    });
    state.particles=state.particles.filter(p=>p.y>-24&&p.y<H+24&&p.x>-24&&p.x<W+24);
  }

  function drawParticles(){
    state.particles.forEach(p=>{
      ctx.save();
      if(p.kind==='leaf'){
        ctx.translate(p.x,p.y);ctx.rotate(p.rot);ctx.globalAlpha=.85;ctx.fillStyle=p.color;
        ctx.beginPath();ctx.ellipse(0,0,p.size,p.size*.6,0,0,Math.PI*2);ctx.fill();
      }else if(p.kind==='snow'){
        ctx.globalAlpha=.75;ctx.fillStyle='#f4fbff';
        ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill();
      }else{
        const a=.45+.4*Math.abs(Math.sin(p.flicker));
        ctx.globalAlpha=a;ctx.fillStyle=p.color;ctx.shadowColor=p.color;ctx.shadowBlur=6;
        ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill();
      }
      ctx.restore();
    });
  }

  function dartPaths(t){
    if(!t.paths||!Array.isArray(t.paths))t.paths=[0,0,0];
    while(t.paths.length<3)t.paths.push(0);
    t.paths=t.paths.slice(0,3).map(v=>Math.max(0,Math.min(DART_MAX_TIER,Math.floor(Number(v)||0))));
    return t.paths;
  }

  function dartPrimaryPath(t){
    const p=dartPaths(t);
    if(Number.isInteger(t.dartMainPath)&&p[t.dartMainPath]>=4)return t.dartMainPath;
    // Autocorreção defensiva: se um estado antigo/inconsistente já tiver T4/T5,
    // recupera o caminho principal em vez de deixar dois caminhos passarem do T3.
    const high=p.map((tier,i)=>({tier,i})).filter(x=>x.tier>=4).sort((a,b)=>b.tier-a.tier);
    if(!high.length){t.dartMainPath=null;return null;}
    let chosen=high[0].i;
    if(high.length>1&&high[0].tier===high[1].tier&&Number.isInteger(t.dartLastPath)&&p[t.dartLastPath]>=4)chosen=t.dartLastPath;
    t.dartMainPath=chosen;
    return chosen;
  }

  function dartWeaponPath(t){
    const p=dartPaths(t),main=dartPrimaryPath(t);
    if(main===0||main===1)return main;
    const eligible=[];
    if(p[0]>=2)eligible.push({i:0,tier:p[0]});
    if(p[1]>=3)eligible.push({i:1,tier:p[1]});
    if(!eligible.length)return null;
    eligible.sort((a,b)=>b.tier-a.tier);
    if(eligible.length>1&&eligible[0].tier===eligible[1].tier&&Number.isInteger(t.dartLastPath)){
      const last=eligible.find(x=>x.i===t.dartLastPath);
      if(last)return last.i;
    }
    return eligible[0].i;
  }

  function dartBaseStats(t){
    const base=types.dart,p=dartPaths(t),primary=dartPrimaryPath(t),weaponPath=dartWeaponPath(t);
    let damage=base.damage,range=base.range,rate=base.rate,weapon='dart',chainTargets=0,multiShot=1;
    let detectsCamo=false,burn=null,bandana=p[0]>=1;

    // Caminho 1 — Arqueiro.
    if(p[0]>=1){damage+=.45;range+=12;}
    if(p[0]>=2){damage=Math.max(2,damage);if(weaponPath===0){weapon='bow';rate*=.76;chainTargets=3;}}
    if(p[0]>=3){damage+=1;range+=18;}
    if(p[0]>=4&&primary===0){multiShot=2;weapon='bow';chainTargets=3;}
    if(p[0]>=5&&primary===0){rate*=.74;range+=24;weapon='bow';chainTargets=3;}

    // Caminho 2 — Lanceiro. T1/T2 são crosspath puros; T3+ troca a arma somente
    // quando o Lanceiro é a arma dominante. Isso evita o bug em que um T3 secundário
    // roubava o arco do caminho principal.
    if(p[1]>=1)range+=15;
    if(p[1]>=2){detectsCamo=true;range+=18;}
    if(p[1]>=3){
      damage=Math.max(4,damage);
      if(weaponPath===1){weapon='spear';rate=base.rate;chainTargets=0;multiShot=1;}
    }
    if(p[1]>=4&&primary===1){damage=Math.max(6,damage+2);range+=20;weapon='spear';rate=base.rate;}
    if(p[1]>=5&&primary===1){damage=Math.max(6,damage);burn={damage:1,interval:2,ticks:4};weapon='fireSpear';rate=base.rate;}

    // Se o Arqueiro for a arma dominante após os bônus numéricos do crosspath,
    // restaura explicitamente suas propriedades de tiro.
    if(weaponPath===0){
      weapon='bow';chainTargets=3;
      rate=base.rate*.76*(p[0]>=5?.74:1);
      if(p[0]>=4)multiShot=2;
    }

    let supportDamage=0,supportRange=0,supportAttack=0,salmonBonus=0;
    if(p[2]>=1){supportDamage=.10;range+=14;}
    if(p[2]>=2)salmonBonus=.15;
    if(p[2]>=3)supportRange=.10;
    if(p[2]>=4&&primary===2)supportAttack=.10;
    if(p[2]>=5&&primary===2){supportDamage=.15;supportRange=.15;supportAttack=.15;salmonBonus=.30;}

    return{...base,damage:Number(damage.toFixed(2)),range:Math.round(range),rate:Number(rate.toFixed(3)),
      detectsCamo,revealsCamo:false,weapon,chainTargets,chainRadius:104,multiShot,burn,bandana,
      supportAuraRadius:p[2]>=1?Math.max(150,Math.round(range+26)):0,
      supportDamage,supportRange,supportAttack,salmonBonus,dartPaths:p.slice(),dartPrimary:primary,dartWeaponPath:weaponPath};
  }

  function sniperPaths(t){
    if(!t.paths||!Array.isArray(t.paths))t.paths=[0,0,0];
    while(t.paths.length<3)t.paths.push(0);
    t.paths=t.paths.slice(0,3).map(v=>Math.max(0,Math.min(SNIPER_MAX_TIER,Math.floor(Number(v)||0))));
    return t.paths;
  }

  function sniperPrimaryPath(t){
    const p=sniperPaths(t);
    if(Number.isInteger(t.sniperMainPath)&&p[t.sniperMainPath]>=4)return t.sniperMainPath;
    const high=p.map((tier,i)=>({tier,i})).filter(x=>x.tier>=4).sort((a,b)=>b.tier-a.tier);
    if(!high.length){t.sniperMainPath=null;return null;}
    let chosen=high[0].i;
    if(high.length>1&&high[0].tier===high[1].tier&&Number.isInteger(t.sniperLastPath)&&p[t.sniperLastPath]>=4)chosen=t.sniperLastPath;
    t.sniperMainPath=chosen;
    return chosen;
  }

  function sniperBaseStats(t){
    const base=types.sniper,p=sniperPaths(t),primary=sniperPrimaryPath(t);
    let damage=base.damage,rate=base.rate,pierceTargets=1,critChance=0,critMultiplier=1;
    let hunterSpecialBonus=0,hunterBossBonus=0,breaksArmor=false,markBonus=0,markDuration=0;
    let observerRange=0,observerDamage=0,revealsCamo=false,observerMark=0,observerMarkDuration=0,airstrike=false;

    // Caminho 1 — Atirador de Elite.
    if(p[0]>=1)damage+=3;
    if(p[0]>=2){damage+=3;pierceTargets=2;}
    if(p[0]>=3){critChance=.20;critMultiplier=2;pierceTargets=3;}
    if(p[0]>=4&&primary===0){damage+=6;critChance=.30;critMultiplier=2.5;pierceTargets=4;}
    if(p[0]>=5&&primary===0){damage+=8;rate*=.80;critChance=.40;critMultiplier=3;pierceTargets=6;}

    // Caminho 2 — Caçador.
    if(p[1]>=1)hunterSpecialBonus=.35;
    if(p[1]>=2){hunterSpecialBonus=.50;hunterBossBonus=.15;}
    if(p[1]>=3){markBonus=.15;markDuration=6;}
    if(p[1]>=4&&primary===1){breaksArmor=true;hunterSpecialBonus=.75;hunterBossBonus=.30;markBonus=.25;markDuration=6;}
    if(p[1]>=5&&primary===1){hunterSpecialBonus=1.00;hunterBossBonus=.75;markBonus=.35;markDuration=8;}

    // Caminho 3 — Observador. Buffs iguais entre vários Observadores não acumulam:
    // a defesa recebe apenas o maior nível global disponível.
    if(p[2]>=1)observerRange=.05;
    if(p[2]>=2)revealsCamo=true;
    if(p[2]>=3){observerRange=.10;observerDamage=.05;}
    if(p[2]>=4&&primary===2){observerDamage=.07;observerMark=.15;observerMarkDuration=5;}
    if(p[2]>=5&&primary===2){observerRange=.15;observerDamage=.10;observerMark=.20;observerMarkDuration=6;airstrike=true;}

    return{...base,damage:Number(damage.toFixed(2)),rate:Number(rate.toFixed(3)),detectsCamo:true,revealsCamo,breaksArmor,
      pierceTargets,critChance,critMultiplier,hunterSpecialBonus,hunterBossBonus,markBonus,markDuration,
      observerRange,observerDamage,observerMark,observerMarkDuration,airstrike,
      sniperPaths:p.slice(),sniperPrimary:primary};
  }

  function frostPaths(t){
    if(!t.paths||!Array.isArray(t.paths))t.paths=[0,0,0];
    while(t.paths.length<3)t.paths.push(0);
    t.paths=t.paths.slice(0,3).map(v=>Math.max(0,Math.min(FROST_MAX_TIER,Math.floor(Number(v)||0))));
    return t.paths;
  }

  function frostPrimaryPath(t){
    const p=frostPaths(t);
    if(Number.isInteger(t.frostMainPath)&&p[t.frostMainPath]>=4)return t.frostMainPath;
    const high=p.map((tier,i)=>({tier,i})).filter(x=>x.tier>=4).sort((a,b)=>b.tier-a.tier);
    if(!high.length){t.frostMainPath=null;return null;}
    let chosen=high[0].i;
    if(high.length>1&&high[0].tier===high[1].tier&&Number.isInteger(t.frostLastPath)&&p[t.frostLastPath]>=4)chosen=t.frostLastPath;
    t.frostMainPath=chosen;
    return chosen;
  }

  function frostBaseStats(t){
    const base=types.frost,p=frostPaths(t),primary=frostPrimaryPath(t);
    let damage=base.damage,range=base.range,rate=base.rate,slow=base.slow;
    let frostVulnBonus=0,deepFreezeOnSlowed=false,slowFactor=0,markBonus=0,markDuration=0;

    // Caminho 1 — Nevasca (dano).
    if(p[0]>=1)damage+=.35;
    if(p[0]>=2){damage+=.35;range+=15;}
    if(p[0]>=3){damage+=.45;frostVulnBonus=.25;}
    if(p[0]>=4&&primary===0){damage+=.70;rate*=.90;}
    if(p[0]>=5&&primary===0){damage+=1.0;deepFreezeOnSlowed=true;}

    // Caminho 2 — Ventania Ártica (alcance/velocidade/marca).
    if(p[1]>=1)range+=22;
    if(p[1]>=2)rate*=.85;
    if(p[1]>=3){range+=20;markBonus=.12;markDuration=3;}
    if(p[1]>=4&&primary===1){range+=40;rate*=.85;}
    if(p[1]>=5&&primary===1){range+=60;markBonus=.20;markDuration=4;}

    // Caminho 3 — Coração Glacial (força/duração da lentidão).
    if(p[2]>=1)slow+=1.0;
    if(p[2]>=2)slowFactor=.45;
    if(p[2]>=3){slow+=.5;slowFactor=.35;}
    if(p[2]>=4&&primary===2)slowFactor=.22;
    if(p[2]>=5&&primary===2){slow+=.5;slowFactor=.05;}

    return{...base,damage:Number(damage.toFixed(2)),range:Math.round(range),rate:Number(rate.toFixed(3)),
      slow:Number(slow.toFixed(2)),slowFactor:slowFactor||0,frostVulnBonus,deepFreezeOnSlowed,
      markBonus,markDuration,frostPaths:p.slice(),frostPrimary:primary};
  }

  function vinePaths(t){
    if(!t.paths||!Array.isArray(t.paths))t.paths=[0,0,0];
    while(t.paths.length<3)t.paths.push(0);
    t.paths=t.paths.slice(0,3).map(v=>Math.max(0,Math.min(VINE_MAX_TIER,Math.floor(Number(v)||0))));
    return t.paths;
  }

  function vinePrimaryPath(t){
    const p=vinePaths(t);
    if(Number.isInteger(t.vineMainPath)&&p[t.vineMainPath]>=4)return t.vineMainPath;
    const high=p.map((tier,i)=>({tier,i})).filter(x=>x.tier>=4).sort((a,b)=>b.tier-a.tier);
    if(!high.length){t.vineMainPath=null;return null;}
    let chosen=high[0].i;
    if(high.length>1&&high[0].tier===high[1].tier&&Number.isInteger(t.vineLastPath)&&p[t.vineLastPath]>=4)chosen=t.vineLastPath;
    t.vineMainPath=chosen;
    return chosen;
  }

  function vineBaseStats(t){
    const base=types.vine,p=vinePaths(t),primary=vinePrimaryPath(t);
    let rootDuration=base.rootDuration,rootCount=base.rootCount,rate=base.rate,burn=null,markBonus=0,markDuration=0;

    // Caminho 1 — Raízes Profundas.
    if(p[0]>=1)rootDuration+=.4;
    if(p[0]>=2)rootCount+=1;
    if(p[0]>=3){rootDuration+=.4;rate-=.5;}
    if(p[0]>=4&&primary===0){rootCount+=1;rootDuration+=.3;}
    if(p[0]>=5&&primary===0){rootDuration+=.7;rootCount+=2;rate-=1;}

    // Caminho 2 — Espinhos Venenosos.
    if(p[1]>=1)burn={damage:1,interval:1.5,ticks:3};
    if(p[1]>=2)burn={damage:1.5,interval:1.5,ticks:3};
    if(p[1]>=3)burn={damage:1.5,interval:1.3,ticks:5};
    if(p[1]>=4&&primary===1)burn={damage:2.5,interval:1.3,ticks:6};
    if(p[1]>=5&&primary===1)burn={damage:4,interval:1.2,ticks:7};

    // Caminho 3 — Vinha Selvagem.
    if(p[2]>=1){markBonus=.10;markDuration=3;}
    if(p[2]>=2)markBonus=.15;
    if(p[2]>=3){markBonus=.20;markDuration=4;}
    if(p[2]>=4&&primary===2){markBonus=.30;markDuration=5;}
    if(p[2]>=5&&primary===2){markBonus=.45;markDuration=6;}

    const bossSlowFactor=Number(Math.max(.4,(base.bossSlowFactor||.65)-Math.min(5,p[0])*.05).toFixed(2));
    return{...base,bossSlowFactor,rootDuration:Number(rootDuration.toFixed(2)),rootCount,rate:Number(Math.max(2.5,rate).toFixed(2)),
      burn,markBonus,markDuration,vinePaths:p.slice(),vinePrimary:primary};
  }

  function burstPaths(t){
    if(!t.paths||!Array.isArray(t.paths))t.paths=[0,0,0];
    while(t.paths.length<3)t.paths.push(0);
    t.paths=t.paths.slice(0,3).map(v=>Math.max(0,Math.min(BURST_MAX_TIER,Math.floor(Number(v)||0))));
    return t.paths;
  }

  function burstPrimaryPath(t){
    const p=burstPaths(t);
    if(Number.isInteger(t.burstMainPath)&&p[t.burstMainPath]>=4)return t.burstMainPath;
    const high=p.map((tier,i)=>({tier,i})).filter(x=>x.tier>=4).sort((a,b)=>b.tier-a.tier);
    if(!high.length){t.burstMainPath=null;return null;}
    let chosen=high[0].i;
    if(high.length>1&&high[0].tier===high[1].tier&&Number.isInteger(t.burstLastPath)&&p[t.burstLastPath]>=4)chosen=t.burstLastPath;
    t.burstMainPath=chosen;
    return chosen;
  }

  function burstBaseStats(t){
    const base=types.burst,p=burstPaths(t),primary=burstPrimaryPath(t);
    let damage=base.damage,splash=base.splash,rate=base.rate,burn=null,slow=0,slowFactor=0,markBonus=0,markDuration=0;

    // Caminho 1 — Barril Reforçado (poder puro: explosão maior e mais dano).
    // Cadência de T4/T5 suavizada (v0.19.0): medição real de dano-por-segundo em
    // combate mostrava esse caminho ~1,3-1,8x acima dos outros bichinhos de área
    // (Gelinho, Mago) pelo mesmo investimento — mesmo sem contar a quebra de
    // blindagem universal do Bombinha. Como o alcance da explosão já estoura a
    // vida da maioria dos balões (overkill), cortar o dano bruto quase não mudava
    // o dano real medido; a cadência é o que de fato limita quantos ataques saem
    // por segundo, então foi ela que recuou um pouco — ainda fica no topo do
    // grupo de área, só não isolado.
    if(p[0]>=1){splash+=16;damage+=.7;}
    if(p[0]>=2){splash+=14;damage+=1.1;}
    if(p[0]>=3){splash+=20;rate-=.15;}
    if(p[0]>=4&&primary===0){splash+=15;damage+=2.0;rate-=.06;}
    if(p[0]>=5&&primary===0){splash+=25;damage+=3.5;rate-=.08;}

    // Caminho 2 — Fragmentação (queimadura no impacto direto).
    if(p[1]>=1){rate-=.12;burn={damage:1,interval:1.4,ticks:3};}
    if(p[1]>=2)burn={damage:1.6,interval:1.4,ticks:4};
    if(p[1]>=3){rate-=.15;burn={damage:1.9,interval:1.2,ticks:5};}
    if(p[1]>=4&&primary===1){rate-=.15;burn={damage:2.8,interval:1.2,ticks:6};}
    if(p[1]>=5&&primary===1){burn={damage:4.2,interval:1.0,ticks:8};damage+=1.5;}

    // Caminho 3 — Nuvem Tóxica (controle: lentidão + marca no impacto direto).
    if(p[2]>=1){slow=Math.max(slow,1.0);slowFactor=slowFactor?Math.min(slowFactor,.7):.7;}
    if(p[2]>=2){markBonus=.12;markDuration=3;}
    if(p[2]>=3){slow=Math.max(slow,1.4);slowFactor=Math.min(slowFactor||1,.55);}
    if(p[2]>=4&&primary===2){slow=Math.max(slow,2.0);slowFactor=Math.min(slowFactor||1,.42);markBonus=.26;markDuration=5;}
    if(p[2]>=5&&primary===2){slow=Math.max(slow,2.6);slowFactor=Math.min(slowFactor||1,.28);markBonus=.42;markDuration=6;}

    return{...base,damage:Number(damage.toFixed(2)),splash:Math.round(splash),rate:Number(Math.max(.45,rate).toFixed(3)),
      slow:Number(slow.toFixed(2)),slowFactor,burn,markBonus,markDuration,burstPaths:p.slice(),burstPrimary:primary};
  }

  function ninjaPaths(t){
    if(!t.paths||!Array.isArray(t.paths))t.paths=[0,0,0];
    while(t.paths.length<3)t.paths.push(0);
    t.paths=t.paths.slice(0,3).map(v=>Math.max(0,Math.min(NINJA_MAX_TIER,Math.floor(Number(v)||0))));
    return t.paths;
  }

  function ninjaPrimaryPath(t){
    const p=ninjaPaths(t);
    if(Number.isInteger(t.ninjaMainPath)&&p[t.ninjaMainPath]>=4)return t.ninjaMainPath;
    const high=p.map((tier,i)=>({tier,i})).filter(x=>x.tier>=4).sort((a,b)=>b.tier-a.tier);
    if(!high.length){t.ninjaMainPath=null;return null;}
    let chosen=high[0].i;
    if(high.length>1&&high[0].tier===high[1].tier&&Number.isInteger(t.ninjaLastPath)&&p[t.ninjaLastPath]>=4)chosen=t.ninjaLastPath;
    t.ninjaMainPath=chosen;
    return chosen;
  }

  function ninjaBaseStats(t){
    const base=types.ninja,p=ninjaPaths(t),primary=ninjaPrimaryPath(t);
    let damage=base.damage,range=base.range,rate=base.rate,burn=null,detectsCamo=false,breaksArmor=false,
      hunterSpecialBonus=0,hunterBossBonus=0,markBonus=0,markDuration=0;

    // Caminho 1 — Lâminas Afiadas (poder puro: dano e velocidade de ataque).
    if(p[0]>=1){damage+=.5;rate-=.03;}
    if(p[0]>=2){damage+=.8;range+=14;}
    if(p[0]>=3){damage+=.9;rate-=.05;}
    if(p[0]>=4&&primary===0){damage+=1.2;range+=14;rate-=.04;}
    if(p[0]>=5&&primary===0){damage+=1.8;rate-=.05;}

    // Caminho 2 — Kunai Envenenado (veneno no impacto direto).
    if(p[1]>=1)burn={damage:1,interval:1.0,ticks:3};
    if(p[1]>=2)burn={damage:1.6,interval:1.0,ticks:4};
    if(p[1]>=3){rate-=.04;burn={damage:1.9,interval:.9,ticks:5};}
    if(p[1]>=4&&primary===1)burn={damage:2.8,interval:.9,ticks:6};
    if(p[1]>=5&&primary===1){burn={damage:4.5,interval:.8,ticks:8};damage+=1.5;}

    // Caminho 3 — Sombra Assassina (visão Camo, dano vs. especiais/Boss e marca).
    if(p[2]>=1)detectsCamo=true;
    if(p[2]>=2)hunterSpecialBonus=.30;
    if(p[2]>=3){markBonus=.15;markDuration=3;}
    if(p[2]>=4&&primary===2){hunterSpecialBonus=.55;hunterBossBonus=.25;markBonus=.25;markDuration=4;}
    if(p[2]>=5&&primary===2){breaksArmor=true;hunterSpecialBonus=.90;hunterBossBonus=.45;markBonus=.40;markDuration=5;}

    return{...base,damage:Number(damage.toFixed(2)),range:Math.round(range),rate:Number(Math.max(.20,rate).toFixed(3)),
      burn,detectsCamo,breaksArmor,hunterSpecialBonus,hunterBossBonus,markBonus,markDuration,ninjaPaths:p.slice(),ninjaPrimary:primary};
  }

  function laserPaths(t){
    if(!t.paths||!Array.isArray(t.paths))t.paths=[0,0,0];
    while(t.paths.length<3)t.paths.push(0);
    t.paths=t.paths.slice(0,3).map(v=>Math.max(0,Math.min(LASER_MAX_TIER,Math.floor(Number(v)||0))));
    return t.paths;
  }

  function laserPrimaryPath(t){
    const p=laserPaths(t);
    if(Number.isInteger(t.laserMainPath)&&p[t.laserMainPath]>=4)return t.laserMainPath;
    const high=p.map((tier,i)=>({tier,i})).filter(x=>x.tier>=4).sort((a,b)=>b.tier-a.tier);
    if(!high.length){t.laserMainPath=null;return null;}
    let chosen=high[0].i;
    if(high.length>1&&high[0].tier===high[1].tier&&Number.isInteger(t.laserLastPath)&&p[t.laserLastPath]>=4)chosen=t.laserLastPath;
    t.laserMainPath=chosen;
    return chosen;
  }

  function laserBaseStats(t){
    const base=types.laser,p=laserPaths(t),primary=laserPrimaryPath(t);
    let damage=base.damage,rate=base.rate,burn=null,chainTargets=0,chainRadius=0;

    // Caminho 1 — Foco de Precisão (poder puro: dano e cadência).
    if(p[0]>=1){damage+=.25;rate-=.02;}
    if(p[0]>=2){damage+=.35;rate-=.02;}
    if(p[0]>=3){damage+=.45;rate-=.03;}
    if(p[0]>=4&&primary===0){damage+=.55;rate-=.03;}
    if(p[0]>=5&&primary===0){damage+=.80;rate-=.03;}

    // Caminho 2 — Superaquecimento (queimadura no impacto direto).
    if(p[1]>=1)burn={damage:.4,interval:.8,ticks:3};
    if(p[1]>=2)burn={damage:.6,interval:.8,ticks:4};
    if(p[1]>=3){rate-=.02;burn={damage:.7,interval:.7,ticks:5};}
    if(p[1]>=4&&primary===1)burn={damage:1.1,interval:.7,ticks:6};
    if(p[1]>=5&&primary===1){burn={damage:1.8,interval:.6,ticks:8};damage+=.5;}

    // Caminho 3 — Grade de Plasma (salta para alvos próximos, sem redução de dano por salto —
    // por isso o T5 não aumenta mais a quantidade de alvos além do T4, só o alcance do salto).
    if(p[2]>=1){chainTargets=2;chainRadius=60;}
    if(p[2]>=2)chainRadius=75;
    if(p[2]>=3){chainTargets=3;chainRadius=85;}
    if(p[2]>=4&&primary===2){chainTargets=4;chainRadius=95;}
    if(p[2]>=5&&primary===2){chainTargets=4;chainRadius=130;damage+=.3;}

    return{...base,damage:Number(damage.toFixed(2)),rate:Number(Math.max(.10,rate).toFixed(3)),
      burn,chainTargets,chainRadius,laserPaths:p.slice(),laserPrimary:primary};
  }

  function wizardPaths(t){
    if(!t.paths||!Array.isArray(t.paths))t.paths=[0,0,0];
    while(t.paths.length<3)t.paths.push(0);
    t.paths=t.paths.slice(0,3).map(v=>Math.max(0,Math.min(WIZARD_MAX_TIER,Math.floor(Number(v)||0))));
    return t.paths;
  }

  function wizardPrimaryPath(t){
    const p=wizardPaths(t);
    if(Number.isInteger(t.wizardMainPath)&&p[t.wizardMainPath]>=4)return t.wizardMainPath;
    const high=p.map((tier,i)=>({tier,i})).filter(x=>x.tier>=4).sort((a,b)=>b.tier-a.tier);
    if(!high.length){t.wizardMainPath=null;return null;}
    let chosen=high[0].i;
    if(high.length>1&&high[0].tier===high[1].tier&&Number.isInteger(t.wizardLastPath)&&p[t.wizardLastPath]>=4)chosen=t.wizardLastPath;
    t.wizardMainPath=chosen;
    return chosen;
  }

  function wizardBaseStats(t){
    const base=types.wizard,p=wizardPaths(t),primary=wizardPrimaryPath(t);
    let damage=base.damage,splash=base.splash,rate=base.rate,slow=base.slow,slowFactor=0,burn=null,markBonus=0,markDuration=0;

    // Caminho 1 — Arcano Amplificado (poder puro: dano e raio da explosão).
    if(p[0]>=1)damage+=.9;
    if(p[0]>=2){damage+=1.1;splash+=12;}
    if(p[0]>=3){damage+=1.2;rate-=.06;}
    if(p[0]>=4&&primary===0){damage+=1.8;splash+=15;}
    if(p[0]>=5&&primary===0){damage+=2.6;splash+=20;rate-=.08;}

    // Caminho 2 — Chamas Arcanas (fogo mágico no impacto direto).
    if(p[1]>=1)burn={damage:1.2,interval:1.4,ticks:3};
    if(p[1]>=2)burn={damage:1.8,interval:1.4,ticks:4};
    if(p[1]>=3){rate-=.05;burn={damage:2.1,interval:1.2,ticks:5};}
    if(p[1]>=4&&primary===1)burn={damage:3.2,interval:1.2,ticks:6};
    if(p[1]>=5&&primary===1){burn={damage:5.0,interval:1.0,ticks:8};damage+=1.8;}

    // Caminho 3 — Runas de Fraqueza (reforça a lentidão base e marca o alvo).
    if(p[2]>=1){markBonus=.12;markDuration=3;}
    if(p[2]>=2)slowFactor=.50;
    if(p[2]>=3){slow+=.5;slowFactor=.38;markBonus=.20;markDuration=4;}
    if(p[2]>=4&&primary===2){slowFactor=.28;markBonus=.30;markDuration=5;}
    if(p[2]>=5&&primary===2){slow+=.75;slowFactor=.16;markBonus=.48;markDuration=6;}

    return{...base,damage:Number(damage.toFixed(2)),splash:Math.round(splash),rate:Number(Math.max(.30,rate).toFixed(3)),
      slow:Number(slow.toFixed(2)),slowFactor:slowFactor||0,burn,markBonus,markDuration,wizardPaths:p.slice(),wizardPrimary:primary};
  }

  function electricPaths(t){
    if(!t.paths||!Array.isArray(t.paths))t.paths=[0,0,0];
    while(t.paths.length<3)t.paths.push(0);
    t.paths=t.paths.slice(0,3).map(v=>Math.max(0,Math.min(ELECTRIC_MAX_TIER,Math.floor(Number(v)||0))));
    return t.paths;
  }

  function electricPrimaryPath(t){
    const p=electricPaths(t);
    if(Number.isInteger(t.electricMainPath)&&p[t.electricMainPath]>=4)return t.electricMainPath;
    const high=p.map((tier,i)=>({tier,i})).filter(x=>x.tier>=4).sort((a,b)=>b.tier-a.tier);
    if(!high.length){t.electricMainPath=null;return null;}
    let chosen=high[0].i;
    if(high.length>1&&high[0].tier===high[1].tier&&Number.isInteger(t.electricLastPath)&&p[t.electricLastPath]>=4)chosen=t.electricLastPath;
    t.electricMainPath=chosen;
    return chosen;
  }

  function electricBaseStats(t){
    const base=types.electric,p=electricPaths(t),primary=electricPrimaryPath(t);
    let damage=base.damage,rate=base.rate,chainTargets=base.chainTargets,chainRadius=base.chainRadius,
      slow=0,slowFactor=0,markBonus=0,markDuration=0;

    // Caminho 1 — Sobrecarga (poder puro: dano e cadência).
    if(p[0]>=1)damage+=.5;
    if(p[0]>=2){damage+=.7;rate-=.04;}
    if(p[0]>=3){damage+=.9;rate-=.05;}
    if(p[0]>=4&&primary===0){damage+=1.4;rate-=.05;}
    if(p[0]>=5&&primary===0){damage+=2.2;rate-=.07;}

    // Caminho 2 — Corrente Ampliada (mais alvos e mais alcance na cadeia).
    if(p[1]>=1)chainRadius+=20;
    if(p[1]>=2){chainTargets+=1;chainRadius+=15;}
    if(p[1]>=3){chainRadius+=20;rate-=.04;}
    if(p[1]>=4&&primary===1){chainTargets+=1;chainRadius+=25;}
    if(p[1]>=5&&primary===1){chainTargets+=2;chainRadius+=35;damage+=1.0;}

    // Caminho 3 — Tempestade Estática (marca e atordoa TODOS os alvos atingidos pela cadeia).
    if(p[2]>=1){markBonus=.10;markDuration=3;}
    if(p[2]>=2)markBonus=.15;
    if(p[2]>=3){chainRadius+=15;markBonus=.20;markDuration=4;}
    if(p[2]>=4&&primary===2){slow=.6;slowFactor=.6;markBonus=.28;markDuration=5;}
    if(p[2]>=5&&primary===2){slow=1.0;slowFactor=.4;markBonus=.42;markDuration=6;}

    return{...base,damage:Number(damage.toFixed(2)),rate:Number(Math.max(.20,rate).toFixed(3)),
      chainTargets,chainRadius,slow,slowFactor,markBonus,markDuration,electricPaths:p.slice(),electricPrimary:primary};
  }

  function celestialPaths(t){
    if(!t.paths||!Array.isArray(t.paths))t.paths=[0,0,0];
    while(t.paths.length<3)t.paths.push(0);
    t.paths=t.paths.slice(0,3).map(v=>Math.max(0,Math.min(CELESTIAL_MAX_TIER,Math.floor(Number(v)||0))));
    return t.paths;
  }
  function celestialPrimaryPath(t){
    const p=celestialPaths(t);
    if(Number.isInteger(t.celestialMainPath)&&p[t.celestialMainPath]>=4)return t.celestialMainPath;
    const high=p.map((tier,i)=>({tier,i})).filter(x=>x.tier>=4).sort((a,b)=>b.tier-a.tier);
    if(!high.length){t.celestialMainPath=null;return null;}
    let chosen=high[0].i;
    if(high.length>1&&high[0].tier===high[1].tier&&Number.isInteger(t.celestialLastPath)&&p[t.celestialLastPath]>=4)chosen=t.celestialLastPath;
    t.celestialMainPath=chosen;return chosen;
  }
  function celestialBaseStats(t){
    const base=types.celestial,p=celestialPaths(t),primary=celestialPrimaryPath(t);
    let damage=base.damage,rate=base.rate,range=base.range,splash=0,droneSpeed=base.droneSpeed;
    let detectsCamo=false,revealsCamo=false,breaksArmor=false,stripArmor=false,normalizeField=false;
    if(p[0]>=1)damage+=1;
    if(p[0]>=2)droneSpeed*=1.25;
    if(p[0]>=3){damage+=2;rate*=.82;}
    if(p[0]>=4&&primary===0)droneSpeed*=1.35;
    if(p[0]>=5&&primary===0){damage+=4;rate*=.72;}
    if(p[1]>=1)range+=25;
    if(p[1]>=2)splash=36;
    if(p[1]>=3){range+=32;splash=48;}
    if(p[1]>=4&&primary===1)splash=66;
    if(p[1]>=5&&primary===1){range+=38;splash=88;damage+=1.5;}
    if(p[2]>=1)detectsCamo=true;
    if(p[2]>=2)revealsCamo=true;
    if(p[2]>=3)breaksArmor=true;
    if(p[2]>=4&&primary===2){stripArmor=true;breaksArmor=true;}
    if(p[2]>=5&&primary===2){normalizeField=true;detectsCamo=true;revealsCamo=true;breaksArmor=true;stripArmor=true;}
    const droneCount=1+p.reduce((sum,v)=>sum+Math.floor(v/2),0)+((t.masteryBuffTimer||0)>0?2:0);
    if((t.masteryBuffTimer||0)>0)rate*=.65;
    return{...base,damage:Number(damage.toFixed(2)),rate:Number(Math.max(.28,rate).toFixed(3)),range:Math.round(range),splash,droneSpeed:Math.round(droneSpeed),droneCount,detectsCamo,revealsCamo,breaksArmor,stripArmor,normalizeField,celestialPaths:p.slice(),celestialPrimary:primary};
  }

  function litterPaths(t){
    if(!t.paths||!Array.isArray(t.paths))t.paths=[0,0,0];
    while(t.paths.length<3)t.paths.push(0);
    t.paths=t.paths.slice(0,3).map(v=>Math.max(0,Math.min(LITTER_MAX_TIER,Math.floor(Number(v)||0))));return t.paths;
  }
  function litterPrimaryPath(t){
    const p=litterPaths(t);if(Number.isInteger(t.litterMainPath)&&p[t.litterMainPath]>=4)return t.litterMainPath;
    const high=p.map((tier,i)=>({tier,i})).filter(x=>x.tier>=4).sort((a,b)=>b.tier-a.tier);if(!high.length){t.litterMainPath=null;return null;}
    let chosen=high[0].i;if(high.length>1&&high[0].tier===high[1].tier&&Number.isInteger(t.litterLastPath)&&p[t.litterLastPath]>=4)chosen=t.litterLastPath;t.litterMainPath=chosen;return chosen;
  }
  function litterBaseStats(t){
    const base=types.litter,p=litterPaths(t),primary=litterPrimaryPath(t);
    let detectsCamo=p[0]>=1,breaksArmor=p[0]>=2,universalPop=p[0]>=5&&primary===0,damageBonus=p[0]>=4&&primary===0 ? .15 : 0;
    const attackSteps=[0,.08,.16,.24,.34,.50],rangeSteps=[0,.08,.16,.24,.34,.40],popSteps=[0,.10,.18,.28,.40,.60],farmSteps=[0,.12,.24,.40,.60,.90];
    return{...base,detectsCamo,breaksArmor,universalPop,teamDamage:damageBonus,teamAttack:attackSteps[p[1]]||0,teamRange:rangeSteps[p[1]]||0,
      popRewardBonus:popSteps[p[2]]||0,farmIncomeBonus:farmSteps[p[2]]||0,litterPaths:p.slice(),litterPrimary:primary};
  }
  function litterTeamBonuses(){
    const box=state.towers.find(t=>t.type==='litter'&&!t.eclipseStunned);if(!box)return{detectsCamo:false,breaksArmor:false,universalPop:false,teamDamage:0,teamAttack:0,teamRange:0,popRewardBonus:0,farmIncomeBonus:0};
    return litterBaseStats(box);
  }

  function baseTowerStats(t){
    if(t.type==='dart')return dartBaseStats(t);
    if(t.type==='sniper')return sniperBaseStats(t);
    if(t.type==='frost')return frostBaseStats(t);
    if(t.type==='vine')return vineBaseStats(t);
    if(t.type==='burst')return burstBaseStats(t);
    if(t.type==='ninja')return ninjaBaseStats(t);
    if(t.type==='laser')return laserBaseStats(t);
    if(t.type==='wizard')return wizardBaseStats(t);
    if(t.type==='electric')return electricBaseStats(t);
    if(t.type==='celestial')return celestialBaseStats(t);
    if(t.type==='litter')return litterBaseStats(t);
    if(t.type==='demonking')return Expansion.demonStats(types.demonking,t,state.lives,state.startingLives);
    if(t.type==='pilot')return Expansion.pilotStats(types.pilot,t);
    const base=types[t.type],step=Math.max(0,(t.level||1)-1);
    const normalRate=Math.max(base.rate*.48,base.rate*Math.pow(.82,step));
    const rootRate=base.rootHold?Math.max(base.minRate||4,base.rate-step*((base.rate-(base.minRate||4))/Math.max(1,MAX_LEVEL-1))):normalRate;
    const out={...base,
      damage:Number((base.damage*Math.pow(1.70,step)).toFixed(2)),
      range:base.globalRange?base.range:Math.round(base.range*(1+step*.16)),
      rate:Number(rootRate.toFixed(2)),
      slow:base.slow?base.slow+step*.28:0,
      splash:base.splash?base.splash+step*12:0,
      chainRadius:base.chainRadius?Math.round(base.chainRadius*(1+step*.08)):0,
      farmIncome:base.farmIncome?Math.round(base.farmIncome*Math.pow(1.37,step)):0
    };
    if(t.type==='boomerang'){out.boomerangTargets=(base.boomerangTargets||3)+step;out.returnMultiplier=Number(((base.returnMultiplier||.58)+step*.09).toFixed(2));out.detectsCamo=step>=2;out.breaksArmor=step>=3;}
    if(t.type==='alchemist'){out.alchemyPoison=Number(((base.alchemyPoison||.65)+step*.28).toFixed(2));out.alchemyMark=Number(((base.alchemyMark||.14)+step*.035).toFixed(3));out.alchemyExplosion=Number(((base.alchemyExplosion||1.45)+step*.18).toFixed(2));out.breaksArmor=step>=3;}
    if(t.type==='chronomancer'){out.temporalDelay=Math.max(2.2,(base.temporalDelay||3.2)-step*.22);out.slowFactor=Math.max(.48,(base.slowFactor||.72)-step*.06);out.detectsCamo=step>=2;out.breaksArmor=step>=2;}
    if(t.type==='demonking'){
      out.fearInterval=Math.max(7.5,(base.fearInterval||11)-step*1.05);
      out.fearRadius=Math.round((base.fearRadius||158)+step*14);
      out.fearBack=Math.round((base.fearBack||52)+step*9);
      out.fearVuln=Number(((base.fearVuln||.15)+step*.035).toFixed(3));
      out.fearDuration=Number(((base.fearDuration||5)+step*.45).toFixed(1));
      out.shadowCap=(base.shadowCap||8)+step;
      out.shadowDamageMult=Number(((base.shadowDamageMult||1)+step*.18).toFixed(2));
      out.breaksArmor=step>=2;out.detectsCamo=step>=3;
      out.burn={damage:Number(((base.burn?.damage||1.15)+step*.38).toFixed(2)),interval:1,ticks:4+step};
    }
    return out;
  }

  // Buffs iguais não acumulam entre vários Dardos de Suporte: vale o maior buff local recebido.
  function supportBonusesFor(target){
    const q=combatPosition(target);
    let damage=0,range=0,attack=0,salmon=0;
    for(const source of state.towers){
      if(source.id===target.id||source.type!=='dart'||source.eclipseStunned)continue;
      const st=dartBaseStats(source);
      if(!st.supportAuraRadius)continue;
      if(Math.hypot(source.x-q.x,source.y-q.y)>st.supportAuraRadius)continue;
      damage=Math.max(damage,st.supportDamage||0);
      range=Math.max(range,st.supportRange||0);
      attack=Math.max(attack,st.supportAttack||0);
      salmon=Math.max(salmon,st.salmonBonus||0);
    }
    return{damage,range,attack,salmon};
  }

  // O Observador é suporte global. Múltiplos Observadores não somam o mesmo bônus:
  // utiliza-se o maior tier global existente, mas ele combina com o Suporte local do Dardo.
  function observerBonusesFor(target){
    let damage=0,range=0;
    for(const source of state.towers){
      if(source.id===target.id||source.type!=='sniper'||source.eclipseStunned)continue;
      const st=sniperBaseStats(source);
      damage=Math.max(damage,st.observerDamage||0);
      range=Math.max(range,st.observerRange||0);
    }
    return{damage,range};
  }

  function heroBonusesFor(target){
    const out={damage:0,range:0,attack:0,salmon:0};
    const h=state.hero;if(!h)return out;
    const hs=heroStats(h);if(!hs)return out;
    const q=combatPosition(target),dist=Math.hypot(h.x-q.x,h.y-q.y),inside=hs.auraRange&&dist<=hs.auraRange;
    if(h.type==='king'){
      if(inside){out.range+=.10;out.attack+=.10;if((h.commandTimer||0)>0){out.damage+=.25;out.attack+=.25;}}
      if((h.ultimateTimer||0)>0){out.damage+=.20;out.range+=.20;out.attack+=.20;}
    }
    if(h.type==='merchant'&&types[target.type]?.farm&&inside)out.salmon+=.20;
    return out;
  }

  function towerStats(t){
    const st=baseTowerStats(t),buff=supportBonusesFor(t),observer=observerBonusesFor(t),heroBuff=heroBonusesFor(t),litterBuff=t.type==='litter'?{detectsCamo:false,breaksArmor:false,universalPop:false,teamDamage:0,teamAttack:0,teamRange:0,popRewardBonus:0,farmIncomeBonus:0}:litterTeamBonuses();
    if(st.farm){
      if(buff.salmon)st.farmIncome=Math.round(st.farmIncome*(1+buff.salmon));
      if(heroBuff.salmon)st.farmIncome=Math.round(st.farmIncome*(1+heroBuff.salmon));
      if(litterBuff.farmIncomeBonus)st.farmIncome=Math.round(st.farmIncome*(1+litterBuff.farmIncomeBonus));
    }else{
      if(st.damage&&buff.damage)st.damage=Number((st.damage*(1+buff.damage)).toFixed(2));
      if(st.rate&&buff.attack)st.rate=Number((st.rate/(1+buff.attack)).toFixed(3));
      if(!st.globalRange&&st.range&&buff.range)st.range=Math.round(st.range*(1+buff.range));
      if(st.damage&&observer.damage)st.damage=Number((st.damage*(1+observer.damage)).toFixed(2));
      if(!st.globalRange&&st.range&&observer.range)st.range=Math.round(st.range*(1+observer.range));
      if(st.damage&&heroBuff.damage)st.damage=Number((st.damage*(1+heroBuff.damage)).toFixed(2));
      if(st.rate&&heroBuff.attack)st.rate=Number((st.rate/(1+heroBuff.attack)).toFixed(3));
      if(!st.globalRange&&st.range&&heroBuff.range)st.range=Math.round(st.range*(1+heroBuff.range));
      if(st.damage&&litterBuff.teamDamage)st.damage=Number((st.damage*(1+litterBuff.teamDamage)).toFixed(2));
      if(st.rate&&litterBuff.teamAttack)st.rate=Number((st.rate/(1+litterBuff.teamAttack)).toFixed(3));
      if(!st.globalRange&&st.range&&litterBuff.teamRange)st.range=Math.round(st.range*(1+litterBuff.teamRange));
    }
    if(litterBuff.detectsCamo)st.detectsCamo=true;if(litterBuff.breaksArmor)st.breaksArmor=true;if(litterBuff.universalPop)st.universalPop=true;
    st.popRewardMultiplier=1+(litterBuff.popRewardBonus||0);
    const masteryLevel=matchMasteryLevel(t.type),mb=scenario
      ?{incomeBonus:0,damage:0,range:0,attackReduction:0}
      :masteryBonusSummary(t.type,masteryLevel);
    if(st.farm){
      st.farmIncome=Math.max(1,Math.round(st.farmIncome*(1+(mb.incomeBonus||0))));
    }else{
      if(st.damage!=null)st.damage=Number((Math.max(0,st.damage)+mb.damage).toFixed(2));
      if(!st.globalRange&&st.range)st.range=Number((st.range+mb.range).toFixed(1));
      if(st.rate)st.rate=Number((st.rate*(1-mb.attackReduction)).toFixed(3));
      if(t.masteryBuffTimer>0&&t.type==='ninja')st.damage=Number((st.damage*2).toFixed(2));
      if(t.masteryBuffTimer>0&&t.type==='laser'){st.rate=Number((st.rate/2).toFixed(3));st.chainTargets=Math.max(st.chainTargets||0,5);st.chainRadius=Math.max(st.chainRadius||0,105);}
    }
    st.masteryLevel=masteryLevel;st.masteryMax=masteryLevel>=50;
    st.receivedSupport=buff;
    st.receivedObserver=observer;
    st.receivedHero=heroBuff;
    // Identificador usado apenas para estatísticas da v0.13.0 (dano/eliminações por gatinho).
    st.sourceTowerId=t.id;
    st.sourceType=t.type;
    if(t.type==='mister'){st.damage=t.misterQuit?0:1;st.range=5;st.rate=1;st.detectsCamo=false;st.breaksArmor=false;st.misterQuit=Boolean(t.misterQuit);}
    if(t.colossusSuppression)st.rate*=1.25;
    if(isRogue()&&t.rogueAdapt){st.detectsCamo=true;st.breaksArmor=true;}
    return st;
  }

  // Retorna os buffs que realmente estão afetando a unidade neste frame.
  // Buffs de fontes diferentes são somados para a leitura visual; o cálculo de combate
  // continua usando as regras já existentes de cada fonte.
  function activeTowerBuffLabels(t,st){
    const support=st.receivedSupport||{},observer=st.receivedObserver||{},hero=st.receivedHero||{};
    let damage=(support.damage||0)+(observer.damage||0)+(hero.damage||0);
    let attack=(support.attack||0)+(hero.attack||0);
    let range=st.globalRange?0:(support.range||0)+(observer.range||0)+(hero.range||0);
    let income=(support.salmon||0)+(hero.salmon||0);
    if(effectActive('focus')&&!st.farm&&!st.rootHold)damage+=1;
    if(state.relics.spear>0&&!st.farm&&!st.rootHold)damage+=1;
    if(effectActive('frenzy')&&!st.farm&&!st.rootHold)attack+=1;
    if((t.masteryBuffTimer||0)>0&&t.type==='ninja')damage+=1;
    if((t.masteryBuffTimer||0)>0&&t.type==='laser')attack+=1;
    const labels=[];
    if((t.masteryBuffTimer||0)>0&&t.type==='alchemist')labels.push({text:'COMBO ×3',color:'#b7ff75'});
    if(damage>.001)labels.push({text:`DMG +${Math.round(damage*100)}%`,color:'#ff9a78'});
    if(attack>.001)labels.push({text:`SPD +${Math.round(attack*100)}%`,color:'#ffe06b'});
    if(range>.001)labels.push({text:`RNG +${Math.round(range*100)}%`,color:'#77d8ff'});
    if(income>.001)labels.push({text:`🐟 +${Math.round(income*100)}%`,color:'#8ee89a'});
    return labels;
  }
  function drawBuffBadges(x,y,labels){
    if(!labels||!labels.length)return;
    ctx.save();ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='900 9px Segoe UI,Arial';
    const shown=labels.slice(0,3),lineH=15;
    shown.forEach((item,i)=>{
      const yy=y-i*lineH,text=item.text,w=Math.ceil(ctx.measureText(text).width)+12;
      ctx.fillStyle='#071019dd';ctx.strokeStyle=item.color+'cc';ctx.lineWidth=1;
      ctx.beginPath();ctx.roundRect(x-w/2,yy-6,w,12,6);ctx.fill();ctx.stroke();
      ctx.fillStyle=item.color;ctx.fillText(text,x,yy+.3);
    });
    ctx.restore();
  }

  function upgradePrice(raw){return isRogue()?0:Math.max(1,Math.round((Number(raw)||0)*GLOBAL_UPGRADE_PRICE_MULTIPLIER));}
  function upgradeCost(t){
    if(isRogue())return 0;
    const base=types[t.type];
    return upgradePrice(base.cost*(.82+(t.level||1)*.56));
  }

  function selectedTower(){return state.towers.find(t=>t.id===state.selectedTower)||null;}
  function repositioningTower(){return state.towers.find(t=>t.id===state.repositionTower)||null;}
  function towerRefund(t){return Math.max(0,Math.floor((t?.spent||towerPrice(t?.type,state.map))*0.50));}
  function towerPerformanceText(t){
    const damage=Math.round(t.damageDealt||0),pops=Math.max(0,Math.floor(t.pops||0));
    const spent=Math.max(0,Math.round(t.spent||towerPrice(t.type,state.map))),refund=towerRefund(t);
    const income=Math.max(0,Math.round(t.incomeGenerated||0));
    const ml=matchMasteryLevel(t.type);
    return types[t.type]?.farm
      ?$T`📊 Renda gerada 🐟 ${income} • Maestria ${ml}/50 • Investido 🐟 ${spent} • Venda 🐟 ${refund} (50%)`
      :$T`📊 Dano causado ${damage} • Eliminações ${pops} • Maestria ${ml}/50 • Investido 🐟 ${spent} • Venda 🐟 ${refund} (50%)`;
  }

  function syncPlacementUi(){
    const dock=$('#td-side-dock'),wrap=canvas.closest('.canvas-wrap'),armed=!!state.selected||!!state.repositionTower;
    if(dock)dock.classList.toggle('placement-armed',armed);
    if(wrap)wrap.classList.toggle('placement-active',armed);
    $$('.td-tower-picker [data-td-tower]').forEach(btn=>btn.classList.toggle('active',btn.dataset.tdTower===state.selected));
    const box=$('#td-mystery-box'),armedBox=state.selected==='__mystery__';
    box.classList.toggle('active',armedBox);box.setAttribute('aria-pressed',String(armedBox));
    const heroBtn=$('#td-hero-deploy');if(heroBtn)heroBtn.classList.toggle('active',state.selected==='__hero__');
  }

  function cancelPlacement(silent=false){
    const previous=state.selected==='__mystery__'?{name:$t('Caixinha Misteriosa')}
      :state.selected==='__hero__'?currentHeroDef():types[state.selected];
    state.selected=null;syncPlacementUi();
    if(!silent&&previous)setMsg($T`Posicionamento de ${previous.name} cancelado.`);
  }

  function cancelReposition(silent=false){
    const t=repositioningTower();
    state.repositionTower=null;syncPlacementUi();
    if(!silent&&t)setMsg($T`Reposicionamento de ${types[t.type].name} cancelado.`);
  }

  function armPlacement(id){
    cancelReposition(true);
    state.selected=id;state.selectedTower=null;state.selectedHero=false;syncPlacementUi();updateUpgradePanel();renderHeroHud();
  }

  function armHeroPlacement(){
    if(scenario||isRandom())return;
    if(state.hero){setMsg($T`🦸 ${HEROES[state.hero.type].name} já está em campo. Só é permitido 1 herói por partida.`);return;}
    cancelReposition(true);state.selected='__hero__';state.selectedTower=null;state.selectedHero=false;syncPlacementUi();updateUpgradePanel();renderHeroHud();
  }

  function closeUpgradePanel(silent=true){
    if(!state.selectedTower)return;
    state.selectedTower=null;updateUpgradePanel();
    if(!silent)setMsg($t('Painel de upgrades fechado.'));
  }

  function beginReposition(){
    const t=selectedTower();if(!t)return;
    cancelPlacement(true);
    state.repositionTower=t.id;state.selectedTower=null;
    updateUpgradePanel();syncPlacementUi();
    setMsg($T`↔ ${types[t.type].name}: escolha um novo ponto válido. Reposicionar é grátis. ESC cancela.`);
  }

  function sellSelectedTower(){
    const t=selectedTower();if(!t)return;
    if(requestLanAction('sell',{towerId:t.id})){setMsg($t('🐾 Venda solicitada ao anfitrião.'));return;}
    const refund=towerRefund(t),name=types[t.type].name;
    state.money+=refund;
    state.soldTowers.push({...t,sold:true});
    state.towers=state.towers.filter(x=>x.id!==t.id);
    applyEclipseAuras(0);
    state.selectedTower=null;
    updateUpgradePanel();renderUnlocks();updateStats();renderSynergies();
    setMsg($T`🐟 ${name} vendido por ${refund} salmões — 50% dos ${Math.round(t.spent||0)} investidos.`);
  }

  function moveRepositionedTower(x,y){
    const t=repositioningTower();if(!t){cancelReposition(true);return false;}
    if(requestLanAction('move',{towerId:t.id,x,y})){state.repositionTower=null;syncPlacementUi();setMsg($t('🐾 Reposicionamento solicitado ao anfitrião.'));return true;}
    if(distPath(x,y)<43){setMsg($t('↔ Reposicionamento: muito perto da estrada. Escolha outro ponto.'));return false;}
    if(obstacleAt(x,y,24)){setMsg($t('↔ Reposicionamento: há um obstáculo nesse ponto.'));return false;}
    if(state.towers.some(other=>other.id!==t.id&&Math.hypot(other.x-x,other.y-y)<46)){setMsg($t('↔ Reposicionamento: muito perto de outra torre.'));return false;}
    t.x=x;t.y=y;t.elevated=Boolean(perchAt(x,y));
    applyEclipseAuras(0);
    state.pulses.push({x,y,range:54,life:.55,maxLife:.55,color:types[t.type].accent||types[t.type].color});
    state.repositionTower=null;syncPlacementUi();
    setMsg(t.elevated?$T`✓ ${types[t.type].name} reposicionado sobre um banco: visão elevada, sem bloqueio dos pilares.`:$T`✓ ${types[t.type].name} reposicionado sem custo.`);
    updateStats();return true;
  }

  function dartPathLockReason(t,pathIndex){
    const p=dartPaths(t),main=dartPrimaryPath(t),current=p[pathIndex],next=current+1;
    if(current>=DART_MAX_TIER)return $t('Nível máximo');
    const active=p.map((v,i)=>v>0?i:-1).filter(i=>i>=0);
    if(current===0&&active.length>=2)return $t('Máximo de 2 caminhos');
    if(next>DART_SECONDARY_MAX&&main!==null&&main!==pathIndex)return $T`Secundário limitado ao T${DART_SECONDARY_MAX}`;
    return'';
  }

  function sniperPathLockReason(t,pathIndex){
    const p=sniperPaths(t),main=sniperPrimaryPath(t),current=p[pathIndex],next=current+1;
    if(current>=SNIPER_MAX_TIER)return $t('Nível máximo');
    const active=p.map((v,i)=>v>0?i:-1).filter(i=>i>=0);
    if(current===0&&active.length>=2)return $t('Máximo de 2 caminhos');
    if(next>SNIPER_SECONDARY_MAX&&main!==null&&main!==pathIndex)return $T`Secundário limitado ao T${SNIPER_SECONDARY_MAX}`;
    return'';
  }

  function frostPathLockReason(t,pathIndex){
    const p=frostPaths(t),main=frostPrimaryPath(t),current=p[pathIndex],next=current+1;
    if(current>=FROST_MAX_TIER)return $t('Nível máximo');
    const active=p.map((v,i)=>v>0?i:-1).filter(i=>i>=0);
    if(current===0&&active.length>=2)return $t('Máximo de 2 caminhos');
    if(next>FROST_SECONDARY_MAX&&main!==null&&main!==pathIndex)return $T`Secundário limitado ao T${FROST_SECONDARY_MAX}`;
    return'';
  }

  function vinePathLockReason(t,pathIndex){
    const p=vinePaths(t),main=vinePrimaryPath(t),current=p[pathIndex],next=current+1;
    if(current>=VINE_MAX_TIER)return $t('Nível máximo');
    const active=p.map((v,i)=>v>0?i:-1).filter(i=>i>=0);
    if(current===0&&active.length>=2)return $t('Máximo de 2 caminhos');
    if(next>VINE_SECONDARY_MAX&&main!==null&&main!==pathIndex)return $T`Secundário limitado ao T${VINE_SECONDARY_MAX}`;
    return'';
  }

  function burstPathLockReason(t,pathIndex){
    const p=burstPaths(t),main=burstPrimaryPath(t),current=p[pathIndex],next=current+1;
    if(current>=BURST_MAX_TIER)return $t('Nível máximo');
    const active=p.map((v,i)=>v>0?i:-1).filter(i=>i>=0);
    if(current===0&&active.length>=2)return $t('Máximo de 2 caminhos');
    if(next>BURST_SECONDARY_MAX&&main!==null&&main!==pathIndex)return $T`Secundário limitado ao T${BURST_SECONDARY_MAX}`;
    return'';
  }

  function ninjaPathLockReason(t,pathIndex){
    const p=ninjaPaths(t),main=ninjaPrimaryPath(t),current=p[pathIndex],next=current+1;
    if(current>=NINJA_MAX_TIER)return $t('Nível máximo');
    const active=p.map((v,i)=>v>0?i:-1).filter(i=>i>=0);
    if(current===0&&active.length>=2)return $t('Máximo de 2 caminhos');
    if(next>NINJA_SECONDARY_MAX&&main!==null&&main!==pathIndex)return $T`Secundário limitado ao T${NINJA_SECONDARY_MAX}`;
    return'';
  }

  function laserPathLockReason(t,pathIndex){
    const p=laserPaths(t),main=laserPrimaryPath(t),current=p[pathIndex],next=current+1;
    if(current>=LASER_MAX_TIER)return $t('Nível máximo');
    const active=p.map((v,i)=>v>0?i:-1).filter(i=>i>=0);
    if(current===0&&active.length>=2)return $t('Máximo de 2 caminhos');
    if(next>LASER_SECONDARY_MAX&&main!==null&&main!==pathIndex)return $T`Secundário limitado ao T${LASER_SECONDARY_MAX}`;
    return'';
  }

  function wizardPathLockReason(t,pathIndex){
    const p=wizardPaths(t),main=wizardPrimaryPath(t),current=p[pathIndex],next=current+1;
    if(current>=WIZARD_MAX_TIER)return $t('Nível máximo');
    const active=p.map((v,i)=>v>0?i:-1).filter(i=>i>=0);
    if(current===0&&active.length>=2)return $t('Máximo de 2 caminhos');
    if(next>WIZARD_SECONDARY_MAX&&main!==null&&main!==pathIndex)return $T`Secundário limitado ao T${WIZARD_SECONDARY_MAX}`;
    return'';
  }

  function electricPathLockReason(t,pathIndex){
    const p=electricPaths(t),main=electricPrimaryPath(t),current=p[pathIndex],next=current+1;
    if(current>=ELECTRIC_MAX_TIER)return $t('Nível máximo');
    const active=p.map((v,i)=>v>0?i:-1).filter(i=>i>=0);
    if(current===0&&active.length>=2)return $t('Máximo de 2 caminhos');
    if(next>ELECTRIC_SECONDARY_MAX&&main!==null&&main!==pathIndex)return $T`Secundário limitado ao T${ELECTRIC_SECONDARY_MAX}`;
    return'';
  }

  function celestialPathLockReason(t,pathIndex){
    const p=celestialPaths(t),main=celestialPrimaryPath(t),current=p[pathIndex],next=current+1;
    if(current>=CELESTIAL_MAX_TIER)return $t('Nível máximo');
    const active=p.map((v,i)=>v>0?i:-1).filter(i=>i>=0);
    if(current===0&&active.length>=2)return $t('Máximo de 2 caminhos');
    if(next>CELESTIAL_SECONDARY_MAX&&main!==null&&main!==pathIndex)return $T`Secundário limitado ao T${CELESTIAL_SECONDARY_MAX}`;
    return'';
  }
  function litterPathLockReason(t,pathIndex){
    const p=litterPaths(t),main=litterPrimaryPath(t),current=p[pathIndex],next=current+1;
    if(current>=LITTER_MAX_TIER)return $t('Nível máximo');const active=p.map((v,i)=>v>0?i:-1).filter(i=>i>=0);
    if(current===0&&active.length>=2)return $t('Máximo de 2 caminhos');if(next>LITTER_SECONDARY_MAX&&main!==null&&main!==pathIndex)return $T`Secundário limitado ao T${LITTER_SECONDARY_MAX}`;return'';
  }

  // Só substitui o innerHTML quando o conteúdo realmente muda. Antes disso, este painel era
  // redesenhado do zero a cada ~120ms (mesmo sem nada ter mudado), o que podia destruir o botão
  // bem debaixo do clique do jogador e fazer o upgrade parecer travado/sem resposta.
  function renderTreeHTML(root,html){
    if(!root)return;
    if(root.__lastHtml===html)return;
    root.innerHTML=Visuals.currencyMarkup(html);root.__lastHtml=html;
  }

  function renderPathCards(t,paths,levels,lockFn,buttonAttr,mainPath){
    return paths.map((path,i)=>{
      const level=levels[i],next=level+1,lock=lockFn(t,i),tier=path.tiers[Math.max(0,Math.min(level-1,path.tiers.length-1))];
      const nextTier=level<5?path.tiers[level]:null,isMain=mainPath===i;
      return`<article class="dart-path-card ${isMain?'main-path':''} ${lock&&level<5?'path-locked':''}" style="--path-color:${path.color}">
        <div class="dart-path-head"><span>${path.icon} <b>${path.name}</b></span><strong>T${level}/5${isMain?$t(' • PRINCIPAL'):''}</strong></div>
        <small>${level===0?$t('Ainda não escolhido.'):tier.name}${nextTier?` → ${nextTier.description}`:$t(' • caminho completo')}${t.type==='vine'&&i===0&&nextTier?$T` • Bosses: lentidão ${35+next*5}%`:''}</small>
        <button type="button" ${buttonAttr}="${i}" ${lock?'disabled':''}>${level>=5?$t('T5 completo'):lock||`T${next} • 🐟 ${upgradePrice(nextTier.cost)}`}</button>
      </article>`;
    }).join('');
  }

  function renderDartUpgradeTree(t){
    const root=$('#dart-upgrade-tree');if(!root)return;
    const p=dartPaths(t);
    renderTreeHTML(root,renderPathCards(t,DART_PATHS,p,dartPathLockReason,'data-dart-path',dartPrimaryPath(t)));
    // Delegação no container: o clique continua válido mesmo depois que a árvore é redesenhada.
    root.onclick=e=>{
      const btn=e.target.closest('[data-dart-path]');
      if(!btn||btn.disabled)return;
      e.stopPropagation();
      upgradeDartPath(Number(btn.dataset.dartPath));
    };
  }

  function renderSniperUpgradeTree(t){
    const root=$('#dart-upgrade-tree');if(!root)return;
    const p=sniperPaths(t);
    renderTreeHTML(root,renderPathCards(t,SNIPER_PATHS,p,sniperPathLockReason,'data-sniper-path',sniperPrimaryPath(t)));
    root.onclick=e=>{
      const btn=e.target.closest('[data-sniper-path]');
      if(!btn||btn.disabled)return;
      e.stopPropagation();
      upgradeSniperPath(Number(btn.dataset.sniperPath));
    };
  }

  function renderFrostUpgradeTree(t){
    const root=$('#dart-upgrade-tree');if(!root)return;
    const p=frostPaths(t);
    renderTreeHTML(root,renderPathCards(t,FROST_PATHS,p,frostPathLockReason,'data-frost-path',frostPrimaryPath(t)));
    root.onclick=e=>{
      const btn=e.target.closest('[data-frost-path]');
      if(!btn||btn.disabled)return;
      e.stopPropagation();
      upgradeFrostPath(Number(btn.dataset.frostPath));
    };
  }

  function renderVineUpgradeTree(t){
    const root=$('#dart-upgrade-tree');if(!root)return;
    const p=vinePaths(t);
    renderTreeHTML(root,renderPathCards(t,VINE_PATHS,p,vinePathLockReason,'data-vine-path',vinePrimaryPath(t)));
    root.onclick=e=>{
      const btn=e.target.closest('[data-vine-path]');
      if(!btn||btn.disabled)return;
      e.stopPropagation();
      upgradeVinePath(Number(btn.dataset.vinePath));
    };
  }

  function renderBurstUpgradeTree(t){
    const root=$('#dart-upgrade-tree');if(!root)return;
    const p=burstPaths(t);
    renderTreeHTML(root,renderPathCards(t,BURST_PATHS,p,burstPathLockReason,'data-burst-path',burstPrimaryPath(t)));
    root.onclick=e=>{
      const btn=e.target.closest('[data-burst-path]');
      if(!btn||btn.disabled)return;
      e.stopPropagation();
      upgradeBurstPath(Number(btn.dataset.burstPath));
    };
  }

  function renderNinjaUpgradeTree(t){
    const root=$('#dart-upgrade-tree');if(!root)return;
    const p=ninjaPaths(t);
    renderTreeHTML(root,renderPathCards(t,NINJA_PATHS,p,ninjaPathLockReason,'data-ninja-path',ninjaPrimaryPath(t)));
    root.onclick=e=>{
      const btn=e.target.closest('[data-ninja-path]');
      if(!btn||btn.disabled)return;
      e.stopPropagation();
      upgradeNinjaPath(Number(btn.dataset.ninjaPath));
    };
  }

  function renderLaserUpgradeTree(t){
    const root=$('#dart-upgrade-tree');if(!root)return;
    const p=laserPaths(t);
    renderTreeHTML(root,renderPathCards(t,LASER_PATHS,p,laserPathLockReason,'data-laser-path',laserPrimaryPath(t)));
    root.onclick=e=>{
      const btn=e.target.closest('[data-laser-path]');
      if(!btn||btn.disabled)return;
      e.stopPropagation();
      upgradeLaserPath(Number(btn.dataset.laserPath));
    };
  }

  function renderWizardUpgradeTree(t){
    const root=$('#dart-upgrade-tree');if(!root)return;
    const p=wizardPaths(t);
    renderTreeHTML(root,renderPathCards(t,WIZARD_PATHS,p,wizardPathLockReason,'data-wizard-path',wizardPrimaryPath(t)));
    root.onclick=e=>{
      const btn=e.target.closest('[data-wizard-path]');
      if(!btn||btn.disabled)return;
      e.stopPropagation();
      upgradeWizardPath(Number(btn.dataset.wizardPath));
    };
  }

  function renderElectricUpgradeTree(t){
    const root=$('#dart-upgrade-tree');if(!root)return;
    const p=electricPaths(t);
    renderTreeHTML(root,renderPathCards(t,ELECTRIC_PATHS,p,electricPathLockReason,'data-electric-path',electricPrimaryPath(t)));
    root.onclick=e=>{
      const btn=e.target.closest('[data-electric-path]');
      if(!btn||btn.disabled)return;
      e.stopPropagation();
      upgradeElectricPath(Number(btn.dataset.electricPath));
    };
  }

  function renderCelestialUpgradeTree(t){
    const root=$('#dart-upgrade-tree');if(!root)return;
    const p=celestialPaths(t);
    renderTreeHTML(root,renderPathCards(t,CELESTIAL_PATHS,p,celestialPathLockReason,'data-celestial-path',celestialPrimaryPath(t)));
    root.onclick=e=>{const btn=e.target.closest('[data-celestial-path]');if(!btn||btn.disabled)return;e.stopPropagation();upgradeCelestialPath(Number(btn.dataset.celestialPath));};
  }
  function renderLitterUpgradeTree(t){
    const root=$('#dart-upgrade-tree');if(!root)return;const p=litterPaths(t);
    renderTreeHTML(root,renderPathCards(t,LITTER_PATHS,p,litterPathLockReason,'data-litter-path',litterPrimaryPath(t)));
    root.onclick=e=>{const btn=e.target.closest('[data-litter-path]');if(!btn||btn.disabled)return;e.stopPropagation();upgradeLitterPath(Number(btn.dataset.litterPath));};
  }

  function upgradeExpansionPath(path){
    if(isRogue()&&!rogueCardApplying){openRogueDraft();return;}
    const t=selectedTower();if(!t||!['pilot','demonking'].includes(t.type))return;
    if(requestLanAction('upgradePath',{towerId:t.id,path} ))return;
    const lock=Expansion.lock(t,path);if(lock){setMsg($t(lock));return;}
    const p=Expansion.unitPaths(t),tier=COLLECTION_TOWER_PATHS[t.type][path].tiers[p[path]],cost=upgradePrice(tier.cost);
    if(state.money<cost)return;state.money-=cost;t.spent=(t.spent||towerPrice(t.type,state.map))+cost;p[path]++;t.paths=p;
    t[t.type+'MainPath']=p.findIndex(n=>n>=4);t[t.type+'LastPath']=path;
    updateUpgradePanel();updateStats();if(captureCheckpoint())saveProfile(false);
  }
  function renderExpansionTree(t){
    const root=$('#dart-upgrade-tree'),p=Expansion.unitPaths(t);
    renderTreeHTML(root,renderPathCards(t,COLLECTION_TOWER_PATHS[t.type],p,Expansion.lock,'data-expansion-path',p.findIndex(n=>n>=4)));
    root.onclick=e=>{const b=e.target.closest('[data-expansion-path]');if(!b||b.disabled)return;e.stopPropagation();upgradeExpansionPath(Number(b.dataset.expansionPath));};
  }

  const NO_PRIORITY_TYPES=['salmon','frost','vine','litter'];
  function updatePriorityRow(t){
    const row=$('#td-priority-row'),select=$('#td-priority');
    if(!row||!select)return;
    if(!t||NO_PRIORITY_TYPES.includes(t.type)){row.hidden=true;return;}
    row.hidden=false;
    const mode=TARGET_PRIORITIES.includes(t.priority)?t.priority:'first';
    if(select.value!==mode)select.value=mode;
  }

  function updateUpgradePanel(){
    updateUpgradePanelBase();
    if(isRogue()){const tree=$('#dart-upgrade-tree');for(const b of tree?.querySelectorAll('button')||[]){b.disabled=true;b.textContent=$t('Evolua pelas cartas');}const b=$('#td-upgrade');if(b){b.disabled=true;b.textContent=$t('Evolua pelas cartas');}}
  }
  function updateUpgradePanelBase(){
    const t=selectedTower(),name=$('#td-selected-name'),stats=$('#td-selected-stats'),perf=$('#td-selected-performance'),btn=$('#td-upgrade'),tree=$('#dart-upgrade-tree'),bar=$('#td-upgrade-bar'),dock=$('#td-side-dock'),actions=$('#td-tower-actions'),sellBtn=$('#td-sell'),moveBtn=$('#td-reposition'),abilityBtn=$('#td-mastery-ability');
    if(!name||!stats||!btn)return;
    if(!t){
      if(tree){tree.hidden=true;tree.innerHTML='';tree.__lastHtml='';}
      if(bar){bar.classList.remove('dart-mode');bar.hidden=true;}
      if(dock)dock.classList.remove('upgrade-open');
      updatePriorityRow(null);
      if(perf)perf.textContent='';
      if(actions)actions.hidden=true;if(abilityBtn)abilityBtn.hidden=true;
      name.textContent=$t('Nenhuma torre selecionada');
      stats.textContent=$t('Clique em um gatinho colocado para abrir os upgrades aqui.');
      btn.hidden=false;btn.textContent='Upgrade';btn.disabled=true;return;
    }
    if(bar)bar.hidden=false;if(dock)dock.classList.add('upgrade-open');
    if(actions)actions.hidden=false;
    if(perf)perf.textContent=towerPerformanceText(t);
    if(sellBtn)sellBtn.textContent=$T`🐟 Vender ${towerRefund(t)}`;
    if(moveBtn)moveBtn.textContent=$t('↔ Reposicionar');
    if(abilityBtn){const level=matchMasteryLevel(t.type),ab=MASTERY_ABILITIES[t.type];abilityBtn.hidden=level<50||!ab;abilityBtn.disabled=(t.masteryAbilityCd||0)>0;abilityBtn.textContent=level>=50&&ab?`${ab.icon} ${ab.name}${(t.masteryAbilityCd||0)>0?` • ${Math.ceil(t.masteryAbilityCd)}s`:''}`:$t('⭐ Habilidade Nv.50');}
    updatePriorityRow(t);
    const st=towerStats(t);

    if(['demonking','pilot'].includes(t.type)){
      tree.hidden=false;bar?.classList.add('dart-mode');btn.hidden=true;
      const p=Expansion.unitPaths(t);name.textContent=st.name+' · '+$t('árvore de especialização');
      stats.textContent=$t('Dano')+' '+st.damage.toFixed(2)+' · '+(1/st.rate).toFixed(2)+'/s · '+p.map((n,i)=>(i+1)+':T'+n).join(' / ')+(t.type==='demonking'?' · '+$t('Vingança')+' ×'+st.revengeMultiplier.toFixed(2):' · '+$t('Alcance GLOBAL'));
      renderExpansionTree(t);return;
    }
    if(t.type==='dart'){
      if(tree)tree.hidden=false;if(bar)bar.classList.add('dart-mode');btn.hidden=true;
      const p=dartPaths(t),active=p.filter(v=>v>0).length;
      const weapon=st.weapon==='bow'?$t('🏹 Arco'):st.weapon==='fireSpear'?$t('🔥 Lança de Fogo'):st.weapon==='spear'?$t('🗡️ Lança'):$t('➤ Dardo');
      const buffs=[];
      if(st.detectsCamo)buffs.push($t('🥷 vê Camo'));
      if(st.chainTargets)buffs.push(`cadeia ${st.chainTargets}`);
      if(st.multiShot>1)buffs.push($T`${st.multiShot} projéteis`);
      if(st.burn)buffs.push('🔥 Burn 4 ticks');
      if(st.supportDamage)buffs.push($T`aura dano +${Math.round(st.supportDamage*100)}%`);
      if(st.salmonBonus)buffs.push($T`salmão +${Math.round(st.salmonBonus*100)}%`);
      if(st.supportRange)buffs.push($T`aura range +${Math.round(st.supportRange*100)}%`);
      if(st.supportAttack)buffs.push($T`aura vel. +${Math.round(st.supportAttack*100)}%`);
      name.textContent=`${st.name} • ${weapon}`;
      stats.textContent=$T`Dano ${st.damage.toFixed(2)} • Range ${st.range} • Vel. ${(1/st.rate).toFixed(1)}/s • caminhos ${p.map((v,i)=>`${i+1}:T${v}`).join(' / ')} • ${active}/2 escolhidos${Number.isInteger(t.dartMainPath)?$T` • principal C${t.dartMainPath+1}`:''}${buffs.length?' • '+buffs.join(' • '):''}`;
      renderDartUpgradeTree(t);return;
    }

    if(t.type==='sniper'){
      if(tree)tree.hidden=false;if(bar)bar.classList.add('dart-mode');btn.hidden=true;
      const p=sniperPaths(t),active=p.filter(v=>v>0).length,buffs=[];
      if(st.pierceTargets>1)buffs.push(`perfura ${st.pierceTargets}`);
      if(st.critChance)buffs.push($T`crítico ${Math.round(st.critChance*100)}% ×${st.critMultiplier}`);
      if(st.hunterSpecialBonus)buffs.push($T`especiais +${Math.round(st.hunterSpecialBonus*100)}%`);
      if(st.hunterBossBonus)buffs.push(`Boss +${Math.round(st.hunterBossBonus*100)}%`);
      if(st.breaksArmor)buffs.push($t('💥 quebra blindagem'));
      if(st.markBonus)buffs.push($T`marca +${Math.round(st.markBonus*100)}%`);
      if(st.revealsCamo)buffs.push($t('👁 revela Camo p/ todos'));
      if(st.observerRange)buffs.push(`global range +${Math.round(st.observerRange*100)}%`);
      if(st.observerDamage)buffs.push($T`global precisão +${Math.round(st.observerDamage*100)}%`);
      if(st.observerMark)buffs.push($T`designador +${Math.round(st.observerMark*100)}%`);
      if(st.airstrike)buffs.push($t('✈ avião 2 rodadas/25s'));
      name.textContent=$T`${st.name} • árvore de especialização`;
      stats.textContent=$T`Dano ${st.damage.toFixed(2)} • Range GLOBAL • Vel. ${(1/st.rate).toFixed(2)}/s • caminhos ${p.map((v,i)=>`${i+1}:T${v}`).join(' / ')} • ${active}/2 escolhidos${Number.isInteger(t.sniperMainPath)?$T` • principal C${t.sniperMainPath+1}`:''}${buffs.length?' • '+buffs.join(' • '):''}`;
      renderSniperUpgradeTree(t);return;
    }

    if(t.type==='frost'){
      if(tree)tree.hidden=false;if(bar)bar.classList.add('dart-mode');btn.hidden=true;
      const p=frostPaths(t),active=p.filter(v=>v>0).length,buffs=[];
      if(st.frostVulnBonus)buffs.push($T`+${Math.round(st.frostVulnBonus*100)}% vs. já lentos`);
      if(st.deepFreezeOnSlowed)buffs.push($t('❄️ congela quem já está lento'));
      if(st.slowFactor)buffs.push($T`lentidão ${Math.round(st.slowFactor*100)}% da velocidade`);
      if(st.markBonus)buffs.push($T`marca +${Math.round(st.markBonus*100)}%`);
      name.textContent=$T`${st.name} • árvore de especialização`;
      stats.textContent=$T`Dano ${st.damage.toFixed(2)} (FULL AOE) • Range ${st.range} • Vel. ${(1/st.rate).toFixed(2)}/s • lentidão ${st.slow.toFixed(1)}s • caminhos ${p.map((v,i)=>`${i+1}:T${v}`).join(' / ')} • ${active}/2 escolhidos${Number.isInteger(t.frostMainPath)?$T` • principal C${t.frostMainPath+1}`:''}${buffs.length?' • '+buffs.join(' • '):''}`;
      renderFrostUpgradeTree(t);return;
    }

    if(t.type==='vine'){
      if(tree)tree.hidden=false;if(bar)bar.classList.add('dart-mode');btn.hidden=true;
      const p=vinePaths(t),active=p.filter(v=>v>0).length,buffs=[];
      if(st.burn)buffs.push($T`☠️ veneno ${st.burn.damage}×${st.burn.ticks}`);
      if(st.markBonus)buffs.push($T`vulnerável +${Math.round(st.markBonus*100)}%`);
      name.textContent=$T`${st.name} • árvore de especialização`;
      stats.textContent=$T`Prende ${st.rootCount} comuns • Bosses: lentidão ${Math.round((1-st.bossSlowFactor)*100)}% • Duração ${st.rootDuration.toFixed(1)}s • Recarga ${st.rate.toFixed(1)}s • caminhos ${p.map((v,i)=>`${i+1}:T${v}`).join(' / ')} • ${active}/2 escolhidos${Number.isInteger(t.vineMainPath)?$T` • principal C${t.vineMainPath+1}`:''}${buffs.length?' • '+buffs.join(' • '):''}`;
      renderVineUpgradeTree(t);return;
    }

    if(t.type==='burst'){
      if(tree)tree.hidden=false;if(bar)bar.classList.add('dart-mode');btn.hidden=true;
      const p=burstPaths(t),active=p.filter(v=>v>0).length,buffs=[];
      buffs.push($t('💥 quebra blindagem'));
      if(st.burn)buffs.push($T`🔥 queimadura ${st.burn.damage}×${st.burn.ticks}`);
      if(st.slow)buffs.push($T`lentidão ${st.slow.toFixed(1)}s a ${Math.round((st.slowFactor||.55)*100)}%`);
      if(st.markBonus)buffs.push($T`marca +${Math.round(st.markBonus*100)}%`);
      name.textContent=$T`${st.name} • árvore de especialização`;
      stats.textContent=$T`Dano ${st.damage.toFixed(2)} • Splash ${st.splash} • Range ${st.range} • Vel. ${(1/st.rate).toFixed(2)}/s • caminhos ${p.map((v,i)=>`${i+1}:T${v}`).join(' / ')} • ${active}/2 escolhidos${Number.isInteger(t.burstMainPath)?$T` • principal C${t.burstMainPath+1}`:''}${buffs.length?' • '+buffs.join(' • '):''}`;
      renderBurstUpgradeTree(t);return;
    }

    if(t.type==='ninja'){
      if(tree)tree.hidden=false;if(bar)bar.classList.add('dart-mode');btn.hidden=true;
      const p=ninjaPaths(t),active=p.filter(v=>v>0).length,buffs=[];
      if(st.detectsCamo)buffs.push($t('🥷 vê Camo'));
      if(st.burn)buffs.push($T`🧪 veneno ${st.burn.damage}×${st.burn.ticks}`);
      if(st.hunterSpecialBonus)buffs.push($T`especiais +${Math.round(st.hunterSpecialBonus*100)}%`);
      if(st.hunterBossBonus)buffs.push(`Boss +${Math.round(st.hunterBossBonus*100)}%`);
      if(st.markBonus)buffs.push($T`marca +${Math.round(st.markBonus*100)}%`);
      if(st.breaksArmor)buffs.push($t('💥 quebra blindagem'));
      name.textContent=$T`${st.name} • árvore de especialização`;
      stats.textContent=$T`Dano ${st.damage.toFixed(2)} • Range ${st.range} • Vel. ${(1/st.rate).toFixed(2)}/s • caminhos ${p.map((v,i)=>`${i+1}:T${v}`).join(' / ')} • ${active}/2 escolhidos${Number.isInteger(t.ninjaMainPath)?$T` • principal C${t.ninjaMainPath+1}`:''}${buffs.length?' • '+buffs.join(' • '):''}`;
      renderNinjaUpgradeTree(t);return;
    }

    if(t.type==='laser'){
      if(tree)tree.hidden=false;if(bar)bar.classList.add('dart-mode');btn.hidden=true;
      const p=laserPaths(t),active=p.filter(v=>v>0).length,buffs=[];
      if(st.burn)buffs.push($T`♨️ queimadura ${st.burn.damage}×${st.burn.ticks}`);
      if(st.chainTargets>1)buffs.push($T`salta ${st.chainTargets} alvos`);
      name.textContent=$T`${st.name} • árvore de especialização`;
      stats.textContent=$T`Dano ${st.damage.toFixed(2)} • Range ${st.range} • Vel. ${(1/st.rate).toFixed(2)}/s • caminhos ${p.map((v,i)=>`${i+1}:T${v}`).join(' / ')} • ${active}/2 escolhidos${Number.isInteger(t.laserMainPath)?$T` • principal C${t.laserMainPath+1}`:''}${buffs.length?' • '+buffs.join(' • '):''}`;
      renderLaserUpgradeTree(t);return;
    }

    if(t.type==='wizard'){
      if(tree)tree.hidden=false;if(bar)bar.classList.add('dart-mode');btn.hidden=true;
      const p=wizardPaths(t),active=p.filter(v=>v>0).length,buffs=[];
      if(st.burn)buffs.push($T`🔥 fogo ${st.burn.damage}×${st.burn.ticks}`);
      if(st.slowFactor)buffs.push($T`lentidão ${st.slow.toFixed(1)}s a ${Math.round(st.slowFactor*100)}%`);
      if(st.markBonus)buffs.push($T`marca +${Math.round(st.markBonus*100)}%`);
      name.textContent=$T`${st.name} • árvore de especialização`;
      stats.textContent=$T`Dano ${st.damage.toFixed(2)} • Splash ${st.splash} • Range ${st.range} • Vel. ${(1/st.rate).toFixed(2)}/s • caminhos ${p.map((v,i)=>`${i+1}:T${v}`).join(' / ')} • ${active}/2 escolhidos${Number.isInteger(t.wizardMainPath)?$T` • principal C${t.wizardMainPath+1}`:''}${buffs.length?' • '+buffs.join(' • '):''}`;
      renderWizardUpgradeTree(t);return;
    }

    if(t.type==='electric'){
      if(tree)tree.hidden=false;if(bar)bar.classList.add('dart-mode');btn.hidden=true;
      const p=electricPaths(t),active=p.filter(v=>v>0).length,buffs=[];
      if(st.markBonus)buffs.push($T`marca +${Math.round(st.markBonus*100)}%`);
      if(st.slow)buffs.push(`atordoa ${st.slow.toFixed(1)}s a ${Math.round((st.slowFactor||.55)*100)}%`);
      name.textContent=$T`${st.name} • árvore de especialização`;
      stats.textContent=$T`Dano ${st.damage.toFixed(2)} • Cadeia ${st.chainTargets} alvos (raio ${st.chainRadius}) • Range ${st.range} • Vel. ${(1/st.rate).toFixed(2)}/s • caminhos ${p.map((v,i)=>`${i+1}:T${v}`).join(' / ')} • ${active}/2 escolhidos${Number.isInteger(t.electricMainPath)?$T` • principal C${t.electricMainPath+1}`:''}${buffs.length?' • '+buffs.join(' • '):''}`;
      renderElectricUpgradeTree(t);return;
    }

    if(t.type==='celestial'){
      if(tree)tree.hidden=false;if(bar)bar.classList.add('dart-mode');btn.hidden=true;
      const p=celestialPaths(t),active=p.filter(v=>v>0).length,buffs=[];
      if(st.detectsCamo)buffs.push($t('👁 detecta Camo'));if(st.revealsCamo)buffs.push($t('revela Camo'));if(st.breaksArmor)buffs.push($t('💥 quebra blindagem'));if(st.stripArmor)buffs.push('desblinda');if(st.normalizeField)buffs.push($t('✨ normaliza Camo/Blindado'));
      name.textContent=$T`${st.name} • comandante de drones`;
      stats.textContent=$T`${st.droneCount} drone(s) • Dano ${st.damage.toFixed(2)} • Range ${st.range} • Cadência ${(1/st.rate).toFixed(2)}/s • voo ${st.droneSpeed}px/s${st.splash?$T` • área ${st.splash}`:''} • caminhos ${p.map((v,i)=>`${i+1}:T${v}`).join(' / ')} • ${active}/2 escolhidos${Number.isInteger(t.celestialMainPath)?$T` • principal C${t.celestialMainPath+1}`:''}${buffs.length?' • '+buffs.join(' • '):''}`;
      renderCelestialUpgradeTree(t);return;
    }

    if(t.type==='litter'){
      if(tree)tree.hidden=false;if(bar)bar.classList.add('dart-mode');btn.hidden=true;
      const p=litterPaths(t),active=p.filter(v=>v>0).length,buffs=[];
      if(st.detectsCamo)buffs.push($t('👁️ todos detectam Camo'));if(st.breaksArmor)buffs.push($t('💥 todos quebram Blindagem'));if(st.universalPop)buffs.push($t('🧼 todos acertam tudo'));
      if(st.teamAttack||st.teamRange)buffs.push($T`⚡ +${Math.round(st.teamAttack*100)}% velocidade • 📏 +${Math.round(st.teamRange*100)}% range`);
      if(st.popRewardBonus||st.farmIncomeBonus)buffs.push($T`🐟 +${Math.round(st.popRewardBonus*100)}% estouros • 🎣 +${Math.round(st.farmIncomeBonus*100)}% fazendas`);
      name.textContent=$T`${st.name} • suporte global único`;
      stats.textContent=$T`Não ataca • limite global 1 • caminhos ${p.map((v,i)=>`${i+1}:T${v}`).join(' / ')} • ${active}/2 escolhidos${Number.isInteger(t.litterMainPath)?$T` • principal C${t.litterMainPath+1}`:''}${buffs.length?' • '+buffs.join(' • '):''}`;
      renderLitterUpgradeTree(t);return;
    }

    if(tree){tree.hidden=true;tree.innerHTML='';tree.__lastHtml='';}if(bar)bar.classList.remove('dart-mode');btn.hidden=false;
    const max=t.level>=MAX_LEVEL,cost=upgradeCost(t);
    let special='';
    if(st.farm)special=$T` • 🎣 +🐟 ${st.farmIncome} por rodada`;
    else if(st.globalRange)special=$t(' • 🎯 Range GLOBAL');
    else if(st.fullAoe)special=' • ❄️ FULL AOE';
    else if(st.breaksArmor)special=$t(' • 💥 Quebra blindagem');
    else if(st.chainTargets)special=$T` • ⚡ Cadeia ${st.chainTargets} alvos`;
    else if(st.rootHold)special=$T` • 🌿 Segura ${st.rootCount} comuns por ${st.rootDuration}s • bosses: lentidão ${Math.round((1-st.bossSlowFactor)*100)}%`;
    else if(t.type==='boomerang')special=$T` • 🪃 ${st.boomerangTargets} alvos + retorno ×${st.returnMultiplier.toFixed(2)}`;
    else if(t.type==='alchemist')special=$T` • 🧪 Veneno → Fraqueza → Explosão`;
    else if(t.type==='chronomancer')special=$T` • ⏳ Retorno temporal em ${st.temporalDelay.toFixed(1)}s`;
    else if(t.type==='mister')special=st.misterQuit?$t(' • 🎮 jogando Minecraft'):$T` • ⏱️ desiste em ${Math.max(0,Math.ceil(MISTER_QUIT_SECONDS-(t.misterTime||0)))}s`;
    else if(t.type==='demonking')special=$T` • 😨 Medo ${st.fearRadius}px / ${st.fearInterval.toFixed(1)}s • 🌑 sombras ${st.shadowCap}`;
    const speedBonus=effectActive('frenzy')&&!st.rootHold&&!st.farm?$t(' • ⚡ 2× velocidade ATIVO'):'';
    const damageBonus=effectActive('focus')&&!st.rootHold&&!st.farm?$t(' • 🔥 2× dano ATIVO'):'';
    const received=st.receivedSupport||{},observer=st.receivedObserver||{};
    const supportText=(received.damage||received.range||received.attack||received.salmon)?$t(' • 🐟 buff de Suporte ativo'):'';
    const observerText=(observer.damage||observer.range)?$t(' • 🛰️ buff de Observador ativo'):'';
    name.textContent=$T`${st.name} • nível ${t.level}/${MAX_LEVEL}`;
    const cadence=st.farm?$T`Renda 🐟 ${st.farmIncome}/rodada`:st.rootHold?$T`Recarga ${st.rate.toFixed(1)}s`:$T`Vel. ${(1/st.rate).toFixed(1)}/s`;
    stats.textContent=st.farm
      ?$T`${st.role} • não ataca • ${cadence}${special}${supportText}${observerText} • limite ${TOWER_LIMIT_PER_TYPE} por tipo • ${max?$t('nível máximo'):$T`próximo upgrade 🐟 ${cost}`}`
      :`${st.role} • ${st.rootHold?$t('Controle'):$T`Dano ${st.damage.toFixed(2)}`} • ${st.globalRange?$t('Range GLOBAL'):`Range ${st.range}`} • ${cadence}${special}${supportText}${observerText}${speedBonus}${damageBonus} • ${max?$t('nível máximo'):$T`próximo upgrade 🐟 ${cost}`}`;
    btn.textContent=max?$t('Nível máximo'):`Upgrade 🐟 ${cost}`;btn.disabled=max;
    if(t.type==='mister'){name.textContent=st.name;stats.textContent=$T`${st.role} • Dano ${st.damage.toFixed(2)} • Range ${st.range}${special}`;btn.textContent=$t('🎮 Sem upgrades');btn.disabled=true;}
  }

  function renderHotbar(){
    const root=$('#power-hotbar');if(!root)return;
    const html=Object.entries(powers).map(([id,p])=>{
      const qty=powerQuantity(id),active=effectActive(id);
      const remaining=active?`${state.effects[id].toFixed(1)}s`:isTraining()?$t('Carga de teste'):$T`${qty} carga${qty===1?'':'s'}`;
      return`<button type="button" class="power-use ${qty>0?'ready':''} ${active?'active':''}" data-use-power="${id}" ${qty<=0||active?'disabled':''} title="${p.description}">
        <span class="icon">${p.icon}</span><b>${p.name}</b><small>${remaining}</small>
      </button>`;
    }).join('');
    if(root.__lastHtml===html)return;
    root.innerHTML=Visuals.currencyMarkup(html);root.__lastHtml=html;
    $$('[data-use-power]').forEach(btn=>btn.onclick=()=>usePower(btn.dataset.usePower));
  }

  function renderEffects(){
    const root=$('#active-effects');if(!root)return;
    const items=[];
    if(effectActive('frenzy'))items.push(`⚡ 2× attack speed • ${state.effects.frenzy.toFixed(1)}s`);
    if(effectActive('focus'))items.push($T`🔥 2× dano • ${state.effects.focus.toFixed(1)}s`);
    if(effectActive('blizzard'))items.push($T`🌨️ inimigos a 35% da velocidade • ${state.effects.blizzard.toFixed(1)}s`);
    root.innerHTML=items.map(x=>`<span class="effect-pill">${x}</span>`).join('');
    renderSynergies();
  }

  function updateSpeedButtons(){
    $$('[data-speed]').forEach(btn=>btn.classList.toggle('active',Number(btn.dataset.speed)===state.gameSpeed));
  }

  const SPECIAL_ENEMY_INFO={
    healer:{icon:'❤️',name:$t('Curandeiro'),color:'#62d887',description:$t('A cada 1s regenera 1 camada dos balões próximos em um raio pequeno.')},
    trickster:{icon:'🤡',name:$t('Atrapalhão'),color:'#ff9f5d',description:$t('Às vezes estoura 1 camada do balão da frente e atordoa gatinhos próximos por 1,2s.')},
    jester:{icon:'🃏',name:$t('Bobo da Corte'),color:'#ce78ff',description:$t('Tem apenas 1 de vida. O dano do tiro que o acerta vira perda de salmões, limitada a 500.')},
    angel:{icon:'😇',name:$t('Anjo'),color:'#f4efc7',description:$t('Concede 1 escudo a um balão próximo. O escudo bloqueia um ataque, mas deixa o protegido 18% mais lento.')},
    demon:{icon:'😈',name:$t('Demônio'),color:'#a94455',description:$t('Rouba camadas de balões próximos para aumentar permanentemente sua vida máxima, até 2× a vida original.')}
  };

  const waveKindLabels={
    camo:'🥷 Camo',armored:$t('🛡 Blindado'),heavyArmored:$t('🛡🛡 Pesado'),
    camoArmored:$t('🥷🛡 Camo+Blindado'),fast:$t('⚡ Rápido'),regen:$t('➕ Regenerador'),
    healer:$t('❤️ Curandeiro'),trickster:$t('🤡 Atrapalhão'),jester:$t('🃏 Bobo da Corte'),angel:$t('😇 Anjo'),demon:$t('😈 Demônio')
  };

  function waveEnemyCount(round){
    return Math.round(baseWaveEnemyCount(round)*marketModifiers(round).count);
  }
  function baseWaveEnemyCount(round){
    const coopMultiplier=state.matchPlayers>1?2:1;
    if(isRogue())return Math.round((10+round*5)*(currentMap().enemyDensity||1)*(state.rogue.variant==='extreme'?1.18:1));
    if(scenario)return scenario.weekKey?8+round*2:5+round*2;
    if(isBossEvent()){
      const bossRound=eventRules().bossRounds.includes(round);
      return Math.round((bossRound?18+round*.45:12+round*1.35)*coopMultiplier);
    }
    if(isInfinite()){
      const hardExtra=state.difficulty==='hard'?Math.floor(round/10)*4:state.difficulty==='normal'?Math.floor(round/15)*3:0;
      return Math.min(256,(10+round*4+hardExtra)*coopMultiplier);
    }
    const totalRounds=matchRounds();
    const base=10+round*5+(round===totalRounds?14:0);
    return Math.round(base*(currentMap().enemyDensity||1)*coopMultiplier);
  }

  function waveFeatureSet(round){
    if(round<1)return{tier:null,kinds:new Set(),boss:false};
    const count=waveEnemyCount(round),kinds=new Set();
    for(let i=0;i<count;i++){
      const k=enemyKind(round,i);
      if(k!=='normal')kinds.add(k);
    }
    const boss=isBossEvent()?eventRules().bossRounds.includes(round):!isInfinite()&&(round===matchRounds()||expandedCampaign()&&Boolean(Expansion.encounter(round)));
    return{tier:tierOf(waveHp(round)).name,kinds,boss};
  }

  function renderNextWavePreview(){
    const root=$('#next-wave-alert');if(!root)return;
    root.hidden=isTraining();if(isTraining())return;
    const totalRounds=matchRounds(),next=state.wave+1;
    const key=[state.map,state.difficulty,state.mode,state.eventBossId,state.matchPlayers,state.wave,state.completed].join(':');
    if(root.dataset.previewKey===key)return;
    root.dataset.previewKey=key;
    if(!isInfinite()&&(state.completed||next>totalRounds)){
      root.className='next-wave-alert done';
      root.innerHTML=$t('<span class="next-wave-icon">✓</span><div><b>Última rodada chamada</b><small>Termine os inimigos restantes.</small></div>');
      return;
    }
    const previous=waveFeatureSet(state.wave),upcoming=waveFeatureSet(next),news=[];
    if(!previous.tier||upcoming.tier!==previous.tier)news.push(`🎈 ${upcoming.tier}`);
    const earlier=new Set();
    const needsCamo=upcoming.kinds.has('camo')||upcoming.kinds.has('camoArmored');
    const needsArmor=['armored','heavyArmored','camoArmored'].some(kind=>upcoming.kinds.has(kind));
    if(needsCamo||needsArmor){
      for(let round=1;round<=state.wave;round++){
        for(const kind of waveFeatureSet(round).kinds)earlier.add(kind);
        if((!needsCamo||earlier.has('camo')||earlier.has('camoArmored'))&&(!needsArmor||['armored','heavyArmored','camoArmored'].some(kind=>earlier.has(kind))))break;
      }
    }
    if(!scenario?.weekKey&&needsCamo&&!earlier.has('camo')&&!earlier.has('camoArmored'))news.push($t('🥷 Primeiros camuflados: prepare um Sniper ou detecção'));
    if(!scenario?.weekKey&&needsArmor&&!['armored','heavyArmored','camoArmored'].some(kind=>earlier.has(kind)))news.push($t('🛡️ Primeiros blindados: prepare um Bombinha ou quebra de blindagem'));
    for(const kind of upcoming.kinds)if(!previous.kinds.has(kind))news.push(waveKindLabels[kind]||kind);
    if(upcoming.boss){const colossus=expandedCampaign()?Expansion.encounter(next,next===totalRounds):null;news.push(colossus?'◈ '+$t(colossus.name)+' · '+$t(colossus.description):scenario===Fieldwork.intro?'👑 '+$t('Mini Dirigível'):isBossEvent()?EventRules.bosses[state.eventBossId].icon+' '+EventRules.bosses[state.eventBossId].name:'👑 BOSS');}
    const milestone=isInfinite()&&next%10===0;
    if(milestone)news.push($T`🪙 +${infiniteMilestoneReward(next)} moedas permanentes ao concluir`);
    root.className=`next-wave-alert ${news.length?'warning':'quiet'}`;
    const headline=milestone&&!upcoming.boss?$T`Rodada ${next}: marco do Infinito`:(news.length?$T`Rodada ${next}: vem coisa nova`:$T`Rodada ${next}: sem novos tipos`);
    root.innerHTML=news.length
      ?`<span class="next-wave-icon">${milestone?'🪙':'⚠'}</span><div><b>${headline}</b><small>${news.join(' • ')}</small></div>`
      :$T`<span class="next-wave-icon">✓</span><div><b>${headline}</b><small>As ameaças conhecidas continuam, só ficam mais numerosas/fortes.</small></div>`;
  }

  function renderEventBossHud(){
    const root=$('#event-boss-hud');if(!root)return;
    const boss=[...state.enemies,...state.spawn].find(e=>e.eventBoss&&!e.dead);
    root.hidden=!boss;if(!boss)return;
    const hpPct=Math.max(0,Math.min(100,(boss.hp||0)/Math.max(1,boss.maxHp||1)*100)),shieldPct=Math.max(0,Math.min(100,(boss.bossShieldHp||0)/Math.max(1,boss.bossShieldMax||1)*100));
    const eclipse=boss.raidBoss==='eclipse',requirement=eclipse?EventRules.classes[EventRules.phaseClass(boss.bossPhase)]:bossShieldRequirement(boss.bossPhase||1);
    if($('#event-boss-icon'))$('#event-boss-icon').textContent=eclipse?'🌑':'🦈';
    if($('#event-boss-title'))$('#event-boss-title').textContent=boss.name+' · '+$t(eventRules().name);if($('#event-boss-encounter'))$('#event-boss-encounter').textContent=$T`INVASÃO ${boss.encounter}/${eventRules().bossRounds.length} • RODADA ${boss.round}`;
    if($('#event-boss-phase'))$('#event-boss-phase').textContent=$T`ETAPA ${boss.bossPhase}/4`;
    if($('#event-boss-health-fill'))$('#event-boss-health-fill').style.width=`${hpPct}%`;if($('#event-boss-health-text'))$('#event-boss-health-text').textContent=`${Math.ceil(boss.hp)} / ${Math.ceil(boss.maxHp)} HP`;
    if($('#event-boss-shield-fill'))$('#event-boss-shield-fill').style.width=`${eclipse?Math.min(100,(boss.auraCount||0)*25):shieldPct}%`;if($('#event-boss-shield-text'))$('#event-boss-shield-text').textContent=eclipse?((boss.auraWarning||0)>0?'⚠ Aura '+requirement.name+' em '+Math.ceil(boss.auraWarning)+'s · retire essa categoria da área':requirement.icon+' '+requirement.name+' · '+(boss.auraCount||0)+' gatos alimentando a cura · até '+Math.ceil(boss.auraHealRate||0)+' HP/s'):(boss.bossShieldHp||0)>0?$T`${requirement.icon} Escudo: ${requirement.label} • ${Math.ceil(boss.bossShieldHp)} HP`:$t('✓ Escudo rompido • velocidade normal');
    root.classList.toggle('shield-down',!(boss.bossShieldHp>0));
  }
  function renderBossPreparation(){
    const root=$('#boss-preparation');if(!root)return;
    const upcoming=eventRules().bossRounds.find(round=>round>state.wave),show=isBossEvent()&&!state.completed&&upcoming&&upcoming-state.wave<=2;
    root.hidden=!show;if(!show)return;
    if(state.eventBossId==='eclipse'){root.innerHTML='<b>🌑 Eclipse na rodada '+upcoming+'</b><div>'+Object.values(EventRules.classes).map((c,i)=>'<span class="missing">Etapa '+(i+1)+': '+c.icon+' '+c.name+'</span>').join('')+'</div><small>Aviso de 3s antes de cada categoria. Só gatos na aura ficam atordoados e curam o boss. Reposicione ou venda; heróis não são afetados.</small>';delete root.dataset.contentKey;return;}
    const stats=state.towers.map(towerStats).filter(st=>!st.farm&&!st.supportOnly&&((st.damage||0)>0||st.burn));if(state.hero)stats.push(heroStats(state.hero));
    const requirements=[{label:'Antiblindagem',icon:'💥',ready:stats.some(st=>st.breaksArmor||st.universalPop)},{label:'Detecta Camo',icon:'👁️',ready:stats.some(st=>st.detectsCamo||st.universalPop)},{label:'Fogo / Laser',icon:'🔥',ready:stats.some(st=>isThermalSource(st)||st.universalPop)}];
    const key=[upcoming,upcoming-state.wave,...requirements.map(item=>item.ready)].join(':');if(root.dataset.contentKey===key)return;root.dataset.contentKey=key;
    root.innerHTML='<b>⚠ Almirante na rodada '+upcoming+' · prepare os quatro escudos</b><div>'+requirements.map(item=>'<span class="'+(item.ready?'ready':'missing')+'">'+item.icon+' '+item.label+' · '+(item.ready?'✓ Em campo':'Falta na defesa')+'</span>').join('')+'</div><small>'+$t('O último escudo aceita todos os ataques. O Cipó desacelera bosses sem prendê-los.')+'</small>';
  }

  function renderHeroHud(){
    const def=currentHeroDef(),h=state.hero,btn=$('#td-hero-deploy'),icon=$('#td-hero-icon'),name=$('#td-hero-name'),stateEl=$('#td-hero-state');
    const price=heroPrice(profile.selectedHero,state.map);
    const heroId=h?.type||profile.selectedHero;
    if(icon&&icon.firstElementChild?.dataset.catArt!==heroId)icon.innerHTML=catPortrait(heroId,def.icon);
    if(name)name.textContent=def.name;
    if(btn){btn.disabled=!!h;btn.classList.toggle('placed',!!h);}
    if(stateEl)stateEl.textContent=h?$T`Em campo • Nv. ${h.level}/10`:$T`🐟 ${price} • pronto para entrar`;
    const progress=$('#td-hero-progress'),actions=$('#td-hero-actions');
    // O XP/nível (e o botão de upar com salmões, que mora no mesmo bloco) só aparece com o herói
    // selecionado — clique nele em campo para ver/gerenciar o progresso, como já funciona para
    // torres. As habilidades continuam sempre visíveis assim que o herói entra em campo.
    if(progress)progress.hidden=!h||!state.selectedHero;
    if(actions)actions.hidden=!h;
    if(!h)return;
    const hs=heroStats(h),need=heroRequiredXp(h.level),pct=h.level>=10?100:Math.max(0,Math.min(100,(h.xp/need)*100));
    if($('#td-hero-level'))$('#td-hero-level').textContent=h.level>=10?$t('⭐ Nv. 10 MAX'):`Nv. ${h.level}/10`;
    if($('#td-hero-xp'))$('#td-hero-xp').textContent=h.level>=10?$t('Ultimate liberada'):`${h.xp}/${need} XP`;
    if($('#td-hero-xp-fill'))$('#td-hero-xp-fill').style.width=`${pct}%`;
    if($('#td-hero-passive'))$('#td-hero-passive').textContent=`${def.passive}${def.farm?$T` • Renda própria: +🐟 ${hs.farmIncome}/rodada`:$T` • Dano ${hs.damage} • Range ${hs.range}`}`;
    const buyBtn=$('#td-hero-buy-level');
    if(buyBtn){
      if(h.level>=10){buyBtn.hidden=true;}
      else{
        const cost=heroLevelUpCost(h.level);
        buyBtn.hidden=false;buyBtn.disabled=state.money<cost;
        buyBtn.textContent=$T`🐟 Upar com salmões • ${cost}`;
      }
    }
    const skill=$('#td-hero-skill'),ult=$('#td-hero-ultimate');
    if(skill){skill.disabled=h.level<5||(h.skillCd||0)>0||(h.stunTimer||0)>0;skill.textContent=(h.stunTimer||0)>0?$T`😵 Atordoado • ${Math.ceil(h.stunTimer*10)/10}s`:h.level<5?`🔒 Nv.5 • ${def.skill.name}`:`${def.skill.icon} ${def.skill.name}${h.skillCd>0?` • ${Math.ceil(h.skillCd)}s`:''}`;}
    if(ult){ult.disabled=h.level<10||(h.ultimateCd||0)>0||(h.stunTimer||0)>0;ult.textContent=(h.stunTimer||0)>0?$T`😵 Atordoado • ${Math.ceil(h.stunTimer*10)/10}s`:h.level<10?`🔒 Nv.10 • ${def.ultimate.name}`:`${def.ultimate.icon} ${def.ultimate.name}${h.ultimateCd>0?` • ${Math.ceil(h.ultimateCd)}s`:''}`;}
  }

  function updateStats(){
    renderRogueHud();renderRelics();
    const map=currentMap(),diff=currentDifficulty(),totalRounds=matchRounds(),endless=isInfinite();
    renderHeroHud();renderSynergies();renderEventBossHud();renderBossPreparation();
    if($('#td-lives'))$('#td-lives').textContent=Math.max(0,state.lives);
    const moneyEl=$('#td-money');
    if(moneyEl){moneyEl.textContent=Math.floor(state.money);const label=moneyEl.parentElement?.querySelector('small');if(label)label.textContent=lan?.connected?$t('seus salmões'):$t('salmões');}
    if($('#td-wave'))$('#td-wave').textContent=state.wave;
    if($('#td-wave-max'))$('#td-wave-max').textContent=endless||isTraining()?'∞':totalRounds;
    if($('#td-count'))$('#td-count').textContent=state.enemies.length+state.spawn.length;
    if($('#td-map-meta'))$('#td-map-meta').textContent=endless
      ?$T`${map.description} • ∞ Infinito ${diff.name} • recorde ${infiniteBestFor(state.map,state.difficulty)} • moedas permanentes a cada 10 rodadas.`
      :isBossEvent()?$T`${map.description} • 👑 Evento diário • ${eventRules().bossRounds.join(" / ")}`:$T`${map.description} • ${diff.name} • estrelas do mapa ${mapStars(state.map)}/3.`;
    if($('#td-exit'))$('#td-exit').title=$t('Abrir menu da partida')+(isObjectiveCampaign()?' · '+$t('Objetivos opcionais'):'');
    renderMarket();
    if($('#game-map-title'))$('#game-map-title').textContent=isRogue()?map.name:scenario?$t(scenario.name):map.name;
    if($('#game-difficulty-text'))$('#game-difficulty-text').textContent=isRogue()?'Roguelike · '+$t(state.rogue.variant==='extreme'?'Extrema':'Normal')+' · '+$t('Etapa')+' '+(state.rogue.stage+1)+'/4':isRandom()?$t('Caixinha Misteriosa')+' · '+diff.name:scenario?map.name+' · '+$t(scenario.weekKey?'Desafio semanal':'Primeira partida'):isTraining()?$t('🧪 Modo treino') :endless
      ?$T`∞ Modo Infinito • ${diff.name} • melhor: rodada ${infiniteBestFor(state.map,state.difficulty)}`
      :isBossEvent()?'👑 '+EventRules.bosses[state.eventBossId].title+' · '+$t(eventRules().name)+' · '+(state.matchPlayers>1?'Equipe LAN/VPN':'Solo'):$T`🏁 Campanha • ${diff.name} • ${profile.maps[state.map].cleared[state.difficulty]?$t('⭐ já concluída'):$t('☆ estrela ainda não conquistada')}`;
    const start=$('#td-start');
    if(start){
      // Mantém os mesmos elementos durante o clique. Recriar o conteúdo a cada frame fazia
      // pointerdown e pointerup atingirem nós diferentes em algumas escalas do Windows.
      const icon=start.querySelector('.wave-play-icon'),labelNode=start.querySelector('small');
      const setStartContent=(nextIcon,nextLabel)=>{
        if(icon&&icon.textContent!==nextIcon)icon.textContent=nextIcon;
        if(labelNode&&labelNode.textContent!==nextLabel)labelNode.textContent=nextLabel;
      };
      if(isTraining()){
        start.disabled=state.waveActive;start.title=$t('Chamar alvos de treino');setStartContent('▶',$t('Chamar alvos'));
      }else if(!endless&&state.completed){
        start.disabled=true;start.title=$t('Mapa concluído');setStartContent('✓',$t('Concluído'));
      }else if(!endless&&state.wave>=totalRounds){
        start.disabled=true;
        const label=state.enemies.length||state.spawn.length?$t('Final em campo'):$t('Finalizando');
        start.title=label;setStartContent('⌛',label);
      }else if(scenario&&state.waveActive){
        start.disabled=true;start.title=$t('Aguarde o fim da rodada atual.');setStartContent('◷',$t('Em andamento'));
      }else{
        start.disabled=false;
        const next=state.wave+1,overlap=state.enemies.length||state.spawn.length;
        start.title=overlap?$T`Chamar rodada ${next} agora`:$T`Iniciar rodada ${next}`;
        setStartContent(overlap?'🚀':'▶',$T`${endless?'∞ ':''}Rodada ${next}`);
      }
    }
    // HOTFIX 0.6.5.1: não recriar a árvore de upgrades a cada frame.
    // Recriar os botões entre mousedown e mouseup cancelava o evento de click.
    // v0.13.0: só o resumo numérico de desempenho pode atualizar em tempo real.
    if(state.selectedTower){
      const t=selectedTower(),perf=$('#td-selected-performance'),sellBtn=$('#td-sell');
      if(t&&perf)perf.textContent=towerPerformanceText(t);
      if(t&&sellBtn)sellBtn.textContent=$T`🐟 Vender ${towerRefund(t)}`;
    }
    updateSpeedButtons();renderNextWavePreview();
  }

  function reset(){
    closeRogueModal(false);closeSacrifice(false);rogueRenderKey='';relicRenderKey='';
    if(scenario?.rogue){state.map=Rogue.maps[0];scenario=rogueRules(scenario.variant);}
    state.rogue=scenario?.rogue?Rogue.newRun(scenario.variant):null;
    state.relics=Rogue.newRelics(state.mode==='campaign'&&!scenario?profile.rogue.equipped:[]);
    closeMarket(false,false);state.marketDeals=[];
    hudPaintAt=0;hudPaintKey='';
    const map=currentMap(),diff=currentDifficulty();
    state.worstLeak=null;leaksByRound.clear();state.objectivesVersion=1;
    state.eventRulesVersion=EVENT_RULES_VERSION;state.campaignRulesVersion=1;state.leakTotals={};state.leakReportComplete=true;
    state.matchId=crypto.randomUUID();state.progressAwards=[];state.soldTowers=[];state.bossHealing=0;state.matchPlayers=activeWalletIds().length;state.connectionPaused=false;
    const startingMoney=scenario?.money??(isTraining()?100000:isBossEvent()?eventStartMoney(activeWalletIds().length):isRandom()?MYSTERY_START_MONEY:MATCH_START_MONEY);
    state.playerWallets=Object.fromEntries(activeWalletIds().map(id=>[id,startingMoney]));
    if(!state.playerWallets.host)state.playerWallets.host=startingMoney;
    state.lives=scenario?.lives??Math.max(1,map.lives+diff.extraLives);state.startingLives=state.lives;
    state.wave=0;state.lastClearedWave=0;state.lastFarmPaidWave=0;state.selected=null;state.selectedTower=null;state.selectedHero=false;state.repositionTower=null;state.hero=null;state.nextTowerId=1;state.nextEnemyId=1;
    state.unitPlacedThisMatch=false;
    state.missionCounts={};state.missionSettledWave=0;state.pendingBossRewards=[];state.pendingPowers={};
    state.paused=false;state.menuOpen=false;state.defeatShown=false;state.waveActive=false;state.completed=false;state.rewardGranted=false;state.masteryXpGranted=false;state.masterySession=Object.fromEntries(Object.keys(types).map(id=>[id,{used:false,damage:0,pops:0,income:0,actions:0}]));
    state.enemies=[];state.towers=[];state.shots=[];state.spawn=[];state.shadowBloons=[];state.pulses=[];state.lightning=[];state.airstrikes=[];state.bombs=[];state.floatTexts=[];state.particles=[];state.impactFx=[];state.muzzleFx=[];state.screenShake=0;state.particleTimer=0;state.last=0;
    state.pendingClearCash=0;state.pendingWaveXp=0;state.paidMilestones=new Set();
    state.effects={frenzy:0,focus:0,blizzard:0};state.powerUiClock=0;
    configurePath();syncPlacementUi();updateUpgradePanel();
    playMusicTheme(state.map);
    if($('#td-pause')){$('#td-pause').textContent='⏸';$('#td-pause').title=$t('Pausar');}
    hideGameModal('#pause-menu');hideGameModal('#result-screen');
    $('#training-controls').hidden=!isTraining();
    $('#power-hotbar').closest('.power-hotbar-wrap').hidden=Boolean(scenario);
    $('.td-hero-slot').hidden=Boolean(scenario)||isRandom();
    $('#match-class-filters').hidden=Boolean(scenario)||isRandom();
    setMsg(isRogue()?$t('Sorteie seus gatos e use cartas para evoluir. Vidas e equipe seguem pelos quatro mapas.'):isRandom()?$t('A primeira caixa traz um gatinho de ataque. Gatinhos secretos podem sair durante a partida.'):scenario?(scenario.weekKey?$t('Heróis e poderes ficam fora desta missão.'):$t('Aprenda a posicionar e evoluir gatinhos. Derrube o Mini Dirigível na última rodada.')):isTraining()?$t('Monte sua defesa e selecione os alvos. Use o botão Chamar alvos para começar.'):isInfinite()
      ?$T`${map.name} • ∞ Infinito ${diff.name}. Não existe rodada final: a dificuldade sobe continuamente e cada 10 rodadas concluídas rende moedas permanentes.`
      :isBossEvent()
        ?EventRules.bosses[state.eventBossId].name+' · '+$t('Rodadas dos bosses')+': '+eventRules().bossRounds.join(' / ')+'. '+(state.eventBossId==='eclipse'?'Retire a categoria marcada da aura para impedir atordoamento e cura.':'Prepare dano para os quatro escudos.')
      :state.map==='church'
        ?$T`${map.name} • ${diff.name}. ⛪ Coloque gatinhos nos bancos marcados com patinhas para enxergar por cima dos pilares. As duas rotas se cruzam no centro.`
        :$T`${map.name} • ${diff.name}. Obstáculos grandes bloqueiam a visão. Chame as rodadas no seu ritmo — você pode sobrepor ondas.`);
    renderHotbar();renderEffects();renderUnlocks();renderHeroHud();updateStats();
  }

  function loadSelection(mapId,diffId,modeId='campaign',variant=eventVariant,bossId=eventBossId,rules=null){
    if(modeId==='rogue'&&roomBusy())return false;
    if(modeId==='rogue'&&!rules)rules=rogueRules(rogueVariant);
    if(!teamModeUnlocked(modeId))return false;
    scenario=rules;
    state.map=mapId in maps?mapId:'grove';
    state.difficulty=diffId in difficulties?diffId:'easy';
    state.mode=scenario?modeId:['infinite','boss-event','training','random'].includes(modeId)?modeId:'campaign';
    state.eventVariant=['easy','normal','insane'].includes(variant)?variant:'easy';
    state.eventBossId=bossId==='eclipse'?'eclipse':'spine';
    if(!scenario&&!isBossEvent()&&!isTraining())lobbySelection={map:state.map,difficulty:state.difficulty,mode:state.mode,category:mapCategoryForMap(state.map).id};
    reset();
    return true;
  }

  function powerQuantity(id){return scenario?0:isTraining()?1:Math.max(0,(profile.inventory[id]||0)-(state.pendingPowers[id]||0));}
  function usePower(id){
    const p=powers[id];if(!p)return;
    if(scenario){setMsg($t('Heróis e poderes ficam fora desta missão.'));return;}
    if(powerQuantity(id)<=0){setMsg($T`Sem cargas de ${p.name}. Compre no lobby Poderes.`);return;}
    if(p.duration&&(!state.wave||(!state.enemies.length&&!state.spawn.length))){setMsg($T`${p.name} é temporário. Inicie uma rodada antes de usar.`);return;}
    if(p.duration&&effectActive(id)){setMsg($T`${p.name} já está ativo.`);return;}
    const maxLives=currentMap().lives+currentDifficulty().extraLives;
    if(p.effect==='heal'&&state.lives>=maxLives){setMsg($t('Suas vidas já estão cheias.'));return;}
    if(!isTraining()){
      if(canCheckpoint()&&state.waveActive)state.pendingPowers[id]=(state.pendingPowers[id]||0)+1;
      else profile.inventory[id]--;
    }
    if(p.effect==='attackSpeed')state.effects.frenzy=p.duration;
    if(p.effect==='damage')state.effects.focus=p.duration;
    if(p.effect==='slow')state.effects.blizzard=p.duration;
    if(p.effect==='cash')state.money+=350;
    if(p.effect==='heal')state.lives=Math.min(maxLives,state.lives+6);
    if(!isTraining()&&!state.waveActive)captureCheckpoint();
    if(!isTraining()&&!(canCheckpoint()&&state.waveActive))saveProfile();
    sfx('ui');setMsg($T`${p.icon} ${p.name} ativado! ${p.description}`);
    renderHotbar();renderEffects();
    if(state.selectedTower)updateUpgradePanel();
    updateStats();
  }

  // Vida-base do balão "puro" da rodada, em camadas (estilo Bloons: Vermelho=1 ... Preto=6).
  // O teto de cor depende da dificuldade — Fácil nunca manda Rosa/Preto, Difícil manda todas.
  // A rampa vai de 1 na rodada 1 até o teto na última rodada do mapa/dificuldade atual.
  function waveHp(wave,totalRounds=matchRounds()){
    if(isRogue())return Number((1+(state.rogue.stage*6+wave-1)/23*(state.rogue.variant==='extreme'?3.5:2.5)).toFixed(2));
    if(isInfinite()){
      // No infinito todas as cores acabam aparecendo. Depois da camada Preta,
      // a vida continua crescendo por trás da cor visual para manter a escalada.
      const pace=state.difficulty==='easy'?6:state.difficulty==='hard'?4:5;
      const layered=1+Math.min(5,(Math.max(1,wave)-1)/pace);
      const post=Math.max(0,wave-(pace*5+1));
      const growth=Math.pow(state.difficulty==='hard'?1.095:state.difficulty==='normal'?1.082:1.07,post/5);
      return Number((layered*growth).toFixed(2));
    }
    const maxTier=scenario||state.difficulty==='easy'?4:state.difficulty==='hard'?6:5;
    const progress=totalRounds>1?Math.min(1,(wave-1)/(totalRounds-1)):1;
    return Number((1+progress*(maxTier-1)).toFixed(2));
  }

  function specialEnemyKind(round,index){
    const cat=mapCategoryForMap(state.map).id;
    const total=isInfinite()?Math.max(36,round):matchRounds();
    const progress=isInfinite()?Math.min(1,round/36):Math.min(1,round/Math.max(1,total));
    const diffShift=state.difficulty==='easy'?5:state.difficulty==='hard'?-2:0;
    const cadence=base=>Math.max(6,base+diffShift);
    const infiniteAll=isInfinite()&&round>=26;
    const has=id=>{
      if(infiniteAll)return true;
      if(cat==='beginner')return id==='healer'||id==='trickster';
      if(cat==='medium')return ['healer','trickster','jester'].includes(id);
      if(cat==='hardmaps'||cat==='impossible')return true;
      return false;
    };
    // O tier define quais especiais existem; Fácil/Normal/Difícil muda a frequência.
    if(has('angel')&&progress>=.42&&index%cadence(19)===7)return'angel';
    if(has('demon')&&progress>=.50&&index%cadence(21)===11)return'demon';
    if(has('jester')&&progress>=.46&&index%cadence(18)===9)return'jester';
    if(has('healer')&&progress>=.34&&index%cadence(16)===4)return'healer';
    if(has('trickster')&&progress>=.43&&index%cadence(17)===6)return'trickster';
    return null;
  }

  function enemyKind(round,index){
    if(isRogue()){
      const stage=state.rogue.stage;
      if(stage>=3&&index%10===4)return 'camoArmored';
      if(stage>=2&&index%6===3)return 'armored';
      if(stage>=2&&round>=4&&index%13===5)return 'healer';
      if(stage>=1&&round>=2&&index%7===2)return 'camo';
      if(stage>=1&&index%11===6)return 'regen';
      return round>=2&&index%6===1?'fast':'normal';
    }
    if(scenario===Fieldwork.intro){
      if(round>=5&&index%9===0)return 'armored';
      if(round>=3&&index%5===2)return 'fast';
      return 'normal';
    }
    if(scenario?.weekKey){
      const laneIndex=Math.floor(index/2);
      if(round>=8&&(laneIndex===2||round>=11&&laneIndex===9))return 'camo';
      if(round>=5&&laneIndex%7===4)return round>=10&&laneIndex===4?'heavyArmored':'armored';
      if(round>=3&&laneIndex%7===6)return scenario.hazard;
      return 'normal';
    }
    const identityKind=mapWaveRule(round,index).kind;
    if(identityKind)return identityKind;
    const special=specialEnemyKind(round,index);
    if(special)return special;
    const armorAllowed=state.difficulty!=='easy'||(isInfinite()&&round>=20); // No Infinito até o Fácil recebe blindagem mais tarde.
    const offset=state.difficulty==='easy'?1:state.difficulty==='hard'?-1:0;
    const armoredStart=Math.max(2,4+offset),camoStart=Math.max(3,6+offset);
    const heavyStart=Math.max(6,9+offset),camoArmoredStart=Math.max(9,12+offset);
    const regenStart=Math.max(3,5+offset),fastStart=Math.max(2,3+offset);
    const finalRound=!isInfinite()&&round===matchRounds();
    const armoredMod=Math.max(4,7-Math.floor(round/8)),camoMod=Math.max(5,9-Math.floor(round/8));
    const heavyMod=11,camoArmoredMod=17;
    const regenMod=Math.max(6,9-Math.floor(round/10)),fastMod=Math.max(5,7-Math.floor(round/10));

    if(armorAllowed&&round>=camoArmoredStart&&index%camoArmoredMod===0)return'camoArmored';
    if(armorAllowed&&round>=heavyStart&&index%heavyMod===0)return'heavyArmored';
    if(armorAllowed&&round>=armoredStart&&(index%armoredMod===0||finalRound&&index%4===0))return'armored';
    if(round>=camoStart&&(index%camoMod===camoMod-1||finalRound&&index%5===2))return'camo';
    if(round>=regenStart&&index%regenMod===3)return'regen';
    if(round>=fastStart&&index%fastMod===2)return'fast';
    return'normal';
  }

  const BOSS_NAMES={
    grove:$t('Dirigível do Bosque'),meadow:$t('Dirigível do Prado'),creek:$t('Dirigível do Riacho'),ridge:$t('Dirigível da Neblina'),garden:$t('Dirigível das Lanternas'),toll:$t('Dirigível do Pedágio'),
    harbor:$t('Dirigível do Porto'),canyon:$t('Dirigível do Desfiladeiro'),ruins:$t('Dirigível Ancestral'),factory:$t('Dirigível Mecânico'),fork:$t('Dirigível Gêmeo'),storm:$t('Dirigível da Tempestade'),blind:$t('Dirigível das Sombras'),church:$t('Dirigível do Sino Partido')
  };

  function strongestRegularDurability(round,totalRounds){
    const eliteBase=waveHp(round,totalRounds)*1.45;
    // Em Normal/Difícil, o Blindado Pesado elite é o inimigo regular com maior vida total
    // (blindagem + balão interno). No Fácil, o elite normal é o teto.
    return state.difficulty==='easy'?eliteBase:eliteBase*(2.30+1.05);
  }

  function makeMiniBoss(round){
    const map=currentMap(),diff=currentDifficulty(),strongest=strongestRegularDurability(round);
    const hp=Number((strongest*30).toFixed(1));
    const speed=(50+round*3.15)*map.speedMultiplier*diff.speed*.62;
    const reward=Math.round((45+round*5)*map.rewardMultiplier*diff.waveReward);
    return{at:0,round,kind:'boss',miniBoss:true,armored:false,camo:false,name:$t('Mini Dirigível'),hp,maxHp:hp,elite:false,speed,reward,regenPause:0,d:0,slowTimer:0,color:'#f29b54',bossScale:30,strongestHp:strongest};
  }

  function makeBoss(round){
    const map=currentMap(),diff=currentDifficulty();
    const strongest=strongestRegularDurability(round);
    const hp=scenario?.bossHp??Number((strongest*75).toFixed(1));
    const pace=scenario?(scenario.bossPace??(scenario.weekKey ? .42 : .63)):.44*.55;
    const speed=(50+round*3.15)*map.speedMultiplier*diff.speed*pace;
    // Recompensa própria para não transformar o boss em uma fonte absurda de salmões.
    const reward=Math.round((90+round*8)*map.rewardMultiplier*diff.waveReward);
    return{at:0,round,kind:'boss',armored:false,camo:false,name:scenario===Fieldwork.intro?$t('Mini Dirigível'):BOSS_NAMES[state.map]||$t('Chefão'),
      hp,maxHp:hp,elite:false,speed,reward,regenPause:0,d:0,slowTimer:0,color:'#ffb347',bossScale:75,strongestHp:strongest};
  }

  function makeCampaignColossus(round,final=false){
    const def=Expansion.encounter(round,final);if(!def)return null;
    const boss=makeMiniBoss(round);boss.colossus=def.id;boss.colossusTime=0;boss.name=$t(def.name);boss.color=def.color;
    boss.hp=boss.maxHp=Number((strongestRegularDurability(round,matchRounds())*def.scale*(final?1.15:1)).toFixed(1));
    boss.speed=(50+round*2.2)*currentMap().speedMultiplier*currentDifficulty().speed*def.pace;
    boss.miniBoss=!final;boss.bossScale=def.scale;boss.reward=Math.round((90+round*6)*currentDifficulty().waveReward);return boss;
  }

  function makeDailyBoss(round){
    const format=eventRules(),map=isTraining()?EVENT_ARENA_MAP:currentMap(),diff=currentDifficulty();
    const encounter=Math.max(1,Math.min(format.bossRounds.length,format.bossRounds.indexOf(round)+1||Math.round(round/20)));
    const referenceRound=format.legacy?round:format.rounds,strongest=strongestRegularDurability(referenceRound,format.rounds);
    const players=eventPlayerCount(state.matchPlayers),teamScale=eventTeamScale(players);
    const lifeFraction=format.legacy?1:format.hpFractions[encounter-1];
    const bossScale=format.legacy?[0,120,185,275][encounter]:275*lifeFraction,variantScale=format.multiplier;
    const eclipse=state.eventBossId==='eclipse',normalHp=Number((strongest*bossScale*teamScale*(eclipse?1.25:1)).toFixed(1)),hp=normalHp*variantScale,shieldMax=eclipse?0:Number((normalHp*(.12+encounter*.025)).toFixed(1))*variantScale;
    const speed=(50+round*2.2)*map.speedMultiplier*diff.speed*.22,reward=Math.round((220+encounter*180)*map.rewardMultiplier*diff.waveReward);
    return{at:0,round,kind:'boss',eventBoss:true,raidBoss:eclipse?'eclipse':'spine',encounter,armored:false,camo:false,name:eclipse?'Eclipse Devorador':$t('Almirante Espinha'),auraRadius:150,auraWarning:eclipse?3:0,healedTotal:0,
      hp,maxHp:hp,elite:false,speed,reward,regenPause:0,d:0,slowTimer:0,color:'#55c7c2',bossScale,strongestHp:strongest,lifeFraction,
      bossPhase:1,bossShieldHp:shieldMax,bossShieldMax:shieldMax,blockedFxTimer:0};
  }

  // Em mapas com duas rotas paralelas (map.paths.length===2): as 2 primeiras rodadas usam
  // só a rota 0, as 2 seguintes só a rota 1, e a partir da rodada 5 os balões se dividem
  // entre as duas rotas (intercalando por índice). Mapas de rota única sempre retornam 0.
  function pickEnemyPath(round,index){
    const map=currentMap();
    if(!map.paths||map.paths.length<2)return 0;
    const identityPath=mapWaveRule(round,index).path;
    if(Number.isInteger(identityPath))return identityPath;
    if(round<=2)return 0;
    if(round<=4)return 1;
    return index%2;
  }

  function makeEnemy(round,index,trainingKind=null){
    const map=currentMap(),diff=currentDifficulty(),kind=trainingKind==='elite'?'normal':trainingKind||enemyKind(round,index);
    const eliteMod=Math.max(5,8-Math.floor(round/6)),elite=trainingKind?trainingKind==='elite':scenario!==Fieldwork.intro&&index%eliteMod===0&&round>2;
    // Sem multiplicador de mapa/dificuldade nem variação por índice: a cor da camada
    // (Vermelho..Preto) precisa significar sempre a mesma quantidade de tiros.
    const base=waveHp(round)*(elite?1.45:1);
    const roundSpeed=isRogue()?state.rogue.stage*2+round:isInfinite()?Math.min(round,45):round;
    const endlessSpeed=isInfinite()?1+Math.min(.75,Math.max(0,round-20)*.012):1;
    const baseSpeed=(54+roundSpeed*3.35+(index%5)*2.2)*map.speedMultiplier*diff.speed*endlessSpeed*(scenario?.weekKey ? .90 : 1)*marketModifiers(round).speed*(isRogue()&&state.rogue.variant==='extreme'?1.08:1);
    const colors=['#ff7180','#f3bf67','#70caea','#4bd6a0','#c9adff'];
    const color=colors[index%colors.length];

    if(kind==='healer'){
      const hp=Number((base*1.16).toFixed(1)),reward=popReward(hp,{elite,special:true});
      return{at:index*.36,round,kind,armored:false,camo:false,hp,maxHp:hp,elite,speed:baseSpeed*.92,reward,d:0,slowTimer:0,color:SPECIAL_ENEMY_INFO.healer.color,specialTimer:.35+(index%4)*.12,healRadius:76};
    }
    if(kind==='trickster'){
      const hp=Number((base*.92).toFixed(1)),reward=popReward(hp,{elite,special:true});
      return{at:index*.36,round,kind,armored:false,camo:false,hp,maxHp:hp,elite,speed:baseSpeed*1.03,reward,d:0,slowTimer:0,color:SPECIAL_ENEMY_INFO.trickster.color,specialTimer:2.4+(index%3)*.7,stunRadius:108};
    }
    if(kind==='jester'){
      return{at:index*.36,round,kind,armored:false,camo:false,hp:1,maxHp:1,elite:false,speed:baseSpeed*1.16,reward:1,d:0,slowTimer:0,color:SPECIAL_ENEMY_INFO.jester.color,moneyPenaltyCap:500};
    }
    if(kind==='angel'){
      const hp=Number((base*1.12).toFixed(1)),reward=popReward(hp,{elite,special:true});
      return{at:index*.36,round,kind,armored:false,camo:false,hp,maxHp:hp,elite,speed:baseSpeed*.90,reward,d:0,slowTimer:0,color:SPECIAL_ENEMY_INFO.angel.color,specialTimer:2.1+(index%3)*.5,shieldRadius:88};
    }
    if(kind==='demon'){
      const hp=Number((base*1.48).toFixed(1)),reward=popReward(hp,{elite,special:true});
      return{at:index*.36,round,kind,armored:false,camo:false,hp,maxHp:hp,baseMaxHp:hp,demonMaxHp:Number((hp*2).toFixed(1)),elite,speed:baseSpeed*.94,reward,d:0,slowTimer:0,color:SPECIAL_ENEMY_INFO.demon.color,specialTimer:1.7+(index%3)*.4,drainRadius:78};
    }

    if(kind==='camoArmored'){
      const armorHp=Number((base*1.30).toFixed(1)),innerHp=Number((base*.90).toFixed(1));
      const armorReward=popReward(armorHp,{elite,armored:true,camo:true}),reward=popReward(innerHp,{elite,camo:true});
      return{at:index*.36,round,kind,armored:true,camo:true,revealed:false,hp:armorHp,maxHp:armorHp,armorHp,armorMax:armorHp,innerHp,elite,speed:baseSpeed*.9,reward,armorReward,d:0,slowTimer:0,color:'#5c7a63',innerColor:'#547b59'};
    }
    if(kind==='heavyArmored'){
      const armorHp=Number((base*2.3).toFixed(1)),innerHp=Number((base*1.05).toFixed(1));
      const armorReward=popReward(armorHp,{elite,armored:true,heavy:true}),reward=popReward(innerHp,{elite,heavy:true});
      return{at:index*.36,round,kind,armored:true,camo:false,hp:armorHp,maxHp:armorHp,armorHp,armorMax:armorHp,innerHp,elite,speed:baseSpeed*.82,reward,armorReward,d:0,slowTimer:0,color:'#4a525c',innerColor:color};
    }
    if(kind==='armored'){
      const armorHp=Number((base*1.45).toFixed(1)),innerHp=Number((base*.92).toFixed(1));
      const armorReward=popReward(armorHp,{elite,armored:true}),reward=popReward(innerHp,{elite});
      return{at:index*.36,round,kind,armored:true,camo:false,hp:armorHp,maxHp:armorHp,armorHp,armorMax:armorHp,innerHp,elite,speed:baseSpeed,reward,armorReward,d:0,slowTimer:0,color:'#9ba4b4',innerColor:color};
    }
    if(kind==='fast'){
      const hp=Number((base*.55).toFixed(1)),reward=popReward(hp,{elite,fast:true});
      return{at:index*.36,round,kind,armored:false,camo:false,hp,maxHp:hp,elite,speed:baseSpeed*1.85,reward,d:0,slowTimer:0,color:'#ffe066'};
    }
    if(kind==='regen'){
      const hp=Number((base*1.05).toFixed(1)),reward=popReward(hp,{elite,regen:true});
      return{at:index*.36,round,kind,armored:false,camo:false,hp,maxHp:hp,elite,speed:baseSpeed,reward,regenPause:0,d:0,slowTimer:0,color:'#5fd88a'};
    }
    const hp=Number((base*(kind==='camo'?.92:1)).toFixed(1));
    const reward=popReward(hp,{elite,camo:kind==='camo'});
    return{at:index*.36,round,kind,armored:false,camo:kind==='camo',revealed:false,hp,maxHp:hp,elite,speed:baseSpeed,reward,d:0,slowTimer:0,color:kind==='camo'?'#547b59':color};
  }

  const trainingEnemy=$('#training-enemy'),trainingPack=$('#training-pack');
  const trainingTargets={normal:$t('Balão comum'),...waveKindLabels,elite:'⭐ Elite',miniBoss:$t('Mini Dirigível'),campaignBoss:$t('Chefão da campanha'),spine:'🦈 Almirante Espinha',eclipse:'🌑 Eclipse Devorador'};
  trainingEnemy.innerHTML=Object.entries(trainingTargets).map(([id,name])=>`<option value="${id}">${name}</option>`).join('');
  function syncTrainingPack(){
    const raid=Object.hasOwn(EventRules.bosses,trainingEnemy.value);
    const boss=raid||['miniBoss','campaignBoss'].includes(trainingEnemy.value);
    const options=raid?[[20,$t('Invasão 20')],[40,$t('Invasão 40')],[60,$t('Invasão 60')]]:[[1,$t('1 alvo')],...(boss?[]:[[10,$t('10 alvos')]])];
    const previous=trainingPack.value;
    trainingPack.replaceChildren(...options.map(([value,label])=>new Option(label,value)));
    if(options.some(([value])=>String(value)===previous))trainingPack.value=previous;
  }
  trainingEnemy.onchange=syncTrainingPack;syncTrainingPack();
  function renderTrainingLobby(){
    $('#training-enter').disabled=roomBusy();
    $('#training-room-note').textContent=roomBusy()?$t('Saia da sala cooperativa para entrar no treino.'):'';
  }
  const trainingMap=$('#training-map');
  trainingMap.innerHTML=Object.entries(maps).map(([id,map])=>`<option value="${id}">${map.name}</option>`).join('');
  $('#training-enter').onclick=()=>{
    if(roomBusy())return;
    const map=trainingMap.value;loadSelection(map,'normal','training');setScreen('game');
  };
  function clearTrainingTargets(){
    state.enemies=[];state.spawn=[];state.shots=[];state.shadowBloons=[];state.airstrikes=[];state.bombs=[];
    state.waveActive=false;state.lives=currentMap().lives+currentDifficulty().extraLives;
    for(const tower of state.towers)tower.eclipseStunned=false;
    playMusicTheme(state.map);updateStats();
  }
  $('#training-clear').onclick=()=>{if(isTraining()){clearTrainingTargets();setMsg($t('Alvos limpos. Sua defesa continua no mapa.'));}};
  function startTrainingTargets(){
    if(state.waveActive||state.paused)return;
    const kind=trainingEnemy.value,count=Number(trainingPack.value),round=Math.min(12,matchRounds());
    if(!Object.hasOwn(trainingTargets,kind))return;
    state.wave++;state.waveActive=true;
    if(Object.hasOwn(EventRules.bosses,kind)){
      state.eventBossId=kind;state.eventVariant='normal';
      state.spawn=[{...makeDailyBoss(count),path:0}];
    }else if(kind==='miniBoss'||kind==='campaignBoss'){
      const boss=kind==='miniBoss'?makeMiniBoss(15):makeBoss(matchRounds());
      state.spawn=[{...boss,path:0}];
    }else{
      state.spawn=Array.from({length:count},(_,i)=>({...makeEnemy(round,i,kind),path:pickEnemyPath(round,i)}));
    }
    setMsg($T`🧪 Alvos de treino: ${trainingTargets[kind]}.`);updateStats();
  }
  function startWave(){
    if(isRogue()){
      if(state.rogue.awaiting){openRogueStage();return;}
      if(state.rogue.reserve.length){setMsg($t('Reposicione sua equipe da reserva antes de iniciar.'));return;}
      if(state.rogue.pendingCards&&rogueCardCandidates().length){openRogueDraft();return;}
    }
    if(!modeUnlocked(state.mode))return;
    if(isTraining()){startTrainingTargets();return;}
    if(scenario&&state.waveActive){setMsg($t('Aguarde o fim da rodada atual.'));return;}
    if(state.connectionPaused||lan?.recovering){setMsg('Aguarde a equipe reconectar para continuar.');return;}
    if(requestLanAction('startWave')){setMsg($t('🐾 Rodada solicitada ao anfitrião.'));return;}
    const map=currentMap(),diff=currentDifficulty(),totalRounds=matchRounds(),endless=isInfinite();
    if(state.lives<=0){reset();return;}
    if(!endless&&state.completed){setMsg($T`${map.name} já foi concluído. Reinicie ou escolha outra dificuldade.`);return;}
    if(!endless&&state.wave>=totalRounds){setMsg($t('A rodada final já foi chamada. Termine os inimigos restantes.'));return;}
    const overlapping=state.enemies.length||state.spawn.length;
    if(captureCheckpoint())saveProfile(false);
    if(leaksByRound.size){
      // Uma rodada só pode acumular mais perdas enquanto ainda tem inimigos no campo ou na fila.
      const pendingRounds=new Set([...state.enemies,...state.spawn].map(e=>e.round));
      for(const round of leaksByRound.keys())if(!pendingRounds.has(round))leaksByRound.delete(round);
    }
    state.wave++;state.waveActive=true;notifyMatchTutorialAction('waveStarted');
    const final=!endless&&state.wave===totalRounds,raidBossRound=isBossEvent()&&eventRules().bossRounds.includes(state.wave),count=waveEnemyCount(state.wave);
    const newcomers=Array.from({length:count},(_,i)=>{
      const e=makeEnemy(state.wave,i);
      if(isRogue()){e.at=i*.23;e.rogueLayers=e.innerHp||e.maxHp;}
      e.path=pickEnemyPath(state.wave,i);
      const at=mapWaveRule(state.wave,i).at;if(Number.isFinite(at))e.at=at;
      return e;
    });
    let boss=null,miniBoss=null;
    if(expandedCampaign()&&!final&&Expansion.encounter(state.wave)){
      miniBoss=makeCampaignColossus(state.wave);miniBoss.path=(Math.floor(state.wave/10)-2)%pathsList.length;miniBoss.at=(newcomers.at(-1)?.at||0)+1.7;newcomers.push(miniBoss);
    }else if(!expandedCampaign()&&!endless&&!isBossEvent()&&!final&&state.wave===15&&state.difficulty!=='easy'){
      miniBoss=makeMiniBoss(state.wave);miniBoss.path=0;miniBoss.at=(newcomers.length?newcomers[newcomers.length-1].at:0)+1.7;newcomers.push(miniBoss);
    }
    if(raidBossRound||final){
      boss=raidBossRound?makeDailyBoss(state.wave):expandedCampaign()?makeCampaignColossus(state.wave,true):makeBoss(state.wave);
      if(isRogue()){
        const stage=state.rogue.stage;boss.hp=boss.maxHp=[80,180,220,900][stage]*(state.rogue.variant==='extreme'?1.5:1);
        boss.speed=38*(1+stage*.13)*(state.rogue.variant==='extreme'?1.08:1);boss.reward=120+stage*70;boss.name=$t('Guardião da Travessia')+' '+(stage+1);boss.bossScale=0;
      }
      boss.path=0;
      boss.at=(newcomers.length?newcomers[newcomers.length-1].at:0)+2.6;
      newcomers.push(boss);
      playMusicTheme('bossFight');
    }
    state.spawn.push(...newcomers);
    state.pendingClearCash+=relicIncome(Math.round((24+state.wave*5)*diff.waveReward*earlyWaveEconomyMultiplier(state.wave)),state.wave);
    if(!scenario)state.pendingWaveXp+=Math.round((7+state.wave*.85)*diff.xpMultiplier);
    const armored=newcomers.filter(e=>e.armored).length,camo=newcomers.filter(e=>e.camo).length;
    const fast=newcomers.filter(e=>e.kind==='fast').length,regen=newcomers.filter(e=>e.kind==='regen').length;
    const specialCounts=Object.fromEntries(Object.keys(SPECIAL_ENEMY_INFO).map(k=>[k,newcomers.filter(e=>e.kind===k).length]));
    const extra=[fast?$T`${fast} rápido(s)`:'',regen?$T`${regen} regenerador(es)`:'',...Object.entries(specialCounts).filter(([,n])=>n).map(([k,n])=>`${SPECIAL_ENEMY_INFO[k].icon} ${n} ${SPECIAL_ENEMY_INFO[k].name}`)].filter(Boolean).join(' • ');
    const roundLabel=endless?`${state.wave}/∞`:`${state.wave}/${totalRounds}`;
    const milestone=endless&&state.wave%10===0?$T` 🪙 MARCO: conclua a rodada ${state.wave} para receber +${infiniteMilestoneReward(state.wave)} moedas permanentes.`:'';
    const bossNotice=final&&isRogue()?' '+boss.name+' · '+boss.hp.toFixed(0)+' HP.':final&&scenario?' '+$t(scenario.weekKey?'Dirigível na última rodada.':'Mini Dirigível na última rodada.'):raidBossRound
      ?' '+(boss.raidBoss==='eclipse'?'🌑':'🦈')+' INVASÃO '+boss.encounter+'/3! '+boss.name+' chegou com '+boss.hp.toFixed(0)+' HP. '+(boss.raidBoss==='eclipse'?'Retire a categoria marcada da aura após o aviso de 3s!':'Rompa os quatro escudos especializados.')
      :boss?.colossus?' '+boss.name+' · '+boss.hp.toFixed(0)+' HP.':final?$T` RODADA FINAL! 👑 ${boss.name} chegou com ${boss.hp.toFixed(0)} HP — 75× a vida do inimigo regular mais resistente e anda a 55% da velocidade-base!`:'';
    sfx((final||raidBossRound)?'boss':'wave');setMsg($T`${overlapping?$t('🚀 Rodada chamada antecipadamente! '):' '}${roundLabel}: ${count} alvos • ${armored} blindado(s) • ${camo} camo${extra?' • '+extra:''}.${miniBoss?' '+miniBoss.name+' · '+miniBoss.hp.toFixed(0)+' HP.':''}${bossNotice}${milestone}`);
    updateStats();
  }

  function towerCount(typeId,ownerId=localWalletId()){return state.towers.reduce((sum,t)=>sum+(t.type===typeId&&(!t.owner||t.owner===ownerId)?1:0),0);}

  function availableMysteryCats(){
    if(isRogue()){
      const party=[...state.towers,...state.rogue.reserve];if(party.length>=6)return [];
      const attacks=id=>types[id].damage>0&&!types[id].farm&&!types[id].supportOnly&&id!=='mister';
      const attackers=party.filter(t=>attacks(t.type)).length,supports=party.length-attackers;
      return Object.keys(types).filter(id=>party.filter(t=>t.type===id).length<matchTowerLimit(id)&&(attackers>=2||attacks(id))&&(supports<1||attacks(id))&&(attackers>=3||!types[id].supportOnly));
    }
    return Object.entries(types).filter(([id,cat])=>
      (state.unitPlacedThisMatch||id!=='mister'&&cat.damage>0)&&towerCount(id)<matchTowerLimit(id)
    ).map(([id])=>id);
  }

  function placeTower(x,y){
    if(isRogue()&&state.selected?.startsWith('__reserve:'))return placeRogueReserve(Number(state.selected.split(':')[1]),x,y);
    if(isRogue()&&state.towers.length+state.rogue.reserve.length>=6)return false;
    let typeId=state.selected;
    const mystery=typeId==='__mystery__';
    if(mystery!==isMystery()||!mystery&&!Object.hasOwn(types,typeId))return false;
    if(!mystery){
      const type=types[typeId];
      if(requestLanAction('placeTower',{towerType:typeId,x,y})){cancelPlacement(true);setMsg($T`🐾 Posicionamento de ${type.name} enviado ao anfitrião.`);return true;}
      if(!allowedMatchTower(typeId)){setMsg(scenario?$t('Gatinho fora da equipe desta missão.'):$T`${type.name} libera no nível ${type.unlockLevel}.`);return false;}
      if(scenarioTeamFull()){setMsg($t('Limite de gatinhos em campo atingido.'));return false;}
      const placed=typeId==='litter'?state.towers.filter(t=>t.type==='litter').length:towerCount(typeId);
      if(placed>=matchTowerLimit(typeId)){setMsg($T`🐾 Limite atingido: no máximo ${matchTowerLimit(typeId)} ${type.name} por mapa.`);renderUnlocks();return false;}
    }
    const price=mystery?MYSTERY_BOX_COST:towerPrice(typeId,state.map);
    if(state.money<price){
      const name=mystery?$t('Caixinha Misteriosa'):types[typeId].name;
      setMsg($T`Faltam 🐟 ${price-Math.floor(state.money)} salmões para ${name}.`);return false;
    }
    if(!Number.isFinite(x)||!Number.isFinite(y)||x<0||x>W||y<0||y>H)return false;
    if(distPath(x,y)<43){setMsg($t('Muito perto da estrada. Escolha outro ponto para confirmar.'));return false;}
    if(obstacleAt(x,y,24)){setMsg($t('🌳 Esse obstáculo ocupa o espaço e também bloquearia a visão. Escolha outro ponto.'));return false;}
    if(state.towers.some(t=>Math.hypot(t.x-x,t.y-y)<46)||(state.hero&&Math.hypot(state.hero.x-x,state.hero.y-y)<52)){setMsg($t('Muito perto de outra unidade. Escolha outro ponto.'));return false;}
    if(mystery){
      const pool=availableMysteryCats();
      if(!pool.length){setMsg($t('Todos os gatinhos elegíveis atingiram o limite.'));return false;}
      typeId=pool[Math.floor((isRogue()?Rogue.random(state.rogue):Math.random())*pool.length)];
    }
    const type=types[typeId],limit=matchTowerLimit(typeId);
    state.money-=price;
    const pathTower=['demonking','pilot','dart','sniper','frost','vine','burst','ninja','laser','wizard','electric','celestial','litter'].includes(typeId);
    const tower={id:state.nextTowerId++,x,y,type:typeId,owner:localWalletId(),elevated:Boolean(perchAt(x,y)),cool:0,level:1,angle:0,paths:pathTower?[0,0,0]:undefined,dartMainPath:null,dartLastPath:null,sniperMainPath:null,sniperLastPath:null,planeTimer:0,planeLastWave:state.wave,
      spent:price,damageDealt:0,pops:0,incomeGenerated:0,masteryAbilityCd:0,masteryBuffTimer:0,fearCooldown:typeId==='demonking'?1.4:0};
    state.towers.push(tower);state.masterySession[typeId].used=true;state.unitPlacedThisMatch=true;
    const count=towerCount(typeId);
    state.selectedTower=null;state.selectedHero=false;cancelPlacement(true);
    if(mystery){
      state.pulses.push({x,y,range:46,life:.48,maxLife:.48,color:'#f0c77b'});
      spawnFloatText(x,y-38,'✦ '+type.name,'#ffe6a3');
      setMsg($t('Caixinha revelada')+' · '+type.name+' · '+count+'/'+limit);
      if(captureCheckpoint())saveProfile(false);
    }else setMsg($T`✓ ${type.name} posicionado. ${count}/${limit} deste tipo. Para colocar outro, selecione o gatinho novamente na barra.`);
    notifyMatchTutorialAction('towerPlaced');
    renderUnlocks();updateStats();announceNewSynergies();return true;
  }

  function placeHero(x,y){
    if(scenario||isRandom())return false;
    if(requestLanAction('placeHero',{x,y})){cancelPlacement(true);setMsg($t('🐾 Posicionamento do herói enviado ao anfitrião.'));return true;}
    if(state.hero){setMsg($t('🦸 Só é permitido 1 Herói Gatinho por partida.'));return false;}
    const id=profile.selectedHero||'king',h=HEROES[id]||HEROES.king,price=heroPrice(id,state.map);
    if(state.money<price){setMsg($T`Faltam 🐟 ${price-Math.floor(state.money)} para colocar ${h.name}.`);return false;}
    if(distPath(x,y)<46){setMsg($t('O herói está muito perto da estrada. Escolha outro ponto.'));return false;}
    if(obstacleAt(x,y,27)){setMsg($t('🌳 Esse obstáculo ocupa o espaço do herói. Escolha outro ponto.'));return false;}
    if(state.towers.some(t=>Math.hypot(t.x-x,t.y-y)<52)){setMsg($t('Muito perto de outro gatinho. Escolha outro ponto.'));return false;}
    state.money-=price;
    state.unitPlacedThisMatch=true;
    state.hero={type:id,owner:localWalletId(),x,y,level:1,xp:0,cool:0,skillCd:0,ultimateCd:0,commandTimer:0,ultimateTimer:0,farmBoostWaves:0,damageDealt:0,pops:0,spent:price,priority:id==='warrior'?'strong':'first'};
    cancelPlacement(true);sfx('place');
    setMsg($T`🦸 ${h.name} entrou em campo! Ele sobe do nível 1 ao 10 nesta partida. Habilidade no Nv.5 e Ultimate no Nv.10.`);
    renderHeroHud();updateStats();announceNewSynergies();return true;
  }

  function heroAt(x,y){return state.hero&&Math.hypot(state.hero.x-x,state.hero.y-y)<=32?state.hero:null;}

  function towerAt(x,y){return[...state.towers].reverse().find(t=>{const tier=t.type==='dart'?Math.max(0,...dartPaths(t)):t.type==='sniper'?Math.max(0,...sniperPaths(t)):t.type==='frost'?Math.max(0,...frostPaths(t)):t.type==='vine'?Math.max(0,...vinePaths(t)):t.type==='burst'?Math.max(0,...burstPaths(t)):t.type==='ninja'?Math.max(0,...ninjaPaths(t)):t.type==='laser'?Math.max(0,...laserPaths(t)):t.type==='wizard'?Math.max(0,...wizardPaths(t)):t.type==='electric'?Math.max(0,...electricPaths(t)):t.type==='celestial'?Math.max(0,...celestialPaths(t)):t.type==='litter'?Math.max(0,...litterPaths(t)):Math.max(0,(t.level||1)-1);return Math.hypot(t.x-x,t.y-y)<=24+tier*2;})||null;}

  function upgradeDartPath(pathIndex){
    if(isRogue()&&!rogueCardApplying){openRogueDraft();return;}
    const t=selectedTower();
    if(!t||t.type!=='dart'){setMsg($t('Selecione um Gatinho Dardo para usar os caminhos de upgrade.'));return;}
    if(requestLanAction('upgradePath',{towerId:t.id,path:pathIndex})){setMsg($t('🐾 Upgrade solicitado ao anfitrião.'));return;}
    if(pathIndex<0||pathIndex>=DART_PATHS.length)return;
    const p=dartPaths(t),current=p[pathIndex],lock=dartPathLockReason(t,pathIndex);
    if(lock){setMsg(`🔒 ${DART_PATHS[pathIndex].name}: ${lock}.`);updateUpgradePanel();return;}
    const next=current+1,tier=DART_PATHS[pathIndex].tiers[current];
    const price=upgradePrice(tier.cost);if(state.money<price){setMsg($T`Faltam 🐟 ${price-Math.floor(state.money)} salmões para ${tier.name}.`);return;}
    state.money-=price;t.spent=(t.spent||towerPrice(t.type,state.map))+price;p[pathIndex]=next;t.paths=p;t.dartLastPath=pathIndex;
    if(next===4)t.dartMainPath=pathIndex;
    const st=towerStats(t);
    state.pulses.push({x:t.x,y:t.y,range:48+next*10,life:.55,maxLife:.55,color:DART_PATHS[pathIndex].color});
    spawnFloatText(t.x,t.y-34,`${DART_PATHS[pathIndex].icon} T${next}`,DART_PATHS[pathIndex].color);
    setMsg(`${DART_PATHS[pathIndex].icon} ${DART_PATHS[pathIndex].name} T${next}: ${tier.name}. ${tier.description}`);
    updateUpgradePanel();updateStats();
  }

  function upgradeSniperPath(pathIndex){
    if(isRogue()&&!rogueCardApplying){openRogueDraft();return;}
    const t=selectedTower();
    if(!t||t.type!=='sniper'){setMsg($t('Selecione um Gato Sniper para usar os caminhos de upgrade.'));return;}
    if(requestLanAction('upgradePath',{towerId:t.id,path:pathIndex})){setMsg($t('🐾 Upgrade solicitado ao anfitrião.'));return;}
    if(pathIndex<0||pathIndex>=SNIPER_PATHS.length)return;
    const p=sniperPaths(t),current=p[pathIndex],lock=sniperPathLockReason(t,pathIndex);
    if(lock){setMsg(`🔒 ${SNIPER_PATHS[pathIndex].name}: ${lock}.`);updateUpgradePanel();return;}
    const next=current+1,tier=SNIPER_PATHS[pathIndex].tiers[current];
    const price=upgradePrice(tier.cost);if(state.money<price){setMsg($T`Faltam 🐟 ${price-Math.floor(state.money)} salmões para ${tier.name}.`);return;}
    state.money-=price;t.spent=(t.spent||towerPrice(t.type,state.map))+price;p[pathIndex]=next;t.paths=p;t.sniperLastPath=pathIndex;
    if(next===4)t.sniperMainPath=pathIndex;
    if(pathIndex===2&&next===5){t.planeTimer=0;t.planeLastWave=state.wave;}
    const st=towerStats(t);
    state.pulses.push({x:t.x,y:t.y,range:52+next*12,life:.58,maxLife:.58,color:SNIPER_PATHS[pathIndex].color});
    spawnFloatText(t.x,t.y-34,`${SNIPER_PATHS[pathIndex].icon} T${next}`,SNIPER_PATHS[pathIndex].color);
    setMsg(`${SNIPER_PATHS[pathIndex].icon} ${SNIPER_PATHS[pathIndex].name} T${next}: ${tier.name}. ${tier.description}`);
    updateUpgradePanel();updateStats();
  }

  function upgradeFrostPath(pathIndex){
    if(isRogue()&&!rogueCardApplying){openRogueDraft();return;}
    const t=selectedTower();
    if(!t||t.type!=='frost'){setMsg($t('Selecione um Gato Gelinho para usar os caminhos de upgrade.'));return;}
    if(requestLanAction('upgradePath',{towerId:t.id,path:pathIndex})){setMsg($t('🐾 Upgrade solicitado ao anfitrião.'));return;}
    if(pathIndex<0||pathIndex>=FROST_PATHS.length)return;
    const p=frostPaths(t),current=p[pathIndex],lock=frostPathLockReason(t,pathIndex);
    if(lock){setMsg(`🔒 ${FROST_PATHS[pathIndex].name}: ${lock}.`);updateUpgradePanel();return;}
    const next=current+1,tier=FROST_PATHS[pathIndex].tiers[current];
    const price=upgradePrice(tier.cost);if(state.money<price){setMsg($T`Faltam 🐟 ${price-Math.floor(state.money)} salmões para ${tier.name}.`);return;}
    state.money-=price;t.spent=(t.spent||towerPrice(t.type,state.map))+price;p[pathIndex]=next;t.paths=p;t.frostLastPath=pathIndex;
    if(next===4)t.frostMainPath=pathIndex;
    state.pulses.push({x:t.x,y:t.y,range:48+next*10,life:.55,maxLife:.55,color:FROST_PATHS[pathIndex].color});
    spawnFloatText(t.x,t.y-34,`${FROST_PATHS[pathIndex].icon} T${next}`,FROST_PATHS[pathIndex].color);
    setMsg(`${FROST_PATHS[pathIndex].icon} ${FROST_PATHS[pathIndex].name} T${next}: ${tier.name}. ${tier.description}`);
    updateUpgradePanel();updateStats();
  }

  function upgradeVinePath(pathIndex){
    if(isRogue()&&!rogueCardApplying){openRogueDraft();return;}
    const t=selectedTower();
    if(!t||t.type!=='vine'){setMsg($t('Selecione um Gato Cipó para usar os caminhos de upgrade.'));return;}
    if(requestLanAction('upgradePath',{towerId:t.id,path:pathIndex})){setMsg($t('🐾 Upgrade solicitado ao anfitrião.'));return;}
    if(pathIndex<0||pathIndex>=VINE_PATHS.length)return;
    const p=vinePaths(t),current=p[pathIndex],lock=vinePathLockReason(t,pathIndex);
    if(lock){setMsg(`🔒 ${VINE_PATHS[pathIndex].name}: ${lock}.`);updateUpgradePanel();return;}
    const next=current+1,tier=VINE_PATHS[pathIndex].tiers[current];
    const price=upgradePrice(tier.cost);if(state.money<price){setMsg($T`Faltam 🐟 ${price-Math.floor(state.money)} salmões para ${tier.name}.`);return;}
    state.money-=price;t.spent=(t.spent||towerPrice(t.type,state.map))+price;p[pathIndex]=next;t.paths=p;t.vineLastPath=pathIndex;
    if(next===4)t.vineMainPath=pathIndex;
    state.pulses.push({x:t.x,y:t.y,range:48+next*10,life:.55,maxLife:.55,color:VINE_PATHS[pathIndex].color});
    spawnFloatText(t.x,t.y-34,`${VINE_PATHS[pathIndex].icon} T${next}`,VINE_PATHS[pathIndex].color);
    setMsg(`${VINE_PATHS[pathIndex].icon} ${VINE_PATHS[pathIndex].name} T${next}: ${tier.name}. ${tier.description}`);
    updateUpgradePanel();updateStats();
  }

  function upgradeBurstPath(pathIndex){
    if(isRogue()&&!rogueCardApplying){openRogueDraft();return;}
    const t=selectedTower();
    if(!t||t.type!=='burst'){setMsg($t('Selecione um Gato Bombinha para usar os caminhos de upgrade.'));return;}
    if(requestLanAction('upgradePath',{towerId:t.id,path:pathIndex})){setMsg($t('🐾 Upgrade solicitado ao anfitrião.'));return;}
    if(pathIndex<0||pathIndex>=BURST_PATHS.length)return;
    const p=burstPaths(t),current=p[pathIndex],lock=burstPathLockReason(t,pathIndex);
    if(lock){setMsg(`🔒 ${BURST_PATHS[pathIndex].name}: ${lock}.`);updateUpgradePanel();return;}
    const next=current+1,tier=BURST_PATHS[pathIndex].tiers[current];
    const price=upgradePrice(tier.cost);if(state.money<price){setMsg($T`Faltam 🐟 ${price-Math.floor(state.money)} salmões para ${tier.name}.`);return;}
    state.money-=price;t.spent=(t.spent||towerPrice(t.type,state.map))+price;p[pathIndex]=next;t.paths=p;t.burstLastPath=pathIndex;
    if(next===4)t.burstMainPath=pathIndex;
    const st=towerStats(t);
    state.pulses.push({x:t.x,y:t.y,range:48+next*10,life:.55,maxLife:.55,color:BURST_PATHS[pathIndex].color});
    spawnFloatText(t.x,t.y-34,`${BURST_PATHS[pathIndex].icon} T${next}`,BURST_PATHS[pathIndex].color);
    setMsg(`${BURST_PATHS[pathIndex].icon} ${BURST_PATHS[pathIndex].name} T${next}: ${tier.name}. ${tier.description}`);
    updateUpgradePanel();updateStats();
  }

  function upgradeNinjaPath(pathIndex){
    if(isRogue()&&!rogueCardApplying){openRogueDraft();return;}
    const t=selectedTower();
    if(!t||t.type!=='ninja'){setMsg($t('Selecione um Gato Ninja para usar os caminhos de upgrade.'));return;}
    if(requestLanAction('upgradePath',{towerId:t.id,path:pathIndex})){setMsg($t('🐾 Upgrade solicitado ao anfitrião.'));return;}
    if(pathIndex<0||pathIndex>=NINJA_PATHS.length)return;
    const p=ninjaPaths(t),current=p[pathIndex],lock=ninjaPathLockReason(t,pathIndex);
    if(lock){setMsg(`🔒 ${NINJA_PATHS[pathIndex].name}: ${lock}.`);updateUpgradePanel();return;}
    const next=current+1,tier=NINJA_PATHS[pathIndex].tiers[current];
    const price=upgradePrice(tier.cost);if(state.money<price){setMsg($T`Faltam 🐟 ${price-Math.floor(state.money)} salmões para ${tier.name}.`);return;}
    state.money-=price;t.spent=(t.spent||towerPrice(t.type,state.map))+price;p[pathIndex]=next;t.paths=p;t.ninjaLastPath=pathIndex;
    if(next===4)t.ninjaMainPath=pathIndex;
    const st=towerStats(t);
    state.pulses.push({x:t.x,y:t.y,range:48+next*10,life:.55,maxLife:.55,color:NINJA_PATHS[pathIndex].color});
    spawnFloatText(t.x,t.y-34,`${NINJA_PATHS[pathIndex].icon} T${next}`,NINJA_PATHS[pathIndex].color);
    setMsg(`${NINJA_PATHS[pathIndex].icon} ${NINJA_PATHS[pathIndex].name} T${next}: ${tier.name}. ${tier.description}`);
    updateUpgradePanel();updateStats();
  }

  function upgradeLaserPath(pathIndex){
    if(isRogue()&&!rogueCardApplying){openRogueDraft();return;}
    const t=selectedTower();
    if(!t||t.type!=='laser'){setMsg($t('Selecione um Gato Laser para usar os caminhos de upgrade.'));return;}
    if(requestLanAction('upgradePath',{towerId:t.id,path:pathIndex})){setMsg($t('🐾 Upgrade solicitado ao anfitrião.'));return;}
    if(pathIndex<0||pathIndex>=LASER_PATHS.length)return;
    const p=laserPaths(t),current=p[pathIndex],lock=laserPathLockReason(t,pathIndex);
    if(lock){setMsg(`🔒 ${LASER_PATHS[pathIndex].name}: ${lock}.`);updateUpgradePanel();return;}
    const next=current+1,tier=LASER_PATHS[pathIndex].tiers[current];
    const price=upgradePrice(tier.cost);if(state.money<price){setMsg($T`Faltam 🐟 ${price-Math.floor(state.money)} salmões para ${tier.name}.`);return;}
    state.money-=price;t.spent=(t.spent||towerPrice(t.type,state.map))+price;p[pathIndex]=next;t.paths=p;t.laserLastPath=pathIndex;
    if(next===4)t.laserMainPath=pathIndex;
    const st=towerStats(t);
    state.pulses.push({x:t.x,y:t.y,range:48+next*10,life:.55,maxLife:.55,color:LASER_PATHS[pathIndex].color});
    spawnFloatText(t.x,t.y-34,`${LASER_PATHS[pathIndex].icon} T${next}`,LASER_PATHS[pathIndex].color);
    setMsg(`${LASER_PATHS[pathIndex].icon} ${LASER_PATHS[pathIndex].name} T${next}: ${tier.name}. ${tier.description}`);
    updateUpgradePanel();updateStats();
  }

  function upgradeWizardPath(pathIndex){
    if(isRogue()&&!rogueCardApplying){openRogueDraft();return;}
    const t=selectedTower();
    if(!t||t.type!=='wizard'){setMsg($t('Selecione um Gato Mago para usar os caminhos de upgrade.'));return;}
    if(requestLanAction('upgradePath',{towerId:t.id,path:pathIndex})){setMsg($t('🐾 Upgrade solicitado ao anfitrião.'));return;}
    if(pathIndex<0||pathIndex>=WIZARD_PATHS.length)return;
    const p=wizardPaths(t),current=p[pathIndex],lock=wizardPathLockReason(t,pathIndex);
    if(lock){setMsg(`🔒 ${WIZARD_PATHS[pathIndex].name}: ${lock}.`);updateUpgradePanel();return;}
    const next=current+1,tier=WIZARD_PATHS[pathIndex].tiers[current];
    const price=upgradePrice(tier.cost);if(state.money<price){setMsg($T`Faltam 🐟 ${price-Math.floor(state.money)} salmões para ${tier.name}.`);return;}
    state.money-=price;t.spent=(t.spent||towerPrice(t.type,state.map))+price;p[pathIndex]=next;t.paths=p;t.wizardLastPath=pathIndex;
    if(next===4)t.wizardMainPath=pathIndex;
    const st=towerStats(t);
    state.pulses.push({x:t.x,y:t.y,range:48+next*10,life:.55,maxLife:.55,color:WIZARD_PATHS[pathIndex].color});
    spawnFloatText(t.x,t.y-34,`${WIZARD_PATHS[pathIndex].icon} T${next}`,WIZARD_PATHS[pathIndex].color);
    setMsg(`${WIZARD_PATHS[pathIndex].icon} ${WIZARD_PATHS[pathIndex].name} T${next}: ${tier.name}. ${tier.description}`);
    updateUpgradePanel();updateStats();
  }

  function upgradeElectricPath(pathIndex){
    if(isRogue()&&!rogueCardApplying){openRogueDraft();return;}
    const t=selectedTower();
    if(!t||t.type!=='electric'){setMsg($t('Selecione um Gato Volts para usar os caminhos de upgrade.'));return;}
    if(requestLanAction('upgradePath',{towerId:t.id,path:pathIndex})){setMsg($t('🐾 Upgrade solicitado ao anfitrião.'));return;}
    if(pathIndex<0||pathIndex>=ELECTRIC_PATHS.length)return;
    const p=electricPaths(t),current=p[pathIndex],lock=electricPathLockReason(t,pathIndex);
    if(lock){setMsg(`🔒 ${ELECTRIC_PATHS[pathIndex].name}: ${lock}.`);updateUpgradePanel();return;}
    const next=current+1,tier=ELECTRIC_PATHS[pathIndex].tiers[current];
    const price=upgradePrice(tier.cost);if(state.money<price){setMsg($T`Faltam 🐟 ${price-Math.floor(state.money)} salmões para ${tier.name}.`);return;}
    state.money-=price;t.spent=(t.spent||towerPrice(t.type,state.map))+price;p[pathIndex]=next;t.paths=p;t.electricLastPath=pathIndex;
    if(next===4)t.electricMainPath=pathIndex;
    const st=towerStats(t);
    state.pulses.push({x:t.x,y:t.y,range:48+next*10,life:.55,maxLife:.55,color:ELECTRIC_PATHS[pathIndex].color});
    spawnFloatText(t.x,t.y-34,`${ELECTRIC_PATHS[pathIndex].icon} T${next}`,ELECTRIC_PATHS[pathIndex].color);
    setMsg(`${ELECTRIC_PATHS[pathIndex].icon} ${ELECTRIC_PATHS[pathIndex].name} T${next}: ${tier.name}. ${tier.description}`);
    updateUpgradePanel();updateStats();
  }

  function upgradeCelestialPath(pathIndex){
    if(isRogue()&&!rogueCardApplying){openRogueDraft();return;}
    const t=selectedTower();
    if(!t||t.type!=='celestial'){setMsg($t('Selecione um Gato Celestial para usar os caminhos de upgrade.'));return;}
    if(requestLanAction('upgradePath',{towerId:t.id,path:pathIndex})){setMsg($t('🐾 Upgrade solicitado ao anfitrião.'));return;}
    if(pathIndex<0||pathIndex>=CELESTIAL_PATHS.length)return;
    const p=celestialPaths(t),current=p[pathIndex],lock=celestialPathLockReason(t,pathIndex);
    if(lock){setMsg(`🔒 ${CELESTIAL_PATHS[pathIndex].name}: ${lock}.`);updateUpgradePanel();return;}
    const next=current+1,tier=CELESTIAL_PATHS[pathIndex].tiers[current],price=upgradePrice(tier.cost);
    if(state.money<price){setMsg($T`Faltam 🐟 ${price-Math.floor(state.money)} salmões para ${tier.name}.`);return;}
    state.money-=price;t.spent=(t.spent||towerPrice(t.type,state.map))+price;p[pathIndex]=next;t.paths=p;t.celestialLastPath=pathIndex;
    if(next===4)t.celestialMainPath=pathIndex;
    const st=towerStats(t);state.pulses.push({x:t.x,y:t.y,range:48+next*10,life:.55,maxLife:.55,color:CELESTIAL_PATHS[pathIndex].color});
    spawnFloatText(t.x,t.y-34,`${CELESTIAL_PATHS[pathIndex].icon} T${next}`,CELESTIAL_PATHS[pathIndex].color);
    setMsg(`${CELESTIAL_PATHS[pathIndex].icon} ${CELESTIAL_PATHS[pathIndex].name} T${next}: ${tier.name}. ${tier.description}${next%2===0?' 🛸 +1 drone!':''}`);
    updateUpgradePanel();updateStats();
  }

  function upgradeLitterPath(pathIndex){
    if(isRogue()&&!rogueCardApplying){openRogueDraft();return;}
    const t=selectedTower();if(!t||t.type!=='litter'){setMsg($t('Selecione a Caixinha de Areia para usar os caminhos de suporte.'));return;}
    if(requestLanAction('upgradePath',{towerId:t.id,path:pathIndex})){setMsg($t('🐾 Upgrade de suporte solicitado ao anfitrião.'));return;}
    if(pathIndex<0||pathIndex>=LITTER_PATHS.length)return;const p=litterPaths(t),current=p[pathIndex],lock=litterPathLockReason(t,pathIndex);
    if(lock){setMsg(`🔒 ${LITTER_PATHS[pathIndex].name}: ${lock}.`);updateUpgradePanel();return;}
    const next=current+1,tier=LITTER_PATHS[pathIndex].tiers[current],price=upgradePrice(tier.cost);if(state.money<price){setMsg($T`Faltam 🐟 ${price-Math.floor(state.money)} salmões para ${tier.name}.`);return;}
    state.money-=price;t.spent=(t.spent||towerPrice(t.type,state.map))+price;p[pathIndex]=next;t.paths=p;t.litterLastPath=pathIndex;if(next===4)t.litterMainPath=pathIndex;
    state.pulses.push({x:t.x,y:t.y,range:110+next*12,life:.75,maxLife:.75,color:LITTER_PATHS[pathIndex].color});spawnFloatText(t.x,t.y-34,`${LITTER_PATHS[pathIndex].icon} T${next}`,LITTER_PATHS[pathIndex].color);
    setMsg(`${LITTER_PATHS[pathIndex].icon} ${LITTER_PATHS[pathIndex].name} T${next}: ${tier.name}. ${tier.description}`);updateUpgradePanel();updateStats();
  }

  function upgradeTower(){
    if(isRogue()&&!rogueCardApplying){openRogueDraft();return;}
    const t=selectedTower();
    if(!t){setMsg($t('Clique primeiro em um gatinho já posicionado.'));return;}
    if(requestLanAction('upgrade',{towerId:t.id})){setMsg($t('🐾 Upgrade solicitado ao anfitrião.'));return;}
    if(t.type==='mister'){setMsg($t('Mister não aceita upgrades. Ele está ocupado demais jogando.'));return;}
    if(t.type==='demonking'||t.type==='pilot'||t.type==='dart'||t.type==='sniper'||t.type==='frost'||t.type==='vine'||t.type==='burst'||t.type==='ninja'||t.type==='laser'||t.type==='wizard'||t.type==='electric'||t.type==='celestial'||t.type==='litter'){setMsg($T`${types[t.type].name} usa a árvore de 3 caminhos na aba de upgrades da direita.`);updateUpgradePanel();return;}
    if(t.level>=MAX_LEVEL){setMsg($T`${types[t.type].name} já está no nível máximo.`);return;}
    const cost=upgradeCost(t);
    if(state.money<cost){setMsg($T`Faltam 🐟 ${cost-Math.floor(state.money)} salmões para o upgrade.`);return;}
    const before=towerStats(t);state.money-=cost;t.spent=(t.spent||towerPrice(t.type,state.map))+cost;t.level++;
    const st=towerStats(t);
    state.pulses.push({x:t.x,y:t.y,range:46+t.level*10,life:.5,maxLife:.5,color:st.accent||st.color});
    spawnFloatText(t.x,t.y-30,$T`⬆ nível ${t.level}`,st.accent||'#ffe89a');
    if(st.farm){
      setMsg($T`${st.name} → nível ${t.level}: renda 🐟 ${before.farmIncome}→${st.farmIncome} por rodada concluída.`);
    }else if(st.rootHold){
      setMsg($T`${st.name} → nível ${t.level}: recarga ${before.rate.toFixed(1)}s→${st.rate.toFixed(1)}s • imobiliza por ${st.rootDuration}s • range ${st.range}.`);
    }else{
      setMsg($T`${st.name} → nível ${t.level}: dano ${before.damage.toFixed(2)}→${st.damage.toFixed(2)} • velocidade ${(1/before.rate).toFixed(1)}→${(1/st.rate).toFixed(1)}/s${st.globalRange?$t(' • range continua GLOBAL'):` • range ${st.range}`}.`);
    }
    updateUpgradePanel();updateStats();
  }

  function recordMastery(type,field,amount=1){const s=state.masterySession[type];if(s)s[field]=(s[field]||0)+Math.max(0,Number(amount)||0);}
  function activateMasteryAbility(){
    const t=selectedTower();if(!t||matchMasteryLevel(t.type)<50)return;
    if(t.eclipseStunned){setMsg('🌑 Gatinho atordoado pela aura. Reposicione para usar a habilidade.');return;}
    if((t.masteryAbilityCd||0)>0){setMsg($T`⭐ ${MASTERY_ABILITIES[t.type].name} recarrega em ${Math.ceil(t.masteryAbilityCd)}s.`);return;}
    const st=towerStats(t),ab=MASTERY_ABILITIES[t.type],alive=state.enemies.filter(e=>!e.dead);if(!alive.length&&t.type!=='salmon'&&t.type!=='mister'&&t.type!=='litter'){setMsg($t('Não há inimigos no mapa para usar essa habilidade.'));return;}
    const strongest=()=>alive.slice().sort((a,b)=>(b.hp||0)-(a.hp||0))[0];
    if(t.type==='mister'){
      t.misterQuit=false;t.misterTime=MISTER_QUIT_SECONDS-10;spawnFloatText(t.x,t.y-34,$t('🎮 Só mais uma...'),'#7ee36b');
    }else if(t.type==='dart'){
      alive.forEach(e=>damageEnemy(e,st.damage*.5,{...st,detectsCamo:true,breaksArmor:true}));state.pulses.push({x:W/2,y:H/2,range:Math.max(W,H),life:.45,maxLife:.45,color:'#f3bf67'});
    }else if(t.type==='sniper'){
      const e=strongest();damageEnemy(e,st.damage*10,{...st,detectsCamo:true,breaksArmor:true});const p=pointAt(e.d,e.path);spawnFloatText(p.x,p.y-30,$t('💥 EXECUÇÃO ×10'),'#ffd36b');
    }else if(t.type==='frost'){
      alive.forEach(e=>{if(e.kind==='boss'){e.slowTimer=Math.max(e.slowTimer||0,4);e.slowFactor=Math.min(e.slowFactor||1,.18);}else e.rootTimer=Math.max(e.rootTimer||0,3);});
      state.pulses.push({x:W/2,y:H/2,range:Math.max(W,H),life:.5,maxLife:.5,color:'#70caea'});
    }else if(t.type==='burst'){
      const e=strongest(),center=pointAt(e.d,e.path);for(let k=0;k<5;k++)alive.forEach(x=>{const p=pointAt(x.d,x.path);if(Math.hypot(p.x-center.x,p.y-center.y)<=145)damageEnemy(x,st.damage,{...st,detectsCamo:true,breaksArmor:true});});state.pulses.push({x:center.x,y:center.y,range:145,life:.7,maxLife:.7,color:'#ff7180'});
    }else if(t.type==='electric'){
      for(let k=0;k<4;k++)alive.forEach(e=>damageEnemy(e,st.damage*.75,{...st,detectsCamo:true,breaksArmor:true}));
      state.pulses.push({x:W/2,y:H/2,range:Math.max(W,H),life:.5,maxLife:.5,color:'#ffe66d'});
    }else if(t.type==='vine'){
      alive.forEach(e=>applyVineControl(e,st,true));
      state.pulses.push({x:W/2,y:H/2,range:Math.max(W,H),life:.5,maxLife:.5,color:'#69d17d'});
    }else if(t.type==='boomerang'){
      ctx.strokeStyle=accent;ctx.lineWidth=5;ctx.lineCap='round';ctx.beginPath();ctx.arc(r*.8,-2,13,-2.25,-.3);ctx.stroke();ctx.beginPath();ctx.arc(r*.8,-2,13,.3,2.25);ctx.stroke();ctx.lineCap='butt';ctx.fillStyle='#5b3c2d';ctx.fillRect(-r*.55,-r*.6,7,22);
    }else if(t.type==='alchemist'){
      ctx.fillStyle='#465064';ctx.beginPath();ctx.roundRect(-12,-r-5,24,11,4);ctx.fill();ctx.fillStyle='#b7ff75';ctx.globalAlpha=.9;ctx.beginPath();ctx.arc(17,7,8,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;ctx.strokeStyle='#e8ffbd';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(13,1);ctx.lineTo(13,-7);ctx.lineTo(21,-7);ctx.lineTo(21,1);ctx.stroke();
    }else if(t.type==='chronomancer'){
      ctx.strokeStyle='#9de7ff';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(0,-3,r+8,0,Math.PI*2);ctx.stroke();ctx.fillStyle='#d8f6ff';ctx.beginPath();ctx.arc(r*.75,-r*.45,8,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#446c89';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(r*.75,-r*.45);ctx.lineTo(r*.75,-r*.45-5);ctx.moveTo(r*.75,-r*.45);ctx.lineTo(r*.75+4,-r*.45);ctx.stroke();
    }else if(t.type==='salmon'){
      const cash=Math.max(1,Math.round((st.farmIncome||1)*3));state.money+=cash;t.incomeGenerated=(t.incomeGenerated||0)+cash;recordMastery('salmon','income',cash);spawnFloatText(t.x,t.y-30,`🐟 +${cash}`,'#ffcf8a');
    }else if(t.type==='ninja'){
      t.masteryBuffTimer=10;state.pulses.push({x:t.x,y:t.y,range:80,life:.8,maxLife:.8,color:'#b58cff'});
    }else if(t.type==='wizard'){
      const e=strongest(),center=pointAt(e.d,e.path);alive.forEach(x=>{const p=pointAt(x.d,x.path);if(Math.hypot(p.x-center.x,p.y-center.y)<=165)damageEnemy(x,st.damage*3,{...st,detectsCamo:true,breaksArmor:true});});state.pulses.push({x:center.x,y:center.y,range:165,life:.75,maxLife:.75,color:'#c9adff'});
    }else if(t.type==='laser'){
      t.masteryBuffTimer=8;state.pulses.push({x:t.x,y:t.y,range:95,life:.7,maxLife:.7,color:'#ff5d6c'});
    }else if(t.type==='boomerang'){
      for(let k=0;k<5;k++)alive.forEach(e=>{if(!e.dead)damageEnemy(e,st.damage*.6,{...st,detectsCamo:true,breaksArmor:true});});state.pulses.push({x:W/2,y:H/2,range:Math.max(W,H),life:.75,maxLife:.75,color:'#f3c168'});
    }else if(t.type==='alchemist'){
      t.masteryBuffTimer=10;state.pulses.push({x:t.x,y:t.y,range:110,life:.8,maxLife:.8,color:'#b7ff75'});
    }else if(t.type==='chronomancer'){
      alive.forEach(e=>{const seconds=e.kind==='boss'?3:5;e.d=Math.max(0,e.d-e.speed*seconds);e.temporalMark=null;});state.pulses.push({x:W/2,y:H/2,range:Math.max(W,H),life:1,maxLife:1,color:'#9de7ff'});
    }else if(t.type==='demonking'){
      applyDemonFear(t,{...st,fearRadius:Math.max(W,H)*2,fearBack:95,fearDuration:8,fearVuln:.25,shadowCap:Math.max(12,st.shadowCap||8),shadowDamageMult:(st.shadowDamageMult||1)*1.35},true);
      alive.forEach(e=>{if(!e.dead)applyBurn(e,{damage:Math.max(2,st.damage*.28),interval:.8,ticks:6},{...st,detectsCamo:true,breaksArmor:true});});
      state.pulses.push({x:W/2,y:H/2,range:Math.max(W,H),life:1.2,maxLife:1.2,color:'#7d2dc2'});
    }else if(t.type==='pilot'){
      t.masteryBuffTimer=10;
    }else if(t.type==='celestial'){
      t.masteryBuffTimer=12;state.pulses.push({x:t.x,y:t.y,range:st.range,life:1,maxLife:1,color:'#8fdcff'});
      for(const e of alive){const p=pointAt(e.d,e.path);if(Math.hypot(p.x-t.x,p.y-t.y)<=st.range&&e.camo)e.revealed=true;}
    }else if(t.type==='litter'){
      t.masteryBuffTimer=10;state.pulses.push({x:t.x,y:t.y,range:Math.max(W,H),life:1,maxLife:1,color:'#7de2d3'});
      spawnFloatText(t.x,t.y-38,$t('🧼 EQUIPE REVIGORADA'),'#b9fff3');
    }
    t.masteryAbilityCd=ab.cooldown;recordMastery(t.type,'actions',8);sfx('boss');setMsg($T`${ab.icon} ${types[t.type].name}: ${ab.name} ativada!`);updateUpgradePanel();updateStats();
  }
  function heroTargetsInRange(h,st){
    return state.enemies.filter(e=>{if(e.dead)return false;if(!canTowerTarget(h,e,st))return false;const p=pointAt(e.d,e.path);return Math.hypot(p.x-h.x,p.y-h.y)<=st.range&&hasLineOfSight(h,p);});
  }

  function activateHeroSkill(){
    const h=state.hero;if(!h)return;const def=HEROES[h.type],st=heroStats(h);
    if((h.stunTimer||0)>0){setMsg($T`😵 ${def.name} está atordoado por mais ${Math.ceil(h.stunTimer*10)/10}s.`);return;}
    if(h.level<5){setMsg($T`🔒 ${def.skill.name} libera no nível 5 do herói.`);return;}
    if(h.skillCd>0){setMsg($T`${def.skill.icon} ${def.skill.name} recarrega em ${Math.ceil(h.skillCd)}s.`);return;}
    if(h.type==='king'){h.commandTimer=8;state.pulses.push({x:h.x,y:h.y,range:st.auraRange,life:.8,maxLife:.8,color:def.color});}
    if(h.type==='warrior'){const targets=heroTargetsInRange(h,st).sort((a,b)=>((b.hp||0)+(b.innerHp||0))-((a.hp||0)+(a.innerHp||0)));const e=targets[0];if(!e){setMsg($t('Nenhum inimigo no alcance para o Golpe Heroico.'));return;}damageEnemy(e,st.damage*5,st);const p=pointAt(e.d,e.path);spawnFloatText(p.x,p.y-30,'⚔️ ×5',def.color);}
    if(h.type==='luna'){const targets=heroTargetsInRange(h,st).sort((a,b)=>((b.hp||0)+(b.innerHp||0))-((a.hp||0)+(a.innerHp||0))).slice(0,3);if(!targets.length){setMsg($t('Nenhum inimigo no alcance para o Passo Lunar.'));return;}targets.forEach(e=>{e.d=Math.max(0,e.d-120);const p=pointAt(e.d,e.path);spawnFloatText(p.x,p.y-22,$t('🌙 RECUO'),def.color);});}
    if(h.type==='merchant'){const cash=180+h.level*55;state.money+=cash;spawnFloatText(h.x,h.y-34,`🐟 +${cash}`,def.color);}
    h.skillCd=def.skill.cooldown;sfx('ui');setMsg($T`${def.skill.icon} ${def.name}: ${def.skill.name} ativada!`);renderHeroHud();updateStats();
  }

  function activateHeroUltimate(){
    const h=state.hero;if(!h)return;const def=HEROES[h.type],st=heroStats(h);
    if((h.stunTimer||0)>0){setMsg($T`😵 ${def.name} está atordoado por mais ${Math.ceil(h.stunTimer*10)/10}s.`);return;}
    if(h.level<10){setMsg($T`🔒 ${def.ultimate.name} libera no nível 10 do herói.`);return;}
    if(h.ultimateCd>0){setMsg($T`${def.ultimate.icon} ${def.ultimate.name} recarrega em ${Math.ceil(h.ultimateCd)}s.`);return;}
    if(h.type==='king'){h.ultimateTimer=10;state.pulses.push({x:h.x,y:h.y,range:Math.max(W,H),life:1,maxLife:1,color:def.color});}
    if(h.type==='warrior'){const targets=heroTargetsInRange(h,st);if(!targets.length){setMsg($t('Nenhum inimigo no alcance para Mil Cortes.'));return;}for(let i=0;i<4;i++)targets.forEach(e=>{if(!e.dead)damageEnemy(e,st.damage*1.25,st);});state.pulses.push({x:h.x,y:h.y,range:st.range,life:.9,maxLife:.9,color:def.color});}
    if(h.type==='luna'){state.enemies.forEach(e=>{if(e.dead)return;e.slowTimer=Math.max(e.slowTimer||0,8);e.slowFactor=Math.min(e.slowFactor||1,.35);e.markTimer=Math.max(e.markTimer||0,8);e.markBonus=Math.max(e.markBonus||0,.25);});state.pulses.push({x:W/2,y:H/2,range:Math.max(W,H),life:1.2,maxLife:1.2,color:def.color});}
    if(h.type==='merchant'){const cash=700+h.level*80;state.money+=cash;h.farmBoostWaves=2;spawnFloatText(h.x,h.y-36,`🐟 +${cash}`,def.color);}
    h.ultimateCd=def.ultimate.cooldown;sfx('boss');setMsg($T`${def.ultimate.icon} ${def.name}: ${def.ultimate.name} ativada!`);renderHeroHud();updateStats();
  }

  // v0.19.0: no ritmo antigo, mastear UM gatinho (chegar ao Nv.50) exigia algo
  // como 30-90 partidas dedicadas a ele (dependendo do quanto era usado), o que
  // deixava a progressão de Maestria bem mais lenta que o resto do jogo — com 9
  // tipos de gatinho + Pescador, mastear tudo passava de 300 partidas. MASTERY_PACE
  // acelera o ganho de XP por partida em ~60% (curva de níveis em si não muda),
  // trazendo isso para algo em torno de 20-55 partidas por gatinho.
  const MASTERY_PACE=1.6;
  function masteryMatchRewards(){
    if(scenario||state.masteryXpGranted)return[];state.masteryXpGranted=true;const results=[];
    const diffMult={easy:.85,normal:1,hard:1.25}[state.difficulty]||1;const catMult={beginner:.9,medium:1,hardmaps:1.15,impossible:1.3}[mapCategoryForMap(state.map).id]||1;
    const waveFactor=Math.max(0,state.lastClearedWave||state.wave||0)*2;
    for(const [id,ss] of Object.entries(state.masterySession)){if(!ss.used)continue;
      let raw=25+waveFactor+Math.min(150,Math.floor(ss.damage/70))+Math.min(90,Math.floor(ss.pops*1.2))+Math.min(140,Math.floor(ss.income/10))+Math.min(100,Math.floor(ss.actions*1.5));
      if(isInfinite())raw*=1.08;const amount=Math.max(8,Math.round(raw*diffMult*catMult*MASTERY_PACE));const before=masteryState(id).level,res=grantMasteryXp(id,amount);results.push({id,xp:amount,from:before,to:masteryState(id).level,coins:res.coins});
    }
    saveProfile();return results;
  }

  function canTowerTarget(tower,enemy,stats=null){
    const type=stats||towerStats(tower);
    if(enemy.camo&&!enemy.revealed&&!type.detectsCamo)return false;
    if(enemy.armored&&!type.breaksArmor)return false;
    return true;
  }

  function canControlTarget(tower,enemy,stats=null){
    const type=stats||towerStats(tower);
    if(enemy.camo&&!enemy.revealed&&!type.detectsCamo)return false;
    return true;
  }

  function updateCamoReveals(){
    // Detectar Camo para si NÃO revela mais o alvo para toda a defesa.
    // Apenas unidades com revealsCamo (Sniper Observador T2+) fazem a revelação global.
    const detectors=state.towers.filter(t=>!t.eclipseStunned&&towerStats(t).revealsCamo);
    if(!detectors.length)return;
    for(const e of state.enemies){
      if(!e.camo||e.dead||e.revealed)continue;
      const p=pointAt(e.d,e.path);
      const spotted=detectors.some(t=>{
        const st=towerStats(t);
        return (st.globalRange||Math.hypot(p.x-t.x,p.y-t.y)<=st.range)&&hasLineOfSight(t,p);
      });
      if(spotted){
        e.revealed=true;
        spawnFloatText(p.x,p.y-20,$t('👁 Camo revelado!'),'#70caea');
      }
    }
  }

  const TOWER_TURN_RATE=11; // rad/s — velocidade com que o gatinho gira o corpo/arma até o alvo
  const TARGET_PRIORITIES=['first','last','strong','weak','camo','armored'];
  const TARGET_PRIORITY_LABELS={first:$t('Primeiro'),last:$t('Último'),strong:$t('Mais forte'),weak:$t('Mais fraco'),camo:$t('Camuflado primeiro'),armored:$t('Blindado primeiro')};
  function targetPriorityScore(e,mode){
    const power=(e.hp||0)+(e.armored?(e.innerHp||0):0);
    switch(mode){
      case 'last':return -e.d;
      case 'strong':return power;
      case 'weak':return -power;
      case 'camo':return(e.camo?1e6:0)+e.d;
      case 'armored':return(e.armored?1e6:0)+e.d;
      default:return e.d;
    }
  }

  function targetFor(tower,st){
    let best=null,bestScore=-Infinity;
    const mode=TARGET_PRIORITIES.includes(tower.priority)?tower.priority:'first';
    for(const e of state.enemies){
      if(e.dead)continue;
      if(!canTowerTarget(tower,e,st))continue;
      const p=pointAt(e.d,e.path);
      if(!((st.globalRange||Math.hypot(p.x-tower.x,p.y-tower.y)<=st.range)&&hasLineOfSight(tower,p)))continue;
      const score=targetPriorityScore(e,mode);
      if(score>bestScore){best=e;bestScore=score;}
    }
    return best;
  }

  function targetsInRange(tower,st){
    return state.enemies.filter(e=>{
      if(e.dead)return false;
      if(!canTowerTarget(tower,e,st))return false;
      const p=pointAt(e.d,e.path);
      return (st.globalRange||Math.hypot(p.x-tower.x,p.y-tower.y)<=st.range)&&hasLineOfSight(tower,p);
    });
  }

  function controlTargets(tower,st){
    const valid=state.enemies.filter(e=>{
      if(e.dead||!canControlTarget(tower,e,st))return false;
      const p=pointAt(e.d,e.path);
      return (st.globalRange||Math.hypot(p.x-tower.x,p.y-tower.y)<=st.range)&&hasLineOfSight(tower,p);
    }).sort((a,b)=>b.d-a.d);
    return valid.slice(0,st.rootCount||3);
  }

  function applyVineControl(enemy,stats,mastery=false){
    if(enemy.dead)return;
    const duration=mastery?4:(stats.rootDuration||2);
    if(enemy.kind==='boss'){
      // A boss can be slowed but never gets a root timer from Vine Cat.
      // Keep each strength's own expiry: weak casts cannot extend mastery/T5 slows.
      const factor=mastery?.35:Math.max(.4,stats.bossSlowFactor||.65);
      if(!Array.isArray(enemy.vineSlows))enemy.vineSlows=[];
      const existing=enemy.vineSlows.find(effect=>effect.factor===factor);
      if(existing)existing.remaining=Math.max(existing.remaining,duration);
      else enemy.vineSlows.push({factor,remaining:duration});
      tickVineControl(enemy,0);
    }else enemy.rootTimer=Math.max(enemy.rootTimer||0,duration);
  }

  function tickVineControl(enemy,dt){
    if(!enemy.vineSlows?.length){enemy.vineSlowTimer=0;enemy.vineSlowFactor=1;return;}
    enemy.vineSlows=enemy.vineSlows.filter(effect=>{effect.remaining=Math.max(0,effect.remaining-dt);return effect.remaining>0;});
    enemy.vineSlowTimer=Math.max(0,...enemy.vineSlows.map(effect=>effect.remaining));
    enemy.vineSlowFactor=Math.min(1,...enemy.vineSlows.map(effect=>effect.factor));
  }

  function enemyMovementFactor(enemy){
    const slow=enemy.slowTimer>0?(enemy.slowFactor||.55):1;
    const global=effectActive('blizzard')?.35:1;
    const angel=(enemy.divineShield||0)>0?(enemy.angelSlowFactor||.82):1;
    const shield=enemy.eventBoss&&(enemy.bossShieldHp||0)>0?.16:1;
    const normal=slow*global*angel*shield*(enemy.colossus?Expansion.motion(enemy):1);
    // Do not multiply Vine slow by an already stronger frost/power/shield slowdown.
    return enemy.kind==='boss'&&(enemy.vineSlowTimer||0)>0?Math.min(normal,enemy.vineSlowFactor||.65):normal;
  }

  function chainTargetsFrom(first,tower,st){
    const result=[first],used=new Set([first.id]);
    let current=first;
    while(result.length<(st.chainTargets||1)){
      const cp=pointAt(current.d,current.path);
      let next=null,best=Infinity;
      for(const e of state.enemies){
        if(e.dead||used.has(e.id)||!canTowerTarget(tower,e,st))continue;
        const ep=pointAt(e.d,e.path),dist=Math.hypot(ep.x-cp.x,ep.y-cp.y);
        if(dist<=st.chainRadius&&dist<best){next=e;best=dist;}
      }
      if(!next)break;
      result.push(next);used.add(next.id);current=next;
    }
    return result;
  }

  function isSpecialEnemy(enemy){
    return !!(enemy&&(enemy.elite||enemy.camo||enemy.armored||['fast','regen','heavyArmored','camoArmored','healer','trickster','jester','angel','demon'].includes(enemy.kind)));
  }

  function applySlow(enemy,duration,factor){
    if(!enemy||enemy.dead||!duration)return;
    const wasFresh=(enemy.slowTimer||0)<=0;
    const f=factor||.55;
    enemy.slowFactor=(enemy.slowTimer||0)>0?Math.min(enemy.slowFactor??1,f):f;
    enemy.slowTimer=Math.max(enemy.slowTimer||0,duration);
    // Só mostra o ❄️ quando o lentidão começa do zero (não a cada tick de refresh),
    // pra dar feedback claro de "isso congelou" sem poluir a tela em áreas com Gelinho.
    if(wasFresh){const p=pointAt(enemy.d,enemy.path);spawnFloatText(p.x,p.y-r0(enemy)-8,'❄️',enemy.slowFactor<=.4?'#bdeaff':'#eaf8ff');}
  }
  function r0(enemy){return enemy.kind==='boss'?32:14+Math.min(8,Math.log2(Math.max(2,(enemy.maxHp||1)+1))*1.7)+(enemy.elite?2:0);}

  function applyTargetMark(enemy,source){
    if(!enemy||enemy.dead||!source)return;
    const hunter=source.markBonus||0,observer=source.observerMark||0;
    const bonus=Math.max(hunter,observer);
    if(bonus<=0)return;
    const duration=hunter>=observer?(source.markDuration||6):(source.observerMarkDuration||5);
    const previous=enemy.markBonus||0,previousTimer=enemy.markTimer||0;
    enemy.markBonus=Math.max(previous,bonus);
    enemy.markTimer=Math.max(previousTimer,duration);
    const markTower=Number.isFinite(source.sourceTowerId)?state.towers.find(t=>t.id===source.sourceTowerId):null;
    if(markTower?.type==='sniper')enemy.sniperMarkTimer=Math.max(enemy.sniperMarkTimer||0,duration);
    if(bonus>previous+.001||previousTimer<.35){
      const p=pointAt(enemy.d,enemy.path);
      spawnFloatText(p.x,p.y-28,$T`🎯 MARCADO +${Math.round(enemy.markBonus*100)}%`,'#c8b2ff');
    }
  }

  function sniperPierceTargets(first,tower,st){
    const max=Math.max(1,st.pierceTargets||1);
    if(max<=1)return[first];
    const span=190;
    const extras=state.enemies.filter(e=>{
      if(e.dead||e.id===first.id||!canTowerTarget(tower,e,st))return false;
      if(Math.abs(e.d-first.d)>span)return false;
      const p=pointAt(e.d,e.path);
      return hasLineOfSight(tower,p);
    }).sort((a,b)=>b.d-a.d).slice(0,max-1);
    return[first,...extras];
  }

  function strongestEnemy(){
    return state.enemies.filter(e=>!e.dead).sort((a,b)=>{
      const av=(a.hp||0)+(a.armored?(a.innerHp||0):0),bv=(b.hp||0)+(b.armored?(b.innerHp||0):0);
      if(b.kind==='boss'&&a.kind!=='boss')return 1;
      if(a.kind==='boss'&&b.kind!=='boss')return-1;
      return bv-av||b.d-a.d;
    })[0]||null;
  }

  function launchObserverPlane(t,st){
    const target=strongestEnemy();if(!target)return false;
    const p=pointAt(target.d,target.path);
    state.airstrikes.push({x:-72,y:54+((t.id*23)%70),speed:430,targetId:target.id,targetX:p.x,targetY:p.y,dropped:false,towerId:t.id,sourceStats:{...st,breaksArmor:true,detectsCamo:true,markBonus:0,observerMark:0}});
    t.planeTimer=0;t.planeLastWave=state.wave;
    spawnFloatText(t.x,t.y-32,$t('✈ COMANDO AÉREO'),'#70caea');
    setMsg($T`✈ ${st.name}: avião enviado contra o inimigo mais forte da rodada.`);
    return true;
  }

  function updateAirstrikes(dt){
    state.airstrikes.forEach(plane=>{
      plane.x+=plane.speed*dt;
      let target=state.enemies.find(e=>e.id===plane.targetId&&!e.dead);
      if(!target&&!plane.dropped){
        target=strongestEnemy();
        if(target)plane.targetId=target.id;
      }
      if(target){const p=pointAt(target.d,target.path);plane.targetX=p.x;plane.targetY=p.y;}
      if(!plane.dropped&&plane.x>=plane.targetX-8){
        plane.dropped=true;
        state.bombs.push({x:plane.targetX,y:plane.y+10,targetId:plane.targetId,targetX:plane.targetX,targetY:plane.targetY,speed:520,sourceStats:plane.sourceStats,hit:false});
      }
    });
    state.airstrikes=state.airstrikes.filter(p=>p.x<W+90);

    state.bombs.forEach(b=>{
      let target=state.enemies.find(e=>e.id===b.targetId&&!e.dead);
      if(!target){
        target=strongestEnemy();
        if(target)b.targetId=target.id;
      }
      if(target){const p=pointAt(target.d,target.path);b.targetX=p.x;b.targetY=p.y;}
      const dx=b.targetX-b.x,dy=b.targetY-b.y,dist=Math.hypot(dx,dy),step=b.speed*dt;
      if(dist<=step||dist<9){
        b.hit=true;
        const targetNow=state.enemies.find(e=>e.id===b.targetId&&!e.dead);
        if(targetNow){
          const p=pointAt(targetNow.d,targetNow.path);
          const durability=(targetNow.maxHp||targetNow.hp||1)+(targetNow.armored?(targetNow.innerHp||0):0);
          const direct=Math.max(80,Math.min(320,durability*.10));
          const hit=damageEnemy(targetNow,direct,b.sourceStats);
          if(hit){
            spawnFloatText(p.x,p.y-34,`💣 -${Math.round(direct)}`,'#ffd36b');
            state.pulses.push({x:p.x,y:p.y,range:82,life:.42,maxLife:.42,color:'#ffb347',kind:'blast'});
            state.enemies.forEach(e=>{
              if(e.dead||e.id===targetNow.id)return;
              const ep=pointAt(e.d,e.path);
              if(Math.hypot(ep.x-p.x,ep.y-p.y)<=82)damageEnemy(e,direct*.45,b.sourceStats);
            });
          }
        }else{
          state.pulses.push({x:b.targetX,y:b.targetY,range:70,life:.4,maxLife:.4,color:'#ffb347',kind:'blast'});
        }
      }else if(dist>0){b.x+=dx/dist*step;b.y+=dy/dist*step;}
    });
    state.bombs=state.bombs.filter(b=>!b.hit);
  }

  function breakArmor(enemy,ownerId='host',rewardMultiplier=1){
    const armorReward=enemy.armorReward||0;
    countMission('armor');
    enemy.wasCamo=enemy.camo;
    enemy.kind='normal';enemy.armored=false;enemy.camo=false;enemy.armorHp=0;
    enemy.hp=enemy.innerHp;enemy.maxHp=enemy.innerHp;enemy.color=enemy.innerColor||'#ff7180';
    enemy.justUnarmored=performance.now()/1000+.55;
    sfx('armorbreak');
    if(armorReward>0){
      const earned=relicIncome(Math.max(1,Math.round(armorReward*rewardMultiplier)),enemy.round);addWallet(ownerId,earned);
      const p=pointAt(enemy.d,enemy.path);
      spawnFloatText(p.x,p.y-14,`🐟 +${earned}`,'#9fe0ff');
    }
  }

  function popEnemyWithoutReward(enemy,label=''){
    if(!enemy||enemy.dead)return;
    enemy.dead=true;
    const p=pointAt(enemy.d,enemy.path);
    if(label)spawnFloatText(p.x,p.y-18,label,'#ffd6a0');
  }

  function stripOneLayer(enemy,label=$t('-1 camada')){
    if(!enemy||enemy.dead||enemy.kind==='boss'||enemy.armored)return 0;
    const stolen=Math.min(1,Math.max(0,enemy.hp||0));
    if(stolen<=0)return 0;
    enemy.hp-=stolen;
    const p=pointAt(enemy.d,enemy.path);spawnFloatText(p.x,p.y-16,label,'#ffbd7a');
    if(enemy.hp<=0)popEnemyWithoutReward(enemy,$t('💨 camada perdida'));
    return stolen;
  }

  function updateSpecialEnemies(dt){
    for(const e of state.enemies){
      if(e.dead||!SPECIAL_ENEMY_INFO[e.kind])continue;
      e.specialTimer=(e.specialTimer??1)-dt;
      if(e.specialTimer>0)continue;
      const ep=pointAt(e.d,e.path);
      if(e.kind==='healer'){
        e.specialTimer+=1;
        let healed=0;
        for(const other of state.enemies){
          if(other.dead||other===e||other.kind==='boss'||other.armored||other.hp>=other.maxHp)continue;
          const op=pointAt(other.d,other.path);if(Math.hypot(op.x-ep.x,op.y-ep.y)>(e.healRadius||76))continue;
          const before=other.hp;other.hp=Math.min(other.maxHp,other.hp+1);if(other.hp>before)healed++;
        }
        if(healed){state.pulses.push({x:ep.x,y:ep.y,range:e.healRadius||76,life:.34,maxLife:.34,color:'#62d887'});spawnFloatText(ep.x,ep.y-28,$T`❤️ +1 camada ×${healed}`,'#8dffad');}
      }else if(e.kind==='trickster'){
        e.specialTimer+=7;
        const target=state.enemies.filter(o=>!o.dead&&o!==e&&o.kind!=='boss'&&!o.armored&&o.path===e.path&&o.d>e.d).sort((a,b)=>a.d-b.d)[0];
        if(target&&target.d-e.d<150){
          stripOneLayer(target,'🤡 BONK! -1');
          let stunned=0;
          for(const t of state.towers){const def=types[t.type];if(def?.farm)continue;if(Math.hypot(t.x-ep.x,t.y-ep.y)<=(e.stunRadius||108)){t.stunTimer=Math.max(t.stunTimer||0,1.2);stunned++;}}
          if(state.hero&&Math.hypot(state.hero.x-ep.x,state.hero.y-ep.y)<=(e.stunRadius||108)){state.hero.stunTimer=Math.max(state.hero.stunTimer||0,1.2);stunned++;}
          state.pulses.push({x:ep.x,y:ep.y,range:e.stunRadius||108,life:.32,maxLife:.32,color:'#ff9f5d'});
          if(stunned)spawnFloatText(ep.x,ep.y-34,`😵 STUN ×${stunned}`,'#ffd09a');
        }
      }else if(e.kind==='angel'){
        e.specialTimer+=6;
        const candidates=state.enemies.filter(o=>!o.dead&&o!==e&&o.kind!=='angel'&&(o.divineShield||0)<=0);
        let target=null,best=Infinity;
        for(const o of candidates){const op=pointAt(o.d,o.path),dist=Math.hypot(op.x-ep.x,op.y-ep.y);if(dist<=(e.shieldRadius||88)&&dist<best){best=dist;target=o;}}
        if(target){target.divineShield=1;target.angelSlowFactor=.82;const tp=pointAt(target.d,target.path);state.pulses.push({x:tp.x,y:tp.y,range:34,life:.5,maxLife:.5,color:'#f4efc7'});spawnFloatText(tp.x,tp.y-28,$t('🛡 ESCUDO DIVINO'),'#fff2a8');}
      }else if(e.kind==='demon'){
        e.specialTimer+=2.5;
        const donors=[];
        for(const o of state.enemies){if(o.dead||o===e||o.kind==='boss'||o.kind==='demon'||o.armored)continue;const op=pointAt(o.d,o.path);if(Math.hypot(op.x-ep.x,op.y-ep.y)<=(e.drainRadius||78))donors.push(o);}
        donors.sort((a,b)=>Math.abs(a.d-e.d)-Math.abs(b.d-e.d));
        let gained=0;
        for(const donor of donors.slice(0,2)){if(e.maxHp>=e.demonMaxHp-.001)break;const stolen=stripOneLayer(donor,$t('😈 -1 camada'));if(stolen>0){const add=Math.min(stolen,e.demonMaxHp-e.maxHp);e.maxHp+=add;e.hp+=add;gained+=add;}}
        if(gained>0){state.pulses.push({x:ep.x,y:ep.y,range:e.drainRadius||78,life:.4,maxLife:.4,color:'#a94455'});spawnFloatText(ep.x,ep.y-30,$T`😈 +${Number(gained.toFixed(1))} VIDA MÁX`,'#ff8b8f');}
      }
    }
  }

  function applyDemonFear(t,st,global=false){
    const radius=global?Math.max(W,H)*2:(st.fearRadius||158),duration=global?8:(st.fearDuration||5),back=global?95:(st.fearBack||52),vuln=global?.25:(st.fearVuln||.15);
    let affected=0;
    for(const enemy of state.enemies){
      if(enemy.dead)continue;
      const p=pointAt(enemy.d,enemy.path);
      if(!global&&Math.hypot(p.x-t.x,p.y-t.y)>radius)continue;
      enemy.d=Math.max(0,enemy.d-(enemy.kind==='boss'?back*.28:back));
      enemy.fearTimer=Math.max(enemy.fearTimer||0,duration);
      enemy.fearBonus=Math.max(enemy.fearBonus||0,vuln);
      enemy.fearSource={...st,sourceTowerId:t.id,sourceType:'demonking'};
      affected++;
      spawnFloatText(p.x,p.y-30,$t('😨 MEDO'),'#d48cff');
    }
    if(affected){state.pulses.push({x:t.x,y:t.y,range:radius,life:.75,maxLife:.75,color:'#a64dff'});recordMastery('demonking','actions',affected);}
    return affected;
  }

  function summonShadowBalloon(enemy,source){
    const cap=Math.max(1,source?.shadowCap||8);if(state.shadowBloons.length>=cap)return;
    const isBoss=enemy.kind==='boss',count=isBoss?Math.min(3,cap-state.shadowBloons.length):1;
    for(let i=0;i<count;i++){
      const baseHp=Math.max(1,enemy.maxHp||1);
      const royal=isBoss&&source?.shadowRoyal,hp=(royal?10:isBoss?6:Math.max(2,Math.min(6,2+Math.floor(baseHp/3))))*(source?.shadowHpMult||1);
      state.shadowBloons.push({path:enemy.path||0,d:Math.max(0,pathTotal(enemy.path)-4-i*12),hp,maxHp:hp,elite:Boolean(source?.shadowElite),royal,damage:(royal?14:isBoss?8.5:Math.max(2,Math.min(8,1.6+baseHp*.34)))*(source?.shadowDamageMult||1),speed:isBoss?105:92,cool:0,life:source?.shadowLife||18,source:{...(source||types.demonking),sourceType:'demonking',isShadowSummon:true}});
    }
    const p=pointAt(pathTotal(enemy.path),enemy.path);spawnFloatText(p.x,p.y-26,'🌑 ×'+count+' '+$t('SOMBRAS'),'#d48cff');
  }

  function updateShadowBloons(dt){
    for(const s of state.shadowBloons){
      s.life-=dt;s.cool=Math.max(0,(s.cool||0)-dt);s.d=Math.max(0,s.d-s.speed*dt);
      if(s.cool>0||s.hp<=0)continue;
      let target=null,best=Infinity;
      for(const e of state.enemies){if(e.dead||(e.path||0)!==(s.path||0))continue;const gap=Math.abs(e.d-s.d);if(gap<=34&&gap<best){best=gap;target=e;}}
      if(target){const hit=damageEnemy(target,s.damage,s.source);s.cool=.5;if(hit){s.hp-=1;const p=pointAt(s.d,s.path);state.pulses.push({x:p.x,y:p.y,range:26,life:.24,maxLife:.24,color:'#7c39b8'});}}
    }
    state.shadowBloons=state.shadowBloons.filter(s=>s.life>0&&s.hp>0&&s.d>0);
  }

  function drawShadowBloons(){
    const now=performance.now()/1000;
    for(const s of state.shadowBloons){const p=pointAt(s.d,s.path),pulse=.85+.12*Math.sin(now*5+s.d*.02);ctx.save();ctx.translate(p.x,p.y);ctx.scale(s.royal?1.45:s.elite?1.2:1,s.royal?1.45:s.elite?1.2:1);ctx.globalAlpha=.92;ctx.shadowColor='#a64dff';ctx.shadowBlur=12;ctx.fillStyle='#17131f';ctx.beginPath();ctx.ellipse(0,0,13*pulse,16*pulse,0,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;ctx.fillStyle='#d45cff';ctx.beginPath();ctx.ellipse(-4,-2,2.3,1.7,-.2,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.ellipse(4,-2,2.3,1.7,.2,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#7e3ab8';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(0,15);ctx.quadraticCurveTo(-5,22,2,26);ctx.stroke();ctx.restore();}
  }

  function isThermalSource(source){const type=source.sourceType||source.shot;return type==='laser'||Boolean(source.burn&&['dart','burst','wizard','demonking'].includes(type));}
  function bossShieldRequirement(phase){
    return phase===1?{icon:'💥',label:$t('Antiblindagem'),test:s=>s.breaksArmor}:phase===2?{icon:'👁️',label:$t('Detecção Camo'),test:s=>s.detectsCamo}:phase===3?{icon:'🔥',label:$t('Fogo ou Laser'),test:isThermalSource}:{icon:'🐾',label:$t('Todos os ataques'),test:()=>true};
  }

  function damageEnemy(enemy,amount,sourceRef){
    if(!enemy||enemy.dead)return false;
    const source=typeof sourceRef==='string'?types[sourceRef]:(sourceRef||{});
    if(enemy.camo&&!enemy.revealed&&!source.detectsCamo)return false;

    let dealt=Math.max(0,Number(amount)||0)*(state.relics.spear>0&&source.sourceType!=='relic'?2:1)*(enemy.colossus?Expansion.resistance(enemy):1);
    const sourceTower=Number.isFinite(source.sourceTowerId)?state.towers.find(t=>t.id===source.sourceTowerId)||(state.soldTowers||[]).find(t=>t.id===source.sourceTowerId):null;
    const sourceHero=source.isHeroSource?state.hero:null;
    const rewardOwner=sourceTower?.owner||sourceHero?.owner||'host';
    if(enemy.kind==='boss'&&source.hunterBossBonus)dealt*=1+source.hunterBossBonus;
    else if(isSpecialEnemy(enemy)&&source.hunterSpecialBonus)dealt*=1+source.hunterSpecialBonus;
    if((enemy.markTimer||0)>0&&(enemy.markBonus||0)>0)dealt*=1+enemy.markBonus;
    if((enemy.fearTimer||0)>0&&(enemy.fearBonus||0)>0)dealt*=1+enemy.fearBonus;

    if(enemy.eventBoss&&(enemy.bossShieldHp||0)>0){
      const requirement=bossShieldRequirement(enemy.bossPhase||1),eligible=source.universalPop||requirement.test(source),p=pointAt(enemy.d,enemy.path);
      if(!eligible){if((enemy.blockedFxTimer||0)<=0){spawnFloatText(p.x,p.y-58,`${requirement.icon} ${requirement.label}`,'#8ff3e9');enemy.blockedFxTimer=.55;}return false;}
      const actual=Math.min(enemy.bossShieldHp,dealt);enemy.bossShieldHp=Math.max(0,enemy.bossShieldHp-dealt);
      spawnDamageNumber(enemy,actual,{crit:source.critical});spawnImpactFx(enemy,actual,source);
      if(sourceTower){sourceTower.damageDealt=(sourceTower.damageDealt||0)+actual;recordMastery(sourceTower.type,'damage',actual);}if(sourceHero)sourceHero.damageDealt=(sourceHero.damageDealt||0)+actual;
      if(enemy.bossShieldHp<=0){spawnFloatText(p.x,p.y-58,$t('🛡️ ESCUDO ROMPIDO!'),'#ffe087');state.pulses.push({x:p.x,y:p.y,range:82,life:.8,maxLife:.8,color:'#55c7c2'});sfx('armorbreak');}
      return true;
    }

    if(source.sourceType==='relic'&&(enemy.divineShield||0)>0){enemy.divineShield=0;enemy.angelSlowFactor=1;}
    if((enemy.divineShield||0)>0){
      enemy.divineShield=0;enemy.angelSlowFactor=1;
      const p=pointAt(enemy.d,enemy.path);spawnFloatText(p.x,p.y-28,$t('🛡 BLOQUEADO'),'#fff1a6');
      state.pulses.push({x:p.x,y:p.y,range:34,life:.34,maxLife:.34,color:'#f4efc7'});
      return false;
    }
    if(enemy.kind==='jester'&&dealt>0&&source.sourceType!=='relic'){
      const cap=enemy.moneyPenaltyCap||500,penalty=Math.min(cap,Math.max(1,Math.ceil(dealt))),lost=Math.min(walletAmount(rewardOwner),penalty);
      addWallet(rewardOwner,-lost);
      const p=pointAt(enemy.d,enemy.path);spawnFloatText(p.x,p.y-32,`🃏 -🐟 ${lost}`,'#ff8fbf');
      if(penalty>=cap)spawnFloatText(p.x,p.y-46,$t('LIMITE 🐟 500'),'#ffd0e4');
    }

    if(enemy.armored){
      if(!source.breaksArmor)return false;
      if(source.sourceType==='relic'){
        const armor=Math.max(0,enemy.armorHp||0);enemy.armorHp-=dealt;enemy.hp=Math.max(0,enemy.armorHp);
        if(enemy.armorHp<=0){breakArmor(enemy,rewardOwner,1);if(dealt>armor)return damageEnemy(enemy,dealt-armor,sourceRef);}return true;
      }
      const beforeArmor=Math.max(0,enemy.armorHp||0),actual=Math.min(beforeArmor,dealt);
      enemy.armorHp-=dealt;enemy.hp=Math.max(0,enemy.armorHp);
      if(sourceTower){sourceTower.damageDealt=(sourceTower.damageDealt||0)+actual;recordMastery(sourceTower.type,'damage',actual);}if(sourceHero)sourceHero.damageDealt=(sourceHero.damageDealt||0)+actual;
      spawnDamageNumber(enemy,actual,{crit:source.critical});
      spawnImpactFx(enemy,actual,source);
      if(sourceTower){sourceTower.damageDealt=(sourceTower.damageDealt||0)+actual;recordMastery(sourceTower.type,'damage',actual);}
      if(sourceHero)sourceHero.damageDealt=(sourceHero.damageDealt||0)+actual;
      if(source.sourceType==='burst'&&synergyActive('improvisedArtillery'))enemy.powderTimer=Math.max(enemy.powderTimer||0,4);
      if(enemy.armorHp<=0){breakArmor(enemy,rewardOwner,source.popRewardMultiplier||1);setMsg($t('💥 Blindagem quebrada: saiu um balão normal de dentro!'));}
      return true;
    }
    if(enemy.kind==='regen'||enemy.kind==='boss')enemy.regenPause=1.6;
    const beforeHp=Math.max(0,enemy.hp||0),phaseFloor=enemy.eventBoss?enemy.maxHp*Math.max(0,1-(enemy.bossPhase||1)*.25):0,actual=Math.min(beforeHp,dealt,enemy.eventBoss?Math.max(0,beforeHp-phaseFloor):beforeHp);
    enemy.hp-=dealt;
    if(enemy.eventBoss)enemy.hp=Math.max(phaseFloor,enemy.hp);
    spawnDamageNumber(enemy,actual,{crit:source.critical});
    spawnImpactFx(enemy,actual,source);
    if(sourceTower){sourceTower.damageDealt=(sourceTower.damageDealt||0)+actual;recordMastery(sourceTower.type,'damage',actual);}
    if(sourceHero)sourceHero.damageDealt=(sourceHero.damageDealt||0)+actual;
    if(source.sourceType==='burst'&&synergyActive('improvisedArtillery'))enemy.powderTimer=Math.max(enemy.powderTimer||0,4);
    if(enemy.eventBoss&&enemy.hp<=phaseFloor+.001&&(enemy.bossPhase||1)<4){
      enemy.bossPhase++;enemy.bossShieldMax=enemy.raidBoss==='eclipse'?0:Number((enemy.maxHp*(.12+(enemy.encounter||1)*.025)).toFixed(1));enemy.bossShieldHp=enemy.bossShieldMax;
      if(enemy.raidBoss==='eclipse')enemy.auraWarning=3;
      const requirement=enemy.raidBoss==='eclipse'?EventRules.classes[EventRules.phaseClass(enemy.bossPhase)]:bossShieldRequirement(enemy.bossPhase),p=pointAt(enemy.d,enemy.path);
      spawnFloatText(p.x,p.y-60,$T`ETAPA ${enemy.bossPhase}/4 • ${requirement.icon}`,'#fff0a0');state.pulses.push({x:p.x,y:p.y,range:92,life:1,maxLife:1,color:'#55c7c2'});sfx('boss');
    }
    if(enemy.hp<=0&&!enemy.dead){
      const feared=(enemy.fearTimer||0)>0,fearSource=enemy.fearSource;
      enemy.dead=true;
      if(enemy.kind!=='boss'){
        if(isRogue())Rogue.credit(state.rogue,enemy.rogueLayers||enemy.maxHp||1);
        countMission('pops');
        if(enemy.camo||enemy.wasCamo)countMission('camo');
      }else if(!enemy.miniBoss)countMission('boss');
      if(sourceTower){sourceTower.pops=(sourceTower.pops||0)+1;recordMastery(sourceTower.type,'pops',1);}
      if(sourceHero){sourceHero.pops=(sourceHero.pops||0)+1;grantHeroXp(enemy.kind==='boss'?75:(enemy.elite?5:2));}
      const p=pointAt(enemy.d,enemy.path);
      if(!source.isShadowSummon&&(feared&&fearSource||source.summonOnKill))summonShadowBalloon(enemy,feared&&fearSource?fearSource:source);
      if(enemy.kind==='boss'){
        sfx('boss');
        playMusicTheme(state.map);
        const earned=relicIncome(Math.max(1,Math.round(enemy.reward*(source.popRewardMultiplier||1))),enemy.round);addWallet(rewardOwner,earned);
        const cans=enemy.eventBoss?(eventRules().cans[enemy.encounter-1]||0):enemy.miniBoss?0:1;
        const bonusCoins=Math.round(20*currentDifficulty().coinMultiplier);
        const reward={key:'boss-'+enemy.id,cans,bossKill:Boolean(enemy.eventBoss&&enemy.raidBoss!=='eclipse'),eclipseKill:enemy.raidBoss==='eclipse'};
        if(isTraining()||scenario){
          spawnFloatText(p.x,p.y-18,`👑 +🐟 ${earned}`,'#ffd36b');
        }else if(canCheckpoint()&&state.waveActive){
          state.pendingBossRewards.push({...reward,coins:bonusCoins});
          setMsg($T`👑 Você derrotou ${enemy.name}! +🐟 ${earned}.`+' '+$t('Moedas e latas entram quando o campo ficar livre.'));
        }else{
          if(cans)recordProgressReward(reward,false);
          profile.coins+=bonusCoins;saveProfile();
          spawnFloatText(p.x,p.y-18,`👑 +🐟 ${earned} • +🪙${bonusCoins}`,'#ffd36b');
          setMsg($T`👑 Você derrotou ${enemy.name}! +🐟 ${earned} • +🪙${bonusCoins} • 🥫 +${cans} latas. Veja suas conquistas no Perfil.`);
        }
      }else{
        sfx('pop');
        const earned=relicIncome(Math.max(1,Math.round(enemy.reward*(source.popRewardMultiplier||1))),enemy.round);addWallet(rewardOwner,earned);
        spawnFloatText(p.x,p.y-14,`🐟 +${earned}`,enemy.elite?'#ffd36b':'#ffe89a');
      }
    }
    return true;
  }

  function applyBurn(enemy,burn,source){
    if(!enemy||enemy.dead||!burn)return;
    enemy.burn={damage:burn.damage||1,interval:burn.interval||2,ticks:burn.ticks||4,timer:burn.interval||2,source};
    const p=pointAt(enemy.d,enemy.path);spawnFloatText(p.x,p.y-24,$t('🔥 queimando'),'#ff9b63');
  }

  function processFarmIncome(){
    applyEclipseAuras(0);
    const awards=[];
    while(state.lastFarmPaidWave<state.wave){
      const next=state.lastFarmPaidWave+1;
      const stillExists=state.enemies.some(e=>!e.dead&&e.round===next)||state.spawn.some(e=>e.round===next);
      if(stillExists)break;
      state.lastFarmPaidWave=next;
      if(state.hero)grantHeroXp(38+next*4);
      const farms=state.towers.filter(t=>types[t.type]?.farm&&!t.eclipseStunned);
      let cash=0;const cashByOwner={};
      const credit=(owner,amount,scale=true)=>{if(scale)amount=relicIncome(amount,next);const id=owner||'host';cash+=amount;cashByOwner[id]=(cashByOwner[id]||0)+amount;return amount;};
      const merchantBoost=state.hero?.type==='merchant'&&(state.hero.farmBoostWaves||0)>0;
      for(const farm of farms){
        let income=towerStats(farm).farmIncome||0;
        if(merchantBoost)income=Math.round(income*2);
        income=credit(farm.owner,income);
        farm.incomeGenerated=(farm.incomeGenerated||0)+income;recordMastery(farm.type,'income',income);
        spawnFloatText(farm.x,farm.y-28,`🎣 +🐟 ${income}`,'#ffcf8a');
      }
      if(state.hero?.type==='merchant'){
        const hIncome=credit(state.hero.owner,heroStats(state.hero).farmIncome||0);state.hero.incomeGenerated=(state.hero.incomeGenerated||0)+hIncome;
        spawnFloatText(state.hero.x,state.hero.y-30,`🐟 +${hIncome}`,HEROES.merchant.color);
        if(merchantBoost)state.hero.farmBoostWaves=Math.max(0,(state.hero.farmBoostWaves||0)-1);
      }
      if(cash>0&&synergyActive('fishMarket')&&next%5===0){
        const festival=Math.max(1,Math.round(cash*.35));
        const baseCash=Math.max(1,cash);for(const [owner,amount] of Object.entries({...cashByOwner}))credit(owner,Math.round(festival*(amount/baseCash)),false);
        const fx=state.hero||farms[0];if(fx)spawnFloatText(fx.x,fx.y-52,`🎣🐟 FESTIVAL +${festival}`,'#ffe0a1');
        setMsg($T`🎣🐟 Mercado de Peixes: Festival do Salmão! +${festival} salmões de renda extra na rodada ${next}.`);
      }
      if(cash>0){for(const [owner,amount] of Object.entries(cashByOwner))addWallet(owner,amount);awards.push({wave:next,cash});}
    }
    return awards;
  }

  function settleCalledWaves(){
    if(state.pendingClearCash<=0&&state.pendingWaveXp<=0)return{levels:[],xp:0,cash:0};
    const cash=state.pendingClearCash,xp=state.pendingWaveXp;
    state.pendingClearCash=0;state.pendingWaveXp=0;
    addAllWallets(cash);
    const levels=grantXp(xp);
    return{levels,xp,cash};
  }

  function processClearedRounds(){
    if(!isInfinite())return[];
    const awards=[];
    let advanced=false;
    while(state.lastClearedWave<state.wave){
      const next=state.lastClearedWave+1;
      const stillExists=state.enemies.some(e=>!e.dead&&e.round===next)||state.spawn.some(e=>e.round===next);
      if(stillExists)break;
      state.lastClearedWave=next;advanced=true;
      if(profile.infiniteBest[state.map][state.difficulty]<next)profile.infiniteBest[state.map][state.difficulty]=next;
      if(next%10===0&&!state.paidMilestones.has(next)){
        const coins=infiniteMilestoneReward(next);
        state.paidMilestones.add(next);profile.coins+=coins;awards.push({wave:next,coins});
        sfx('win');setMsg($T`🪙 Marco do Infinito! Rodada ${next} concluída: +${coins} moedas permanentes. Próximo prêmio na rodada ${next+10}.`);
      }
    }
    if(advanced)saveProfile();
    return awards;
  }

  function isObjectiveCampaign(){return state.mode==='campaign'&&!scenario&&state.matchPlayers===1&&!roomBusy();}
  function objectiveStats(){return Fieldwork.mapObjectiveStats(state.towers,state.soldTowers,state.hero);}
  function completeMap(){
    if(isRogue()){completeRogueStage();return;}
    if(state.rewardGranted)return;
    state.rewardGranted=true;state.completed=true;state.waveActive=false;
    if(scenario){
      const coins=Fieldwork.awardScenario(profile,scenario);
      if(scenario===Fieldwork.intro)endMatchTutorial();
      saveProfile();updateStats();showResult(true,{coins});
      return;
    }
    clearCheckpoint();
    const random=isRandom();
    if(!random){
      countMission('win');
      if(new Set(state.towers.map(t=>EventRules.categoryOf(t.type))).size>=2)countMission('mixedWin');
    }
    settleMissionCounts();
    const map=currentMap(),diff=currentDifficulty(),data=profile.maps[state.map];
    const newStar=!random&&!data.cleared[state.difficulty];
    if(!random){
      data.cleared[state.difficulty]=true;data.wins=(data.wins||0)+1;
      recordProgressReward({key:'map-clear',cans:0,mapClear:state.map,difficulty:state.difficulty,firstClearXp:Fieldwork.firstVictoryXp(state.difficulty)},false);
    }
    const coinReward=Math.round(map.clearCoins*diff.coinMultiplier)+(newStar?35:0);
    const firstClearBonusXp=newStar?Fieldwork.firstVictoryXp(state.difficulty):0;
    const xpReward=diff.clearXp+firstClearBonusXp;
    profile.coins+=coinReward;
    const objectiveAwards=Fieldwork.awardMapObjectives(profile,{map:state.map,difficulty:state.difficulty,
      rounds:matchRounds(),priceMultiplier:towerPriceMultiplier(state.map),stats:objectiveStats(),
      eligible:isObjectiveCampaign()&&state.objectivesVersion===1,victory:true});
    const objectiveCoins=objectiveAwards.reduce((sum,o)=>sum+o.coins,0);
    const levels=grantXp(xpReward);
    const secretUnlocks=discoverSecretUnlocks();
    const marketCoins=settleMarketDeals(true);
    saveProfile();
    const levelText=levels.length?$T` • 🎖️ Subiu para o nível ${profile.level}!`:'';
    setMsg($T`🏆 ${map.name} • ${diff.name} concluído! ${newStar?$t('⭐ Nova estrela! '):''}+🪙 ${coinReward+objectiveCoins} • +${xpReward} XP${levelText}`);
    updateStats();
    showResult(true,{coins:coinReward+objectiveCoins+marketCoins,xp:xpReward,objectiveAwards,firstClearBonusXp});
    if(secretUnlocks.length)setTimeout(()=>queueSecretReveals(secretUnlocks),450);
  }

  function completeBossEvent(){
    if(state.rewardGranted)return;
    state.rewardGranted=true;state.completed=true;state.waveActive=false;
    clearCheckpoint();settleMissionCounts();
    const eclipse=state.eventBossId==='eclipse',short=state.eventVariant==='easy',format=eventRules();
    recordProgressReward({key:'event-clear',cans:0,eventEasyWin:short&&!eclipse,eclipseEasyWin:short&&eclipse,
      eventWin:!short&&!eclipse&&state.eventVariant==='normal',insaneWin:!eclipse&&state.eventVariant==='insane',
      eclipseWin:!short&&eclipse,eclipseInsaneWin:eclipse&&state.eventVariant==='insane',eclipsePureWin:!short&&eclipse&&state.bossHealing<=1e-6},false);
    const diff=currentDifficulty(),coinReward=Math.round(format.clearCoins*diff.coinMultiplier),xpReward=Math.round(format.clearXp*diff.xpMultiplier);
    profile.coins+=coinReward;const levels=grantXp(xpReward),marketCoins=settleMarketDeals(true);saveProfile();
    const levelText=levels.length?$T` • 🎖️ Subiu para o nível ${profile.level}!`:'';
    setMsg('👑 '+$t('EVENTO CONCLUÍDO')+' · '+$t(format.name)+' · '+format.bossRounds.length+'/'+format.bossRounds.length+' · +🪙 '+coinReward+' • +'+xpReward+' XP'+levelText);
    updateStats();showResult(true,{coins:coinReward+marketCoins,xp:xpReward,bossHunt:true});
  }

  function applyEclipseAuras(dt){
    for(const unit of state.towers)unit.eclipseStunned=false;
    if(state.relics.domain>0)return;
    for(const boss of state.enemies){
      if(boss.dead||boss.raidBoss!=='eclipse')continue;
      const result=EventRules.aura(boss,state.towers,dt,pointAt,combatPosition);
      for(const unit of result.targets)unit.eclipseStunned=true;
      state.bossHealing+=result.healed;
    }
  }

  function recordLeak(enemy,livesLost){
    if(livesLost<=0||isTraining())return;
    const round=enemy.round;
    if(!leaksByRound.has(round))leaksByRound.set(round,{round,lives:0,routes:{}});
    const entry=leaksByRound.get(round),path=enemy.path??0;
    const route=entry.routes[path]??={lives:0,enemies:{}};
    const type=enemy.eventBoss?enemy.raidBoss:enemy.miniBoss?'miniBoss':enemy.kind==='boss'?'campaignBoss':enemy.kind;
    const key=enemy.elite?type+':elite':type;
    const tier=enemy.kind==='boss'?null:tierIndex(enemy.hp);
    const totalKey=key+':'+tier,total=state.leakTotals[totalKey]??={type,elite:Boolean(enemy.elite),tier,lives:0,count:0};
    total.lives+=livesLost;total.count++;
    route.enemies[key]=(route.enemies[key]||0)+1;
    route.lives+=livesLost;
    entry.lives+=livesLost;
    const worst=state.worstLeak;
    if(!worst||entry.lives>worst.lives||(entry.lives===worst.lives&&entry.round<worst.round))state.worstLeak=entry;
  }

  function renderLeakLeaders(){
    const leaders=Fieldwork.leakLeaders(state.leakTotals).filter(row=>Object.hasOwn(BALLOON_GUIDE,row.type));
    if(!leaders.length)return '';
    const esc=EventRules.escape;
    return '<section class="leak-leader-report"><h4>'+$t(leaders.length===1?'Balão que mais tirou vidas':'Balões que mais tiraram vidas')+'</h4>'+
      (state.leakReportComplete?'':'<p>'+$t('Desde a retomada deste save.')+'</p>')+
      (leaders.length>1?'<p>'+$t('Empate na maior perda de vidas.')+'</p>':'')+'<ul>'+leaders.map(row=>{
        const name=row.type==='campaignBoss'?(BOSS_NAMES[state.map]||BALLOON_GUIDE[row.type].name):BALLOON_GUIDE[row.type].name;
        const tier=Number.isInteger(row.tier)&&TIERS[row.tier]?TIERS[row.tier].name:'';
        return '<li><b>'+esc(name)+(tier?' · '+esc(tier):'')+(row.elite?' · '+esc(BALLOON_GUIDE.elite.name):'')+'</b><span>'+$t('Vidas retiradas')+': <strong>'+row.lives+'</strong> · '+$t('Quantidade que escapou')+': '+row.count+'</span></li>';
      }).join('')+'</ul></section>';
  }
  function renderDefeatReport(){
    const worst=state.worstLeak;
    if(!worst?.routes||!Number.isInteger(worst.round)||!Number.isInteger(worst.lives))return renderLeakLeaders();
    const map=currentMap(),escape=EventRules.escape;
    const routeLabels=map===maps.church?['Saída à direita','Saída embaixo']
      :map.paths?.length>1?['Rota superior','Rota inferior']:['Rota única'];
    const formatLost=lives=>lives+' '+$t(lives===1?'vida perdida':'vidas perdidas');
    const routes=routeLabels.map((label,path)=>{
      const route=worst.routes[path];
      if(!route?.enemies||!Number.isInteger(route.lives))return '';
      const enemies=Object.entries(route.enemies).map(([key,count])=>{
        const [type,variant]=key.split(':');
        if(!Object.hasOwn(BALLOON_GUIDE,type)||!Number.isInteger(count))return '';
        const name=type==='campaignBoss'?(BOSS_NAMES[state.map]||BALLOON_GUIDE[type].name):BALLOON_GUIDE[type].name;
        return count+'× '+escape(name)+(variant==='elite'?' ('+BALLOON_GUIDE.elite.name+')':'');
      }).filter(Boolean);
      return '<li><strong>'+$t(label)+' · '+formatLost(route.lives)+'</strong><span>'+enemies.join(' · ')+'</span></li>';
    }).join('');
    return renderLeakLeaders()+'<section class="defeat-report" aria-labelledby="defeat-report-title">'
      +'<h4 id="defeat-report-title">'+$t('Rodada com mais vidas perdidas')+'</h4>'
      +'<p><strong>'+$t('Rodada')+' '+worst.round+' · '+formatLost(worst.lives)+'</strong></p>'
      +'<p>'+$t('Inimigos que escaparam')+'</p><ul>'+routes+'</ul></section>';
  }

  function renderMatchReport(victory,objectiveAwards=[]){
    const root=$('#result-details');if(!root)return;
    const report=EventRules.report([...state.towers,...state.soldTowers],state.hero,state.bossHealing),esc=EventRules.escape;
    const number=n=>Math.round(n).toLocaleString('pt-BR'),owner=id=>id==='host'?'Anfitrião':('Jogador '+id.replace('p',''));
    const table=(rows,unit=false)=>'<div class="report-scroll"><table><thead><tr><th>'+(unit?'Gatinho / jogador':'Jogador')+'</th><th>Dano</th><th>🐟 Produção</th><th>Cura alimentada</th></tr></thead><tbody>'+rows.map(row=>'<tr><td>'+esc(unit?(row.type.startsWith('hero:')?'Herói '+(HEROES[row.type.slice(5)]?.name||row.type):(types[row.type]?.name||row.type))+' · '+owner(row.owner)+(row.sold?' (vendido)':''):owner(row.owner))+'</td><td>'+number(row.damage)+'</td><td>'+number(row.income)+'</td><td>'+number(row.healing)+'</td></tr>').join('')+'</tbody></table></div>';
    root.innerHTML=(victory?'':renderDefeatReport())+'<h4>Resumo da equipe</h4><p>🌑 Vida recuperada pelo boss: '+number(report.bossHealing)+' HP. Dano inclui escudos; produção conta fazendas e habilidades, não salmões por estouros.</p>'+(report.rows.length?table(report.players)+'<h4>Contribuição de cada gatinho</h4>'+table(report.rows,true):'<p>Nenhum gatinho foi colocado nesta partida.</p>');
    if(isObjectiveCampaign()&&state.objectivesVersion===1)root.insertAdjacentHTML('afterbegin',
      '<section class="map-objectives result-objectives"><h4>'+$t('Objetivos opcionais do mapa')+'</h4>'+
      mapObjectiveMarkup(state.map,state.difficulty,{stats:objectiveStats(),victory,earned:objectiveAwards,rounds:matchRounds()})+'</section>');
    if(state.marketDeals.length)root.insertAdjacentHTML('beforeend','<section class="market-history"><h4>🛒 '+$t('Acordos desta partida')+'</h4>'+state.marketDeals.map(deal=>{
      const offer=Fieldwork.marketOffer(deal.offerId);
      return '<article><b>'+offer.icon+' '+$t(offer.name)+'</b><span>'+marketDealStatus(deal)+'</span></article>';
    }).join('')+'</section>');
  }

  function tickEnemyBurn(e,dt){
      if(e.burn&&e.burn.ticks>0&&!e.dead){
        e.burn.timer-=dt;
        while(e.burn&&e.burn.timer<=0&&e.burn.ticks>0&&!e.dead){
          e.burn.timer+=e.burn.interval;e.burn.ticks--;
          damageEnemy(e,e.burn.damage,e.burn.source);
          if(!e.dead){const bp=pointAt(e.d,e.path);spawnFloatText(bp.x,bp.y-20,'🔥 -1','#ff8b63');}
        }
        if(e.burn&&e.burn.ticks<=0)e.burn=null;
      }
  }

  function updateCampaignAuras(dt,frozen){
    for(const t of state.towers)t.colossusSuppression=false;
    if(frozen)return;
    for(const e of state.enemies){
      if(e.dead||!['furnace','beacon'].includes(e.colossus))continue;const p=pointAt(e.d,e.path);
      if(e.colossus==='beacon')for(const t of state.towers){const q=t.type==='pilot'?Expansion.flight(t,t.flightClock||0,W,H):t;if(Math.hypot(q.x-p.x,q.y-p.y)<=125)t.colossusSuppression=true;}
      else for(const target of state.enemies){if(target.dead||target.kind==='boss'||target.armored||target.hp>=target.maxHp)continue;const q=pointAt(target.d,target.path);if(Math.hypot(q.x-p.x,q.y-p.y)<=105)target.hp=Math.min(target.maxHp,target.hp+target.maxHp*.05*dt);}
    }
  }
  function combatPosition(t){return t.type==='pilot'?Expansion.flight(t,t.flightClock||0,W,H):t;}
  function updatePilot(t,st,dt){
    t.flightClock=(t.flightClock||0)+dt;
    if(!state.waveActive||t.eclipseStunned||(t.stunTimer||0)>0||!st.tractorCount)return;
    t.tractorClock=(t.tractorClock??st.tractorCooldown)-dt;if(t.tractorClock>0)return;
    const targets=state.enemies.filter(e=>!e.dead&&e.kind!=='boss'&&(!e.camo||e.revealed||st.detectsCamo)&&(!e.armored||st.tractorArmor)).sort((a,b)=>b.d/pathTotal(b.path)-a.d/pathTotal(a.path)).slice(0,st.tractorCount);
    if(!targets.length)return;t.tractorClock=st.tractorCooldown;
    const ship=Expansion.flight(t,t.flightClock,W,H);
    for(const e of targets){const p=pointAt(e.d,e.path);e.d=st.tractorReturn?0:Math.max(0,e.d-150);state.lightning.push({points:[ship,p,pointAt(e.d,e.path)],life:.6,maxLife:.6,color:'#8ee5d1',kind:'tractor'});}
    recordMastery(t.type,'actions',targets.length);spawnFloatText(ship.x,ship.y-26,$t('RETORNO')+' ×'+targets.length,'#b0f2dd');
  }

  function update(dt,now){
    updateParticles(dt);
    if(state.paused||state.connectionPaused||state.lives<=0||state.completed)return;
    const frozen=state.relics.domain>0;Rogue.tickRelics(state.relics,dt,state.waveActive);

    for(const id of['frenzy','focus','blizzard'])state.effects[id]=Math.max(0,state.effects[id]-dt);
    state.powerUiClock+=dt;
    if(state.powerUiClock>=.12){state.powerUiClock=0;renderHotbar();renderEffects();if(state.selectedTower)updateUpgradePanel();}

    state.spawn.forEach(s=>s.at-=frozen?0:dt);
    const ready=frozen?[]:state.spawn.filter(s=>s.at<=0);
    if(!frozen)state.spawn=state.spawn.filter(s=>s.at>0);
    ready.forEach(s=>state.enemies.push({...s,id:state.nextEnemyId++}));
    if(ready.length&&!isTraining()&&Fieldwork.discover(profile.discoveries,ready))saveProfile();

    updateCamoReveals();

    state.enemies.forEach(e=>{
      if(frozen){tickEnemyBurn(e,dt);return;}
      if(e.colossus)e.colossusTime=(e.colossusTime||0)+dt;
      e.slowTimer=Math.max(0,(e.slowTimer||0)-dt);
      if(e.slowTimer<=0)e.slowFactor=1;
      e.rootTimer=Math.max(0,(e.rootTimer||0)-dt);
      tickVineControl(e,dt);
      e.markTimer=Math.max(0,(e.markTimer||0)-dt);
      if(e.markTimer<=0)e.markBonus=0;
      e.sniperMarkTimer=Math.max(0,(e.sniperMarkTimer||0)-dt);
      e.fearTimer=Math.max(0,(e.fearTimer||0)-dt);
      if(e.fearTimer<=0){e.fearBonus=0;e.fearSource=null;}
      e.powderTimer=Math.max(0,(e.powderTimer||0)-dt);
      e.frozenCircuitCd=Math.max(0,(e.frozenCircuitCd||0)-dt);
      e.arcaneBloomCd=Math.max(0,(e.arcaneBloomCd||0)-dt);
      e.alchemyStageTimer=Math.max(0,(e.alchemyStageTimer||0)-dt);
      if(e.alchemyStageTimer<=0&&e.alchemyStage){e.alchemyStage=0;e.plasmaCatalystHits=0;}
      if(e.eventBoss)e.blockedFxTimer=Math.max(0,(e.blockedFxTimer||0)-dt);
      tickEnemyBurn(e,dt);
      if(e.temporalMark&&!e.dead){
        e.temporalMark.timer-=dt;
        if(e.temporalMark.timer<=0){
          const from=Math.max(0,e.temporalMark.snapshotD||0),before=e.d;
          e.d=e.kind==='boss'?Math.max(0,before-(before-from)*.5):Math.min(before,from);
          const tp=pointAt(e.d,e.path);spawnFloatText(tp.x,tp.y-25,'⏳ REWIND','#9de7ff');
          if((e.temporalArcaneDamage||0)>0){
            const blast=Math.min(e.temporalArcaneDamage,Math.max(4,(e.maxHp||20)*.28)),src=e.temporalArcaneSource||{detectsCamo:true,breaksArmor:true};
            state.enemies.forEach(other=>{if(other.dead)return;const op=pointAt(other.d,other.path);if(Math.hypot(op.x-tp.x,op.y-tp.y)<=72)damageEnemy(other,blast,src);});
            state.pulses.push({x:tp.x,y:tp.y,range:72,life:.45,maxLife:.45,color:'#c9adff'});
            spawnFloatText(tp.x,tp.y-42,$t('✨ PARADOXO!'),'#e5d6ff');
            e.temporalArcaneDamage=0;e.temporalArcaneSource=null;e.temporalArcaneCharges=0;
          }
          e.temporalMark=null;
        }
      }
      if(e.rootTimer<=0)e.d+=e.speed*enemyMovementFactor(e)*dt;
      if((e.kind==='regen'||e.kind==='boss')&&!e.eventBoss&&!e.armored){
        e.regenPause=Math.max(0,(e.regenPause||0)-dt);
        if(e.regenPause<=0&&e.hp<e.maxHp)e.hp=Math.min(e.maxHp,e.hp+e.maxHp*.045*dt);
      }
    });
    applyEclipseAuras(dt);
    updateSpecialEnemies(dt);
    updateShadowBloons(dt);
    state.enemies=state.enemies.filter(e=>{
      if(e.dead)return false;
      if(e.d>=pathTotal(e.path)){
        const p=pointAt(pathTotal(e.path),e.path);
        const livesBefore=state.lives;
        if(e.kind==='boss'&&e.miniBoss){
          const lost=Math.min(state.lives,8);state.lives=Math.max(0,state.lives-lost);
          spawnFloatText(p.x,p.y-18,$T`👹 -${lost} vidas`,'#f29b54');
          sfx('bossleak');
        }else if(e.kind==='boss'){
          // O chefão final que escapa tira TODAS as vidas restantes na hora.
          state.lives=0;
          spawnFloatText(p.x,p.y-18,$t('💀 Chefão escapou!'),'#ff5b5b');
          sfx('bossleak');
          playMusicTheme(state.map);
        }else{
          // Cada balão tira vidas conforme a cor/tier dele no momento em que escapa
          // (a mesma escala Vermelho=1..Preto=6 usada na cor do balão em jogo).
          const lost=tierIndex(e.hp)+1;
          state.lives=Math.max(0,state.lives-lost);
          spawnFloatText(p.x,p.y-14,`💔 -${lost}`,'#ff5b5b');
          sfx('leak');
        }
        recordLeak(e,livesBefore-state.lives);
        return false;
      }
      return true;
    });

    updateCampaignAuras(dt,frozen);
    const speedBoost=effectActive('frenzy')?2:1,damageBoost=effectActive('focus')?2:1;
    state.screenShake=Math.max(0,state.screenShake-dt*18);
    state.towers.forEach(t=>{t.recoil=Math.max(0,(t.recoil||0)-dt*5.5);t.attackFlash=Math.max(0,(t.attackFlash||0)-dt*7);t.stunTimer=Math.max(0,(t.stunTimer||0)-dt);});
    if(state.hero){state.hero.recoil=Math.max(0,(state.hero.recoil||0)-dt*5.5);state.hero.attackFlash=Math.max(0,(state.hero.attackFlash||0)-dt*7);state.hero.stunTimer=Math.max(0,(state.hero.stunTimer||0)-dt);}
    state.enemies.forEach(e=>e.hitFlash=Math.max(0,(e.hitFlash||0)-dt*8));
    state.impactFx.forEach(f=>f.life-=dt);state.impactFx=state.impactFx.filter(f=>f.life>0);
    state.muzzleFx.forEach(f=>f.life-=dt);state.muzzleFx=state.muzzleFx.filter(f=>f.life>0);
    state.towers.forEach(t=>{
      t.masteryAbilityCd=Math.max(0,(t.masteryAbilityCd||0)-dt);t.masteryBuffTimer=Math.max(0,(t.masteryBuffTimer||0)-dt);
      if(t.type==='mister'){
        if(!t.misterQuit){
          t.misterTime=(t.misterTime||0)+dt;
          if(t.misterTime>=MISTER_QUIT_SECONDS){t.misterQuit=true;spawnFloatText(t.x,t.y-34,$t('🎮 Saiu pra jogar'),'#7ee36b');setMsg($t('Mister largou a defesa: agora ele só quer saber de Minecraft.'));if(state.selectedTower===t.id)updateUpgradePanel();}
        }
        if(t.misterQuit)return;
      }
      const st=towerStats(t);
      if(t.type==='pilot')updatePilot(t,st,dt);
      if(st.farm||st.supportOnly)return;
      if((t.stunTimer||0)>0||t.eclipseStunned)return;

      {
        const facing=st.rootHold?controlTargets(t,st)[0]:(st.fullAoe?targetsInRange(t,st)[0]:targetFor(t,st));
        if(facing){
          const p=pointAt(facing.d,facing.path);
          const desired=Math.atan2(p.y-t.y,p.x-t.x);
          t.angle=stepAngleTowards(t.angle||0,desired,TOWER_TURN_RATE*dt);
        }
      }

      if(t.type==='celestial'&&st.normalizeField&&state.waveActive){
        t.normalizeCooldown=Math.max(0,(t.normalizeCooldown||0)-dt);
        if(t.normalizeCooldown<=0){
          const candidate=state.enemies.filter(e=>{
            if(e.dead||e.kind==='boss'||SPECIAL_ENEMY_INFO[e.kind]||(!e.camo&&!e.armored))return false;
            const p=pointAt(e.d,e.path);return Math.hypot(p.x-t.x,p.y-t.y)<=st.range&&hasLineOfSight(t,p);
          }).sort((a,b)=>b.d-a.d)[0];
          if(candidate){
            const p=pointAt(candidate.d,candidate.path);
            if(candidate.camo){candidate.camo=false;candidate.revealed=true;spawnFloatText(p.x,p.y-28,$t('👁 NORMALIZADO'),'#f5e7a6');}
            if(candidate.armored){breakArmor(candidate);spawnFloatText(p.x,p.y-42,$t('✨ BLINDAGEM REMOVIDA'),'#f5e7a6');}
            t.normalizeCooldown=1.5;
          }
        }
      }else if(t.type==='celestial')t.normalizeCooldown=0;

      if(t.type==='demonking'&&state.waveActive){
        t.fearCooldown=(Number.isFinite(t.fearCooldown)?t.fearCooldown:1.4)-dt;
        if(t.fearCooldown<=0){applyDemonFear(t,st,false);t.fearCooldown=st.fearInterval||11;}
      }

      if(t.type==='sniper'&&st.airstrike&&state.waveActive){
        if(!Number.isFinite(t.planeTimer))t.planeTimer=0;
        if(!Number.isFinite(t.planeLastWave))t.planeLastWave=state.wave;
        t.planeTimer+=dt;
        const waveDue=state.wave-t.planeLastWave>=2,timeDue=t.planeTimer>=25;
        if((waveDue||timeDue)&&state.enemies.some(e=>!e.dead))launchObserverPlane(t,st);
      }

      t.cool-=dt*(st.rootHold?1:speedBoost);
      if(t.cool>0)return;

      if(st.rootHold){
        const targets=controlTargets(t,st);
        if(!targets.length)return;
        t.cool=st.rate;triggerAttackFx(t,st,'vine');
        for(const enemy of targets){
          applyVineControl(enemy,st);recordMastery(t.type,'actions',1);if(st.damage>0)damageEnemy(enemy,st.damage*damageBoost,st);
          if(st.burn)applyBurn(enemy,st.burn,st);
          if(st.markBonus)applyTargetMark(enemy,st);
          const ep=pointAt(enemy.d,enemy.path);
          state.pulses.push({x:ep.x,y:ep.y,range:enemy.kind==='boss'?42:28,life:.42,maxLife:.42,color:st.color,kind:'vine'});
          spawnFloatText(ep.x,ep.y-24,$t(enemy.kind==='boss'?'🌿 lento':'🌿 preso'),st.color);
        }
        return;
      }

      if(st.chainTargets&&t.type==='electric'){
        const first=targetFor(t,st);if(!first)return;
        t.cool=st.rate;triggerAttackFx(t,st,'electric');
        const chain=chainTargetsFrom(first,t,st),points=[{x:t.x,y:t.y}];
        chain.forEach((enemy,i)=>{
          const ep=pointAt(enemy.d,enemy.path);points.push(ep);
          const falloff=[1,.78,.60,.46,.36,.30][i]||.26,hitDamage=st.damage*damageBoost*falloff;
          const chilled=(enemy.slowTimer||0)>0;
          const hit=damageEnemy(enemy,hitDamage,st);
          if(hit){
            if(st.markBonus)applyTargetMark(enemy,st);
            if(hit&&st.slow&&!enemy.armored)applySlow(enemy,st.slow,st.slowFactor);
            if(chilled&&synergyActive('frozenCircuit')&&(enemy.frozenCircuitCd||0)<=0){
              enemy.frozenCircuitCd=.8;
              state.enemies.forEach(other=>{if(other.dead||other===enemy)return;const op=pointAt(other.d,other.path);if(Math.hypot(op.x-ep.x,op.y-ep.y)<=56)damageEnemy(other,hitDamage*.30,st);});
              state.pulses.push({x:ep.x,y:ep.y,range:56,life:.32,maxLife:.32,color:'#aeeaff',kind:'frost'});
              spawnFloatText(ep.x,ep.y-34,'❄️⚡','#c9f3ff');
            }
          }
        });
        state.lightning.push({points,life:.20,maxLife:.20,color:st.color,kind:'electric'});
        return;
      }

      if(st.chainTargets&&t.type==='dart'&&st.weapon==='bow'){
        const bowMode=TARGET_PRIORITIES.includes(t.priority)?t.priority:'first';
        const valid=targetsInRange(t,st).sort((a,b)=>targetPriorityScore(b,bowMode)-targetPriorityScore(a,bowMode));if(!valid.length)return;
        t.cool=st.rate;triggerAttackFx(t,st,'bow');
        const shots=Math.max(1,st.multiShot||1);
        for(let i=0;i<shots;i++){
          const target=valid[i]||valid[0],p=pointAt(target.d,target.path);
          state.shots.push({x:t.x+(i?4:-4),y:t.y,tx:p.x,ty:p.y,target:target.id,type:'arrow',sourceType:t.type,sourceStats:st,towerId:t.id,
            speed:720,damage:st.damage*damageBoost,slow:0,splash:0,color:st.color,level:Math.max(...dartPaths(t)),chainTargets:st.chainTargets,chainRadius:st.chainRadius});
        }
        return;
      }

      if(st.fullAoe){
        const targets=targetsInRange(t,st);
        if(!targets.length)return;
        t.cool=st.rate;triggerAttackFx(t,st,'frost');
        for(const enemy of targets){
          const wasSlowed=(enemy.slowTimer||0)>0;
          const dmg=st.damage*damageBoost*(wasSlowed&&st.frostVulnBonus?1+st.frostVulnBonus:1);
          const hit=damageEnemy(enemy,dmg,st);if(hit)recordMastery(t.type,'actions',1);
          if(hit&&!enemy.armored&&st.slow)applySlow(enemy,st.slow,st.slowFactor);
          if(hit&&!enemy.armored&&st.deepFreezeOnSlowed&&wasSlowed)applySlow(enemy,Math.max(1,st.slow||0),.15);
          if(hit)applyTargetMark(enemy,st);
        }
        state.pulses.push({x:t.x,y:t.y,range:st.range,life:.38,maxLife:.38,color:st.color,kind:'frost'});
        return;
      }

      if(t.type==='pilot'){
        const mode=TARGET_PRIORITIES.includes(t.priority)?t.priority:'first',targets=targetsInRange(t,st).sort((a,b)=>targetPriorityScore(b,mode)-targetPriorityScore(a,mode));if(!targets.length)return;t.cool=st.rate;const ship=Expansion.flight(t,t.flightClock||0,W,H);
        for(let i=0;i<Math.max(1,st.multiShot||1);i++){const target=targets[i%targets.length],p=pointAt(target.d,target.path);state.shots.push({x:ship.x+(i-1)*5,y:ship.y+14,tx:p.x,ty:p.y,target:target.id,type:'pilot',sourceType:'pilot',sourceStats:st,towerId:t.id,speed:800,damage:st.damage*damageBoost,slow:st.slow,splash:0,color:st.color,level:Math.max(...Expansion.unitPaths(t))});}return;
      }
      if(t.type==='celestial'){
        const valid=targetsInRange(t,st);if(!valid.length)return;
        t.cool=st.rate;triggerAttackFx(t,st,'celestial');
        const count=Math.max(1,st.droneCount||1),now=performance.now()/1000;
        for(let i=0;i<count;i++){
          const target=valid[i%valid.length],p=pointAt(target.d,target.path),a=now*.9+i*Math.PI*2/count,rr=34+(i%2)*4;
          state.shots.push({x:t.x+Math.cos(a)*rr,y:t.y+Math.sin(a)*rr*.55-4,tx:p.x,ty:p.y,target:target.id,type:'celestialDrone',sourceType:'celestial',sourceStats:st,towerId:t.id,speed:st.droneSpeed||520,damage:st.damage*damageBoost,slow:0,splash:st.splash||0,color:'#8fdcff',level:Math.max(...celestialPaths(t)),celestialReveal:st.revealsCamo,celestialStrip:st.stripArmor});
        }
        return;
      }

      if(t.type==='sniper'){
        const target=targetFor(t,st);if(!target)return;
        t.cool=st.rate;triggerAttackFx(t,st,'sniper');
        const p=pointAt(target.d,target.path),critical=st.critChance>0&&Math.random()<st.critChance;
        const shotDamage=st.damage*damageBoost*(critical?st.critMultiplier:1);
        state.shots.push({x:t.x,y:t.y,tx:p.x,ty:p.y,target:target.id,type:'sniper',sourceType:t.type,sourceStats:st,towerId:t.id,
          speed:1280,damage:shotDamage,slow:0,splash:0,color:critical?'#ffd36b':st.color,level:Math.max(...sniperPaths(t)),pierceTargets:st.pierceTargets||1,critical});
        if(critical)spawnFloatText(t.x,t.y-30,$t('🎯 CRÍTICO!'),'#ffd36b');
        return;
      }

      const target=targetFor(t,st);if(!target)return;
      t.cool=st.rate;triggerAttackFx(t,st,t.type==='burst'?'burst':t.type);
      const p=pointAt(target.d,target.path);
      state.shots.push({x:t.x,y:t.y,tx:p.x,ty:p.y,target:target.id,type:t.type==='dart'?(st.weapon==='fireSpear'?'fireSpear':st.weapon==='spear'?'spear':'dart'):t.type,sourceType:t.type,sourceStats:st,towerId:t.id,speed:st.globalRange?1150:(t.type==='boomerang'?690:t.type==='chronomancer'?560:(st.weapon==='spear'||st.weapon==='fireSpear'?650:580)),damage:st.damage*damageBoost,slow:st.slow,splash:st.splash,color:st.weapon==='fireSpear'?'#ff8b63':st.color,level:t.type==='dart'?Math.max(...dartPaths(t)):t.level,burn:st.burn,chainTargets:st.chainTargets&&t.type==='laser'?st.chainTargets:0,chainRadius:st.chainRadius,boomerangTargets:st.boomerangTargets||0,returnMultiplier:st.returnMultiplier||0,alchemyPhilosopher:t.type==='alchemist'&&(t.masteryBuffTimer||0)>0});
    });

    if(state.hero){
      const h=state.hero,st=heroStats(h),def=HEROES[h.type];
      h.skillCd=Math.max(0,(h.skillCd||0)-dt);h.ultimateCd=Math.max(0,(h.ultimateCd||0)-dt);
      h.commandTimer=Math.max(0,(h.commandTimer||0)-dt);h.ultimateTimer=Math.max(0,(h.ultimateTimer||0)-dt);
      if(!st.farm&&(h.stunTimer||0)<=0){
        h.cool-=dt*speedBoost;
        if(h.cool<=0){
          const target=targetFor(h,st);
          if(target){
            h.cool=st.rate;triggerAttackFx(h,st,h.type==='warrior'?'spear':h.type);
            const p=pointAt(target.d,target.path);
            let dmg=st.damage*damageBoost;
            if(h.type==='warrior'&&target.kind!=='boss'&&!target.armored&&target.maxHp>0&&target.hp/target.maxHp<=.12)dmg*=2.5;
            const shotType=h.type==='warrior'?'spear':h.type==='luna'?'magic':'dart';
            state.shots.push({x:h.x,y:h.y,tx:p.x,ty:p.y,target:target.id,type:shotType,sourceType:'hero',sourceStats:st,towerId:null,speed:h.type==='warrior'?760:650,damage:dmg,slow:0,splash:0,color:def.color,level:h.level,heroEffect:h.type});
          }
        }
      }
    }

    state.shots.forEach(s=>{
      const target=state.enemies.find(e=>e.id===s.target);
      if(target){const p=pointAt(target.d,target.path);s.tx=p.x;s.ty=p.y;}
      const dx=s.tx-s.x,dy=s.ty-s.y,dist=Math.hypot(dx,dy),step=s.speed*dt;
      if(dist<=step){
        s.hit=true;
        if(target){
          const source=s.sourceStats||s.sourceType;
          if(s.critical&&source&&typeof source==='object')source.critical=true;
          let impactDamage=s.damage;
          if(s.sourceType==='ninja'&&synergyActive('silentHunt')&&(target.sniperMarkTimer||0)>0){
            impactDamage*=1.5;
            const np=pointAt(target.d,target.path);spawnFloatText(np.x,np.y-38,'🎯🥷 +50%','#d6b8ff');
          }
          const hit=damageEnemy(target,impactDamage,source);
          if(hit&&s.heroEffect==='luna'){applySlow(target,2.4,.72);target.markTimer=Math.max(target.markTimer||0,3.5);target.markBonus=Math.max(target.markBonus||0,.10);}
          if(hit)applyTargetMark(target,source);
          if(hit&&s.sourceType==='sniper'&&synergyActive('silentHunt')){
            const fresh=(target.sniperMarkTimer||0)<=0;target.sniperMarkTimer=Math.max(target.sniperMarkTimer||0,3.5);
            if(fresh){const sp=pointAt(target.d,target.path);spawnFloatText(sp.x,sp.y-36,$t('🎯 ALVO DA CAÇADA'),'#cdb8ff');}
          }
          if(hit&&s.burn&&!target.dead)applyBurn(target,s.burn,source);
          if(hit&&s.slow&&!target.armored)applySlow(target,s.slow,source&&source.slowFactor);
          if(hit&&s.sourceType==='dart'&&synergyActive('improvisedArtillery')&&(target.powderTimer||0)>0){
            target.powderTimer=0;const dp=pointAt(target.d,target.path);
            state.enemies.forEach(other=>{if(other.dead||other===target)return;const op=pointAt(other.d,other.path);if(Math.hypot(op.x-dp.x,op.y-dp.y)<=58)damageEnemy(other,impactDamage*.40,source);});
            state.pulses.push({x:dp.x,y:dp.y,range:58,life:.32,maxLife:.32,color:'#ffb16d',kind:'blast'});spawnFloatText(dp.x,dp.y-34,$t('🐱💥 ESTILHAÇOS'),'#ffd19b');
          }
          if(hit&&s.sourceType==='wizard'&&synergyActive('enchantedForest')&&(target.rootTimer||0)>0&&(target.arcaneBloomCd||0)<=0){
            target.arcaneBloomCd=1.05;const wp=pointAt(target.d,target.path);
            state.enemies.forEach(other=>{if(other.dead)return;const op=pointAt(other.d,other.path);if(Math.hypot(op.x-wp.x,op.y-wp.y)<=68)damageEnemy(other,impactDamage*.55,source);});
            state.pulses.push({x:wp.x,y:wp.y,range:68,life:.36,maxLife:.36,color:'#bca8ff',kind:'rune'});spawnFloatText(wp.x,wp.y-34,$t('🌿✨ FLOR ARCANA'),'#e1d7ff');
          }
          if(hit&&s.sourceType==='laser'&&synergyActive('plasmaCatalyst')&&(target.alchemyStage||0)>0){
            target.plasmaCatalystHits=(target.plasmaCatalystHits||0)+1;
            if(target.plasmaCatalystHits>=4){target.plasmaCatalystHits=0;const lp=pointAt(target.d,target.path),blast=Math.max(2.5,impactDamage*2.4);
              state.enemies.forEach(other=>{if(other.dead)return;const op=pointAt(other.d,other.path);if(Math.hypot(op.x-lp.x,op.y-lp.y)<=62)damageEnemy(other,blast,source);});
              target.alchemyStage=0;state.pulses.push({x:lp.x,y:lp.y,range:62,life:.33,maxLife:.33,color:'#c6ff79'});spawnFloatText(lp.x,lp.y-34,$t('🔴🧪 CATALISADO!'),'#e4ff9d');}
          }
          if(hit&&s.sourceType==='wizard'&&synergyActive('arcaneParadox')&&target.temporalMark){
            target.temporalArcaneCharges=Math.min(5,(target.temporalArcaneCharges||0)+1);
            target.temporalArcaneDamage=(target.temporalArcaneDamage||0)+impactDamage*.35;
            target.temporalArcaneSource=source;
          }
          if(hit&&s.sourceType==='boomerang'){
            const center=pointAt(target.d,target.path),near=state.enemies.filter(e=>{if(e.dead||e===target)return false;const ep=pointAt(e.d,e.path);return Math.hypot(ep.x-center.x,ep.y-center.y)<=150;}).sort((a,b)=>{const ap=pointAt(a.d,a.path),bp=pointAt(b.d,b.path);return Math.hypot(ap.x-center.x,ap.y-center.y)-Math.hypot(bp.x-center.x,bp.y-center.y);}).slice(0,Math.max(0,(s.boomerangTargets||3)-1));
            const hitList=[target,...near];near.forEach(e=>damageEnemy(e,s.damage*.82,source));hitList.forEach(e=>{if(e.dead)return;const chilled=(e.slowTimer||0)>0&&synergyActive('glacialReturn'),mult=(s.returnMultiplier||.58)*(chilled?1.35:1);damageEnemy(e,s.damage*mult,source);if(chilled&&!e.armored)applySlow(e,1.2,.38);});
            if(hitList.some(e=>(e.slowTimer||0)>0)&&synergyActive('glacialReturn')){const bp=pointAt(target.d,target.path);spawnFloatText(bp.x,bp.y-40,$t('🪃❄️ RETORNO GLACIAL'),'#c7f1ff');}
            const pts=[{x:s.x,y:s.y},...hitList.map(e=>pointAt(e.d,e.path)),{x:s.x,y:s.y}];state.lightning.push({points:pts,life:.22,maxLife:.22,color:'#f3c168',kind:'boomerang'});
          }
          if(hit&&s.sourceType==='alchemist'){
            const full=s.alchemyPhilosopher,stage=full?3:((target.alchemyStage||0)%3)+1,ap=pointAt(target.d,target.path);
            if(stage===1||full){applyBurn(target,{damage:source.alchemyPoison||.65,interval:1.1,ticks:4},source);spawnFloatText(ap.x,ap.y-24,$t('🧪 VENENO'),'#9df36f');}
            if(stage===2||full){target.markTimer=Math.max(target.markTimer||0,4.5);target.markBonus=Math.max(target.markBonus||0,source.alchemyMark||.14);spawnFloatText(ap.x,ap.y-24,$t('⚗️ FRAQUEZA'),'#d0ff8a');}
            if(stage===3||full){const radius=Math.max(72,source.splash||58)*1.35;state.enemies.forEach(e=>{if(e.dead)return;const ep=pointAt(e.d,e.path);if(Math.hypot(ep.x-ap.x,ep.y-ap.y)<=radius)damageEnemy(e,s.damage*(source.alchemyExplosion||1.45),source);});state.pulses.push({x:ap.x,y:ap.y,range:radius,life:.38,maxLife:.38,color:'#b7ff75'});spawnFloatText(ap.x,ap.y-30,$t('💥 REAÇÃO!'),'#e8ff9d');}
            target.alchemyStage=full?0:stage;
            target.alchemyStageTimer=full?0:8;
          }
          if(hit&&s.sourceType==='chronomancer'){
            if(!target.temporalMark)target.temporalMark={timer:source.temporalDelay||3.2,snapshotD:target.d};if(!target.armored)applySlow(target,Math.max(1,source.slow||1.3),source.slowFactor||.72);const cp=pointAt(target.d,target.path);spawnFloatText(cp.x,cp.y-24,$t('⏳ MARCADO'),'#9de7ff');
          }
          if(hit&&s.sourceType==='demonking'){const dp=pointAt(target.d,target.path);state.pulses.push({x:dp.x,y:dp.y,range:Math.max(48,s.splash||78),life:.38,maxLife:.38,color:'#b466e4',kind:'shadow'});spawnFloatText(dp.x,dp.y-32,$t('🔥🌑 FOGO SOMBRIO'),'#d48cff');}
          if(hit&&s.sourceType==='celestial'){
            const cp=pointAt(target.d,target.path);
            if(s.celestialReveal&&target.camo){target.revealed=true;spawnFloatText(cp.x,cp.y-28,$t('👁 REVELADO'),'#8fdcff');}
            if(s.celestialStrip&&target.armored&&!target.dead){
              target.celestialStripHits=(target.celestialStripHits||0)+1;
              if(target.celestialStripHits>=3){target.celestialStripHits=0;breakArmor(target);spawnFloatText(cp.x,cp.y-40,$t('✨ DESBLINDADO'),'#f5e7a6');}
              else spawnFloatText(cp.x,cp.y-40,`✨ ${target.celestialStripHits}/3`,'#f5e7a6');
            }
          }
          if(hit&&s.pierceTargets>1&&s.sourceType==='sniper'){
            const tower=state.towers.find(t=>t.id===s.towerId)||{x:s.x,y:s.y,type:'sniper'};
            const pierced=sniperPierceTargets(target,tower,source).slice(1),points=[pointAt(target.d,target.path)];
            pierced.forEach(enemy=>{
              const ep=pointAt(enemy.d,enemy.path);points.push(ep);
              const piercedHit=damageEnemy(enemy,s.damage,source);
              if(piercedHit)applyTargetMark(enemy,source);
            });
            if(points.length>1)state.lightning.push({points,life:.13,maxLife:.13,color:s.critical?'#ffd36b':'#8fe7a8',kind:'sniperPierce'});
          }
          if(hit&&s.chainTargets>1){
            const tower=state.towers.find(t=>t.id===s.towerId)||{x:s.x,y:s.y,type:s.sourceType};
            const chainStats={...(s.sourceStats||types[s.sourceType]),chainTargets:s.chainTargets,chainRadius:s.chainRadius};
            const chain=chainTargetsFrom(target,tower,chainStats).slice(1),points=[pointAt(target.d,target.path)];
            chain.forEach(enemy=>{const ep=pointAt(enemy.d,enemy.path);points.push(ep);damageEnemy(enemy,s.damage,source);});
            if(points.length>1)state.lightning.push({points,life:.15,maxLife:.15,color:'#f3bf67',kind:'arrow'});
          }
          if(hit&&s.splash){
            const center=pointAt(target.d,target.path);
            if(s.sourceType==='burst')state.pulses.push({...center,range:s.splash,life:.33,maxLife:.33,color:attackArt.burst.color,kind:'blast'});
            state.enemies.forEach(e=>{
              if(e===target||e.dead)return;
              const a=pointAt(e.d,e.path);
              if(Math.hypot(a.x-center.x,a.y-center.y)<=s.splash){const splashHit=damageEnemy(e,s.damage*.45,source);if(splashHit&&s.sourceType==='demonking'&&!e.dead)applyBurn(e,{damage:(source.burn?.damage||1.15)*.65,interval:1,ticks:3},source);}
            });
          }
        }
      }else if(dist>0){s.x+=dx/dist*step;s.y+=dy/dist*step;}
    });
    state.shots=state.shots.filter(s=>!s.hit);

    updateAirstrikes(dt);

    state.lightning.forEach(l=>l.life-=dt);
    state.lightning=state.lightning.filter(l=>l.life>0);

    state.pulses.forEach(p=>p.life-=dt);
    state.pulses=state.pulses.filter(p=>p.life>0);

    state.floatTexts.forEach(f=>{f.y-=(f.dmg?17:24)*dt;f.life-=dt;f.age=(f.age||0)+dt;});
    state.floatTexts=state.floatTexts.filter(f=>f.life>0);

    if(isTraining()){
      if(state.waveActive&&(!state.lives||!state.enemies.length&&!state.spawn.length)){
        clearTrainingTargets();setMsg($t('Teste encerrado. Ajuste sua defesa ou chame novos alvos.'));
      }
      paintFrameStats();return;
    }
    const farmAwards=processFarmIncome();
    const milestoneAwards=processClearedRounds();
    if(farmAwards.length&&(state.enemies.length||state.spawn.length)){
      const last=farmAwards[farmAwards.length-1],totalFarm=farmAwards.reduce((sum,x)=>sum+x.cash,0);
      setMsg($T`🎣 Pescadores renderam +🐟 ${totalFarm} ao concluir ${farmAwards.length>1?$T`${farmAwards.length} rodadas`:$T`a rodada ${last.wave}`}.`);
    }
    if(state.lives>0&&state.waveActive&&!state.enemies.length&&!state.spawn.length){
      state.waveActive=false;
      leaksByRound.clear();
      const settled=settleCalledWaves();
      settleMarketDeals();
      countMission('rounds',state.wave-state.missionSettledWave);state.missionSettledWave=state.wave;
      settleCheckpointProgress();
      if(!isInfinite()&&state.wave>=matchRounds())isBossEvent()?completeBossEvent():completeMap();
      else{
        const missionCoins=settleMissionCounts();
        captureCheckpoint();saveProfile();
        if(isRogue()&&state.rogue.pendingCards&&rogueCardCandidates().length)openRogueDraft();
        const levelText=settled.levels.length?$T` • 🎖️ Nível ${profile.level}!`:'';
        const milestoneText=milestoneAwards.length?$T` • 🪙 +${milestoneAwards.reduce((sum,x)=>sum+x.coins,0)} moedas permanentes`:'';
        const farmText=farmAwards.length?$T` • 🎣 +🐟 ${farmAwards.reduce((sum,x)=>sum+x.cash,0)} dos Pescadores`:'';
        const missionText=missionCoins?$T` • 📋 +${missionCoins} moedas de missões`:'';
        setMsg(scenario?$T`✓ Rodada ${state.wave}/${scenario.rounds} • +🐟 ${settled.cash}`:$T`${isInfinite()?'∞ ':''}Campo limpo após a rodada ${state.wave}. +🐟 ${settled.cash} • +${settled.xp} XP${farmText}${milestoneText}${levelText}${missionText} Você pode chamar a próxima.`);
      }
    }
    if(state.lives<=0&&!state.defeatShown){
      clearCheckpoint();settleCheckpointProgress();settleMissionCounts();saveProfile();
      state.defeatShown=true;playMusicTheme(state.map);setMsg(isInfinite()?$T`∞ Fim do Infinito. Você concluiu ${state.lastClearedWave} rodadas.`:$t('Fim de jogo. Reinicie o mapa e tente outra estratégia.'));showResult(false);
      if(!scenario&&!isRandom()&&!state.unitPlacedThisMatch&&!profile.secretUnlocks?.mister){if(!profile.secretUnlocks)profile.secretUnlocks={};profile.secretUnlocks.mister=true;saveProfile();renderUnlocks();setTimeout(()=>queueSecretReveals(['mister']),600);}
    }
    paintFrameStats();
  }

function drawSnowflakeIcon(cx,cy,size,color){
  ctx.save();ctx.translate(cx,cy);ctx.strokeStyle=color;ctx.lineWidth=2;ctx.lineCap='round';ctx.shadowColor=color;ctx.shadowBlur=5;
  for(let i=0;i<3;i++){
    ctx.save();ctx.rotate(i*Math.PI/3);ctx.beginPath();ctx.moveTo(-size,0);ctx.lineTo(size,0);ctx.stroke();
    for(const side of [-1,1]){
      const x=side*size*.62;
      ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x-side*size*.22,-size*.22);ctx.moveTo(x,0);ctx.lineTo(x-side*size*.22,size*.22);ctx.stroke();
    }
    ctx.restore();
  }
  ctx.shadowBlur=0;ctx.restore();
}

function drawDartWeapon(r,accent){
  ctx.save();ctx.translate(r*.35,3);ctx.rotate(-.28);
  ctx.strokeStyle='#5c4635';ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(25,0);ctx.stroke();
  ctx.fillStyle=accent;ctx.beginPath();ctx.moveTo(31,0);ctx.lineTo(22,-5);ctx.lineTo(22,5);ctx.closePath();ctx.fill();
  ctx.fillStyle='#efefef';ctx.beginPath();ctx.moveTo(3,0);ctx.lineTo(-4,-4);ctx.lineTo(-2,0);ctx.lineTo(-4,4);ctx.closePath();ctx.fill();ctx.restore();
}

function drawBowWeapon(r,multiShot,accent){
  const bx=r+14,by=1,rad=18;
  ctx.save();ctx.strokeStyle='#c78945';ctx.lineWidth=3;ctx.beginPath();ctx.arc(bx,by,rad,-1.25,1.25);ctx.stroke();
  ctx.strokeStyle='#efe2ca';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(bx+rad*.31,by-rad*.95);ctx.lineTo(bx+rad*.31,by+rad*.95);ctx.stroke();
  const drawArrow=(off,color)=>{ctx.strokeStyle='#765436';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(r*.35,by+off);ctx.lineTo(r+34,by+off);ctx.stroke();ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(r+39,by+off);ctx.lineTo(r+29,by+off-4);ctx.lineTo(r+29,by+off+4);ctx.closePath();ctx.fill();};
  drawArrow(multiShot>1?-4:0,accent);if(multiShot>1)drawArrow(5,'#f3bf67');ctx.restore();
}

function drawSpearWeapon(r,fire=false){
  ctx.save();ctx.translate(r*.25,8);ctx.rotate(-.45);
  ctx.strokeStyle='#9f7c4f';ctx.lineWidth=3.4;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(40,0);ctx.stroke();
  ctx.fillStyle=fire?'#ffb05f':'#dce2e8';ctx.beginPath();ctx.moveTo(48,0);ctx.lineTo(37,-6);ctx.lineTo(39,0);ctx.lineTo(37,6);ctx.closePath();ctx.fill();
  if(fire){ctx.shadowColor='#ff633f';ctx.shadowBlur=10;ctx.fillStyle='#ff633f';ctx.beginPath();ctx.arc(38,0,4.5,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;}
  ctx.restore();
}

function drawSniperRifle(r,sp,accent){
  const elite=sp[0]||0,hunter=sp[1]||0;
  ctx.save();ctx.translate(r*.18,8);ctx.rotate(-.16);
  // coronha fora do corpo
  ctx.fillStyle=hunter>=1?'#473653':'#5b4638';ctx.beginPath();ctx.roundRect(-2,-5,18,11,3);ctx.fill();
  // corpo da arma
  ctx.fillStyle=elite>=2?'#665238':'#252b31';ctx.strokeStyle='#0d1115';ctx.lineWidth=1.5;ctx.beginPath();ctx.roundRect(10,-5,34,9,2);ctx.fill();ctx.stroke();
  // cano longo, claramente para fora do gatinho
  ctx.strokeStyle=elite>=4?'#d2b35b':'#4e5961';ctx.lineWidth=elite>=4?4:3;ctx.beginPath();ctx.moveTo(42,-1);ctx.lineTo(r+43,-1);ctx.stroke();
  ctx.fillStyle='#161b20';ctx.fillRect(r+38,-4,9,6);
  // mira telescópica
  ctx.fillStyle='#13181d';ctx.strokeStyle=accent;ctx.lineWidth=1.6;ctx.beginPath();ctx.roundRect(18,-12,20,7,3);ctx.fill();ctx.stroke();
  ctx.fillStyle=elite>=1?'#ffd36b':accent;ctx.beginPath();ctx.arc(34,-8.5,2.3,0,Math.PI*2);ctx.fill();
  // empunhadura e bipé visual
  ctx.strokeStyle='#343c43';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(23,4);ctx.lineTo(19,13);ctx.moveTo(36,3);ctx.lineTo(40,12);ctx.stroke();
  if(elite>=3){ctx.strokeStyle='#ffd36b';ctx.lineWidth=1;ctx.beginPath();ctx.arc(34,-8.5,6,0,Math.PI*2);ctx.stroke();}
  ctx.restore();
}

function drawBombLauncher(r,lv,accent){
  ctx.save();ctx.translate(r*.28,4);ctx.rotate(-.5);
  ctx.strokeStyle='#4a3a2c';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-3,4);ctx.lineTo(9,-2);ctx.stroke();
  const len=20+Math.min(3,lv)*2.4;
  ctx.fillStyle='#2c2f36';ctx.beginPath();ctx.roundRect(4,-6,len,12,4);ctx.fill();
  ctx.strokeStyle=accent;ctx.lineWidth=1.6;ctx.beginPath();ctx.roundRect(4,-6,len,12,4);ctx.stroke();
  ctx.fillStyle='#0c0d11';ctx.beginPath();ctx.ellipse(4+len,0,3.6,6,0,0,Math.PI*2);ctx.fill();
  const bx=4+len*.42;
  ctx.fillStyle='#20232b';ctx.beginPath();ctx.arc(bx,-9,5+lv*.4,0,Math.PI*2);ctx.fill();ctx.strokeStyle=accent;ctx.lineWidth=1.2;ctx.stroke();
  ctx.strokeStyle='#f3bf67';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(bx+1,-13-lv*.4);ctx.quadraticCurveTo(bx+6,-19-lv*.4,bx+9,-15-lv*.4);ctx.stroke();
  ctx.shadowColor='#ffcf6b';ctx.shadowBlur=6;ctx.fillStyle='#ffcf6b';ctx.beginPath();ctx.arc(bx+9,-15-lv*.4,1.6,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;
  ctx.restore();
}

function drawLaserEmitter(r,lv,accent){
  ctx.save();ctx.translate(r*.32,-2);ctx.rotate(-.12);
  ctx.strokeStyle='#565f68';ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(-4,4);ctx.lineTo(8,0);ctx.stroke();
  const len=18+Math.min(3,lv)*2;
  ctx.fillStyle='#181c28';ctx.strokeStyle=accent;ctx.lineWidth=1.6;
  ctx.beginPath();ctx.roundRect(6,-5,len,10,3);ctx.fill();ctx.stroke();
  ctx.shadowColor=accent;ctx.shadowBlur=4+lv;
  ctx.fillStyle=accent;ctx.beginPath();ctx.arc(6+len,0,3.4,0,Math.PI*2);ctx.fill();
  ctx.shadowBlur=0;
  ctx.strokeStyle=accent;ctx.globalAlpha=.55;ctx.lineWidth=1;
  for(let i=0;i<Math.min(3,lv);i++){ctx.beginPath();ctx.arc(6+len*.35+i*(len*.22),0,5,0,Math.PI*2);ctx.stroke();}
  ctx.globalAlpha=1;
  ctx.strokeStyle=accent+'55';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(6+len+3,0);ctx.lineTo(6+len+16,0);ctx.stroke();
  ctx.restore();
}

function drawWizardStaff(r,lv,accent){
  ctx.save();ctx.translate(r*.6,6);ctx.rotate(-.25);
  ctx.strokeStyle='#7a5a3a';ctx.lineWidth=3;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,14);ctx.lineTo(0,-24-lv*1.6);ctx.stroke();
  const oy=-27-lv*1.6;
  ctx.shadowColor=accent;ctx.shadowBlur=8+lv;
  const orb=ctx.createRadialGradient(0,oy,0,0,oy,7);orb.addColorStop(0,'#fff6d8');orb.addColorStop(.6,accent);orb.addColorStop(1,accent+'00');
  ctx.fillStyle=orb;ctx.beginPath();ctx.arc(0,oy,6,0,Math.PI*2);ctx.fill();
  ctx.shadowBlur=0;
  const tt=performance.now()/1000;
  ctx.fillStyle='#fff6a8';
  for(let i=0;i<2+lv;i++){const a=tt*1.6+i*(Math.PI*2/(2+lv)),rr=10+(i%2)*3;ctx.beginPath();ctx.arc(Math.cos(a)*rr,oy+Math.sin(a)*rr*.6,1.4,0,Math.PI*2);ctx.fill();}
  ctx.restore();
}

function drawUnitSprite(id,icon,size,accent,foot=19,mastered=false){
  ctx.save();
  ctx.fillStyle='#0710189c';
  ctx.beginPath();ctx.ellipse(0,foot-1,size*.41,size*.12,0,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle=accent+'ac';ctx.lineWidth=1.6;ctx.stroke();
  if(mastered)ctx.filter='sepia(.6) saturate(1.5)';
  if(!drawCatArt(ctx,id,-size/2,foot-size,size)){
    ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='alphabetic';
    ctx.font=`${Math.round(size*.62)}px Segoe UI Emoji,Segoe UI`;ctx.fillText(icon,0,foot-6);
  }
  ctx.restore();
}

function drawHero(h){
  if(!h)return;const st=heroStats(h),def=HEROES[h.type],r=25,now=performance.now()/1000;
  ctx.save();
  if(st.auraRange){ctx.globalAlpha=.075+(h.type==='king'&&(h.commandTimer||0)>0?.06:0);ctx.fillStyle=def.color;ctx.beginPath();ctx.arc(h.x,h.y,st.auraRange,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;ctx.strokeStyle=def.color+'88';ctx.setLineDash([7,7]);ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(h.x,h.y,st.auraRange,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);}
  else if(st.range){ctx.globalAlpha=.04;ctx.fillStyle=def.color;ctx.beginPath();ctx.arc(h.x,h.y,st.range,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;}
  const heroRecoil=(h.recoil||0);ctx.translate(h.x-Math.cos(h.angle||0)*heroRecoil*14,h.y-Math.sin(h.angle||0)*heroRecoil*14);
  if(h.attackFlash>0){ctx.save();ctx.globalAlpha=Math.min(.28,h.attackFlash*2.5);ctx.fillStyle=def.color;ctx.beginPath();ctx.arc(0,-2,r+13,0,Math.PI*2);ctx.fill();ctx.restore();}
  ctx.shadowColor=def.color;ctx.shadowBlur=10+4*Math.sin(now*2);ctx.fillStyle=def.color+'2a';ctx.beginPath();ctx.arc(0,-2,r+10,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;
  drawUnitSprite(h.type,def.icon,r*2.72,def.color);
  if(h.type==='warrior'){
    ctx.save();ctx.rotate((h.angle||0)*.22);
    ctx.strokeStyle='#25263b';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(19,10);ctx.lineTo(36,-18);ctx.stroke();
    ctx.strokeStyle='#e4ebf2';ctx.lineWidth=3.5;ctx.stroke();ctx.restore();
  }
  ctx.restore();
  const heroLabels=[];
  if(effectActive('focus'))heroLabels.push({text:'DMG +100%',color:'#ff9a78'});
  if(effectActive('frenzy'))heroLabels.push({text:'SPD +100%',color:'#ffe06b'});
  drawBuffBadges(h.x,h.y-r-22,heroLabels);
  if((h.stunTimer||0)>0){ctx.fillStyle='#ffe0a6';ctx.font='900 14px Segoe UI Emoji,Segoe UI Symbol';ctx.textAlign='center';ctx.fillText('😵',h.x,h.y-r-47);}
  ctx.fillStyle='#f6f4ff';ctx.font='900 10px Segoe UI,Arial';ctx.textAlign='center';ctx.fillText(`🦸 Nv.${h.level}`,h.x,h.y+r+18);
}

// Sombreia em vermelho, dentro do círculo de alcance da torre selecionada, os setores onde um
// obstáculo bloqueia a linha de tiro — ou seja, onde "aquele gatinho não consegue acertar"
// mesmo estando nominalmente dentro do alcance.
function drawTowerDeadZones(t,st){
  if(t.elevated||!currentObstacles().length)return;
  const steps=96,step=Math.PI*2/steps;
  ctx.save();ctx.fillStyle='#ff3b3b';ctx.globalAlpha=.32;
  for(let i=0;i<steps;i++){
    const a0=i*step,a1=a0+step,mid=a0+step/2;
    const blockDist=raycastBlockDistance(t.x,t.y,mid,st.range);
    if(blockDist===null)continue;
    const inner=Math.max(0,blockDist-2);
    ctx.beginPath();
    ctx.arc(t.x,t.y,st.range,a0-.01,a1+.01);
    ctx.arc(t.x,t.y,inner,a1+.01,a0-.01,true);
    ctx.closePath();ctx.fill();
  }
  ctx.globalAlpha=1;ctx.restore();
}

function drawLitterBoxTower(t,st,selected,tier){
  const now=performance.now()/1000,p=litterPaths(t),accent=st.accent||'#7de2d3',size=25+Math.min(5,tier)*1.6;
  if(selected){ctx.fillStyle=accent+'14';ctx.fillRect(0,0,W,H);ctx.strokeStyle=accent+'99';ctx.lineWidth=2;ctx.setLineDash([8,7]);ctx.strokeRect(8,8,W-16,H-16);ctx.setLineDash([]);}
  ctx.save();ctx.translate(t.x,t.y);ctx.textAlign='center';
  if(!Visuals.drawEvolvedUnit(ctx,loadArt(catArtUrl('litter')),t,size*.8,size*2.2,accent,12))drawUnitSprite('litter',types.litter.icon,size*2.2,accent,12);
  if(p[0]){ctx.fillStyle='#55c7c2';ctx.font='900 12px Segoe UI Emoji';ctx.fillText(p[0]>=5?'🌈':'🛡️',-size+4,-21);}
  if(p[1]){ctx.strokeStyle='#7de2d3';ctx.lineWidth=2;ctx.globalAlpha=.55+.25*Math.sin(now*4);for(const rr of[7,12]){ctx.beginPath();ctx.arc(size-3,-18,rr,-.7,.7);ctx.stroke();}ctx.globalAlpha=1;}
  if(p[2]){ctx.fillStyle='#ffcf73';ctx.font='900 13px Segoe UI Emoji';ctx.fillText(p[2]>=5?'🐟':'🪙',0,-27);}
  if(tier>=4){ctx.strokeStyle=accent;ctx.lineWidth=1.8;ctx.globalAlpha=.55+.3*Math.sin(now*3);ctx.beginPath();ctx.arc(0,2,size+10,now,now+Math.PI*1.5);ctx.stroke();ctx.globalAlpha=1;}
  ctx.fillStyle='#fff8df';ctx.strokeStyle='#56391f';ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(-14,20,28,12,5);ctx.fill();ctx.stroke();ctx.fillStyle='#56391f';ctx.font='900 8px Segoe UI,Arial';ctx.fillText(`SUP T${tier}`,0,29);
  ctx.restore();
}

function drawTower(t){
    if(t.type==='pilot'){Expansion.drawPilot(ctx,t,t.flightClock||0,W,H,loadArt(catArtUrl('pilot')),t.id===state.selectedTower);return;}
    const st=towerStats(t),dartTier=t.type==='dart'?Math.max(0,...dartPaths(t)):null,sniperTier=t.type==='sniper'?Math.max(0,...sniperPaths(t)):null,frostTier=t.type==='frost'?Math.max(0,...frostPaths(t)):null,vineTier=t.type==='vine'?Math.max(0,...vinePaths(t)):null,burstTier=t.type==='burst'?Math.max(0,...burstPaths(t)):null,ninjaTier=t.type==='ninja'?Math.max(0,...ninjaPaths(t)):null,laserTier=t.type==='laser'?Math.max(0,...laserPaths(t)):null,wizardTier=t.type==='wizard'?Math.max(0,...wizardPaths(t)):null,electricTier=t.type==='electric'?Math.max(0,...electricPaths(t)):null,celestialTier=t.type==='celestial'?Math.max(0,...celestialPaths(t)):null,litterTier=t.type==='litter'?Math.max(0,...litterPaths(t)):null,pathTier=t.type==='dart'?dartTier:t.type==='sniper'?sniperTier:t.type==='frost'?frostTier:t.type==='vine'?vineTier:t.type==='burst'?burstTier:t.type==='ninja'?ninjaTier:t.type==='laser'?laserTier:t.type==='wizard'?wizardTier:t.type==='electric'?electricTier:t.type==='celestial'?celestialTier:t.type==='litter'?litterTier:null,lv=pathTier!==null?Math.max(1,pathTier):t.level||1,selected=t.id===state.selectedTower;
    if(t.type==='litter'){drawLitterBoxTower(t,st,selected,litterTier||0);return;}
    const mastered=matchMasteryLevel(t.type)>=50;
    const elvenWizardSkin=t.type==='wizard'&&profile.equippedSkins?.wizard==='elvenMage';
    const r=17+Math.max(0,lv-1)*1.8,accent=elvenWizardSkin?'#65e1dc':(mastered?'#f4d36b':(st.accent||st.color));
    if(t.elevated){ctx.fillStyle='#ffd36b2e';ctx.beginPath();ctx.ellipse(t.x,t.y+15,r+9,8,0,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#ffe39aaa';ctx.lineWidth=1.5;ctx.stroke();}
    if(st.farm){
      if(selected){ctx.globalAlpha=.12;ctx.fillStyle='#ffcf8a';ctx.beginPath();ctx.arc(t.x,t.y,44,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;}
    }else if(st.globalRange){
      if(selected){ctx.fillStyle=accent+'12';ctx.fillRect(0,0,W,H);ctx.strokeStyle=accent+'aa';ctx.lineWidth=2;ctx.setLineDash([7,6]);ctx.strokeRect(7,7,W-14,H-14);ctx.setLineDash([]);}
    }else{
      if(selected){ctx.globalAlpha=.18;ctx.fillStyle=accent;ctx.beginPath();ctx.arc(t.x,t.y,st.range,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;}
      if(selected){ctx.strokeStyle='#ffffffaa';ctx.lineWidth=1.5;ctx.setLineDash([5,5]);ctx.beginPath();ctx.arc(t.x,t.y,st.range,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);drawTowerDeadZones(t,st);}
    }
    if(t.type==='dart'&&st.supportAuraRadius&&selected){ctx.globalAlpha=.09;ctx.fillStyle='#6fd7a1';ctx.beginPath();ctx.arc(t.x,t.y,st.supportAuraRadius,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;ctx.strokeStyle='#6fd7a188';ctx.setLineDash([6,6]);ctx.beginPath();ctx.arc(t.x,t.y,st.supportAuraRadius,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);}
    const now=performance.now()/1000;
    ctx.save();
    const recoil=(t.recoil||0);
    ctx.translate(t.x-Math.cos(t.angle||0)*recoil*16,t.y-Math.sin(t.angle||0)*recoil*16);
    if(t.attackFlash>0){ctx.save();ctx.globalAlpha=Math.min(.30,t.attackFlash*2.4);ctx.fillStyle=accent;ctx.beginPath();ctx.arc(0,-2,r+10,0,Math.PI*2);ctx.fill();ctx.restore();}
    if(lv>=3&&selected){
      const pulse=.14+.08*Math.sin(now*2.6+t.id);
      ctx.globalAlpha=pulse;ctx.fillStyle=accent;ctx.beginPath();ctx.arc(0,-3,r+7+(lv-3)*3,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;
    }
    if((t.type==='dart'&&dartTier>=DART_MAX_TIER)||(t.type==='sniper'&&sniperTier>=SNIPER_MAX_TIER)||(t.type==='frost'&&frostTier>=FROST_MAX_TIER)||(t.type==='vine'&&vineTier>=VINE_MAX_TIER)||(t.type==='burst'&&burstTier>=BURST_MAX_TIER)||(t.type==='ninja'&&ninjaTier>=NINJA_MAX_TIER)||(t.type==='laser'&&laserTier>=LASER_MAX_TIER)||(t.type==='wizard'&&wizardTier>=WIZARD_MAX_TIER)||(t.type==='electric'&&electricTier>=ELECTRIC_MAX_TIER)||(t.type==='celestial'&&celestialTier>=CELESTIAL_MAX_TIER)||(!['dart','sniper','frost','vine','burst','ninja','laser','wizard','electric','celestial'].includes(t.type)&&lv>=MAX_LEVEL)){
      ctx.globalAlpha=selected?.65:.20;
      ctx.strokeStyle=accent;ctx.lineWidth=1.4;ctx.setLineDash([3,4]);
      ctx.beginPath();ctx.arc(0,-3,r+14,now*1.4,now*1.4+Math.PI*1.5);ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1;
    }
    const def=types[t.type];
    if(!Visuals.drawEvolvedUnit(ctx,loadArt(catArtUrl(catSkinArt(t.type))),t,r,r*2.85,accent,r+2,mastered))drawUnitSprite(catSkinArt(t.type),def.icon,r*2.85,accent,r+2,mastered);
    // O retrato fica na vertical, enquanto armas e efeitos giram para o alvo.
    let visualAngle=((t.angle||0)+Math.PI)%(Math.PI*2);
    if(visualAngle<0)visualAngle+=Math.PI*2;
    visualAngle-=Math.PI;
    const flipFacing=visualAngle>Math.PI/2||visualAngle<-Math.PI/2;
    if(flipFacing)visualAngle+=visualAngle>0?-Math.PI:Math.PI;
    ctx.save();ctx.rotate(visualAngle);if(flipFacing)ctx.scale(-1,1);
    if(t.type==='dart'){
      const dp=dartPaths(t);
      if(st.weapon==='bow'){
        drawBowWeapon(r,st.multiShot||1,accent);
      }else if(st.weapon==='spear'||st.weapon==='fireSpear'){
        drawSpearWeapon(r,st.weapon==='fireSpear');
      }else{
        drawDartWeapon(r,accent);
      }
      if(dp[2]>=1){ctx.strokeStyle='#6fd7a1';ctx.globalAlpha=.9;ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,10,r*.82,.2,Math.PI-.2);ctx.stroke();ctx.globalAlpha=1;ctx.font='11px Segoe UI,Arial';ctx.textAlign='center';ctx.fillText(dp[2]>=2?'🐟':'✚',-r*.75,18);}
    }else if(t.type==='frost'){
      // Gelinho: corpo totalmente branco, rosto limpo e floco acima da cabeça.
      const fp=frostPaths(t);
      drawSnowflakeIcon(0,-r-15,8+Math.min(3,lv),accent);
      ctx.strokeStyle='#9edff3';ctx.lineWidth=2.2;ctx.beginPath();ctx.arc(0,10,r*.55,.12,Math.PI-.12);ctx.stroke();
      if(fp[0]>=3){ctx.fillStyle='#eaf7ff';ctx.strokeStyle='#c9edff';ctx.lineWidth=1;for(const a of[-.5,0,.5]){ctx.save();ctx.rotate(a);ctx.beginPath();ctx.moveTo(0,-r-2);ctx.lineTo(2.4,-r-11);ctx.lineTo(-2.4,-r-11);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();}}
      if(fp[1]>=3){ctx.strokeStyle='#c9f0ff';ctx.globalAlpha=.8;ctx.lineWidth=1.6;for(const off of[0,1]){ctx.beginPath();ctx.arc(0,-3,r+9+off*6,-.6-off*.2,.6+off*.2);ctx.stroke();}ctx.globalAlpha=1;}
      if(fp[2]>=2){ctx.fillStyle='#bfe9fb';for(const x of[-r*.4,r*.4]){ctx.beginPath();ctx.moveTo(x-2.2,r*.5);ctx.lineTo(x+2.2,r*.5);ctx.lineTo(x,r*.5+6+Math.min(3,fp[2])*1.6);ctx.closePath();ctx.fill();}}
    }else if(t.type==='burst'){
      const bp=burstPaths(t);
      drawBombLauncher(r,lv,accent);
      if(bp[0]>=2){ctx.strokeStyle='#ffb26b';ctx.globalAlpha=.85;ctx.lineWidth=1.6;for(const a of[-2.3,2.3]){ctx.save();ctx.rotate(a);ctx.beginPath();ctx.moveTo(0,-r*.15);ctx.lineTo(r*.42,-r*.32);ctx.moveTo(0,-r*.15);ctx.lineTo(r*.3,-r*.05);ctx.stroke();ctx.restore();}ctx.globalAlpha=1;}
      if(bp[1]>=2){ctx.fillStyle='#ff8a4d';for(const [x,y] of[[-r*.55,r*.35],[r*.6,r*.4],[0,r*.75]]){ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x-3,y-8,x,y-13);ctx.quadraticCurveTo(x+3,y-8,x,y);ctx.fill();}}
      if(bp[2]>=2){ctx.strokeStyle='#b6e66a';ctx.globalAlpha=.65;ctx.lineWidth=1.3;ctx.beginPath();ctx.arc(0,3,r*.9+5,.15,Math.PI*.7);ctx.stroke();ctx.globalAlpha=1;}
    }else if(t.type==='laser'){
      const lp=laserPaths(t);
      drawLaserEmitter(r,lv,accent);
      if(lp[0]>=2){ctx.strokeStyle='#ff8f8f';ctx.globalAlpha=.75;ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(0,-3,r*.9+4,-.6,.6);ctx.stroke();ctx.globalAlpha=1;}
      if(lp[1]>=2){ctx.fillStyle='#ff9d5c';ctx.globalAlpha=.85;for(const [x,y] of[[-r*.5,r*.4],[r*.55,r*.42]]){ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x-2.5,y-7,x,y-11);ctx.quadraticCurveTo(x+2.5,y-7,x,y);ctx.fill();}ctx.globalAlpha=1;}
      if(lp[2]>=2){ctx.strokeStyle='#7ee0ff';ctx.globalAlpha=.7;ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(-r*.6,-r*.5);ctx.lineTo(-r*.3,-r*.15);ctx.lineTo(-r*.55,r*.1);ctx.stroke();ctx.globalAlpha=1;}
    }else if(t.type==='ninja'){
      const np=ninjaPaths(t);
      if(np[0]>=2){ctx.fillStyle='#dcdcec';ctx.globalAlpha=.9;for(const a of[-2.4,2.4]){ctx.save();ctx.rotate(a);ctx.beginPath();ctx.moveTo(0,-r*.3);ctx.lineTo(r*.14,-r*.05);ctx.lineTo(0,r*.05);ctx.lineTo(-r*.14,-r*.05);ctx.closePath();ctx.fill();ctx.restore();}ctx.globalAlpha=1;}
      if(np[1]>=2){ctx.fillStyle='#8fd15a';ctx.globalAlpha=.85;ctx.beginPath();ctx.arc(-r*.55,r*.35,2.6,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.arc(r*.6,r*.4,2.2,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;}
      if(np[2]>=2){ctx.strokeStyle='#8a7fae';ctx.globalAlpha=.7;ctx.lineWidth=1.3;ctx.beginPath();ctx.arc(0,-3,r*.88+6,.1,Math.PI*.6);ctx.stroke();ctx.globalAlpha=1;ctx.fillStyle='#c9c0ff';ctx.beginPath();ctx.ellipse(-r*.34,-5,1.6,2.3,0,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.ellipse(r*.34,-5,1.6,2.3,0,0,Math.PI*2);ctx.fill();}
    }else if(t.type==='wizard'){
      const wp=wizardPaths(t);
      drawWizardStaff(r,lv,accent);
      if(wp[0]>=2){ctx.strokeStyle='#d9c4ff';ctx.globalAlpha=.7;ctx.lineWidth=1.3;for(const off of[0,1]){ctx.beginPath();ctx.arc(0,-3,r+7+off*6,-.5-off*.15,.5+off*.15);ctx.stroke();}ctx.globalAlpha=1;}
      if(wp[1]>=2){ctx.fillStyle='#ffb26b';for(const [x,y] of[[-r*.55,r*.3],[r*.6,r*.35],[0,r*.65]]){ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x-2.6,y-8,x,y-12);ctx.quadraticCurveTo(x+2.6,y-8,x,y);ctx.fill();}}
      if(wp[2]>=2){ctx.strokeStyle='#9fe0d0';ctx.globalAlpha=.7;ctx.lineWidth=1.3;ctx.beginPath();ctx.arc(0,3,r*.9+5,.1,Math.PI*.65);ctx.stroke();ctx.globalAlpha=1;}
    }else if(t.type==='electric'){
      const ep=electricPaths(t);
      ctx.strokeStyle=accent;ctx.lineWidth=2.4;ctx.shadowColor=accent;ctx.shadowBlur=7;
      ctx.beginPath();ctx.moveTo(-8,-r-2);ctx.lineTo(-2,-r-10);ctx.lineTo(2,-r-3);ctx.lineTo(9,-r-14);ctx.stroke();ctx.shadowBlur=0;
      if(ep[0]>=2){ctx.strokeStyle='#fff0a0';ctx.globalAlpha=.8;ctx.lineWidth=1.4;ctx.shadowColor='#fff0a0';ctx.shadowBlur=4;ctx.beginPath();ctx.moveTo(-r*.5,-r*.2);ctx.lineTo(-r*.25,-r*.05);ctx.lineTo(-r*.45,r*.15);ctx.stroke();ctx.shadowBlur=0;ctx.globalAlpha=1;}
      if(ep[1]>=2){ctx.strokeStyle='#ffd76b';ctx.globalAlpha=.75;ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(0,-3,r*.9+5,-.5,.5);ctx.stroke();ctx.globalAlpha=1;}
      if(ep[2]>=2){ctx.strokeStyle='#b6a4ff';ctx.globalAlpha=.65;ctx.lineWidth=1.3;ctx.beginPath();ctx.arc(0,3,r*.9+8,.2,Math.PI*.6);ctx.stroke();ctx.globalAlpha=1;}
    }else if(t.type==='vine'){
      const vp=vinePaths(t);
      ctx.strokeStyle=accent;ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,3,r*.85,.1,Math.PI*1.7);ctx.stroke();
      ctx.strokeStyle='#8fd69a';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(-r*.7,15);ctx.quadraticCurveTo(0,23,r*.75,13);ctx.stroke();
      if(vp[0]>=2){ctx.strokeStyle='#69d17d';ctx.lineWidth=1.4;ctx.globalAlpha=.85;for(const a of[-2.1,2.1]){ctx.save();ctx.rotate(a);ctx.beginPath();ctx.moveTo(0,-r*.2);ctx.quadraticCurveTo(r*.35,-r*.55,r*.5,-r*.15);ctx.stroke();ctx.restore();}ctx.globalAlpha=1;}
      if(vp[1]>=2){ctx.fillStyle='#e9ff8a';for(const [x,y] of[[-6,-r*.65],[6,-r*.55],[0,r*.7]]){ctx.beginPath();ctx.moveTo(x,y-3);ctx.lineTo(x+1.6,y);ctx.lineTo(x,y+3);ctx.lineTo(x-1.6,y);ctx.closePath();ctx.fill();}}
      if(vp[2]>=2){ctx.strokeStyle='#c9a6ff';ctx.globalAlpha=.7;ctx.lineWidth=1.3;ctx.beginPath();ctx.arc(0,3,r*.85+5,.05,Math.PI*.55);ctx.stroke();ctx.globalAlpha=1;}
    }else if(t.type==='salmon'){
      ctx.fillStyle='#35586a';ctx.strokeStyle='#8cd7ea';ctx.lineWidth=1.7;
      ctx.beginPath();ctx.roundRect(-11,8,22,11,3);ctx.fill();ctx.stroke();
      ctx.strokeStyle='#7b5a3d';ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(8,7);ctx.lineTo(17,-24);ctx.stroke();
      ctx.strokeStyle='#d5edf4';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(17,-24);ctx.quadraticCurveTo(26,-6,14,12);ctx.stroke();
      ctx.fillStyle='#ff8e73';ctx.beginPath();ctx.ellipse(-2,13,7,3.8,-.18,0,Math.PI*2);ctx.fill();
      ctx.beginPath();ctx.moveTo(-8,13);ctx.lineTo(-13,9);ctx.lineTo(-13,17);ctx.closePath();ctx.fill();
      ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(2,12,1,0,Math.PI*2);ctx.fill();
    }else if(t.type==='sniper'){
      const sp=sniperPaths(t);
      drawSniperRifle(r,sp,accent);
      if(sp[1]>=1){ctx.fillStyle='#c58cff';ctx.globalAlpha=.9;ctx.fillRect(-r*.72,-r*.48,r*1.44,4);ctx.globalAlpha=1;}
      if(sp[1]>=3){ctx.font='11px Segoe UI Emoji,Segoe UI Symbol';ctx.textAlign='center';ctx.fillText('🎯',-r*.72,18);}
      if(sp[2]>=1){ctx.strokeStyle='#70caea';ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(-5,-r-3);ctx.lineTo(-5,-r-14);ctx.stroke();ctx.fillStyle='#70caea';ctx.beginPath();ctx.arc(-5,-r-16,3,0,Math.PI*2);ctx.fill();}
      if(sp[2]>=2){ctx.strokeStyle='#70caea';ctx.globalAlpha=.75;ctx.beginPath();ctx.arc(-5,-r-16,7,-.7,.7);ctx.stroke();ctx.beginPath();ctx.arc(-5,-r-16,11,-.55,.55);ctx.stroke();ctx.globalAlpha=1;}
      if(sp[2]>=5){ctx.font='12px Segoe UI Emoji,Segoe UI Symbol';ctx.textAlign='center';ctx.fillText('✈️',r*.75,-r-10);}
    }else if(t.type==='demonking'){
      ctx.strokeStyle='#d45cff';ctx.lineWidth=2;ctx.shadowColor='#a64dff';ctx.shadowBlur=7;ctx.beginPath();ctx.arc(0,-3,r+8,now*.9,now*.9+Math.PI*1.55);ctx.stroke();ctx.shadowBlur=0;
      ctx.fillStyle='#a64dff';ctx.globalAlpha=.88;ctx.beginPath();ctx.moveTo(r+10,-7);ctx.quadraticCurveTo(r+4,-20,r+12,-29);ctx.quadraticCurveTo(r+20,-18,r+13,-8);ctx.closePath();ctx.fill();ctx.globalAlpha=1;ctx.fillStyle='#d45cff';ctx.font='900 13px Segoe UI Symbol';ctx.textAlign='center';ctx.fillText('♛',0,-r-16);
    }else if(t.type==='celestial'){
      ctx.strokeStyle='#f5e7a6';ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,-4,r+8,now*.8,now*.8+Math.PI*1.6);ctx.stroke();
      const count=Math.min(6,st.droneCount||1);for(let i=0;i<count;i++){const a=now*.9+i*Math.PI*2/count,rr=r+19+(i%2)*4,dx=Math.cos(a)*rr,dy=Math.sin(a)*rr*.55-4;ctx.save();ctx.translate(dx,dy);ctx.rotate(a+Math.PI/2);ctx.fillStyle='#172838';ctx.strokeStyle='#8fdcff';ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(0,-5);ctx.lineTo(7,5);ctx.lineTo(0,3);ctx.lineTo(-7,5);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();}
      ctx.fillStyle='#8fdcff';ctx.font='900 12px Segoe UI Symbol';ctx.textAlign='center';ctx.fillText('✦',0,-r-16);
    }else if(t.type==='mister'){
      if(st.misterQuit){ctx.fillStyle='#14202b';ctx.strokeStyle='#59c94b';ctx.lineWidth=1.2;ctx.beginPath();ctx.roundRect(r*.55,-4,13,10,2);ctx.fill();ctx.stroke();ctx.fillStyle='#7ee36b';ctx.globalAlpha=.55+.45*Math.sin(now*6);ctx.fillRect(r*.55+2,-2,9,6);ctx.globalAlpha=1;}
    }

    ctx.restore();
    if(lv>=2){
      ctx.strokeStyle=accent;ctx.lineWidth=2;ctx.globalAlpha=.85;
      ctx.beginPath();ctx.arc(0,7,r*.78,.15,Math.PI-.15);ctx.stroke();ctx.globalAlpha=1;
      ctx.fillStyle=accent;ctx.globalAlpha=.9;
      const spin=now*(1.1+lv*.18);
      for(let i=0;i<lv-1;i++){
        const a=spin+i*(Math.PI*2/Math.max(1,lv-1));
        ctx.beginPath();ctx.arc(Math.cos(a)*(r+8),Math.sin(a)*(r+8),1.7+lv*.2,0,Math.PI*2);ctx.fill();
      }
      ctx.globalAlpha=1;
    }
    if(mastered){ctx.save();ctx.globalAlpha=.9;ctx.strokeStyle='#ffe48a';ctx.lineWidth=2.3;ctx.beginPath();ctx.arc(0,-3,r+8,0,Math.PI*2);ctx.stroke();ctx.font='13px Segoe UI Emoji';ctx.textAlign='center';ctx.fillText('⭐',0,-r-13);ctx.restore();}
    if(t.type!=='frost'&&((t.type==='dart'&&dartTier>=DART_MAX_TIER)||(t.type==='sniper'&&sniperTier>=SNIPER_MAX_TIER)||(t.type==='vine'&&vineTier>=VINE_MAX_TIER)||(t.type==='burst'&&burstTier>=BURST_MAX_TIER)||(t.type==='ninja'&&ninjaTier>=NINJA_MAX_TIER)||(t.type==='laser'&&laserTier>=LASER_MAX_TIER)||(t.type==='wizard'&&wizardTier>=WIZARD_MAX_TIER)||(t.type==='electric'&&electricTier>=ELECTRIC_MAX_TIER)||(t.type==='celestial'&&celestialTier>=CELESTIAL_MAX_TIER)||(!['dart','sniper','vine','burst','ninja','laser','wizard','electric','celestial'].includes(t.type)&&lv>=MAX_LEVEL))){
      ctx.save();ctx.translate(0,-r-15);ctx.font='13px Segoe UI,Arial';ctx.textAlign='center';ctx.fillText('👑',0,0);ctx.restore();
    }
    ctx.restore();
    // Indicadores compactos acima da cabeça: aparecem/somem em tempo real conforme a aura,
    // Herói ou Poder global entra e sai de efeito.
    drawBuffBadges(t.x,t.y-r-18,activeTowerBuffLabels(t,st));
    if((t.stunTimer||0)>0){ctx.fillStyle='#ffe0a6';ctx.font='900 13px Segoe UI Emoji,Segoe UI Symbol';ctx.textAlign='center';ctx.fillText('😵',t.x,t.y-r-42);}
    ctx.fillStyle='#f6f4ff';ctx.font='800 9px Segoe UI,Arial';ctx.textAlign='center';
    ctx.fillText(t.type==='dart'?`${dartTier>=DART_MAX_TIER?'★':''}T${dartTier}`:t.type==='sniper'?`${sniperTier>=SNIPER_MAX_TIER?'★':''}T${sniperTier}`:t.type==='frost'?`${frostTier>=FROST_MAX_TIER?'★':''}T${frostTier}`:t.type==='vine'?`${vineTier>=VINE_MAX_TIER?'★':''}T${vineTier}`:t.type==='burst'?`${burstTier>=BURST_MAX_TIER?'★':''}T${burstTier}`:t.type==='ninja'?`${ninjaTier>=NINJA_MAX_TIER?'★':''}T${ninjaTier}`:t.type==='laser'?`${laserTier>=LASER_MAX_TIER?'★':''}T${laserTier}`:t.type==='wizard'?`${wizardTier>=WIZARD_MAX_TIER?'★':''}T${wizardTier}`:t.type==='electric'?`${electricTier>=ELECTRIC_MAX_TIER?'★':''}T${electricTier}`:t.type==='celestial'?`${celestialTier>=CELESTIAL_MAX_TIER?'★':''}T${celestialTier}`:`${lv>=MAX_LEVEL?'★':''}L${lv}`,t.x,t.y+r+15);
  }

function drawMisterBubble(t){
  const text=$t('Amo jogar minecraft por 14h seguidas');
  ctx.save();ctx.font='800 11px Segoe UI,Arial';
  const w=Math.ceil(ctx.measureText(text).width)+16,h=22,x=Math.max(6,Math.min(W-w-6,t.x-w/2)),y=Math.max(6,t.y-62);
  ctx.fillStyle='#fffdf5';ctx.strokeStyle='#2b2f3a';ctx.lineWidth=1.6;
  ctx.beginPath();ctx.roundRect(x,y,w,h,8);ctx.fill();ctx.stroke();
  const tx=Math.max(x+10,Math.min(x+w-10,t.x));
  ctx.beginPath();ctx.moveTo(tx-6,y+h-1);ctx.lineTo(tx,y+h+8);ctx.lineTo(tx+6,y+h-1);ctx.closePath();ctx.fill();
  ctx.beginPath();ctx.moveTo(tx-6,y+h);ctx.lineTo(tx,y+h+8);ctx.lineTo(tx+6,y+h);ctx.stroke();
  ctx.fillStyle='#1d2330';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,x+w/2,y+h/2+.5);
  ctx.restore();
}

function drawTree(x,y,s=1,night=false){
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  // tronco largo e galhos visíveis — não é mais só um retângulo marrom solto.
  const trunk=ctx.createLinearGradient(-7,0,8,0);trunk.addColorStop(0,night?'#2d211d':'#3d291f');trunk.addColorStop(.55,night?'#5a3a2b':'#6a432d');trunk.addColorStop(1,night?'#33231e':'#432c22');
  ctx.fillStyle=trunk;ctx.beginPath();ctx.moveTo(-6,27);ctx.lineTo(-4,-8);ctx.lineTo(5,-9);ctx.lineTo(7,27);ctx.closePath();ctx.fill();
  ctx.strokeStyle=night?'#4d3328':'#61402d';ctx.lineWidth=4;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(-15,-15);ctx.moveTo(1,-3);ctx.lineTo(16,-17);ctx.moveTo(0,-9);ctx.lineTo(0,-28);ctx.stroke();
  const dark=night?'#153126':'#17422f',mid=night?'#214b38':'#245e40',light=night?'#2e6247':'#327552';
  const blobs=[[-15,-25,17,dark],[10,-29,19,mid],[-2,-41,22,mid],[-24,-10,16,dark],[21,-12,17,dark],[0,-15,22,light]];
  for(const [dx,dy,r,c] of blobs){const g=ctx.createRadialGradient(dx-5,dy-6,2,dx,dy,r);g.addColorStop(0,light);g.addColorStop(.55,c);g.addColorStop(1,dark);ctx.fillStyle=g;ctx.beginPath();ctx.arc(dx,dy,r,0,Math.PI*2);ctx.fill();}
  ctx.globalAlpha=.35;ctx.fillStyle='#b9e4a1';for(const [dx,dy] of [[-12,-35],[5,-47],[18,-24],[-25,-18]]){ctx.beginPath();ctx.arc(dx,dy,3,0,Math.PI*2);ctx.fill();}ctx.globalAlpha=1;
  ctx.restore();
}
function drawPine(x,y,s=1){
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  ctx.fillStyle='#3e2d27';ctx.fillRect(-3,0,6,28);
  ctx.fillStyle='#1a372c';
  for(const [yy,w] of [[-25,16],[-10,22],[5,27]]){ctx.beginPath();ctx.moveTo(0,yy-20);ctx.lineTo(-w,yy+8);ctx.lineTo(w,yy+8);ctx.closePath();ctx.fill();}
  ctx.restore();
}

function drawRock(x,y,s=1){
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  ctx.fillStyle='#48515a';ctx.strokeStyle='#68737d';ctx.lineWidth=1;
  ctx.beginPath();ctx.moveTo(-13,8);ctx.lineTo(-8,-5);ctx.lineTo(3,-10);ctx.lineTo(14,-2);ctx.lineTo(11,10);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.restore();
}

function drawBlockingObstacle(o,artColors){
  ctx.save();
  ctx.fillStyle='#00000040';ctx.beginPath();ctx.ellipse(o.x,o.y+o.r*.55,o.r*.82,o.r*.28,0,0,Math.PI*2);ctx.fill();
  if(artColors&&o.type==='rock')drawIllustratedRock(o,artColors);
  else if(artColors&&o.type==='pillar')drawIllustratedPillar(o);
  else if(o.type==='tree')drawTree(o.x,o.y,o.r/26,true);
  else if(o.type==='pine')drawPine(o.x,o.y,o.r/27);
  else if(o.type==='pillar'){
    const h=o.r*2.05,w=o.r*.82;
    ctx.fillStyle='#2a1d2c';ctx.fillRect(o.x-w*.62,o.y-h*.48,w*1.24,h*.94);
    const stone=ctx.createLinearGradient(o.x-w,o.y,o.x+w,o.y);stone.addColorStop(0,'#6d5a70');stone.addColorStop(.5,'#d1b9c8');stone.addColorStop(1,'#5c4a62');
    ctx.fillStyle=stone;ctx.fillRect(o.x-w*.38,o.y-h*.42,w*.76,h*.80);
    ctx.fillStyle='#d8c6d4';ctx.fillRect(o.x-w*.55,o.y-h*.48,w*1.1,h*.12);ctx.fillRect(o.x-w*.52,o.y+h*.30,w*1.04,h*.12);
    ctx.strokeStyle='#f0d8a955';ctx.lineWidth=2;ctx.strokeRect(o.x-w*.38,o.y-h*.42,w*.76,h*.80);
  }
  else drawRock(o.x,o.y,o.r/18);
  ctx.strokeStyle='#ffd36b55';ctx.lineWidth=1;ctx.setLineDash([3,5]);ctx.beginPath();ctx.arc(o.x,o.y,o.r,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);
  ctx.restore();
}

const illustratedRockOutline=new Path2D('M-26,9 L-22,-11 L-8,-23 L9,-20 L26,-7 L24,14 L9,22 L-12,19 Z');
const illustratedRockTop=new Path2D('M-22,-11 L-8,-23 L9,-20 L18,-10 L5,-3 L-12,-5 Z');
const illustratedRockSide=new Path2D('M5,-3 L18,-10 L26,-7 L24,14 L9,22 L10,8 Z');
const illustratedRockEdges=new Path2D('M-26,9 L-12,-5 L5,-3 L10,8 L9,22 M5,-3 L9,-20');

function drawIllustratedRock({x,y,r},[edge,road,trim]){
  ctx.save();ctx.translate(x,y);ctx.scale(r/32,r/32);
  const stone=ctx.createLinearGradient(-18,-23,18,20);
  stone.addColorStop(0,road);stone.addColorStop(.64,edge);stone.addColorStop(1,'#151d23');
  ctx.fillStyle=stone;ctx.fill(illustratedRockOutline);
  ctx.strokeStyle=trim+'63';ctx.lineWidth=1.2;ctx.stroke(illustratedRockOutline);
  ctx.fillStyle=trim+'32';ctx.fill(illustratedRockTop);
  ctx.fillStyle='#1515225c';ctx.fill(illustratedRockSide);
  ctx.strokeStyle=trim+'37';ctx.stroke(illustratedRockEdges);
  ctx.restore();
}

function drawIllustratedPillar({x,y,r}){
  ctx.save();ctx.translate(x,y);ctx.scale(r/32,r/32);
  const stone=ctx.createLinearGradient(-16,-18,15,17);
  stone.addColorStop(0,'#c0a49b');stone.addColorStop(.45,'#917783');stone.addColorStop(1,'#513c51');
  ctx.fillStyle='#382735';ctx.beginPath();ctx.ellipse(0,6,21,24,0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle=stone;ctx.beginPath();ctx.ellipse(0,-1,19,23,0,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle='#edccae99';ctx.lineWidth=1.6;ctx.stroke();
  ctx.fillStyle='#9e8290';ctx.beginPath();ctx.ellipse(0,-4,13,17,0,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle='#503c52';ctx.stroke();
  ctx.fillStyle='#dfbdab';ctx.beginPath();ctx.ellipse(-2,-8,7,9,0,0,Math.PI*2);ctx.fill();
  ctx.restore();
}

function drawMap(){
  const map=currentMap();
  if(!isBossEvent()){
    drawIllustratedMap(map);
    return;
  }
  const sky=ctx.createLinearGradient(0,0,0,H);sky.addColorStop(0,map.sky[0]);sky.addColorStop(1,map.sky[1]);ctx.fillStyle=sky;ctx.fillRect(0,0,W,H);

  ctx.fillStyle=map.ground;ctx.fillRect(0,H*.38,W,H*.62);
  const moon=ctx.createRadialGradient(850,72,4,850,72,105);moon.addColorStop(0,'#a8fff4aa');moon.addColorStop(.25,'#55c7c244');moon.addColorStop(1,'#55c7c200');ctx.fillStyle=moon;ctx.fillRect(730,-35,245,230);
  ctx.fillStyle='#c9fff0';ctx.beginPath();ctx.arc(850,72,23,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle='#55c7c233';ctx.lineWidth=2;for(let y=250;y<H;y+=44){ctx.beginPath();for(let x=-30;x<W+40;x+=55){ctx.quadraticCurveTo(x+14,y-8,x+28,y);ctx.quadraticCurveTo(x+42,y+8,x+56,y);}ctx.stroke();}
  ctx.fillStyle='#12303a';for(let i=0;i<8;i++){const x=i*160-40,h=38+(i%3)*22;ctx.beginPath();ctx.moveTo(x,240);ctx.lineTo(x+70,240-h);ctx.lineTo(x+145,240);ctx.closePath();ctx.fill();}
  ctx.fillStyle='#87f4ea55';ctx.font='900 54px Segoe UI Emoji';ctx.textAlign='center';ctx.fillText('⚓',W/2,565);

  // Estrada com sombra, acostamento, asfalto e faixa central — desenhada para CADA
  // rota do mapa (mapas de uma rota só têm `pathsList.length===1`, sem mudança visual).
  ctx.lineCap='round';ctx.lineJoin='round';
  pathsList.forEach(p=>{
    ctx.shadowColor='#000a';ctx.shadowBlur=16;ctx.lineWidth=62;ctx.strokeStyle='#0006';ctx.beginPath();p.forEach((pt,i)=>i?ctx.lineTo(pt.x,pt.y):ctx.moveTo(pt.x,pt.y));ctx.stroke();ctx.shadowBlur=0;
    ctx.lineWidth=56;ctx.strokeStyle=map.shoulder;ctx.beginPath();p.forEach((pt,i)=>i?ctx.lineTo(pt.x,pt.y):ctx.moveTo(pt.x,pt.y));ctx.stroke();
    ctx.lineWidth=40;ctx.strokeStyle=map.road;ctx.beginPath();p.forEach((pt,i)=>i?ctx.lineTo(pt.x,pt.y):ctx.moveTo(pt.x,pt.y));ctx.stroke();
    ctx.setLineDash([16,18]);ctx.lineWidth=3;ctx.strokeStyle='#f0e4c5aa';ctx.beginPath();p.forEach((pt,i)=>i?ctx.lineTo(pt.x,pt.y):ctx.moveTo(pt.x,pt.y));ctx.stroke();ctx.setLineDash([]);
  });

  // Pequenos marcadores luminosos.
  totalsList.forEach((pathLen,pathIndex)=>{
    for(let d=45;d<pathLen;d+=115){const p=pointAt(d,pathIndex);ctx.fillStyle='#b7e7d2aa';ctx.beginPath();ctx.arc(p.x,p.y,2,0,Math.PI*2);ctx.fill();}
  });

  // Obstáculos grandes: estes bloqueiam de verdade a linha de visão dos gatinhos.
  currentObstacles().forEach(o=>drawBlockingObstacle(o));

  // Vinheta e iluminação final.
  const vignette=ctx.createRadialGradient(W/2,H/2,160,W/2,H/2,610);vignette.addColorStop(.45,'#0000');vignette.addColorStop(1,'#0000007a');ctx.fillStyle=vignette;ctx.fillRect(0,0,W,H);
}

const paintedRoads={
  grove:['#483d28','#856e4d','#e8cf96'], meadow:['#5c5137','#ad9369','#ffe5aa'],
  creek:['#3b5149','#71877d','#d7e9cc'], ridge:['#323a4d','#707c8d','#e4e9ef'],
  garden:['#443449','#80627b','#f3cfab'], toll:['#282739','#515467','#f4c77f'],
  harbor:['#344752','#637381','#c6d1bc'], canyon:['#613d36','#a16f58','#f5cd92'],
  ruins:['#353f30','#666c54','#d9e1a7'], factory:['#222c35','#5a6569','#f3c37d'],
  fork:['#3b2d50','#685478','#dfbfed'], storm:['#223547','#455d72','#abdeeb'],
  blind:['#263139','#555f61','#c7ddcc'], church:['#382337','#653f56','#e9bd95']
};
let paintedBoard=null,paintedBoardMap=null,paintedBoardImage=null;

function drawIllustratedMap(map){
  const image=loadArt(mapArtUrl(state.map));
  const loaded=image.complete&&image.naturalWidth>0;
  if(!paintedBoard||paintedBoardMap!==map||paintedBoardImage!==loaded){
    paintedBoard??=Object.assign(document.createElement('canvas'),{width:W,height:H});
    paintIllustratedBoard(paintedBoard.getContext('2d'),map,loaded?image:null);
    paintedBoardMap=map;paintedBoardImage=loaded;
  }
  ctx.drawImage(paintedBoard,0,0);
  currentObstacles().forEach(o=>drawBlockingObstacle(o,paintedRoads[state.map]));
}

function paintIllustratedBoard(c,map,image){
  const [edge,road,trim]=paintedRoads[state.map];
  c.save();
  c.fillStyle=map.ground;c.fillRect(0,0,W,H);
  if(image)c.drawImage(image,0,0,W,H);
  c.fillStyle='#080e1828';c.fillRect(0,0,W,H);

  const lanes=new Path2D();
  for(const lane of pathsList){
    lanes.moveTo(lane[0].x,lane[0].y);
    for(const {x,y} of lane.slice(1))lanes.lineTo(x,y);
  }
  c.lineCap='round';c.lineJoin='round';
  c.shadowColor='#08080aaa';c.shadowBlur=10;c.shadowOffsetY=3;
  c.lineWidth=57;c.strokeStyle=edge;c.stroke(lanes);
  c.shadowBlur=0;c.shadowOffsetY=0;
  c.lineWidth=49;c.strokeStyle=trim+'80';c.stroke(lanes);
  c.lineWidth=44;c.strokeStyle=road;c.stroke(lanes);
  c.lineWidth=36;c.strokeStyle=trim+'1d';c.stroke(lanes);
  c.lineWidth=33;c.strokeStyle=road;c.stroke(lanes);

  for(const [lane,length] of totalsList.entries()){
    for(let d=82;d<length-50;d+=120){
      const p=pointAt(d,lane),next=pointAt(d+1,lane);
      c.save();c.translate(p.x,p.y);c.rotate(Math.atan2(next.y-p.y,next.x-p.x));
      c.strokeStyle=trim+'bc';c.lineWidth=1.7;
      c.beginPath();c.moveTo(-3,-4);c.lineTo(2,0);c.lineTo(-3,4);c.stroke();
      c.restore();
    }
  }

  for(const {x,y,w,h} of currentPerches()){
    const wood=c.createLinearGradient(0,y,0,y+h);
    wood.addColorStop(0,'#c48c5d');wood.addColorStop(.17,'#a9684d');wood.addColorStop(1,'#593a36');
    c.shadowColor='#180e17af';c.shadowBlur=5;c.shadowOffsetY=4;
    c.fillStyle=wood;c.beginPath();c.roundRect(x,y,w,h,6);c.fill();
    c.shadowBlur=0;c.shadowOffsetY=0;
    c.strokeStyle='#ffe1a596';c.lineWidth=1.5;
    c.beginPath();c.roundRect(x+3,y+3,w-6,h-6,4);c.stroke();
    c.strokeStyle='#4b262788';c.lineWidth=2;
    c.beginPath();c.moveTo(x+9,y+h*.32);c.lineTo(x+w-9,y+h*.32);c.stroke();
    c.fillStyle='#ffe2aa';c.textAlign='center';c.textBaseline='middle';
    c.font='12px Segoe UI Emoji,Segoe UI';c.fillText('🐾',x+w/2,y+h*.65);
  }
  c.restore();
}


function drawEnemy(e){
    const p=pointAt(e.d,e.path),isBoss=e.kind==='boss';
    const baseR=14+Math.min(8,Math.log2(Math.max(2,e.maxHp+1))*1.7)+(e.elite?2:0);
    let r=baseR;
    if(isBoss)r=e.eventBoss?40:e.miniBoss?27:32;
    else if(e.kind==='camoArmored')r=baseR+4;
    else if(e.kind==='heavyArmored')r=baseR+5;
    else if(e.armored)r=baseR+3;
    const t=performance.now()/1000;
    ctx.save();ctx.translate(p.x,p.y);
    if(isBoss){
      // Boss visual: um dirigível/carrinho voador, bem maior e imediatamente reconhecível.
      const bob=Math.sin(t*3+e.id)*2.2;
      ctx.translate(0,bob);
      if(e.colossus){Expansion.drawColossus(ctx,e,t);
      }else if(e.raidBoss==='eclipse'){
        const c=EventRules.classes[EventRules.phaseClass(e.bossPhase)],orb=ctx.createRadialGradient(-14,-15,4,0,0,45);orb.addColorStop(0,'#9f72c9');orb.addColorStop(.5,'#452664');orb.addColorStop(1,'#15172e');
        ctx.shadowColor=c.color;ctx.shadowBlur=22;ctx.fillStyle=orb;ctx.strokeStyle='#e2c6ff';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(0,0,42,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.shadowBlur=0;
        ctx.strokeStyle=c.color;ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(0,0,56,22,t*.45,0,Math.PI*2);ctx.stroke();ctx.strokeStyle='#c8a3df77';ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(0,0,51,30,-t*.3,0,Math.PI*2);ctx.stroke();
        ctx.fillStyle='#231830';ctx.strokeStyle='#b995df';ctx.beginPath();ctx.moveTo(-32,-23);ctx.lineTo(-29,-58);ctx.lineTo(-9,-38);ctx.moveTo(32,-23);ctx.lineTo(29,-58);ctx.lineTo(9,-38);ctx.fill();ctx.stroke();
        ctx.fillStyle='#fff3bd';ctx.beginPath();ctx.ellipse(-14,-4,8,3,-.2,0,Math.PI*2);ctx.ellipse(14,-4,8,3,.2,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#f1d5ff';ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,9,16,.15,Math.PI-.15);ctx.stroke();
        for(let i=0;i<4;i++){const a=t*.5+i*Math.PI/2,cc=Object.values(EventRules.classes)[i];ctx.fillStyle=i===(e.bossPhase||1)-1?cc.color:'#544364';ctx.beginPath();ctx.arc(Math.cos(a)*57,Math.sin(a)*34,6,0,Math.PI*2);ctx.fill();}
        ctx.fillStyle=c.color;ctx.textAlign='center';ctx.font='bold 12px Segoe UI,Arial';ctx.fillText(c.icon+' '+c.name,0,57);
      }else{
      const raidColor=e.raidBoss==='spine'?'#55c7c2':null;
      const bossGlow=raidColor?`${raidColor}77`:e.miniBoss?'#f29b5455':'#ffcf6b55',bossGlowEnd=raidColor?`${raidColor}00`:e.miniBoss?'#f29b5400':'#ffcf6b00';const glow=ctx.createRadialGradient(0,0,10,0,0,72);glow.addColorStop(0,bossGlow);glow.addColorStop(1,bossGlowEnd);ctx.fillStyle=glow;ctx.fillRect(-78,-58,156,116);
      // envelope do dirigível
      const body=ctx.createLinearGradient(0,-28,0,25);body.addColorStop(0,e.raidBoss==='spine'?'#83f1e5':e.raidBoss==='eclipse'?'#b88cff':e.miniBoss?'#ef9f58':'#d95b68');body.addColorStop(.55,e.raidBoss==='spine'?'#278e91':e.raidBoss==='eclipse'?'#5c2a91':e.miniBoss?'#ba5b35':'#9f3447');body.addColorStop(1,e.raidBoss==='spine'?'#123f52':e.raidBoss==='eclipse'?'#25153f':e.miniBoss?'#713823':'#6e2535');
      ctx.fillStyle=body;ctx.strokeStyle=raidColor||'#ffd36b';ctx.lineWidth=3.5;ctx.beginPath();ctx.ellipse(0,-8,54,25,0,0,Math.PI*2);ctx.fill();ctx.stroke();
      ctx.strokeStyle=raidColor?`${raidColor}aa`:'#ffd36b88';ctx.lineWidth=1.3;for(const off of [-26,0,26]){ctx.beginPath();ctx.ellipse(off*.25,-8,Math.max(12,54-Math.abs(off)),23,0,0,Math.PI*2);ctx.stroke();}
      // cauda e estabilizadores
      ctx.fillStyle='#7d2b3a';ctx.beginPath();ctx.moveTo(-49,-8);ctx.lineTo(-70,-24);ctx.lineTo(-62,-5);ctx.lineTo(-72,9);ctx.closePath();ctx.fill();ctx.strokeStyle='#ffd36b';ctx.stroke();
      // cabine/carrinho voador pendurado
      ctx.fillStyle='#242b34';ctx.strokeStyle='#cfd9e0';ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(-24,17,48,18,6);ctx.fill();ctx.stroke();
      ctx.fillStyle='#8fd9ef';ctx.globalAlpha=.75;ctx.fillRect(-15,21,10,6);ctx.fillRect(5,21,10,6);ctx.globalAlpha=1;
      ctx.strokeStyle='#7b8790';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-17,15);ctx.lineTo(-11,5);ctx.moveTo(17,15);ctx.lineTo(11,5);ctx.stroke();
      // hélices
      for(const x of [-30,30]){ctx.save();ctx.translate(x,34);ctx.rotate(t*8+(x<0?0:1));ctx.strokeStyle='#d7dde2';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-11,0);ctx.lineTo(11,0);ctx.moveTo(0,-11);ctx.lineTo(0,11);ctx.stroke();ctx.restore();ctx.fillStyle='#555f68';ctx.beginPath();ctx.arc(x,34,3,0,Math.PI*2);ctx.fill();}
      ctx.font='900 15px Segoe UI Emoji,Segoe UI Symbol';ctx.textAlign='center';ctx.fillText(e.raidBoss==='spine'?'🦈':e.raidBoss==='eclipse'?'🌑':e.miniBoss?'👹':'👑',0,-37);
      ctx.fillStyle='#fff';ctx.font='900 8px Segoe UI,Arial';ctx.fillText(e.raidBoss?'RAID BOSS':e.miniBoss?'MINI BOSS':'BOSS',0,31);
      if(e.eventBoss){
        const requirement=bossShieldRequirement(e.bossPhase||1),active=(e.bossShieldHp||0)>0;
        for(let i=0;i<4;i++){ctx.fillStyle=i<(e.bossPhase||1)?'#173b43':'#57d8ca';ctx.strokeStyle='#9cfff3aa';ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(-38+i*20,38,16,5,2);ctx.fill();ctx.stroke();}
        if(active){
          const pulse=3+Math.sin(t*5)*2;ctx.strokeStyle='#8ffff0';ctx.lineWidth=3;ctx.shadowColor='#55e6d5';ctx.shadowBlur=14;
          ctx.globalAlpha=.78;ctx.beginPath();ctx.ellipse(0,-1,65+pulse,49+pulse,0,0,Math.PI*2);ctx.stroke();ctx.globalAlpha=.10;ctx.fillStyle='#55c7c2';ctx.fill();ctx.globalAlpha=1;ctx.shadowBlur=0;
          ctx.fillStyle='#eafffb';ctx.font='900 13px Segoe UI Emoji,Segoe UI Symbol';ctx.fillText(requirement.icon,50,-34);
        }
      }
      }
    }else if(e.kind==='healer'){
      const tc=tierOf(e.hp);ctx.fillStyle=tc.color;ctx.strokeStyle=e.elite?'#ffd36b':'#8dffad';ctx.lineWidth=e.elite?3:2.5;ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.fill();ctx.stroke();
      ctx.fillStyle='#fff';ctx.font='900 13px Segoe UI Emoji,Segoe UI Symbol';ctx.textAlign='center';ctx.fillText('❤️',0,5);ctx.strokeStyle='#62d88788';ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,r+5+Math.sin(t*4)*2,0,Math.PI*2);ctx.stroke();
    }else if(e.kind==='trickster'){
      const tc=tierOf(e.hp);ctx.fillStyle=tc.color;ctx.strokeStyle=e.elite?'#ffd36b':'#ffbf88';ctx.lineWidth=e.elite?3:2.5;ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.font='900 14px Segoe UI Emoji,Segoe UI Symbol';ctx.textAlign='center';ctx.fillText('🤡',0,5);ctx.fillStyle='#ff9f5d';ctx.beginPath();ctx.moveTo(-4,r-1);ctx.lineTo(4,r-1);ctx.lineTo(0,r+7);ctx.closePath();ctx.fill();
    }else if(e.kind==='jester'){
      ctx.fillStyle='#ce78ff';ctx.strokeStyle='#ffe36e';ctx.lineWidth=2.6;ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.font='900 14px Segoe UI Emoji,Segoe UI Symbol';ctx.textAlign='center';ctx.fillText('🃏',0,5);ctx.font='900 10px Segoe UI,Arial';ctx.fillStyle='#ffe36e';ctx.fillText('$',0,-r-5);
    }else if(e.kind==='angel'){
      const tc=tierOf(e.hp);ctx.fillStyle=tc.color;ctx.strokeStyle=e.elite?'#ffd36b':'#fff2a8';ctx.lineWidth=e.elite?3:2.5;ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.strokeStyle='#fff2a8';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(0,-r-5,r*.55,3,0,0,Math.PI*2);ctx.stroke();ctx.font='12px Segoe UI Emoji,Segoe UI Symbol';ctx.textAlign='center';ctx.fillText('😇',0,5);
    }else if(e.kind==='demon'){
      const growth=(e.baseMaxHp||e.maxHp)>0?Math.max(1,e.maxHp/(e.baseMaxHp||e.maxHp)):1,dr=r+Math.min(6,(growth-1)*6);ctx.fillStyle='#8f3548';ctx.strokeStyle=e.elite?'#ffd36b':'#ff7585';ctx.lineWidth=e.elite?3:2.8;ctx.beginPath();ctx.arc(0,0,dr,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.fillStyle='#2a1720';ctx.beginPath();ctx.moveTo(-dr*.55,-dr*.45);ctx.lineTo(-dr*.85,-dr-5);ctx.lineTo(-dr*.18,-dr*.62);ctx.closePath();ctx.fill();ctx.beginPath();ctx.moveTo(dr*.55,-dr*.45);ctx.lineTo(dr*.85,-dr-5);ctx.lineTo(dr*.18,-dr*.62);ctx.closePath();ctx.fill();ctx.font='13px Segoe UI Emoji,Segoe UI Symbol';ctx.textAlign='center';ctx.fillText('😈',0,5);
    }else if(e.kind==='camoArmored'){
      ctx.fillStyle='#4c6a52';ctx.strokeStyle=e.revealed?'#ffd36b':'#8a9c8f';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.fill();ctx.stroke();
      ctx.fillStyle='#33473a';ctx.beginPath();ctx.arc(0,0,r*.66,0,Math.PI*2);ctx.fill();
      ctx.fillStyle='#6b5b3a';ctx.beginPath();ctx.arc(-5,-5,r*.28,0,Math.PI*2);ctx.fill();
      ctx.strokeStyle='#cbd1da';ctx.lineWidth=2;for(let a=0;a<Math.PI*2;a+=Math.PI/2){ctx.beginPath();ctx.arc(Math.cos(a)*r*.7,Math.sin(a)*r*.7,2,0,Math.PI*2);ctx.stroke();}
      ctx.fillStyle='#fff';ctx.font='900 6.5px Segoe UI,Arial';ctx.textAlign='center';ctx.fillText('ARM+CAMO',0,3);
      if(e.revealed){ctx.font='11px Segoe UI,Arial';ctx.fillText('👁',0,-r-6);}
    }else if(e.kind==='heavyArmored'){
      ctx.fillStyle='#454e59';ctx.strokeStyle='#e7c66b';ctx.lineWidth=4;ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.fill();ctx.stroke();
      ctx.fillStyle='#333a43';ctx.beginPath();ctx.arc(0,0,r*.7,0,Math.PI*2);ctx.fill();
      ctx.strokeStyle='#dcc98a';ctx.lineWidth=2;for(let a=Math.PI/4;a<Math.PI*2;a+=Math.PI/2){ctx.beginPath();ctx.arc(Math.cos(a)*r*.74,Math.sin(a)*r*.74,2.4,0,Math.PI*2);ctx.stroke();}
      ctx.fillStyle='#ffe9b0';ctx.font='900 7px Segoe UI,Arial';ctx.textAlign='center';ctx.fillText($t('PESADO'),0,3);
    }else if(e.armored){
      ctx.fillStyle='#77818e';ctx.strokeStyle='#d4d8df';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.fillStyle='#4d5663';ctx.beginPath();ctx.arc(0,0,r*.68,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#cbd1da';ctx.lineWidth=2;for(let a=0;a<Math.PI*2;a+=Math.PI/2){ctx.beginPath();ctx.arc(Math.cos(a)*r*.72,Math.sin(a)*r*.72,2,0,Math.PI*2);ctx.stroke();}ctx.fillStyle='#fff';ctx.font='900 8px Segoe UI,Arial';ctx.textAlign='center';ctx.fillText('ARM',0,3);
    }else if(e.camo){
      const tc=tierOf(e.hp);
      ctx.fillStyle=tc.color;ctx.strokeStyle=e.elite?'#ffd36b':(e.revealed?tc.ring:'#2a2a2a');ctx.lineWidth=e.elite?3:2;ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.fill();ctx.stroke();
      ctx.globalAlpha=.5;ctx.fillStyle='#20301f';ctx.beginPath();ctx.arc(-5,-5,r*.33,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.arc(6,4,r*.38,0,Math.PI*2);ctx.fill();ctx.fillStyle='#3d4a30';ctx.beginPath();ctx.arc(4,-8,r*.20,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;
      ctx.fillStyle=tc.color;ctx.beginPath();ctx.moveTo(-4,r-1);ctx.lineTo(4,r-1);ctx.lineTo(0,r+7);ctx.closePath();ctx.fill();
      if(e.revealed){ctx.font='10px Segoe UI,Arial';ctx.textAlign='center';ctx.fillText('👁',0,-r-6);}
    }else if(e.kind==='fast'){
      const tc=tierOf(e.hp);
      ctx.strokeStyle='#fff3b0aa';ctx.lineWidth=2;for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(-r*.4-i*5,-r*.4+i*7);ctx.lineTo(-r*1.1-i*5,-r*.4+i*7);ctx.stroke();}
      ctx.fillStyle=tc.color;ctx.strokeStyle=e.elite?'#ffd36b':tc.ring;ctx.lineWidth=e.elite?3:2;ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.fill();ctx.stroke();
      ctx.fillStyle=tc.color;ctx.beginPath();ctx.moveTo(-4,r-1);ctx.lineTo(4,r-1);ctx.lineTo(0,r+7);ctx.closePath();ctx.fill();
      ctx.fillStyle='#00000088';ctx.font='900 10px Segoe UI,Arial';ctx.textAlign='center';ctx.fillText('⚡',0,4);
    }else if(e.kind==='regen'){
      const tc=tierOf(e.hp);
      ctx.fillStyle=tc.color;ctx.strokeStyle=e.elite?'#ffd36b':tc.ring;ctx.lineWidth=e.elite?3:2;ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.fill();ctx.stroke();
      ctx.fillStyle=tc.color;ctx.beginPath();ctx.moveTo(-4,r-1);ctx.lineTo(4,r-1);ctx.lineTo(0,r+7);ctx.closePath();ctx.fill();
      ctx.fillStyle='#ffffffcc';ctx.fillRect(-1.5,-r*.42,3,r*.84);ctx.fillRect(-r*.42,-1.5,r*.84,3);
      if(e.regenPause<=0){ctx.strokeStyle='#7cffa0aa';ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,r+5+Math.sin(t*3)*2,0,Math.PI*2);ctx.stroke();}
    }else{
      const tc=tierOf(e.hp);
      ctx.fillStyle=tc.color;ctx.strokeStyle=e.slowTimer>0?'#c6f6ff':e.elite?'#ffd36b':tc.ring;ctx.lineWidth=e.elite?3:2;ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.fillStyle=tc.color;ctx.beginPath();ctx.moveTo(-4,r-1);ctx.lineTo(4,r-1);ctx.lineTo(0,r+7);ctx.closePath();ctx.fill();if(e.justUnarmored>performance.now()/1000){ctx.strokeStyle='#ffdd87';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,r+6,0,Math.PI*2);ctx.stroke();}
    }
    if(e.elite&&!e.armored&&!isBoss){ctx.fillStyle='#ffffffbb';ctx.beginPath();ctx.arc(-4,-4,3,0,Math.PI*2);ctx.fill();}
    if((e.hitFlash||0)>0&&!reducedMotion.matches){ctx.save();ctx.globalAlpha=Math.min(.26,e.hitFlash*4);ctx.fillStyle='#ffffff';ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.fill();ctx.restore();}
    if((e.divineShield||0)>0){ctx.strokeStyle='#fff2a8';ctx.lineWidth=3;ctx.globalAlpha=.9;ctx.beginPath();ctx.arc(0,0,r+8,0,Math.PI*2);ctx.stroke();ctx.globalAlpha=1;ctx.font='11px Segoe UI Emoji,Segoe UI Symbol';ctx.textAlign='center';ctx.fillText('🛡️',0,-r-10);}
    if((e.rootTimer||0)>0||(e.vineSlowTimer||0)>0){
      ctx.strokeStyle='#69d17dcc';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,4,r+5,-.2,Math.PI*1.35);ctx.stroke();
      ctx.strokeStyle='#a4e3aacc';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(0,4,r+9,Math.PI*.7,Math.PI*2.1);ctx.stroke();
      ctx.fillStyle='#7fd88b';for(const a of [.4,1.8,3.4,5.2]){ctx.beginPath();ctx.ellipse(Math.cos(a)*(r+5),4+Math.sin(a)*(r+5),4,2,a,0,Math.PI*2);ctx.fill();}
    }
    ctx.restore();
    if(isBoss){ctx.fillStyle=e.raidBoss==='spine'?'#87f4ea':e.raidBoss==='eclipse'?'#d6a5ff':'#ffd36b';ctx.font='900 10px Segoe UI,Arial';ctx.textAlign='center';ctx.fillText(e.name,p.x,p.y-52);}
    const hpHalf=isBoss?52:r;const hpY=isBoss?p.y-43:p.y-r-9;ctx.fillStyle='#0009';ctx.fillRect(p.x-hpHalf,hpY,hpHalf*2,5);ctx.fillStyle=e.hp/e.maxHp>.35?'#4bd6a0':'#ff7180';ctx.fillRect(p.x-hpHalf,hpY,Math.max(0,hpHalf*2*(e.hp/e.maxHp)),5);
  }

  function fxRing(radius){
    ctx.beginPath();ctx.arc(0,0,radius,0,Math.PI*2);
  }

  function fxDiamond(width,height){
    ctx.beginPath();ctx.moveTo(width,0);ctx.lineTo(0,height);ctx.lineTo(-width,0);ctx.lineTo(0,-height);ctx.closePath();
  }

  function drawAttackPulse(p,quiet){
    const alpha=Math.max(0,p.life/p.maxLife),progress=1-alpha;
    const radius=p.range*(p.kind?(quiet?.92:1-.75*alpha*alpha):.25+.75*progress);
    ctx.save();ctx.translate(p.x,p.y);ctx.strokeStyle=p.color;ctx.fillStyle=p.color;
    ctx.lineWidth=1.5+2*alpha;ctx.globalAlpha=alpha*(quiet?.46:.72);
    fxRing(radius);ctx.stroke();
    ctx.globalAlpha=alpha*.07;ctx.fill();
    if(!quiet&&p.kind){
      ctx.globalAlpha=alpha*.35;ctx.lineWidth=1.4;
      if(p.kind==='blast'||p.kind==='shadow'){fxRing(radius*.68);ctx.stroke();}
      const segments=p.kind==='vine'?4:6;
      for(let i=0;i<segments;i++){
        ctx.rotate(Math.PI*2/segments);
        ctx.save();
        ctx.translate(radius,0);
        if(p.kind==='frost'||p.kind==='rune'){
          fxDiamond(p.kind==='frost'?5:3,2.5);ctx.fill();
        }else if(p.kind==='vine'){
          ctx.beginPath();ctx.ellipse(-2,0,5,2.6,.53,0,Math.PI*2);ctx.fill();
        }else{
          ctx.beginPath();ctx.moveTo(-4,-2);ctx.lineTo(3+progress*5,1);ctx.stroke();
        }
        ctx.restore();
      }
    }
    ctx.restore();
  }

  function drawMuzzle(f){
    const alpha=Math.max(0,f.life/f.maxLife),len=f.kind==='sniper'?22:f.kind==='burst'?16:11;
    ctx.save();ctx.translate(f.x,f.y);ctx.rotate(f.angle);ctx.globalAlpha=alpha*.72;
    ctx.fillStyle=f.color;
    if(f.shape==='rune'||f.shape==='star'){
      fxDiamond(6*alpha+3,5*alpha+2);ctx.fill();
    }else{
      ctx.beginPath();ctx.moveTo(-3,0);ctx.lineTo(len*.3,-4*alpha);
      ctx.lineTo(len,0);ctx.lineTo(len*.3,4*alpha);ctx.closePath();ctx.fill();
    }
    ctx.restore();
  }

  function drawImpact(f,quiet){
    const alpha=Math.max(0,f.life/f.maxLife),progress=1-alpha;
    const radius=(f.big?12:9)+(quiet?.4:progress)*(f.shape==='blast'?24:f.big?16:11);
    const particles=quiet?3:f.big?6:4;
    ctx.save();ctx.translate(f.x,f.y);ctx.rotate(f.seed);
    ctx.globalAlpha=alpha*(quiet?.62:.86);
    ctx.lineWidth=1+alpha;ctx.lineCap='round';ctx.strokeStyle=f.color;ctx.fillStyle=f.color;
    switch(f.shape){
      case 'blast':
      case 'vial':
        fxRing(radius);ctx.stroke();
        break;
      case 'clock':
        ctx.setLineDash([2,3]);fxRing(radius);ctx.stroke();ctx.setLineDash([]);
        break;
      case 'rune':
      case 'star':
        fxDiamond(radius*.9,radius*.9);ctx.stroke();
        break;
      case 'slash':
        ctx.beginPath();ctx.arc(1,-2,radius,-1.25,.72);ctx.stroke();
        break;
    }
    for(let i=0;i<particles;i++){
      ctx.rotate(Math.PI*2/particles);
      if(f.shape==='ice'||f.shape==='star'||f.shape==='rune'){
        ctx.save();ctx.translate(radius,0);
        fxDiamond(4.7*alpha+1,2.3*alpha+1);ctx.fill();
        if(f.shape==='ice'){
          ctx.beginPath();ctx.moveTo(-4,-4);ctx.lineTo(0,0);ctx.lineTo(-4,4);ctx.stroke();
        }
        ctx.restore();
      }else{
        ctx.beginPath();ctx.moveTo(radius*.66,0);
        if(f.shape==='spark')ctx.lineTo(radius*.82,-3);
        if(f.shape==='flame'||f.shape==='leaf')ctx.quadraticCurveTo(radius*.85,-6,radius+4,-2);
        else ctx.lineTo(radius+3,0);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function drawShot(s,time,quiet){
    const type=s.type,color=s.color||'#f3c48a',r=4+Math.min(2,Math.max(0,(s.level||1)-1));
    const angle=Math.atan2(s.ty-s.y,s.tx-s.x);
    ctx.save();ctx.translate(s.x,s.y);ctx.rotate(angle);
    ctx.lineCap='round';ctx.lineJoin='round';
    ctx.fillStyle=color;ctx.strokeStyle=color;

    const beam=type==='laser'||type==='sniper',flame=type==='fireSpear'||type==='demonking';
    if(beam||!quiet){
      const length=beam?(type==='laser'?25:30):flame?17:11;
      ctx.beginPath();ctx.moveTo(-length,0);ctx.lineTo(beam?6:1,0);
      ctx.strokeStyle='#121627';ctx.globalAlpha=.68;ctx.lineWidth=beam?7:4;ctx.stroke();
      ctx.strokeStyle=color;ctx.globalAlpha=beam?.95:.54;ctx.lineWidth=beam?4.6:2.2;ctx.stroke();
      if(beam){
        ctx.strokeStyle='#fff4e9';ctx.globalAlpha=.95;ctx.lineWidth=1.5;ctx.stroke();
        ctx.fillStyle='#fff8ef';ctx.beginPath();ctx.arc(5,0,2.2,0,Math.PI*2);ctx.fill();
      }
      ctx.globalAlpha=1;ctx.strokeStyle=color;
    }

    if(beam){
      ctx.restore();return;
    }
    ctx.strokeStyle='#182034';ctx.lineWidth=1.4;
    switch(type){
      case 'dart':
      case 'arrow':
      case 'spear':
      case 'fireSpear':{
        const size=type==='dart'?8:12;
        ctx.beginPath();ctx.moveTo(size,0);ctx.lineTo(0,-3.8);ctx.lineTo(-size,-2.7);
        ctx.lineTo(-size+3,0);ctx.lineTo(-size,2.7);ctx.lineTo(0,3.8);ctx.closePath();ctx.fill();ctx.stroke();
        ctx.fillStyle=flame?'#fff2ad':'#fff1d4';ctx.fillRect(-3,-.75,size,1.5);
        break;
      }
      case 'burst':
        ctx.fillStyle='#333247';ctx.strokeStyle='#ffc581';ctx.lineWidth=1.7;
        fxRing(r+1);ctx.fill();ctx.stroke();
        ctx.fillStyle='#ffdf9b';ctx.fillRect(-r-3,-1.5,4,3);
        ctx.fillStyle='#ff9c53';ctx.fillRect(-r-5,-.9,2,1.8);
        break;
      case 'ninja':
      case 'boomerang':
        if(!quiet)ctx.rotate(time/(type==='ninja'?75:100));
        if(type==='ninja'){
          ctx.beginPath();
          for(let i=0;i<8;i++){
            const a=i*Math.PI/4,length=i%2?2.4:r+3;
            ctx.lineTo(Math.cos(a)*length,Math.sin(a)*length);
          }
          ctx.closePath();ctx.fill();ctx.stroke();
        }else{
          ctx.beginPath();ctx.moveTo(-7,-4);ctx.quadraticCurveTo(-1,3,7,-4);
          ctx.quadraticCurveTo(3,7,0,7);ctx.quadraticCurveTo(-3,7,-7,-4);
          ctx.fill();ctx.stroke();
        }
        break;
      case 'wizard':
        ctx.rotate(quiet?Math.PI/4:time/145);
        ctx.strokeStyle=color;ctx.strokeRect(-r-2,-r-2,2*r+4,2*r+4);
        fxDiamond(r+1,r+1);ctx.fill();
        ctx.fillStyle='#f6eaff';fxDiamond(2.5,3);ctx.fill();
        break;
      case 'magic':
        ctx.beginPath();ctx.arc(0,0,r+2,-1.2,1.2);
        ctx.quadraticCurveTo(1.5,0,(r+2)*Math.cos(1.2),-(r+2)*Math.sin(1.2));
        ctx.closePath();ctx.fill();ctx.stroke();
        break;
      case 'alchemist':
        ctx.rotate(Math.PI/3);
        ctx.beginPath();ctx.moveTo(-2,-6);ctx.lineTo(2,-6);ctx.lineTo(2,-2);ctx.lineTo(5,4);
        ctx.quadraticCurveTo(5,6,3,6);ctx.lineTo(-3,6);ctx.quadraticCurveTo(-5,6,-5,4);
        ctx.lineTo(-2,-2);ctx.closePath();ctx.fill();ctx.stroke();
        ctx.fillStyle='#fff1c4';ctx.fillRect(-2.5,-5.8,5,1.8);
        break;
      case 'chronomancer':
        ctx.rotate(-angle);ctx.fillStyle='#173f49';ctx.strokeStyle=color;
        fxRing(r+2);ctx.fill();ctx.stroke();
        ctx.beginPath();ctx.moveTo(0,-3.5);ctx.lineTo(0,0);ctx.lineTo(3,1.5);ctx.stroke();
        break;
      case 'celestialDrone':
        ctx.beginPath();ctx.moveTo(7,0);ctx.lineTo(-3,-5);ctx.lineTo(-6,-3);
        ctx.lineTo(-4,0);ctx.lineTo(-6,3);ctx.lineTo(-3,5);ctx.closePath();ctx.fill();ctx.stroke();
        ctx.fillStyle='#e1faff';fxDiamond(3,1.8);ctx.fill();
        break;
      case 'demonking':
        ctx.beginPath();ctx.moveTo(-12,-4);ctx.quadraticCurveTo(-2,-2,0,-5);
        ctx.quadraticCurveTo(8,-6,8,0);ctx.quadraticCurveTo(6,6,-1,5);
        ctx.quadraticCurveTo(-7,4,-12,-4);ctx.fill();ctx.stroke();
        ctx.fillStyle='#eed5ff';fxDiamond(3.5,2);ctx.fill();
        break;
      default:
        fxRing(r);ctx.fill();ctx.stroke();
    }
    ctx.restore();
  }

  function drawAttackTrace(trace,quiet){
    if(trace.points.length<2)return;
    const alpha=Math.max(0,trace.life/trace.maxLife),color=trace.color||'#ffe66d';
    const bolt=trace.kind==='electric',curved=trace.kind==='boomerang';
    ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
    ctx.beginPath();ctx.moveTo(trace.points[0].x,trace.points[0].y);
    for(let i=1;i<trace.points.length;i++){
      const a=trace.points[i-1],b=trace.points[i],dx=b.x-a.x,dy=b.y-a.y;
      const span=Math.hypot(dx,dy)||1;
      if(bolt&&!quiet){
        const twist=Math.min(13,span*.16)*(i%2?1:-1);
        const ox=dy/span*twist,oy=-dx/span*twist;
        ctx.lineTo(a.x+dx*.33+ox,a.y+dy*.33+oy);
        ctx.lineTo(a.x+dx*.65-ox*.62,a.y+dy*.65-oy*.62);
        ctx.lineTo(b.x,b.y);
      }else if(curved&&!quiet){
        ctx.quadraticCurveTo((a.x+b.x)/2+dy*.16,(a.y+b.y)/2-dx*.16,b.x,b.y);
      }else ctx.lineTo(b.x,b.y);
    }
    ctx.globalAlpha=alpha*.57;ctx.strokeStyle='#151a2f';ctx.lineWidth=bolt?8:5;ctx.stroke();
    ctx.globalAlpha=alpha*.82;ctx.strokeStyle=color;ctx.lineWidth=bolt?4.8:3;ctx.stroke();
    ctx.globalAlpha=alpha*.90;ctx.strokeStyle='#fff6df';ctx.lineWidth=bolt?1.5:1;ctx.stroke();
    ctx.restore();
  }

  function drawObserverPlane(plane){
    ctx.save();ctx.translate(plane.x,plane.y);
    ctx.beginPath();ctx.moveTo(22,0);ctx.quadraticCurveTo(18,-4,8,-4);
    ctx.lineTo(-5,-18);ctx.lineTo(-11,-17);ctx.lineTo(-6,-4);ctx.lineTo(-15,-3);
    ctx.lineTo(-21,-8);ctx.lineTo(-23,-6);ctx.lineTo(-20,0);ctx.lineTo(-23,6);
    ctx.lineTo(-21,8);ctx.lineTo(-15,3);ctx.lineTo(-6,4);ctx.lineTo(-11,17);
    ctx.lineTo(-5,18);ctx.lineTo(8,4);ctx.quadraticCurveTo(18,4,22,0);ctx.closePath();
    ctx.fillStyle='#596e7c';ctx.strokeStyle='#182337';ctx.lineWidth=2;ctx.fill();ctx.stroke();
    ctx.fillStyle='#aef1fa';ctx.beginPath();ctx.ellipse(10,0,4,2.1,0,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='#e6bf7e';ctx.fillRect(-10,-16,4,3);ctx.fillRect(-10,13,4,3);
    ctx.restore();
  }

  function drawObserverBomb(bomb){
    ctx.save();ctx.translate(bomb.x,bomb.y);ctx.rotate(Math.atan2(bomb.targetY-bomb.y,bomb.targetX-bomb.x));
    ctx.fillStyle='#343849';ctx.strokeStyle='#ffc37c';ctx.lineWidth=1.6;
    ctx.beginPath();ctx.ellipse(0,0,7.5,4.7,0,0,Math.PI*2);ctx.fill();ctx.stroke();
    ctx.fillStyle='#ffb75f';ctx.fillRect(-9,-3.5,3,7);
    ctx.restore();
  }

function draw(){
  const time=performance.now(),budget=fxOptions(),quiet=budget.quiet||state.impactFx.length>32||state.shots.length>48;
  ctx.clearRect(0,0,W,H);
  ctx.save();
  if(state.screenShake>0&&!quiet){const sh=state.screenShake;ctx.translate(Math.sin(time*.08)*sh,Math.cos(time*.09)*sh);}
  drawMap();
  for(const boss of state.enemies){if(boss.dead||boss.raidBoss!=='eclipse')continue;const p=pointAt(boss.d,boss.path),c=EventRules.classes[EventRules.phaseClass(boss.bossPhase)],warning=(boss.auraWarning||0)>0;ctx.save();ctx.fillStyle=c.color+'16';ctx.strokeStyle=c.color;ctx.lineWidth=3;ctx.setLineDash(warning?[10,8]:[]);ctx.beginPath();ctx.arc(p.x,p.y,boss.auraRadius||150,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.setLineDash([]);ctx.font='bold 12px Segoe UI,Arial';ctx.textAlign='center';ctx.fillStyle='#fff';ctx.fillText(c.icon+' '+c.name+(warning?' · '+Math.ceil(boss.auraWarning)+'s':' · '+(boss.auraCount||0)+' gatos'),p.x,p.y-(boss.auraRadius||150)+18);ctx.restore();}
  drawParticles();
  state.pulses.forEach(p=>drawAttackPulse(p,quiet));

  state.towers.forEach(drawTower);
  for(const unit of state.towers){if(!unit.eclipseStunned)continue;ctx.save();ctx.strokeStyle='#dda6ff';ctx.fillStyle='#c38cff22';ctx.lineWidth=3;ctx.beginPath();ctx.arc(unit.x,unit.y,29,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.fillStyle='#ffe6ff';ctx.font='bold 11px Segoe UI,Arial';ctx.textAlign='center';ctx.fillText('🌑 ATORDOADO',unit.x,unit.y-36);ctx.restore();}
  if(state.hero)drawHero(state.hero);
  if(!quiet)state.muzzleFx.forEach(drawMuzzle);
  state.enemies.forEach(e=>{if(!e.dead)drawEnemy(e);});
  drawShadowBloons();
  state.enemies.forEach(e=>{
    if(e.dead||(e.fearTimer||0)<=0)return;
    const p=pointAt(e.d,e.path);ctx.save();ctx.translate(p.x,p.y);ctx.globalAlpha=.82;ctx.strokeStyle='#c56bff';ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,e.kind==='boss'?32:23,0,Math.PI*2);ctx.stroke();ctx.font='13px Segoe UI Emoji';ctx.textAlign='center';ctx.fillText('😨',0,e.kind==='boss'?-38:-28);ctx.restore();
  });
  state.enemies.forEach(e=>{
    if(e.dead||(e.markTimer||0)<=0)return;
    const p=pointAt(e.d,e.path);
    ctx.save();ctx.translate(p.x,p.y);ctx.strokeStyle='#c8b2ff';ctx.lineWidth=2;ctx.setLineDash([3,3]);
    ctx.beginPath();ctx.arc(0,0,e.kind==='boss'?27:20,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);
    ctx.fillStyle='#e9deff';ctx.font='10px Segoe UI,Arial';ctx.textAlign='center';ctx.fillText(`🎯 +${Math.round((e.markBonus||0)*100)}%`,0,-24);ctx.restore();
  });

  state.pulses.forEach(p=>{
    const progress=1-(p.life/p.maxLife),r=p.range*(.25+.75*progress),alpha=Math.max(0,p.life/p.maxLife);
    ctx.save();ctx.globalAlpha=alpha*.75;ctx.strokeStyle=p.color;ctx.lineWidth=4-2*progress;ctx.beginPath();ctx.arc(p.x,p.y,r,0,Math.PI*2);ctx.stroke();
    ctx.globalAlpha=alpha*.10;ctx.fillStyle=p.color;ctx.beginPath();ctx.arc(p.x,p.y,r,0,Math.PI*2);ctx.fill();ctx.restore();
  });

  state.muzzleFx.forEach(f=>{
    const a=Math.max(0,f.life/f.maxLife);ctx.save();ctx.translate(f.x,f.y);ctx.rotate(f.angle);ctx.globalAlpha=a;
    ctx.fillStyle=f.color;ctx.shadowColor=f.color;ctx.shadowBlur=f.kind==='sniper'?14:9;
    const len=f.kind==='sniper'?22:f.kind==='burst'?16:12;
    ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(len,-4*a);ctx.lineTo(len*1.25,0);ctx.lineTo(len,4*a);ctx.closePath();ctx.fill();ctx.restore();
  });

  state.impactFx.forEach(f=>{
    const alpha=Math.max(0,f.life/f.maxLife),progress=1-alpha;
    const radius=(f.big?6:3)+progress*(f.shape==='blast'?29:f.big?19:12);
    ctx.save();ctx.translate(f.x,f.y);ctx.globalAlpha=alpha;
    ctx.strokeStyle=f.color;ctx.lineWidth=(f.big?3:2)*alpha+.5;
    if(f.shape==='blast'){
      ctx.beginPath();ctx.arc(0,0,radius,0,Math.PI*2);ctx.stroke();
      ctx.strokeStyle='#ffe6b7';ctx.beginPath();ctx.arc(0,0,radius*.68,0,Math.PI*2);ctx.stroke();
    }
    ctx.rotate(f.seed);
    for(let i=0;i<f.shards;i++){
      ctx.rotate(2*Math.PI/f.shards);
      ctx.beginPath();
      if(f.shape==='ice'){
        ctx.moveTo(radius-6,0);ctx.lineTo(radius,-2.5);ctx.lineTo(radius+5,0);ctx.lineTo(radius,2.5);ctx.closePath();
        ctx.fillStyle='#e9fbff';ctx.fill();
      }else{
        ctx.moveTo(radius*.62,0);
        if(f.shape==='spark')ctx.lineTo(radius*.83,-3);
        ctx.lineTo(radius+3,0);ctx.stroke();
      }
    }
    if(!reducedMotion.matches&&progress<.36){
      ctx.globalAlpha=alpha*.78;ctx.fillStyle='#fff5d9';ctx.beginPath();ctx.arc(0,0,f.big?4:2,0,2*Math.PI);ctx.fill();
    }
    ctx.restore();
  });

  state.shots.forEach(s=>{
    const rr=4+Math.min(3,(s.level||1)-1);
    ctx.save();ctx.translate(s.x,s.y);ctx.fillStyle=s.color||'#fff';ctx.strokeStyle=s.color||'#fff';
    if(s.type==='laser'||s.type==='sniper'){
      const len=s.type==='laser'?18:26;
      ctx.rotate(Math.atan2(s.ty-s.y,s.tx-s.x));ctx.lineCap='round';
      ctx.beginPath();ctx.moveTo(-len,0);ctx.lineTo(5,0);
      ctx.lineWidth=s.type==='laser'?5:3;ctx.stroke();
      ctx.strokeStyle='#fff4df';ctx.lineWidth=1.4;ctx.stroke();
    }else if(s.type==='dart'||s.type==='celestialDrone'){
      ctx.rotate(Math.atan2(s.ty-s.y,s.tx-s.x));
      ctx.beginPath();ctx.moveTo(-9,-3);ctx.lineTo(8,0);ctx.lineTo(-9,3);ctx.lineTo(-5,0);ctx.closePath();ctx.fill();
      ctx.fillStyle='#f8f3dc';ctx.fillRect(-4,-.7,8,1.4);
    }else if(s.type==='burst'){
      ctx.rotate(Math.atan2(s.ty-s.y,s.tx-s.x));
      ctx.fillStyle='#ffb45c';ctx.beginPath();ctx.moveTo(-13,-2);ctx.lineTo(0,-3);ctx.lineTo(0,3);ctx.closePath();ctx.fill();
      ctx.fillStyle='#362b34';ctx.strokeStyle='#ffc381';ctx.lineWidth=1.5;
      ctx.beginPath();ctx.arc(0,0,rr+1,0,2*Math.PI);ctx.fill();ctx.stroke();
    }else if(s.type==='wizard'){
      ctx.rotate(performance.now()/130);ctx.lineWidth=1.4;
      ctx.strokeRect(-rr-1,-rr-1,2*rr+2,2*rr+2);
      ctx.rotate(Math.PI/4);ctx.fillRect(-rr*.6,-rr*.6,rr*1.2,rr*1.2);
    }
    else if(s.type==='arrow'){ctx.rotate(Math.atan2(s.ty-s.y,s.tx-s.x));ctx.strokeStyle='#c88f4b';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-8,0);ctx.lineTo(8,0);ctx.stroke();ctx.fillStyle='#f3bf67';ctx.beginPath();ctx.moveTo(9,0);ctx.lineTo(3,-3);ctx.lineTo(3,3);ctx.closePath();ctx.fill();}
    else if(s.type==='spear'||s.type==='fireSpear'){ctx.rotate(Math.atan2(s.ty-s.y,s.tx-s.x));ctx.strokeStyle=s.type==='fireSpear'?'#ff8b63':'#d4c29b';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-12,0);ctx.lineTo(10,0);ctx.stroke();ctx.fillStyle=s.type==='fireSpear'?'#ffb35f':'#d9dee5';ctx.beginPath();ctx.moveTo(13,0);ctx.lineTo(5,-4);ctx.lineTo(5,4);ctx.closePath();ctx.fill();if(s.type==='fireSpear'){ctx.shadowColor='#ff6a3d';ctx.shadowBlur=10;ctx.fillStyle='#ff6a3d';ctx.beginPath();ctx.arc(-8,0,3,0,Math.PI*2);ctx.fill();}}
    else if(s.type==='ninja'){ctx.rotate(performance.now()/90);ctx.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,r2=i%2?2:rr+2;ctx.lineTo(Math.cos(a)*r2,Math.sin(a)*r2);}ctx.closePath();ctx.fill();}
    else if(s.type==='boomerang'){ctx.rotate(performance.now()/105);ctx.lineWidth=3;ctx.lineCap='round';ctx.beginPath();ctx.arc(0,0,7,-2.4,-.35);ctx.stroke();ctx.beginPath();ctx.arc(0,0,7,.35,2.4);ctx.stroke();}
    else if(s.type==='alchemist'){ctx.shadowColor=s.color;ctx.shadowBlur=7;ctx.beginPath();ctx.arc(0,2,5,0,Math.PI*2);ctx.fill();ctx.fillRect(-2,-6,4,6);ctx.shadowBlur=0;}
    else if(s.type==='chronomancer'){ctx.shadowColor=s.color;ctx.shadowBlur=8;ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,6,0,Math.PI*2);ctx.stroke();ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-4);ctx.moveTo(0,0);ctx.lineTo(3,0);ctx.stroke();}
    else{ctx.beginPath();ctx.arc(0,0,rr,0,Math.PI*2);ctx.fill();}
    ctx.restore();
  });

  state.airstrikes.forEach(a=>{
    ctx.save();ctx.translate(a.x,a.y);ctx.font='30px Segoe UI Emoji,Segoe UI Symbol';ctx.textAlign='center';
    ctx.shadowColor='#70caea';ctx.shadowBlur=10;ctx.fillText('✈️',0,0);ctx.shadowBlur=0;ctx.restore();
  });
  state.bombs.forEach(b=>{
    ctx.save();ctx.translate(b.x,b.y);ctx.font='20px Segoe UI Emoji,Segoe UI Symbol';ctx.textAlign='center';
    ctx.shadowColor='#ffb347';ctx.shadowBlur=8;ctx.fillText('💣',0,0);ctx.restore();
  });

  state.lightning.forEach(l=>{
    const alpha=Math.max(0,l.life/l.maxLife);
    ctx.save();ctx.globalAlpha=alpha;ctx.strokeStyle=l.color||'#ffe66d';ctx.shadowColor=l.color||'#ffe66d';ctx.lineWidth=l.kind==='arrow'?2:l.kind==='sniperPierce'?2.5:3;ctx.shadowBlur=l.kind==='arrow'?3:l.kind==='sniperPierce'?6:12;
    for(let i=0;i<l.points.length-1;i++){
      const a=l.points[i],b=l.points[i+1];
      if(l.kind==='arrow'||l.kind==='sniperPierce'){
        ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
      }else{
        const mx=(a.x+b.x)/2+(i%2?8:-8),my=(a.y+b.y)/2+(i%2?-7:7);
        ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(mx,my);ctx.lineTo(b.x,b.y);ctx.stroke();
      }
    }
    ctx.restore();
  });

  state.floatTexts.forEach(f=>{
    const a=Math.max(0,f.life/f.maxLife);
    ctx.save();ctx.globalAlpha=Math.min(1,a*1.5);ctx.fillStyle=f.color;ctx.font=(f.crit?'800 14px':'700 12px')+' Segoe UI,Arial';ctx.textAlign='center';
    ctx.strokeStyle='#0a161ce6';ctx.lineWidth=3;ctx.lineJoin='round';ctx.strokeText(f.text,f.x,f.y);ctx.fillText(f.text,f.x,f.y);ctx.restore();
  });

  ctx.restore(); // fim do tremor visual do mundo

  if(state.relics.spear>0){ctx.save();ctx.strokeStyle='#edc278bb';ctx.lineWidth=4;ctx.strokeRect(3,3,W-6,H-6);ctx.restore();}
  if(state.relics.domain>0){ctx.save();ctx.fillStyle='#90d7f411';ctx.fillRect(0,0,W,H);ctx.strokeStyle='#a2def2cc';ctx.lineWidth=3;ctx.setLineDash([12,8]);ctx.strokeRect(7,7,W-14,H-14);ctx.restore();}

  if(effectActive('blizzard')){ctx.fillStyle='#b9ecff16';ctx.fillRect(0,0,W,H);}
  if(effectActive('frenzy')){ctx.strokeStyle='#ffd36b66';ctx.lineWidth=5;ctx.strokeRect(2.5,2.5,W-5,H-5);}
  if(effectActive('focus')){ctx.strokeStyle='#ff718066';ctx.lineWidth=3;ctx.strokeRect(8.5,8.5,W-17,H-17);}

  ctx.save();ctx.textAlign='left';ctx.font='800 11px Segoe UI,Arial';ctx.fillStyle='#071019bb';ctx.fillRect(12,12,136,30);ctx.fillStyle='#dceef6';ctx.fillText($T`⏩ Velocidade ${state.gameSpeed}×`,22,31);ctx.restore();

  state.towers.forEach(t=>{if(t.type==='mister'&&t.misterQuit)drawMisterBubble(t);});
  if(state.completed&&scenario){
    ctx.fillStyle='#05050bd4';ctx.fillRect(0,0,W,H);
    ctx.fillStyle='#f3bf67';ctx.font='900 38px Segoe UI,Arial';ctx.textAlign='center';ctx.fillText($t(scenario.name),W/2,H/2-12);
    ctx.fillStyle='#dceef6';ctx.font='800 20px Segoe UI,Arial';ctx.fillText($T`✓ ${scenario.rounds} rodadas`,W/2,H/2+25);
  }else if(state.completed){
    const stars=mapStars(state.map),diff=currentDifficulty();
    ctx.fillStyle='#05050bd4';ctx.fillRect(0,0,W,H);
    ctx.fillStyle='#f3bf67';ctx.font='900 38px Segoe UI,Arial';ctx.textAlign='center';ctx.fillText($t('🏆 MAPA CONCLUÍDO'),W/2,H/2-58);
    ctx.fillStyle='#f6f4ff';ctx.font='800 20px Segoe UI,Arial';ctx.fillText(`${currentMap().name} • ${diff.name}`,W/2,H/2-20);
    if(!isRandom()){
      ctx.fillStyle='#f3bf67';ctx.font='900 28px Segoe UI,Arial';ctx.fillText('★'.repeat(stars)+'☆'.repeat(3-stars),W/2,H/2+20);
      ctx.fillStyle='#c9d8df';ctx.font='600 13px Segoe UI,Arial';ctx.fillText($T`${stars}/3 dificuldades concluídas neste mapa`,W/2,H/2+50);
    }
    ctx.fillStyle='#c9d8df';ctx.font='600 13px Segoe UI,Arial';
    ctx.fillText($T`Conta: nível ${profile.level} • ${profile.xp}/${requiredXp(profile.level)} XP`,W/2,H/2+72);
  }else if(state.lives<=0){
    ctx.fillStyle='#05050bd4';ctx.fillRect(0,0,W,H);ctx.fillStyle='#f6f4ff';ctx.font='900 34px Segoe UI,Arial';ctx.textAlign='center';ctx.fillText($t('Fim de jogo'),W/2,H/2-8);ctx.font='600 15px Segoe UI,Arial';ctx.fillText($t('Veja o resultado da partida.'),W/2,H/2+25);
  }
}

function loop(ts){
  if(!state.last)state.last=ts;
  const realDt=Math.min(.05,(ts-state.last)/1000);state.last=ts;
  const simDt=realDt*state.gameSpeed;
  if(!lanGuest())update(simDt,ts);
  if(lanHost())broadcastLanSnapshot();
  draw();renderPlaytestDebug(ts);requestAnimationFrame(loop);
}

canvas.addEventListener('click',e=>{
  const rect=canvas.getBoundingClientRect(),x=(e.clientX-rect.left)*W/rect.width,y=(e.clientY-rect.top)*H/rect.height;
  if(state.repositionTower){moveRepositionedTower(x,y);return;}
  if(state.selected==='__mystery__'){placeTower(x,y);return;}
  const hitHero=heroAt(x,y);
  if(hitHero){
    if(lan?.connected&&hitHero.owner&&hitHero.owner!==localWalletId()){cancelPlacement(true);state.selectedTower=null;state.selectedHero=false;setMsg($t('🦸 Este herói pertence a outro jogador.'));return;}
    cancelPlacement(true);state.selectedTower=null;state.selectedHero=true;updateUpgradePanel();const hs=heroStats(hitHero),def=HEROES[hitHero.type];
    setMsg($T`🦸 ${def.name} • Nv.${hitHero.level}/10 • ${def.role}${def.farm?$T` • +🐟 ${hs.farmIncome}/rodada`:$T` • Dano ${hs.damage} • Range ${hs.range}`} • eliminações ${hitHero.pops||0}. XP e habilidades ficam no painel HERÓI à direita.`);
    renderHeroHud();return;
  }
  const hit=towerAt(x,y);
  if(hit){
    if(lan?.connected&&hit.owner&&hit.owner!==localWalletId()){cancelPlacement(true);state.selectedTower=null;state.selectedHero=false;setMsg($t('🐾 Este gatinho pertence a outro jogador. Você pode colocar e melhorar os seus próprios gatinhos.'));return;}
    cancelPlacement(true);state.selectedTower=hit.id;state.selectedHero=false;notifyMatchTutorialAction('towerInspected');renderHeroHud();const st=towerStats(hit);
    const cadence=st.farm?$T`+🐟 ${st.farmIncome} por rodada`:st.rootHold?$T`recarga ${st.rate.toFixed(1)}s`:$T`${(1/st.rate).toFixed(1)} ataques/s`;
    setMsg(hit.type==='dart'
      ?$T`${st.name} selecionado • ${dartPaths(hit).map((v,i)=>`C${i+1}:T${v}`).join(' / ')} • os caminhos estão na aba da direita.`
      :hit.type==='sniper'
        ?$T`${st.name} selecionado • ${sniperPaths(hit).map((v,i)=>`C${i+1}:T${v}`).join(' / ')} • escolha Atirador, Caçador ou Observador na aba da direita.`
        :st.farm
          ?$T`${st.name} nível ${hit.level} selecionado. Farm econômico • ${cadence} • upgrades na aba da direita.`
          :$T`${st.name} nível ${hit.level} selecionado. ${st.rootHold?$t('Controle'):$T`Dano ${st.damage.toFixed(2)}`} • ${st.globalRange?$t('range GLOBAL'):`range ${st.range}`} • ${cadence}. Upgrades na aba da direita.`);
    updateUpgradePanel();updateStats();return;
  }
  if(state.selectedTower){closeUpgradePanel(true);setMsg($t('Painel de upgrades fechado. Clique em um gatinho para posicionar ou em uma unidade para abrir seus upgrades.'));return;}
  if(state.selectedHero){state.selectedHero=false;renderHeroHud();setMsg($t('Painel do Herói fechado. Clique no herói em campo para reabrir o XP e as habilidades.'));return;}
  if(state.selected==='__hero__'){placeHero(x,y);return;}
  if(state.selected){placeTower(x,y);return;}
  setMsg($t('Nenhum gatinho ou herói está pronto para posicionar. Selecione uma unidade na barra da direita primeiro.'));
});

if($('#td-start'))$('#td-start').onclick=startWave;
$('#rogue-open-cards').onclick=openRogueDraft;
$('#rogue-reserve').onclick=e=>{const b=e.target.closest('[data-rogue-reserve]');if(b){armPlacement('__reserve:'+b.dataset.rogueReserve);renderRogueHud();}};
$('#rogue-draft').onclick=e=>{const b=e.target.closest('[data-rogue-card]');if(!b||b.disabled)return;rogueCardSelection=b.dataset.rogueCard;$$('[data-rogue-card]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));$('#rogue-modal-action').disabled=false;};
$('#rogue-modal-action').onclick=()=>{if(state.rogue?.awaiting)advanceRogueStage();else applyRogueCard(rogueCardSelection);};
$('#rogue-modal-close').onclick=()=>closeRogueModal(true);
$('#rogue-modal-lobby').onclick=()=>returnToMatchLobby(true,'rogue');
$('#td-relics').onclick=e=>{const b=e.target.closest('[data-activate-relic]');if(b&&!b.disabled)activateRelic(b.dataset.activateRelic);};
$('#relic-confirm-cancel').onclick=()=>closeSacrifice(true);
$('#relic-confirm-accept').onclick=()=>{closeSacrifice(true);activateRelic('sacrifice',true);};
$('#td-market').onclick=()=>{sfx('ui');openMarket();};
$('#market-close').onclick=$('#market-back').onclick=()=>{sfx('ui');closeMarket();};
$('#market-modal').onclick=e=>{if(e.target===e.currentTarget)closeMarket();};
$('#market-offers').onclick=e=>{
  const button=e.target.closest('[data-market-offer]');if(!button||button.disabled)return;
  marketSelection=button.dataset.marketOffer;marketNotice='';renderMarket();
  $('#market-confirmation').scrollIntoView({block:'nearest'});
};
$('#market-accept').onclick=()=>{if(acceptMarketDeal(marketSelection)){sfx('ui');$('#market-back').focus();}};
if($('#td-reset'))$('#td-reset').onclick=()=>{
  sfx('ui');runMapLoading(state.map,state.difficulty,reset,state.mode);
};
if($('#td-exit'))$('#td-exit').onclick=()=>{sfx('ui');openPauseMenu();};
if($('#td-pause'))$('#td-pause').onclick=()=>{
  if(state.paused){closePauseMenu(true);setMsg($T`Jogo rodando em ${state.gameSpeed}×.`);}
  else{openPauseMenu();setMsg($t('Partida pausada.'));}
};
if($('#menu-resume'))$('#menu-resume').onclick=()=>{sfx('ui');closePauseMenu(true);setMsg($T`Jogo rodando em ${state.gameSpeed}×.`);};
function restartMatch(){
  reset();
  if(captureCheckpoint())saveProfile();
}
if($('#menu-restart'))$('#menu-restart').onclick=()=>{
  if(canCheckpoint()&&!confirmReplacement(state.mode))return;
  sfx('ui');closePauseMenu(false);runMapLoading(state.map,state.difficulty,restartMatch,state.mode,scenario);
};
function returnToMatchLobby(navigate=true,destination){
  closeRogueModal(false);closeSacrifice(false);
  closeMarket(false,false);
  const captured=captureCheckpoint();
  if((captured||destination==='hub'&&canCheckpoint())&&!saveProfile(false)&&destination==='hub'){
    showSaveIoStatus($t('O navegador não conseguiu guardar a partida.'),true);return;
  }
  const screen=destination||(isRogue()?'rogue':scenario?(scenario.weekKey?'missions':'hub'):isTraining()?'training':isBossEvent()?'event':'play');
  if(lanHost()){lan.send('return-lobby',{screen});lan.setAccepting(true);}
  else if(lanGuest())lan.disconnect();
  closePauseMenu(false);hideGameModal('#result-screen');state.paused=true;
  if(navigate)setScreen(screen);
}
if($('#menu-lobby'))$('#menu-lobby').onclick=()=>{sfx('ui');returnToMatchLobby();};
$('#menu-save-lobby').onclick=()=>{
  if(state.waveActive&&!confirm($t('Ao retomar, você volta ao intervalo salvo antes do combate. Voltar à central?')))return;
  sfx('ui');returnToMatchLobby(true,'hub');
};
$('#solo-checkpoints').onclick=e=>{
  const button=e.target.closest('[data-checkpoint-mode]');if(button){sfx('ui');resumeCheckpoint(button.dataset.checkpointMode);}
};
window.addEventListener('pagehide',()=>{
  if(document.body.dataset.screen==='game'&&captureCheckpoint())saveProfile(false);
});
if($('#menu-close'))$('#menu-close').onclick=()=>{sfx('ui');hideGameModal('#pause-menu');};
if($('#hub-settings-btn'))$('#hub-settings-btn').onclick=()=>{sfx('ui');openSettingsModal();};
if($('#menu-support-creator'))$('#menu-support-creator').onclick=()=>{sfx('ui');showGameModal('#support-creator-modal');};
if($('#support-creator-close'))$('#support-creator-close').onclick=()=>{sfx('ui');hideGameModal('#support-creator-modal');};
if($('#support-creator-modal'))$('#support-creator-modal').onclick=e=>{if(e.target===e.currentTarget)hideGameModal('#support-creator-modal');};
if($('#support-copy-pix'))$('#support-copy-pix').onclick=async()=>{
  sfx('ui');
  try{
    await navigator.clipboard.writeText(CREATOR_PIX_PAYLOAD);
    setMsg($t('📋 Código Pix copiado.'));
  }catch(_err){
    try{
      const ta=document.createElement('textarea');ta.value=CREATOR_PIX_PAYLOAD;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();
      setMsg($t('📋 Código Pix copiado.'));
    }catch(_err2){
      setMsg($t('Não foi possível copiar automaticamente.'));
    }
  }
};
if($('#menu-replay-tutorial'))$('#menu-replay-tutorial').onclick=()=>{sfx('ui');profile.matchTutorialSeen=false;saveProfile();showSaveIoStatus($t('✓ Tutorial guiado será mostrado ao entrar na próxima partida.'));};
if($('#menu-volume'))$('#menu-volume').oninput=e=>{
  profile.settings.volume=Math.max(0,Math.min(1,Number(e.target.value)/100));
  saveProfile();syncVolumeUi();
};
if($('#menu-music'))$('#menu-music').oninput=e=>{
  profile.settings.musicVolume=Math.max(0,Math.min(1,Number(e.target.value)/100));
  saveProfile();syncVolumeUi();
  if(profile.settings.musicVolume<=0)stopMusic();
  else if(!musicState)startMusic();else updateMusicVolume();
};
if($('#result-retry'))$('#result-retry').onclick=()=>{sfx('ui');hideGameModal('#result-screen');runMapLoading(state.map,state.difficulty,restartMatch,state.mode,scenario);};
if($('#result-lobby'))$('#result-lobby').onclick=()=>{sfx('ui');returnToMatchLobby();};
if($('#result-next'))$('#result-next').onclick=e=>{
  const mapId=e.currentTarget.dataset.nextMap,diffId=e.currentTarget.dataset.nextDifficulty;
  if(!mapId||!diffId||!confirmReplacement('campaign'))return;
  sfx('ui');hideGameModal('#result-screen');runMapLoading(mapId,diffId,()=>{loadSelection(mapId,diffId,'campaign');setScreen('game');if(captureCheckpoint())saveProfile();},'campaign');
};
window.addEventListener('keydown',e=>{
  if(rogueModalOpen||sacrificeOpen){
    if(e.key==='Escape'){e.preventDefault();if(sacrificeOpen)closeSacrifice(true);else if(!state.rogue?.awaiting)closeRogueModal(true);return;}
    if(e.key==='Tab'){
      const selector=sacrificeOpen?'#relic-confirm-modal':'#rogue-modal',buttons=$$(selector+' button:not(:disabled)').filter(b=>!b.hidden&&b.getClientRects().length),first=buttons[0],last=buttons[buttons.length-1];
      if(e.shiftKey&&(!buttons.includes(document.activeElement)||document.activeElement===first)){e.preventDefault();last?.focus();}else if(!e.shiftKey&&(!buttons.includes(document.activeElement)||document.activeElement===last)){e.preventDefault();first?.focus();}
    }return;
  }
  if(marketOpen){
    if(e.key==='Escape'){e.preventDefault();closeMarket();return;}
    if(e.key==='Tab'){
      const controls=$$('#market-modal button:not(:disabled)').filter(button=>!button.hidden&&button.getClientRects().length);
      const first=controls[0],last=controls[controls.length-1];
      if(e.shiftKey&&(!controls.includes(document.activeElement)||document.activeElement===first)){e.preventDefault();last?.focus();}
      else if(!e.shiftKey&&(!controls.includes(document.activeElement)||document.activeElement===last)){e.preventDefault();first?.focus();}
    }
    return;
  }
  if(e.key==='Escape'&&closeCatBuildModal()){e.preventDefault();return;}
  if(e.key==='F8'&&document.body.dataset.screen==='game'){e.preventDefault();togglePlaytestDebug();return;}
  if(e.key!=='Escape'||document.body.dataset.screen!=='game'||state.completed||state.lives<=0)return;
  if(state.repositionTower){cancelReposition();return;}
  if(state.selected){cancelPlacement();return;}
  if(state.selectedTower){closeUpgradePanel(false);return;}
  if(state.menuOpen)closePauseMenu(true);else openPauseMenu();
});
if($('#cat-build-close'))$('#cat-build-close').onclick=closeCatBuildModal;
if($('#cat-build-modal'))$('#cat-build-modal').onclick=e=>{if(e.target.id==='cat-build-modal')closeCatBuildModal();};
if($('#secret-unlock-close'))$('#secret-unlock-close').onclick=closeSecretReveal;
if($('#td-upgrade'))$('#td-upgrade').onclick=upgradeTower;
if($('#td-reposition'))$('#td-reposition').onclick=e=>{e.stopPropagation();beginReposition();};
if($('#td-sell'))$('#td-sell').onclick=e=>{e.stopPropagation();sellSelectedTower();};
if($('#td-mastery-ability'))$('#td-mastery-ability').onclick=e=>{e.stopPropagation();activateMasteryAbility();};
if($('#td-upgrade-close'))$('#td-upgrade-close').onclick=e=>{e.stopPropagation();closeUpgradePanel(false);};
if($('#td-priority'))$('#td-priority').onchange=e=>{
  const t=selectedTower();if(!t)return;
  if(requestLanAction('priority',{towerId:t.id,priority:e.target.value}))return;
  t.priority=TARGET_PRIORITIES.includes(e.target.value)?e.target.value:'first';
};

document.addEventListener('click',e=>{
  if(document.body.dataset.screen!=='game'||!state.selectedTower)return;
  if(e.target.closest('#td-upgrade-bar')||e.target.closest('#personal-td-canvas'))return;
  closeUpgradePanel(true);
});

$$('[data-speed]').forEach(btn=>btn.onclick=()=>{
  const speed=Math.max(1,Math.min(3,Number(btn.dataset.speed)||1));
  if(requestLanAction('speed',{speed})){setMsg($t('🐾 Mudança de velocidade solicitada ao anfitrião.'));return;}
  state.gameSpeed=speed;
  updateSpeedButtons();setMsg($T`Velocidade alterada para ${state.gameSpeed}×.`);
});

if($('#td-hero-deploy'))$('#td-hero-deploy').onclick=()=>{
  if(scenario||isRandom())return;
  if(state.hero){setMsg($T`🦸 ${HEROES[state.hero.type].name} já está em campo. O limite é 1 herói por partida.`);return;}
  if(state.selected==='__hero__'){cancelPlacement();return;}
  armHeroPlacement();const h=currentHeroDef();setMsg($T`📍 ${h.icon} ${h.name} pronto para posicionar por 🐟 ${heroPrice(profile.selectedHero,state.map)}. Limite: 1 Herói Gatinho por partida.`);
};
if($('#td-hero-skill'))$('#td-hero-skill').onclick=e=>{e.stopPropagation();activateHeroSkill();};
if($('#td-hero-ultimate'))$('#td-hero-ultimate').onclick=e=>{e.stopPropagation();activateHeroUltimate();};
if($('#td-hero-buy-level'))$('#td-hero-buy-level').onclick=e=>{e.stopPropagation();buyHeroLevel();};

$('#td-mystery-box').onclick=()=>{
  if(!isMystery())return;
  if(state.selected==='__mystery__'){cancelPlacement();return;}
  armPlacement('__mystery__');
  setMsg($t('Escolha um ponto do mapa para revelar o gatinho.'));
};
$$('.td-tower-picker [data-td-tower]').forEach(btn=>btn.onclick=()=>{
  if(isMystery())return;
  const id=btn.dataset.tdTower,t=types[id];
  if(state.repositionTower)cancelReposition(true);
  if(!allowedMatchTower(id)){setMsg(scenario?$t('Gatinho fora da equipe desta missão.'):$T`${t.name} libera no nível ${t.unlockLevel}.`);return;}
  if(scenarioTeamFull()){setMsg($t('Limite de gatinhos em campo atingido.'));return;}
  const limit=matchTowerLimit(id),placed=id==='litter'?state.towers.filter(tower=>tower.type==='litter').length:towerCount(id);if(placed>=limit){setMsg($T`🐾 ${t.name}: limite de ${limit} unidade${limit===1?'':'s'} atingido.`);return;}
  if(state.selected===id){cancelPlacement();return;}
  armPlacement(id);notifyMatchTutorialAction('towerSelected');
  let warning='';
  if(t.farm)warning=$T` Farm: +🐟 ${t.farmIncome} por rodada concluída e não ataca.`;
  else if(t.globalRange)warning=$t(' Alcance GLOBAL e detecção de CAMUFLADOS.');
  else if(t.fullAoe)warning=$t(' FULL AOE: atinge todos os alvos válidos no alcance.');
  else if(t.breaksArmor)warning=$t(' Quebra BLINDADOS.');
  setMsg($T`📍 ${t.name} pronto para posicionar por 🐟 ${towerPrice(id,state.map)} (${mapCategoryForMap(state.map).name}).${warning} Clique UMA vez em um local válido do mapa. Depois da colocação, a seleção será cancelada.`);
});

if($('#play-enter'))$('#play-enter').onclick=()=>{
  if(lan?.isGuest)return;
  const enterBtn=$('#play-enter');
  if(enterBtn&&enterBtn.dataset.loading==='1')return;
  const mapId=lobbySelection.map,diffId=lobbySelection.difficulty,modeId=lobbySelection.mode;
  if(!teamModeUnlocked(modeId)){renderMapLobby();return;}
  if(modeId==='random'&&roomBusy())return;
  if(!confirmReplacement(modeId))return;
  if(enterBtn){enterBtn.dataset.loading='1';enterBtn.disabled=true;enterBtn.textContent=$t('🐾 Preparando mapa...');}
  sfx('ui');
  runMapLoading(mapId,diffId,()=>{
    if(modeId==='random'&&roomBusy()){delete enterBtn.dataset.loading;renderMapLobby();return;}
    if(!loadSelection(mapId,diffId,modeId)){delete enterBtn.dataset.loading;renderMapLobby();return;}
    setScreen('game');
    if(captureCheckpoint())saveProfile();
    if(lanHost()){lan.setAccepting(false);lan.send('start',{map:mapId,difficulty:diffId,mode:modeId});broadcastLanSnapshot(true);}
    const area=$('#game-area');
    if(area)area.scrollTop=0;
    const gameScreen=$('#screen-game');
    if(gameScreen)gameScreen.scrollTop=0;
    if(document.scrollingElement)document.scrollingElement.scrollTop=0;
    if(enterBtn){delete enterBtn.dataset.loading;enterBtn.disabled=false;}
    if(!isRandom())maybeStartMatchTutorial();
  },modeId);
};

function startEvent(){
  if(!teamModeUnlocked('boss-event')){renderEventLobby();return;}
  const button=$('#event-start');if(lan?.isGuest||lan?.recovering||['creating','joining'].includes(lan?.status)||button?.dataset.loading==='1')return;
  if(lan?.isHost&&!lan.connected)lan.disconnect();
  if(!confirmReplacement('boss-event'))return;
  if(button)button.dataset.loading='1';renderEventLobby();
  const mapId='grove',diffId=eventVariant==='easy'?'easy':'normal',modeId='boss-event';
  runMapLoading(mapId,diffId,()=>{if(!loadSelection(mapId,diffId,modeId,eventVariant,eventBossId)){if(button)delete button.dataset.loading;renderEventLobby();return;}setScreen('game');if(captureCheckpoint())saveProfile();if(lanHost()){lan.setAccepting(false);lan.send('start',{map:mapId,difficulty:diffId,mode:modeId,variant:state.eventVariant,boss:state.eventBossId});broadcastLanSnapshot(true);}if(button)delete button.dataset.loading;},modeId);
}

personalTd={reset,startRogue,resumeRogue:()=>resumeCheckpoint('rogue'),isMystery,startWave,startEvent,startScenario,isRandom,canDrawMysteryBox:()=>availableMysteryCats().length>0,scenarioRules:()=>scenario,scenarioTeamFull,scenarioTeamStatus,renderTrainingLobby,leaveMatch:returnToMatchLobby,upgradeTower,upgradeDartPath,upgradeSniperPath,renderHotbar,loadSelection,towerCount:(id)=>state.towers.filter(t=>t.type===id).length,placementType:()=>state.selected,mapId:()=>state.map,towerPrice:(id)=>towerPrice(id,state.map),eventBossState:()=>{const e=[...state.enemies,...state.spawn].find(enemy=>enemy.eventBoss&&!enemy.dead);return e?{name:e.name,round:e.round,encounter:e.encounter,phase:e.bossPhase,hp:e.hp,maxHp:e.maxHp,shieldHp:e.bossShieldHp,shieldMax:e.bossShieldMax,requirement:e.raidBoss==='eclipse'?EventRules.classes[EventRules.phaseClass(e.bossPhase)].name:bossShieldRequirement(e.bossPhase||1).label,auraCount:e.auraCount||0,auraWarning:e.auraWarning||0,healed:e.healedTotal||0}:null;}};

configurePath();reset();requestAnimationFrame(loop);
}

initNavigation();
initClassFilters();
window.CatoonsIdentity.setup(()=>profile,saveProfile);
initResetSave();
initMatchTutorial();
initSettingsExtras();
initLanLobby();
initEventLobby();
setInterval(()=>{
  if(document.body.dataset.screen==='event')renderEventLobby();
  const screen=document.body.dataset.screen;
  if(['hub','play','missions'].includes(screen)){
    const calendar=Fieldwork.period();
    if(screen==='missions'&&$('#daily-missions').dataset.day!==calendar.dayKey)renderMissions();
    else if($(`[data-scenarios="${screen}"]`).dataset.week!==calendar.weekKey)renderScenarioCards(screen,calendar);
  }
},30000);
renderProfileUi();
initPersonalTd();
renderProfileUi();
setInterval(updateCelestialWheelClock,1000);
const initialScreen=(location.hash||'#hub').slice(1);
setScreen(LOBBY_SCREENS.includes(initialScreen)?initialScreen:'hub',false);
initCloudSaves();
