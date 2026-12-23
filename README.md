# 1337 Khouribga in 3D

A first person walkthrough of the 1337 Khouribga campus. It has four levels, furniture, murals, the pool, stairs, a working elevator and sound. The wind moves the trees and the spray, and you can jump into the pool. Press M to turn the sound off or on.

## Open it

Open `site/index.html` in Chrome. To use a local server instead, run this from the repository root and open the address it prints.

```bash
npx wrangler dev
```

## Controls

| Action | Keyboard and mouse | Game controller | Phone |
| --- | --- | --- | --- |
| Walk | W A S D or arrows, Shift to run | Left stick, trigger to run | Round stick |
| Look | Mouse | Right stick | Drag |
| Jump | Space | A | Arrow button |
| Doors and elevator | E or click | X or B | Tap |

The round map shows where you are and turns with you.

## Deploy to Cloudflare

Sign in once.

```bash
npx wrangler login
```

Then deploy. Wrangler prints the link at the end.

```bash
npx wrangler deploy
```

The link is open to anyone who has it. `site/_headers` asks search engines to stay away, but it is not a lock. Put Cloudflare Access in front of the site if only some people should open it.

The murals come from photos of other artists' work. Get their permission, or the school's, before you share the link widely.

## What is where

| Folder | Contents |
| --- | --- |
| `site` | The finished walkthrough, one self contained page |
| `model` | The Blender file with all textures packed |
| `plan` | The confirmed 2D plan, draft 10 |
| `source` | The scripts that build the model and the page |
| `docs` | The guide for the outside, with reference pictures |

Two agents work on this repository. `CLAUDE.md` says who owns which files.

## Rebuild it

You need Python 3.13 and Node. Run these inside `source`.

```bash
python3.13 -m venv v && v/bin/pip install -r requirements.txt && npm ci
```

Build the model, bake the light and make the page. The bake is the slow part.

```bash
bash pack2.sh --bake
```

```bash
cp out/walk2.html ../site/index.html && cp out/full.blend ../model/1337_khouribga.blend
```

Use `bash pack2.sh` after you change furniture or colors. It keeps the baked light in `light`. Bake again after you change a wall, a floor or anything else that does not move, because the light picture must match it. The build prints a warning with the name of each part that needs it. `ATLAS=2 bash pack2.sh --bake 48` bakes only floor 2. The parts are `0`, `1`, `2`, `3`, `arcade` and `site`. Use `bash pack2.sh --page` after you change only `app2.js`, `nature.js`, `map.js`, `load.js`, `collide.js`, `sound.js` or `page2.html`.

1. `build.py` holds the main building's walls, floors, stairs and windows.
2. `mk.py` patches it and joins all the parts into `full.py`.
3. `furn.py` holds the furniture, murals, lights and elevator.
4. `outside.py` holds everything outside the main building. See `docs/OUTSIDE.md`.
5. `mats.py` holds the colors, textures and surface relief.
6. `export.py` turns it all into a Blender file and a web model.
7. `bake.py` computes sunlight, sky and lamps for each floor. `light.py` removes the noise and saves the result in `light`.
8. `app2.js` and `page2.html` are the walkthrough itself. `nature.js` holds the wind, water, fountains, splashes and trees. `map.js` draws the small map. `load.js` is the loading screen, a small scene made of plain page elements. It shows at once, because it comes before the model in the page, and it counts the pieces of the model as they arrive. `collide.js` finds the walls and floors near your feet. `page.py` cuts the model into those pieces and packs everything into one file. `sound.js` plays the sounds. The water, leaves, wind, birds, doors, elevator, steps and room air are recordings in `audio`, which `audio.py` made with ElevenLabs. You only need it to change them. Code makes the splashes, the buttons, the chime, the gates in the hall and the machines.
9. `assets.py` made `lib/lib.blend` from the downloaded models. You only need it to change them.
10. `tex.py`, `tex2.py` and `tex3.py` made the images in `tex`. `tex.py` needs the original photos and video frames, and `tex2.py` needs pictures from the downloaded models. They are not in this repository. `tex4.py` draws the football game on the TVs and takes the photographed shelves out of the invader mural.
11. `test2.js` walks every route and rides the elevator. `ui2.js` tests the controls and the sound at computer and phone size. `shot.js` takes pictures. All three need Playwright.

## What is guessed

Room sizes and the pool's size are estimates. The kitchen, the ground floor toilets, the order of the cubicles and showers, the room over the stairs on the roof, and the furniture in the nurse room and prayer room are made up. The dark room is empty. The size of the second room on the cantine deck and its furniture are guesses too. The room behind the screens on floor 1 is empty and stays locked. The furniture in the last meeting room on floors 1 and 2 is a guess. Some mural positions need checking.

## Credits

The iMac, keyboard, mouse, yucca and office chair come from BlendSwap. See [CREDITS.md](CREDITS.md). Some of them do not allow commercial use.
