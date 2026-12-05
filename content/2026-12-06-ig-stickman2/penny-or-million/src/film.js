// R4 "The penny or the million" (BLOK Capital, Instagram 9:16, stickman 3D)
import { clamp, easeOutBack, easeOutCubic, lerp } from './util.js';

export const CAST = {
  pip: { color: '#2fb5a6', outfit: 'hoodie', hair: 'tuft', hairColor: '#7a4a24', bodyW: 0.95, bodyH: 0.95, seed: 3 },
  host: { color: '#844947', outfit: 'suit', tie: '#f5c518', hair: 'cap', hairColor: '#2b1d16', bodyW: 1.0, bodyH: 1.08, seed: 15 },
  st1: { color: '#f28a2e', outfit: 'hoodie', hair: 'beanie', hatColor: '#004EBA', bodyW: 1.0, bodyH: 1.0, seed: 9 },
  st2: { color: '#f5c518', outfit: 'uniform', hair: 'bun', hairColor: '#2b1d16', bodyW: 0.92, bodyH: 1.0, seed: 11 },
  aud: { color: '#7d4fc9', outfit: 'hoodie', hair: 'buzz', hairColor: '#3a2418', bodyW: 1.0, bodyH: 1.05, seed: 7 },
};
export const EMPH = [[0, 5], [0, 10], [1, 3], [5, 3], [6, 3], [7, 7], [9, 4], [9, 6]];
export const SETCFG = {
  office: { type: 'office', x: 400, wall: '#f2d58a', wall2: '#e6c470', rug: '#004EBA', chair: 0x004EBA, screen: false, noChair: true, floor: '#8a5a34' },
  hall: { type: 'hall', x: 500, endBoard: { w: 2.3, h: 2.72, pw: 800, ph: 946, y: 2.2 }, clockY: 4.25, sign: 'THE PENNY COUNTER', counter: false, wall: '#2f5a7a', cab: '#d8c08a' },
  street2: { type: 'street2', x: 600, shop: 'BLOK', brick: '#c96a4b', awning: '#7ED116', chalk: [['ANYONE', 140, '#ffd84a'], ['CAN START', 110], ['AND LEARN', 110], ['NO MINIMUM', 96, '#7ED116']] },
};
export const HOOK = [['$1,000,000 TODAY', '#ffffff', 92], ['OR 1¢ DOUBLED', '#ffd84a', 104], ['FOR 30 DAYS?', '#ffd84a', 104]];
export const FOOT = [{ l0: 2, l1: 8, text: 'Math: 1¢ doubled daily, day 1 = 1¢. A puzzle, not an investment.' }, { l0: 8, l1: 9, text: 'Investments can lose value. Past results do not predict future ones.' }];
export const IRIS = [0.5, 0.42];

const F = (LS, l, f) => LS(l) + f * (LS(l + 1) - LS(l));
function T(g, s, x, y, size, col = '#231a17', w = 800, align = 'center') { g.font = `${w} ${size}px Poppins`; g.fillStyle = col; g.textAlign = align; g.textBaseline = 'middle'; g.fillText(s, x, y); }
function stamp(g, s, x, y, k, col = '#d9342b', size = 84, rot = -0.08) { if (k <= 0) return; const sc = lerp(1.8, 1, easeOutBack(clamp(k, 0, 1))); g.save(); g.translate(x, y); g.rotate(rot); g.scale(sc, sc); g.globalAlpha = clamp(k * 3, 0, 1); g.font = `900 ${size}px Poppins`; const w = g.measureText(s).width + 50; g.strokeStyle = col; g.lineWidth = 10; g.strokeRect(-w / 2, -size * 0.7, w, size * 1.4); g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 0, 4); g.restore(); }
function paper(g, w, h, bg = '#f6efd8') { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = '#b8893a'; g.lineWidth = 12; g.strokeRect(14, 14, w - 28, h - 28); }
const val = (d) => 0.01 * Math.pow(2, d - 1);
const money = (v) => v < 100 ? '$' + v.toFixed(2) : v < 1e6 ? '$' + Math.round(v).toLocaleString('en-US') : '$' + (v / 1e6).toFixed(2) + 'M';

