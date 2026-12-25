# Starfall Vale

A complete open-world mini adventure in a single HTML file.
Prepared locally for the make.fun "Make the best open world game" bounty —
**not submitted**.

## Play

Open `game/index.html` in a desktop browser. No build step, no network,
no external assets — everything (art, sound, world) is generated in code.

- **Move** WASD / arrow keys · **Sprint** Shift
- **Aim** mouse · **Attack** click / Space
- **Talk / use** E · **Potion** Q · **Map** M · **Pause** P

## The world

One open map (2600×1950) with six regions — Ember Village, Whisperwood,
Mirror Lake, Ashen Ruins, Sunmeadow and Frostpeak Castle — joined by
roads you can leave at any time.

Quest chain: speak with Elder Maren → recover 5 Star Crystals → clear the
roads → reforge the Dawnblade with Bruna the Smith → light the Lake, Ruins
and Meadow beacons → defeat the Guardian of Frostpeak → ending screen
with time / level / kills / coins.

Systems: 5 named villagers with dialogue, slimes/wolves/golems with chase
AI, XP and levels, coins and potion drops, stamina sprinting, minimap +
full map (M), quest tracker with golden objective marker, particles,
floating combat text, WebAudio sound effects, game-over respawn that
keeps quest progress. A full run takes about 10 minutes.

Demo scenes for screenshots: `game/index.html?shot=1` … `?shot=4`
(village dialogue / Whisperwood combat / Mirror Lake beacon / castle boss).

## Layout

```
game/index.html      the whole game (offline, single file)
screenshots/         4 real in-game screenshots (1280×720 JPEG, each under 256 KiB)
main.ts              Node 22+ stdlib builder: copies game/ + screenshots/
                     to /output and writes dossier.json (deterministic)
vendor/              see vendor/README.md — official file must replace
                     the local placeholder before submitting
LICENSE              MIT
```

## Build check

```sh
OUTPUT_DIR=./output node main.ts   # run twice; dossier.json is identical
```

![badge](https://make.fun/badge/best-open-world-game-20261224-0000.svg)
![rank](https://make.fun/badge/best-open-world-game-20261224-0000/liaoh265-spec/starfall-vale/rank.svg)
![reward](https://make.fun/badge/best-open-world-game-20261224-0000/liaoh265-spec/starfall-vale/reward.svg)
[bounty](https://make.fun/bounty/best-open-world-game-20261224-0000)
