# Guide for the outside of the campus

You own everything outside the main 1337 building. That means the ground, pool, fountains, lawns, trees, lamps, sky, louvres, the tower and all other buildings. The main building's walls, windows, doors and interior belong to the other agent. Read `CLAUDE.md` for the rules you share.

Each fact below carries a mark.

* **Seen** means a photo or a video shows it.
* **Mapped** means it comes from open map data.
* **Guess** means nobody has confirmed it.

## The site

1337 Khouribga is one building of the Mail Central project by the architect Saâd Benkirane. It stands in the Mine Verte district, on an old mining site at the south east edge of Khouribga. The architect says the plaza opens a view toward the old silo building and its row of chimneys, and that the towers on the new buildings are solar chimneys that echo them.

![Map of the outside](outside_map.svg)

Solid shapes are in the model today. Dashed shapes are the neighbours from the map data. They are not built yet.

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
* The front faces roughly south, so x points roughly east. The map data puts the axis of the plaza about 12 degrees off true north. This fits photo K06, where the minaret at the far end matches a mosque south of the site. It is a deduction, not a survey.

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

The arcade floor, its pillars, the head pots, the ping pong table and the ceiling spots stay with the main building. The window boxes do too.

## What `source/outside.py` builds today

| Part | Position and size | Material | Status |
| --- | --- | --- | --- |
| Ground | Paving from (−170, −190) to (210, 170), top at z −0.02 | `plaza` | Pattern seen, extent is a guess |
| Pool | x 3 to 39, y −52 to −17. Water at z 0.28, rim 0.5 wide and 0.40 high | `water`, `stone` | Seen. Size and place are guesses |
| Fountains | 8 jets, 2.6 high | `jet` | Seen, but the real pool has about a dozen in uneven sizes |
| Lawns | Six rectangles, see the map | `lawn`, `stone` | Guess |
| Trees along the front | 10 trees at y −8.6 | `img:foli` leaves, `bark` | Seen, count is a guess |
| Palms | 8 beside the pool at x −7 and 49 | `img:fan`, `img:trunk` | Seen, places are guesses |
| Trees and palms on lawns | 22, placed at random | same | Guess |
| Bollards | Every 4 m along y −14.2 | `frame` | Seen on the street side only (K05). This row is a guess |
| Tower | x 21.0 to 23.25, 2.27 deep, z 5.9 to 25 | `brick` below z 19, `rusth` above | Seen. Height is an estimate from K01 |
| Louvres | One blade every 0.36 from z 5.55 to 16.95, 0.6 in front of the wall. They turn 3.5 m round both sides | `louver` | Seen. Spacing is an estimate |

The names `brick` and `rusth` are old. Both are rusted steel. `rusth` has the round holes.

## What the pictures show that the model does not have yet

Look in `docs/reference/outside`. Its `README.md` says what to look for in each file.

1. **Louvre colors.** Seen from below, the blades alternate between ochre, orange and brown. From across the pool they look pale. The model uses one pale color.
2. **Tower foot.** The bottom of the tower slopes back toward the wall. The neighbours' towers end the same way. The model has a flat box.
3. **Sculptures.** White loops stand under the arcade by the main door, and K01 shows more white shapes along the front. The model has none.
4. **Lamp posts.** Rust colored posts with a clear lantern and a dark cap stand on the plaza. The street side has thin steel lamps.
5. **Paving.** Brick in a herringbone pattern, with pale stone paths and thin drain channels. Rust colored in some light, grey brown in other light.
6. **Pool edge.** A dark band and a pale stone path run beside the water. The water is dark blue and the edge is low.
7. **Planting.** Fan palms with shrubs at the base, and small round trees along the front and the street.
8. **Bins and small things.** White and grey bins by the arcade pillars.

## The other buildings

**The two long neighbours.** Mapped and seen. They run along both sides of the plaza.

| Building | Size | Corners in plan metres |
| --- | --- | --- |
| Left, toward the west | About 19 by 114 m | (−20, −154), (−3, −146), (−14, −33), (−31, −40) |
| Right, toward the east | About 21 by 121 m | (44, −121), (63, −113), (75, 8), (55, 0) |

The sizes and the angle between the two come from OpenStreetMap through Overture Maps. The main building is missing from that data, so I placed the pair around it by assuming a 15 m gap in front of the building. Expect the whole pair to be off by 10 m or more. K02 shows the left neighbour close to the main building's left side, which supports the general layout. The two lawns on each side overlap these footprints, so move the lawns when you build them.

Credit `© OpenStreetMap contributors` in `CREDITS.md` if you use these footprints.

What the photos show for both buildings.

