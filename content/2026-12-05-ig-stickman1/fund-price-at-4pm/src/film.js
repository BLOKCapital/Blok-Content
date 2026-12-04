// R2 "The 10 AM fund order" (BLOK Capital, Instagram 9:16, stickman 3D)
import { clamp, easeOutBack, easeInOutSine, lerp } from './util.js';

export const CAST = {
  pip: { color: '#2fb5a6', outfit: 'hoodie', hair: 'tuft', hairColor: '#7a4a24', bodyW: 0.95, bodyH: 0.95, seed: 3 },
  st1: { color: '#f28a2e', outfit: 'hoodie', hair: 'beanie', hatColor: '#004EBA', bodyW: 1.0, bodyH: 1.0, seed: 9 },
  st2: { color: '#f5c518', outfit: 'uniform', hair: 'bun', hairColor: '#2b1d16', bodyW: 0.92, bodyH: 1.0, seed: 11 },
  aud: { color: '#7d4fc9', outfit: 'hoodie', hair: 'buzz', hairColor: '#3a2418', bodyW: 1.0, bodyH: 1.05, seed: 7 },
  clk: { color: '#3c5a7a', outfit: 'suit', tie: '#d9342b', hair: 'bald', hairColor: '#6b6b6b', glasses: true, mustache: true, bodyW: 1.05, bodyH: 1.1, seed: 13 },
  sly: { color: '#844947', outfit: 'suit', tie: '#f5c518', hair: 'cap', hairColor: '#2b1d16', bodyW: 1.0, bodyH: 1.05, seed: 15 },
};
export const EMPH = [[0, 5], [0, 14], [2, 4], [3, 6], [3, 7], [4, 6], [5, 11], [6, 5], [8, 5], [8, 7]];
export const SETCFG = {
  office: { type: 'office', x: 400, wall: '#bfe0d0', wall2: '#a9d1bf', rug: '#f28a2e', chair: 0xd9342b },
  hall: { type: 'hall', x: 500, endBoard: { w: 2.3, h: 2.72, pw: 800, ph: 946, y: 2.2 }, clockY: 4.25, sign: 'FUND OFFICE · ORDERS DESK', counterText: 'ORDERS', wall: '#7a5f8a', cab: '#c9b48a', counterZ: -11.5 },
  street2: { type: 'street2', x: 600, shop: 'BLOK', brick: '#c98a4b', awning: '#004EBA', chalk: [['SEE YOUR', 100], ['FUND', 190, '#ffd84a'], ['ANY TIME', 110], ['NO MINIMUM', 96, '#7ED116']] },
};
export const HOOK = [['PIP BOUGHT AT 10 AM.', '#ffffff', 84], ['WHAT DID', '#ffd84a', 124], ['HE PAY?', '#ffd84a', 124]];
export const FOOT = [{ l0: 2, l1: 5, text: 'SEC Rule 22c-1. Broker cutoffs vary. Prices illustrative.' }, { l0: 5, l1: 6, text: 'Source: SEC, Rule 22c-1 adopted 1968' }];
export const IRIS = [0.5, 0.42];

function T(g, s, x, y, size, col = '#231a17', w = 800, align = 'center') { g.font = `${w} ${size}px Poppins`; g.fillStyle = col; g.textAlign = align; g.textBaseline = 'middle'; g.fillText(s, x, y); }
function stamp(g, s, x, y, k, col = '#d9342b', size = 84, rot = -0.08) { if (k <= 0) return; const sc = lerp(1.8, 1, easeOutBack(clamp(k, 0, 1))); g.save(); g.translate(x, y); g.rotate(rot); g.scale(sc, sc); g.globalAlpha = clamp(k * 3, 0, 1); g.font = `900 ${size}px Poppins`; const w = g.measureText(s).width + 50; g.strokeStyle = col; g.lineWidth = 10; g.strokeRect(-w / 2, -size * 0.7, w, size * 1.4); g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 0, 4); g.restore(); }
function paper(g, w, h, bg = '#f6efd8') { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = '#b8893a'; g.lineWidth = 12; g.strokeRect(14, 14, w - 28, h - 28); }
function row(g, y, a, b, col, w, colB) { T(g, a, 60, y, 58, col, 900, 'left'); T(g, b, w - 60, y, 58, colB || col, 900, 'right'); g.fillStyle = 'rgba(35,26,23,0.25)'; g.fillRect(50, y + 44, w - 100, 4); }

