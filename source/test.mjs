#!/usr/bin/env node
// Smart, change-aware, parallel test runner for 1337 Khouribga in 3D.
// Run from source/:
//   node test.mjs                # change-aware: builds only what's needed + unit tests + affected feature tests
//   node test.mjs --all          # full pre-merge suite, parallelized
//   node test.mjs --unit         # fast Node-only unit tests (~1-2s, no build, no browser)
//   node test.mjs --shots        # also capture debug PNG screenshots (sets SHOTS=1)
//   node test.mjs --full-build   # force full pack2.sh (Blender + level-9 gzip)
//   node test.mjs --no-build     # skip pack2.sh
//   node test.mjs --jobs=4       # max concurrent browser/test workers
//   node test.mjs --base=main    # git ref to diff against (auto-detects main / origin/main)
//   node test.mjs --dry-run      # print plan without running
//   node test.mjs --verbose      # print full output of passing tasks too
//   node test.mjs <targets...>   # run specific features or task ids (e.g. `node test.mjs chat cats net:pet`)

import {spawn, execFileSync} from 'node:child_process';
import {existsSync} from 'node:fs';
import {cpus} from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const SOURCE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(SOURCE, '..');
const PY = process.env.PY || (existsSync(path.join(SOURCE, 'v/bin/python')) ? 'v/bin/python' : 'python3');

const NET_PARTS = ['meet', 'voice', 'chat', 'lift', 'menu', 'drive', 'look', 'sit', 'shake', 'pet', 'radius', 'chess', 'fight', 'staff', 'play', 'go', 'money', 'ps', 'dj', 'tabs', 'fair', 'window', 'tune'];

