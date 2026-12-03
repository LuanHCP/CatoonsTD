# 🐱 Catoons TD

[🇺🇸 English README](README_EN.md)

![Partida no mapa Jardim das Lanternas](screenshots/pt/02-gameplay.jpg)

> **Tower Defense web/desktop desenvolvido de forma iterativa com JavaScript, HTML e CSS, usando IA como copiloto de engenharia.**

Objetivos opcionais da campanha solo: até três unidades colocadas, orçamento de salmões e vitória sem vendas. Cada um concede 30 moedas uma vez por mapa e dificuldade. O progresso fica salvo no perfil.

**Status:** Beta público · **Build:** v0.41.0
**Plataformas:** Navegador moderno em computador e celular · Windows x64 via launcher local
**Idiomas:** Português (Brasil) e English — detectado pelo navegador, com troca manual no jogo

Catoons TD é um Tower Defense focado em **progressão, composição de equipes e leitura de combate**. O projeto começou como um protótipo simples e evoluiu para um jogo com mapas por tiers, dificuldades, caminhos de upgrade, heróis, maestria, unidades secretas, sinergias, inimigos especiais, poderes e modo infinito.

## 🎮 Jogar no navegador

### [▶️ Jogar Catoons TD no GitHub Pages](https://luanhcp.github.io/CatoonsTD/)

O `index.html` na raiz é o ponto de entrada da versão web. O link acima abre a build publicada diretamente no navegador, sem instalação.

Para testar localmente, você também pode abrir `index.html` em Edge/Chrome. Para uma experiência mais consistente, prefira servir a pasta com um servidor HTTP local.

## 🖼️ Capturas de tela

| Lobby | Upgrades em 3 caminhos |
|---|---|
| ![Lobby](screenshots/pt/01-lobby.jpg) | ![Painel de upgrades](screenshots/pt/06-upgrades.jpg) |
| **Mapa de duas rotas (Vale Bifurcado)** | **Heróis Gatinhos** |
| ![Vale Bifurcado](screenshots/pt/05-dual-path.jpg) | ![Heróis](screenshots/pt/03-heroes.jpg) |
| **Coleção e Maestria** | |
| ![Maestria](screenshots/pt/04-mastery.jpg) | |

## ✨ Destaques do projeto

- **Novidades v0.41.0:** Gato Astro, três caminhos para o Rei Demônio, 20/35/50/60 rodadas por categoria e cinco Colossos progressivos de campanha. [Regras e limites da atualização](docs/EXPANSAO_041.md).
- **Travessia das Relíquias**: roguelike solo em quatro mapas de seis rodadas, gatinhos aleatórios por 200 salmões e upgrades apenas por cartas. Vidas e equipe continuam entre mapas, com reposicionamento gratuito e checkpoint próprio. A Extrema conquista quatro relíquias permanentes; equipe até duas para usar na campanha. [Regras completas](docs/ROGUELIKE.md).
- **Interface e combate:** navegação agrupada, ícones próprios, prévias com trajetos reais dos balões, três estágios visuais dos upgrades e intensidade dos efeitos ajustável por aparelho.
- **Mercado de Peixes:** carrinho durante a partida com até 3 acordos, no máximo 1 por rodada. Troque duas rodadas mais difíceis por salmões ou moedas na vitória; os riscos se somam e não alteram bosses. No cooperativo, o anfitrião negocia e cada jogador recebe a recompensa.
- **Primeira vitória por mapa e dificuldade:** +80/+130/+210 XP uma única vez no Fácil/Normal/Difícil.
- **Identidades nos mapas avançados:** frentes alternadas, rajadas, emboscadas na neblina e procissões protegidas.
- **Eventos:** Fácil até a rodada 30; Difícil até a 60, com bosses a 50%/75%/100% da vida nas rodadas 20/40/60.
- **Perdas identificadas:** a derrota destaca o balão que mais tirou vidas, sem dicas automáticas.

