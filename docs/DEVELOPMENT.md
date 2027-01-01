# Development & Architecture Guide

This guide explains how the repository is organized, how to build and test the 3D campus locally, how the source pipeline works, and how to customize interactive features.

For agent ownership boundaries and delicate invariants, see [CLAUDE.md](../CLAUDE.md). For exterior geometry and site coordinates, see [OUTSIDE.md](OUTSIDE.md).

---

## Repository Structure

| Folder | Contents |
| --- | --- |
| `site` | The finished walkthrough: a small page, and in `site/a` everything it loads |
| `model` | The Blender file (`1337_khouribga.blend`) with all textures packed |
| `plan` | The confirmed 2D plan, draft 10 |
| `source` | Python/Blender, Node.js, and Three.js scripts that build the model and the page |
| `functions` | Cloudflare Pages Functions (WebSocket proxy to rooms, language, `/stars`) |
| `rooms` | Wrangler configuration for the Durable Object Worker (`1337-campus-rooms`) |
| `redirect` | Worker that redirects the old URL to the current domain |
| `docs` | Visitor guide, developer docs, deployment docs, and outside guide |

---

## Setup & Building

You need **Python 3.13** and **Node.js**. Run the following inside `source/`:

```bash
python3.13 -m venv v && v/bin/pip install -r requirements.txt && npm ci
```

### Full Build & Lightmap Bake

Build the Blender model, bake lightmaps, and bundle the web page (baking is the slowest step):

```bash
bash pack2.sh --bake
```

Copy the built output to `site/` and `model/` when preparing a release or commit:

```bash
rm -rf ../site/a && cp -r out/site/. ../site/ && cp out/full.blend ../model/1337_khouribga.blend
```

> **Important**: Never commit `site/` built with `FAST=1`, and never merge if `pack2.sh` prints a rebake `WARNING`.

### Night Lightmaps & Partial Rebuilds

- **Night lightmaps**: bake separately with `NIGHT=1 bash pack2.sh --bake 48`. After changing static geometry, bake both day and night so lamps align with walls.
- **Furniture / color changes**: run `bash pack2.sh` to reuse existing lightmaps in `light/`. If static walls/floors changed, the build prints a warning listing each atlas that needs rebaking.
- **Single-atlas bake**: `ATLAS=2 bash pack2.sh --bake 48` bakes only floor 2. Valid atlas names are `0`, `1`, `2`, `3`, `arcade`, `site`, `around`, `town`, `home`, `yard`, and `park`.
- **Fast web-only rebuild**: run `bash pack2.sh --page` when you only edited browser JS/HTML/CSS/fonts/cats assets (`closet.js`, `glass.js`, `looks.js`, `wear.js`, `app2.js`, `sky.js`, `nature.js`, `map.js`, `sound.js`, `mix.js`, `files.js`, `solid.js`, `menu.js`, `font`, `sit.js`, `chair.js`, `mac.js`, `mac.css`, `vend.js`, `wallet.js`, `reward.js`, `rich.js`, `crowd.js`, `guide.js`, `chat.js`, `ping.js`, `people.js`, `voice.js`, `lift.js`, `cats.js`, `cats`, `posthog.js`, or `page2.html`).

### Running Tests

Inside `source/`, run the change-aware parallel test runner:

```bash
# Fast change-aware build + affected tests
node test.mjs

# Instant Node unit tests only
node test.mjs --unit

# Specific features (see `node test.mjs --help`)
node test.mjs chat cats

# Full pre-merge verification (level-9 production build + all tests)
node test.mjs --all
```

---

## Source Architecture (`source/`)

### 3D Model, Materials & Lightmap Baking

