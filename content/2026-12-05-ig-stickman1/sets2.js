// Configurable sets for new pieces: office, hall (records/depository), street2 (end scene)
import * as THREE from 'three';
import { painted, paintedTexture, signTexture } from './painted.js';
import { mulberry32 } from './util.js';
import { rbox, outline, cyl, plane, sign, plant, lamp, dust, std, pipe } from './sets.js';

function dynCanvas(G, name, w, h, pw, ph, x, y, z, ry = 0, frame = true, basic = true) {
  const c = document.createElement('canvas'); c.width = pw; c.height = ph; const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const mat = basic ? new THREE.MeshBasicMaterial({ map: tex, color: 0xb8b8b8 }) : new THREE.MeshStandardMaterial({ map: tex, roughness: 0.75 });
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; G.add(g);
  if (frame) g.add(outline(rbox(w + 0.12, h + 0.12, 0.07, std(0x2a201a, { r: 0.5 }), 0, 0, -0.045, 0.02), 1.01));
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.z = 0.002; g.add(m);
  G.userData.canvases = G.userData.canvases || {}; G.userData.canvases[name] = { canvas: c, tex, group: g, w: pw, h: ph };
  return g;
}
function clock(G, r, x, y, z, ry = 0) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; G.add(g);
  const fc = document.createElement('canvas'); fc.width = fc.height = 512; const q = fc.getContext('2d');
  q.fillStyle = '#f6f3e8'; q.fillRect(0, 0, 512, 512); q.fillStyle = '#231a17'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.font = '800 64px Poppins';
  for (let i = 1; i <= 12; i++) { const a = i / 12 * Math.PI * 2 - Math.PI / 2; q.fillText(String(i), 256 + Math.cos(a) * 190, 256 + Math.sin(a) * 190); }
  for (let i = 0; i < 60; i++) { const a = i / 60 * Math.PI * 2; q.fillRect(256 + Math.cos(a) * 236 - 3, 256 + Math.sin(a) * 236 - 3, i % 5 ? 4 : 8, i % 5 ? 4 : 8); }
  const ft = new THREE.CanvasTexture(fc); ft.colorSpace = THREE.SRGBColorSpace;
  const body = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.1, r * 1.1, 0.1, 48), std(0x231a17, { r: 0.4, m: 0.3 })); body.rotation.x = Math.PI / 2; g.add(outline(body, 1.02));
  const face = new THREE.Mesh(new THREE.CircleGeometry(r, 48), new THREE.MeshBasicMaterial({ map: ft, color: 0xd8d4c8 })); face.position.z = 0.052; g.add(face);
  const hm = std(0x231a17); const mk = (len, wd, col) => { const p = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(wd, len, 0.015), col ? std(col) : hm); b.position.y = len / 2 - r * 0.08; p.add(b); p.position.z = 0.07; g.add(p); return p; };
  const hh = mk(r * 0.55, r * 0.07), mh = mk(r * 0.82, r * 0.045), sh = mk(r * 0.9, r * 0.02, 0xd9342b);
  const cap = new THREE.Mesh(new THREE.CircleGeometry(r * 0.06, 16), std(0xd9342b)); cap.position.z = 0.09; g.add(cap);
  G.userData.clocks = (G.userData.clocks || []).concat([{ hh, mh, sh, g }]);
  return g;
}
export function setClock(G, minutesOfDay) {
  for (const c of (G.userData.clocks || [])) { const m = minutesOfDay; c.hh.rotation.z = -((m / 60) % 12) / 12 * Math.PI * 2; c.mh.rotation.z = -(m % 60) / 60 * Math.PI * 2; c.sh.rotation.z = -((m * 60) % 60) / 60 * Math.PI * 2; }
}
function skyline(seed, top = '#f2b36b', bot = '#ffd9a0') {
  const c = document.createElement('canvas'); c.width = 512; c.height = 512; const g = c.getContext('2d'); const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, top); gr.addColorStop(1, bot); g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  const r = mulberry32(seed); for (let i = 0; i < 14; i++) { const w = 30 + r() * 60, h = 120 + r() * 260, x = i * 38 - 20 + r() * 20; g.fillStyle = `rgba(${60 + r() * 40},${50 + r() * 30},${80 + r() * 40},0.85)`; g.fillRect(x, 512 - h, w, h); g.fillStyle = 'rgba(255,230,160,0.7)'; for (let yy = 512 - h + 12; yy < 500; yy += 22) for (let xx = x + 6; xx < x + w - 8; xx += 14) if (r() > 0.45) g.fillRect(xx, yy, 6, 9); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

// ------------------------------------------------------------- OFFICE / ROOM
// cfg: { x, wall, wall2, floor, window:true, board:{w,h,pw,ph,x,y}, clock:{r,x,y}, screen:true, era, deskX }
export function buildOffice(root, cfg = {}) {
  const G = new THREE.Group(); G.position.set(cfg.x ?? 400, 0, 0); root.add(G);
  const wall = cfg.wall || '#e7c98f', wall2 = cfg.wall2 || '#d9b77c';
  G.add(plane(10, 9, painted({ base: cfg.floor || '#8a5a36', pattern: 'planks', n: 10, seed: 301, repeat: [3, 3] }, { roughness: 0.55 }), 0, 0, 1.5, 0, -Math.PI / 2));
  G.add(plane(10, 5.5, painted({ base: wall, pattern: 'panels', n: 6, m: 1, seed: 302, repeat: [2, 1], grime: 0.05 }), 0, 2.75, -2.6));
  G.add(plane(9, 5.5, painted({ base: wall2, pattern: 'panels', n: 4, m: 1, seed: 303, repeat: [2, 1] }), -3.6, 2.75, 1.5, Math.PI / 2));
  G.add(plane(9, 5.5, painted({ base: wall2, pattern: 'panels', n: 4, m: 1, seed: 304, repeat: [2, 1] }), 3.6, 2.75, 1.5, -Math.PI / 2));
  G.add(plane(10, 9, std(0xf1e6cf), 0, 4.8, 1.5, 0, Math.PI / 2));
  G.add(rbox(7.2, 0.18, 0.06, std(0x5b3a24), 0, 0.09, -2.56, 0.02)); // skirting
  G.add(rbox(7.2, 0.08, 0.06, std(0x5b3a24), 0, 1.05, -2.56, 0.02)); // dado rail
  // window (left of back wall)
  const wx = cfg.winX ?? -2.0;
  G.add(plane(1.5, 1.7, new THREE.MeshBasicMaterial({ map: skyline(305, cfg.skyTop, cfg.skyBot) }), wx, 2.45, -2.58));
  const fr = std(0xf6f3e8, { r: 0.5 }); for (const [w, h, x, y] of [[1.7, 0.1, wx, 3.35], [1.7, 0.14, wx, 1.57], [0.1, 1.8, wx - 0.8, 2.45], [0.1, 1.8, wx + 0.8, 2.45], [0.06, 1.7, wx, 2.45], [1.6, 0.06, wx, 2.45]]) G.add(rbox(w, h, 0.08, fr, x, y, -2.54, 0.02));
  const wl = new THREE.SpotLight(0xffd9a0, 18, 9, 0.6, 0.8, 1.4); wl.position.set(wx, 2.6, -2.2); wl.target.position.set(wx + 1.2, 0, 0.5); G.add(wl); G.add(wl.target);
  // desk + laptop
  const dx = cfg.deskX ?? 0.4, dz = -1.35;
  const wood = painted({ base: '#7a4f2e', pattern: 'planks', n: 4, seed: 306 });
  G.add(outline(rbox(2.0, 0.08, 0.95, wood, dx, 0.78, dz, 0.02), 1.01));
  for (const [ox, oz] of [[-0.9, -0.38], [0.9, -0.38], [-0.9, 0.38], [0.9, 0.38]]) G.add(rbox(0.07, 0.76, 0.07, std(0x4a2e1a), dx + ox, 0.38, dz + oz, 0.01));
  G.add(rbox(0.55, 0.6, 0.85, wood, dx + 0.65, 0.42, dz, 0.03));
  if (cfg.screen !== false) {
    const lap = new THREE.Group(); lap.position.set(dx - 0.15, 0.82, dz - 0.05); G.add(lap);
    lap.add(outline(rbox(0.62, 0.025, 0.42, std(0x9aa6b2, { r: 0.35, m: 0.6 }), 0, 0.0, 0.08, 0.01), 1.02));
    const lid = new THREE.Group(); lid.position.set(0, 0.0, -0.13); lid.rotation.x = -0.25; lap.add(lid);
    lid.add(rbox(0.62, 0.4, 0.02, std(0x9aa6b2, { r: 0.35, m: 0.6 }), 0, 0.2, -0.01, 0.01));
    const c = document.createElement('canvas'); c.width = 768; c.height = 480; const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.35), new THREE.MeshBasicMaterial({ map: tex })); scr.position.set(0, 0.2, 0.002); lid.add(scr);
    G.userData.canvases = G.userData.canvases || {}; G.userData.canvases.screen = { canvas: c, tex, w: 768, h: 480, group: lid };
    lamp(dx - 0.15, 1.1, dz + 0.3, 0x9fdcff, 0.8, 1.5, G);
  }
  // mug + papers on desk
  G.add(outline(cyl(0.06, 0.055, 0.13, std(0xd9342b, { r: 0.4 }), dx + 0.55, 0.885, dz + 0.15, 16), 1.06));
  for (let i = 0; i < 3; i++) { const p = rbox(0.3, 0.012, 0.4, std(0xf6efd8), dx + 0.4 + i * 0.02, 0.83 + i * 0.012, dz - 0.15, 0.003); p.rotation.y = 0.1 * i; G.add(p); }
  // chair
  const ch = new THREE.Group(); const cm = std(cfg.chair || 0x2f5fd0, { r: 0.5 }); ch.add(outline(rbox(0.55, 0.08, 0.55, cm, 0, 0.5, 0, 0.03), 1.02)); ch.add(outline(rbox(0.55, 0.6, 0.07, cm, 0, 0.85, 0.26, 0.03), 1.02)); ch.add(cyl(0.03, 0.03, 0.45, std(0x231a17), 0, 0.25, 0)); ch.add(cyl(0.25, 0.25, 0.04, std(0x231a17), 0, 0.03, 0));
  ch.position.set(dx - 0.2, 0, dz + 0.85); ch.rotation.y = 0.2; if (!cfg.noChair) G.add(ch); G.userData.chair = ch;
  // wall clock
  const ck = cfg.clock || { r: 0.42, x: 0.4, y: 3.35 }; clock(G, ck.r, ck.x, ck.y, -2.52);
  // board / poster (dynamic)
  const b = cfg.board || { w: 1.5, h: 1.9, pw: 760, ph: 960, x: 2.35, y: 2.2 };
  dynCanvas(G, 'board', b.w, b.h, b.pw, b.ph, b.x, b.y, -2.5, 0, true, false);
  // bookshelf on left wall
  const bs = new THREE.Group(); const bw = painted({ base: '#6b4226', pattern: 'planks', n: 2, seed: 307 });
  bs.add(rbox(0.4, 2.4, 1.6, bw, 0, 1.2, 0, 0.02)); const r = mulberry32(308); const cols = ['#d9342b', '#2f5fd0', '#7ED116', '#f5c518', '#844947', '#f6f3e8', '#2fb5a6'];
  for (let s = 0; s < 4; s++) { bs.add(rbox(0.42, 0.04, 1.56, std(0x4a2e1a), 0.02, 0.35 + s * 0.55, 0, 0.01)); let z = -0.7; while (z < 0.66) { const t = 0.05 + r() * 0.07, h = 0.3 + r() * 0.15; bs.add(rbox(0.28, h, t, std(new THREE.Color(cols[Math.floor(r() * cols.length)]).getHex(), { r: 0.7 }), 0.06, 0.37 + s * 0.55 + h / 2, z + t / 2, 0.01)); z += t + 0.01; } }
  bs.position.set(-3.35, 0, -0.9); G.add(bs);
  G.add(plant(-2.9, -2.1)); G.add(plant(3.0, -1.9));
  // rug
  const rc = document.createElement('canvas'); rc.width = rc.height = 256; const rg = rc.getContext('2d'); rg.fillStyle = cfg.rug || '#2fb5a6'; rg.fillRect(0, 0, 256, 256); rg.strokeStyle = '#f6f3e8'; rg.lineWidth = 10; rg.strokeRect(18, 18, 220, 220); rg.lineWidth = 4; rg.strokeRect(36, 36, 184, 184);
  const rt = new THREE.CanvasTexture(rc); rt.colorSpace = THREE.SRGBColorSpace; G.add(plane(2.6, 1.8, new THREE.MeshStandardMaterial({ map: rt, roughness: 0.95 }), 0.2, 0.004, 0.1, 0, -Math.PI / 2));
  // floor lamp
  G.add(cyl(0.025, 0.025, 1.7, std(0x231a17, { m: 0.5 }), 2.9, 0.85, 0.2)); G.add(cyl(0.2, 0.22, 0.04, std(0x231a17), 2.9, 0.02, 0.2));
  const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.28, 0.3, 20, 1, true), std(0xf5c518, { x: { side: THREE.DoubleSide, emissive: 0x6a4a00, emissiveIntensity: 0.5 } })); sh.position.set(2.9, 1.75, 0.2); G.add(sh); lamp(2.9, 1.6, 0.2, 0xffd38a, 2.5, 4, G);
  // lights
  G.add(new THREE.HemisphereLight(0xfff1dc, 0x6a4a3a, 0.8));
  const key = new THREE.SpotLight(0xffe6c0, 50, 16, 0.8, 0.6, 1.5); key.position.set(1.6, 4.6, 3.2); key.target.position.set(0.3, 0.8, -1.5); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0004; key.shadow.normalBias = 0.02; G.add(key); G.add(key.target);
  G.add(dust(120, [-3, 3, 0.3, 4, -2.4, 2], 309));
  G.userData.keyLight = key; G.userData.lightX = 0.5; G.userData.tint = [1.0, 0.97, 0.92];
  return G;
}