export const DRAW = {
  'hall.board': (g, t, shot, { W, LS, C }) => {
    const w = C.w, h = C.h;
    if (t < LS(3)) {
      paper(g, w, h, '#eef3f6'); T(g, "TODAY'S", w / 2, 100, 80, '#004EBA', 900); T(g, 'FUND PRICE', w / 2, 190, 80, '#004EBA', 900);
      const k = (t - W(2, 9)) / 0.2;
      if (k > 0) { T(g, '$24.17', w / 2, 400, 170, '#1f8a3a', 900); T(g, 'SET AFTER 4:00 PM', w / 2, 560, 54, '#231a17'); stamp(g, 'ONE PRICE', w / 2, 760, (t - W(2, 4)) / 0.15 > 0 ? k : 0, '#d9342b', 90, -0.06); }
      else { T(g, '$ - - . - -', w / 2, 400, 130, '#9aa0a8', 900); T(g, 'WAITING FOR 4:00 PM', w / 2, 560, 54, '#6b4a2e'); }
    } else if (t < LS(5)) {
      paper(g, w, h, '#eef3f6'); T(g, 'ORDER TIME', 60, 100, 56, '#6b4a2e', 900, 'left'); T(g, 'PRICE', w - 60, 100, 56, '#6b4a2e', 900, 'right');
      g.fillStyle = '#231a17'; g.fillRect(50, 150, w - 100, 6);
      if (t >= W(3, 1)) row(g, 240, '10:00 AM', '$24.17', '#231a17', w, '#1f8a3a');
      if (t >= W(3, 4)) row(g, 360, '3:30 PM', '$24.17', '#231a17', w, '#1f8a3a');
      stamp(g, 'SAME', w / 2, 500, (t - W(3, 6)) / 0.15, '#1f8a3a', 100, -0.06);
      if (t >= W(4, 2)) { row(g, 660, '4:01 PM', 'NEXT', '#231a17', w, '#d9342b'); T(g, "DAY'S PRICE", w - 60, 760, 58, '#d9342b', 900, 'right'); }
    } else {
      g.fillStyle = '#231a17'; g.fillRect(0, 0, w, h); T(g, 'THE RULE', w / 2, 110, 84, '#f6f3e8', 900); T(g, '1968', w / 2, 260, 190, '#ffd84a', 900);
      if (t >= W(5, 6)) { T(g, 'BEFORE IT:', w / 2, 450, 64, '#f6f3e8', 900); T(g, "YESTERDAY'S PRICE", w / 2, 560, 66, '#7DD2FD', 900); T(g, '+', w / 2, 640, 60, '#f6f3e8', 900); T(g, "TODAY'S NEWS", w / 2, 720, 66, '#ff9a6a', 900); }
      if (t >= LS(6)) stamp(g, 'NOT ANY MORE', w / 2, 850, (t - LS(6)) / 0.15, '#ff4d4d', 64, -0.05);
    }
  },
  'office.screen': (g, t, shot, { W, LS }) => {
    g.fillStyle = '#0e2346'; g.fillRect(0, 0, 768, 480); g.fillStyle = '#004EBA'; g.fillRect(0, 0, 768, 80); T(g, 'BUY: BIG STOCK FUND', 384, 42, 44, '#fff', 900);
    if (t < W(0, 3)) { g.fillStyle = '#7ED116'; g.beginPath(); g.roundRect(234, 200, 300, 120, 24); g.fill(); T(g, 'BUY', 384, 262, 80, '#0e2346', 900); }
    else { T(g, 'ORDER PLACED 10:00 AM', 384, 160, 46, '#7ED116', 900); T(g, 'YOUR PRICE:', 384, 260, 54, '#f6f3e8', 900);
      const d = Math.floor(t * 3) % 4; T(g, 'PENDING' + '.'.repeat(d), 384, 350, 70, '#ffd84a', 900); }
  },
  'office.board': (g) => { g.fillStyle = '#c99a5e'; g.fillRect(0, 0, 760, 960); const notes = [['#f5c518', 'BUY A FUND', 60, 90, -0.06], ['#7DD2FD', 'LUNCH 12', 400, 120, 0.05], ['#7ED116', 'CALL MOM', 120, 470, 0.04], ['#ff9aa8', 'GYM?', 420, 520, -0.05]];
    for (const [c, s, x, y, r] of notes) { g.save(); g.translate(x + 140, y + 140); g.rotate(r); g.fillStyle = c; g.fillRect(-140, -140, 280, 280); T(g, s, 0, 0, 46); g.fillStyle = '#d9342b'; g.beginPath(); g.arc(0, -118, 14, 0, 7); g.fill(); g.restore(); } },
};
export const CLOCK = (t, shot) => { const c = shot.clock || [600, 600]; const u = clamp((t - shot.t) / Math.max(0.01, (shot.t1 - shot.t)), 0, 1); return lerp(c[0], c[1], c[2] ? easeInOutSine(u) : u); };

