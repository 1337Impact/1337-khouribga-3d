#!/usr/bin/env node
// Smart, change-aware, parallel test runner for 1337 Khouribga in 3D.
// Run from source/:
//   node test.mjs                # change-aware: builds only what's needed + unit + affected sim/browser/net tests
//   node test.mjs --unit         # instant Node-only unit tests (~0.5-1s, no build, no browser)
//   node test.mjs --fast         # all unit + headless 3D physics/guide/drive/cats sims (~7s, no browser, no Wrangler)
//   node test.mjs --all          # full pre-merge suite, parallelized with shared Wrangler & LPT scheduling
//   node test.mjs --shard=1/3    # run deterministic weighted shard K of N (for parallel CI)
//   node test.mjs --shots        # also capture debug PNG screenshots (sets SHOTS=1)
//   node test.mjs --full-build   # force full pack2.sh (Blender + level-9 gzip)
//   node test.mjs --no-build     # skip pack2.sh
//   node test.mjs --jobs=4       # max concurrent browser/test workers
//   node test.mjs --base=main    # git ref to diff against (auto-detects main / origin/main)
//   node test.mjs --dry-run      # print plan without running
//   node test.mjs --verbose      # print full output of passing tasks too
//   node test.mjs <targets...>   # run specific features or task ids (e.g. `node test.mjs chat cats net:pet`)

import {spawn, execFileSync} from 'node:child_process';
import {existsSync, mkdirSync, rmSync, writeFileSync} from 'node:fs';
import net from 'node:net';
import {cpus} from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const SOURCE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(SOURCE, '..');
const PY = process.env.PY || (existsSync(path.join(SOURCE, 'v/bin/python')) ? 'v/bin/python' : 'python3');

const NET_WEIGHTS = {
  chess: 115, play: 95, ps: 95, look: 88, go: 75, shake: 69, drive: 67, lift: 66, fight: 65,
  sit: 59, money: 47, pet: 46, voice: 36, chat: 32, menu: 32, radius: 30,
  staff: 28, meet: 27,
};
const NET_PARTS = Object.keys(NET_WEIGHTS);