// All runnable test tasks.
const TASKS = {
  // Fast Node-only unit tests (no build, no browser)
  'unit:wallet': {cmd: ['node', 'test_wallet.js'], type: 'unit'},
  'unit:bank':   {cmd: ['node', 'test_bank.mjs'], type: 'unit'},
  'unit:ban':    {cmd: ['node', 'test_ban.mjs'], type: 'unit'},
  'unit:tabs':   {cmd: ['node', 'test_tabs.mjs'], type: 'unit'},
  'unit:fair':   {cmd: ['node', 'test_fair.mjs'], type: 'unit'},
  'unit:door':   {cmd: ['node', 'test_door.mjs'], type: 'unit'},
  'unit:visitor': {cmd: ['node', 'test_visitor.mjs'], type: 'unit'},
  'unit:trail':  {cmd: ['node', 'test_trail.mjs'], type: 'unit'},
  'unit:lift':   {cmd: ['node', 'test_lift.mjs'], type: 'unit'},
  'unit:chat':   {cmd: ['node', 'test_chat.mjs'], type: 'unit'},
  'unit:fleet':  {cmd: ['node', 'test_fleet.mjs'], type: 'unit'},
  'unit:shake':  {cmd: ['node', 'test_shake.mjs'], type: 'unit'},
  'unit:pet':    {cmd: ['node', 'test_pet.mjs'], type: 'unit'},
  'unit:fight':   {cmd: ['node', 'test_fight.mjs'], type: 'unit'},
  'unit:rally':  {cmd: ['node', 'test_rally.mjs'], type: 'unit'},
  'unit:chess':  {cmd: ['node', 'test_chess.mjs'], type: 'unit'},
  'unit:tables': {cmd: ['node', 'test_tables.mjs'], type: 'unit'},
  'unit:staff':  {cmd: ['node', 'test_staff.mjs'], type: 'unit'},
  'unit:ps':     {cmd: ['node', 'test_ps.mjs'], type: 'unit'},
  'unit:tune':   {cmd: ['node', 'test_tune.mjs'], type: 'unit'},
  'unit:weather':{cmd: ['node', 'test_weather.mjs'], type: 'unit'},   // weather presets, wetness and shared-state validation

  // Python geometry check (needs out/full.glb)
  'cats:way':    {cmd: [PY, '-I', 'cats_way.py'], type: 'py', needsFull: true},

  // Single-page Playwright tests
  'walk:0':       {cmd: ['node', 'test2.js', 'none'], env: {PART: '0/3'}, type: 'browser'},
  'walk:1':       {cmd: ['node', 'test2.js', 'none'], env: {PART: '1/3'}, type: 'browser'},
  'walk:2':       {cmd: ['node', 'test2.js', 'none'], env: {PART: '2/3'}, type: 'browser'},
  'guide:0':      {cmd: ['node', 'test_guide.js'], env: {PART: '0/3'}, type: 'browser'},
  'guide:1':      {cmd: ['node', 'test_guide.js'], env: {PART: '1/3'}, type: 'browser'},
  'guide:2':      {cmd: ['node', 'test_guide.js'], env: {PART: '2/3'}, type: 'browser'},
  'dorm:phone':   {cmd: ['node', 'test_dorm.js', 'phone'], type: 'browser'},
  'out':          {cmd: ['node', 'test_out.js'], type: 'browser'},
  'dorm:walk':    {cmd: ['node', 'test_dorm.js', 'walk'], type: 'browser'},
  'dorm:rooms':   {cmd: ['node', 'test_dorm.js', 'rooms'], type: 'browser'},
  'dorm:page':    {cmd: ['node', 'test_dorm.js', 'page'], type: 'browser'},
  'dorm:retry':  {cmd: ['node', 'test_dorm.js', 'retry'], type: 'browser'},
  'ui:pc':        {cmd: ['node', 'ui2.js', 'pc'], type: 'browser'},
  'ui:phone':     {cmd: ['node', 'ui2.js', 'phone'], type: 'browser'},
  'mac:pc':       {cmd: ['node', 'test_mac.js', 'pc'], type: 'browser'},
  'mac:phone':    {cmd: ['node', 'test_mac.js', 'phone'], type: 'browser'},
  'mac:memory':   {cmd: ['node', 'test_mac.js', 'memory'], type: 'browser'},
  'ps:pc':        {cmd: ['node', 'test_ps.js', 'pc'], type: 'browser'},
  'ps:phone':     {cmd: ['node', 'test_ps.js', 'phone'], type: 'browser'},
  'ps:memory':    {cmd: ['node', 'test_ps.js', 'memory'], type: 'browser'},
  'drive:routes': {cmd: ['node', 'test_drive.js', 'foot,road,home'], type: 'browser'},
  'drive:sim':    {cmd: ['node', 'test_drive.js', 'drift,bump,view,two,keys,touch'], type: 'browser'},
  'vend:ui':      {cmd: ['node', 'test_vend.js'], type: 'browser'},
  'disco:ui':     {cmd: ['node', 'test_disco.js'], type: 'browser'},
  'voice:sim':    {cmd: ['node', 'test_voice.js'], type: 'browser'},
  'mix':          {cmd: ['node', 'test_mix.js'], type: 'browser'},
  'pong:ui':      {cmd: ['node', 'test_pong.js'], type: 'browser'},
  'signs':        {cmd: ['node', 'test_signs.js'], type: 'browser'},
  'spot':         {cmd: ['node', 'test_spot.js'], type: 'browser'},
  'npc':          {cmd: ['node', 'test_npc.js'], type: 'browser'},
  'talk:pc':      {cmd: ['node', 'test_talk.js', 'pc'], type: 'browser'},
  'talk:lang':    {cmd: ['node', 'test_talk.js', 'lang'], type: 'browser'},
  'talk:phone':   {cmd: ['node', 'test_talk.js', 'phone'], type: 'browser'},
  'watch':        {cmd: ['node', 'test_watch.js'], type: 'browser'},
  'view':         {cmd: ['node', 'test_view.js'], type: 'browser'},
  'deploy':       {cmd: ['node', 'test_deploy.js'], type: 'browser'},
  'newyear':      {cmd: ['node', 'test_newyear.js'], type: 'browser'},   // temporary, see newyear.js
  'cats:sim':     {cmd: ['node', 'test_cats.js'], type: 'browser'},
  'closet:ui':    {cmd: ['node', 'test_closet.js'], type: 'browser'},
  'lost':         {cmd: ['node', 'test_lost.js'], type: 'browser'},

  // Multiplayer Playwright tests (each part uses a unique port & persist dir)
  ...Object.fromEntries(NET_PARTS.map(p => [
    `net:${p}`,
    {cmd: ['node', 'test_net.js', p], type: 'net'},
  ])),
};

