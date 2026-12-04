// R1 "Who owns your shares" (BLOK Capital, Instagram 9:16, stickman 3D)
import { clamp, easeOutBack, lerp } from './util.js';

export const CAST = {
  pip: { color: '#2fb5a6', outfit: 'hoodie', hair: 'tuft', hairColor: '#7a4a24', bodyW: 0.95, bodyH: 0.95, seed: 3 },
  st1: { color: '#f28a2e', outfit: 'coverall', hair: 'hardhat', hatColor: '#f6f3e8', tag: 'CLERK', bodyW: 1.0, bodyH: 1.05, seed: 9 },
  st2: { color: '#f5c518', outfit: 'coverall', hair: 'beanie', hatColor: '#d9342b', tag: 'CLERK', bodyW: 0.95, bodyH: 0.95, seed: 11 },
  brk: { color: '#3c5a7a', outfit: 'suit', tie: '#f5c518', hair: 'buzz', hairColor: '#2b1d16', glasses: true, bodyW: 1.0, bodyH: 1.08, seed: 13 },
};
export const EMPH = [[0, 16], [1, 1], [1, 3], [2, 10], [3, 13], [8, 5], [8, 7]];
export const SETCFG = {
  office: { type: 'office', x: 400, wall: '#e9c98a', wall2: '#dcb578', rug: '#2fb5a6' },
  hall: { type: 'hall', x: 500, endBoard: { w: 2.3, h: 2.72, pw: 800, ph: 946, y: 2.2 }, clockY: 4.25, sign: 'CENTRAL RECORDS · AUTHORIZED STAFF', counterText: 'BROKERS', wall: '#5f7a6e' },
  street2: { type: 'street2', x: 600, shop: 'BLOK', chalk: [['A FUND', 120], ['OF YOUR', 120], ['OWN', 200, '#ffd84a'], ['NO MINIMUM', 96, '#7ED116']] },
};
export const HOOK = [["PIP OWNS 10 SHARES.", '#ffffff', 84], ['WHOSE NAME', '#ffd84a', 124], ["IS ON THE BOOKS?", '#ffffff', 84]];
export const FOOT = [{ l0: 1, l1: 3, text: 'Sources: SEC Investor.gov, DTCC (Cede & Co. is DTC\'s nominee)' }, { l0: 3, l1: 5, text: 'Source: NYSE closed Wednesdays, June-Dec 1968 (paperwork crisis)' }];
export const IRIS = [0.5, 0.42];

// ---------- dynamic boards
function T(g, s, x, y, size, col = '#231a17', w = 800, align = 'center') { g.font = `${w} ${size}px Poppins`; g.fillStyle = col; g.textAlign = align; g.textBaseline = 'middle'; g.fillText(s, x, y); }
function stamp(g, s, x, y, k, col = '#d9342b', size = 84, rot = -0.08) { if (k <= 0) return; const sc = lerp(1.8, 1, easeOutBack(clamp(k, 0, 1))); g.save(); g.translate(x, y); g.rotate(rot); g.scale(sc, sc); g.globalAlpha = clamp(k * 3, 0, 1); g.font = `900 ${size}px Poppins`; const w = g.measureText(s).width + 50; g.strokeStyle = col; g.lineWidth = 10; g.strokeRect(-w / 2, -size * 0.7, w, size * 1.4); g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 0, 4); g.restore(); }
function paper(g, w, h, bg = '#f6efd8') { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = '#b8893a'; g.lineWidth = 12; g.strokeRect(14, 14, w - 28, h - 28); }
function row(g, y, a, b, col = '#231a17', w) { T(g, a, 70, y, 54, col, 800, 'left'); T(g, b, w - 70, y, 54, col, 800, 'right'); g.fillStyle = 'rgba(35,26,23,0.25)'; g.fillRect(60, y + 38, w - 120, 4); }