- **Modos por nível da conta:** Infinito no nível 10 e bosses no nível 15. No cooperativo, todos precisam cumprir o requisito.
- **Guia de sinergias:** consulte as oito combinações no Almanaque ou pelo Menu da partida. A coleção tem um atalho; fichas de unidades secretas são reveladas após o desbloqueio.

- **Caixinha Misteriosa**. Escolha um mapa e monte uma equipe surpresa em partidas solo. Cada caixa custa 200 salmões e revela um gatinho quando posicionada.
- **Primeira Patrulha**. Uma partida de sete rodadas no Bosque para aprender posicionamento e upgrades, com um Mini Dirigível no final.
- **Desafio semanal**. Doze rodadas com elenco fixo, limite de gatinhos total e por tipo, sem heróis, poderes ou bônus de maestria. A primeira vitória da semana rende 100 moedas. A primeira vitória em um desafio também libera o broche Defensor da Semana.
- **Missões e treino**. Três missões solo rotativas, recompensa semanal, almanaque de inimigos e um campo de treino sem efeitos no perfil.
- **Retomada solo**. Campanha e evento têm checkpoints separados entre rodadas. Abra **Continuar partida** na central para retomar.

- **Categorias dos 18 gatinhos**: Padrão, Mágico, Tecnológico e Suporte, com símbolos, cores e filtros na coleção e na partida. Segredo/exclusividade continuam sendo condições de desbloqueio.
- **Dois bosses em rotação diária**, alternados à meia-noite de Brasília. O **Eclipse Devorador** atordoa a categoria marcada somente dentro de sua aura e se cura com esses gatos. Cada etapa avisa por 3s; reposicionar/vender interrompe o efeito, e a cura não restaura etapas vencidas. Heróis não entram nas categorias.
- **Conquistas e cosméticos do Eclipse**: broches, banners e foto lunar, incluindo **Banquete Negado** por vencer sem nenhuma cura nas três invasões.
- **Resumo de vitória/derrota** com dano e produção por jogador/gatinho, vida recuperada pelo boss e histórico dos gatos vendidos. Disponível também aos convidados.

