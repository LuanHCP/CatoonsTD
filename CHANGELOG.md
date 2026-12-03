# Changelog

## v0.41.0 — Gato Astro, Rei Demônio e Colossos

- Gato Astro, da classe Tecnológico, liberado no nível 7: plataforma selecionável e nave com patrulha visual pelo mapa, tiros leves/rápidos e três caminhos de cinco tiers. Esquadrão de Pulso, Resgate Orbital e Farol de Reconhecimento. Resgate não devolve chefes; blindados só a partir do T4.
- Rei Demônio recebe árvores Necromante, A Vingança do Rei e Soberano do Medo. Sombras com mais resistência/dano e Arautos Reais; vingança limitada pelas vidas iniciais, reduzida ao curar; medo como suporte à equipe. Cada unidade usa até dois caminhos, um T5 e outro T3. Investimentos de unidades antigas são preservados.
- Campanha e Caixinha Misteriosa passam a 20/35/50/60 rodadas conforme a categoria Iniciante/Mediano/Difícil/Impossível. Fácil/Normal/Difícil continuam variantes de inimigos, velocidade, vidas e recompensas. Introdução, roguelike, desafios e eventos mantêm seus formatos.
- Colossos próprios a cada dez rodadas desde a 20: Casulo de Lata, Caravela da Maré, Fornalha Errante, Farol do Silêncio e Coroa do Vazio, com formas e comportamentos diferentes. A categoria Mediana encerra na 35 com um comandante da classe Caravela. São inimigos da campanha, separados dos dois bosses diários.
- Checkpoints guardam a versão das regras e as vidas iniciais; partidas anteriores continuam com as rodadas e orçamento anteriores. Novas árvores funcionam na coleção, na campanha, no cooperativo e nas cartas do roguelike.
- Compartilhamento de expedições, instintos, interações de cenário e o futuro boss desmontável permanecem propostas para desenvolvimento posterior.

## v0.40.1 — correção do posicionamento no roguelike

- O botão de sorteio aceita cliques e toques no roguelike; antes, aparecia na tela mas só armava o posicionamento na Caixinha Misteriosa.
- A reserva usa o mesmo fluxo de seleção dos demais gatinhos, cancelando reposicionamentos anteriores ao escolher outra unidade.
- Teste de regressão percorre botão, cancelamento, mapa, cobrança e reserva com mouse/toque em sete tamanhos de tela, além da campanha e da Caixinha Misteriosa.

## v0.40.0 — Travessia das Relíquias

- Roguelike solo com Bosque, Porto, Ponte da Tempestade e Festa na Igreja, seis rodadas por mapa. Vidas, salmões e equipe seguem entre as etapas, com reposicionamento gratuito.
- Novos gatos aleatórios por 200 salmões, até seis na equipe. Upgrades gratuitos por cartas: escolha uma entre até três opções. Cartas oferecem continuidade dos caminhos e adaptação contra camuflagem/blindagem. Sem heróis, poderes da mochila ou bônus de maestria.
- Cartas por camadas originais destruídas, com metas progressivas de 30, 40, 50…; cartas de preparação entre mapas. T4 libera na terceira etapa e T5 na quarta. Regeneração não cria progresso extra.
- Normal para aprender e Extrema para conquistar uma relíquia permanente por etapa. Duas relíquias equipadas antes da campanha, com usos próprios por partida. No cooperativo, o anfitrião escolhe e ativa pela equipe.
- Fortuna do Rei dobra a renda da próxima rodada, duas vezes; Lança do Herói dobra o dano por 10s, com recarga de 180s de combate; Domínio Temporal paralisa balões e chefes por 15s, uma vez.
- Sacrifício Mútuo consome gatos e herói sem reembolso e aplica 10× o DPS atual da equipe a cada inimigo presente, uma vez. Confirmação antes da ação, sem contar como venda para os objetivos.
- Checkpoint separado para a expedição, incluindo sorteios, cartas, reserva e transição de mapa; recompensa final protegida contra duplicação. Campanha salva as relíquias equipadas e os usos. Relíquias conquistadas integram o perfil e a sincronização existente.

## v0.39.0 — identidade visual e leitura de combate

