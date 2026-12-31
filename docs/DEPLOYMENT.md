# Deployment, Infrastructure & Analytics

This document covers the Cloudflare Pages and Workers setup, WebRTC TURN relay configuration for voice chat, manual deployments, rollbacks, and PostHog analytics.

---

## Multiplayer Server Architecture

`source/server.js` runs as a standalone Cloudflare Worker (`1337-campus-rooms`, configured in `rooms/wrangler.jsonc`) backed by Durable Objects. Because a Cloudflare Pages site cannot hold stateful rooms directly, `functions/ws.js` proxies visitor WebSocket connections to the Worker.

The server relays visitor positions, door states, elevator floor, vehicle states, chess, pool and babyfoot games, the buttons of a PlayStation game to the other player and to whoever watches in that playground, which YouTube video plays in a playground, and WebRTC signaling for voice. It stores the elevator floor, the vehicle positions, and the wallets. The wallets lie in the Cloudflare D1 database `1337-wallets`, those of staging in `1337-wallets-staging`, and those of all test links in `1337-wallets-test`. The table holds a hash of the browser's secret, the balance, how far the tasks are, and the login if the visitor typed one. The server creates and updates the table by itself. It runs on Cloudflare's free plan up to the daily Durable Objects limit—see [Cloudflare Durable Objects pricing](https://developers.cloudflare.com/durable-objects/platform/pricing). If the server is unreachable, the walkthrough still works in single-player mode.

---

## Voice and Cloudflare TURN

Voice chat connects browsers directly via WebRTC, but some school, office, and mobile networks block peer-to-peer UDP connections (visitors see each other but hear nothing).

To enable a TURN relay, create a TURN key in the Cloudflare dashboard under **Realtime**, then store both secrets from the repository root:

```bash
npx wrangler secret put TURN_KEY_ID -c rooms/wrangler.jsonc
npx wrangler secret put TURN_KEY_TOKEN -c rooms/wrangler.jsonc
```

---

## Deploying to Cloudflare

### Automated CI/CD (GitHub Actions)

`.github/workflows/deploy.yml` deploys the rooms Worker first and then uploads the `site/` folder using Wrangler:

- **Pull requests**: every PR receives a dedicated preview URL (e.g., `https://pr-4.1337-campus.pages.dev`), posted as a PR comment and updated on each commit.
- **Pushes and merges to `staging`**: automatically deploy to `https://staging.1337-campus.benkhattab.com`, which has its own rooms and wallets.
- **Merges to `main`**: automatically deploy live to `https://1337-campus.benkhattab.com` without a second approval.
- **Fork PRs**: do not receive a preview link because they cannot access repository secrets. They can be tested on staging after they are merged into it.

#### Release flow

1. Open pull requests against `staging`, not `main`.
2. Merge them into `staging` and test at `https://staging.1337-campus.benkhattab.com`.
3. When staging works, release it: open a pull request from `staging` to `main` and merge it with a merge commit. Do not squash or rebase it, or the two branches drift apart. Never delete `staging`.

After a fix that went straight to `main`, merge `main` back into `staging`.

> **Note**: The workflow uploads `site/` exactly as committed in the branch—it does not run Blender or bundle scripts. Always rebuild and commit `site/` first.

#### Required GitHub Secrets

Configure these under **Settings → Secrets and variables → Actions**:

| Secret | Value |
| --- | --- |
| `CLOUDFLARE_API_TOKEN` | Cloudflare API token with **Cloudflare Pages: Edit** and **Workers Scripts: Edit** permissions |
| `CLOUDFLARE_ACCOUNT_ID` | Account ID from the Cloudflare dashboard |
| `OPENROUTER_API_KEY` | An OpenRouter key for Jev. The workflow installs it as a Worker secret for the preview, staging and live rooms. |
| `SHARED_IPS` | The public addresses that many people share, above all the one of the school. Separate them with commas. `196.0.2.*` covers a range. Write `none` if there is no such address. |

For local chat, set `OPENROUTER_API_KEY` in the ignored `rooms/.dev.vars`. For a first manual deployment, use `npx wrangler secret put OPENROUTER_API_KEY -c rooms/wrangler.jsonc` (add `--env test` for preview rooms or `--env staging` for staging). Without the key, visitors can still walk under random names but cannot publish text.

#### Moderation costs

All rooms in a deployment share one `JevLimits` Durable Object. Each Jev request, including initial display names and renames, needs capacity in both rolling windows for both identifiers. Limits are 12 per minute and 120 per hour per browser, and 60 per minute and 600 per hour per IP. Preview, staging and production have separate counters. Pages overwrites the network header from Cloudflare’s visitor IP. The limiter stores identifier digests and timestamps, with entries older than an hour removed on the next request. It never receives chat text.

The Worker rejects obvious insults and timed-out submissions before reserving capacity. If limits are reached or the limiter is unavailable, the submission stays private. Clearing a display name is always local. Browser storage can be cleared and IPs can change, so retain a provider spending cap as well.

#### Limits per address

`functions/ws.js` asks a `Door` Durable Object, one for each address, before it opens a room. One address may open 300 lines at once and 2 more a second in all rooms together, and gets status 429 after that. It holds at most 20 of the 32 places in a room. For IPv6 the first 64 bits count as one address. Both numbers are high because a whole school shares one address. If the `Door` is unavailable, visitors still come in. The numbers stand in `source/door.js`.

A private window hides which browser it belongs to. So the same kind of device behind the same address counts as one visitor. The page sends the graphics card, the size of the screen, the system, the number of processor cores and touch points, and the server keeps only a hash of that together with the address while the visitor is there. At a school all iMacs look the same and share one address, so put that address into `SHARED_IPS`, or the students throw each other out. Without `SHARED_IPS` the live site leaves this rule out. Test links always use it. To find the address, open any page that shows your public IP on a computer of the school. After you change the secret, run the deploy again.

The setting `TEST_MOVES` switches off the check against flying. Never set it in Cloudflare.

#### Rooms Behaviour & Rollbacks

- Every merge to `main` redeploys `1337-campus-rooms`, briefly disconnecting active visitors (clients reconnect automatically).
- Staging has the Worker `1337-campus-rooms-staging`. Only pushes to `staging` deploy it.
- All PR previews share the `1337-campus-rooms-test` Worker, so the most recently deployed PR determines which server code previews run.
- **Rollback**: to roll back the static site, open `1337-campus` in Cloudflare Pages, find the earlier deployment, and choose **Rollback**. To roll back the rooms Worker as well, revert the commit in Git and merge it.

### Manual Deployment

Run all commands from the repository root after signing in once with `npx wrangler login`.

**Deploy live rooms and site (`main`)**:

```bash
npx wrangler deploy -c rooms/wrangler.jsonc --env=""
npx wrangler pages deploy --branch main
```

**Deploy an isolated test link and test rooms** (any branch name except `main` works; Wrangler prints the URL):

```bash
npx wrangler deploy -c rooms/wrangler.jsonc --env test
npx wrangler pages deploy --branch test
```

**Deploy staging by hand** (Wrangler only reads `wrangler.jsonc`, so the staging file takes its place for a moment):

```bash
npx wrangler deploy -c rooms/wrangler.jsonc --env staging
cp wrangler.staging.jsonc wrangler.jsonc
npx wrangler pages deploy --branch staging
git checkout wrangler.jsonc
```

### Domains, Access & Legal Notes

- `wrangler.jsonc` targets the Cloudflare Pages project `1337-campus`. DNS for `benkhattab.com` is hosted on Namecheap with a `CNAME` from `1337-campus` to `1337-campus.pages.dev`.
- `wrangler.staging.jsonc` targets a second Pages project, `1337-campus-staging`, with a `CNAME` from `staging.1337-campus` to `1337-campus-staging.pages.dev`. It cannot be a branch of the first project: Cloudflare only points a domain at a branch when it runs the DNS itself, and otherwise shows the live site there.
- The legacy URL `https://khouribga-3d.mouser1269.workers.dev` is served by the Worker in `redirect/` and only redirects to the current domain—never deploy the site to it.
- The live site is open to anyone with the link. `site/_headers` asks search engines not to index it, which is not access control; place **Cloudflare Access** in front of the project if you need authentication.
- Campus murals are based on photos of other artists' work. Obtain permission from the artists or the school before sharing the link widely.

---

## Visits & Crash Reporting (PostHog)

`source/posthog.js` sends page views, crashes, and custom gameplay events to PostHog. It sets no cookies and stores nothing on the visitor's computer (returning visitors count as new). Session replay is disabled because it cannot capture the WebGL canvas, and spurious `Java object is gone` errors injected by Facebook/Instagram in-app browsers are filtered out.

### Enabling PostHog

Set `KEY` (your public `phc_...` project token) and `HOST` (your project's region) at the top of `source/posthog.js`, then rebuild the page (`bash pack2.sh --page`). The token is public and write-only. Without a token, or on `file://` / `localhost`, nothing is sent.

### Tracked Events

| Event | When | Details |
| --- | --- | --- |
| `campus_loaded` | Loading screen finishes | Seconds (`download`, `prepare`, `drawing`, `background`), touch screen, graphics card |
| `loading_slow` | Loading screen still visible after 20 s | Step, seconds, background time, touch screen |
| `loading_left` | Visitor leaves or hides the tab while loading | Step, seconds, background time, touch screen |
| `walk_started` | First click on Start walking | Touch screen |
| `level_reached` | First time reaching each level | Level |
| `elevator_ridden` | First elevator ride | |
| `pool_entered` | First time entering the water | |
| `item_bought` | Vending machine purchase | Product, price in DH, `eat`, `drink`, or `coffee` |
| `computer_opened` | Sitting down at an iMac | |
| `computer_login` | Logging into an iMac as `guest` | |
| `playstation_played` | A round on a PlayStation begins | Game, `two` when somebody else plays too |
| `youtube_played` | Somebody pays for ten minutes of YouTube on a PlayStation | |
| `vehicle_driven` | First time driving each vehicle type | Vehicle |
| `vehicle_shared` | First time riding along with somebody in each vehicle type | Vehicle |
| `voice_on` | Turning the microphone on | |
| `frame_rate` | After 30 seconds of walking | FPS, sharpness, reflections |
| `graphics_lost` | Browser drops the WebGL context | Seconds, step (`pictures` or `walking`), page hidden, loss count |
| `graphics_back` | WebGL context restored | Recovery seconds, loss count |
