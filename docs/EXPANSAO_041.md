# Próxima atualização — v0.41.0

Build beta. Use o checklist para avaliar as campanhas longas e o balanceamento.

## Rodadas e Colossos

| Categoria do mapa | Rodadas finais | Colossos |
|---|---:|---|
| Iniciantes | 20 | Casulo de Lata no final |
| Medianos | 35 | Casulo em 20, Caravela em 30 e comandante Caravela em 35 |
| Difíceis | 50 | Encontros em 20/30/40/50 |
| Impossíveis | 60 | Encontros em 20/30/40/50/60 |

As variantes Fácil/Normal/Difícil têm a mesma quantidade de rodadas dentro da categoria. Mantêm suas diferenças de inimigos, velocidade, vidas e recompensas. Campanha e Caixinha Misteriosa usam o formato novo. Introdução, roguelike, treino, Infinito e eventos diários mantêm as próprias regras. Checkpoints anteriores preservam limites e objetivos de orçamento antigos, sem resetar progresso.

- Casulo de Lata: recebe 25% menos dano enquanto acima de metade da vida.
- Caravela da Maré: alterna arrancadas de três segundos com navegação lenta.
- Fornalha Errante: recupera 5% da vida máxima por segundo de balões comuns próximos, sem ultrapassar a vida máxima; exclui chefes e blindados.
- Farol do Silêncio: aumenta em 25% o intervalo entre ataques dos gatos dentro de 125 unidades. Sair da aura encerra o efeito.
- Coroa do Vazio: alterna seis segundos de avanço protegido com seis segundos lentos e vulneráveis. Seu movimento e proteção não usam os escudos especializados dos eventos.

Há aviso antes da rodada. Domínio Temporal suspende movimento, ciclos e auras dos Colossos. São inimigos da campanha, não bosses novos da rotação diária.

## Gato Astro

Tecnológico, nível de conta 7, custo-base de 360 salmões e limite de dois por jogador. O multiplicador global de preços continua aplicado. A plataforma ocupa um ponto normal de colocação e funciona como ponto fixo de seleção/reposicionamento/venda. A nave decola e patrulha visualmente, disparando de sua posição aérea. Ataque global, sem bloqueio de visão, dano-base 0,65 e intervalo-base de 0,18 segundo.

- Esquadrão de Pulso: cadência, dano, antiblindagem e rajadas de dois/três pulsos.
- Resgate Orbital: scanner, recuo de dois balões no T2, retorno à entrada no T3 e até oito balões no T5. Cada alvo retorna à própria rota; blindados exigem T4. Chefes e Colossos são imunes. O retorno não gera salmões ou crédito de cartas.
- Farol de Reconhecimento: detecção de camuflados, marcas de vulnerabilidade de 8% a 28%, lentidão e antiblindagem. Marcas usam as regras existentes de maior bônus, sem somar várias marcas iguais.

Maestria máxima: Órbita de Emergência, +35% de cadência por dez segundos de jogo. Não há bônus de maestria no roguelike.

## Rei Demônio

- Necromante: amplifica dano, resistência em contatos, quantidade e duração das sombras. T3 permite invocar por abates próprios; T4 cria sombras de elite, T5 Arautos Reais após derrotar inimigos grandes. Sombras não invocam novas sombras por seus próprios abates.
- A Vingança do Rei: bônus proporcional à fração de vidas perdidas desde o início da partida, limitado a +30/60/100/160/240% por tier. Não causa dano ao jogador. Curar reduz o bônus. Dano e queimaduras refletem a vingança; atributos dos projéteis/invocações já criados preservam sua origem.
- Soberano do Medo: aura maior, medo mais frequente, vulnerabilidade para todos os gatos e recuo. Chefes continuam com recuo reduzido.

Até dois caminhos, um até T5 e o secundário até T3. Cartas do roguelike respeitam as mesmas restrições de etapa. Gatos de checkpoints antigos preservam o patamar de atributos adquirido pelos níveis anteriores.

## Ideias ainda não implementadas

Compartilhamento de expedições deve usar código/link com semente, variante e versão das regras. Gatos e cartas precisam de sequências aleatórias independentes: escolher uma carta não pode alterar o próximo gato do código compartilhado. O código compartilha condições iniciais, não o progresso da conta nem uma partida em andamento. Para comparação justa, permanecem normalizadas as maestrias. Versões incompatíveis precisam ser identificadas ao abrir o código.

Instintos podem ser comportamentos escolhidos dentro das quatro classes atuais. Falta decidir quantidade por unidade/partida e efeitos antes de integrar mais uma camada aos upgrades. Interações dos mapas e o boss com partes destrutíveis serão definidos após o playtest desta base.

## Validação

Testes puros e de navegador cobrem 30 upgrades, limites, devolução sem chefes, dano da nave, evolução das sombras, cinco encontros, seis tamanhos de tela, checkpoint e migração. Campanha iniciante de 20 rodadas foi concluída em teste de combate com três unidades e orçamento válido. As campanhas longas e a variedade de equipes do roguelike precisam de playtest humano; os testes funcionais não garantem o balanceamento.