- Ícones SVG próprios para moedas, salmões, latas, navegação e modos; paleta de cores consistente, botões e painéis mais discretos.
- Navegação principal com Central, Jogar, Coleção e Missões; opções secundárias em Mais. Coleção reúne atalhos para gatinhos, heróis e poderes. Menu acessível por teclado, mouse e toque, inclusive em zoom 125%/150%.
- As miniaturas dos 14 mapas mostram os trajetos reais, entradas e saídas. Seleção compacta no celular deitado mantém os primeiros mapas e o botão Jogar visíveis.
- Unidades ganham três estágios de aparência e acessórios diferentes conforme o caminho, com emblemas, mantos e armaduras que preservam o rosto e as skins. A caixa de areia ganha módulos próprios.
- Efeitos Leves, Equilibrados ou Intensos por aparelho; preferência de movimento reduzido respeitada. Impactos, disparos decorativos e números possuem limites próprios, sem alterar os projéteis ou as regras de combate.
- Dano próximo é agrupado em janelas curtas, com destaque para críticos; números têm contorno para leitura sobre o mapa. Menos brilho permanente e tremor mais moderado.
- Acessórios visuais em cache limitado; painéis de poderes e sinergias preservam os botões quando o conteúdo não muda. HUD periódico limitado a 10 atualizações por segundo, com atualização imediata nas ações e mudanças de rodada/vidas.

## v0.38.0 — Mercado de Peixes

- Carrinho opcional na partida com ofertas de risco/recompensa e confirmação dos efeitos totais antes de aceitar. Até 3 negociações por partida e no máximo 1 por rodada; é possível repetir uma oferta em outra rodada.
- Adiantamento: +300 salmões agora, +25% de velocidade nas próximas duas rodadas. Caravana: +40% de balões nas próximas duas rodadas, +500 salmões ao concluí-las. Prestígio: +15% de velocidade e +25% de balões por duas rodadas, +60 moedas somente na vitória da partida.
- Riscos simultâneos se somam e afetam apenas balões comuns, sem alterar bosses ou minibosses. Negociações abrem após concluir duas rodadas, entre combates, com pelo menos duas rodadas restantes.
- Campanha, Caixinha Misteriosa e eventos de bosses. Introdução, desafio semanal, treino e Infinito mantêm suas regras próprias.
- Checkpoints guardam acordos junto com os salmões; derrotas não pagam recompensas pendentes. No cooperativo, só o anfitrião aceita e cada jogador recebe salmões e moedas próprios, com recibos para evitar duplicação.
- Janela com histórico dos acordos, riscos acumulados e rodadas afetadas; botões fixos e conteúdo rolável em notebook e celular. Resultado da partida mostra o desfecho dos acordos.

## v0.37.0 — progressão, identidades dos mapas e bosses

- Primeira vitória de cada mapa/dificuldade dá +80/+130/+210 XP no Fácil/Normal/Difícil. O bônus não se repete e usa as estrelas existentes; o XP normal da partida continua disponível. Convidados recebem seu próprio bônus, sem duplicação por snapshots.
- Vale Bifurcado alterna frentes; Ponte da Tempestade usa salvas; Passagem Cega concentra emboscadas camufladas; Festa na Igreja traz procissões protegidas por Anjos e Curandeiros. Regras especiais aplicadas à campanha e à Caixinha Misteriosa.
- Boss Fácil: uma invasão na rodada 30. Difícil: rodadas 20/40/60, com 50%/75%/100% da vida-base. Insano continua com 5× vida e escudos. Recompensas e broches do Fácil são próprios.
- Checkpoints antigos preservam o formato e o balanceamento anteriores do evento.
- Derrota identifica o balão que mais retirou vidas na partida, com cor, quantidade e empates, sem recomendação de unidade ou estratégia. O histórico segue no checkpoint e no relatório cooperativo.


## v0.36.1 — bosses no nível 15

- Eventos de bosses passam a liberar no nível 15 da conta, inclusive para todos os participantes do cooperativo.
- Infinito continua no nível 10. Partidas salvas e progresso permanecem preservados.


## v0.36.0 — liberação de modos e guia de sinergias

