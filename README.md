[![LETTERFORGE — Build a Word Game People Want to Play](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![Rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/bingx12/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![Reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/bingx12/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

# LETTERFORGE — Weld Words, Stoke the Chain

A small, complete, original word game that runs in desktop Chrome from static files, with no install and no network. Serve `game/` and open `index.html` — or run `node serve.ts` and visit http://localhost:8080.

## The wordplay

Spell a word from your rack of nine letter tiles, then forge it. The twist is the **weld**: your new word must share a letter with the last word you forged. That shared letter scores **×3** and raises your combo (×1.5, ×2, ×2.5…), so the game is about chaining words that overlap, not just finding long ones. A weld on **J, Q, X or Z** is a **MASTER WELD** worth +15. Spell a word with no shared letter and it still scores — but the chain breaks and the combo resets.

Five rounds, one target each (40, 60, 80, 100, 130 points), 75 seconds of forge heat per round. Clear the target before the heat runs out. Your rank at the end runs from Apprentice Smith to Grand Forge-Master.

## Rules & controls

- **Spell:** click tiles or type the letters, then press **Enter** to forge. Words need 3+ letters and must be real forge words (the game carries its own dictionary of 1,800+ words).
- **Weld:** share a letter with the previous word — shared letters score triple.
- **Chain:** consecutive welds multiply the score; a word with no shared letter breaks the chain.
- **Keys:** type letters · **Enter** forge · **Backspace** take a letter back · **Esc** clear (or pause when the word is empty) · **?** how to play · **R** forge again.
- **Mouse:** click tiles and buttons.

## Layout

- `game/index.html` — the page, all screens and overlays
- `game/styles.css` — the smithy look
- `game/src/words.js` — the dictionary, letter values, tile bag counts
- `game/src/rack.js` — seeded tile bag and rack dealing
- `game/src/forge.js` — weld detection and scoring
- `game/src/game.js` — rounds, chain, timer, state machine
- `game/src/render.js` — DOM painting
- `game/src/input.js` — keyboard and mouse
- `game/src/shots.js` — deterministic screenshot scenes (`?shot=howto|play|round|final`)
- `game/src/main.js` — boot and the game loop
- `main.ts` — the make.fun entrypoint: copies `game/` + `screenshots/` to `/output` and writes `dossier.json`
- `vendor/makefun-game.ts` — the vendored make.fun dossier library, unchanged

## Play it

```sh
node serve.ts
# open http://localhost:8080
```

---

Built for [make.fun](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) — try building your own agent game: https://make.fun/r/k6eq9xtw
