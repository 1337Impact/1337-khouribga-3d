# 1337 Khouribga in 3D — Agent Instructions

A first-person walkthrough of the 1337 campus in Khouribga. Python/Blender scripts (`source/*.py`) and bundled Three.js modules (`source/*.js`) build a Blender model and one web page deployed directly from `site/` on Cloudflare Pages. See [`docs/DEVELOPMENT.md`](docs/DEVELOPMENT.md) for how to build it, [`docs/OUTSIDE.md`](docs/OUTSIDE.md) for the outside guide, and [`docs/PERFORMANCE.md`](docs/PERFORMANCE.md) for measured performance baselines and optimizations.

Two agents work on this repository. One owns the main building. The other owns the outside.

## Rules for both agents

1. Edit only the files you own.
2. Make only small changes to shared files. Pull `main` before you touch them.
3. Work on your own branch and merge into `main` often.
4. Only the main building agent commits `site` and `model/1337_khouribga.blend`. The outside agent builds its own previews in `source/out`, which stays out of git.
5. Nobody changes the origin, the axes or the scale.
6. A merge into `main` goes live by itself. Every pull request gets a test link first, so test there before you merge.

## Who owns what

**Main building agent.** The main building's walls, windows, doors and everything inside.

* `source/build.py`, `source/furn.py`, `source/roof.py`, `source/mk.py`, `source/parking.py`
* `source/ride.js`, `source/drive.js`, `source/drive.css`, `source/engine.js`, `source/engines.py`, `source/rides.py`, `source/rides.mjs`, `source/rides.js`, `source/test_drive.js`, `source/test_sim_drive.mjs`, `source/fleet.js`, `source/seats.js`, `source/cabin.js`, `source/cabins.mjs`, `source/test_fleet.mjs`
* `source/assets.py`, `source/lib`, `source/tex.py`, `source/tex2.py`, `source/tex3.py`, `source/tex4.py`, `source/tex5.py`, `source/tex6.py`
* `source/light`, except the files of `site`, `around`, `town`, `home` and `yard`
* `source/test2.js`, `source/test_sim_walk.mjs`, `source/test_spot.js`, `source/ui2.js`, `source/shot.js`, `source/sound.js`, `source/mix.js`, `source/test_mix.js`, `source/map.js`, `source/solid.js`, `source/vend.js`, `source/items.json`, `source/test_vend.js`, `source/wallet.js`, `source/bank.js`, `source/reward.js`, `source/rich.js`, `source/test_wallet.js`, `source/test_bank.mjs`, `source/test_lost.js`
* `source/menu.js`, `source/font`
* `source/disco.js`, `source/show.js`, `source/disco.py`, `source/test_disco.js`, `source/view.js`, `source/test_view.js`
* `source/sit.js`, `source/chair.js`, `source/mac.js`, `source/mac.css`, `source/test_mac.js`
* `source/audio.py`, `source/audio`
* The cats: `source/cats.py`, `source/cats.mjs`, `source/cats.js`, `source/cats_way.py`, `source/cats`, `source/test_cats.js`, `source/test_sim_cats.mjs`, `source/pet.js`, `source/stroke.js`, `source/test_pet.mjs`
* The other visitors: `source/crowd.js`, `source/chat.js`, `source/ping.js`, `source/shake.js`, `source/greet.js`, `source/hand.js`, `source/test_shake.mjs`, `source/fight.js`, `source/fists.js`, `source/brawl.js`, `source/test_fight.mjs`, `source/people.js`, `source/voice.js`, `source/test_voice.js`, `source/lift.js`, `source/looks.js`, `source/wear.js`, `source/wear.json`, `source/closet.js`, `source/glass.js`, `source/thumbs.js`, `source/server.js`, `source/guide.js`, `source/test_guide.js`, `source/test_sim_guide.mjs`, `source/humans.py`, `source/humans.mjs`, `source/santa.py`, `source/cast.py`, `source/people`, `source/test_net.js`, `source/test_chat.mjs`, `source/npc.js`, `source/npc.py`, `source/test_npc.js`, `source/signs.js`, `source/test_signs.js`, `source/staff.js`, `source/talk.js`, `source/lang.js`, `source/darija.js`, `source/test_staff.mjs`, `source/test_talk.js`
* Chess: `source/chess.js`, `source/board.js`, `source/pieces.js`, `source/test_chess.mjs`
* Pool and table football: `source/pool.js`, `source/foos.js`, `source/tables.js`, `source/play.js`, `source/felt.js`, `source/stance.js`, `source/test_tables.mjs`, and `source/games.js`, which puts them next to chess
* The PlayStations: `source/ps.js`, `source/gamer.js`, `source/tv.js`, `source/couch.js`, `source/ps`, `source/test_ps.js`, `source/test_ps.mjs`
* `site`, `model`, `plan`, `README.md`, `wrangler.jsonc`, `redirect`, `functions`, `rooms`, `.github`

**Outside agent.** The ground, pool, fountains, trees, sky, louvres, tower and all other buildings.

