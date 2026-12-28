// Pure-Node unit tests for core client/shared logic modules previously only exercised via Chromium:
// looks.js + wear.json, items.json, show.js, sky.js, walk.js, and solid.js BVH.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import * as THREE from 'three';
import {Capsule} from 'three/examples/jsm/math/Capsule.js';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const esbuild = createRequire(import.meta.url)('esbuild');
globalThis.location ??= {search: ''};

// ---------------------------------------------------------------- 1. looks.js + wear.json
{
  const bundled = esbuild.buildSync({
    entryPoints: [path.join(HERE, 'looks.js')],
    bundle: true,
    write: false,
    format: 'esm',
  }).outputFiles[0].text;
  const looks = await import('data:text/javascript;base64,' + Buffer.from(bundled).toString('base64'));
  const {WEAR, LOOKS, colour, SLOTS, COLOURS, list, find, tidy, full, SHEET, cell, cells} = looks;
  assert.ok(LOOKS >= 10, `expected >=10 cast characters, got ${LOOKS}`);

  for (let i = 0; i < LOOKS; i++) {
    const f = full(i, null);
    for (const slot of SLOTS) {
      assert.ok(find(slot, f[slot]), `cast[${i}] invalid ${slot}: ${f[slot]}`);
    }
    assert.ok(WEAR.eyes.find(e => e.id === f.eyes), `cast[${i}] invalid eyes: ${f.eyes}`);
    assert.match(colour(i), /^hsl\(\d+ 72% 46%\)$/);
  }
  // Out-of-bounds look falls back cleanly to cast[0]
  assert.equal(full(9999, null).top, full(0, null).top);

  // tidy() sanitizes untrusted network styles
  assert.equal(tidy(null), null);
  assert.equal(tidy('bad'), null);
  assert.equal(tidy({top: 'nonexistent', topc: 'red', hairc: '#fff', skin: '#GGGGGG', extra: 'x'}), null);
  assert.deepEqual(
    tidy({top: 'tee', legs: 'nope', topc: '#A3DE83', hairc: '#000000', skin: 'javascript:alert(1)'}),
    {top: 'tee', topc: '#a3de83', hairc: '#000000'},
  );
  // Every slot & colour key works when valid
  const allValid = {
    top: list('top')[0].id,
    legs: list('legs')[0].id,
    shoes: list('shoes')[0].id,
    hair: list('hair')[0].id,
    hat: list('hat')[0].id,
    ...Object.fromEntries(COLOURS.map(k => [k, '#12ab34'])),
  };
  assert.deepEqual(tidy(allValid), allValid);

  // Sprite sheet cell layout has unique coordinates covering every part
  const seen = new Set();
  for (const part of SHEET.parts) {
    for (let i = 0; i < WEAR[part].length; i++) {
      const [cx, cy] = cell(part, i);
      assert.ok(cx >= 0 && cx < SHEET.wide && cy >= 0, `bad cell for ${part}[${i}]`);
      const key = `${cx},${cy}`;
      assert.ok(!seen.has(key), `duplicate sheet cell ${key}`);
      seen.add(key);
    }
  }
  assert.equal(seen.size, cells);
}

