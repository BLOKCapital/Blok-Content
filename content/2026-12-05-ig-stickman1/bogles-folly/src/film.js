// R3 "Bogle's Folly" (BLOK Capital, Instagram 9:16, stickman 3D)
import { clamp, easeOutBack, easeInOutSine, easeOutCubic, lerp } from './util.js';

export const CAST = {
  pip: { color: '#2fb5a6', outfit: 'hoodie', hair: 'tuft', hairColor: '#7a4a24', bodyW: 0.95, bodyH: 0.95, seed: 3 },
  jb: { color: '#4a5a78', outfit: 'suit', tie: '#d9342b', hair: 'bald', hairColor: '#b9b9b9', bodyW: 1.0, bodyH: 1.12, seed: 21 },
  sly: { color: '#844947', outfit: 'suit', tie: '#f5c518', hair: 'cap', hairColor: '#2b1d16', bodyW: 1.0, bodyH: 1.05, seed: 15 },
  clk: { color: '#3c5a7a', outfit: 'suit', tie: '#7ED116', hair: 'buzz', hairColor: '#3a2418', glasses: true, mustache: true, bodyW: 1.05, bodyH: 1.1, seed: 13 },
  st1: { color: '#f28a2e', outfit: 'hoodie', hair: 'beanie', hatColor: '#004EBA', bodyW: 1.0, bodyH: 1.0, seed: 9 },
  st2: { color: '#f5c518', outfit: 'uniform', hair: 'bun', hairColor: '#2b1d16', bodyW: 0.92, bodyH: 1.0, seed: 11 },
  aud: { color: '#7d4fc9', outfit: 'hoodie', hair: 'buzz', hairColor: '#3a2418', bodyW: 1.0, bodyH: 1.05, seed: 7 },
};
export const EMPH = [[0, 17], [1, 4], [2, 9], [3, 8], [4, 3], [4, 9], [5, 7], [7, 12], [8, 10], [8, 17]];
export const SETCFG = {
  office: { type: 'office', x: 400, wall: '#b88a5a', wall2: '#a67a4c', rug: '#844947', chair: 0x844947, screen: false, noChair: true, floor: '#6b4226', skyTop: '#7fb0d8', skyBot: '#e8d9b0' },
  hall: { type: 'hall', x: 500, endBoard: { w: 2.3, h: 2.72, pw: 800, ph: 946, y: 2.2 }, clockY: 4.25, sign: 'THE WHOLE MARKET · ONE DRAWER EACH', counter: false, wall: '#3f6a5a', cab: '#c9b48a' },
  street2: { type: 'street2', x: 600, shop: 'BLOK', brick: '#8d6e9e', awning: '#7ED116', chalk: [['A FUND', 120], ['OF YOUR', 120], ['OWN', 200, '#ffd84a'], ['NO MINIMUM', 96, '#7ED116']] },
};
export const HOOK = [['A WALL STREET POSTER:', '#ffffff', 80], ['INDEX FUNDS ARE', '#ffffff', 84], ['UN-AMERICAN!', '#ff5a5a', 116]];
export const FOOT = [{ l0: 0, l1: 1, text: 'Poster by a Wall Street research firm, 1970s' }, { l0: 3, l1: 5, text: 'Sources: Morningstar; Vanguard "50 years of indexing"' }, { l0: 5, l1: 6, text: 'Source: Morningstar, US fund assets, Jan 2024' }];
export const IRIS = [0.5, 0.42];