const UNIT_IDS = Object.keys(TASKS).filter(k => TASKS[k].type === 'unit');
const ALL_IDS = Object.keys(TASKS);
const ALL_NET_IDS = NET_PARTS.map(p => `net:${p}`);

// Shorthand feature aliases for CLI targets (`node test.mjs walk drive chat`).
const GROUPS = {
  unit: UNIT_IDS,
  walk: ['walk:0', 'walk:1', 'walk:2'],
  guide: ['guide:0', 'guide:1', 'guide:2', 'net:go'],
  out: ['out'],
  dorm: ['dorm:walk', 'dorm:rooms', 'dorm:page', 'dorm:phone', 'dorm:retry'],
  ui: ['ui:pc', 'ui:phone'],
  mac: ['mac:pc', 'mac:phone', 'mac:memory'],
  drive: ['drive:routes', 'drive:sim', 'unit:fleet', 'net:drive'],
  vend: ['vend:ui', 'unit:wallet'],
  wallet: ['unit:wallet', 'unit:bank', 'vend:ui', 'net:money'],
  disco: ['disco:ui', 'view', 'unit:bank', 'net:dj'],
  view: ['view'],
  cats: ['cats:way', 'cats:sim', 'unit:pet', 'net:pet'],
  closet: ['closet:ui', 'net:look'],
  chat: ['unit:chat', 'net:chat'],
  tabs: ['unit:tabs', 'net:tabs', 'net:window'],
  fair: ['unit:fair', 'unit:door', 'net:fair'],
  lift: ['unit:lift', 'walk:0', 'net:lift'],
  shake: ['unit:shake', 'net:shake'],
  fight: ['unit:fight', 'net:fight', 'npc'],
  pong: ['unit:rally', 'pong:ui'],
  chess: ['unit:chess', 'net:chess'],
  play: ['unit:tables', 'net:play'],
  ps: ['unit:ps', 'ps:pc', 'ps:phone', 'ps:memory', 'net:ps'],
  tune: ['unit:tune', 'unit:bank', 'net:tune'],
  pet: ['unit:pet', 'cats:sim', 'net:pet'],
  sit: ['mac:pc', 'net:sit'],
  voice: ['voice:sim', 'net:voice', 'net:radius'],
  mix: ['mix', 'disco:ui', 'net:radius'],
  menu: ['ui:pc', 'ui:phone', 'net:menu'],
  lost: ['lost'],
  npc: ['npc'],
  signs: ['signs'],
  newyear: ['newyear'],
  deploy: ['deploy'],
  staff: ['unit:staff', 'talk:pc', 'talk:lang', 'talk:phone', 'net:staff'],
  watch: ['watch', 'unit:visitor'],
  net: ALL_NET_IDS,
};

// Files that never affect runtime or tests.
const IGNORED_RE = /^(README\.md|CLAUDE\.md|CREDITS\.md|\.gitignore|docs\/|site\/|plan\/|model\/|\.github\/|source\/out\/)/;

// Files that require a full model/asset rebuild (not just `pack2.sh --page`).
const FULL_BUILD_RE = /^source\/(build|furn|roof|mk|parking|outside|residence|dorm|lamps|mats|export|assets|pics|o_tex|tex\d*)\.py$|^source\/squeeze\.mjs$|^source\/(tex|light|site_plan)\//;