// Default runnable test tasks (included in --all).
const TASKS = {
  // Instant Node-only unit tests (no build, no browser)
  'unit:wallet':  {cmd: ['node', 'test_wallet.js'], type: 'unit', w: 1},
  'unit:bank':    {cmd: ['node', 'test_bank.mjs'], type: 'unit', w: 1},
  'unit:visitor': {cmd: ['node', 'test_visitor.mjs'], type: 'unit', w: 1},
  'unit:trail':   {cmd: ['node', 'test_trail.mjs'], type: 'unit', w: 1},
  'unit:lift':    {cmd: ['node', 'test_lift.mjs'], type: 'unit', w: 1},
  'unit:chat':    {cmd: ['node', 'test_chat.mjs'], type: 'unit', w: 1},
  'unit:fleet':   {cmd: ['node', 'test_fleet.mjs'], type: 'unit', w: 1},
  'unit:shake':   {cmd: ['node', 'test_shake.mjs'], type: 'unit', w: 1},
  'unit:pet':     {cmd: ['node', 'test_pet.mjs'], type: 'unit', w: 1},
  'unit:fight':   {cmd: ['node', 'test_fight.mjs'], type: 'unit', w: 1},
  'unit:rally':   {cmd: ['node', 'test_rally.mjs'], type: 'unit', w: 1},
  'unit:chess':   {cmd: ['node', 'test_chess.mjs'], type: 'unit', w: 1},
  'unit:tables':  {cmd: ['node', 'test_tables.mjs'], type: 'unit', w: 1},
  'unit:staff':   {cmd: ['node', 'test_staff.mjs'], type: 'unit', w: 1},
  'unit:ps':      {cmd: ['node', 'test_ps.mjs'], type: 'unit', w: 1},
  'unit:timeout': {cmd: ['node', 'check_chat_timeout.mjs'], type: 'unit', w: 1},
  'unit:jev':     {cmd: ['node', 'check_jev_budget.mjs'], type: 'unit', w: 1},
  'unit:logic':   {cmd: ['node', 'test_logic.mjs'], type: 'unit', w: 1},

  // Fast headless Node 3D simulation suites (real campus BVH, vehicles & cats, zero browser)
  'sim:walk':     {cmd: ['node', 'test_sim_walk.mjs'], type: 'sim', w: 4},
  'sim:guide':    {cmd: ['node', 'test_sim_guide.mjs'], type: 'sim', w: 7},
  'sim:drive':    {cmd: ['node', 'test_sim_drive.mjs'], type: 'sim', w: 7},
  'sim:cats':     {cmd: ['node', 'test_sim_cats.mjs'], type: 'sim', w: 5},

  // Python geometry check (needs out/full.glb from Blender build)
  'cats:way':     {cmd: [PY, '-I', 'cats_way.py'], type: 'py', needsFull: true, w: 15},

  // Single-page Playwright UI / WebGL tests (ordered by LPT scheduling weight)
  'lost:walk':    {cmd: ['node', 'test_lost.js', 'walk'], type: 'browser', gpu: true, w: 240},
  'lost:night':   {cmd: ['node', 'test_lost.js', 'night'], type: 'browser', gpu: true, w: 210},
  'lost:pc':      {cmd: ['node', 'test_lost.js', 'pc'], type: 'browser', gpu: true, w: 160},
  'lost:load':    {cmd: ['node', 'test_lost.js', 'load,stream,none'], type: 'browser', gpu: true, w: 95},
  'disco:ui':     {cmd: ['node', 'test_disco.js'], type: 'browser', w: 56},
  'ui:pc':        {cmd: ['node', 'ui2.js', 'pc'], type: 'browser', w: 49},
  'ui:phone':     {cmd: ['node', 'ui2.js', 'phone'], type: 'browser', w: 47},
  'ps:pc':        {cmd: ['node', 'test_ps.js', 'pc'], type: 'browser', w: 40},
  'ps:phone':     {cmd: ['node', 'test_ps.js', 'phone'], type: 'browser', w: 38},
  'mac:pc':       {cmd: ['node', 'test_mac.js', 'pc'], type: 'browser', w: 35},
  'spot':         {cmd: ['node', 'test_spot.js'], type: 'browser', w: 30},
  'npc':          {cmd: ['node', 'test_npc.js'], type: 'browser', w: 26},
  'mix':          {cmd: ['node', 'test_mix.js'], type: 'browser', w: 25},
  'vend:ui':      {cmd: ['node', 'test_vend.js'], type: 'browser', w: 23},
  'view':         {cmd: ['node', 'test_view.js'], type: 'browser', w: 22},
  'pong:ui':      {cmd: ['node', 'test_pong.js'], type: 'browser', w: 22},
  'ps:memory':    {cmd: ['node', 'test_ps.js', 'memory'], type: 'browser', w: 20},
  'watch':        {cmd: ['node', 'test_watch.js'], type: 'browser', w: 19},
  'mac:phone':    {cmd: ['node', 'test_mac.js', 'phone'], type: 'browser', w: 19},
  'drive:ui':     {cmd: ['node', 'test_drive.js', 'keys,touch'], type: 'browser', w: 18},
  'talk:pc':      {cmd: ['node', 'test_talk.js', 'pc'], type: 'browser', w: 16},
  'talk:lang':    {cmd: ['node', 'test_talk.js', 'lang'], type: 'browser', w: 13},
  'mac:memory':   {cmd: ['node', 'test_mac.js', 'memory'], type: 'browser', w: 11},
  'closet:ui':    {cmd: ['node', 'test_closet.js'], type: 'browser', w: 11},
  'voice:sim':    {cmd: ['node', 'test_voice.js'], type: 'browser', w: 11},
  'signs':        {cmd: ['node', 'test_signs.js'], type: 'browser', w: 11},
  'out':          {cmd: ['node', 'test_out.js', 'way'], type: 'browser', w: 8},
  'talk:phone':   {cmd: ['node', 'test_talk.js', 'phone'], type: 'browser', w: 6},

  // Multiplayer Playwright tests (17 share one Wrangler server via NET_URL; money uses a clean isolated D1)
  ...Object.fromEntries(NET_PARTS.map(p => [
    `net:${p}`,
    {cmd: ['node', 'test_net.js', p], type: 'net', ownServer: p === 'money', w: NET_WEIGHTS[p]},
  ])),
};

// Optional visual/legacy browser targets (invoked explicitly via target name or --shots).
const EXTRA_TASKS = {
  'walk:shots':   {cmd: ['node', 'test2.js'], type: 'browser', w: 60},
  'walk:browser': {cmd: ['node', 'test2.js', 'none'], type: 'browser', w: 45},
  'guide:browser':{cmd: ['node', 'test_guide.js'], type: 'browser', w: 50},
  'drive:browser':{cmd: ['node', 'test_drive.js'], type: 'browser', w: 60},
  'cats:browser': {cmd: ['node', 'test_cats.js'], type: 'browser', w: 45},
  'out:browser':  {cmd: ['node', 'test_out.js'], type: 'browser', w: 40},
};
const ALL_TASKS = {...TASKS, ...EXTRA_TASKS};

const UNIT_IDS = Object.keys(TASKS).filter(k => TASKS[k].type === 'unit');
const SIM_IDS = Object.keys(TASKS).filter(k => TASKS[k].type === 'sim');
const LOST_IDS = ['lost:night', 'lost:walk', 'lost:pc', 'lost:load'];
const ALL_IDS = Object.keys(TASKS);
const ALL_NET_IDS = NET_PARTS.map(p => `net:${p}`);