function T(g, s, x, y, size, col = '#231a17', w = 800, align = 'center') { g.font = `${w} ${size}px Poppins`; g.fillStyle = col; g.textAlign = align; g.textBaseline = 'middle'; g.fillText(s, x, y); }
function stamp(g, s, x, y, k, col = '#d9342b', size = 84, rot = -0.08) { if (k <= 0) return; const sc = lerp(1.8, 1, easeOutBack(clamp(k, 0, 1))); g.save(); g.translate(x, y); g.rotate(rot); g.scale(sc, sc); g.globalAlpha = clamp(k * 3, 0, 1); g.font = `900 ${size}px Poppins`; const w = g.measureText(s).width + 50; g.strokeStyle = col; g.lineWidth = 10; g.strokeRect(-w / 2, -size * 0.7, w, size * 1.4); g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 0, 4); g.restore(); }
function paper(g, w, h, bg = '#f6efd8') { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = '#b8893a'; g.lineWidth = 12; g.strokeRect(14, 14, w - 28, h - 28); }
function star(g, x, y, r, col) { g.fillStyle = col; g.beginPath(); for (let i = 0; i < 10; i++) { const rr = i % 2 ? r * 0.42 : r, a = i * Math.PI / 5 - Math.PI / 2; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.closePath(); g.fill(); }

export const DRAW = {
  'office.board': (g, t, shot, { W, LS, C }) => {
    const w = C.w, h = C.h;
    if (t < W(4, 7)) { // the poster
      g.fillStyle = '#f6f3e8'; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 7; i++) { g.fillStyle = i % 2 ? '#f6f3e8' : '#d9342b'; g.fillRect(0, 600 + i * 52, w, 52); }
      g.fillStyle = '#1d2a4d'; g.fillRect(0, 0, w, 200); for (let i = 0; i < 9; i++) star(g, 50 + i * 82, 100 + (i % 2) * 30, 26, '#f6f3e8');
      T(g, 'HELP STAMP OUT', w / 2, 270, 66, '#1d2a4d', 900); T(g, 'INDEX FUNDS!', w / 2, 360, 90, '#d9342b', 900);
      T(g, 'INDEX FUNDS ARE', w / 2, 460, 56, '#1d2a4d', 900); T(g, 'UN-AMERICAN!', w / 2, 540, 84, '#1d2a4d', 900);
      g.strokeStyle = '#231a17'; g.lineWidth = 10; g.strokeRect(5, 5, w - 10, h - 10);
    } else { // newspaper
      g.fillStyle = '#efe9da'; g.fillRect(0, 0, w, h); T(g, 'THE DAILY MARKET', w / 2, 80, 58, '#231a17', 900); g.fillStyle = '#231a17'; g.fillRect(40, 130, w - 80, 8);
      T(g, "BOGLE'S", w / 2, 280, 140, '#231a17', 900); T(g, 'FOLLY', w / 2, 430, 160, '#d9342b', 900);
      g.lineWidth = 4; for (let k = 0; k < 9; k++) { g.fillStyle = 'rgba(35,26,23,0.35)'; g.fillRect(60, 560 + k * 40, w - 120 - (k % 3) * 60, 12); }
    }
  },
  'hall.board': (g, t, shot, { W, LS, C }) => {
    const w = C.w, h = C.h;
    if (t < LS(3)) { // the idea
      paper(g, w, h, '#eef3f6'); T(g, 'THE IDEA', w / 2, 100, 84, '#004EBA', 900);
      const items = [[W(2, 0), 'STAR PICKER', false], [W(2, 4), 'GUESSING', false], [W(2, 6), 'WHOLE INDEX', true]];
      if (t < LS(2)) { T(g, 'BUY EVERY', w / 2, 360, 96, '#231a17', 900); T(g, 'STOCK IN', w / 2, 470, 96, '#231a17', 900); T(g, 'THE INDEX', w / 2, 580, 96, '#1f8a3a', 900); }
      else items.forEach(([tt, s, ok], i) => { if (t >= tt) { T(g, (ok ? '✓ ' : '✗ ') + s, w / 2, 300 + i * 170, 76, ok ? '#1f8a3a' : '#d9342b', 900); } });
    } else if (t < LS(5)) { // fundraising thermometer
      paper(g, w, h); T(g, '1976 FUNDRAISING', w / 2, 80, 60, '#231a17', 900);
      const x0 = 300, top = 190, bot = 820, tw = 120; g.fillStyle = '#e6dcc4'; g.beginPath(); g.roundRect(x0, top, tw, bot - top, 60); g.fill(); g.strokeStyle = '#231a17'; g.lineWidth = 8; g.stroke();
      T(g, 'GOAL $150M', x0 + tw + 30, top + 40, 52, '#231a17', 900, 'left'); g.fillStyle = '#231a17'; g.fillRect(x0 + tw, top + 36, 24, 8);
      const target = 11.3 / 150; let f = 0;
      if (t >= LS(4)) f = target * easeOutCubic(clamp((t - LS(4)) / 0.9, 0, 1));
      const fh = (bot - top) * f; g.fillStyle = '#d9342b'; g.beginPath(); g.roundRect(x0 + 8, bot - fh - 8, tw - 16, fh, 40); g.fill();
      g.beginPath(); g.arc(x0 + tw / 2, bot + 20, 80, 0, 7); g.fill(); g.stroke();
      if (t >= W(4, 3)) { T(g, '$11.3M', x0 + tw + 30, bot - fh - 20, 76, '#d9342b', 900, 'left'); }
      if (t < LS(4)) T(g, 'HOPING...', x0 + tw + 30, 500, 60, '#6b4a2e', 900, 'left');
      stamp(g, 'RAISED', w / 2 + 120, 650, (t - W(4, 3)) / 0.15, '#d9342b', 64, -0.1);
    } else { // 2024 crossover bars
      paper(g, w, h, '#eef3f6'); T(g, 'US FUND MONEY', w / 2, 90, 66, '#231a17', 900); T(g, 'JAN 2024', w / 2, 170, 56, '#6b4a2e', 900);
      const k = easeOutCubic(clamp((t - W(5, 6)) / 1.0, 0, 1)); const base = 820;
      const bars = [['INDEX', '#1f8a3a', lerp(0.3, 0.84, k)], ['PICKERS', '#7a4a24', lerp(0.86, 0.8, k)]];
      bars.forEach(([s, col, v], i) => { const x = 170 + i * 280, bw = 200, bh = 540 * v; g.fillStyle = col; g.fillRect(x, base - bh, bw, bh); g.strokeStyle = '#231a17'; g.lineWidth = 6; g.strokeRect(x, base - bh, bw, bh); T(g, s, x + bw / 2, base + 50, 50, '#231a17', 900); });
      stamp(g, 'MORE', 270, 300, (t - W(5, 7)) / 0.15, '#1f8a3a', 70, -0.08);
    }
  },
};
export const CLOCK = (t, shot) => 9 * 60 + 12 + t * 2;

