# 1337 Khouribga in 3D

A first person walkthrough of the 1337 Khouribga campus. It has four levels, furniture, murals, the pool, stairs, a working elevator and sound. The wind moves the trees and the spray, and you can jump into the pool. Press M to turn the sound off or on.

## Open it

Run this from the repository root and open the address it prints. A double click on `site/index.html` does not work, because the page loads its parts from a server.

```bash
npx wrangler pages dev
```

## Controls

| Action | Keyboard and mouse | Game controller | Phone |
| --- | --- | --- | --- |
| Walk | W A S D or arrows, Shift to run | Left stick, trigger to run | Round stick |
| Look | Mouse | Right stick | Drag |
| Jump | Space | A | Arrow button |
| Doors and elevator | E or click | X or B | Tap |
| Log in to an iMac | E or click | X or B, then A | Tap |
| Stand up from an iMac | Stand up under the screen, a click on the room, Log Out in the menu, or Esc on the login | B | Stand up button |
| Buy a snack, a drink or a coffee | Look at it, then E or click | Look at it, then X or B | Tap it |
| Open your bag to eat or drink | I | Y | Bag button |
| Pause and menu | Esc | Start | Two bars button |

The round map shows where you are and turns with you.

## Sit down at an iMac

Walk up to an iMac and look at it. A popup shows above it. Click, and you sit down on the chair and see the login. Type `guest` as the login and `guest` as the password, never your real one. Then you get a small desktop with a terminal, a code editor, a browser, a Finder, notes and a wallpaper setting. All of it is a simulation. It sends nothing, saves nothing and forgets everything when you stand up.

## Vending machines

Every floor has a coffee machine. The cantine and floor 1 also have a snack machine, with biscuits on the top three shelves and drinks on the bottom three. Biscuits and water cost 2 DH, sodas 4 DH and every hot drink 1 DH. The money comes out of your wallet.