* `source/outside.py`, `source/residence.py`, `source/lamps.py`, `source/nature.js`, `source/way.js`, `source/sky.js`
* `source/o_tex.py`, `source/site_plan`, `source/test_out.js`
* The `light_` and `night_` files of `site`, `around`, `town`, `home` and `yard` in `source/light`
* `docs/OUTSIDE.md`, `docs/site_plan.html`, `docs/outside_map.svg`, `docs/residence_map.svg`, `docs/reference/outside`
* New pictures in `source/tex` whose names start with `o_`

**Shared.** Small changes only, after you pull `main`.

* `source/mats.py`, `source/export.py`, `source/app2.js`, `source/walk.js`, `source/page2.html`, `source/posthog.js`
* `source/bake.py`, `source/light.py`, `source/page.py`, `source/pack2.sh`, `source/pics.py`, `source/squeeze.mjs`, `source/files.js`, `source/test.mjs`, `source/test_lib.js`, `source/test_world.mjs`, `source/test_logic.mjs`, `source/perf_ci.mjs`
* `source/requirements.txt`, `source/package.json`, `source/package-lock.json`
* `CREDITS.md`, `AGENTS.md`, `CLAUDE.md`, `agent.md`, `docs/PERFORMANCE.md`, `.gitignore`

The sky, the clock and the lamps sit in `sky.js`, the fog distance and the sun that throws shadows in `app2.js`. The water, fountains, splashes, wind and moving trees sit in `nature.js`. The outside agent decides how they look, but still follows the shared file rule. To change a file the other agent owns, ask for it instead of editing it.

## Things that break easily

