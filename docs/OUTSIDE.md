# Guide for the outside of the campus

You own everything outside the main 1337 building. That means the ground, pool, fountains, lawns, trees, lamps, sky, louvres, the tower and all other buildings. The main building's walls, windows, doors and interior belong to the other agent. Read `CLAUDE.md` for the rules you share.

Each fact below carries a mark.

* **Seen** means a photo or a video shows it.
* **Mapped** means it comes from open map data.
* **Guess** means nobody has confirmed it.

## The site

1337 Khouribga is one building of the Mail Central project by the architect Saâd Benkirane. It stands in the Mine Verte district. The positions below come from satellite pictures and OpenStreetMap, checked against photos K01, K04, K05 and K06. The owner approved them as a 2D plan. Open `site_plan.html` to see it.

![Map of the outside](outside_map.svg)

`source/site_plan/geo.py` holds every shape and `source/site_plan/plant.py` every tree, in site metres with x to the east and y to the north. `os_()` in `outside.py` turns a site point into model metres. Change a position there, never in two places. After a change, run `python3 draw.py` in `source/site_plan` to redraw the plan and the map.

## Coordinates

Everything uses metres, at real size.

| Axis | Direction |
| --- | --- |
| x | Right, when you stand on the plaza and face the building |
| y | Away from you, into the building. The plaza and the pool have negative y |
| z | Up |

* The origin is the center of the first arcade pillar on the left, at floor level.
* The web page uses three.js. A plan point (x, y, z) becomes (x, z, −y).
* A heading of 0 looks toward the back of the building. A positive heading turns left.
* The front faces east. So x points north and y points west. Satellite pictures show this, and it replaces the older guess that the front faces south.

Never change the origin, the axes or the scale.

## The main building, for reference

| Part | Value |
| --- | --- |
| Front corners of the upper floors | (−1.01, −2.01) and (42.03, −1.49) |
| Back corners | (−6.55, 19.73) and (45.17, 20.07) |
| Arcade pillars, x | 0, 4.57, 9.54, 14.71, 19.76, 24.93, 29.74, 34.90, 40.05 |
| Arcade pillars, y | One row at 0 and one at 4.10 |
| Ground floor glass | y = 4.33 |
| Main door | x about 22.35 |
| Floor heights | 0, 5.30, 8.55, 11.80 |
| Roof | 15.05 |
| Blue window box | x = 11.37, floors 2 and 3 |
| Green window box | x = 31.81, floors 1 and 2 |

The scripts call these `FL`, `FR`, `BL`, `BR`, `P`, `G`, `Z`. `ff(x)` gives the y of the front at any x. Use the names, not copies of the numbers.

The arcade floor, its pillars, the ping pong table and the ceiling spots stay with the main building. The window boxes do too. `furn.py` decides where the head pots stand. `outside.py` draws their shape, so change the look of the pots there.

## What `source/outside.py` builds

| Part | What it is | Status |
| --- | --- | --- |
| Pools | Two tapered pools with a stone path between them. The edge is flat with the paving at z −0.02 and the water sits at −0.10. You can jump in. The floor you stand on is at −0.50 | Mapped, seen. The owner asked for the flat edge and for getting in. The depth is a guess |
| Gravel beside the long buildings | The strips under the rows of trees between the garden and each building, `GRAVEL` in `geo.py` | The owner asked for it. The outlines are a guess |
| Tree root | The big root on rusty steel drums, on the gravel in front of the main door. `OROOT` in `outside.py` lists its limbs and `OROOTP` is its place and `OROOTS` its size | Front from the owner's photo, place and size from the owner. The back and the third drum are a guess |
| Terrace | Fine gravel under two rows of trees in front of 1337, with six round tables, chairs and parasols | Gravel and tables from the owner, trees mapped. Exact places of the tables are a guess |
| Fountains | 20 jets at the places the satellite shows. Heights from 1 to 2.8 m | Places mapped, heights a guess |
| Paving | Brick in a herringbone pattern, pale slabs, a dark band round the pools | Seen |
| Garden | A sunken floor between the long buildings, 0.32 m down. Two steps of 0.16 m on every side and a wide drain along the brick path. 29 beds, 21 palms on grass, mixed shrubs, tall hedges, round light columns and rust lamps | Steps and planting seen in the owner's photo, outline and beds mapped. What the zigzag is made of is a guess |
| Trees | 51 palms, 80 small round trees, up to 625 shade trees, 262 orchard trees | Places mapped, species a guess |
| Long buildings | 114 m and 124 m long. Outside only. Three chimneys on the garden side and four on the street side | Garden side mapped and seen. Places on the street side come from K05 and are a guess |
| On the 1337 front | Rusted tower with a sloped foot, louvres in three wood colors | Seen. Tower height is an estimate from K01 |
| Small things | Lamps, street lamps, bollards, bins, and four white arch chairs between the front pillars | Seen. Exact places are a guess |
| Far away | Library, open air theatre, drying ovens with chimneys, two tanks, square tower, sheds, mosque with minaret, houses, roads | Mapped. Heights are guesses, and the houses are filler |