The coffee machine in the cantine and on floor 1 is a Necta Kikko, and the snack machine next to it is a Necta Snakky. Sizes and buttons of the Kikko come from the front view in [Necta's leaflet](https://newebcdn-necta.evocagroup.com/sites/necta/files/2020-02/KIKKO_FRA_0.pdf). The leaflet also gave the names of the sixteen drinks, translated into English. Only `Double espresso` replaces the long coffee, because the campus machine has it. The model of the coffee machine on floors 2 and 3 is unknown. It follows a video frame of floor 3 and sells the same drinks.

What you buy goes into your bag. The browser keeps the bag in `localStorage`, on the visitor's own computer, so it is still full on the next visit. The bag itself is not sent anywhere. PostHog does count button clicks on the live site, so it sees when someone opens the bag or presses Eat or Drink, and on which product.

If you buy something and reload while it still falls, it is in your bag.

To change a name, a price or a shelf, edit `source/items.json`. The 3D machines, the buttons and the bag all read it. Then run `python3 tex5.py` to draw the buttons, badges and displays again, and `bash pack2.sh`. If you change the size or the place of a machine, bake the light of its floor again too. The build does not warn you about that. A new product also needs a photo and its outline in `tex5.py`.

## Wallet

Everybody starts with 20 DH. The balance sits at the top of the screen, and the browser keeps it in `localStorage`, so it is the same after a reload. When it is empty, nothing fills it again yet.

`source/wallet.js` holds the wallet, and it knows nothing about vending machines. Anything new that costs or gives money uses the same calls.

```js
import * as wallet from './wallet.js';
if(wallet.pay(4,'Fanta'))give();      // takes the money and says true, or takes nothing and says false
wallet.earn(10,'Won a game');         // puts money in
wallet.can(4);                        // is there enough?
wallet.on(({balance,change,what})=>{});   // hear about every change
```

Amounts are whole dirhams. `START` in that file is what a new visitor gets. The money is play money. A visitor can change it in their own browser, so never use it for anything real.

## Deploy to Cloudflare

GitHub does this for you. `.github/workflows/deploy.yml` uploads the `site` folder with Wrangler.

* Every pull request gets its own test link, such as `https://pr-4.1337-campus.pages.dev`. A comment on the pull request shows it. New commits update the same link.
* Every merge into main goes live at https://1337-campus.benkhattab.com. There is no second approval.
* Pull requests from forks get no link, because they cannot read the secrets.

It uploads `site` as it is in the branch. It does not build the model or the page, so commit a new `site` first or the link shows the old one.

The workflow needs two repository secrets, under Settings, Secrets and variables, Actions.

| Secret | What to put in it |
| --- | --- |
| `CLOUDFLARE_API_TOKEN` | A Cloudflare API token for this account with the permission Cloudflare Pages, Edit |
| `CLOUDFLARE_ACCOUNT_ID` | The account ID from the Cloudflare dashboard |

To go back to an earlier version, open the project `1337-campus` in Cloudflare, find the deployment and choose Rollback.

To deploy by hand, sign in once with `npx wrangler login`, then run this from the repository root. It changes the live site.

```bash
npx wrangler pages deploy --branch main
```

`wrangler.jsonc` names the Cloudflare Pages project, `1337-campus`. The DNS of `benkhattab.com` is on Namecheap, with a CNAME from `1337-campus` to `1337-campus.pages.dev`.

The old link, https://khouribga-3d.mouser1269.workers.dev, only redirects to the new one. The Worker in `redirect` does that, and you do not need to deploy it again. Never deploy the site to it.

The link is open to anyone who has it. `site/_headers` asks search engines to stay away, but it is not a lock. Put Cloudflare Access in front of the site if only some people should open it.

The murals come from photos of other artists' work. Get their permission, or the school's, before you share the link widely.

## Visits and crashes

`source/posthog.js` sends visits, crashes and a few events to PostHog. It sets no cookies and stores nothing on the visitor's computer, so a returning visitor counts as new.

To turn it on, put the project token (it starts with `phc_`) in `KEY` at the top of that file, set `HOST` to the region of your project and build the page again. The token is public, because every visitor's browser needs it. It can only send events. Without a token, and on `file://` or localhost, nothing is sent.

| Event | When | Details |
| --- | --- | --- |
| `campus_loaded` | The loading screen is done | Seconds, touch screen, graphics card |
| `walk_started` | First click on Start walking | Touch screen |
| `level_reached` | First time on each level | Level |
| `elevator_ridden` | First ride | |
| `pool_entered` | First time in the water | |
| `frame_rate` | After 30 seconds of walking | Frames per second, sharpness, reflections |
| `graphics_lost` | The browser drops the 3D picture | |

PostHog adds page views, time on the page, clicks on the menu and crashes by itself. Session replay is off, because it cannot see the 3D picture.

## What is where

| Folder | Contents |
| --- | --- |
| `site` | The finished walkthrough: a small page, and in `site/a` everything it loads |
| `model` | The Blender file with all textures packed |
| `plan` | The confirmed 2D plan, draft 10 |
| `source` | The scripts that build the model and the page |
| `redirect` | The Worker that sends the old link to the new one |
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
rm -rf ../site/a && cp -r out/site/. ../site/ && cp out/full.blend ../model/1337_khouribga.blend
```

Use `bash pack2.sh` after you change furniture or colors. It keeps the baked light in `light`. Bake again after you change a wall, a floor or anything else that does not move, because the light picture must match it. The build prints a warning with the name of each part that needs it. `ATLAS=2 bash pack2.sh --bake 48` bakes only floor 2. The parts are `0`, `1`, `2`, `3`, `arcade` and `site`. Use `bash pack2.sh --page` after you change only `app2.js`, `nature.js`, `map.js`, `sound.js`, `files.js`, `solid.js`, `sit.js`, `mac.js`, `mac.css`, `vend.js`, `wallet.js`, `posthog.js` or `page2.html`.

1. `build.py` holds the main building's walls, floors, stairs and windows.
2. `mk.py` patches it and joins all the parts into `full.py`.
3. `furn.py` holds the furniture, murals, lights and elevator.
4. `outside.py` holds everything outside the main building. See `docs/OUTSIDE.md`.
5. `mats.py` holds the colors, textures and surface relief.
6. `export.py` turns it all into a Blender file and a web model.
7. `bake.py` computes sunlight, sky and lamps for each floor. `light.py` removes the noise and saves the result in `light`.
8. `app2.js` and `page2.html` are the walkthrough itself. `nature.js` holds the wind, water, fountains, splashes and trees. `map.js` draws the small map. The page also holds the loading screen. `solid.js` finds what you bump into. `sit.js` holds the popup, the chair and the way to an iMac, and `mac.js` with `mac.css` is the login and the desktop. `wallet.js` holds the visitor's money. `vend.js` runs the vending machines and the bag, and `items.json` says what they sell. `sound.js` plays the sounds. The water, leaves, wind, birds, doors, elevator, steps and room air are recordings in `audio`, which `audio.py` made with ElevenLabs. You only need it to change them. Code makes the splashes, the buttons, the chime, the gates in the hall and the machines.
9. `assets.py` made `lib/lib.blend` from the downloaded models. You only need it to change them.
10. `pics.py`, `squeeze.mjs`, `page.py` and `files.js` keep the site small and quick. See below.
11. `tex.py`, `tex2.py` and `tex3.py` made the images in `tex`. `tex.py` needs the original photos and video frames, and `tex2.py` needs pictures from the downloaded models. They are not in this repository. `tex4.py` draws the football game on the TVs and takes the photographed shelves out of the invader mural. `tex5.py` cuts the products out of photos and draws the fronts of the machines. The product photos are not in this repository, and without them it only draws the fronts. `lib/artofbreak.jpg` holds the two posters and `lib/hand.woff` the font of the buttons.
12. `test2.js` walks every route and rides the elevator. `ui2.js` tests the controls and the sound at computer and phone size. `test_mac.js` sits down at an iMac, uses the desktop and checks that it leaves no memory behind. `test_vend.js` buys, eats and drinks. `shot.js` takes pictures. All of them need Playwright. `test_wallet.js` checks the wallet and needs only Node.

## How it loads

You can walk after about 1.3 MB. The rest follows while you look around.

1. The page, the program and the first pack arrive. The pack holds the buildings, the garden, the collision shape and a tiny stand in for every picture.
2. The furniture arrives.
3. The full pictures replace the stand ins, first the ones you see from the start.
4. The sounds arrive after the first click.
5. The desktop of the iMacs, about 15 KB, arrives when you first come close to one. While you use it the page draws no 3D.

`pics.py` makes the web pictures from `tex` and `light`. `squeeze.mjs` packs the shapes and makes a very light model of each piece of furniture for far away. `page.py` writes `out/site`, which goes online, and `out/walk2.html`, the same walkthrough in one file for the tests. The name of every file in `site/a` changes with its contents, so browsers keep them for a year.

## What is guessed

Room sizes and the pool's size are estimates. The kitchen, the ground floor toilets, the order of the cubicles and showers, the room over the stairs on the roof, and the furniture in the nurse room and prayer room are made up. The dark room is empty. The size of the second room on the cantine deck and its furniture are guesses too. The room behind the screens on floor 1 is empty and stays locked. The furniture in the last meeting room on floors 1 and 2 is a guess. Some mural positions need checking.

## Credits

The iMac, keyboard, mouse, yucca and office chair come from BlendSwap. See [CREDITS.md](CREDITS.md). Some of them do not allow commercial use.