- Infinito libera no nível 10 da conta; eventos de bosses, no nível 20. Central, seleção de modos, checkpoints e cooperativo indicam os requisitos. O anfitrião aguarda que todos na equipe cumpram o nível exigido.
- Progresso, conquistas e partidas salvas permanecem guardados quando o modo está bloqueado.
- Almanaque com as oito sinergias, participantes, condições e efeitos. Gatinhos secretos só são revelados após o desbloqueio.
- Acesso ao guia pela coleção e consulta no Menu da partida, com as sinergias ativas destacadas.


## v0.35.0 — objetivos opcionais por mapa

- Três bônus da campanha solo em cada mapa e dificuldade: vencer com até três unidades colocadas, respeitar um orçamento de salmões ou vencer sem vender. Podem ser concluídos em vitórias diferentes.
- Cada objetivo concede 30 moedas uma única vez. Seleção de mapas, Menu da partida e resultado mostram o progresso, com histórico salvo no perfil e na nuvem.
- O orçamento considera compras, upgrades, herói e níveis comprados. Vendas não descontam gastos nem unidades colocadas. Novos checkpoints preservam a tentativa; checkpoints anteriores continuam jogáveis e habilitam os objetivos na próxima partida.

## v0.34.3 — seleção de modos na Central

- Campanha, Infinito, Caixinha Misteriosa, Boss diário, Desafio semanal e Treino ficam juntos em um painel, com uma explicação curta de cada modo.
- A Primeira Patrulha ganha um atalho para quem ainda não concluiu a introdução.
- Banner compacto e atalhos de preparação da equipe separados da escolha de modo.

## v0.34.2 — saída da tela de vitória no celular

- Os botões de resultado ficam visíveis em telas baixas e no celular deitado. O resumo e as estatísticas podem ser rolados sem mover os botões.

## v0.34.1 — efeitos de combate

- Projéteis com silhuetas distintas, novos rastros para laser e eletricidade e impactos próprios para gelo, magia e fogo sombrio.
- Explosões do Bombinha mostram a área atingida. Avião e bomba do Observador ganharam arte própria.
- Efeitos simplificados em ondas densas e quando a preferência por movimento reduzido está ativa.

## v0.34.0 — Caixinha Misteriosa e Central

- Novo modo solo com 380 salmões iniciais, caixas de 200 salmões, sorteio após posicionamento válido e a primeira caixa garantida de ataque.
- Gatinhos secretos podem sair em qualquer conta durante a partida. O modo usa os upgrades normais e tem um save de partida próprio.
- Central com atalhos mais claros e tela de Jogar com seletores compactos, prévias ilustradas e opções de equipe recolhidas.

## v0.33.0 — primeira partida e desafios semanais

- Primeira Patrulha com sete rodadas no Bosque, orçamento para experimentar a equipe inicial e um Mini Dirigível no final.
- Três desafios solo em rotação semanal, com lista fixa de gatinhos, limite total e por tipo e uma recompensa por semana.
- Novos cartões ilustrados e efeitos de ataque distintos para explosões, gelo, eletricidade, magia e disparos.

## v0.32.5 — arte dos mapas iniciantes

- Novos cenários para Bosque dos Gatinhos, Prado das Patinhas, Riacho do Novelo, Serra Felina, Jardim das Lanternas e Pedágio da Meia-Noite.
- As ilustrações aparecem na seleção de mapas, na tela de carregamento e durante a partida.

## v0.32.4 — prévias dos mapas

- Restaura as ilustrações na seleção de mapas e na tela de carregamento.
- Exibe a prévia simplificada enquanto a arte carrega ou se ela estiver indisponível.
- Traduz a contagem de mapas na seleção em inglês.

## v0.32.3 — arte dos mapas e gatinhos

- Encaixe estável do tabuleiro em Campanha, Infinito, Evento e Treino, inclusive em janelas baixas.
- Oito cenários ilustrados para os mapas Medianos, Difíceis e Impossíveis.
- Nova arte para os 17 gatinhos e unidades, os quatro heróis e a skin élfica do Mago, incluindo retratos na coleção e sprites em combate.
- Torres colocadas diretamente nos bancos da Festa na Igreja ganham visão elevada.
- O relatório de derrota mostra a rodada com mais vidas perdidas e os inimigos que escaparam por cada rota.

## v0.32.2 — Central em janelas menores