You can walk inside the line `OEDGE`. An invisible wall stops you there. `obasin` makes the floor and the sides you touch in the water. Walk against the edge and you climb out.

## How it looks real

* **Wind.** `gustAt` in `nature.js`. Gusts travel over the campus at about 6 m/s. The trees, the spray, the small waves and the sound of the leaves all read the same wind.
* **Water.** `materials` in `nature.js`. In a square of 24 m around you the graphics card solves the wave equation 60 times a second, so rings travel, cross and bounce off the edges. Further away a formula takes over. A mirror picture of the surroundings and a tiled floor lie on top.
* **Fountains.** `FLIGHT` in `nature.js`. 1300 drops per jet, 450 on a phone. Each one feels gravity, drag and wind, bounces off you, and makes a ring and smaller drops where it lands. It reads the places from the template `jet`.
* **Splashes.** `splash` and `wade` in `nature.js`. How fast you fall decides how high the water goes.
* **Trees.** `sway` in `nature.js`. The trunk bends and swings back at its own speed, branches follow, and each twig shakes on its own. Palm leaves bend like springs and weeping branches swing. `PLANTS` holds the numbers for each kind.
* **Leaves.** `o_tex.py` models real leaves in Blender and photographs them. `leafy()` in `app2.js` lets light shine through.
* **Near and far trees.** A template named `x~lo` is the light version of `x`. `TREES` in `app2.js` sets the distance where one takes over.
* **Light.** The outside is baked with a stronger sun and a weaker sky than the inside, so trees throw clear shadows. See `OUTD` in `bake.py`.

## The sunken garden

`GARDEN` in `geo.py` is the outline. `STEPW` and `STEPH` set the depth and the height of the steps. `oz(p)` in `outside.py` gives the ground height at any point, and `oput` uses it, so things you place in the garden land on its floor. The steps you see are only shapes. You walk on an invisible ramp, because the player cannot climb a sharp step of 0.16 m.

`BEDL`, `BEDR` and `BEDP` hold the beds, and `KINDL` and `KINDR` say what grows in them. The satellite picture fits the plan when you match the 20 jets.

A water channel 4 m wide runs down the middle, with small fountains about every 4 m. `RILL` and `RILLW` in `geo.py` set its middle line and its width. The owner gave the width. The zigzag path covers it at four places, and `RILLS` holds the five pieces of water in between. The dark line on the satellite picture is its east edge. The owner said it holds water and has small fountains. Their number, height and spacing are a guess. You can wade through it, or cross on the zigzag path.

Garden and terrace pieces take their random numbers from their own generators. Do the same when you add more, or every tree after them changes.

To compare with the owner's garden photo, stand at `-6.1,-53.9,2.3,28.8,-3.4`.

## Open questions

* `sound.js` only knows the big fountains by the name `jet`. The small ones in the garden are `o_jet` and stay silent until the main building agent adds that name.