1. `build.py` — main building walls, floors, stairs, and windows.
2. `mk.py` — patches `build.py` and joins all geometry builders into `full.py`.
3. `furn.py` — interior furniture, murals, lights, and elevator. `roof.py` — everything on the roof of the main building: LEET, the machines, and the glass room (`mk.py` inserts it after the furniture).
4. `outside.py`, `residence.py`, `dorm.py` — everything outside the main building, the student residence and its inside (see [OUTSIDE.md](OUTSIDE.md)). `o_dorm_tex.py` draws the pictures for the inside.
5. `parking.py` — underground parking, tunnel, ramp, and gate (`mk.py` inserts it between furniture and outside).
6. `mats.py` — colors, textures, and surface relief.
7. `export.py` — exports both the packed Blender file (`out/full.blend`) and the web model (`out/full.glb`).
8. `bake.py`, `light.py`, `lamps.py`, `sky.js` — `bake.py` computes sunlight, sky, and lamp illumination per floor; `light.py` denoises and writes `light/`. With `NIGHT=1`, both generate `light/night_*` where R = yellow lamps, G = white lamps, and B = sky. `lamps.py` lists outdoor lamps. `sky.js` handles the Khouribga clock, sky dome, sun, and dynamic lamp mixing so one night map serves dusk, night, and dawn.
9. `assets.py` — created `lib/lib.blend` from downloaded 3D models (only needed when changing source models).
10. `tex.py`, `tex2.py`, `tex3.py`, `tex4.py`, `tex5.py`, `tex6.py` — texture generators for `tex/`. `tex.py` (original photos/video frames) and `tex2.py` (downloaded model textures) rely on source assets not stored in this repo. `tex4.py` draws the football TV screens and removes photographed shelves from the invader mural. `tex5.py` cuts product photos (not in repo) and renders vending machine fronts (without photos it still draws fronts). `tex6.py` generates parking textures. `lib/artofbreak.jpg` holds the two coffee-machine posters and `lib/hand.woff` the button font.
11. `pics.py`, `squeeze.mjs`, `page.py`, `files.js` — asset compression, LOD simplification, bundling into `out/site` and single-file `out/walk2.html` for tests, and progressive runtime loading.

### Walkthrough Runtime & Core UI

12. `app2.js`, `page2.html`, `menu.js` — main Three.js walkthrough, loading screen SVG/drawing, HUD menus, and Tab view. Uses the Quicksand font in `font/`.
13. `nature.js`, `map.js`, `solid.js` — wind, GPU water simulation, fountains, splashes, and swaying trees (`nature.js`); minimap (`map.js`); collision BVH (`solid.js`). `dorm.js` loads and shows the inside of the student residence.
14. `sound.js`, `mix.js`, `audio.py` — spatial sound playback (`sound.js`) and audio mixer panel (`mix.js`). Ambient recordings in `audio/` were generated with ElevenLabs via `audio.py`; the pool sounds are cut by `cues.py` from recordings in [CREDITS.md](../CREDITS.md); splashes, buttons, chimes, hall gates, and machine sounds are synthesized in code.
15. `sit.js`, `chair.js`, `mac.js`, `mac.css` — seating (`chair.js`), iMac interaction & screen alignment (`sit.js`), and the simulated desktop OS (`mac.js`, `mac.css`).
16. `vend.js`, `items.json`, `wallet.js`, `bank.js`, `reward.js`, `rich.js` — vending machines and bag (`vend.js`, `items.json`), the wallet of the page (`wallet.js`), the rules and the database behind it (`bank.js`, also on the server), the card for a reward and the iMac counter (`reward.js`), and the box with the richest people and the tasks (`rich.js`).
17. `disco.js`, `booth.js`, `show.js`, `disco.py`, `view.js` — disco lighting, stage screen (`disco.js`), the YouTube player that the stage and the PlayStations share (`reel.js`), show schedule (`show.js`), procedural audio loop `audio/disco.mp3` (`disco.py`), and personal sky/disco override UI (`view.js`).

### Multiplayer, Avatars, Vehicles, NPCs & Cats