* The light is baked twice, `light_*` for the day and `night_*` with `NIGHT=1`. In a night picture red, green and blue mean yellow lamps, white lamps and sky, so never look at it as a colour picture.
* The page follows the time in Khouribga. The tests do too. To test another hour, set `PAGE="$PWD/out/walk2.html?time=21:00"` for `test2.js`, `test_out.js` and `test_drive.js`. `T.clock(21)` sets the hour in an open page.
* `sky.js` changes the shader pieces of three.js before any material exists. Import it early, and check it after an update of three.js.
* A visitor at noon never loads the night pictures. `due` in `app2.js` decides, and it asks an hour ahead.
* The baked light must match the shapes. `bash pack2.sh` prints a warning with the name of every part that needs a new bake. Never merge into `main` with that warning.
* Furniture uses the random generator `RN`. The outside uses `ORN`. Never mix them, or furniture moves.
* The parking uses `LV='5 Parking'`. Keep `LV` at `0 Outside`, `0 Around` or `0 Town` in `outside.py`, at `0 Home` or `0 Yard` in `residence.py` and `LV='0 Arcade'` for the arcade. The name decides which light picture a shape uses.
* `nature.js` holds the wind twice, once for the graphics card and once in JavaScript. Change both, or the sound no longer fits the trees.
* The loading drawing in `page2.html` copies positions from the model and the lens from `app2.js`. If you move the start, the front or the pools, change it there too. `/dormitory` has its own start and its own drawing in the same two files.
* On a slow computer `app2.js` first turns off the reflections, then the glass (class `plain` on the body), then the sharpness.
* No file in `site` may pass 25 MiB. `pack2.sh` prints what is left. It also prints how much a visitor needs before walking. Keep that near 1.4 MiB.
* `squeeze.mjs` sorts models into the first pack or the furniture by name. Outside models start with `o_`, `palm`, `tree` or `jet`. Anything else arrives later, and so do the parts `0 Home` and `0 Yard`. Shapes on level `5 Parking` go into a third pack, `park`.
* The tests open `out/walk2.html`. `T.ready` means you can walk, `T.full` means every picture is there.
* A phone has little graphics memory. `card.lean` in `files.js` says when to save it. Load a big picture with `files.best`, so a phone gets the half one. A phone gives the light of the day or of the night back 20 seconds after nobody needs it, see `lights` in `app2.js`. `test_lost.js` fails when a phone holds more than 330 MB.
* The browser can throw the 3D picture away at any moment. Whatever you draw into a render target yourself is empty afterwards, and a picture whose bitmap you closed cannot come back alone. Fill both again in `webglcontextrestored` in `app2.js`. Wait for `back()` before you use the graphics card outside `render`.
* Until `simple` in `app2.js` is false, the picture has no mirrors and no surroundings. That ends after the furniture arrives. New shapes go through `warm`, one after the other, so the page keeps moving. Copying a picture from a busy graphics card stops the page, so wait for `files.drained` first.
* `lift.js` runs in the page and on the server. Test both after a change.
* `cast` in `wear.json` and the list in `cast.py` hold the same characters in the same order, except Santa, who comes last and only stands in `wear.json`. After a change of a garment or a character run `humans.py`, then `node thumbs.js`. The small pictures count through `wear.json`, so a new line there without a new `thumbs.avif` shows the wrong ones.
* `santa.py` makes Santa, his beard and everything with `"made":"santa"` in `wear.json` from the files in `people`. It needs no download. After a change run `v/bin/python santa.py`, then `node thumbs.js`. A new hat needs `cap` in its file, the room inside, because `tuck` in `wear.js` pushes the hair under it.
* Browsers keep the names from `wear.json` and send them to others. Never rename an `id`. Whatever `tidy` in `looks.js` does not know, it drops, and the page and the server both use it.
* While the closet is open, `render` in `app2.js` draws `closet.js` and not the campus. Characters sit on layer 2, your own on layer 3, so the small map and the reflections never catch one.
* Other people find a door by its number in `dyn`. Everybody online needs the same version of the page, so ask people to reload after a deploy that adds or removes doors.
* `sound.js` finds the fountains, trees and palms by their template names `jet`, `tree`, `palm`, `o_tree` and `o_weep`. If you rename one, it goes silent.
* Every sound belongs to a slider in `mix.js`. Give `spot` in `sound.js` its kind as the last argument, and connect anything longer to `bus`, never to `out`, `inn`, `wet` or `master`. Without a kind it counts as `things`. Voices go to `voices`, so the sliders for the surroundings never touch them.
* Of two browsers the one with the smaller number calls. Whoever hears further than `NEAR` and has the larger number asks for that call with `want`, see `voice.js`. The server passes it on, but only between people who are near, see `rtc` in `server.js`. It reads `WIDE` from `mix.js`, so nothing in there may need a browser while it loads.
* `ping.js` alone decides whom an @ in the chat calls. A ping is plain text and every page finds its own name in it, so the server knows nothing about pings. The sound is `note` in `sound.js`. Keep it soft, `test_mix.js` measures it. Its slider `chat` sits next to the voices, so `All surroundings` never touches it.
* `glass.js` finds the mirrors by the template name `sink` and copies the place and size of the glass from `furn.py`. Change both. Only the nearest wall with mirrors is real, and only while no wall hides it. `lod` lists the furniture once for you and for the mirror.
* `vend.js` finds the machines by the names in `items.json`, `snack`, `snackc`, `coffee` and `coffeeart`, and the products by `item_`. The 3D shelves and the places you click both come from `items.json`, so never move a shelf in `furn.py` alone. The shapes of the machines in `furn.py` read their pictures from `tex/fronts.json`, which `tex5.py` writes.
* `sit.js` finds the iMacs and chairs by their template names `imac`, `office` and `bluechair`, and measures the screen from the picture `img:imac`. The camera ends exactly in front of that screen, because `mac.js` lies over it as a normal page. `test_mac.js` checks the fit.
* `chair.js` finds seats by their template names and copies their heights from `furn.py` and `outside.py` into `KINDS`. If you rename or reshape a seat, change it there too. The template faces +x.
* A sitting visitor sends two more bits in the last byte of a position, `SIT` and `DESK` in `crowd.js`. The height stays the floor. Every page finds the seat itself, so the server knows nothing about chairs. When two people sit down on one seat in the same moment, the one with the lower number keeps it.
* Never add a real login, a network call or storage to `mac.js`. It tells visitors that it never sends or saves what they type. `sit.js` counts that somebody logged in, and nothing more. The GitHub page is drawn locally. Only `sit.js` requests the public count from `/stars`, without credentials, referrer or user input.
* `shake.js` holds the rules of a handshake and runs in the page and on the server, like `lift.js`. The server keeps the offers, and `greet.js` only shows them. `people.js` bends the right arm to the point where the hands meet, and `GRIP` in `hand.js` says how the palms lie and how far each finger closes.
* `fight.js` holds the rules of punching and kicking and runs in the page and on the server, like `lift.js`. The server alone counts the hits and says who falls. The page of whoever is hit moves its own visitor, through `drift` in `fists.js`, and everybody else only plays the news. Run `node test_fight.mjs`, `node test_net.js fight` and `node test_npc.js` after a change. Nothing on the screen may invite anybody to hit somebody. The three round buttons of a phone sit in `#pads`, and a computer hears of the keys once, in `tell` in `menu.js`.
* `brawl.js` puts the lowest joint of a falling body on the ground, so its pictures need no heights. `FELL`, `LIE` and `RISE` in `fight.js` say how long each part lasts, and the thud in `punch` in `sound.js` comes after `FELL`. `LOW` in `fists.js` keeps your eyes above the height where `app2.js` would draw the floor below.
* `hand.js` finds the fingers in the shape of the skin and adds 15 bones for each hand behind the last one of `moves.json`, the right hand first. After a run of `humans.py` look at a handshake and a punch again. `HANDS` in there holds places in the list `BONES` of `humans.py`. The poses in `strike` in `brawl.js` are written for the right side, and `m` mirrors them for the left. `left` in the message of a blow says which side it is.
* Your own arm and your leg during a kick sit on layer 4, `ARM` in `people.js`. Only your eyes draw it, so keep that layer free.
* `RIM` in `build.py` is the top of the wall around the roof. The louvres in `outside.py` stop there too. After a change of it bake `arcade` and `site`. The collision wall above it is invisible and keeps people on the roof.
* The small lamps in the glass room on the roof use the material `bulb`. `bake.py` counts it as yellow light, and `export.py` leaves it out of the light pictures.
* `ride.js` finds the ground and the walls in the collision shape. A wall lower than 0.38 m does not stop a car, it drives over it. `soft` in `app2.js` reads the grip of the ground from the material names `o_soil`, `o_hearth`, `o_turf`, `lawn` and `o_gravel`.
* The loops in `audio/engine_*.mp3` lie at fixed places. `LEN`, `PAD` and the speeds stand in `engines.py` and in `engine.js`. Change both.
* `node test_drive.js view` checks that the camera stays calm after many turns with uneven frames. Keep it, it caught a real bug.
* The stop P of the elevator is number 4 in `HZ` of `lift.js`, below number 0. The server takes every stop in that list.
* `fleet.js` runs in the page and on the server, like `lift.js`. One page at a time works out a vehicle, and all others only play the news. Before you change `r` of a vehicle, ask `fleet.theirs(v)`. A hit between two vehicles goes through `fleet.touch`.
* `seats.js` says where people sit in the cars, where their eyes are and where the steering wheel stands. The camera, the bodies, the hands and `cabins.mjs` all read it. The driver sits at -x, which is the left, and whoever rides along is the mirror image.
* `cabins.mjs` finishes `lib/rides.bin` after `rides.mjs`: the steering wheel, the clear windows and the cabin of the Golf, and the dashboard of the M4. It finds pieces of the Getz and the M4 by their size, and stops when they changed.
* The server keeps `side`, who rides along in a car, beside `by`, who drives it. `drives` in `crowd.js` is true for both. Whoever rides along never moves the car: it plays the news like for everybody outside. Everybody online needs the same version of the page, so ask people to reload after a deploy that changes this.
* Your own body in a car, without head and neck, sits on layer 4 like your arm. The small light inside at night is `emissive` in the materials of the cabin and of the people, so it adds no lamp to the scene.
* Vehicles have numbers, their order in `PARKED`. Everybody online needs the same order, so ask people to reload after a deploy that changes it.
* The parked places in `drive.js` (`PARKED`) copy the bays of `parking.py`. Move both together.
* `guide.js` walks you to somebody. It searches with `floor` in `solid.js` and with the same body and step height as `step` in `app2.js` / `walk.js`. If you change how you walk or move the stairs (`STAIRS`), run `node test_sim_guide.mjs` (or `node test_guide.js`).
* Where a cat is follows from the clock of the server alone, so everybody online needs the same `cats.json`. Ask people to reload after a deploy that changes it.
* The cats walk fixed rounds and do not look for a way. After you move a wall, a door, a pool or furniture near a round in `cats/cats.json`, run `v/bin/python -I cats_way.py`. `line` in `cats.js` and `smooth` in `cats_way.py` draw the same curve. Change both.
* In disco mode the cats stop and dance. `cats.js` counts their lost time from `groove.for` in `people.js`, which `disco.js` sets. `began` in `show.js` keeps the start of the disco when the song changes, so people who join late see each cat at the same place. `BEATS` and `RAMP` in `cats.js` match `dance` in `cats.py` and the fade in `disco.js`. Change them together.
* `pet.js` holds the rules and the times of petting a cat and runs in the page and on the server, like `lift.js`. Every page works out the same place for the cat from the start of the petting, so never move a cat with news of your own. `cats.js` stops the time of that cat, as in the disco.
* The hand follows the hair of the cat through `touch` in `cats.js`. The clip `purr` in `cats.py` lasts one stroke, and `BACK` in `stroke.js` says how long the hand lies on the cat. Change them together, or the cat pushes its head up when the hand is at the tail.
* `kneel` in `people.js` works out the knee and the feet for every body. `node test_net.js pet` measures the knee, the feet and the hand. While you pet a cat your own body sits on layer 2 like everybody else, because the camera stands outside.
* `allowed` in `voice.js` alone decides who gets the microphone, on the page of the speaker. Never call `replaceTrack` anywhere but in `hand`, and never let news from another page widen `reach`. `MOST` counts every line, called, accepted or waiting. `node test_voice.js` checks both with 32 visitors.
* `chess.js` holds the rules of chess and the tables, and runs in the page and on the server, like `lift.js`. The server checks every move and both clocks, the page only shows them. Run `node test_chess.mjs` after a change.
* `board.js` finds the tables by the template name `chess` and numbers them in the order of `furn.py`. `TABLES` in `chess.js` is how many there are. Change both together, and ask people to reload after a deploy that changes it. The seat at -x is number 0 and sits behind the white pieces. The last set lies on a round table of `oterrace` in `outside.py`. If that table or its chairs move, move the set in `furn.py` too.
* `pieces.js` cuts the chess set of `furn.py` into the board and its pieces while the page loads. `S` and `TOP` in there copy the size of a square and the height of the board, and every piece has to stay inside its square. A game replaces the still set only near you.
* `pool.js`, `foos.js` and `tables.js` hold the rules of pool and table football and who plays where, and run in the page and on the server, like `lift.js`. Run `node test_tables.mjs` after a change.
* The server and every page work out a pool shot from the same numbers and must get the same result. Use only `+ - * /` and `Math.sqrt` in `step` of `pool.js`. Browsers round `Math.sin` or `Math.hypot` differently.
* `felt.js` finds the tables by the template names `billiard` and `foosball`, pool first, and numbers them in the order of `furn.py`. `POOLS` and `FOOS` in `tables.js` are how many there are. Change both together, and ask people to reload after a deploy that changes it.
* `felt.js` draws a table near you again, with pockets, goals and moving balls. It copies the sizes from `furn.py`, so the baked light still fits. If you reshape a table, change it there too.
* A football game moves on the server 30 times a second, but only while somebody plays. Whoever does nothing for a minute gives the table back, so the room can sleep. Keep that.
* `stance.js` shows how other people play: where they walk around a table and how they hold the cue or the rods. Only the page knows of it. For the server they still stand where they pressed E.
* `app2.js` and `crowd.js` reach chess, pool and football through `games.js`. `play.view` moves the camera over the table after `draw` has put it into your head.
* Nobody can punch or be punched while they hold a place at a table. `server.js` counts them as busy, like people who shake hands.
* `ps.js` finds the PlayStation screens by the template name `tvgame` and numbers them in the order of `furn.py`. `SCREENS` in `couch.js` is how many there are, and the size of the picture in `ps.js` copies `furn.py`. Change them together, and ask people to reload after a deploy that changes `couch.js` or a game.
* The games in `ps` load only when somebody presses E or stands in the playground where somebody plays, and nothing of them may stay after `close` in `ps/main.js`: no timer, no listener on the window, no picture. They come as a plain script, because a browser never forgets a module. Never import them from the main program. `node test_ps.js memory` checks it.
* The server never works out a PlayStation game. It passes on the buttons with the tick that counts, and both pages work out the same round, see `ps/run.js`. So `begin`, `step` and `bot` of a game may use only `+ - * /`, `Math.sqrt`, `Math.floor`, `Math.abs`, `Math.min`, `Math.max`, `Math.sign`, `Math.round` and `rnd`. Whatever comes after the line `the picture` only draws and may use anything. Keep the state of a round small, because `Run` copies it every second.
* The pixels of the games are painted from numbers, 320 x 180, and `once` in `ps/pix.js` keeps each one. Never put a number that keeps changing into the name of such a picture, or the memory fills up. Numbers go through `count`. Keep the characters and places our own, and never copy one from a real game.
* After you change a piece of the way in `ps/mine.js`, run `node test_ps.mjs`. It looks for a way to the flag in every level.
* Two chairs `pschair` stand before each PlayStation. `ps.js` counts them in the order of `furn.py`, for each screen the left one first, and the place that the server gives you is your chair. `chair.js` keeps them for players (`'game'`), so nobody else can sit there. If you move a screen, move its chairs too.
* While you play, your body looks at the middle of the screen (`fix` in `chair.js`), wherever your camera is. `gamer.js` puts the controller into the hands of the others. It takes its place from `rows` in `ps.js`, so the server sends nothing more for it.
* The live TVs show others what somebody plays, see `tv.js` and `ps/view.js`. Nobody sends a picture, only the buttons, and each page works out the round again. The server alone decides who gets them, with `inside` in `couch.js`: `HALL` is the outline of the playgrounds in plan metres and `FLOORS` their heights. If you move those walls, change it there too.
* The page of whoever plays alone sends its buttons only while somebody watches (`eyes`), so with nobody around it sends nothing. Whoever comes later gets the whole round so far from that page (`ask` and `log`). It comes from a stranger, so the server lets only numbers through, see `hear`.
* `draw` of a game also runs for people who only watch. Then `me` is -1, so use `who` and `wins` of `ps/pix.js` for the names. Two TVs can show the same game at once, so keep what `draw` remembers in `o.keep`, never in the file.
* `npc.js` moves the member of staff of the bocal on each page alone, the server knows nothing about him. He finds his own way on a map that he makes from the collision shape of floor 3, so a new wall or desk needs no change. `AREA` in there is the outline of the floor. Doors open for him through `npc.near`. A way over the whole floor takes longer than one frame, so `think` works it out in pieces of `THINK` milliseconds. Never run `spread` in one go outside the tests. He uses `people.js` through the hook `act`. `fists.js` hits him like everybody else, through `spot` and `hit`, but only on this page. His face is body 21, which `npc.py` makes and which does not stand in `wear.json`.
* `signs.js` draws the road signs in the browser, so they need no bake. `GOALS` holds where you land and `SIGNS` where they stand, in plan metres. The first one stands left of `START` in `app2.js`, so move both together, and keep it off the round of the kitten in `cats/cats.json`. `node test_signs.js` checks them.
* The guard at the gates and the cook in the cantine walk fixed rounds from `STAFF` in `staff.js`, which runs in the page and on the server, like `lift.js`. Where they are follows from the clock of the server alone. While somebody talks to one, that one stands still for everybody, and the server keeps the lost time in `late`. Everybody online needs the same rounds and lines, so ask people to reload after a deploy that changes them.
* A page only ever sends the name of a line in `TALK`, never words. Keep it that way, or strangers put words into their mouths. After you move a wall, a door or furniture near a round, run `node test_talk.js pc`. It checks every step.
* `darija.js` holds the same lines as `TALK` in `staff.js` and `BOCAL` in `npc.js`, with the answers in the same order. Change both together. `node test_staff.mjs` finds a missing one. Where an answer leads stands only in `staff.js`.
* The language of the staff belongs to each visitor alone, see `lang.js`. Never send it to the room. `functions/lang.js` gives back the language and nothing else, so never let it return or log a country or an address, and never let a cache keep the answer.
* `talk.js` makes the cap, the cook's hat and the apron from the shape of the body, so they do not stand in `wear.json`. It borrows the bubble and the arm poses from `npc.js`.
* Money goes through `pay` in `wallet.js`. Never read or write the key `wallet` in `localStorage` anywhere else. It holds the secret that opens the wallet, so send it only in `hello` and never show it to another visitor.
* `bank.js` holds what the tasks pay and the D1 database, and runs in the page and on the server, like `lift.js`. Only the server gives money. A page says what it does, never how much it gets. The server looks up prices by the `id` in `items.json`, so never rename one. Run `node test_bank.mjs` and `node test_net.js money` after a change.
* The number at the top waits while a card in `reward.js` is on its way. `held` in `wallet.js` is that money, and `release` lets it in. Whoever listens with `rewards` must release every sum once.
* The counter at the iMac lives in `sit.js`, because `mac.js` never talks to the network. The page says after every minute that you still work, and the clock of the server counts. The page shows only the money that the server confirmed. When the line breaks, the sitting waits in the wallet as `sit` for `GAP`, and the page takes it up again with `more`. After you stand up it repeats that until the server answers `end`. `BEAT`, `GAP` and `IDLE` in `bank.js` fit together.
* `PLACES` in `bank.js` holds the places of the tour in plan metres. If you move the cantine, a cluster, the stage, the parking or the dormitory, change it there too.
* Every task needs a check on the server that a script cannot skip, see `docs/DEVELOPMENT.md`. `till` in a wallet is the moment up to which its minutes are paid, so never pay time without it. Every message that reads the database first asks `purseOk`.
* `rich.js` shows the richest people. The server sends names, sums and a place, never the id of a wallet. Only a typed login goes into the database, never `user_` names, see `label` in `server.js`. Put a name on the page only as text.
* `disco.js` adds its light to three.js' own shader pieces (`opaque_fragment` and `lights_physical_pars_fragment`), so it reaches every standard material without a new bake. Its beats, bars and padding stand in `disco.py` too, and `HOUSE` in `show.js` is the same speed. Change all three.
* The disco light acts as if a ball hung every 12.6 m on every floor. Each point takes only its nearest ball, and every second ball is the mirror image of its neighbour, so the light has no straight cut between them. Never add up several balls for one pixel, it made a frame up to 45 percent slower. The heights in `disco()` copy the floors.
* The video on the stage lies behind the canvas, and `disco.js` cuts a hole where the screen is. `TV` in `disco.js` copies the place of the stage screen in `furn.py`. Move both together. Never seek before the player plays, or it stays stuck. A seek can hang too. Then the built-in music fills in and the song starts from its beginning, so nobody dances in silence. All songs share one player (`deck`), because a phone gives the sound to a player only after a tap. Never build a new one for each song.
* `view.js` holds the box for the time of day and the disco. `HOURS` in `sky.js` says which hour each choice shows, and `moodAt` from when to when everybody has it. Change both together. They change only what this visitor sees, so nothing of it may go to the server. What others see, like the headlights in `fleet.tell`, asks `darkForAll` and not `dark`. `sky.js` and `disco.js` each keep the choice in `own`, and `null` means the same as everybody.
* `shade(0)` in `disco.js` is daylight. It dims the sky, the haze and the light on the water through `dim` in `sky.js`. `pools` in `disco.js` says how the lamps in the fountains move with the music, and `lights` in `nature.js` shows it. Keep it to soft pulses, once a beat at most. Call it before you draw something that must not go dark, like the map, the closet or the surroundings.