// Shorthand feature aliases for CLI targets (`node test.mjs walk drive chat`).
const GROUPS = {
  unit: UNIT_IDS,
  sim: SIM_IDS,
  fast: [...UNIT_IDS, ...SIM_IDS],
  walk: ['sim:walk'],
  shots: ['walk:shots'],
  guide: ['sim:guide', 'net:go'],
  out: ['sim:walk', 'out'],
  ui: ['ui:pc', 'ui:phone'],
  mac: ['mac:pc', 'mac:phone', 'mac:memory'],
  drive: ['sim:drive', 'drive:ui', 'unit:fleet', 'net:drive'],
  vend: ['vend:ui', 'unit:wallet', 'unit:logic'],
  wallet: ['unit:wallet', 'unit:bank', 'vend:ui', 'net:money'],
  disco: ['disco:ui', 'view', 'unit:logic'],
  view: ['view', 'unit:logic'],
  cats: ['cats:way', 'sim:cats', 'unit:pet', 'net:pet'],
  closet: ['closet:ui', 'net:look', 'unit:logic'],
  chat: ['unit:chat', 'unit:timeout', 'unit:jev', 'net:chat'],
  lift: ['unit:lift', 'sim:walk', 'net:lift'],
  shake: ['unit:shake', 'net:shake'],
  fight: ['unit:fight', 'net:fight', 'npc'],
  pong: ['unit:rally', 'pong:ui'],
  chess: ['unit:chess', 'net:chess'],
  play: ['unit:tables', 'net:play'],
  ps: ['unit:ps', 'ps:pc', 'ps:phone', 'ps:memory', 'net:ps'],
  pet: ['unit:pet', 'sim:cats', 'net:pet'],
  sit: ['mac:pc', 'net:sit'],
  spot: ['spot'],
  voice: ['voice:sim', 'net:voice', 'net:radius'],
  mix: ['mix', 'disco:ui', 'net:radius'],
  menu: ['ui:pc', 'ui:phone', 'net:menu'],
  lost: LOST_IDS,
  npc: ['npc'],
  signs: ['signs'],
  staff: ['unit:staff', 'talk:pc', 'talk:lang', 'talk:phone', 'net:staff'],
  watch: ['watch', 'unit:visitor'],
  net: ALL_NET_IDS,
};

// Files that never affect runtime or tests.
const IGNORED_RE = /^(README\.md|CLAUDE\.md|AGENTS\.md|agent\.md|CREDITS\.md|\.gitignore|docs\/|site\/|plan\/|model\/|\.github\/|source\/out\/)/;

// Files that require a full model/asset rebuild (not just `pack2.sh --page`).
const FULL_BUILD_RE = /^source\/(build|furn|roof|mk|parking|outside|residence|lamps|mats|export|assets|pics|o_tex|tex\d*)\.py$|^source\/squeeze\.mjs$|^source\/(tex|light|site_plan)\//;