18. `crowd.js`, `server.js`, `chat.js`, `ping.js`, `voice.js`, `lift.js` — multiplayer state sync (`crowd.js` ↔ `server.js`), global chat (`chat.js`), `@` ping matching (`ping.js`), WebRTC proximity voice (`voice.js`), and shared elevator (`lift.js`). `fair.js` checks every step and every car on the server against `ground.json`, the map of all floors that `ground.mjs` makes, so nobody can fly. `goals.js` holds where the road signs take you. `guide.js` walks you to somebody from the list of people.
19. `people.js`, `greet.js`, `shake.js`, `hand.js`, `closet.js`, `wear.js`, `looks.js`, `wear.json` — avatar rendering, animation, and dancing (`people.js`), handshakes (`greet.js`, `shake.js`, `hand.js`), and character customization (`closet.js`, `wear.js`, `looks.js`, `wear.json`). `humans.py`, `humans.mjs`, `cast.py`, `santa.py`, and `thumbs.js` build avatar/garment binaries in `people/` and closet thumbnails (see comments at the top of `humans.py` for MakeHuman/CMU downloads; `santa.py` needs no downloads). `glass.js` makes the mirrors over the basins real.
20. `fight.js`, `fists.js`, `brawl.js` — punching and kicking: shared client/server rules (`fight.js`), keys, buttons, sounds and your own view (`fists.js`), and the poses of the bodies (`brawl.js`).
21. `board.js`, `pieces.js`, `chess.js` — 3D chess tables, pieces, and shared client/server chess rules. `games.js` puts pool and table football next to them: `pool.js`, `foos.js` and `tables.js` (shared rules), `play.js` (popup, camera, controls), `felt.js` (3D tables), `stance.js` (how other people walk around a table, bend over the cue or hold the rods). `ps.js` (popup, camera, chairs), `gamer.js` (how others see a player, with a controller) and `couch.js` (shared rules: who plays where) add the PlayStations. `jukebox.js` (sound, picture and money) and `tune.js` (shared rules: who may play what, until when, how loud where) play YouTube on them. The games lie in `ps/` and make their own program, `out/ps.min.js`, which loads when somebody presses E or watches: `main.js` (menu, buttons, rounds), `run.js` (rounds for two), `view.js` (the live picture for people who only watch, which `tv.js` puts on the screen), `pix.js` (pixels, letters, figures), `cast.js` (fighters and poses), `scene.js` (places), `pick.js`, `fight.js`, `rumble.js`, `boom.js`, `mine.js` (the games).
22. `staff.js`, `talk.js`, `darija.js`, `lang.js`, `npc.js`, `npc.py`, `signs.js` — guard and cook dialogue/routes (`staff.js`, `talk.js`, `darija.js`, `lang.js`), floor 3 bocal NPC (`npc.js`, `npc.py`), and road signs (`signs.js`).
23. `rides.py`, `rides.mjs`, `rides.js`, `ride.js`, `drive.js`, `drive.css`, `engine.js`, `engines.py`, `fleet.js`, `seats.js`, `cabin.js`, `cabins.mjs` — vehicle model packing (`rides.py`, `rides.mjs` → `lib/rides.bin`, loaded by `rides.js`), the inside of the cars (`node cabins.mjs` finishes `lib/rides.bin` after `rides.mjs`, `cabin.js` draws the lining and the dials, `seats.js` says where everybody sits), vehicle physics (`ride.js`), visual cars/HUD/tyre marks/smoke (`drive.js`, `drive.css`), engine audio (`engine.js`, loops cut via `engines.py` from recordings in [CREDITS.md](../CREDITS.md)), and multiplayer fleet sync (`fleet.js`).
24. `cats.js`, `cats.py`, `cats.mjs`, `cats_way.py`, `stroke.js`, `pet.js` — cat movement, animations, and interaction (`cats.js`, `stroke.js`, `pet.js`), procedural walk/trot/dance/purr baking from downloaded models (`cats.py`, `cats.mjs`), and route collision verification (`cats_way.py`).

25. `emote_core.js`, `emote.js`, `emote_anim.js`, `emote_wheel.js`, `test_emote.mjs` - the emote wheel and paired social actions: shared client/server rules and the server's `Social` state (`emote_core.js`), prompts, timing, alignment and the wheel runtime (`emote.js`), procedural emote and paired poses on the existing skeleton and fingers (`emote_anim.js`), the radial wheel UI (`emote_wheel.js`), and their unit tests (`test_emote.mjs`).