- Cabeçalho compacto e rolagem da Central com o menu acessível fora da tela cheia.

## v0.32.1 — layout da coleção de gatinhos

- Filtros acima da coleção e cards com largura adaptada à tela.
- Categorias traduzidas quando o jogo está em inglês.

## v0.32.0 — login opcional e progresso na nuvem

- Login com Google pelo Perfil no GitHub Pages.
- Vinculação do progresso de visitante e sincronização privada da conta entre aparelhos.
- Escolha entre versões divergentes, com a cópia anterior disponível para exportação.

## v0.31.0 — missões, almanaque, treino e retomada solo

- Três missões solo por dia com moedas automáticas. Completar 10 na semana rende 60 moedas e libera o broche Patrulha da Semana na primeira vez.
- Fichas liberadas ao encontrar inimigos e bosses, com dicas antes dos primeiros camuflados e blindados.
- Treino em qualquer mapa com salmões e poderes próprios, incluindo as três invasões de cada boss.
- Checkpoints locais entre rodadas, com um espaço para campanha e outro para evento solo.

## v0.30.0 — categorias, Eclipse Devorador e relatórios

- Publicado o ajuste do Cipó: desacelera bosses sem prendê-los e não multiplica seu efeito com Gelo.
- 17 gatinhos distribuídos em Padrão, Mágico, Tecnológico e Suporte, com badges e filtros na coleção e na partida.
- Eclipse Devorador em rotação diária com Almirante Espinha, com invasões 20/40/60 e variantes Normal/Insano. Novos visuais Canvas/CSS, aura de alcance visível e aviso de 3s por categoria.
- Atordoamento e cura só para a categoria dentro da aura; cura limitada à etapa atual, sem restaurar segmentos vencidos. Suportes e fazendas afetados interrompem seus efeitos; reposicionamento e venda continuam disponíveis.
- Quatro broches e quatro cosméticos exclusivos do Eclipse, incluindo vitória completa sem cura. Recompensas sincronizadas e deduplicadas para convidados.
- Relatório de vitória/derrota por jogador e unidade, preservando gatos vendidos, produção e cura do boss.
- Protocolo cooperativo v5, cache de scripts versionado e testes de regras/integração/layout. Missões diárias ficam para uma atualização futura.

## 27/10/2026 — Cipó contra bosses

- O Cipó volta a selecionar bosses e mini-bosses, respeitando alcance, linha de visão e detecção de camuflados.
- Em vez de prisão, aplica lentidão de 35% na base, até 60% pelo caminho Raízes Profundas. A maestria aplica 65% por 4 segundos; inimigos comuns continuam presos normalmente.
- Lentidão de Cipós não se multiplica entre unidades nem com Gelo, poderes ou o escudo lento do Almirante: vale a redução mais forte. Efeitos fortes expiram independentemente, sem serem prolongados por ataques mais fracos.
- Descrição, ficha da coleção, preview de upgrades, painel em partida e efeito visual verde atualizados.

## Atualização do beta — lobby, conquistas e Insano

- Arte original no lobby geral, mantendo a arena do evento separada e sem alterar mapas.
- Perfil com nome, nível, banner, foto felina e seis broches permanentes; loja de cosméticos com carteira própria de latas.
- Recompensas de latas por invasão e por boss final da campanha, compartilhadas com os convidados e deduplicadas ao reconectar.
- Banners por conclusão de todos os mapas em cada dificuldade, pela primeira invasão vencida e pela vitória no Insano.
- Evento Insano com exatamente 5× de vida/escudo e 3× de latas; avisos de preparação duas rodadas antes das invasões.
- Cipó e sua maestria não imobilizam nenhum boss ou mini-boss. Escudo térmico exige fogo/laser, não veneno.
- Recuperação automática de convidados por até 60 segundos, pausa da equipe e restauração da mesma vaga/carteira.
- Testes automatizados de regras, save, compras, layout, salas, reconexão e entrega de recompensas.

## v0.29.3 — fichas de upgrades na coleção