export const DRAW = {
  'office.board': (g, t, shot, { LS, C }) => {
    const w = C.w, h = C.h; g.fillStyle = '#1e3a2c'; g.fillRect(0, 0, w, h); g.strokeStyle = '#8a5a34'; g.lineWidth = 26; g.strokeRect(13, 13, w - 26, h - 26);
    const end = t >= LS(9);
    T(g, end ? 'YOUR PICK?' : 'PICK ONE', w / 2, 110, 76, '#f6f3e8', 900);
    T(g, 'A', 130, 300, 150, '#7DD2FD', 900); T(g, '$1,000,000', 470, 270, 74, '#f6f3e8', 900); T(g, 'TODAY', 470, 350, 60, '#f6f3e8', 700);
    g.fillStyle = 'rgba(246,243,232,0.4)'; g.fillRect(60, 450, w - 120, 6);
    T(g, 'B', 130, 600, 150, '#ffd84a', 900); T(g, '1¢, DOUBLED', 470, 570, 66, '#f6f3e8', 900); T(g, 'EVERY DAY', 470, 640, 56, '#f6f3e8', 700); T(g, 'FOR 30 DAYS', 470, 705, 56, '#f6f3e8', 700);
    if (end) { T(g, 'COMMENT', w / 2, 840, 70, '#7ED116', 900); T(g, 'A OR B', w / 2, 915, 70, '#7ED116', 900); }
    else if (t >= LS(1) && t < LS(2)) stamp(g, 'PIP: A', w / 2, 860, (t - LS(1)) / 0.15, '#ff5a5a', 70, -0.05);
  },
  'hall.board': (g, t, shot, { LS, C }) => {
    const w = C.w, h = C.h; paper(g, w, h, '#eef3f6');
    let day = 1;
    const keys = [[LS(2), 10], [LS(3), 20], [LS(5), 28], [LS(6), 30]];
    for (let i = 0; i < keys.length; i++) { if (t >= keys[i][0]) { const prev = i ? keys[i - 1][1] : 1; const k = clamp((t - keys[i][0]) / 0.8, 0, 1); day = Math.round(lerp(prev, keys[i][1], easeOutCubic(k))); } }
    if (t >= LS(7)) { // the curve
      T(g, 'HALF OF IT CAME', w / 2, 90, 58, '#231a17', 900); T(g, 'ON THE LAST DAY', w / 2, 160, 58, '#d9342b', 900);
      const x0 = 70, y0 = 860, bw = (w - 140) / 30, hm = 600;
      const n = Math.min(30, Math.floor(1 + 29 * clamp((t - LS(7)) / 1.6, 0, 1)));
      for (let d = 1; d <= n; d++) { const bh = Math.max(2, hm * val(d) / val(30)); g.fillStyle = d === 30 ? '#d9342b' : d >= 28 ? '#f28a2e' : '#1f8a3a'; g.fillRect(x0 + (d - 1) * bw + 2, y0 - bh, bw - 4, bh); }
      g.fillStyle = '#231a17'; g.fillRect(x0, y0, w - 140, 6); T(g, 'DAY 1', x0 + 40, y0 + 45, 34, '#231a17', 800); T(g, 'DAY 30', w - 120, y0 + 45, 34, '#231a17', 800);
      return;
    }
    T(g, 'DAY', w / 2, 110, 80, '#004EBA', 900); T(g, String(day), w / 2, 250, 190, '#004EBA', 900);
    const v = val(day); T(g, 'PENNY:', w / 2, 430, 60, '#6b4a2e', 900); T(g, money(v), w / 2, 540, v >= 1e6 ? 120 : 110, v >= 1e6 ? '#1f8a3a' : '#231a17', 900);
    // bar vs the million line
    const bx = 90, by = 620, bw = w - 180; g.fillStyle = '#e6dcc4'; g.fillRect(bx, by, bw, 70); const fr = clamp(v / 5.37e6, 0, 1); g.fillStyle = '#1f8a3a'; g.fillRect(bx, by, Math.max(4, bw * fr), 70);
    const mx = bx + bw * (1e6 / 5.37e6); g.fillStyle = '#d9342b'; g.fillRect(mx - 4, by - 30, 8, 130); T(g, '$1M', mx, by + 140, 44, '#d9342b', 900);
    if (day >= 28) stamp(g, 'PASSED $1M', w / 2, 820, (t - LS(5) - 0.8) / 0.15, '#1f8a3a', 64, -0.05);
  },
};