// Ordered file -> impacted test tasks mapping. First matching rules accumulate.
const RULES = [
  // Direct edits to test scripts run those tests
  [/^source\/test2\.js$/, ['walk:0', 'walk:1', 'walk:2']],
  [/^source\/test_out\.js$/, ['out']],
  [/^source\/ui2\.js$/, ['ui:pc', 'ui:phone']],
  [/^source\/test_mac\.js$/, ['mac:pc', 'mac:phone', 'mac:memory']],
  [/^source\/test_drive\.js$/, ['drive:routes', 'drive:sim']],
  [/^source\/test_vend\.js$/, ['vend:ui']],
  [/^source\/test_disco\.js$/, ['disco:ui']],
  [/^source\/test_view\.js$/, ['view']],
  [/^source\/test_mix\.js$/, ['mix']],
  [/^source\/test_voice\.js$/, ['voice:sim']],
  [/^source\/(mix|sound)\.js$/, ['mix', 'disco:ui', 'net:radius']],
  [/^source\/(test_npc|npc|people)\.js$|^source\/npc\.py$/, ['npc', 'talk:pc']],
  [/^source\/(staff|talk|test_talk)\.js$/, ['talk:pc', 'talk:lang', 'talk:phone', 'net:staff']],
  [/^source\/(lang|darija)\.js$|^functions\/lang\.js$/, ['unit:staff', 'talk:lang', 'talk:phone', 'npc']],
  [/^source\/(test_pong|pong|rally|app2)\.js$|^source\/(page2\.html|test_rally\.mjs)$/, ['pong:ui']],
  [/^source\/(test_signs|signs)\.js$/, ['signs']],
  [/^source\/(test_deploy|files)\.js$|^source\/(page\.py|page2\.html)$/, ['deploy']],
  [/^source\/(test_newyear|newyear)\.js$|^source\/newyear\.py$|^source\/audio\/newyear/, ['newyear']],
  [/^source\/(test_spot|app2)\.js$/, ['spot']],
  [/^source\/test_cats\.js$/, ['cats:sim']],
  [/^source\/(test_watch|trail|posthog|sit|mac|view|chair|stroke|vend|mix)\.js$/, ['watch']],
  [/^source\/test_closet\.js$/, ['closet:ui']],
  [/^source\/(ps|tv|gamer|chair|stance|test_ps|games)\.js$|^source\/ps\//, ['ps:pc', 'ps:phone', 'ps:memory', 'net:ps', 'net:tune']],
  [/^source\/(tune|jukebox|reel)\.js$/, ['net:tune', 'ps:pc']],
  [/^source\/(reel|show)\.js$/, ['disco:ui', 'view', 'net:dj', 'net:tune']],
  [/^source\/couch\.js$/, ['ps:pc', 'net:ps']],
  [/^source\/test_lost\.js$/, ['lost']],
  [/^source\/test_net\.js$/, ALL_NET_IDS],
  [/^source\/cats_way\.py$/, ['cats:way']],
  [/^source\/test_(wallet|bank|visitor|trail|lift|chat|fleet|shake|pet|fight|chess|staff|tables|tune|weather)\.(m?js)$|^source\/test_ps\.mjs$/, []], // covered by always-on unit tests
  [/^source\/test\.mjs$/, []],

  // The walk to somebody
  [/^source\/(guide|test_guide)\.js$/, ['guide:0', 'guide:1', 'guide:2', 'net:go']],
  [/^source\/(app2|solid|crowd|signs)\.js$|^source\/(build|furn|roof|parking|outside|residence)\.py$/, ['guide:0', 'guide:1', 'guide:2', 'net:go']],

  // Indoor geometry & lighting
  [/^source\/(build|furn|roof|mk|parking|export|mats|assets|tex\d*)\.py$/, ['walk:0', 'walk:1', 'walk:2', 'cats:way', 'drive:routes', 'mac:pc']],
  [/^source\/light\/(light|night)_(0|1|2|3|arcade|park)\./, ['walk:0', 'walk:1', 'walk:2']],

  // The inside of the student residence
  [/^source\/(dorm|test_dorm|solid|app2|chair)\.js$|^source\/(dorm|residence|mats|export)\.py$|^source\/(light\/(light|night)_(room|dorm)|tex\/o_d_)/, ['dorm:walk', 'dorm:rooms', 'dorm:page', 'dorm:phone', 'dorm:retry']],

  // Outside geometry, lighting & textures
  [/^source\/(outside|residence|lamps|o_tex)\.py$|^source\/site_plan\//, ['out', 'drive:routes', 'view']],
  [/^source\/light\/(light|night)_(site|around|town|home|yard)\./, ['out', 'view']],
  [/^source\/tex\/o_/, ['out']],
  [/^source\/tex\//, ['walk:0', 'out']],

  // Sky, water, foliage, minimap pointer
  [/^source\/(sky|nature|way)\.js$/, ['out', 'view', 'disco:ui', 'lost']],

  // Core app, packaging, rendering, sound, collision, map
  [/^source\/(app2|solid|map|sound|files|posthog)\.js$|^source\/(page2\.html|page\.py|pack2\.sh|pics\.py|squeeze\.mjs|package\.json|package-lock\.json)$|^source\/font\//, ['walk:0', 'walk:1', 'walk:2', 'out', 'ui:pc', 'ui:phone', 'lost', 'net:meet']],
  [/^source\/(audio\.py|audio\/)/, ['ui:pc', 'drive:sim', 'vend:ui', 'disco:ui']],
  [/^source\/glass\.js$/, ['walk:0', 'net:lift', 'lost']],
  [/^source\/menu\.js$/, ['ui:pc', 'ui:phone', 'net:menu']],

  // iMac & seating
  [/^source\/(sit|chair|mac)\.js$|^source\/mac\.css$/, ['mac:pc', 'mac:phone', 'mac:memory', 'net:sit', 'net:money']],

  // Vehicles & driving
  [/^source\/(ride|drive|engine|fleet|rides|cabin|seats)\.js$|^source\/drive\.css$|^source\/(engines|rides)\.py$|^source\/(rides|cabins)\.mjs$|^source\/lib\/rides\.bin$/, ['drive:routes', 'drive:sim', 'net:drive']],

  // Cats & petting
  [/^source\/cats\/cats\.json$/, ['cats:way', 'cats:sim', 'net:pet']],
  [/^source\/(cats|pet|stroke)\.js$|^source\/cats\.(py|mjs)$|^source\/cats\//, ['cats:sim', 'net:pet']],

  // Vending & wallet
  [/^source\/(vend|wallet|reward|rich|bank)\.js$|^source\/items\.json$/, ['vend:ui', 'mac:pc', 'net:money']],

  // Disco & local view toggles
  [/^source\/(disco|show)\.js$|^source\/disco\.py$/, ['disco:ui', 'view', 'cats:sim', 'net:dj']],
  [/^source\/(booth|bank|wallet)\.js$/, ['net:dj']],
  [/^source\/view\.js$/, ['view']],
  [/^source\/(weather|weather_core)\.js$/, ['out', 'view', 'lost', 'net:meet']],

  // Multiplayer features
  [/^source\/(chat|ping)\.js$/, ['net:chat']],
  [/^source\/(fair|goals|ground|door)\.(js|json|mjs)$/, ['net:fair', 'net:drive', 'net:go', 'signs', 'dorm:walk']],
  [/^source\/voice\.js$/, ['voice:sim', 'net:voice', 'net:radius']],
  [/^source\/lift\.js$/, ['walk:0', 'drive:routes', 'net:lift']],
  [/^source\/(chess|board|pieces)\.js$/, ['net:chess', 'net:sit']],
  [/^source\/(pool|foos|tables|play|felt|stance)\.js$/, ['net:play']],
  [/^source\/games\.js$/, ['net:play', 'net:chess', 'net:sit']],
  [/^source\/(shake|greet|hand)\.js$/, ['net:shake']],
  [/^source\/(fight|fists|brawl)\.js$/, ['net:fight', 'npc']],
  [/^source\/(closet|wear|looks|thumbs)\.js$|^source\/wear\.json$|^source\/(humans|santa|cast)\.(py|mjs)$|^source\/people\//, ['closet:ui', 'net:look']],
  [/^source\/(people|crowd)\.js$/, ['net:meet', 'net:sit', 'net:shake', 'net:pet', 'net:look', 'net:money', 'net:fight', 'net:tabs', 'net:window']],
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
    shots: process.env.SHOTS === '1',
    fullBuild: false,
    noBuild: false,
    dryRun: false,
    verbose: false,
    base: '',
    jobs: Math.max(2, Math.min(4, Math.floor(cpus().length / 2) || 2)),
    targets: [],
  };
  for (const a of argv) {
    if (a === '--all') opts.all = true;
    else if (a === '--unit') opts.unitOnly = true;
    else if (a === '--shots') opts.shots = true;
    else if (a === '--full-build') opts.fullBuild = true;
    else if (a === '--no-build') opts.noBuild = true;
    else if (a === '--dry-run' || a === '--list') opts.dryRun = true;
    else if (a === '--verbose' || a === '-v') opts.verbose = true;
    else if (a.startsWith('--jobs=')) opts.jobs = Math.max(1, Number(a.slice(7)) || 1);
    else if (a.startsWith('--base=')) opts.base = a.slice(7);
    else if (a === '-h' || a === '--help') {
      console.log(`Usage: node test.mjs [options] [features/tasks...]
  (no args)     Change-aware: build only what's needed + unit tests + affected feature tests
  --all         Full pre-merge test suite (parallelized)
  --unit        Instant Node-only unit tests (no build, no browser)
  --shots       Capture debug screenshots (SHOTS=1)
  --full-build  Force full pack2.sh (Blender + level-9 gzip)
  --no-build    Skip pack2.sh
  --jobs=N      Max parallel workers (default: ${opts.jobs})
  --base=REF    Git base ref for change detection (default: main / origin/main)
  --dry-run     Print selected build and tests without running
  --verbose     Show output of passing tests too

Features: ${Object.keys(GROUPS).join(', ')}
Tasks:    ${ALL_IDS.join(', ')}`);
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

function selectPlan(opts) {
  const selected = new Set(UNIT_IDS);
  let changed = [];
  let needsFullBuild = opts.fullBuild;
  let reason = '';

  if (opts.unitOnly) {
    reason = '--unit';
    return {selected: [...UNIT_IDS], changed, build: 'none', reason};
  }

  if (opts.all) {
    ALL_IDS.forEach(id => selected.add(id));
    changed = detectChangedFiles(opts.base);
    if (changed.some(f => FULL_BUILD_RE.test(f))) needsFullBuild = true;
    reason = '--all';
  } else if (opts.targets.length) {
    selected.clear();
    for (const t of opts.targets) {
      if (TASKS[t]) selected.add(t);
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
      reason = relevant.length ? `change-aware (${relevant.length} file${relevant.length === 1 ? '' : 's'})` : 'change-aware (no code changes -> unit tests only)';
    }
  }

  const list = [...selected];
  const needsAnyBrowserOrPy = list.some(id => TASKS[id].type !== 'unit');
  const needsGlb = list.some(id => TASKS[id].needsFull);
  const hasCachedModel = ['out/shell.glb', 'out/pics.json', 'out/full_layout.json', 'out/halves.json'].every(f => existsSync(path.join(SOURCE, f)));
  const hasFullGlb = existsSync(path.join(SOURCE, 'out/full.glb'));

  let build = 'none';
  if (!opts.noBuild && needsAnyBrowserOrPy) {
    if (needsFullBuild || !hasCachedModel || (needsGlb && !hasFullGlb)) build = 'full';
    else build = 'page';
  }

  return {selected: list, changed, build, reason};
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

async function runPool(ids, limit, runOne) {
  const results = [];
  let next = 0;
  const worker = async () => {
    while (next < ids.length) {
      const id = ids[next++];
      results.push(await runOne(id));
    }
  };
  await Promise.all(Array.from({length: Math.min(limit, ids.length)}, worker));
  return results;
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
  const buildLabel = plan.build === 'none'
    ? 'skip'
    : plan.build === 'page'
      ? `${useFastGzip ? 'FAST=1 ' : ''}bash pack2.sh --page`
      : `${useFastGzip ? 'FAST=1 ' : ''}bash pack2.sh`;
  console.log(`  build:   ${buildLabel}`);
  console.log(`  tasks:   ${plan.selected.length} (${plan.selected.join(', ')})`);
  console.log(`  workers: ${opts.jobs}${opts.shots ? '  SHOTS=1' : ''}`);

  if (opts.dryRun) return;

  // 1. Run instant unit tests first (fast fail before any build/browser work)
  const units = plan.selected.filter(id => TASKS[id].type === 'unit');
  const heavy = plan.selected.filter(id => TASKS[id].type !== 'unit');
  const failed = [];

  if (units.length) {
    console.log(`\nRunning ${units.length} unit test${units.length === 1 ? '' : 's'}...`);
    const unitResults = await runPool(units, Math.max(opts.jobs, 4), async id => {
      const r = await runProcess(TASKS[id].cmd, TASKS[id].env);
      const ok = r.code === 0 && !/(^|\n)FAIL\s/.test(r.out);
      console.log(`  ${ok ? 'PASS' : 'FAIL'}  ${id.padEnd(14)} ${fmt(r.ms)}`);
      if (!ok || opts.verbose) process.stdout.write(r.out.replace(/^/gm, '        '));
      if (!ok) failed.push({id, out: r.out});
      return ok;
    });
    if (unitResults.some(ok => !ok) && !heavy.length) {
      console.error(`\n${failed.length} failed in ${fmt(Date.now() - totalStart)}.`);
      process.exit(1);
    }
  }

  // 2. Build if needed for browser / geometry tests
  if (plan.build !== 'none') {
    console.log(`\nBuilding (${buildLabel})...`);
    const env = useFastGzip ? {FAST: '1'} : {};
    const cmd = plan.build === 'page' ? ['bash', 'pack2.sh', '--page'] : ['bash', 'pack2.sh'];
    const r = await runProcess(cmd, env, true);
    if (r.code !== 0) {
      console.error(`\nBuild failed after ${fmt(r.ms)}.`);
      process.exit(r.code);
    }
    console.log(`Build ok in ${fmt(r.ms)}.`);
  }

  // 3. Run geometry + Playwright tests in parallel
  if (heavy.length) {
    console.log(`\nRunning ${heavy.length} feature test${heavy.length === 1 ? '' : 's'} (up to ${opts.jobs} in parallel)...`);
    const baseEnv = opts.shots ? {SHOTS: '1'} : {};
    await runPool(heavy, opts.jobs, async id => {
      const t = TASKS[id];
      const r = await runProcess(t.cmd, {...baseEnv, ...t.env});
      const ok = r.code === 0 && !/(^|\n)FAIL\s/.test(r.out);
      console.log(`  ${ok ? 'PASS' : 'FAIL'}  ${id.padEnd(14)} ${fmt(r.ms)}`);
      if (!ok || opts.verbose) process.stdout.write(r.out.replace(/^/gm, '        '));
      if (!ok) failed.push({id, out: r.out});
      return ok;
    });
  }

  console.log(`\nDone in ${fmt(Date.now() - totalStart)}: ${plan.selected.length - failed.length}/${plan.selected.length} passed.`);
  if (failed.length) {
    console.error(`Failed: ${failed.map(f => f.id).join(', ')}`);
    process.exit(1);
  }
}

main();