### Test Suite Scripts

- **Playwright integration tests**: `test2.js` (routes & elevator), `ui2.js` (desktop & mobile UI/sound), `test_mac.js` (iMac desktop & leak check), `test_ps.js` (PlayStation on a computer and a phone & leak check), `test_dorm.js` (every room and place in the student residence), `test_vend.js` (vending & bag), `test_mix.js` (audio mixer attenuation), `test_npc.js` (bocal staff), `test_disco.js` (disco visuals/audio), `test_view.js` (sky/disco overrides), `test_talk.js` (guard/cook dialogue & routes), `test_closet.js` (character asset loads & switching), `test_drive.js` (driving, crashes, donuts, marks; e.g. `node test_drive.js road`), `test_cats.js` (full cat rounds & disco), `test_guide.js` (the button Go, on routes between all floors, the parking and the residence; `PART=0/3` runs a third), `test_net.js` (two-client live server test — run after `bash pack2.sh`), `test_lost.js` (forced WebGL context loss & mobile memory budget), `shot.js` (screenshots).
- **Fast Node-only tests**: `test_tune.mjs` (YouTube in the playgrounds: whose turn it is, the ten minutes, how loud where), `test_voice.js` (32-visitor voice routing & peer caps), `test_wallet.js` (the wallet of the page), `test_bank.mjs` (wallet rules, database, server checks, and cheaters), `test_fleet.mjs` (slow-network vehicle sync), `test_staff.mjs` (staff dialogue & Darija parity), `test_chess.mjs`, `test_tables.mjs`, `test_ps.mjs` (the PlayStation games: late buttons, every game ends, every level can be finished), `test_pet.mjs`, `test_shake.mjs`, `test_fight.mjs`, `test_chat.mjs`, `test_tabs.mjs` (one browser is one visitor, also with 40 tabs or a private window), `test_fair.mjs` (nobody flies, jumps from place to place or fills a room from one address), `test_door.mjs` (how many new lines one address may open).

---

## Customizing Campus Features

### Guard, Cook & Bocal Dialogue

- Edit Moroccan Darija translations in `source/darija.js`.
- Edit English lines or patrol routes in `TALK` and `STAFF` inside `source/staff.js`, and `BOCAL` inside `source/npc.js` for the bocal staff member.
- Verify changes inside `source/`:
  ```bash
  node test_staff.mjs && node test_talk.js
  ```

### Cats & Routes

`source/cats/cats.json` defines every cat: its name, kind (`kitten`, `slim`, or `fold`), coat, scale, floor, dim-room brightness boost, and waypoints. A waypoint with a keyword is a stop with a duration:

- `kitten`: `sit`, `play`
- `slim`: `look`, `groom`
- `fold`: `sit`, `wash`

After editing `cats.json` (or moving walls/furniture near a cat route), validate every path against walls, furniture, doors, and water and render debug maps in `out/cats/`:

```bash
v/bin/python -I cats_way.py
```

### Vending Machines

Edit `source/items.json` to change product names, prices, or shelf positions—the 3D machines, UI buttons, and bag all read from it. Then regenerate machine textures and rebuild:

```bash
python3 tex5.py && bash pack2.sh
```

- Adding a brand-new product also requires a product photo and its outline in `tex5.py`.
- If you resize or move a vending machine, re-bake the lightmap for its floor (`pack2.sh` does not warn about moved machines).

### Wallet API

`source/wallet.js` knows nothing about vending machines, so any new paid feature can reuse it:

```js
import * as wallet from './wallet.js';

if (wallet.pay(4, 'Fanta', 'fanta')) give(); // takes the money and returns true, or does nothing and returns false. the last word is the id in items.json
wallet.ready();                              // false while the server is away
wallet.can(4);                               // checks if balance >= amount
wallet.on(({ balance, change, what }) => {}); // listens for every balance change
```

Only the server gives money. A new task goes into `PAY` in `bank.js`, `server.js` decides when it is done, and `WORDS` in `reward.js` holds the words of the card. `node test_net.js money` plays everything with two visitors and a real local database.