* The same style as the main building. An arcade with stone pillars, three floors above it and pale louvres in front.
* Three or four rusted towers in a row on each building, with round holes near the top.
* Window boxes in blue, green, red, orange and teal, spread unevenly over the floors.
* A plain rough stone end wall with small square windows (K04).
* A corner that bends at an angle on the street side (K05).

Their heights are a guess. Use the main building's floor heights.

**Farther away.**

| Thing | Where | Status |
| --- | --- | --- |
| Two large rusted steel tanks | Beyond the plaza | Seen, distance unknown |
| Small square tower with a wider top | Right of the tanks | Seen, distance unknown |
| Row of rust colored chimneys | Right of the square tower | Seen, distance unknown |
| Minaret | Far end of the plaza (K06) | Seen. Probably the Al Mohammadi mosque, 900 m away or more |
| Building of about 39 by 44 m | Around (−210, −25) | Mapped, use unknown |

## Open questions

* The right window box looks green in K01 and pale pink in the tour video. The model uses green.
* `video_day_05m01s` probably shows the 1337 building, but nothing in the frame proves it.
* Nobody has measured the pool. Its width should line up with the main building in K01.

## How the code works

`mk.py` joins `mats.py`, `build.py`, `furn.py`, `outside.py` and `export.py` into `full.py`. So `outside.py` can use every helper from the first three.

| Helper | Use |
| --- | --- |
| `box(x0,y0,x1,y1,z0,z1,mat)` | A box. The player collides with it. Set `NOCOL=True` before and `False` after to skip collisions |
| `prism(points,z0,z1,mat)` | A flat shape pulled up between two heights |
| `seg(p,q,s0,s1,thick,z0,z1,mat,col,off)` | A slab along the line from p to q |
| `rod(p,q,r,mat)`, `lathe(x,y,profile,mat)` | Round bars and turned shapes |
| `quad(corners,'name')` | One picture from `tex` on a flat panel |
| `@tpl('name',(w,d,h))` then `put('name',x,y,z,rot)` | A piece you draw once and place many times. Use this for trees, lamps and bollards. The numbers are its collision size |

Rules that keep both sides working.

* Keep `LV='0 Outside'` while you draw. It gives the outside its own light picture, `source/light/light_site.jpg`.
* Use only `ORN` for random numbers. `RN` belongs to the furniture.
* Templates draw while `LV` is `T:name`. `@tpl` sets that for you.
* Put new materials in `mats.py`. It is a shared file, so keep the change small. Prefix new names with `o_`.
* Put new pictures in `source/tex` and prefix them with `o_`.

The sky, fog, sun, water shader and far ground live in `app2.js`, which is shared. Search for `SphereGeometry(320`, `THREE.Fog`, `const sun=`, `waterMat` and `CircleGeometry(330`. The sky dome has a radius of 320 m, fog starts at 90 m and ends at 310 m, and the camera sees 400 m. Anything farther away must sit inside that range at a smaller size. The page finds the water by its material name and the fountains by the template name `jet`, so keep both names. `bake.py` holds the sun and sky for the baked light. If you move the sun in one file, move it in both and tell the main agent, because every floor then needs a new bake.

## Build and test

Set up once, inside `source`. You need Python 3.13 and Node.

```bash
python3.13 -m venv v && v/bin/pip install -r requirements.txt && npm ci
```

Build the model and the page into `source/out`, which git ignores.

```bash
bash pack2.sh
```

The build takes about half a minute. It prints a warning when a light picture no longer fits its shapes. After you change the shape of anything that does not move, bake the outside again. This takes about 3 minutes on 4 cores.

```bash
ATLAS=site bash pack2.sh --bake 48
```

If the warning names `0`, `1`, `2`, `3` or `arcade`, you changed the main building. Undo that.

A new building, big tree or louvre also changes how much light enters the main building. You do not rebake those floors. Tell the main agent, who does it after a merge.

Run the walking tests. All routes must say ok.

```bash
node test2.js none
```

Test the controls at computer and phone size.

```bash
node ui2.js
```

Take a picture from any spot. The numbers are x, y, eye height, heading and pitch. The picture lands in `out/s_front.png`.

```bash
node shot.js front=14,-46,7,-10,2
```

Compare that view with K01. The tests need Playwright with Chromium.

## Size budget

Cloudflare refuses a file over 25 MiB.

| | |
| --- | --- |
| Page today | 20,798,512 bytes, which is 19.8 MiB |
| Room left | 5.2 MiB |

Both agents share that room. Stay under 3 MiB for the outside unless you agree on more. `pack2.sh` prints the size after every build. Pictures cost the most, so reuse the existing stone, louvre and rust pictures for the neighbours. Draw one tower, one lamp and one window bay as templates and place them many times.

Today the page draws about 250 to 300 objects and 300 thousand triangles per view inside the building. Nobody has measured the frame rate on a real phone.