export function makeShots(W, LS, END) {
  const sh = []; const S = (o) => sh.push(o);
  const crowd = (extra = []) => [
    { c: 'st1', pos: [-1.3, 0, -8.6], pose: 'hip', look: 1, faces: [[0, 'dot raised line']] },
    { c: 'st2', pos: [1.35, 0, -9.0], pose: 'hold', prop: 'paper', look: -1, faces: [[0, 'side flat line']] },
    { c: 'aud', pos: [1.0, 0, -7.6], pose: 'hip', look: -1, faces: [[0, 'squint flat smirk']] }, ...extra];
  const BOARD = (x = 0) => ({ from: [x, 2.0, -11.3], to: [x * 0.5, 2.0, -11.9], look: [0, 1.72, -16.5], fov: 48 });
  S({ id: 's01 host offers the choice', t: 0, set: 'office',
    cam: { from: [0.3, 1.35, 2.3], to: [0.55, 1.35, 1.9], look: [1.2, 1.25, -1.0], fov: 54 },
    actors: [{ c: 'host', pos: [1.5, 0, -0.75], pose: 'point', look: -1, faces: [[0, 'smug raised smirk']] },
      { c: 'pip', pos: [0.45, 0, -0.35], pose: 'stand', look: 1, faces: [[0, 'wide raised o']] }] });
  S({ id: 's02 board: A or B', t: F(LS, 0, 0.45), set: 'office',
    cam: { from: [2.2, 2.0, 0.4], to: [2.3, 2.05, 0.1], look: [2.35, 2.15, -2.5], fov: 46 } });
  S({ id: 's03 Pip takes the million', t: LS(1), set: 'office', trans: 'whip',
    cam: { from: [0.85, 1.2, 1.5], to: [0.8, 1.2, 1.3], look: [0.6, 1.05, -0.35], fov: 46 },
    actors: [{ c: 'pip', pos: [0.45, 0, -0.35], pose: 'fist', look: 1, faces: [[0, 'happy raised grin sparkle']] },
      { c: 'host', pos: [1.5, 0, -0.75], pose: 'shrug', look: -1, faces: [[0, 'smug flat smirk']] }] });
  S({ id: 's04 hall: day 10', t: LS(2), set: 'hall', trans: 'whip', cam: BOARD(-0.3) });
  S({ id: 's05 board: day 20', t: LS(3), set: 'hall', cam: BOARD(0.3) });
  S({ id: 's06 Pip smug in the hall', t: LS(4), set: 'hall',
    cam: { from: [0.8, 1.3, -4.8], to: [0.6, 1.3, -5.2], look: [0, 1.05, -7.6], fov: 48 },
    actors: crowd([{ c: 'pip', pos: [0, 0, -7.6], pose: 'hip', prop: 'bill', look: 1, faces: [[0, 'smug raised smirk']] }]) });
  S({ id: 's07 board: day 28 passes $1M', t: LS(5), set: 'hall', trans: 'flash', cam: BOARD(-0.2) });
  S({ id: 's08 board: day 30', t: LS(6), set: 'hall', cam: BOARD(0.2) });
  S({ id: 's09 Pip shock', t: F(LS, 6, 0.55), set: 'hall',
    cam: { from: [0.25, 1.3, -5.6], to: [0.2, 1.28, -5.9], look: [0, 1.1, -7.6], fov: 44 },
    actors: crowd([{ c: 'pip', pos: [0, 0, -7.6], pose: 'shock', look: 0, faces: [[0, 'wide worried o sweat']] }]) });
  S({ id: 's10 board: the curve', t: LS(7), set: 'hall', trans: 'dissolve', cam: BOARD(0) });
  S({ id: 's11 street: time beats a big start', t: LS(8), set: 'street2', trans: 'dissolve',
    cam: { from: [-2.6, 1.0, 1.9], to: [-1.2, 1.0, 1.7], look: 'a0', fov: 48 },
    actors: [{ c: 'pip', pos: [-3.0, 0, -0.6], to: [-1.0, 0, -0.6], pose: 'holdR', prop: 'coin', walking: true, look: 1, faces: [[0, 'happy raised smile']] }] });
  S({ id: 's12 chalkboard', t: F(LS, 8, 0.55), set: 'street2',
    cam: { from: [0.6, 1.0, 2.3], to: [0.75, 0.95, 1.95], look: [1.1, 0.75, 0.4], fov: 46 },
    actors: [{ c: 'pip', pos: [0.25, 0, 0.45], pose: 'point', look: 1, faces: [[0, 'happy raised grin']] }] });
  S({ id: 's13 office: comment A or B', t: LS(9), set: 'office', iris: true, trans: 'dissolve',
    cam: { from: [1.5, 1.5, 1.9], to: [1.65, 1.5, 1.55], look: [2.1, 1.55, -2.0], fov: 54 },
    actors: [{ c: 'pip', pos: [1.55, 0, -1.0], pose: 'wave', look: 0, talk: 9, faces: [[0, 'happy raised talk']] }] });
  for (let i = 0; i < sh.length; i++) sh[i].t1 = i < sh.length - 1 ? sh[i + 1].t : END;
  return sh;
}
export function UPDATE(shot, t, G) { if (shot.set === 'hall' && G.userData.piles) G.userData.piles.visible = false; }
export const RIM = {};