// Ordered file -> impacted test tasks mapping. All matching rules accumulate.
const RULES = [
  // Direct edits to test scripts & helpers run those tests
  [/^source\/test2\.js$/, ['sim:walk', 'walk:browser']],
  [/^source\/test_out\.js$/, ['out', 'sim:walk']],
  [/^source\/ui2\.js$/, ['ui:pc', 'ui:phone']],
  [/^source\/test_mac\.js$/, ['mac:pc', 'mac:phone', 'mac:memory']],
  [/^source\/test_ps\.js$/, ['ps:pc', 'ps:phone', 'ps:memory']],
  [/^source\/test_spot\.js$/, ['spot']],
  [/^source\/test_drive\.js$/, ['drive:ui', 'sim:drive']],
  [/^source\/test_vend\.js$/, ['vend:ui']],
  [/^source\/test_disco\.js$/, ['disco:ui']],
  [/^source\/test_view\.js$/, ['view']],
  [/^source\/test_mix\.js$/, ['mix']],
  [/^source\/test_voice\.js$/, ['voice:sim']],
  [/^source\/test_npc\.js$/, ['npc']],
  [/^source\/test_talk\.js$/, ['talk:pc', 'talk:lang', 'talk:phone']],
  [/^source\/(test_pong|pong|rally|app2)\.js$|^source\/(page2\.html|test_rally\.mjs)$/, ['pong:ui']],
  [/^source\/test_signs\.js$/, ['signs']],
  [/^source\/test_cats\.js$/, ['sim:cats']],
  [/^source\/test_watch\.js$/, ['watch']],
  [/^source\/test_closet\.js$/, ['closet:ui']],
  [/^source\/test_lost\.js$/, LOST_IDS],
  [/^source\/test_net\.js$/, ALL_NET_IDS],
  [/^source\/test_guide\.js$/, ['sim:guide', 'net:go']],
  [/^source\/test_sim_walk\.mjs$/, ['sim:walk']],
  [/^source\/test_sim_guide\.mjs$/, ['sim:guide']],
  [/^source\/test_sim_drive\.mjs$/, ['sim:drive']],
  [/^source\/test_sim_cats\.mjs$/, ['sim:cats']],
  [/^source\/test_world\.mjs$/, SIM_IDS],
  [/^source\/test_lib\.js$/, ['out', 'signs', 'ui:pc', 'net:meet']],
  [/^source\/cats_way\.py$/, ['cats:way']],
  [/^source\/(test_(wallet|bank|visitor|trail|lift|chat|fleet|shake|pet|fight|rally|chess|tables|staff|ps|logic)|check_(chat_timeout|jev_budget|moderation))\.(m?js)$/, []], // covered by always-on unit tests
  [/^source\/(test\.mjs|perf_ci\.mjs|shot\.js)$/, []],

  // Moderation & chat timeout logic
  [/^source\/(chat_timeout|jev_budget|local_abuse|moderation)\.js$/, ['unit:timeout', 'unit:jev', 'net:chat', 'net:meet']],

  // Shared walking physics
  [/^source\/walk\.js$/, ['sim:walk', 'sim:guide', 'sim:drive', 'net:lift']],

  // Audio, NPCs, staff, signs, telemetry, PlayStation
  [/^source\/(mix|sound)\.js$/, ['mix', 'disco:ui', 'net:radius']],
  [/^source\/(npc|people)\.js$|^source\/npc\.py$/, ['npc', 'talk:pc']],
  [/^source\/(staff|talk)\.js$/, ['talk:pc', 'talk:lang', 'talk:phone', 'net:staff']],
  [/^source\/(lang|darija)\.js$|^functions\/lang\.js$/, ['unit:staff', 'talk:lang', 'talk:phone', 'npc']],
  [/^source\/signs\.js$/, ['signs', 'sim:guide']],
  [/^source\/app2\.js$/, ['spot']],
  [/^source\/(trail|posthog|sit|mac|view|chair|stroke|vend|mix)\.js$/, ['watch']],
  [/^source\/(ps|tv|gamer|chair|stance|games)\.js$|^source\/ps\//, ['ps:pc', 'ps:phone', 'ps:memory', 'net:ps']],
  [/^source\/couch\.js$/, ['ps:pc', 'net:ps']],

  // The walk to somebody
  [/^source\/guide\.js$/, ['sim:guide', 'net:go']],
  [/^source\/(app2|solid|crowd)\.js$|^source\/(build|furn|roof|parking|outside|residence)\.py$/, ['sim:guide', 'net:go']],

  // Indoor geometry & lighting
  [/^source\/(build|furn|roof|mk|parking|export|mats|assets|tex\d*)\.py$/, ['sim:walk', 'cats:way', 'sim:drive', 'mac:pc']],
  [/^source\/(bake|light)\.py$/, ['view', 'lost:night']],
  [/^source\/light\/(light|night)_(0|1|2|3|arcade|park)\./, ['sim:walk', 'lost:night']],

  // Outside geometry, lighting & textures
  [/^source\/(outside|residence|lamps|o_tex)\.py$|^source\/site_plan\//, ['sim:walk', 'out', 'sim:drive', 'view']],
  [/^source\/light\/(light|night)_(site|around|town|home|yard)\./, ['out', 'view', 'lost:night']],
  [/^source\/tex\/o_/, ['out']],
  [/^source\/tex\//, ['sim:walk', 'out']],

  // Sky, water, foliage, minimap pointer
  [/^source\/(sky|nature|way)\.js$/, ['sim:walk', 'out', 'view', 'disco:ui', ...LOST_IDS]],

  // Core app, packaging, rendering, sound, collision, map
  [/^source\/(app2|solid|map|sound|files|posthog)\.js$|^source\/(page2\.html|page\.py|pack2\.sh|pics\.py|squeeze\.mjs|package\.json|package-lock\.json)$|^source\/font\//, ['sim:walk', 'out', 'ui:pc', 'ui:phone', ...LOST_IDS, 'net:meet']],
  [/^source\/(audio\.py|audio\/)/, ['ui:pc', 'drive:ui', 'vend:ui', 'disco:ui']],
  [/^source\/glass\.js$/, ['sim:walk', 'net:lift', 'lost:pc']],
  [/^source\/menu\.js$/, ['ui:pc', 'ui:phone', 'net:menu']],

  // iMac & seating
  [/^source\/(sit|chair|mac)\.js$|^source\/mac\.css$/, ['mac:pc', 'mac:phone', 'mac:memory', 'net:sit', 'net:money']],

  // Vehicles & driving
  [/^source\/(ride|drive|engine|fleet|rides|cabin|seats)\.js$|^source\/drive\.css$|^source\/(engines|rides)\.py$|^source\/(rides|cabins)\.mjs$|^source\/lib\/rides\.bin$/, ['sim:drive', 'drive:ui', 'net:drive']],

  // Cats & petting
  [/^source\/cats\/cats\.json$/, ['cats:way', 'sim:cats', 'net:pet']],
  [/^source\/(cats|pet|stroke)\.js$|^source\/cats\.(py|mjs)$|^source\/cats\//, ['sim:cats', 'net:pet']],

  // Vending & wallet
  [/^source\/(vend|wallet|reward|rich|bank)\.js$|^source\/items\.json$/, ['vend:ui', 'mac:pc', 'net:money']],

  // Disco & local view toggles
  [/^source\/(disco|show)\.js$|^source\/disco\.py$/, ['disco:ui', 'view', 'sim:cats']],
  [/^source\/view\.js$/, ['view']],

  // Multiplayer features
  [/^source\/(chat|ping)\.js$/, ['net:chat']],
  [/^source\/voice\.js$/, ['voice:sim', 'net:voice', 'net:radius']],
  [/^source\/lift\.js$/, ['sim:walk', 'sim:drive', 'net:lift']],
  [/^source\/(chess|board|pieces)\.js$/, ['net:chess', 'net:sit']],
  [/^source\/(pool|foos|tables|play|felt|stance)\.js$/, ['net:play']],
  [/^source\/games\.js$/, ['net:play', 'net:chess', 'net:sit']],
  [/^source\/(shake|greet|hand)\.js$/, ['net:shake']],
  [/^source\/(fight|fists|brawl)\.js$/, ['net:fight', 'npc']],
  [/^source\/(closet|wear|looks|thumbs)\.js$|^source\/wear\.json$|^source\/(humans|santa|cast)\.(py|mjs)$|^source\/people\//, ['closet:ui', 'net:look']],
  [/^source\/(people|crowd)\.js$/, ['net:meet', 'net:sit', 'net:shake', 'net:pet', 'net:look', 'net:money', 'net:fight']],
  [/^source\/server\.js$|^(functions|rooms)\/|^wrangler\.jsonc$/, ALL_NET_IDS],
];

function git(args) {
  try {
    return execFileSync('git', args, {cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore']}).trim();
  } catch {
    return '';
  }
}

function detectChangedFiles(baseOverride) {
  const files = new Set();
  const addLines = out => out && out.split('\n').map(s => s.trim()).filter(Boolean).forEach(f => files.add(f));

  const base = baseOverride || (git(['rev-parse', '--verify', 'origin/main']) ? 'origin/main' : git(['rev-parse', '--verify', 'main']) ? 'main' : '');
  if (base) {
    const mb = git(['merge-base', 'HEAD', base]);
    if (mb) addLines(git(['diff', '--name-only', `${mb}...HEAD`]));
  }
  addLines(git(['diff', '--cached', '--name-only']));
  addLines(git(['diff', '--name-only']));
  addLines(git(['ls-files', '--others', '--exclude-standard']));
  return [...files].sort();
}

function parseArgs(argv) {
  const opts = {
    all: false,
    unitOnly: false,
    fastOnly: false,
    shots: process.env.SHOTS === '1',
    fullBuild: false,
    noBuild: false,
    dryRun: false,
    verbose: false,
    base: '',
    shard: null,
    jobs: Math.max(2, Math.min(4, Math.floor(cpus().length / 2) || 2)),
    targets: [],
  };
  for (const a of argv) {
    if (a === '--all') opts.all = true;
    else if (a === '--unit') opts.unitOnly = true;
    else if (a === '--fast') opts.fastOnly = true;
    else if (a === '--shots') opts.shots = true;
    else if (a === '--full-build') opts.fullBuild = true;
    else if (a === '--no-build') opts.noBuild = true;
    else if (a === '--dry-run' || a === '--list') opts.dryRun = true;
    else if (a === '--verbose' || a === '-v') opts.verbose = true;
    else if (a.startsWith('--jobs=')) opts.jobs = Math.max(1, Number(a.slice(7)) || 1);
    else if (a.startsWith('--base=')) opts.base = a.slice(7);
    else if (a.startsWith('--shard=')) {
      const m = /^(\d+)\/(\d+)$/.exec(a.slice(8));
      if (!m || +m[1] < 1 || +m[2] < 1 || +m[1] > +m[2]) {
        console.error(`Invalid --shard value: ${a}. Expected --shard=K/N (1 <= K <= N).`);
        process.exit(2);
      }
      opts.shard = {k: +m[1], n: +m[2]};
    } else if (a === '-h' || a === '--help') {
      console.log(`Usage: node test.mjs [options] [features/tasks...]
  (no args)     Change-aware: build only what's needed + unit + affected sim/browser/net tests
  --unit        Instant Node-only unit tests (~0.5-1s, no build, no browser)
  --fast        All unit + pure-Node 3D simulation suites (~7s, no browser, no Wrangler)
  --all         Full pre-merge test suite (parallelized with shared Wrangler & LPT scheduling)
  --shard=K/N   Run deterministic weighted shard K of N (1 <= K <= N)
  --shots       Capture debug screenshots (SHOTS=1)
  --full-build  Force full pack2.sh (Blender + level-9 gzip)
  --no-build    Skip pack2.sh
  --jobs=N      Max parallel workers (default: ${opts.jobs})
  --base=REF    Git base ref for change detection (default: main / origin/main)
  --dry-run     Print selected build and tests without running
  --verbose     Show output of passing tests too

Features: ${Object.keys(GROUPS).join(', ')}
Tasks:    ${ALL_IDS.join(', ')}
Extra:    ${Object.keys(EXTRA_TASKS).join(', ')}`);
      process.exit(0);
    } else if (a.startsWith('-')) {
      console.error(`Unknown option: ${a}`);
      process.exit(2);
    } else {
      opts.targets.push(a);
    }
  }
  return opts;
}

// Deterministic Longest-Processing-Time bin-packing across N shards.
function shardTasks(ids, shard) {
  if (!shard || shard.n <= 1) return ids;
  const units = ids.filter(id => ALL_TASKS[id].type === 'unit');
  const heavy = ids.filter(id => ALL_TASKS[id].type !== 'unit');
  heavy.sort((a, b) => (ALL_TASKS[b].w || 10) - (ALL_TASKS[a].w || 10) || a.localeCompare(b));
  const bins = Array.from({length: shard.n}, () => ({load: 0, items: []}));
  for (const id of heavy) {
    bins.sort((a, b) => a.load - b.load);
    bins[0].items.push(id);
    bins[0].load += ALL_TASKS[id].w || 10;
  }
  // Shard 1 also runs the instant unit tests; other shards focus on heavy tasks.
  return shard.k === 1 ? [...units, ...bins[0].items] : bins[shard.k - 1].items;
}

function selectPlan(opts) {
  const selected = new Set(UNIT_IDS);
  let changed = [];
  let needsFullBuild = opts.fullBuild;
  let reason = '';

  if (opts.unitOnly) {
    return {selected: [...UNIT_IDS], skipped: [], changed, build: 'none', reason: '--unit'};
  }

  if (opts.fastOnly) {
    SIM_IDS.forEach(id => selected.add(id));
    changed = detectChangedFiles(opts.base);
    const hasSite = existsSync(path.join(SOURCE, 'out/site/index.html')) || existsSync(path.join(ROOT, 'site/index.html'));
    const build = !opts.noBuild && (opts.fullBuild || !hasSite || changed.some(f => FULL_BUILD_RE.test(f))) ? 'full' : 'none';
    return {selected: [...selected], skipped: [], changed, build, reason: '--fast'};
  }

  if (opts.all) {
    ALL_IDS.forEach(id => selected.add(id));
    if (opts.shots) selected.add('walk:shots');
    changed = detectChangedFiles(opts.base);
    if (changed.some(f => FULL_BUILD_RE.test(f))) needsFullBuild = true;
    reason = '--all';
  } else if (opts.targets.length) {
    selected.clear();
    for (const t of opts.targets) {
      if (ALL_TASKS[t]) selected.add(t);
      else if (GROUPS[t]) GROUPS[t].forEach(id => selected.add(id));
      else {
        console.error(`Unknown target "${t}". Use --help to see features and tasks.`);
        process.exit(2);
      }
    }
    reason = `targets: ${opts.targets.join(', ')}`;
  } else {
    changed = detectChangedFiles(opts.base);
    const relevant = changed.filter(f => !IGNORED_RE.test(f));
    let unmatched = false;
    for (const f of relevant) {
      if (FULL_BUILD_RE.test(f)) needsFullBuild = true;
      let hit = false;
      for (const [re, ids] of RULES) {
        if (re.test(f)) {
          ids.forEach(id => selected.add(id));
          hit = true;
        }
      }
      if (!hit && f.startsWith('source/')) unmatched = true;
    }
    if (unmatched) {
      ALL_IDS.forEach(id => selected.add(id));
      reason = 'change-aware (unmapped file in source/ -> full suite)';
    } else {
      reason = relevant.length
        ? `change-aware (${relevant.length} file${relevant.length === 1 ? '' : 's'})`
        : 'change-aware (no code changes -> unit tests only)';
    }
  }

  const hasFullGlb = existsSync(path.join(SOURCE, 'out/full.glb'));
  const hasCachedModel = ['out/shell.glb', 'out/pics.json', 'out/full_layout.json', 'out/halves.json'].every(f => existsSync(path.join(SOURCE, f)))
    || existsSync(path.join(ROOT, 'site/index.html'));

  // Skip Blender-only cats:way when out/full.glb is absent and no model files changed (e.g. JS-only clone/CI).
  const skipped = [];
  if (selected.has('cats:way') && !hasFullGlb && !needsFullBuild && !opts.targets.includes('cats:way')) {
    selected.delete('cats:way');
    skipped.push('cats:way (no source/out/full.glb; run full Blender build when editing geometry/cats.json)');
  }

  let list = [...selected];
  if (opts.shard) {
    list = shardTasks(list, opts.shard);
    reason += ` [shard ${opts.shard.k}/${opts.shard.n}]`;
  }

  const needsBrowserOrNet = list.some(id => ALL_TASKS[id].type === 'browser' || ALL_TASKS[id].type === 'net');
  const needsGlb = list.some(id => ALL_TASKS[id].needsFull);

  let build = 'none';
  if (!opts.noBuild && (needsBrowserOrNet || needsGlb || needsFullBuild)) {
    if (needsFullBuild || !hasCachedModel || (needsGlb && !hasFullGlb)) build = 'full';
    else if (needsBrowserOrNet) build = 'page';
  }

  return {selected: list, skipped, changed, build, reason};
}

function findWrangler() {
  if (process.env.WRANGLER) return [process.env.WRANGLER];
  for (const p of [
    path.join(SOURCE, 'node_modules/.bin/wrangler'),
    '/tmp/test_tools/node_modules/.bin/wrangler',
  ]) {
    if (existsSync(p)) return [p];
  }
  return ['npx', 'wrangler'];
}

function getFreePort() {
  return new Promise((resolve, reject) => {
    const s = net.createServer();
    s.listen(0, '127.0.0.1', () => {
      const {port} = s.address();
      s.close(() => resolve(port));
    });
    s.on('error', reject);
  });
}

async function startSharedWrangler() {
  const port = await getFreePort();
  const inspPort = await getFreePort();
  const baseUrl = `http://localhost:${port}`;
  const persistRel = `source/out/net_shared_${port}`;
  rmSync(path.join(ROOT, persistRel), {recursive: true, force: true});

  let roomsCfg = 'rooms/wrangler.jsonc';
  if (!process.env.OPENROUTER_API_KEY) {
    mkdirSync(path.join(SOURCE, 'out'), {recursive: true});
    const cfg = {
      name: '1337-campus-rooms',
      main: '../server.js',
      compatibility_date: '2026-01-01',
      workers_dev: false,
      vars: {TEST_MODERATION: 'local'},
      durable_objects: {bindings: [{name: 'CAMPUS', class_name: 'Campus'}, {name: 'JEV_LIMITS', class_name: 'JevLimits'}]},
      migrations: [{tag: 'v1', new_sqlite_classes: ['Campus']}, {tag: 'v2', new_sqlite_classes: ['JevLimits']}],
      d1_databases: [{binding: 'DB', database_name: '1337-wallets', database_id: 'd2cdc64d-89be-4ace-b215-cacc75457749'}],
    };
    writeFileSync(path.join(SOURCE, 'out/rooms_test.json'), JSON.stringify(cfg));
    roomsCfg = 'source/out/rooms_test.json';
  }

  const [wbin, ...wargs] = findWrangler();
  const srv = spawn(wbin, [
    ...wargs, 'pages', 'dev', 'source/out/site',
    '--port', String(port), '--inspector-port', String(inspPort),
    '-c', 'wrangler.jsonc', '-c', roomsCfg, '--persist-to', persistRel,
  ], {
    cwd: ROOT,
    env: {...process.env, CI: '1', WRANGLER_SEND_METRICS: 'false', CLOUDFLARE_CF_FETCH_ENABLED: 'false'},
    detached: true,
    stdio: ['ignore', 'pipe', 'pipe'],
  });

  let log = '';
  srv.stdout.on('data', d => { log += d; });
  srv.stderr.on('data', d => { log += d; });

  const stop = () => {
    try { process.kill(-srv.pid, 'SIGTERM'); } catch {}
    rmSync(path.join(ROOT, persistRel), {recursive: true, force: true});
  };

  for (let i = 0; i < 120; i++) {
    if (await fetch(baseUrl).then(r => r.ok, () => false)) {
      return {url: baseUrl, stop};
    }
    await new Promise(r => setTimeout(r, 250));
    if (srv.exitCode !== null) {
      stop();
      throw new Error(`Shared wrangler exited (${srv.exitCode}):\n${log}`);
    }
  }
  stop();
  throw new Error(`Shared wrangler did not become ready on ${baseUrl}:\n${log}`);
}

function runProcess(cmd, extraEnv = {}, streamLive = false) {
  return new Promise(resolve => {
    const t0 = Date.now();
    const child = spawn(cmd[0], cmd.slice(1), {
      cwd: SOURCE,
      env: {...process.env, ...extraEnv},
      stdio: streamLive ? 'inherit' : ['ignore', 'pipe', 'pipe'],
    });
    let out = '';
    if (!streamLive) {
      child.stdout.on('data', d => { out += d; });
      child.stderr.on('data', d => { out += d; });
    }
    child.on('error', err => resolve({code: 1, ms: Date.now() - t0, out: out + '\n' + err.message}));
    child.on('close', code => resolve({code: code ?? 1, ms: Date.now() - t0, out}));
  });
}

async function runPool(ids, limit, runOne, isGpu = () => false) {
  const queue = [...ids];
  const results = [];
  let gpuRunning = 0;
  const pickNext = () => {
    for (let i = 0; i < queue.length; i++) {
      if (!isGpu(queue[i]) || gpuRunning === 0) return queue.splice(i, 1)[0];
    }
    return null;
  };
  let running = 0;
  return new Promise(resolve => {
    const pump = () => {
      while (running < limit) {
        const id = pickNext();
        if (!id) break;
        const gpu = isGpu(id);
        running++;
        if (gpu) gpuRunning++;
        runOne(id).then(res => {
          results.push(res);
          running--;
          if (gpu) gpuRunning--;
          if (!queue.length && running === 0) resolve(results);
          else pump();
        });
      }
      if (!queue.length && running === 0) resolve(results);
    };
    pump();
  });
}

const fmt = ms => `${(ms / 1000).toFixed(1)}s`;

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const plan = selectPlan(opts);
  const totalStart = Date.now();

  console.log(`Test plan (${plan.reason}):`);
  if (plan.changed.length) {
    const shown = plan.changed.slice(0, 12);
    console.log(`  changed: ${shown.join(', ')}${plan.changed.length > shown.length ? ` (+${plan.changed.length - shown.length} more)` : ''}`);
  }
  const useFastGzip = !opts.fullBuild && !opts.all;
  const skipWalk2 = !opts.shots && !opts.fullBuild;
  const buildFlags = [useFastGzip ? 'FAST=1' : '', skipWalk2 ? 'NO_WALK2=1' : ''].filter(Boolean).join(' ');
  const buildLabel = plan.build === 'none'
    ? 'skip'
    : plan.build === 'page'
      ? `${buildFlags ? buildFlags + ' ' : ''}bash pack2.sh --page`
      : `${buildFlags ? buildFlags + ' ' : ''}bash pack2.sh`;
  console.log(`  build:   ${buildLabel}`);
  console.log(`  tasks:   ${plan.selected.length} (${plan.selected.join(', ')})`);
  if (plan.skipped.length) console.log(`  skipped: ${plan.skipped.join('; ')}`);
  console.log(`  workers: ${opts.jobs}${opts.shots ? '  SHOTS=1' : ''}`);

  if (opts.dryRun) return;

  const units = plan.selected.filter(id => ALL_TASKS[id].type === 'unit');
  const sims = plan.selected.filter(id => ALL_TASKS[id].type === 'sim');
  const heavy = plan.selected
    .filter(id => ALL_TASKS[id].type !== 'unit' && ALL_TASKS[id].type !== 'sim')
    .sort((a, b) => (ALL_TASKS[b].w || 10) - (ALL_TASKS[a].w || 10));

  const failed = [];
  const timings = [];

  const recordRun = async (id, extraEnv = {}) => {
    const t = ALL_TASKS[id];
    const r = await runProcess(t.cmd, {...extraEnv, ...t.env});
    const ok = r.code === 0 && !/(^|\n)FAIL\s/.test(r.out);
    timings.push({id, ms: r.ms, ok});
    console.log(`  ${ok ? 'PASS' : 'FAIL'}  ${id.padEnd(14)} ${fmt(r.ms)}`);
    if (!ok || opts.verbose) process.stdout.write(r.out.replace(/^/gm, '        '));
    if (!ok) failed.push({id, out: r.out});
    return ok;
  };

  // 1. Run instant unit tests first (fast fail before any build/browser work)
  if (units.length) {
    console.log(`\nRunning ${units.length} unit test${units.length === 1 ? '' : 's'}...`);
    const unitResults = await runPool(units, Math.max(opts.jobs, 6), id => recordRun(id));
    if (unitResults.some(ok => !ok) && !sims.length && !heavy.length) {
      console.error(`\n${failed.length} failed in ${fmt(Date.now() - totalStart)}.`);
      process.exit(1);
    }
  }

  // 2. Build if needed (pack2.sh --page takes ~0.5s with content-hashed gzip cache)
  if (plan.build !== 'none') {
    console.log(`\nBuilding (${buildLabel})...`);
    const env = {};
    if (useFastGzip) env.FAST = '1';
    if (skipWalk2) env.NO_WALK2 = '1';
    const cmd = plan.build === 'page' ? ['bash', 'pack2.sh', '--page'] : ['bash', 'pack2.sh'];
    const r = await runProcess(cmd, env, true);
    if (r.code !== 0) {
      console.error(`\nBuild failed after ${fmt(r.ms)}.`);
      process.exit(r.code);
    }
    console.log(`Build ok in ${fmt(r.ms)}.`);
  }

  // 3. Run pure-Node 3D simulations in parallel (~5-7s wall clock)
  if (sims.length) {
    console.log(`\nRunning ${sims.length} headless 3D sim${sims.length === 1 ? '' : 's'}...`);
    await runPool(sims, Math.max(opts.jobs, 4), id => recordRun(id));
  }

  // 4. Run browser + multiplayer + geometry tests in parallel (LPT-ordered, with 1 shared Wrangler server)
  let sharedNet = null;
  if (heavy.length) {
    const needsSharedWrangler = !process.env.NET_URL && heavy.some(id => ALL_TASKS[id].type === 'net' && !ALL_TASKS[id].ownServer);
    if (needsSharedWrangler) {
      const tW = Date.now();
      sharedNet = await startSharedWrangler();
      const cleanup = () => { sharedNet?.stop(); sharedNet = null; };
      process.once('SIGINT', () => { cleanup(); process.exit(130); });
      process.once('SIGTERM', () => { cleanup(); process.exit(143); });
      console.log(`\nShared Wrangler ready at ${sharedNet.url} in ${fmt(Date.now() - tW)}.`);
    }

    try {
      console.log(`\nRunning ${heavy.length} browser/multiplayer test${heavy.length === 1 ? '' : 's'} (up to ${opts.jobs} in parallel)...`);
      const baseEnv = opts.shots ? {SHOTS: '1'} : {};
      await runPool(heavy, opts.jobs, id => {
        const t = ALL_TASKS[id];
        const env = {...baseEnv};
        if (t.type === 'net' && !t.ownServer && sharedNet) env.NET_URL = sharedNet.url;
        return recordRun(id, env);
      }, id => !!ALL_TASKS[id].gpu);
    } finally {
      sharedNet?.stop();
    }
  }

  console.log(`\nDone in ${fmt(Date.now() - totalStart)}: ${plan.selected.length - failed.length}/${plan.selected.length} passed.`);
  if (timings.length > 3) {
    const slowest = [...timings].sort((a, b) => b.ms - a.ms).slice(0, 5);
    console.log(`Slowest: ${slowest.map(s => `${s.id}=${fmt(s.ms)}`).join(', ')}`);
  }
  if (failed.length) {
    console.error(`Failed: ${failed.map(f => f.id).join(', ')}`);
    process.exit(1);
  }
}

main();