**What stops a cheater.** A page never says how much it gets, only what it does. The server then checks:

- **iMac**: you sit at a desk in the main building, and the clock of the server counts the minutes. A wallet never gets paid twice for the same minute, also with two pages open, and at most 600 DH a day.
- **Chess**: the server knows every move, both players need different wallets, and a game under a minute pays nothing.
- **Tour**: a few seconds in each place, at least 15 seconds between two places, and once per wallet.
- **Floods**: a page gets 20 wallet questions at once, then one a second. A room opens at most 60 new wallets at once, then one every two seconds.

A script that behaves like a person still earns like a person. Only a real login could stop that.

### Disco & View Controls

- `source/disco.js` manages disco lighting and the stage screen, with the YouTube player of `source/reel.js`; `source/show.js` sets what plays and when; `source/disco.py` synthesizes `audio/disco.mp3` mathematically; `source/people.js` handles dancing. Verify with `node test_disco.js`.
- `source/booth.js` is the panel at the stage screen where a visitor buys a disco for everybody. `PRICE` and `TIME` in `source/show.js` say what it costs and how many minutes it lasts. The server checks the place and the balance, takes the money before the lights go down, gives it back when the disco cannot start, and lets only the wallet that paid change the song and the volume. Verify with `node test_bank.mjs` and `node test_net.js dj`.
- `source/tune.js` and `source/jukebox.js` play YouTube on a PlayStation, for everybody in that playground. `PRICE` and `TIME` in `source/tune.js` say what it costs and how many minutes it lasts, and `loud` how far away somebody hears it. The panel is part of `source/ps/main.js`. The server takes the money first, gives it back when somebody else was faster, and lets only whoever sits at that PlayStation change anything. Verify with `node test_tune.mjs`, `node test_bank.mjs` and `node test_net.js tune`.
- `source/view.js` implements the personal sky/disco selector. Verify with `node test_view.js`.

---

### Link Preview

Discord, X and other apps show `source/share.jpg` (1200 x 630) under a link to the site. `SHARE` in `page.py` holds its title and description. The file name on the site changes with the picture, so apps fetch a new one instead of their old copy. The tags need a full address, so `deploy.yml` puts in the address of the test link or of staging there.

## Progressive Loading & Mobile Graphics Memory

### How the Page Loads

Visitors can start walking after roughly **1.5 MiB**; everything else streams in while you explore:

1. The HTML, script bundle, and first geometry pack arrive (buildings, garden, collision mesh, and tiny placeholder textures).
2. Furniture, student residence, and underground parking arrive (at `/dormitory`, the residence loads before walking begins).
3. Vehicles arrive (~1.4 MB); a lightweight LOD takes over beyond 13 m.
4. Cats arrive (~1.2 MB); lightweight LODs take over at 3 m and 9 m.
5. Full-resolution textures replace placeholders, prioritized by what is visible from the starting view.
6. The first user interaction outside the character editor starts Web Audio.
7. Once walking begins, your initial character and closet thumbnails load (shared across visitors).
8. Opening the **Person** tab preloads other characters and default outfits; **Head** and **Clothes** fetch extra options on demand. Speculative preloads are skipped when the browser requests reduced data (`Save-Data`).
9. The simulated iMac desktop (~15 KB) loads when you first approach an iMac; 3D rendering pauses while you use it.

`pics.py` builds web-optimized textures from `tex/` and `light/`, `squeeze.mjs` packs geometry and builds distant LODs, and `page.py` writes content-hashed files into `out/site/a` (so browsers cache them for a year) plus `out/walk2.html` for tests.

### Phones & WebGL Context Loss

Mobile browsers grant limited GPU memory and discard the entire WebGL context if it fills up. `card` in `source/files.js` detects constrained GPUs and serves half-resolution textures, a smaller shadow map, and fewer cached environment maps.

If the WebGL context is still lost, the page shows a notice and rebuilds the scene automatically—disabling mirrors after the first recovery and keeping low-res textures after a second loss. Run `node test_lost.js` to simulate context loss and verify the mobile memory budget stays below 330 MB.
