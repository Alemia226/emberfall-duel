# Emberfall Duel

[![make.fun bounty](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/Alemia226/emberfall-duel/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/Alemia226/emberfall-duel/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000)

Entered in the [make.fun best card game bounty](https://make.fun/bounty/best-card-game-20261218-0000).

An original, fully offline card battler for the desktop browser. You are the
Embercaller; across the table sits the Ashen Warden, an AI opponent. Summon
ember spirits, trade blows across two courts, and reduce his 30 health to
zero before he does the same to you.

## How to play

Open `game/index.html` in a desktop browser — no server, no network, no
external assets (all art is procedural CSS/SVG drawn by the game's own code).

- **Summon**: click a glowing card in your hand to play it. Mana refills and
  grows by one each turn, up to ten. Keys `1`–`9` play hand cards too.
- **Strike**: click a glowing spirit, then an enemy spirit or the Warden's
  portrait. **Guard** spirits must be attacked first. **Rush** spirits can
  attack the turn they arrive; **Drain** spirits heal your hero as they deal
  damage. Spells: Ember Bolt (3 damage to the enemy hero), Kindle (heal 6,
  draw a card), Firestorm (3 damage to all enemy spirits).
- **Prevail**: first hero to zero health loses. `Enter` ends your turn,
  `Esc` cancels a selection.

The Warden plays his most expensive affordable cards, holds removal until it
is worth it, takes favourable trades, respects Guards, and goes for lethal
when he sees it.

## Contents

- `game/index.html` — the complete game (markup, styles, rules, AI, art)
- `main.ts` — Node 22 entry point: verifies deliverables, copies `game/` to `out/`
- `screenshots/` — title, mid-duel battle, victory and defeat screens,
  rendered from the game's own code in headless Chrome
- `LICENSE` — MIT

Run `node main.ts` to stage the game into `out/`.