## Performance Rules for Future Features

Always benchmark before and after non-trivial changes. Keep the browser at 60 fps (including integrated GPUs and mobile) and keep `pack2.sh` incremental builds fast. See [`docs/PERFORMANCE.md`](docs/PERFORMANCE.md) for baseline/after numbers and rationale.

### 1. Browser & WebGL (`source/*.js`)

1. **Protect `lod()`'s `g.want` cache**: `render()` runs `lod()` before `reflect()`, so the reflection pass reuses the main camera's uploaded `InstancedMesh` matrices. Never call `lod()` with a secondary camera inside `reflect()`, or stationary frames will thrash `InstancedMesh` buffers with hundreds of KB of `gl.bufferSubData` per frame.
2. **Zero per-frame allocations in hot loops**: Hoist temporary `THREE.Vector3`, `THREE.Matrix4`, `THREE.Plane`, `THREE.Sphere`, and typed arrays out of `render()`, `reflect()`, `draw()`, and `tick()`.
3. **Avoid $O(N \times M)$ loops on meshes, triangles, or point clouds**:
   - For fixed-radius proximity queries (garment layering, collision, interactions), build a flat typed-array spatial hash grid (`Float32Array` + `Int32Array` `head`/`next`, see `grid()` in `source/wear.js`) and cache it across passes.
   - For BVH/tree construction (`source/solid.js`), use preallocated typed arrays and $O(N)$ Hoare partitioning — never `.sort()` inside recursive splits or `Array.prototype.splice()` inside a build loop.
