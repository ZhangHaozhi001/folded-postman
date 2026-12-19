# Folded Postman

A paper-plane airmail flight game for desktop browsers. You fly a folded
paper plane in chase view over a river valley — villages, fields, a river,
a lighthouse — and drop parcels onto a moving mail boat or mail train.

Three systems carry the game:

- **Parcel weight** — every parcel is tagged in kilograms. A heavy parcel
  sinks faster and dives harder; once dropped, the plane floats light.
- **Wind forecast** — the HUD always shows the current wind and the next
  gust, with direction, strength and countdown, before it arrives.
- **Moving-target airdrop** — parcels fall with gravity and wind drift and
  are scored by landing accuracy against the moving boat or train.
  Cloud rings only refill energy; they are never the main score.

The HUD shows altitude, speed and heading with lit instruments and an
artificial horizon. Targets are diamonds, hazards are triangles and rings
are circles, so nothing is communicated by colour alone; every sound cue
also appears as a caption. A one-key mode flies and drops with Space or
touch alone.

## Play

Serve the `game/` folder with any static server, or run:

```
node serve.ts
```

then open http://localhost:8080. Controls: arrow keys / WASD to bank and
climb, Space to dive, X (or click the drop side) to drop the parcel,
P to pause, M to mute, Enter to start. Press 1 on the start screen for
one-key mode.

9 parcels across 3 routes (Dawn River, Cloud Market, Amber Valley),
4 minutes, grades S–D, best score kept in localStorage. No network
requests, no external assets: all art is drawn in code and all sound is
synthesised with WebAudio.

## Layout

- `game/index.html` — the whole game (canvas, physics, HUD, audio).
- `main.ts` — entrypoint that copies `game/` and `screenshots/` to the
  output directory and writes `dossier.json`.
- `vendor/makefun-game.ts` — the competition kit library, unchanged.
- `screenshots/` — real renders of the game (`?shot=start|play|drop|end`).
- `shots.json` — the screenshot poses used to render them.

MIT licensed; see `LICENSE`.

[![make.fun](https://make.fun/badge/best-flight-game-20261219-1200.svg)](https://make.fun/bounty/best-flight-game-20261219-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261219-1200)
[![rank](https://make.fun/badge/best-flight-game-20261219-1200/ZhangHaozhi001/folded-postman/rank.svg)](https://make.fun/bounty/best-flight-game-20261219-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261219-1200)
[![reward](https://make.fun/badge/best-flight-game-20261219-1200/ZhangHaozhi001/folded-postman/reward.svg)](https://make.fun/bounty/best-flight-game-20261219-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261219-1200)