export function makeShots(W, LS, END) {
  const sh = []; const S = (o) => sh.push(o);
  const Q = (extra = []) => [
    { c: 'clk', pos: [1.45, 0, -11.0], pose: 'hip', look: -1, faces: [[0, 'smug flat line']] },
    { c: 'st2', pos: [-0.1, 0, -10.3], pose: 'hold', prop: 'paper', look: 1, faces: [[0, 'sleep flat line']] },
    { c: 'aud', pos: [0.15, 0, -9.3], pose: 'hip', look: 1, faces: [[0, 'side flat frown']] },
    { c: 'st1', pos: [-0.05, 0, -8.3], pose: 'hold', prop: 'paper', look: 1, faces: [[0, 'dot worried line']] }, ...extra];
  S({ id: 's01 Pip clicks BUY at 10:00', t: 0, set: 'office', clock: [600, 600.5],
    cam: { from: [-1.0, 1.25, 1.2], to: [-0.85, 1.2, 0.9], look: [-0.1, 1.05, -1.0], fov: 52 },
    actors: [{ c: 'pip', pos: [-0.55, 0, -0.8], pose: 'stand', poses: [[W(0, 2), 'point']], look: 1, faces: [[0, 'happy raised smile'], [W(0, 3), 'happy raised grin']] }] });
  S({ id: 's02 screen: price pending', t: W(0, 7), set: 'office', clock: [600.5, 601],
    cam: { from: [0.3, 1.18, -0.6], to: [0.27, 1.12, -0.82], look: [0.25, 1.0, -1.55], fov: 44 } });
  S({ id: 's03 clock spins to 4', t: W(0, 12), set: 'office', clock: [601, 960, 1], snap: W(0, 14),
    cam: { from: [0.4, 3.0, -0.6], to: [0.4, 3.05, -0.9], look: [0.4, 3.35, -2.52], fov: 40 } });
  S({ id: 's04 fund office: no all-day trading', t: LS(1), set: 'hall', trans: 'whip', clock: [610, 640],
    cam: { from: [0.3, 1.6, -2.0], to: [0.15, 1.7, -3.2], look: [0, 1.4, -11], fov: 50 }, actors: Q() });
  S({ id: 's05 queue: everyone waits for one price', t: LS(2), set: 'hall', clock: [955, 959.5],
    cam: { from: [1.3, 1.3, -6.6], to: [1.1, 1.35, -7.0], look: [0, 1.1, -10.5], fov: 50 }, actors: Q() });
  S({ id: 's06 board: price set after close', t: W(2, 6), set: 'hall', clock: [959.6, 961],
    cam: { from: [0.0, 2.0, -11.3], to: [0.0, 2.0, -11.9], look: [0, 1.72, -16.5], fov: 48 } });
  S({ id: 's07 board: 10:00 vs 3:30 same price', t: LS(3), set: 'hall', clock: [961, 962], snap: W(3, 6),
    cam: { from: [-0.3, 2.0, -11.2], to: [-0.1, 2.0, -11.8], look: [0, 1.72, -16.5], fov: 48 } });
  S({ id: 's08 4:01 late runner', t: LS(4), set: 'hall', clock: [961, 961.3],
    cam: { from: [0.9, 1.3, -6.8], to: [0.7, 1.3, -7.3], look: [0.3, 1.1, -10.6], fov: 50 },
    actors: [{ c: 'clk', pos: [1.45, 0, -11.0], pose: 'pointUp', look: -1, faces: [[0, 'smug angry line']] },
      { c: 'pip', pos: [-0.7, 0, -8.3], to: [0.1, 0, -10.0], pose: 'hold', prop: 'paper', walking: true, look: 1, faces: [[0, 'wide worried o sweat']] }] });
  S({ id: 's09 board: next day price', t: W(4, 3), set: 'hall', clock: [961.3, 962],
    cam: { from: [0.3, 2.0, -11.4], to: [0.1, 2.0, -11.9], look: [0, 1.72, -16.5], fov: 48 } });
  S({ id: 's10 board: the 1968 rule', t: LS(5), set: 'hall', clock: [962, 963], trans: 'flash',
    cam: { from: [0.0, 2.0, -11.0], to: [0.0, 2.0, -11.7], look: [0, 1.72, -16.5], fov: 48 } });
  S({ id: 's11 sly buyer with tomorrow\'s paper', t: W(5, 8), set: 'office', clock: [540, 541],
    cam: { from: [-0.7, 1.25, 1.1], to: [-0.6, 1.25, 0.85], look: [-0.45, 1.05, -0.75], fov: 46 },
    actors: [{ c: 'sly', pos: [-0.45, 0, -0.75], pose: 'hold', prop: 'news', look: 1, faces: [[0, 'smug raised smirk'], [W(5, 14), 'smug one-up grin sparkle']] }] });
  S({ id: 's12 now everyone waits', t: LS(6), set: 'hall', clock: [930, 940], trans: 'dissolve',
    cam: { from: [-0.9, 1.5, -4.6], to: [-0.6, 1.55, -5.3], look: [0, 1.0, -10], fov: 52 },
    actors: Q([{ c: 'pip', pos: [0.1, 0, -7.3], pose: 'hip', look: 1, faces: [[0, 'side flat line']] }]) });
  S({ id: 's13 even Pip', t: W(6, 4), set: 'hall', clock: [940, 941], snap: W(6, 5),
    cam: { from: [0.6, 1.3, -5.0], to: [0.55, 1.28, -5.3], look: [0.1, 1.05, -7.3], fov: 46 },
    actors: Q([{ c: 'pip', pos: [0.1, 0, -7.3], pose: 'hip', look: -1, faces: [[0, 'squint flat line'], [W(6, 5), 'sleep worried frown']] }]) });
  S({ id: 's14 street: Pip wants to check any time', t: LS(7), set: 'street2', trans: 'dissolve',
    cam: { from: [-3.0, 1.0, 1.9], to: [-1.3, 1.0, 1.7], look: 'a0', fov: 48 },
    actors: [{ c: 'pip', pos: [-3.4, 0, -0.6], to: [-1.1, 0, -0.6], pose: 'wave', walking: true, look: 1, faces: [[0, 'happy raised smile']] }] });
  S({ id: 's15 phone: value + every holding', t: W(7, 9), set: 'street2',
    cam: { from: [0.35, 1.05, 1.5], to: [0.15, 1.03, 1.2], look: [-0.4, 1.0, -0.5], fov: 44 },
    actors: [{ c: 'pip', pos: [-0.4, 0, -0.5], pose: 'holdR', prop: 'phone', look: 1, faces: [[0, 'happy raised grin sparkle']] }] });
  S({ id: 's16 BLOK chalkboard', t: LS(8), set: 'street2',
    cam: { from: [0.6, 1.0, 2.3], to: [0.75, 0.95, 1.95], look: [1.1, 0.75, 0.4], fov: 46 },
    actors: [{ c: 'pip', pos: [0.25, 0, 0.45], pose: 'point', look: 1, faces: [[0, 'happy raised grin']] }] });
  S({ id: 's17 follow', t: LS(9), set: 'street2', iris: true,
    cam: { from: [-0.3, 1.15, 2.4], to: [-0.1, 1.15, 2.1], look: [0.05, 1.0, 0.15], fov: 48 },
    actors: [{ c: 'pip', pos: [0.05, 0, 0.15], pose: 'wave', look: 0, talk: 9, faces: [[0, 'happy raised talk']] }] });
  for (let i = 0; i < sh.length; i++) sh[i].t1 = i < sh.length - 1 ? sh[i + 1].t : END;
  return sh;
}
export function UPDATE(shot, t, G) { if (shot.set === 'hall') G.userData.piles.visible = false; }
export const RIM = {};