// ------------------------------------------------------------- HALL (records / depository / fund back office)
// cfg: { x, sign, endBoard:{w,h,pw,ph}, piles:true, counter:true }
export function buildHall(root, cfg = {}) {
  const G = new THREE.Group(); G.position.set(cfg.x ?? 500, 0, 0); root.add(G);
  G.add(plane(13, 24, painted({ base: '#8b8378', pattern: 'tiles', n: 8, seed: 401, repeat: [3, 6], grime: 0 }, { roughness: 0.45 }), 0, 0, -6, 0, -Math.PI / 2));
  const wall = painted({ base: cfg.wall || '#5f7a6e', pattern: 'panels', n: 4, m: 2, seed: 402, repeat: [3, 1] }, { roughness: 0.6 });
  G.add(plane(24, 5, wall, -4.2, 2.5, -6, Math.PI / 2)); G.add(plane(24, 5, wall, 4.2, 2.5, -6, -Math.PI / 2)); G.add(plane(9, 5, wall, 0, 2.5, -16.6)); G.add(plane(9, 5, wall, 0, 2.5, 5, Math.PI));
  G.add(plane(9, 24, std(0x3a3530), 0, 4.8, -6, 0, Math.PI / 2));
  // cabinet rows both sides
  const cabM = painted({ base: cfg.cab || '#9aa6b2', pattern: 'panels', n: 1, m: 4, seed: 403 }, { roughness: 0.45, metalness: 0.35 });
  const hand = std(0xd2a843, { r: 0.3, m: 0.85 }); const labM = std(0xf6f3e8);
  for (const sx of [-1, 1]) for (let i = 0; i < 9; i++) {
    const z = 2.2 - i * 2.0; const x = sx * 2.9;
    G.add(outline(rbox(1.2, 3.2, 1.8, cabM, x, 1.6, z, 0.04), 1.01));
    for (let d = 0; d < 5; d++) { const y = 0.4 + d * 0.62; G.add(rbox(0.06, 0.05, 0.26, hand, x - sx * 0.62, y, z, 0.01)); G.add(rbox(0.02, 0.12, 0.3, labM, x - sx * 0.61, y + 0.12, z, 0.005)); G.add(rbox(0.02, 0.02, 1.7, std(0x6e7884), x - sx * 0.605, y + 0.3, z, 0.005)); }
  }
  // paper piles (toggle)
  const piles = new THREE.Group(); G.add(piles); G.userData.piles = piles;
  const pm = std(0xf6efd8, { r: 0.9 }); const r = mulberry32(404);
  for (let i = 0; i < 26; i++) { const x = (r() - 0.5) * 3.6, z = 1.5 - r() * 15, n = 3 + Math.floor(r() * 9); for (let k = 0; k < n; k++) { const p = rbox(0.42, 0.06, 0.32, pm, x + (r() - 0.5) * 0.05, 0.03 + k * 0.062, z + (r() - 0.5) * 0.05, 0.004); p.rotation.y = (r() - 0.5) * 0.5; piles.add(p); } }
  // loose sheets on top
  for (let i = 0; i < 30; i++) { const p = plane(0.3, 0.4, std(0xfbf6e4, { x: { side: THREE.DoubleSide } }), (r() - 0.5) * 3.8, 0.01 + r() * 0.01, 1.8 - r() * 15, r() * 6, -Math.PI / 2); piles.add(p); }
  piles.visible = !!cfg.piles;
  // end board + clock
  const eb = cfg.endBoard || { w: 3.2, h: 1.9, pw: 1024, ph: 608 };
  dynCanvas(G, 'board', eb.w, eb.h, eb.pw, eb.ph, 0, eb.y ?? 2.45, -16.5, 0, true, true);
  clock(G, 0.38, 0, cfg.clockY ?? 4.15, -16.5);
  if (cfg.sign) G.add(sign(2.6, 0.42, { w: 1024, h: 166, bg: '#1d2a4d', fg: '#f6f3e8', border: '#c9a23f', text: cfg.sign, size: 74, seed: 405 }, 0, 4.15, 4.9, Math.PI));
  // counter near front (for queues)
  if (cfg.counter !== false) {
    const ct = new THREE.Group(); const wm = painted({ base: '#6b4a2e', pattern: 'planks', n: 4, seed: 406 });
    ct.add(outline(rbox(2.4, 1.05, 0.6, wm, 0, 0.525, 0, 0.04), 1.01)); ct.add(rbox(2.55, 0.07, 0.75, std(0x3d2a1a), 0, 1.08, 0, 0.02));
    ct.add(sign(1.3, 0.34, { w: 768, h: 200, bg: '#f6f3e8', fg: '#231a17', text: cfg.counterText || 'ORDERS', size: 110, seed: 407 }, 0, 0.62, 0.32));
    const tray = rbox(0.5, 0.08, 0.36, std(0x9aa6b2, { m: 0.6, r: 0.4 }), -0.6, 1.15, 0, 0.01); ct.add(tray);
    const stack = new THREE.Group(); ct.add(stack); G.userData.trayStack = stack; for (let k = 0; k < 14; k++) { const p = rbox(0.4, 0.012, 0.3, pm, -0.6 + (k % 3 - 1) * 0.01, 1.2 + k * 0.014, 0, 0.002); stack.add(p); }
    ct.position.set(0, 0, cfg.counterZ ?? -11.5); G.add(ct); G.userData.counter = ct;
  }
  // lights
  for (let z = 3; z > -16; z -= 3.2) { G.add(rbox(1.3, 0.08, 0.35, new THREE.MeshBasicMaterial({ color: 0xfff0d0 }), 0, 4.7, z, 0.03)); lamp(0, 4.2, z, 0xffe2b0, 8, 7, G); }
  G.add(pipe(23, 0.07, std(0x8a6a44, { r: 0.4, m: 0.6 }), -3.9, 4.4, -6, 'z'));
  G.add(new THREE.HemisphereLight(0xfff0d8, 0x40382e, 0.7));
  const key = new THREE.SpotLight(0xffe6b8, 60, 22, 0.9, 0.7, 1.5); key.position.set(1.0, 4.5, -2); key.target.position.set(0, 0, -8); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0004; key.shadow.normalBias = 0.02; G.add(key); G.add(key.target);
  G.add(dust(220, [-3.5, 3.5, 0.3, 4.4, -15, 3], 408, 0xfff0c8, 0.03));
  G.userData.keyLight = key; G.userData.lightX = 0.4; G.userData.tint = [1.0, 0.97, 0.9];
  return G;
}