4. **Gate GPU simulations & particles by zone, proximity, and activity**:
   - Skip GPU ping-pong render-target passes (`nature.js`) when underground (`park`/`tunnel`/`cab`) or far from the effect (`waterBox.distanceToPoint(cam.position) >= 140`).
   - Keep an `active`/`dirty` flag on particle pools so idle systems skip per-frame JS scans.
   - Defer synchronous multi-step GPU warmups when booting far away (`/dormitory`, `AWAY`) until the visitor enters range.
5. **Frustum-cull custom shaders & `THREE.Points`**: Compute tight bounding boxes/spheres and keep `frustumCulled = true`. Hide outdoor transparent/particle meshes during indoor `reflect()` and indoor PMREM `capture()` passes, saving and restoring previous visibility.
6. **Respect mobile GPU memory (`card.lean`)**: Load large textures through `files.best`, keep first-pack download near `1.4 MiB`, keep every file in `site/` well under `25 MiB`, and keep `test_lost.js` under the `330 MB` phone memory budget.

### 2. Python Build, Bake, Validation & Audio (`source/*.py`, `source/squeeze.mjs`)

1. **Short-circuit caches before decoding or resizing**: In `pics.py` and asset builders, hash raw input bytes and check output file existence + lazy image headers (`Image.open().size`/`.mode`) + prior metadata JSON (`out/pics.json`) before calling `.convert()`, float32 dithering, or `LANCZOS` resize.
2. **Never embed discarded textures in `out/full.glb`**: `export.py` writes texture references to `extras.pic` and exports `out/full.glb` with `export_image_format='NONE'` (packing images only for `out/full.blend`). When a script (`pics.py`, `squeeze.mjs`) only needs glTF JSON metadata, read only the JSON chunk header instead of the full `.glb`.
3. **Cache deterministic Blender bakes & prefer `bmesh`**: Deduplicate and content-hash cache per-template bakes (e.g., Cycles AO in `out/ao_cache/` keyed by geometry MD5), and use in-memory `bmesh` ops instead of linking temp objects and triggering `evaluated_depsgraph_get()`.
4. **Verify lighting parity when optimizing `bake.py`**: Cull distant geometry and night lamps across the ~300 m school/residence gap and keep above-ground lamps out of `park`, but always verify baked `mean` and `p99` match baseline (keep `5 Parking` and `0 Town` visible on ground-floor school bakes). Enable Cycles adaptive sampling for production sample counts (`SPP > 16`), and guard GPU backend probing so CPU-only runs pay zero driver-init cost.
5. **Vectorize NumPy & use 5-smooth FFT lengths**:
   - Precompute static triangle AABBs once outside per-route loops, vectorize small/interior-triangle rasterization, and use block-pruned bounds for exact distance checks (`source/cats_way.py`).
   - In audio synthesis (`source/disco.py`, `source/engines.py`), use single-cycle `irfft` wavetables instead of harmonic `np.sin()` loops, contiguous slices instead of modulo fancy indexing, and pad large FFTs to 5-smooth lengths (`2^a 3^b 5^c`) to avoid Bluestein's algorithm on prime buffer sizes.