- **14 mapas** organizados em 4 tiers: 6 Iniciantes, 4 Médios, 2 Difíceis e 2 Impossíveis. Em **Festa na Igreja**, duas rotas formam uma cruz e os bancos funcionam como posições elevadas.
- **3 dificuldades por mapa**: Fácil, Normal e Difícil.
- **18 gatinhos**, incluindo personagens secretos, o **Gatinho Rei Demônio**, o exclusivo **Gato Celestial**, a unidade de suporte **Caixinha de Areia** e o inútil (de propósito) **Gatinho Mister**.
- **Roleta Celestial** com um giro gratuito a cada 24 horas, recompensas de moedas/XP e garantia do Gato Celestial no 50º giro sem sucesso.
- **Árvores de upgrade** com caminhos e crosspath limitado em unidades específicas, incluindo o Rei Demônio com Senhor do Medo, Chamas do Abismo e Legião Sombria.
- **Maestria até o nível 50**, com bônus permanentes, skin dourada e habilidade exclusiva no nível máximo.
- **4 Heróis Gatinhos**, com evolução do nível 1 ao 10 dentro de cada partida e habilidades/ultimates próprias.
- **8 sinergias** que alteram comportamento de combate quando combinações específicas estão em campo.
- **5 inimigos especiais** com habilidades próprias: Curandeiro, Atrapalhão, Bobo da Corte, Anjo e Demônio.
- **Economia da partida em salmões** e progressão persistente com moedas, XP, estrelas, poderes consumíveis e saves locais.
- **Apoie o criador** com QR Code e código Pix, sem conceder vantagens dentro do jogo.
- **Campanha, modo Infinito e cooperativo experimental para 2–4 jogadores por LAN/VPN**, com carteiras individuais e o dobro de inimigos.
- **Salas por ID numérico**, entrada automática e quatro vagas visíveis, em um lobby com seleção clara de modos. [Como conectar](docs/MULTIPLAYER_LAN.md).
- **Evento diário Maré Blindada**, solo ou com até 4 jogadores, separado da campanha. O Almirante Espinha aparece na rodada 30 no Fácil ou em 20/40/60 no Difícil/Insano, com vida e economia ajustadas à equipe, quatro escudos especializados e barra de boss própria. Solo funciona offline.
- **Boss Insano** com 5× de vida e escudo, além de 3× mais latas. Avisos nas duas rodadas anteriores mostram quais requisitos de dano faltam na defesa. O Cipó desacelera bosses e mini-bosses sem imobilizá-los: 35% na base, até 60% em Raízes Profundas e 65% por 4s com maestria. Não multiplica sua lentidão com a do Gelo: vale o efeito mais forte.
- **Perfil personalizável** com nome, nível, banner, foto e broches permanentes por vitórias no evento e por concluir todos os mapas em cada dificuldade.
- **Loja de cosméticos**: derrote bosses para ganhar latas de salmão, desbloqueie itens por conquistas e compre/equipe banners e fotos sem vantagens de combate. Moedas, salmões de partida e latas têm carteiras separadas.
- **Reconexão cooperativa experimental**: quedas temporárias pausam a equipe por até 60 segundos, preservando o jogador, a carteira e o campo. Não há migração de anfitrião.
- **Lobby geral ilustrado** com arte original otimizada para navegador; os mapas e a arena de eventos mantêm suas próprias artes. [Arte e prompt](docs/LOBBY_ART.md).
- **Venda por 50% do investimento**, reposicionamento e estatísticas por torre.
- **Português e inglês**, com troca de idioma no lobby/Configurações.
- **Interface responsiva para celular**, priorizando o modo deitado e mantendo suporte ao modo retrato.
- **Fichas de upgrades na coleção**, com todos os caminhos, tiers, preços e efeitos antes de entrar numa partida.
- **Tutorial guiado**, configurações, exportação/importação de save e painel de playtest por `F8`.
- **Launcher Windows em Go**, sem embutir ou extrair o jogo: ele apenas abre a build local em modo app no Edge/Chrome.

## 🧠 Engenharia assistida por IA

A IA foi usada como **copiloto de desenvolvimento**, não como substituto da direção do projeto. O processo incluiu:

1. definição de requisitos e decisões de gameplay pelo autor;
2. decomposição das ideias em versões pequenas e testáveis;
3. geração/refatoração de código com assistência de IA;
4. testes manuais, identificação de bugs e ajustes de balanceamento;
5. revisão de UX, responsividade, persistência e distribuição;
6. documentação técnica e preparação para beta.

Esse fluxo demonstra capacidade de **transformar requisitos em software funcional, revisar o resultado gerado, depurar problemas e iterar sobre um produto real**.

Leia mais em [`docs/AI_ASSISTED_DEVELOPMENT.md`](docs/AI_ASSISTED_DEVELOPMENT.md).

## 🏗️ Arquitetura

```mermaid
flowchart LR
    U[Jogador] --> UI[index.html + style.css]
    UI --> G[game.js]
    G --> C[Combate e targeting]
    G --> P[Progressão / Maestria]
    G --> H[Heróis / Sinergias]
    G --> M[Mapas / Waves / Inimigos]
    G --> S[(localStorage)]
    S --> G
    L[Launcher Go - Windows] --> B[Edge / Chrome em modo app]
    B --> UI
```

A build funciona no navegador. O modo visitante usa `localStorage` e permite exportar e importar o save. No GitHub Pages, **Perfil → Entrar com Google** vincula o progresso ao Firebase e permite retomá-lo em outro aparelho. O jogo mantém uma cópia local da conta para jogar offline e sincroniza no lobby. Checkpoints solo ficam no aparelho.