// ---------------------------------------------------------------- 2. items.json
{
  const catalog = JSON.parse(fs.readFileSync(path.join(HERE, 'items.json'), 'utf8'));
  const {items, coffees, machines} = catalog;
  assert.ok(Object.keys(items).length >= 20, 'items catalog non-empty');

  for (const [id, it] of Object.entries(items)) {
    assert.ok(typeof it.name === 'string' && it.name.length > 0, `item ${id} missing name`);
    assert.ok(Number.isInteger(it.price) && it.price > 0, `item ${id} invalid price ${it.price}`);
    assert.ok(['eat', 'drink', 'coffee'].includes(it.kind), `item ${id} invalid kind ${it.kind}`);
    if (it.kind === 'coffee') {
      assert.match(it.top, /^#[0-9a-f]{6}$/i, `coffee ${id} invalid top color`);
      assert.ok(it.fill > 0 && it.fill <= 1, `coffee ${id} invalid fill`);
      assert.ok(it.sec > 0 && it.sec < 10, `coffee ${id} invalid sec`);
    }
  }

  for (const col of coffees) {
    for (const id of col) {
      assert.equal(items[id]?.kind, 'coffee', `coffees entry ${id} not a coffee item`);
    }
  }
  for (const [mName, m] of Object.entries(machines)) {
    if (m.kind === 'coffee') {
      assert.equal(m.cols.length, coffees.length, `${mName} col count mismatch`);
      assert.equal(m.rows.length, coffees[0].length, `${mName} row count mismatch`);
    } else if (m.kind === 'snack') {
      for (const [y, h, row] of m.rows) {
        assert.ok(y > 0 && h > 0 && row.length > 0, `${mName} invalid row`);
        for (const id of row) {
          assert.ok(items[id] && items[id].kind !== 'coffee', `${mName} invalid snack item ${id}`);
        }
      }
    }
  }
}

// ---------------------------------------------------------------- 3. show.js
{
  const {song, mix, news} = await import('./show.js');
  assert.equal(song('dQw4w9WgXcQ'), 'dQw4w9WgXcQ');
  assert.equal(song('a_b-c123456'), 'a_b-c123456');
  assert.equal(song('https://youtu.be/dQw4w9WgXcQ'), null);
  assert.equal(song('short'), null);
  assert.equal(song('too_long_123'), null);
  assert.equal(song(12345678901), null);

  const t0 = 1_700_000_000_000;
  assert.equal(mix(null, {vol: 50}, t0), null); // cannot modify when off without on:true
  const s1 = mix(null, {on: true}, t0);
  assert.equal(s1.song, null);
  assert.equal(s1.bpm, 118);
  assert.equal(s1.vol, 70);
  assert.equal(s1.at, t0 + 3000);
  assert.equal(s1.began, t0 + 3000);
  assert.equal(s1.until, null);

  // Switch song, clamp bpm/vol, keep original began timestamp
  const s2 = mix(s1, {song: 'dQw4w9WgXcQ', bpm: 128, first: 0.4, from: 12.5, vol: 85, minutes: 10}, t0 + 10_000);
  assert.equal(s2.song, 'dQw4w9WgXcQ');
  assert.equal(s2.bpm, 128);
  assert.equal(s2.first, 0.4);
  assert.equal(s2.vol, 85);
  assert.equal(s2.began, s1.began);
  assert.equal(s2.at, t0 + 10_000 + 3000 - 12_500);
  assert.equal(s2.until, t0 + 10_000 + 600_000);

  // Out-of-range bpm/vol fall back to previous value
  const s3 = mix(s2, {bpm: 999, vol: -5}, t0 + 20_000);
  assert.equal(s3.bpm, 128);
  assert.equal(s3.vol, 85);

  // news() computes relative timings and returns null past until
  const n1 = news(s2, t0 + 20_000);
  assert.equal(n1.song, 'dQw4w9WgXcQ');
  assert.equal(n1.since, (t0 + 20_000) - s2.at);
  assert.equal(n1.early, s2.at - s2.began);
  assert.equal(n1.left, s2.until - (t0 + 20_000));
  assert.equal(news(s2, s2.until), null);
  assert.equal(mix(s2, {on: false}, t0 + 25_000), null);
}

// ---------------------------------------------------------------- 4. sky.js
{
  const sky = await import('./sky.js');
  assert.deepEqual(Object.keys(sky.HOURS).sort(), ['day', 'night', 'sunrise', 'sunset']);

  sky.wish(null);
  sky.go(12);
  sky.tick(0, () => {});
  assert.equal(sky.mood(), 'day');
  assert.equal(sky.needsDay(), true);
  assert.equal(sky.needsNight(), false);

  sky.mine('night');
  sky.tick(1, () => {});
  assert.equal(sky.mood(), 'night');
  assert.equal(sky.needsNight(), true);
  assert.equal(sky.needsDay(), false);

  sky.wish('sunrise');
  assert.equal(sky.wished(), 'sunrise');
  assert.equal(sky.mood(), 'sunrise');
  assert.equal(sky.needsDay(), true);
  assert.equal(sky.needsNight(), true);

  sky.wish('live');
  assert.equal(sky.mood(), sky.moodForAll());
  assert.equal(sky.apart(), false);

  sky.dim(1);
  assert.ok(sky.SKY[31] <= 0 && sky.SKY[31] >= -1, `dim(1) SKY[31] out of range: ${sky.SKY[31]}`);
  sky.dim(0);
  assert.equal(sky.SKY[31], 0);
}

// ---------------------------------------------------------------- 5. walk.js
{
  const {cabBoxes, levelName, stepLift, stepDoors} = await import('./walk.js');
  const {newLift, liftCall, HZ} = await import('./lift.js');
  assert.equal(levelName(-3.5), 'Parking');
  assert.equal(levelName(0), 'Ground floor');
  assert.equal(levelName(3.0), 'Upper deck level');
  assert.equal(levelName(5.3), 'Floor 1');
  assert.equal(levelName(9.6), 'Floor 2');
  assert.equal(levelName(13.9), 'Floor 3');
  assert.equal(levelName(16.0), 'Roof');

  const boxes = cabBoxes(0);
  assert.equal(boxes.length, 6, 'cab has floor + 3 walls + 2 front jambs');
  assert.ok(boxes[0][2] < 0 && boxes[0][5] > 0, 'floor slab straddles z=0');

  const L = newLift();
  const cabDoors = [{b: [21, 14.7, 0, 21.6, 14.8, 2.1], d: [-0.6, 0]}];
  const liftDoors = HZ.map(() => [{b: [21, 14.5, 0, 21.6, 14.6, 2.1], d: [-0.6, 0]}]);
  liftCall(L, 2); // call to Floor 1
  let maxDoor = 0;
  for (let i = 0; i < 600; i++) {
    stepLift(0.05, L, () => false, () => false, () => {}, [], cabDoors, liftDoors);
    if (L.at === 2 && L.door > maxDoor) maxDoor = L.door;
  }
  assert.equal(L.at, 2);
  assert.ok(Math.abs(L.z - HZ[2]) < 1e-4, `expected L.z=${HZ[2]}, got ${L.z}`);
  assert.ok(maxDoor > 0.99, `expected cab doors to open at destination, got maxDoor=${maxDoor}`);
  assert.equal(L.door, 0, 'expected cab doors to auto-close after dwell');

  // Automatic door opens when player is within radius on same level, closes when far
  const dyn = [{c: [10, 10, 0], r: 2.0, k: 'slide', d: [1, 0], t: 0, man: false, on: false, hold: false}];
  for (let i = 0; i < 20; i++) stepDoors(0.05, 10.5, 10.5, 0, dyn, () => false, () => false, () => false);
  assert.equal(dyn[0].t, 1, 'auto door should open fully when player is near');
  for (let i = 0; i < 20; i++) stepDoors(0.05, 30, 30, 0, dyn, () => false, () => false, () => false);
  assert.equal(dyn[0].t, 0, 'auto door should close when player walks away');
}

// ---------------------------------------------------------------- 6. solid.js BVH
{
  const {Solid} = await import('./solid.js');
  // Build a simple room: 10x10 floor at y=0 and vertical wall at x=3 spanning y=[0,4], z=[-5,5]
  const tris = [
    // floor (two CCW triangles facing +Y)
    -5, 0, -5,  -5, 0, 5,   5, 0, 5,
    -5, 0, -5,   5, 0, 5,   5, 0, -5,
    // wall at x=3 facing -X
     3, 0, -5,   3, 4,  5,  3, 4, -5,
     3, 0, -5,   3, 0,  5,  3, 4,  5,
  ];
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(tris), 3));
  const mesh = new THREE.Mesh(geo);
  mesh.updateMatrixWorld(true);
  const tree = new Solid();
  tree.fromGraphNode(mesh);

  // Capsule standing slightly penetrating floor at y=-0.05
  const floorCap = new Capsule(new THREE.Vector3(0, 0.25, 0), new THREE.Vector3(0, 1.3, 0), 0.3);
  const hitFloor = tree.capsuleIntersect(floorCap);
  assert.ok(hitFloor && hitFloor.normal.y > 0.99 && Math.abs(hitFloor.depth - 0.05) < 1e-4, 'floor capsule hit');

  // Capsule touching wall at x=2.85 (radius 0.3 -> penetration 0.15)
  const wallCap = new Capsule(new THREE.Vector3(2.85, 0.8, 0), new THREE.Vector3(2.85, 1.5, 0), 0.3);
  const hitWall = tree.capsuleIntersect(wallCap);
  assert.ok(hitWall && hitWall.normal.x < -0.99 && Math.abs(hitWall.depth - 0.15) < 1e-4, 'wall capsule hit');

  // Line-of-sight occlusion
  assert.equal(tree.blocked(new THREE.Vector3(0, 1, 0), new THREE.Vector3(2, 1, 0)), false);
  assert.equal(tree.blocked(new THREE.Vector3(0, 1, 0), new THREE.Vector3(4, 1, 0)), true);
}

console.log('logic unit tests: all fine');