## Building, Testing & Before You Merge

Run commands inside `source/`:

```bash
# Build
bash pack2.sh          # Full rebuild (never ship `site/` built with FAST=1; never merge with rebake warnings)
bash pack2.sh --page   # Fast JS/HTML/CSS-only rebuild (~0.5 s, works without Blender)

# Instant Node unit tests only (~0.5–2 s, no build, no browser)
node test.mjs --unit

# Fast Node tier: all unit tests + headless 3D physics/guide/drive/cats sims (~7 s, no browser or Wrangler)
node test.mjs --fast

# Follow-up test run while working on a change (fast, change-aware, parallel)
node test.mjs

# Run specific features or tasks directly (see `node test.mjs --help`)
node test.mjs chat cats

# Full pre-merge verification (parallelized, shared Wrangler server, LPT scheduling)
node test.mjs --all

# Sharded parallel CI execution (e.g. 3 shards in .github/workflows/test.yml)
node test.mjs --all --shard=1/3

# Deterministic performance & asset budget check (set GPU=1 locally for hardware Vulkan)
node perf_ci.mjs ../site . /tmp/perf.json
```

* `node test.mjs` checks `git diff` against `main` (plus uncommitted edits), builds only what changed, always runs the instant Node unit tests, and runs only the affected simulation, browser, and multiplayer tests in parallel.
* Deterministic 3D physics, walking/water/elevator routes, A* pathfinding, vehicle dynamics, and cat animation suites run headlessly in pure Node against the real campus BVH and assets (`test_sim_walk.mjs`, `test_sim_guide.mjs`, `test_sim_drive.mjs`, `test_sim_cats.mjs`). Browser tests focus on live UI, audio, WebGL recovery, and multiplayer integration, using `?fast=1` non-visual mode and a shared local Wrangler server when `SHOTS!=1`.
* Debug screenshots are off by default so CPU-only VMs do not spend minutes rendering PNGs. Pass `--shots` (or `SHOTS=1` when calling an individual test script) to capture screenshots in `source/out/`. Set `LONG_NET=1` to include the 2-minute real-clock iMac payout wait in `test_net.js money` (already covered by fake-clock unit tests in `test_bank.mjs`).
* Individual test scripts still work on their own (e.g. `node test_sim_drive.mjs`, `node test_drive.js view`, `node test_net.js pet`, `node test2.js none`).
* Before merging into `main`, run `node test.mjs --all` (or at minimum `node test.mjs` after pulling `main` for small isolated changes) and make sure every task passes and `pack2.sh` prints no rebake warning.
* When updating the committed `site/` folder, make sure `out/site` was built without `FAST=1` (`bash pack2.sh` or `node test.mjs --all`).
* Pull requests touching `source/` or server files automatically run `.github/workflows/test.yml` (`--fast` + 3-way sharded `--all`), and PRs touching `site/` or `source/` run `.github/workflows/perf.yml` (`node source/perf_ci.mjs`), which checks asset size budgets, `Solid.build()`, stationary WebGL counters (`gl.bufferSubData`, draw calls, triangles), `/dormitory` boot, and console errors against the base branch.
* Never commit `source/out/`, videos, keys, or tokens.