- Clicar ou usar Enter/Espaço em um gatinho da coleção agora abre uma sobreposição com a ficha completa da unidade.
- Gatinhos com árvore própria exibem os três caminhos, tiers T1–T5, preços em salmões e o efeito de cada melhoria.
- Unidades com evolução linear mostram os atributos e o custo de cada nível; o Gatinho Mister informa claramente que não aceita upgrades.
- A ficha também apresenta atributos-base e preços de colocação para mapas Iniciantes, Médios, Difíceis e Impossíveis.
- Interface adaptada para celular, com rolagem interna, fechamento por botão, fundo ou Esc e retorno do foco ao cartão selecionado.

## v0.29.2 — interface responsiva para celular

- HUD da partida reorganizada para telas estreitas, com estatísticas e menu em uma única faixa compacta.
- Poderes, gatinhos, herói e controles de rodada adaptados para toque e rolagem horizontal.
- Mapa redimensionado pela área realmente disponível em retrato e paisagem, respeitando `safe-area` de celulares com recorte.
- Painel de upgrades convertido em folha responsiva acima dos controles, com rolagem interna e botões de toque maiores.
- Navegação do lobby e seleção de mapas ajustadas para telas móveis.
- Recalibração automática do mapa ao girar o aparelho ou mudar a área visível do navegador.

## v0.29.1 — Gatinho Mister

- Novo gatinho secreto **Mister** 🎮: custa 999 salmões, dá 1 de dano com alcance 5 e, depois de 30 segundos em campo, larga a defesa para jogar Minecraft (balão de fala fixo na cabeça). Não aceita upgrades; limite de 1 por partida. O requisito de desbloqueio é segredo.
- Correção: a janela de "Segredo descoberto" ficava escondida atrás da tela de resultado e só aparecia depois de fechá-la.

## v0.29.0 — inglês + troca de idioma

- Jogo completo em **inglês e português**: menus, gatinhos, caminhos de upgrade, heróis, sinergias, poderes, mapas, inimigos, tutorial guiado, mensagens da partida e textos desenhados no mapa.
- Idioma inicial automático pelo navegador (português para `pt-*`, inglês para o resto), com troca manual pelo botão 🌐 do lobby ou em Configurações → 🌐 Idioma. A escolha fica salva neste navegador.
- Durante uma partida o seletor fica bloqueado (trocar recarrega a página); a troca é feita pelo lobby.
- Botão "⚙️ Som" do lobby renomeado para "⚙️ Configurações".
- QR Code e código Pix do "Apoie o criador" trocados para chave aleatória (o CPF não aparece mais no jogo nem no repositório).

## v0.28.5 — painel de upgrades acima da partida

- Corrigida a camada visual do painel de upgrades para ele sempre aparecer acima do mapa e da interface normal da partida.
- Removido o recorte causado pelo `overflow` da barra lateral responsiva.
- Mantido o comportamento adaptado para notebook e telas estreitas.

## v0.28.4 — correções para o beta

- área clicável do botão de iniciar rodada estabilizada e ampliada para notebook/telas compactas;
- conteúdo interno do botão não é mais recriado continuamente durante o clique;
- economia da partida padronizada visualmente como salmões (🐟) em preços, upgrades, dicas e mensagens;
- aviso de save local e botão de feedback adicionados às Configurações;
- checklist e formulário de bugs atualizados para a versão atual.

## v0.28.3 — Celestial + giro diário + balance hotfix

- novo Gato Celestial exclusivo, com drones e três caminhos de melhoria;
- Roleta Celestial com moedas, XP direcionável e 1,5% de chance do gatinho exclusivo;
- um giro gratuito a cada 24 horas e garantia do Gato Celestial no 50º giro sem sucesso;
- Purificação T4 exige 3 acertos no mesmo blindado e a T5 normaliza no máximo um alvo especial a cada 1,5 segundo;
- saldo inicial fixado em 350 salmões e recompensas das rodadas 1–5 reduzidas no Normal/Difícil;
- boss final mais lento e rodada 15 sem Mini Boss duplicado quando já for a rodada final;
- tela “Apoie o criador” com QR Code/código Pix e sem recompensa de gameplay;
- preservados o mapa Festa na Igreja, bancos elevados, encaixe responsivo e suporte a zoom do Windows da v0.27.5.

## v0.27.5 — Festa na Igreja + tela responsiva

