# 🐱 Catoons TD

[🇧🇷 README em Português](README.md)

![Match on the Lantern Garden map](screenshots/en/02-gameplay.jpg)

### [▶️ Play Catoons TD in your browser](https://luanhcp.github.io/CatoonsTD/)

> **Web/desktop Tower Defense built with HTML, CSS and JavaScript, using AI as an engineering copilot.**

Endless unlocks at account level 10 and boss events at level 15. Every co-op player must meet the requirement. The Almanac and match Menu explain all eight synergies, with secret units hidden until unlocked.

First victories on each map/difficulty grant a one-time +80/+130/+210 XP bonus. Advanced maps have authored route pressure, volleys, ambushes or protected processions. Easy events end at round 30; Hard events spawn bosses at rounds 20/40/60 with 50%/75%/100% base health. Defeat reports identify the balloons responsible for the greatest actual life loss, without tactical hints.

Optional solo campaign objectives: place at most three units, stay within a salmon budget and win without selling. Each awards 30 coins once per map and difficulty. Progress is saved in the profile.

**Status:** Public Beta · **Build:** v0.41.0

New in v0.41.0: Astro Cat with three upgrade paths; Necromancer, King's Revenge and Sovereign of Fear paths for the Demon King; campaign lengths of 20/35/50/60 by map category and five progressive Colossi. Existing checkpoints keep their previous round limits. Expedition sharing, instincts, interactive scenery and a modular event boss remain future designs.

**Relic Expedition:** a solo roguelike across four six-round maps. Random kittens cost 200 salmon; upgrades come only from cards. Lives and team carry across stages, with free redeployment and a separate checkpoint. Clear Extreme stages to earn four permanent relics, then equip up to two for campaign. Relics use simulation time; Mutual Sacrifice consumes the entire defense without refunds and deals 10× current team DPS to every enemy present. In campaign co-op, the host chooses and activates the shared relic loadout.

Grouped navigation, custom interface icons and real route previews make the game easier to read. Unit upgrades have three visual stages with path-specific equipment. Visual effect intensity is saved per device; nearby damage labels merge to keep busy battles readable.

The **Fish Market** cart offers optional risk/reward deals during Campaign, Mystery Box and boss events. Accept up to three per match, one per round: harder regular balloons for the next two waves in exchange for salmon now, salmon after clearing those waves, or coins on match victory. Overlapping risks add together; bosses remain unchanged. In co-op, the host negotiates and each player gets the reward.
**Platforms:** Modern desktop and mobile browsers · Windows x64 through a lightweight Go launcher
**Languages:** English and Brazilian Portuguese (auto-detected, switchable in-game)

Catoons TD is a personal software engineering project focused on **progression, team composition, combat readability and iterative product development**. It evolved from a small prototype into a game with map tiers, difficulty levels, upgrade paths, heroes, mastery, hidden units, synergies, special enemies, powers and an infinite mode.

Daily solo missions, weekly rewards, a discoverable enemy almanac and a training mode are available from the hub. Solo campaign and boss event matches each have their own local checkpoint between rounds.

On GitHub Pages, **Profile → Sign in with Google** can link a guest save and sync account progress across devices. Device settings and solo checkpoints are stored locally.

## Screenshots

| Lobby | 3-path upgrades |
|---|---|
| ![Lobby](screenshots/en/01-lobby.jpg) | ![Upgrade panel](screenshots/en/06-upgrades.jpg) |
| **Dual-track map (Forked Valley)** | **Hero Kittens** |
| ![Forked Valley](screenshots/en/05-dual-path.jpg) | ![Heroes](screenshots/en/03-heroes.jpg) |
| **Collection and Mastery** | |
| ![Mastery](screenshots/en/04-mastery.jpg) | |

## Highlights

- **Mystery Box** lets you build a surprise team in solo matches. Each box costs 200 salmon and reveals a kitten when placed.
- **First Patrol** takes new players through seven rounds, from placing and upgrading their first kittens to defeating a Mini Blimp.
- **Weekly challenges** use a fixed roster, team and per-type limits, and twelve rounds. The first win each week earns 100 coins; the first challenge win also awards a medal.
- four kitten categories with collection and in-match filters; secret/exclusive unlock status is independent of category;
- two bosses alternating daily at midnight in São Paulo: Armored Tide and the new **Devouring Eclipse**, whose four local auras stun a marked category and heal within the current health segment, with a 3s warning;
- distinct Eclipse medals, banners/avatar and a complete-event no-healing achievement;
- team and per-unit damage/production reports on victory and defeat, including sold units and boss healing, synchronized to guests;