## Reviewing & Testing Pull Requests (Cloudflare Preview Deploy)

Contributor PRs from forks do not have access to repository Cloudflare secrets, so `.github/workflows/deploy.yml` does **not** deploy a preview link for them automatically. Whenever you are asked to **review or test a PR** that does not already have an up-to-date Cloudflare preview link for its latest commit:

1. **Review the diff first**: Inspect the PR changes (`gh pr view <PR>`, `gh pr diff <PR>`) before deploying anything—never deploy unreviewed untrusted fork code (especially changes to `source/server.js`, `functions/`, `wrangler.jsonc`, or build scripts) to Cloudflare.
2. **Check out the PR & verify the built site**: Run `gh pr checkout <PR>` and record `<COMMIT>` (`git rev-parse HEAD`) and `<SHORT_SHA>` (`git rev-parse --short=7 HEAD`). Confirm `site/` matches the PR's source changes; if the PR edited `source/` without rebuilding `site/`, build into `source/out/site` without `FAST=1` (e.g. `bash pack2.sh --page` for JS/HTML/CSS-only changes, or full `bash pack2.sh` for geometry/texture changes) and pass `source/out/site` as the directory to `wrangler pages deploy`.
3. **Deploy the isolated test rooms Worker first** (`1337-campus-rooms-test`, `--env test` — **never** `--env=""` production):
   ```bash
   npx --yes wrangler@4.177.0 deploy -c rooms/wrangler.jsonc --env test --message "<COMMIT>"
   ```
   *(All PR previews share `1337-campus-rooms-test` and D1 `1337-wallets-test`, so deploying a new PR's rooms replaces the rooms code used by other open preview links.)*
4. **Deploy the Cloudflare Pages preview** using branch name `pr-<PR>` (Cloudflare maps it to `https://pr-<PR>.1337-campus.pages.dev`; **never** pass `--branch main` for a PR):
   ```bash
   npx --yes wrangler@4.177.0 pages deploy --branch "pr-<PR>" --commit-hash "<COMMIT>"
   ```
   *(Add `source/out/site` before `--branch` if deploying a freshly built preview instead of the committed `site/` folder.)*
5. **Comment the preview URL on the PR** (following the convention used in closed fork PRs such as #50, #52, and #53):
   ```bash
   gh pr comment <PR> --body "Test this pull request at https://pr-<PR>.1337-campus.pages.dev (commit <SHORT_SHA>). Deployed by hand, so new commits do not update this link."
   ```
   *(If the PR also modifies `source/server.js`, mention in the comment that the shared test rooms server now runs this branch and will be replaced by the next PR preview deploy.)*
6. **If Cloudflare credentials are unavailable** (`CLOUDFLARE_API_TOKEN` / `CLOUDFLARE_ACCOUNT_ID` or `wrangler login` missing in the current environment), explicitly tell the user and provide the exact commands above rather than silently skipping the preview deploy.
