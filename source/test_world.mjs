// Shared pure-Node 3D campus loader for fast headless simulation tests.
// Reads core.<hash>.bin (and optional furn/rides/cats assets) from source/out/site or site/
// and builds the exact same Solid BVH, dynamic doors, elevator doors, water triangles, and soft ground as app2.js.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import {fileURLToPath} from 'node:url';
import * as THREE from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import {Solid} from './solid.js';

const HERE = path.dirname(fileURLToPath(import.meta.url));

export function resolveSiteDir(dir) {
  if (dir && fs.existsSync(path.join(dir, 'index.html'))) return dir;
  const out = path.join(HERE, 'out/site');
  if (fs.existsSync(path.join(out, 'index.html'))) return out;
  const prod = path.join(HERE, '../site');
  if (fs.existsSync(path.join(prod, 'index.html'))) return prod;
  throw new Error('No built site found in source/out/site or site/.');
}

async function parseGlb(buf) {
  await MeshoptDecoder.ready;
  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);
  return loader.parseAsync(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength), '');
}

function collectSoft(root, soft) {
  root.traverse(o => {
    const m = /(o_soil|o_hearth|o_turf|lawn|o_gravel)/.exec(o.material?.name || '');
    const top = /^0_Yard/.test(o.name);
    if ((m || top) && o.isMesh && !o.isInstancedMesh) {
      soft.push([o, m ? ({o_soil: 1, o_hearth: 1, o_gravel: 3}[m[1]] ?? 2) : 0, top]);
    }
  });
}

export async function loadWorld(opts = {}) {
  const siteDir = resolveSiteDir(opts.siteDir);
  const html = fs.readFileSync(path.join(siteDir, 'index.html'), 'utf8');
  const coreRel = html.match(/a\/core\.[^"' )]+\.bin/)?.[0];
  if (!coreRel) throw new Error(`Could not find core.*.bin in ${siteDir}/index.html`);

  const bin = zlib.gunzipSync(fs.readFileSync(path.join(siteDir, coreRel)));
  const size = bin.readUInt32LE(0);
  const head = JSON.parse(bin.subarray(4, 4 + size).toString('utf8'));
  const piece = ([at, n]) => bin.subarray(4 + size + at, 4 + size + at + n);
  const data = head.data;

  const shellGlb = await parseGlb(piece(head.shell));
  const by = {};
  for (const o of shellGlb.scene.children) by[o.name] = o;

  const col = by.COLLIDER;
  col.removeFromParent();
  const cg = new THREE.Group();
  cg.add(col);
  const tree = new Solid();
  tree.fromGraphNode(cg);

  shellGlb.scene.updateMatrixWorld(true);

  // Extract water surface triangles exactly like app2.js raise() + nature.js addWater()
  const waterTris = [];
  const v = new THREE.Vector3();
  for (const n in by) {
    if (n === 'COLLIDER' || n.startsWith('T|')) continue;
    const o = by[n];
    if (/\|(o_)?water$/.test(n) || /^(o_)?water$/.test(o.material?.name || '')) {
      o.traverse(m => {
        if (!m.isMesh) return;
        const b = new THREE.Box3().setFromObject(m);
        const y = b.max.y;
        const p = m.geometry.attributes.position;
        const ix = m.geometry.index;
        const at = i => {
          v.fromBufferAttribute(p, ix ? ix.getX(i) : i).applyMatrix4(m.matrixWorld);
          return [v.x, v.z];
        };
        for (let i = 0, cnt = ix ? ix.count : p.count; i < cnt; i += 3) {
          waterTris.push([at(i), at(i + 1), at(i + 2), y]);
        }
      });
    }
  }
  const waterAt = (x, z) => {
    for (const [a, b, c, y] of waterTris) {
      const s = (p, q) => (q[0] - p[0]) * (z - p[1]) - (q[1] - p[1]) * (x - p[0]);
      const u = s(a, b), w1 = s(b, c), w2 = s(c, a);
      if ((u >= 0 && w1 >= 0 && w2 >= 0) || (u <= 0 && w1 <= 0 && w2 <= 0)) return y;
    }
    return null;
  };

  // Extract dynamic doors and elevator doors exactly like app2.js boot()
  const dyn = [], cabDoors = [], liftDoors = [[], [], [], [], []];
  for (const d of data.dyn) {
    const o = by[d.n];
    if (!o) continue;
    const e = {...d, o: null, t: 0, box: d.b ? [...d.b] : undefined};
    if (d.k === 'cab' || d.k === 'cabpanel' || d.k === 'mirror' || d.k === 'cabind' || d.k === 'ind' || d.k === 'call') continue;
    if (d.k === 'cabdoor') cabDoors.push(e);
    else if (d.g) liftDoors[+d.g.slice(4)].push(e);
    else dyn.push(e);
  }

  // Helper to fetch/unzip any asset from head.files
  const readAsset = key => {
    const entry = head.files[key];
    if (!entry) throw new Error(`Unknown asset key: ${key}`);
    const rel = Array.isArray(entry) ? entry[0] : entry;
    return fs.readFileSync(path.join(siteDir, rel));
  };
  const readUnzipped = key => zlib.gunzipSync(readAsset(key));

  // Optional soft ground (needs furn.glb for 0_Yard residence earth/roads)
  let soft = null;
  if (opts.soft) {
    soft = [];
    collectSoft(shellGlb.scene, soft);
    const furnGlb = await parseGlb(readUnzipped('furn'));
    furnGlb.scene.updateMatrixWorld(true);
    for (const o of furnGlb.scene.children) {
      if (!o.name.startsWith('T|')) collectSoft(o, soft);
    }
    soft.sort((a, b) => a[2] - b[2] || a[1] - b[1]);
  }

  return {siteDir, head, data, tree, dyn, cabDoors, liftDoors, waterAt, soft, readAsset, readUnzipped};
}