export const DRAW = {
  'hall.board': (g, t, shot, { W, LS, C }) => {
    const w = C.w, h = C.h;
    if (t < LS(3)) { // the company's register
      paper(g, w, h); T(g, "COMPANY'S", w / 2, 90, 70, '#231a17', 900); T(g, 'BOOK OF OWNERS', w / 2, 170, 70, '#231a17', 900);
      g.fillStyle = '#b8893a'; g.fillRect(80, 230, w - 160, 6);
      T(g, 'REGISTERED OWNER:', w / 2, 320, 54, '#6b4a2e');
      const k = (t - W(1, 1)) / 0.25; if (k > 0) { T(g, 'CEDE', w / 2, 460, 150, '#004EBA', 900); T(g, '& CO.', w / 2, 600, 130, '#004EBA', 900); }
      else T(g, '? ? ?', w / 2, 520, 130, '#9a8a70', 900);
      T(g, 'FOR MOST SHARES', w / 2, 760, 52, '#231a17');
      if (t > LS(2)) stamp(g, 'ONE NAME', w / 2, 860, (t - W(2, 10)) / 0.15, '#d9342b', 74, -0.08);
    } else if (t < LS(4)) { // 1968
      g.fillStyle = '#231a17'; g.fillRect(0, 0, w, h); T(g, 'NEW YORK', w / 2, 130, 90, '#ffd84a', 900); T(g, '1968', w / 2, 270, 170, '#ffd84a', 900);
      T(g, 'STOCK MARKET', w / 2, 450, 84, '#f6f3e8', 900);
      stamp(g, 'CLOSED', w / 2, 610, (t - W(3, 11)) / 0.15, '#ff4d4d', 110, -0.06);
      stamp(g, 'WEDNESDAYS', w / 2, 790, (t - W(3, 13)) / 0.15, '#ff4d4d', 84, 0.05);
    } else if (t < LS(5)) { // central vault, entries instead of paper
      paper(g, w, h, '#eef3f6'); T(g, 'CENTRAL VAULT', w / 2, 90, 76, '#004EBA', 900); T(g, 'THE LIST', w / 2, 175, 60, '#004EBA', 900);
      const n = clamp(Math.floor((t - W(4, 12)) / 0.2) + 1, 0, 6);
      const ent = [['BROKER A', '+120'], ['BROKER B', '-40'], ['BROKER C', '+15'], ['BROKER A', '-8'], ['BROKER D', '+64'], ['BROKER B', '+22']];
      for (let i = 0; i < n; i++) row(g, 290 + i * 100, ent[i][0], ent[i][1], '#231a17', w);
      if (n === 0) { T(g, 'CERTIFICATES', w / 2, 450, 70, '#6b4a2e', 900); T(g, 'STAY PUT', w / 2, 540, 90, '#6b4a2e', 900); }
    } else { // two lists, stacked
      paper(g, w, h, '#eef3f6');
      T(g, "VAULT'S LIST", w / 2, 85, 70, '#004EBA', 900); T(g, "PIP'S BROKER: 10", w / 2, 190, 64, '#231a17', 900);
      g.fillStyle = '#231a17'; g.fillRect(60, 300, w - 120, 6);
      const k = (t - W(5, 10)) / 0.2;
      if (k > 0) { g.strokeStyle = '#d9342b'; g.lineWidth = 10; g.beginPath(); g.moveTo(w / 2, 240); g.lineTo(w / 2, 420); g.stroke(); g.beginPath(); g.moveTo(w / 2 - 30, 390); g.lineTo(w / 2, 425); g.lineTo(w / 2 + 30, 390); g.stroke();
        T(g, "BROKER'S LIST", w / 2, 520, 70, '#7a4a24', 900); T(g, 'PIP: 10 SHARES', w / 2, 640, 74, '#1f8a3a', 900); }
      if (t > LS(6)) stamp(g, 'WORKS · REGULATED', w / 2, 820, (t - W(6, 5)) / 0.15, '#1f8a3a', 56, -0.05);
    }
  },
  'office.screen': (g, t, shot, { W, LS }) => {
    g.fillStyle = '#0e2346'; g.fillRect(0, 0, 768, 480); g.fillStyle = '#004EBA'; g.fillRect(0, 0, 768, 80); T(g, 'MY ACCOUNT', 384, 42, 46, '#fff', 900);
    if (t < LS(6)) { T(g, 'BIG COMPANY', 384, 170, 54, '#f6f3e8'); T(g, '10 SHARES', 384, 270, 96, '#7ED116', 900); T(g, 'OWNER: PIP', 384, 380, 54, '#ffd84a', 900); }
    else { T(g, "BROKER'S LIST", 384, 150, 54, '#ffd84a', 900); T(g, 'PIP: 10 SHARES', 384, 260, 70, '#7ED116', 900); T(g, 'THE ONLY LIST PIP SEES', 384, 370, 40, '#f6f3e8'); }
  },
  'office.board': (g, t) => { // cork board
    g.fillStyle = '#c99a5e'; g.fillRect(0, 0, 760, 960); const notes = [['#f5c518', 'PAY RENT', 60, 90, -0.06], ['#7DD2FD', 'INVEST', 400, 120, 0.05], ['#7ED116', 'MOM BDAY', 120, 470, 0.04], ['#ff9aa8', 'GYM?', 420, 520, -0.05]];
    for (const [c, s, x, y, r] of notes) { g.save(); g.translate(x + 140, y + 140); g.rotate(r); g.fillStyle = c; g.fillRect(-140, -140, 280, 280); T(g, s, 0, 0, 52); g.fillStyle = '#d9342b'; g.beginPath(); g.arc(0, -118, 14, 0, 7); g.fill(); g.restore(); }
  },
};
export const CLOCK = (t, shot) => shot.set === 'office' ? 9 * 60 + 41 + t * 2 : 15 * 60 + 5 + t * 3;