As salas cooperativas usam o PeerServer público para conectar pelo ID e WebRTC para transmitir a partida diretamente entre os jogadores na LAN/VPN.

Mais detalhes: [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

## 🧰 Tecnologias

| Tecnologia | Uso no projeto |
|---|---|
| HTML5 | Estrutura das telas e HUD |
| CSS3 | Interface, responsividade, animações e efeitos |
| JavaScript | Loop do jogo, combate, economia, progressão e persistência |
| Canvas 2D | Renderização do mapa, unidades, inimigos e efeitos |
| LocalStorage | Save local do jogador |
| Go | Launcher desktop Windows |
| Git / GitHub | Versionamento, documentação, Issues e Releases |
| GitHub Pages | Hospedagem da versão web do beta |

## 📁 Estrutura do repositório

```text
CatoonsTD/
├─ index.html
├─ src/
│  ├─ game.js
│  ├─ events.js
│  ├─ identity.js
│  ├─ multiplayer.js
│  └─ style.css
├─ desktop/
│  └─ launcher.go
├─ docs/
│  ├─ ARCHITECTURE.md
│  ├─ AI_ASSISTED_DEVELOPMENT.md
│  ├─ BETA_TESTING.md
│  ├─ DEPLOY_GITHUB.md
│  ├─ MULTIPLAYER_LAN.md
│  └─ PORTFOLIO_TEXTS.md
├─ screenshots/
├─ .github/
│  └─ ISSUE_TEMPLATE/
├─ CHANGELOG.md
├─ CONTRIBUTING.md
├─ LICENSE
└─ README.md
```

## 🧪 Qualidade e testes

O repositório inclui uma workflow de CI em `.github/workflows/ci.yml` que valida a sintaxe do JavaScript e faz cross-build do launcher Windows a cada push/PR nas branches principais.

A build atual está em fase de **playtest e balanceamento**. O jogo possui um painel de diagnóstico acionado por `F8`, mostrando FPS, inimigos, projéteis, efeitos, torres, economia, HP de bosses, herói e sinergias ativas.

O checklist recomendado para o beta está em [`docs/BETA_TESTING.md`](docs/BETA_TESTING.md).

## 🚀 Como publicar no GitHub Pages

O projeto não precisa de build step. Após subir o repositório:

1. abra **Settings → Pages**;
2. selecione publicação a partir da branch principal;
3. escolha a pasta raiz `/`;
4. salve e aguarde o endereço do Pages ser criado.

Veja o passo a passo completo em [`docs/DEPLOY_GITHUB.md`](docs/DEPLOY_GITHUB.md).

## 🐞 Feedback do beta

Encontrou um problema? Abra **Configurações → Enviar feedback ou relatar bug**, ou use **Issues** e escolha o template **Bug report**. O template pede mapa, dificuldade, rodada, herói, resolução e informações do painel F8 para facilitar a reprodução.

> O save desta versão fica somente no navegador. Exporte uma cópia regularmente em **Configurações → Exportar save**, especialmente antes de limpar os dados do navegador ou trocar de computador.

## 🗺️ Próximos passos antes do 1.0

- balanceamento completo das unidades e heróis;
- otimização de performance para ondas muito grandes;
- revisão de acessibilidade e configurações gráficas;
- sistema de backup automático de save;
- testes externos do beta e correções orientadas por feedback;
- assinatura/distribuição do executável Windows.

## 👨‍💻 Autor

**Luan Henrique Carvalho Pereira**  
Projeto desenvolvido para estudo, portfólio e evolução prática em Engenharia de Software, desenvolvimento de jogos web e uso responsável de IA no ciclo de desenvolvimento.

---

> Este repositório é uma versão de portfólio. Consulte [`LICENSE`](LICENSE) antes de reutilizar ou redistribuir o projeto.
