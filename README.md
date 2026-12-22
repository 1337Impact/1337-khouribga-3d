# 1337 Khouribga in 3D

A first person walkthrough of the 1337 Khouribga campus. It has four levels, furniture, murals, the pool, stairs and a working elevator.

## Open it

Open `site/index.html` in Chrome. To use a local server instead, run this from the repository root and open the address it prints.

```bash
npx wrangler dev
```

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

## Rebuild it

You need Python 3.13 and Node. Run these inside `source`.

```bash
python3.13 -m venv v && v/bin/pip install -r requirements.txt && npm ci
```

```bash
bash pack2.sh --bake
```

```bash
cp out/walk2.html ../site/index.html && cp out/full.blend ../model/1337_khouribga.blend
```

Skip `--bake` for a faster build that reuses the floor shadows from the last one.

1. `build.py` holds the walls, floors, stairs and windows.
2. `mk.py` patches it and joins all the parts into `full.py`.
3. `furn.py` holds the furniture, murals, lights and elevator.
4. `mats.py` holds the colors and textures.
5. `app2.js` and `page2.html` are the walkthrough itself.
6. `tex.py` made the images in `tex`. It needs the original photos and video frames, which are not in this repository.
7. `test2.js` walks every route and rides the elevator. `ui2.js` tests the controls at computer and phone size. Both need Playwright.

## What is guessed

Room sizes and the pool's size are estimates. The kitchen, the ground floor toilets, and the furniture in the nurse room and prayer room are made up. The dark room is empty, and the straight cantine stairs are missing. Some mural positions need checking.