export function makeShots(W, LS, END) {
  const sh = []; const S = (o) => sh.push(o);
  const critics = (f = 'happy raised shout') => [
    { c: 'sly', pos: [1.3, 0, 0.1], pose: 'pointL', look: -1, faces: [[0, f]] },
    { c: 'clk', pos: [-0.15, 0, 0.15], pose: 'facepalm', look: 1, faces: [[0, 'happy raised grin']] }];
  S({ id: 's01 Bogle + laughing critics + poster', t: 0, set: 'office',
    cam: { from: [0.45, 1.2, 3.2], to: [0.55, 1.2, 2.85], look: [0.6, 1.2, -0.5], fov: 52 },
    actors: [{ c: 'jb', pos: [0.55, 0, -0.35], pose: 'stand', look: 1, faces: [[0, 'dot raised line'], [W(0, 6), 'side worried line']] }, ...critics()] });
  S({ id: 's02 poster closeup', t: W(0, 11), set: 'office', snap: W(0, 17),
    cam: { from: [2.2, 2.15, -0.3], to: [2.3, 2.15, -0.55], look: [2.35, 2.15, -2.5], fov: 50 } });
  S({ id: 's03 John Bogle', t: LS(1), set: 'office', trans: 'flash',
    cam: { from: [0.25, 1.3, 1.45], to: [0.35, 1.3, 1.2], look: [0.55, 1.15, -0.35], fov: 46 },
    actors: [{ c: 'jb', pos: [0.55, 0, -0.35], pose: 'hip', look: 0, faces: [[0, 'happy raised smile']] }] });
  S({ id: 's04 every drawer in the index', t: W(1, 7), set: 'hall', trans: 'whip',
    cam: { from: [0.3, 1.5, 3.4], to: [0.15, 2.6, 2.2], look: [0, 1.4, -8], lookTo: [0, 1.8, -16], fov: 54 },
    actors: [{ c: 'jb', pos: [0.0, 0, -1.2], to: [0.0, 0, -3.2], pose: 'shrug', walking: true, look: 0, faces: [[0, 'happy raised grin']] },
      { c: 'st1', pos: [-1.55, 0, -4.2], pose: 'push', look: -1, faces: [[0, 'dot flat smile']] }, { c: 'st2', pos: [1.55, 0, -6.2], pose: 'push', look: 1, faces: [[0, 'dot flat smile']] }] });
  S({ id: 's05 board: the idea', t: W(1, 12), set: 'hall',
    cam: { from: [0.0, 2.0, -11.2], to: [0.0, 2.0, -11.8], look: [0, 1.72, -16.5], fov: 48 } });
  S({ id: 's06 board: hoping for $150M', t: LS(3), set: 'hall', trans: 'flash',
    cam: { from: [-0.3, 2.0, -11.3], to: [-0.1, 2.0, -11.9], look: [0, 1.72, -16.5], fov: 48 } });
  S({ id: 's07 board: raised $11.3M', t: LS(4), set: 'hall', snap: W(4, 3),
    cam: { from: [0.3, 2.0, -11.3], to: [0.1, 2.0, -11.8], look: [0, 1.72, -16.5], fov: 48 } });
  S({ id: 's08 critics: Bogle\'s Folly', t: W(4, 5), set: 'office',
    cam: { from: [1.0, 1.45, 2.3], to: [1.1, 1.45, 2.0], look: [1.8, 1.6, -2.0], fov: 52 },
    actors: [{ c: 'sly', pos: [1.7, 0, -0.3], pose: 'pointUp', look: -1, faces: [[0, 'happy raised shout']] }, { c: 'clk', pos: [0.75, 0, -0.1], pose: 'facepalm', look: 1, faces: [[0, 'happy raised grin']] }] });
  S({ id: 's09 board: 2024 index passes pickers', t: LS(5), set: 'hall', trans: 'dissolve',
    cam: { from: [0.0, 2.0, -11.0], to: [0.0, 2.0, -11.7], look: [0, 1.72, -16.5], fov: 48 } });
  S({ id: 's10 street: millions of regular people', t: LS(6), set: 'street2', trans: 'dissolve',
    cam: { from: [-0.3, 1.5, 4.8], to: [0.1, 1.45, 4.3], look: [0, 1.0, -1.0], fov: 58 },
    actors: [{ c: 'st1', pos: [-1.9, 0, -0.9], to: [-1.0, 0, -0.9], pose: 'holdR', prop: 'phone', walking: true, look: 1, faces: [[0, 'happy raised smile']] },
      { c: 'aud', pos: [1.6, 0, -1.4], to: [0.9, 0, -1.4], pose: 'jar', prop: 'jarSprout', walking: true, look: -1, faces: [[0, 'happy flat smile']] },
      { c: 'st2', pos: [-0.3, 0, -2.2], pose: 'wave', look: 0, faces: [[0, 'happy raised grin']] },
      { c: 'pip', pos: [0.4, 0, 0.0], pose: 'hip', look: 0, faces: [[0, 'happy raised smile']] }] });
  S({ id: 's11 Pip: judge how it works', t: LS(7), set: 'street2',
    cam: { from: [-0.25, 1.15, 2.1], to: [-0.15, 1.15, 1.8], look: [0.0, 1.0, -0.4], fov: 46 },
    actors: [{ c: 'pip', pos: [0.0, 0, -0.4], pose: 'pointUp', poses: [[W(7, 9), 'shrug']], look: 0, talk: 7, faces: [[0, 'smug raised talk'], [W(7, 9), 'happy raised talk']] }] });
  S({ id: 's12 BLOK chalkboard', t: LS(8), set: 'street2',
    cam: { from: [0.6, 1.0, 2.3], to: [0.75, 0.95, 1.95], look: [1.1, 0.75, 0.4], fov: 46 },
    actors: [{ c: 'pip', pos: [0.25, 0, 0.45], pose: 'point', look: 1, faces: [[0, 'happy raised grin']] }] });
  S({ id: 's13 follow', t: LS(9), set: 'street2', iris: true,
    cam: { from: [-0.3, 1.15, 2.4], to: [-0.1, 1.15, 2.1], look: [0.05, 1.0, 0.15], fov: 48 },
    actors: [{ c: 'pip', pos: [0.05, 0, 0.15], pose: 'wave', look: 0, talk: 9, faces: [[0, 'happy raised talk']] }] });
  for (let i = 0; i < sh.length; i++) sh[i].t1 = i < sh.length - 1 ? sh[i + 1].t : END;
  return sh;
}
export function UPDATE(shot, t, G) { if (shot.set === 'hall' && G.userData.piles) G.userData.piles.visible = false; }
export const RIM = {};
