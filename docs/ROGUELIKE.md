# Travessia das Relíquias — v0.40.0

Abra **Central → Roguelike** ou **Mais → Roguelike e relíquias**. A expedição é solo; a campanha cooperativa pode usar as relíquias conquistadas.

## Travessia

Bosque dos Gatinhos → Porto das Sardinhas → Ponte da Tempestade → Festa na Igreja. Cada mapa tem seis rodadas e um guardião final. Começa com 30 vidas e 500 salmões. As vidas não são restauradas entre etapas. Salmões, gatos e upgrades seguem para o próximo mapa; os gatos voltam à reserva para reposicionamento gratuito antes do combate.

Cada sorteio custa 200 salmões, inclusive gatos secretos. Os dois primeiros gatos são atacantes. Até seis gatos no total, quatro por tipo e um por tipo de suporte; a caixa de areia exige três atacantes. Vender devolve metade do custo, descartando os upgrades daquela unidade.

Não há heróis, poderes da mochila, mercado, relíquias ativas ou bônus de maestria. A renda dos balões e fazendas é reduzida a 75%, arredondada para salmões inteiros. Normal e Extrema têm escalas próprias; Extrema aumenta vida, quantidade e velocidade dos inimigos.

## Cartas

Uma carta inicial; novas cartas após 30, depois 40, 50… camadas originais destruídas. Regeneração e dano excedente não aumentam esse crédito. Há uma carta extra ao entrar no Porto e duas em cada mapa seguinte.

Entre combates, escolha um upgrade gratuito para uma unidade entre até três opções. As outras opções são descartadas. O jogo oferece continuação de caminhos e, quando necessário, **Olhar de Cerco**, que dá detecção de camuflagem e quebra de blindagem a um atacante. Upgrades de caminho e crosspath respeitam os limites existentes. T4 só na terceira etapa; T5 na quarta. Gatos sem árvores podem chegar aos níveis 2/2/3/4 por etapa. Cartas sem opções legais ficam guardadas.

Sorteios e escolhas oferecidas ficam no checkpoint: recarregar não refaz a oferta. Cartas podem ser aplicadas somente com o campo livre. O botão **Salvar e sair** funciona também entre mapas. O checkpoint é local ao aparelho, seguindo a regra já existente dos saves; conquistas permanentes integram o perfil sincronizado.

## Relíquias

Vencer cada etapa na **Extrema** libera sua relíquia permanentemente, mesmo se perder mais adiante. Normal concede moedas e XP na vitória final, mas não libera relíquias. Equipe até duas antes de começar uma campanha. A seleção fica fixada na partida salva. Relíquias não se aplicam aos eventos de boss, Infinito, Caixinha Misteriosa, desafios ou roguelike.

| Relíquia | Etapa | Efeito |
|---|---|---|
| Fortuna do Rei | Bosque | Dobra renda de balões, fazendas e bônus de conclusão da próxima rodada. Dois usos por partida. Não altera vendas, transferências, moedas ou latas. |
| Lança do Herói | Porto | Dano ×2 por 10 segundos de jogo, recarga de 180 segundos de combate. |
| Domínio Temporal | Ponte | Para movimento, regeneração, habilidades dos inimigos e chegada de novos balões por 15 segundos de jogo, incluindo chefes. Gatos e queimaduras continuam causando dano. Um uso. |
| Sacrifício Mútuo | Igreja | Consome todos os gatos e herói; cada inimigo já presente recebe 10× o DPS atual da equipe, com quebra de blindagem e detecção universal. Não devolve salmões de colocação ou upgrades. Mantém o saldo da carteira e a renda normal dos inimigos derrotados. Um uso, com confirmação. |

Os temporizadores acompanham a velocidade do jogo e param na pausa. DPS significa dano direto por segundo usando os atributos atuais: dano × quantidade de disparos ÷ intervalo. Não multiplica por quantos inimigos uma área/corrente poderia atingir. Suportes e fazendas não adicionam dano. Lança e poderes de dano/cadência ativos entram no cálculo. O dano do sacrifício é inteiro para **cada inimigo**, nunca dividido entre eles. Gatos consumidos permanecem no histórico de gastos/colocações, sem contar como venda.

Na campanha cooperativa, o anfitrião define e ativa as duas relíquias pela equipe; convidados veem os usos compartilhados. Sacrifício consome também os gatos dos convidados. A expedição não aceita início ou retomada em sala cooperativa.

## Validação e limites

Há testes de regras, integração no navegador, persistência, recompensa única, renda, cooperação e cliques em notebook/celular. As sondagens de balanceamento usam o combate real com um planejador automatizado; não substituem partidas humanas. A variedade de equipes aleatórias ainda precisa de avaliação dos jogadores, sobretudo na Extrema.