export function makeShots(W, LS, END) {
  const sh = []; const S = (o) => sh.push(o);
  const pipDesk = [-0.45, 0, -0.75];
  S({ id: 's01 Pip proud with phone', t: 0, set: 'office',
    cam: { from: [-0.1, 1.15, 1.55], to: [-0.25, 1.12, 1.2], look: [-0.25, 1.0, -0.9], fov: 50 },
    actors: [{ c: 'pip', pos: pipDesk, pose: 'holdR', prop: 'phone', look: 1, faces: [[0, 'happy raised grin'], [W(0, 7), 'dot raised o']] }] });
  S({ id: 's02 laptop: 10 shares, owner Pip', t: W(0, 8), set: 'office',
    cam: { from: [0.3, 1.18, -0.6], to: [0.27, 1.12, -0.82], look: [0.25, 1.0, -1.55], fov: 44 } });
  S({ id: 's03 register: CEDE & CO.', t: LS(1), set: 'hall', trans: 'whip', snap: W(1, 1),
    cam: { from: [0.0, 2.0, -11.2], to: [0.0, 2.0, -11.9], look: [0, 1.72, -16.5], fov: 48 } });
  S({ id: 's04 Pip: what?', t: W(1, 3), set: 'office',
    cam: { from: [-0.55, 1.2, 1.0], to: [-0.55, 1.2, 0.8], look: [-0.45, 1.05, -0.75], fov: 46 },
    actors: [{ c: 'pip', pos: pipDesk, pose: 'shock', look: 0, faces: [[0, 'wide worried o sweat']] }] });
  S({ id: 's05 aisle crane: most shares, one name', t: LS(2), set: 'hall',
    cam: { from: [0.4, 1.3, 3.8], to: [0.2, 3.3, 2.6], look: [0, 1.6, -10], lookTo: [0, 2.2, -16], fov: 52 },
    actors: [{ c: 'st1', pos: [-0.9, 0, -3.5], to: [-0.6, 0, -6.5], pose: 'hold', prop: 'papers', walking: true, look: 0, faces: [[0, 'squint flat line']] },
      { c: 'st2', pos: [0.8, 0, -8.0], pose: 'clip', prop: 'clipboard', look: -1, faces: [[0, 'dot flat line']] }] });
  S({ id: 's06 board: ONE NAME', t: W(2, 8), set: 'hall',
    cam: { from: [0.5, 2.0, -11.5], to: [0.3, 2.0, -12.0], look: [0, 1.72, -16.5], fov: 48 } });
  S({ id: 's07 1968: paper everywhere', t: LS(3), set: 'hall', fx: { piles: 1 }, trans: 'flash',
    cam: { from: [0.9, 1.6, 0.5], to: [0.6, 1.5, -0.5], look: [0, 0.6, -5], fov: 54 },
    actors: [{ c: 'st1', pos: [-0.5, 0, -2.6], pose: 'hold', prop: 'papers', look: 1, faces: [[0, 'wide worried grimace sweat']] },
      { c: 'st2', pos: [0.75, 0, -3.6], pose: 'facepalm', look: -1, faces: [[0, 'squint worried frown stress']] }] });
  S({ id: 's08 board: CLOSED WEDNESDAYS', t: W(3, 9), set: 'hall', fx: { piles: 1 }, snap: W(3, 13),
    cam: { from: [-0.4, 2.0, -11.3], to: [-0.2, 2.0, -11.9], look: [0, 1.72, -16.5], fov: 48 } });
  S({ id: 's09 clerk files certificates into the vault', t: LS(4), set: 'hall',
    cam: { from: [-0.4, 1.4, -4.6], to: [-0.2, 1.45, -5.4], look: [2.3, 1.2, -7.0], fov: 50 },
    actors: [{ c: 'st1', pos: [1.6, 0, -6.3], pose: 'push', prop: 'paper', look: 1, faces: [[0, 'happy flat smile']] }] });
  S({ id: 's10 board: list entries', t: W(4, 11), set: 'hall',
    cam: { from: [0.3, 2.0, -11.4], to: [0.1, 2.0, -11.9], look: [0, 1.72, -16.5], fov: 48 } });
  S({ id: 's11 two lists', t: LS(5), set: 'hall',
    cam: { from: [0.0, 2.0, -11.3], to: [0.0, 2.0, -11.8], look: [0, 1.72, -16.5], fov: 48 } });
  S({ id: 's12 broker at counter: they are Pip\'s', t: W(5, 10), set: 'hall',
    cam: { from: [0.55, 1.25, -8.6], to: [0.4, 1.25, -9.0], look: [0.1, 1.0, -10.9], fov: 46 },
    actors: [{ c: 'brk', pos: [0.1, 0, -10.9], pose: 'clip', prop: 'clipboard', look: 0, talk: 5, faces: [[0, 'happy raised talk']] }] });
  S({ id: 's13 works, regulated', t: LS(6), set: 'hall', trans: 'dissolve',
    cam: { from: [-0.2, 1.45, -7.0], to: [0.0, 1.5, -7.6], look: [0, 1.2, -11.0], fov: 50 },
    actors: [{ c: 'brk', pos: [0.1, 0, -10.9], pose: 'hip', look: 0, faces: [[0, 'smug flat smile']] }, { c: 'st2', pos: [-1.0, 0, -10.4], pose: 'clip', prop: 'clipboard', look: 1, faces: [[0, 'dot flat smile']] }] });
  S({ id: 's14 Pip sees only the last list', t: W(6, 6), set: 'office',
    cam: { from: [-1.6, 1.35, 1.0], to: [-1.4, 1.3, 0.7], look: [-0.1, 0.95, -1.2], fov: 52 },
    actors: [{ c: 'pip', pos: [-0.35, 0, -0.75], pose: 'shrug', look: 1, faces: [[0, 'side raised line'], [W(6, 12), 'side worried frown']] }] });
  S({ id: 's15 street: Pip wants the record to point to him', t: LS(7), set: 'street2', trans: 'dissolve',
    cam: { from: [-3.0, 1.0, 1.9], to: [-1.3, 1.0, 1.7], look: 'a0', fov: 48 },
    actors: [{ c: 'pip', pos: [-3.4, 0, -0.6], to: [-1.1, 0, -0.6], pose: 'wave', walking: true, look: 1, faces: [[0, 'happy raised smile']] }] });
  S({ id: 's16 phone: check any time', t: W(7, 13), set: 'street2',
    cam: { from: [0.35, 1.05, 1.5], to: [0.15, 1.03, 1.2], look: [-0.4, 1.0, -0.5], fov: 44 },
    actors: [{ c: 'pip', pos: [-0.4, 0, -0.5], pose: 'holdR', prop: 'phone', look: 1, faces: [[0, 'happy raised grin sparkle']] }] });
  S({ id: 's17 BLOK chalkboard', t: LS(8), set: 'street2',
    cam: { from: [0.6, 1.0, 2.3], to: [0.75, 0.95, 1.95], look: [1.1, 0.75, 0.4], fov: 46 },
    actors: [{ c: 'pip', pos: [0.25, 0, 0.45], pose: 'point', look: 1, faces: [[0, 'happy raised grin']] }] });
  S({ id: 's18 follow', t: LS(9), set: 'street2', iris: true,
    cam: { from: [-0.3, 1.15, 2.4], to: [-0.1, 1.15, 2.1], look: [0.05, 1.0, 0.15], fov: 48 },
    actors: [{ c: 'pip', pos: [0.05, 0, 0.15], pose: 'wave', look: 0, talk: 9, faces: [[0, 'happy raised talk']] }] });
  for (let i = 0; i < sh.length; i++) sh[i].t1 = i < sh.length - 1 ? sh[i + 1].t : END;
  return sh;
}

export function UPDATE(shot, t, G) {
  if (shot.set === 'hall') { G.userData.piles.visible = !!(shot.fx && shot.fx.piles); }
}
export const RIM = {};
