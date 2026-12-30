# 1337 Khouribga in 3D

A multiplayer first-person 3D walkthrough of the **1337 Khouribga** campus built with Blender, Python, and Three.js—running right in your browser.

**[Explore the live campus →](https://1337-campus.benkhattab.com)**

---

## Features

- **Full Campus & Surroundings**: Explore all four floors of the 1337 building, the cantine, clusters, murals, working elevator, pool, sunken garden, student residence (`/dormitory`), and underground parking.
- **Real-Time Multiplayer & Proximity Voice**: Walk together in shared rooms (up to 32 visitors, or private rooms via `?room=name`) with P2P WebRTC proximity voice, global text chat, handshakes, and 21 customizable avatars.
- **Drivable Vehicles**: Take the elevator or ramp to the underground parking to drive 9 cars, a motorbike, and a bicycle across campus—with drifting, tyre marks, lights, horns, and shared multiplayer collisions. Sit at the wheel inside, and take somebody along on the seat beside you.
- **Interactive Campus Life**:
  - **Simulated iMacs**: Sit at any iMac (`guest` / `guest`) to use a local desktop with terminal, code editor, browser, Finder, and notes.
  - **Multiplayer 3D Chess**: Challenge another visitor at the playground and terrace chess tables with live 3D pieces and 10-minute clocks.
  - **Pool and Babyfoot**: Play 8-ball pool or table football at the real tables of the playgrounds, against another visitor or alone.
  - **PlayStation**: Four retro pixel games on the screens of the playgrounds, alone or against another visitor. Everybody in the same playground sees them live on the screen.
  - **Ping pong**: Play a first-to-seven match against the bot at the blue table under the covered walkway to the right of the main entrance.
  - **Wallet & Vending Machines**: Start with a scholarship of 1,000 DH in play money, earn more at the iMacs, at chess, and on a tour of the campus, climb the list of the richest, and buy coffee, snacks, and drinks.
  - **Campus Staff & Cats**: Talk to the security guard and cook (in Moroccan Darija or English), visit the bocal staff on floor 3, and pet 8 roaming campus cats.
- **Dynamic Sky, Weather & Disco Mode**: Real-time Khouribga day/night cycle, wind-driven trees and GPU water simulation, plus synchronized campus-wide disco events with mirror balls, dancing, and stage music.
- **Desktop, Gamepad & Mobile Support**: Progressive streaming (~1.5 MiB to start walking) with adaptive graphics and touch controls for phones.

## Quick Start

Open the [live campus](https://1337-campus.benkhattab.com), or run it locally from the repository root (opening `site/index.html` directly via `file://` does not work because assets load over HTTP):

```bash
npx wrangler pages dev -c wrangler.jsonc -c rooms/wrangler.jsonc
```

Then open the local URL printed by Wrangler.

### Handy URL Options

- `?time=21:30` (or `18:00`, `6:10`) — freeze the sky at a specific hour for yourself.
- `?room=friday` — join or create a private multiplayer room.
- `/dormitory` — start directly at the student residence.

## Basic Controls

| Action | Desktop | Mobile |
| --- | --- | --- |
| Move & look | `W A S D` / Arrows (`Shift` to run), Mouse | Round stick & drag |
| Jump | `Space` | Jump button |
| Punch & kick | `F` / `R` | Fist / kick buttons |
| Interact (doors, chairs, iMacs, cats, vehicles, staff) | `E` or Click | Tap |
| Ping pong | `E` to play, `Space` to serve, mouse or arrows to move, `Esc` to leave | Tap Play ping pong, then Serve. Slide left or right |
| Voice & text chat | `V` (toggle/hold mic), `Enter` (chat) | Mic / Chat buttons |
| Customize character & people list | `C` (character), hold `Tab` (people/login) | Shirt / People buttons |
| Audio mute & menu / mixer | `M` (mute), `Esc` (menu & sliders) | Sound / Menu buttons |
| Fly over the campus | `T` while walking (desktop only): `W A S D` / arrows fly, `Space` up, `Shift` down, mouse looks, wheel sets the speed; `T` or `Esc` lands. An observer camera: walls do not stop it (see GUIDE.md, policy note) | — |

See **[docs/GUIDE.md](docs/GUIDE.md)** for full keyboard, game controller, phone, driving, and feature instructions.

## Documentation

| Document | Description |
| --- | --- |
| [docs/GUIDE.md](docs/GUIDE.md) | Full controls, driving, multiplayer, voice, sound mixer, chess, iMacs, NPCs, cats, vending machines, disco mode, and architectural notes |
| [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md) | Repository layout, building & baking from source, script architecture, customizing features, testing, and progressive loading |
| [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) | Cloudflare Pages & Durable Objects server setup, TURN voice relay, CI/CD, manual deploys, and PostHog analytics |
| [docs/OUTSIDE.md](docs/OUTSIDE.md) | Exterior campus layout, coordinate system, and reference details |

## Contributing

Contributions are welcome! Whether you are fixing a bug, improving WebGL performance, updating campus geometry, or adding an interactive feature:

1. **Install dependencies** (requires Python 3.13 and Node.js):
   ```bash
   cd source
   python3.13 -m venv v && v/bin/pip install -r requirements.txt && npm ci
   ```
2. **Make your changes and rebuild**:
   - Browser JS/HTML/CSS changes only: `bash pack2.sh --page`
   - Furniture, textures, or color changes: `bash pack2.sh`
   - Structural geometry changes (requires re-baking lightmaps): `bash pack2.sh --bake` (and `NIGHT=1 bash pack2.sh --bake 48` for night lightmaps)
3. **Run the test suite** inside `source/`:
   ```bash
   node test.mjs          # Fast, change-aware parallel tests
   node test.mjs --unit   # Instant Node unit tests
   node test.mjs --all    # Full pre-merge verification
   ```
4. **Open a Pull Request**:
   - Rebuild and commit `site/` without `FAST=1` if your change updates the web output, and ensure `pack2.sh` prints no rebake warnings.
   - Never commit `source/out/`, videos, keys, or tokens.
   - PRs from branches in this repository automatically receive a live preview URL on Cloudflare Pages.

Before making non-trivial changes, please read **[docs/DEVELOPMENT.md](docs/DEVELOPMENT.md)** and **[CLAUDE.md](CLAUDE.md)** (file boundaries and fragile invariants).

## License

The project's original code and documentation are available under the [MIT License](LICENSE). Third-party assets, fonts, data, and libraries retain their own licenses and usage restrictions.

## Credits & Notice

3D assets come from BlendSwap (iMac, furniture, vehicles), Sketchfab (cats), MakeHuman, and the CMU Motion Capture Database—see **[CREDITS.md](CREDITS.md)** for full attribution and licenses. Several assets (including the cats and iMac models) do not permit commercial use, and campus murals are based on photos of other artists' work.