* The right window box looks green in K01 and pale pink in the tour video. The model uses green.
* `video_day_05m01s` probably shows the 1337 building, but nothing in the frame proves it.
* How high the jets really go, and which kind of round tree stands in front of the buildings.
* Nobody has tested the frame rate of the new outside on a real phone.

## How the code works

`mk.py` joins `mats.py`, `build.py`, `furn.py`, `outside.py` and `export.py` into `full.py`. So `outside.py` can use every helper from the first three.

| Helper | Use |
| --- | --- |
| `box(x0,y0,x1,y1,z0,z1,mat)` | A box. The player collides with it. Set `NOCOL=True` before and `False` after to skip collisions |
| `prism(points,z0,z1,mat)` | A flat shape pulled up between two heights |
| `seg(p,q,s0,s1,thick,z0,z1,mat,col,off)` | A slab along the line from p to q |
| `rod(p,q,r,mat)`, `lathe(x,y,profile,mat)` | Round bars and turned shapes |
| `quad(corners,'name')` | One picture from `tex` on a flat panel |
| `@tpl('name',(w,d,h))` then `put('name',x,y,z,rot)`, or `oput('name',(x,y),z,rot,size)` for a size | A piece you draw once and place many times. Use this for trees, lamps and bollards. The numbers are its collision size |

Rules that keep both sides working.

* `LV` picks the light picture. `0 Outside` is for near things (`light_site`), `0 Around` for the ground (`light_around`), `0 Town` for the other buildings (`light_town`).
* Use only `ORN` for random numbers. `RN` belongs to the furniture.
* Templates draw while `LV` is `T:name`. `@tpl` sets that for you.
* Put new materials in `mats.py`. It is a shared file, so keep the change small. Prefix new names with `o_`.
* Put new pictures in `source/tex` and prefix them with `o_`.

The sky, fog and sun live in `app2.js`, which is shared. Search for `SphereGeometry(640`, `THREE.Fog` and `const sun=`. The water shader lives in `nature.js`. The sky dome has a radius of 640 m, fog starts at 150 m and ends at 560 m, and the camera sees 720 m. The page finds the water by its material name and the fountains by the template name `jet`, so keep both names. The point where the page captures the sky light is the `out` entry in `ZONES`. Keep it in the open. Inside a tree it turns every shaded thing black. `bake.py` holds the sun and sky for the baked light. If you move the sun in one file, move it in both and tell the main agent, because every floor then needs a new bake.

## Build and test

Set up once, inside `source`. You need Python 3.13 and Node.

```bash
python3.13 -m venv v && v/bin/pip install -r requirements.txt && npm ci
```

Build the model and the page into `source/out`, which git ignores.

```bash
bash pack2.sh
```

The build takes about half a minute. It prints a warning when a light picture no longer fits its shapes. After you change the shape of anything that does not move, bake the outside again. This takes about 6 minutes on 4 cores.

```bash
ATLAS="site around town" bash pack2.sh --bake 48
```

If the warning names `0`, `1`, `2`, `3` or `arcade`, you changed the main building. Undo that.

A new building, big tree or louvre also changes how much light enters the main building. You do not rebake those floors. Tell the main agent, who does it after a merge.

Run the walking tests. All routes must say ok.

```bash
node test2.js none
```

Walk round the outside, jump, get into the water and out again, and try to get into the neighbours and off the site.

```bash
node test_out.js
```

Test the controls at computer and phone size.

```bash
node ui2.js
```

Take a picture from any spot. The numbers are x, y, eye height, heading and pitch. The picture lands in `out/s_front.png`.

```bash
node shot.js front=14,-46,7,-10,2
```

Compare `21.5,-59,1.7,0,6` with K01, `46,-36,1.7,122,9` with K04 and `46.5,-26.5,1.7,100,6` with K06. The tests need Playwright with Chromium.

## Size budget

Cloudflare refuses a file over 25 MiB. The page is about 14 MiB with the whole outside in it. The model sits zipped inside the page and the browser unzips it, which needs a browser from 2023 or newer. `pack2.sh` prints what is left after every build. Both agents share that room.