- 14 maps across 4 progression tiers, including the cross-shaped two-route **Church Festival** Impossible map with elevated bench positions;
- 3 difficulty levels per map;
- 17 cat units, including hidden unlocks, the **Demon King Cat**, the exclusive drone-based **Celestial Cat**, the support **Litter Box** and the (deliberately) useless **Mister Kitten**;
- Celestial Wheel with one free spin every 24 hours, coin/XP rewards and a guaranteed Celestial Cat by the 50th unsuccessful spin;
- multi-path upgrade systems and limited crosspathing;
- Mastery progression up to level 50 with permanent bonuses, a golden skin and a unique active ability;
- 4 heroes that level from 1 to 10 during each match;
- 8 behavioral synergies between specific compositions;
- 5 special enemies with non-trivial mechanics;
- Campaign and Infinite modes;
- experimental LAN/VPN co-op for 2–4 players, eight-digit room IDs, individual salmon wallets and twice as many balloons;
- a separate 60-wave boss event, playable offline solo or with a team, with invasions on waves 20/40/60 and specialized shields;
- an Insane boss variant with exactly 5× health/shield and 3× salmon-can rewards; pre-boss defense warnings and Vine Cat boss slows (35% base, up to 60% with Deep Roots, 65% for 4s through mastery), never a full root; Vine and Frost slows do not multiply, with the strongest active effect winning;
- local customizable profiles, permanent achievement medals and a cosmetic banner/avatar store using salmon cans rather than gameplay currency;
- temporary disconnect recovery for up to 60 seconds, pausing the team while retaining wallets and placed units (no host migration);
- original illustrated general-lobby background, separate from the gameplay maps and event arena;
- persistent local progression, save export/import and backward save migration;
- optional creator support through Pix, with no gameplay rewards;
- English and Portuguese with an in-game language switch; the new profile/cosmetics and room-recovery additions currently use Portuguese;
- guided tutorial, touch-friendly mobile HUD (landscape preferred) and a developer playtest panel (`F8`);
- collection upgrade sheets with every path, tier, price and effect available before starting a match;
- Go-based Windows launcher that opens the local web build in Edge/Chrome app mode.

## AI-assisted engineering

AI was used as a **development copilot**, not as an unchecked code generator. The project workflow was based on human-defined requirements, small versioned milestones, assisted implementation/refactoring, manual playtesting, bug reproduction, debugging and validation.

The project is meant to demonstrate the ability to **direct AI tools, verify their output, reason about software behavior and remain accountable for the final product**.

See [`docs/AI_ASSISTED_DEVELOPMENT.md`](docs/AI_ASSISTED_DEVELOPMENT.md) for the full explanation.

## Architecture

```mermaid
flowchart LR
    Player --> UI[index.html + style.css]
    UI --> Engine[game.js]
    Engine --> Combat
    Engine --> Progression
    Engine --> Heroes
    Engine --> Maps
    Engine --> Save[(localStorage)]
    Launcher[Go Windows launcher] --> Browser[Edge / Chrome app mode]
    Browser --> UI
```

The current build is client-side with local saves and offline solo play. Experimental LAN/VPN co-op rooms use an eight-digit ID: the public PeerJS PeerServer handles signaling, while match state travels directly between players over WebRTC. Creating and finding rooms requires an internet connection.

## Tech stack

- HTML5
- CSS3
- JavaScript
- Canvas 2D
- LocalStorage
- Go
- Git / GitHub
- GitHub Pages

## Repository purpose

This is the **portfolio-oriented source repository**. Windows binaries should be published through GitHub Releases rather than committed to Git history.

For deployment, architecture and testing details, read the documents under [`docs/`](docs/). The itch.io HTML5 package can be generated with `scripts/package_itch.ps1`; publishing notes are in [`docs/ITCH_IO_RELEASE.md`](docs/ITCH_IO_RELEASE.md), and local-data details are in [`PRIVACY.md`](PRIVACY.md).

## Author

**Luan Henrique Carvalho Pereira**  
Personal project for software engineering practice, game development and responsible AI-assisted development.