- novo mapa Impossível “Festa na Igreja”, com duas procissões em rotas que formam uma cruz;
- bancos funcionam como posições elevadas: gatinhos sobre eles enxergam por cima dos pilares;
- canvas ajustado automaticamente pela largura e altura disponíveis, inclusive em notebooks e Windows 125%/150%;
- botão de entrada com estado de carregamento e reposicionamento correto da tela;
- economia da partida renomeada visualmente para salmões (🐟), mantendo moedas para a progressão permanente;
- conteúdo da v0.27.4 preservado, incluindo Rei Demônio e Gata Maga Élfica.


## v0.27.4 — Rei Demônio reforçado + skin élfica ajustada

- Gatinho Rei Demônio rebalanceado como unidade secreta de fim de jogo.
- Nova árvore com 3 caminhos: Senhor do Medo, Chamas do Abismo e Legião Sombria.
- Crosspath: um caminho até T5 e um secundário até T3.
- Buffs em dano, alcance, splash, Medo e invocações sombrias.
- Gata Maga Élfica redesenhada para mostrar melhor o rosto, com mini baú mimico decorativo.
- Visual do Rei Demônio refinado com coroa, chifres, capa e aura mais legíveis.

Este arquivo resume os principais marcos do Catoons TD. Nem todo hotfix intermediário está listado.

## v0.27.2 — Gatinho Rei Demônio
- novo secreto do tier Impossível: Gatinho Rei Demônio;
- Fogo Sombrio com dano em área e queimadura;
- pulso periódico de Medo: recuo na rota + vulnerabilidade temporária;
- inimigos que morrem com Medo geram Balões Sombrios aliados que percorrem a pista ao contrário e atacam;
- skin original “Rei Demônio da Academia”, com uniforme preto/carmesim, olhos vermelhos e magia violeta;
- limite de 1 Rei Demônio por partida.

## v0.27.1 — Playtest & viewport fix
- painel de diagnóstico por `F8` para FPS, entidades, economia e sinergias;
- fase de playtest/balanceamento;
- correção de recorte do mapa em telas com menos altura/zoom elevado.

## v0.26.0 — Sinergias dos Gatinhos
- 8 sinergias de composição;
- feedback visual das reações;
- painel de sinergias ativas na HUD.

## v0.25.0 — Inimigos Especiais
- Curandeiro;
- Atrapalhão;
- Bobo da Corte com perda limitada a 🐟 500 salmões por acerto;
- Anjo;
- Demônio.

## v0.24.0 — Gatinhos Secretos
- Gato Bumerangue;
- Gato Alquimista;
- Gato Cronomante;
- requisitos totalmente ocultos até o desbloqueio.

## v0.23.0 — Mapas & Buffs
- expansão para 13 mapas: 6/4/2/1 por tier;
- indicadores compactos de buffs sobre as unidades.

## v0.22.0 — Tutorial 2.0
- tutorial interativo orientado por ações reais;
- revisão do fluxo de primeira partida.

## v0.21.0 — Combat Polish
- recuo, flashes, partículas e feedback de impacto;
- melhorias de legibilidade do combate.

## v0.20.x — Orientação visual
- personagens permanecem em pé ao mirar para o lado oposto;
- correção de espelhamento/rotação de armas e corpo.

## v0.15.0 — Heróis Gatinhos
- Rei Bigodes, Miaurício, Luna e Dom Salmão;
- evolução Nv.1–10 por partida;
- habilidades no Nv.5 e Ultimates no Nv.10.

## v0.14.0 — Maestria 50
- Maestria individual até o nível 50;
- bônus permanentes;
- skin dourada e habilidade exclusiva no nível máximo.

## v0.13.0 — Gestão de Defesa
- venda por 50% do investimento;
- reposicionamento;
- estatísticas individuais;
- preço de colocação por tier de mapa.

## v0.6.x — Expansão de gameplay
- modo Infinito;
- Pescador de Salmão;
- caminhos de upgrade para Dardo/Sniper e outras unidades;
- mapas maiores, obstáculos, bosses e refinamentos visuais.

## v0.5.x — Estrutura desktop/app-like
- HUD lateral;
- menu de pausa;
- vitória/derrota;
- launcher Windows;
- reequilíbrio de economia e bosses.