// ------------------------------------------------------------- STREET 2 (configurable chalkboard + shop sign)
export function buildStreet2(root, cfg = {}) {
  const G = new THREE.Group(); G.position.set(cfg.x ?? 600, 0, 0); root.add(G);
  G.add(plane(16, 6, painted({ base: '#cfc6b6', pattern: 'tiles', n: 6, seed: 501, repeat: [6, 2.2], grime: 0, cracks: 3 }, { roughness: 0.8 }), 0, 0, -1, 0, -Math.PI / 2));
  G.add(plane(16, 8, painted({ base: '#4a4a50', pattern: 'asphalt', seed: 502, grime: 0 }), 0, -0.15, 6, 0, -Math.PI / 2));
  G.add(rbox(16, 0.16, 0.25, std(0xb9b2a4), 0, -0.07, 2.05, 0.03));
  const brick = painted({ base: cfg.brick || '#4f7fa8', pattern: 'brick', rows: 30, cols: 6, mortar: '#e0d2bb', seed: 503, grime: 0.15 });
  G.add(rbox(16, 7, 0.5, brick, 0, 3.5, -4.0, 0.05));
  const glass = new THREE.MeshStandardMaterial({ color: 0x9ec9e6, roughness: 0.12, metalness: 0.4, emissive: 0x1c2e3c, emissiveIntensity: 0.5 });
  for (const x of [-5.5, -2, 4, 6.5]) { G.add(rbox(1.6, 2.0, 0.08, glass, x, 1.6, -3.72, 0.02)); G.add(rbox(1.8, 0.12, 0.2, std(0xf6f3e8), x, 0.55, -3.68, 0.02)); G.add(rbox(1.8, 0.14, 0.2, std(0xf6f3e8), x, 2.65, -3.68, 0.02)); }
  for (const x of [-5.5, -2, 1, 4, 6.5]) G.add(rbox(1.0, 1.4, 0.08, glass, x, 4.8, -3.72, 0.02));
  const aw = document.createElement('canvas'); aw.width = 512; aw.height = 128; const ag = aw.getContext('2d'); for (let i = 0; i < 8; i++) { ag.fillStyle = i % 2 ? '#f6f3e8' : (cfg.awning || '#7ED116'); ag.fillRect(i * 64, 0, 64, 128); }
  const awt = new THREE.CanvasTexture(aw); awt.colorSpace = THREE.SRGBColorSpace;
  const awn = rbox(3.4, 0.08, 1.2, new THREE.MeshStandardMaterial({ map: awt, roughness: 0.7 }), -3.75, 3.0, -3.2, 0.02); awn.rotation.x = 0.35; G.add(awn);
  G.add(sign(2.4, 0.5, { w: 1024, h: 214, bg: '#004EBA', fg: '#f6f3e8', border: '#7DD2FD', text: cfg.shop || 'BLOK', size: 110, seed: 504 }, -3.75, 3.75, -3.7));
  G.add(rbox(1.1, 2.3, 0.1, painted({ base: '#d9342b', pattern: 'panels', n: 1, m: 2, seed: 505 }), 1.0, 1.15, -3.72, 0.03));
  const tr = new THREE.Group(); tr.add(cyl(0.12, 0.18, 2.6, std(0x5b3a24, { r: 0.9 }), 0, 1.3, 0)); const rnd = mulberry32(506); const lf = [std(0x7ED116, { r: 0.85 }), std(0x5fae2e, { r: 0.85 }), std(0x8fd43a, { r: 0.85 })];
  for (let i = 0; i < 14; i++) { const s = new THREE.Mesh(new THREE.IcosahedronGeometry(0.45 + rnd() * 0.35, 1), lf[i % 3]); s.position.set((rnd() - .5) * 1.8, 2.7 + rnd() * 1.4, (rnd() - .5) * 1.2); s.castShadow = true; s.receiveShadow = true; tr.add(s); }
  tr.position.set(4.6, 0, -1.8); G.add(tr); G.add(rbox(1.0, 0.25, 1.0, std(0x8a8378), 4.6, 0.12, -1.8, 0.04));
  const wood = painted({ base: '#9b6a3e', pattern: 'planks', n: 3, seed: 507 });
  G.add(rbox(1.6, 0.08, 0.45, wood, -4.8, 0.48, -2.6, 0.02)); G.add(rbox(1.6, 0.4, 0.06, wood, -4.8, 0.8, -2.85, 0.02));
  for (const x of [-5.5, -4.1]) G.add(rbox(0.06, 0.48, 0.4, std(0x2b2f36, { m: 0.6 }), x, 0.24, -2.6, 0.01));
  G.add(cyl(0.07, 0.09, 3.6, std(0x2b2f36, { m: 0.6, r: 0.4 }), -6.2, 1.8, 0.9)); G.add(rbox(0.35, 0.4, 0.35, std(0x2b2f36, { m: 0.6 }), -6.2, 3.7, 0.9, 0.06));
  G.add(outline(cyl(0.13, 0.15, 0.55, std(0xd9342b, { r: 0.4 }), 2.6, 0.28, 0.9), 1.06));
  G.add(plant(-1.0, -3.3));
  const ab = new THREE.Group(); const fr = std(0x6b4a2e, { r: 0.7 });
  const chalk = signTexture({ w: 768, h: 1024, bg: '#26332b', fg: '#f6f3e8', border: '#6b4a2e', lines: cfg.chalk || [['A FUND', 120], ['OF YOUR', 120], ['OWN', 200, '#ffd84a'], ['NO MINIMUM', 96, '#7ED116']], seed: 508 });
  const bm = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.2), new THREE.MeshStandardMaterial({ map: chalk, roughness: 0.9 }));
  const front = new THREE.Group(); front.add(rbox(1.0, 1.3, 0.05, fr, 0, 0, -0.03, 0.02)); front.add(bm); bm.position.z = 0.001; front.position.set(0, 0.68, 0.22); front.rotation.x = -0.18; ab.add(front);
  const back = rbox(1.0, 1.3, 0.05, fr, 0, 0.68, -0.22, 0.02); back.rotation.x = 0.18; ab.add(back);
  ab.children.forEach((c) => { if (c.isMesh) outline(c, 1.03); });
  ab.position.set(1.1, 0, 0.3); ab.rotation.y = -0.25; G.add(ab); G.userData.aframe = ab;
  const sc = document.createElement('canvas'); sc.width = 256; sc.height = 512; const sg = sc.getContext('2d'); const gr = sg.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, cfg.skyTop || '#5f9fe0'); gr.addColorStop(1, cfg.skyBot || '#d7ecf7'); sg.fillStyle = gr; sg.fillRect(0, 0, 256, 512);
  const skt = new THREE.CanvasTexture(sc); skt.colorSpace = THREE.SRGBColorSpace; G.add(new THREE.Mesh(new THREE.PlaneGeometry(60, 30), new THREE.MeshBasicMaterial({ map: skt })).translateZ(-12).translateY(12));
  G.add(new THREE.HemisphereLight(0xbfdcff, 0x8a6a4a, 1.0));
  const sun = new THREE.DirectionalLight(0xffe9c4, 3.4); sun.position.set(5, 8, 6); sun.target.position.set(0, 0, -1); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -4, near: 1, far: 30 }); sun.shadow.bias = -0.0005; G.add(sun); G.add(sun.target);
  const leaves = []; const lr = mulberry32(509); const lm2 = new THREE.MeshStandardMaterial({ color: 0xd98a2e, side: THREE.DoubleSide, roughness: 0.8 });
  for (let i = 0; i < 26; i++) { const l = new THREE.Mesh(new THREE.CircleGeometry(0.06, 5), i % 2 ? lm2 : std(0x8fd43a, { x: { side: THREE.DoubleSide } })); l.scale.y = 0.55; l.userData = { x: 1 + lr() * 7, z: -2.5 + lr() * 3, ph: lr() * 10, sp: 0.25 + lr() * 0.2 }; G.add(l); leaves.push(l); }
  G.userData.leaves = leaves;
  G.userData.keyLight = sun; G.userData.lightX = 0.7; G.userData.tint = [1, 0.99, 0.95];
  return G;
}
