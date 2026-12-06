import * as THREE from 'three';
import { easeOutBack, clamp, lerp, mulberry32 } from './util.js';

const INK = '#231a17', HEAD = '#fbfbf9', HEADSH = '#d8d9e2';
const CW = 1024, CH = 1400, HP = 300, FEET = 1300, CX = 512; // canvas px, head px, feet line
export const HW = 0.42; // head diameter in world metres

// ---- poses: arm end + ctrl relative to shoulder (H units, y up); leg end relative to hip
const A = (ex, ey, cx, cy) => ({ e: [ex, ey], c: [cx, cy] });
export const POSES = {
  stand: { L: A(-0.42, -0.78, -0.45, -0.32), R: A(0.42, -0.78, 0.45, -0.32) },
  hip: { L: A(-0.12, -0.5, -0.78, -0.25), R: A(0.12, -0.5, 0.78, -0.25) },
  point: { L: A(-0.42, -0.78, -0.45, -0.32), R: A(1.05, 0.12, 0.55, 0.02) },
  pointL: { L: A(-1.05, 0.12, -0.55, 0.02), R: A(0.42, -0.78, 0.45, -0.32) },
  pointUp: { L: A(-0.42, -0.78, -0.45, -0.32), R: A(0.55, 0.95, 0.62, 0.35) },
  shrug: { L: A(-0.82, 0.28, -0.6, -0.22), R: A(0.82, 0.28, 0.6, -0.22) },
  shock: { L: A(-0.72, 0.85, -0.68, 0.2), R: A(0.72, 0.85, 0.68, 0.2) },
  jar: { L: A(-0.07, -0.52, -0.5, -0.3), R: A(0.07, -0.52, 0.5, -0.3) },
  hold: { L: A(0.3, -0.42, -0.25, -0.45), R: A(-0.3, -0.42, 0.25, -0.45) },
  holdUp: { L: A(0.3, -0.05, -0.35, -0.35), R: A(-0.3, -0.05, 0.35, -0.35) },
  holdR: { L: A(-0.42, -0.78, -0.45, -0.32), R: A(0.72, -0.28, 0.6, -0.55) },
  raise: { L: A(-0.5, -0.65, -0.5, -0.25), R: A(0.32, 1.12, 0.6, 0.45) },
  push: { L: A(0.95, -0.3, 0.3, -0.6), R: A(0.85, -0.22, 0.45, -0.55) },
  clip: { L: A(0.28, -0.32, -0.25, -0.5), R: A(-0.05, -0.2, 0.4, -0.45) },
  wave: { L: A(-0.42, -0.78, -0.45, -0.32), R: A(0.6, 0.85, 0.7, 0.2) },
  crouch: { L: A(0.25, -0.62, -0.3, -0.5), R: A(0.78, -0.75, 0.55, -0.5) },
  facepalm: { L: A(-0.42, -0.78, -0.45, -0.32), R: A(-0.12, 0.62, 0.55, 0.0) },
  fist: { L: A(-0.42, -0.78, -0.45, -0.32), R: A(0.45, 1.05, 0.7, 0.35) },
};
function mixPose(a, b, t) {
  const m = (x, y) => [lerp(x[0], y[0], t), lerp(x[1], y[1], t)];
  return { L: { e: m(a.L.e, b.L.e), c: m(a.L.c, b.L.c) }, R: { e: m(a.R.e, b.R.e), c: m(a.R.c, b.R.c) } };
}

export class Char {
  constructor(spec) {
    this.spec = Object.assign({ color: '#2fb5a6', bodyW: 0.92, bodyH: 1.0, legL: 1.05, hair: 'tuft', hairColor: '#7a4a24', seed: 1 }, spec);
    this.canvas = document.createElement('canvas'); this.canvas.width = CW; this.canvas.height = CH;
    this.g = this.canvas.getContext('2d');
    this.tex = new THREE.CanvasTexture(this.canvas); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 8;
    const wW = CW / HP * HW, wH = CH / HP * HW;
    const geo = new THREE.PlaneGeometry(wW, wH); geo.translate(0, wH / 2 - (CH - FEET) / HP * HW, 0);
    this.mat = new THREE.MeshBasicMaterial({ map: this.tex, transparent: true, alphaTest: 0.35, side: THREE.DoubleSide, toneMapped: false });
    this.mesh = new THREE.Mesh(geo, this.mat);
    this.mesh.castShadow = true;
    this.mesh.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: this.tex, alphaTest: 0.35, side: THREE.DoubleSide });
    this.mesh.customDistanceMaterial = new THREE.MeshDistanceMaterial({ map: this.tex, alphaTest: 0.35, side: THREE.DoubleSide });
    this.group = new THREE.Group(); this.group.add(this.mesh);
    this.rnd = mulberry32(this.spec.seed);
  }
  // state: {pose, prevPose, poseT (sec since pose change), face:'eyes brows mouth extras..', look, lightX, tint, line (px), t, walk, prop, squash, tilt, mouthOpen}
  draw(st) {
    const g = this.g, s = this.spec, H = HP;
    g.clearRect(0, 0, CW, CH);
    const lw = clamp(st.line || 9, 5, 22);
    const X = (x) => CX + x * H, Y = (y) => FEET - y * H;
    // pose interp with snap (4 frames)
    const k = st.poseT !== undefined ? clamp(st.poseT / 0.14, 0, 1) : 1;
    const P0 = POSES[st.prevPose || st.pose] || POSES.stand, P1 = POSES[st.pose] || POSES.stand;
    let P = mixPose(P0, P1, easeOutBack(k));
    if (st.pose === 'wave') { const w = Math.sin(st.t * 14) * 0.18; P.R.e = [P.R.e[0] + w, P.R.e[1]]; }
    // breathing & squash
    const breath = 1 + Math.sin(st.t * 2 * Math.PI * 0.4 + s.seed) * 0.015;
    const sq = (st.squash || 1) * breath;
    const sx = 1 / Math.sqrt(sq);
    const walk = st.walk || 0; // phase in cycles, 0 means no walk
    const walking = st.walking;
    const bob = walking ? Math.abs(Math.sin(walk * Math.PI * 2)) * 0.06 : 0;
    const legTop = s.legL * (st.crouch ? 0.7 : 1) + bob;
    const bodyH = s.bodyH * sq, bodyW = s.bodyW * sx;
    const tilt = (st.tilt || 0);
    const headY = legTop + bodyH + 0.36 + (Math.sin(st.t * 2.5 + s.seed) * 0.004);
    g.lineCap = 'round'; g.lineJoin = 'round';
    // ---- legs
    const legs = [];
    for (const side of [-1, 1]) {
      const hip = [side * 0.17 * bodyW, legTop + 0.05];
      let foot = [side * 0.2, 0], ctrl = [side * 0.2, legTop * 0.5];
      if (walking) { const ph = walk * Math.PI * 2 + (side > 0 ? Math.PI : 0); foot = [side * 0.12 + Math.sin(ph) * 0.32, Math.max(0, Math.cos(ph)) * 0.12]; ctrl = [hip[0] + Math.sin(ph) * 0.1, legTop * 0.5]; }
      if (st.crouch) ctrl = [side * 0.45, legTop * 0.55];
      legs.push({ hip, foot, ctrl, side });
    }
    g.strokeStyle = INK; g.lineWidth = lw * 0.9;
    for (const l of legs) {
      g.beginPath(); g.moveTo(X(l.hip[0]), Y(l.hip[1])); g.quadraticCurveTo(X(l.ctrl[0]), Y(l.ctrl[1]), X(l.foot[0]), Y(l.foot[1])); g.stroke();
      // foot nub
      g.fillStyle = INK; g.beginPath(); g.ellipse(X(l.foot[0] + l.side * 0.06), Y(l.foot[1] + 0.03), 0.1 * H, 0.05 * H, 0, 0, Math.PI * 2); g.fill();
    }
    g.save(); g.translate(X(0), Y(legTop)); g.rotate(tilt); g.translate(-X(0), -Y(legTop));
    // ---- body (bean)
    const bw = bodyW / 2, bTop = legTop + bodyH, bBot = legTop;
    const body = new Path2D();
    body.moveTo(X(0), Y(bTop));
    body.bezierCurveTo(X(bw * 0.9), Y(bTop), X(bw * 1.08), Y(bBot + bodyH * 0.55), X(bw), Y(bBot + bodyH * 0.18));
    body.bezierCurveTo(X(bw * 0.95), Y(bBot - 0.04), X(bw * 0.3), Y(bBot - 0.06), X(0), Y(bBot - 0.06));
    body.bezierCurveTo(X(-bw * 0.3), Y(bBot - 0.06), X(-bw * 0.95), Y(bBot - 0.04), X(-bw), Y(bBot + bodyH * 0.18));
    body.bezierCurveTo(X(-bw * 1.08), Y(bBot + bodyH * 0.55), X(-bw * 0.9), Y(bTop), X(0), Y(bTop));
    const lx = st.lightX ?? 0.6;
    const grd = g.createLinearGradient(0, Y(bTop), 0, Y(bBot));
    grd.addColorStop(0, s.color); grd.addColorStop(1, shadeHex(s.color, 0.88));
    g.fillStyle = grd; g.fill(body);
    // light/shadow split on body
    g.save(); g.clip(body);
    const sg = g.createLinearGradient(X(-bw * lx * 1.2), 0, X(bw * lx * 1.2), 0);
    sg.addColorStop(0, 'rgba(255,255,255,0.0)'); sg.addColorStop(0.6, 'rgba(255,255,255,0)'); sg.addColorStop(1, 'rgba(255,255,255,0.0)');
    g.fillStyle = 'rgba(20,10,40,0.16)'; g.beginPath(); const sh = lx >= 0 ? -1 : 1;
    g.ellipse(X(sh * bw * 1.05), Y(bBot + bodyH * 0.45), bw * 0.55 * H, bodyH * 0.75 * H, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = 'rgba(255,255,255,0.18)'; g.beginPath(); g.ellipse(X(-sh * bw * 0.45), Y(bBot + bodyH * 0.7), bw * 0.18 * H, bodyH * 0.25 * H, 0.2 * sh, 0, Math.PI * 2); g.fill();
    // outfit details
    this.outfit(g, X, Y, bw, bTop, bBot, bodyH, lw);
    g.restore();
    g.strokeStyle = INK; g.lineWidth = lw; g.stroke(body);
    // rim light
    if (st.rim) { g.save(); g.clip(body); g.strokeStyle = st.rim; g.lineWidth = lw * 1.4; g.globalAlpha = 0.85; g.translate(-sh * lw * 0.5, 0); g.stroke(body); g.restore(); }
    // ---- arms
    const shY = bBot + bodyH * 0.72;
    const hands = {};
    g.strokeStyle = INK; g.lineWidth = lw * 0.9;
    for (const side of ['L', 'R']) {
      const sgn = side === 'L' ? -1 : 1; const sh0 = [sgn * bw * 0.82, shY];
      const a = P[side]; const e = [sh0[0] + a.e[0], sh0[1] + a.e[1]], c = [sh0[0] + a.c[0], sh0[1] + a.c[1]];
      hands[side] = e;
      g.beginPath(); g.moveTo(X(sh0[0]), Y(sh0[1])); g.quadraticCurveTo(X(c[0]), Y(c[1]), X(e[0]), Y(e[1])); g.stroke();
    }
    // prop (behind hands)
    if (st.prop) drawProp(g, st.prop, X, Y, hands, lw, st);
    for (const side of ['L', 'R']) {
      const e = hands[side]; g.fillStyle = INK; g.beginPath(); g.arc(X(e[0]), Y(e[1]), 0.075 * H, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#fff'; g.beginPath(); g.arc(X(e[0]) - 0.025 * H, Y(e[1]) + 0.025 * H, Math.max(2.5, lw * 0.28), 0, Math.PI * 2); g.fill(); // house spark
    }
    // ---- head
    const hx = (st.headX || 0), hy = headY;
    const hr = 0.5 * H;
    g.save(); g.translate(X(hx), Y(hy)); g.rotate((st.headTilt || 0));
    const head = new Path2D(); head.ellipse(0, 0, hr, hr * 0.93, 0, 0, Math.PI * 2);
    this.hairBack(g, hr, lw);
    g.fillStyle = HEAD; g.fill(head);
    g.save(); g.clip(head);
    const cg = g.createRadialGradient(-sh * hr * 0.15 * -1, -hr * 0.1, hr * 0.55, -sh * hr * -0.1, 0, hr * 1.25);
    // shading crescent on side away from light
    const off = sh * hr * 0.55;
    const cr = g.createRadialGradient(-off, -hr * 0.1, hr * 0.7, -off, -hr * 0.1, hr * 1.5);
    cr.addColorStop(0, 'rgba(216,217,226,0)'); cr.addColorStop(0.35, 'rgba(200,202,215,0.85)'); cr.addColorStop(1, 'rgba(185,188,205,1)');
    g.fillStyle = cr; g.fillRect(-hr * 1.2, -hr * 1.2, hr * 2.4, hr * 2.4);
    g.fillStyle = 'rgba(255,255,255,0.9)'; g.beginPath(); g.ellipse(-sh * hr * 0.55, -hr * 0.5, hr * 0.12, hr * 0.07, -0.6 * sh, 0, Math.PI * 2); g.fill();
    g.restore();
    g.strokeStyle = INK; g.lineWidth = lw; g.stroke(head);
    if (st.rim) { g.save(); g.clip(head); g.strokeStyle = st.rim; g.lineWidth = lw * 1.2; g.globalAlpha = 0.8; g.translate(-sh * lw * 0.45, 0); g.stroke(head); g.restore(); }
    drawFace(g, hr, st.face || 'dot flat line', st.look || 0, lw, st.t, this.spec);
    if (this.spec.glasses) { const fx = (st.look || 0) * hr * 0.16; g.strokeStyle = INK; g.lineWidth = lw * 0.7; for (const sd of [-1, 1]) { g.beginPath(); g.roundRect(fx + sd * hr * 0.34 - hr * 0.2, -hr * 0.17, hr * 0.4, hr * 0.3, hr * 0.08); g.stroke(); } g.beginPath(); g.moveTo(fx - hr * 0.14, -hr * 0.05); g.lineTo(fx + hr * 0.14, -hr * 0.05); g.stroke(); }
    this.hairFront(g, hr, lw);
    g.restore();
    g.restore();
    this.tex.needsUpdate = true;
  }
  outfit(g, X, Y, bw, bTop, bBot, bodyH, lw) {
    const s = this.spec, H = HP; g.strokeStyle = INK; g.fillStyle = INK; g.lineWidth = lw * 0.55;
    const cx = X(0), top = Y(bTop);
    if (s.outfit === 'hoodie') {
      g.beginPath(); g.moveTo(X(-0.07), top + 0.12 * H); g.lineTo(X(-0.08), top + 0.38 * H); g.moveTo(X(0.07), top + 0.12 * H); g.lineTo(X(0.09), top + 0.36 * H); g.stroke();
      g.beginPath(); g.arc(X(-0.08), top + 0.4 * H, 0.025 * H, 0, 7); g.arc(X(0.09), top + 0.38 * H, 0.025 * H, 0, 7); g.fill();
      g.beginPath(); g.moveTo(X(-bw * 0.6), Y(bBot + bodyH * 0.33)); g.quadraticCurveTo(cx, Y(bBot + bodyH * 0.40), X(bw * 0.6), Y(bBot + bodyH * 0.33)); g.lineTo(X(bw * 0.55), Y(bBot + bodyH * 0.12)); g.lineTo(X(-bw * 0.55), Y(bBot + bodyH * 0.12)); g.closePath(); g.globalAlpha = 0.12; g.fill(); g.globalAlpha = 1; g.stroke();
    } else if (s.outfit === 'uniform' || s.outfit === 'guard') {
      g.beginPath(); g.moveTo(X(-0.17), top + 0.02 * H); g.lineTo(cx, top + 0.2 * H); g.lineTo(X(0.17), top + 0.02 * H); g.stroke();
      for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(cx, top + (0.32 + i * 0.2) * H, 0.03 * H, 0, 7); g.fill(); }
      g.strokeRect(X(0.13), top + 0.3 * H, 0.2 * H, 0.16 * H);
      if (s.outfit === 'guard') { // star badge
        g.save(); g.translate(X(-0.24), top + 0.36 * H); g.fillStyle = '#f5c518'; g.beginPath(); for (let i = 0; i < 10; i++) { const r = (i % 2 ? 0.04 : 0.09) * H, a = i * Math.PI / 5 - Math.PI / 2; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.fill(); g.stroke(); g.restore();
        g.fillStyle = '#1d2a4d'; g.fillRect(X(-bw), Y(bBot + bodyH * 0.22), bw * 2 * H, 0.09 * H); g.fillStyle = '#d9b24a'; g.fillRect(cx - 0.06 * H, Y(bBot + bodyH * 0.22), 0.12 * H, 0.09 * H); g.strokeRect(cx - 0.06 * H, Y(bBot + bodyH * 0.22), 0.12 * H, 0.09 * H);
      }
      if (s.tag) { g.fillStyle = '#f6f3e8'; g.save(); g.translate(X(-0.33), top + 0.3 * H); g.rotate(-0.06); g.fillRect(0, 0, 0.36 * H, 0.13 * H); g.strokeRect(0, 0, 0.36 * H, 0.13 * H); g.fillStyle = INK; g.font = `700 ${0.085 * H}px Poppins`; g.textBaseline = 'middle'; g.textAlign = 'center'; g.fillText(s.tag, 0.18 * H, 0.068 * H); g.restore(); }
    } else if (s.outfit === 'suit') {
      g.fillStyle = '#f6f3e8'; g.beginPath(); g.moveTo(X(-0.2), top); g.lineTo(cx, top + 0.42 * H); g.lineTo(X(0.2), top); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = s.tie || '#d9342b'; g.beginPath(); g.moveTo(cx - 0.05 * H, top + 0.06 * H); g.lineTo(cx + 0.05 * H, top + 0.06 * H); g.lineTo(cx + 0.065 * H, top + 0.36 * H); g.lineTo(cx, top + 0.44 * H); g.lineTo(cx - 0.065 * H, top + 0.36 * H); g.closePath(); g.fill(); g.stroke();
      g.beginPath(); g.moveTo(X(-0.2), top); g.lineTo(X(-0.1), top + 0.5 * H); g.moveTo(X(0.2), top); g.lineTo(X(0.1), top + 0.5 * H); g.stroke();
      g.beginPath(); g.arc(cx, top + 0.62 * H, 0.03 * H, 0, 7); g.fill();
    } else if (s.outfit === 'coverall') {
      g.fillStyle = shadeHex(s.color, 0.8); g.fillRect(X(-0.2), top + 0.05 * H, 0.4 * H, 0.3 * H); g.strokeRect(X(-0.2), top + 0.05 * H, 0.4 * H, 0.3 * H);
      g.beginPath(); g.moveTo(X(-0.2), top + 0.05 * H); g.lineTo(X(-0.3), top - 0.02 * H); g.moveTo(X(0.2), top + 0.05 * H); g.lineTo(X(0.3), top - 0.02 * H); g.stroke();
      g.fillStyle = '#ffe27a'; g.fillRect(X(-bw), Y(bBot + bodyH * 0.3), bw * 2 * H, 0.06 * H);
      if (s.tag) { g.fillStyle = INK; g.font = `800 ${0.09 * H}px Poppins`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s.tag, cx, top + 0.2 * H); }
    }
  }
  hairBack(g, hr, lw) {
    const s = this.spec;
    if (s.hair === 'bun') { g.fillStyle = s.hairColor; g.strokeStyle = INK; g.lineWidth = lw; g.beginPath(); g.arc(hr * 0.1, -hr * 1.05, hr * 0.32, 0, 7); g.fill(); g.stroke(); g.lineWidth = lw * 0.8; g.strokeStyle = '#f5c518'; g.beginPath(); g.moveTo(-hr * 0.3, -hr * 1.25); g.lineTo(hr * 0.55, -hr * 0.85); g.stroke(); g.strokeStyle = INK; g.lineWidth = lw * 0.5; g.stroke(); }
  }
  hairFront(g, hr, lw) {
    const s = this.spec; g.strokeStyle = INK; g.lineWidth = lw; g.lineJoin = 'round';
    if (s.hair === 'tuft') {
      g.fillStyle = s.hairColor; g.beginPath();
      g.moveTo(-hr * 0.92, -hr * 0.22); g.bezierCurveTo(-hr * 0.98, -hr * 0.85, -hr * 0.4, -hr * 1.08, 0, -hr * 1.0);
      g.lineTo(hr * 0.08, -hr * 1.28); g.lineTo(hr * 0.22, -hr * 1.02); g.lineTo(hr * 0.42, -hr * 1.2); g.lineTo(hr * 0.5, -hr * 0.9);
      g.bezierCurveTo(hr * 0.85, -hr * 0.82, hr * 0.98, -hr * 0.5, hr * 0.93, -hr * 0.2);
      g.bezierCurveTo(hr * 0.7, -hr * 0.5, hr * 0.3, -hr * 0.62, -hr * 0.1, -hr * 0.5); g.bezierCurveTo(-hr * 0.45, -hr * 0.62, -hr * 0.75, -hr * 0.5, -hr * 0.92, -hr * 0.22);
      g.closePath(); g.fill(); g.stroke();
      g.globalAlpha = 0.25; g.fillStyle = '#fff'; g.beginPath(); g.ellipse(-hr * 0.35, -hr * 0.8, hr * 0.2, hr * 0.06, -0.3, 0, 7); g.fill(); g.globalAlpha = 1;
    } else if (s.hair === 'cap') {
      g.fillStyle = '#1d2a4d'; g.beginPath(); g.moveTo(-hr * 0.98, -hr * 0.3); g.bezierCurveTo(-hr * 1.0, -hr * 1.25, hr * 1.0, -hr * 1.25, hr * 0.98, -hr * 0.3); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = '#121a33'; g.beginPath(); g.moveTo(-hr * 1.05, -hr * 0.32); g.quadraticCurveTo(0, -hr * 0.1, hr * 1.05, -hr * 0.32); g.quadraticCurveTo(0, -hr * 0.45, -hr * 1.05, -hr * 0.32); g.fill(); g.stroke();
      g.fillStyle = '#e8c35a'; g.beginPath(); g.ellipse(0, -hr * 0.72, hr * 0.14, hr * 0.17, 0, 0, 7); g.fill(); g.stroke();
    } else if (s.hair === 'bun') {
      g.fillStyle = s.hairColor; g.beginPath(); g.moveTo(-hr * 0.95, -hr * 0.15); g.bezierCurveTo(-hr * 1.0, -hr * 1.05, hr * 1.0, -hr * 1.05, hr * 0.95, -hr * 0.15); g.bezierCurveTo(hr * 0.6, -hr * 0.6, -hr * 0.2, -hr * 0.68, -hr * 0.95, -hr * 0.15); g.fill(); g.stroke();
    } else if (s.hair === 'beanie') {
      g.fillStyle = s.hatColor || '#d9342b'; g.beginPath(); g.moveTo(-hr * 0.97, -hr * 0.35); g.bezierCurveTo(-hr * 0.95, -hr * 1.3, hr * 0.95, -hr * 1.3, hr * 0.97, -hr * 0.35); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = shadeHex(s.hatColor || '#d9342b', 0.8); g.beginPath(); g.roundRect(-hr * 1.02, -hr * 0.55, hr * 2.04, hr * 0.26, hr * 0.1); g.fill(); g.stroke();
      g.fillStyle = '#f6f3e8'; g.beginPath(); g.arc(0, -hr * 1.08, hr * 0.15, 0, 7); g.fill(); g.stroke();
    } else if (s.hair === 'hardhat') {
      g.fillStyle = s.hatColor || '#f6f3e8'; g.beginPath(); g.moveTo(-hr * 0.9, -hr * 0.4); g.bezierCurveTo(-hr * 0.9, -hr * 1.3, hr * 0.9, -hr * 1.3, hr * 0.9, -hr * 0.4); g.closePath(); g.fill(); g.stroke();
      g.beginPath(); g.roundRect(-hr * 1.12, -hr * 0.48, hr * 2.24, hr * 0.14, hr * 0.06); g.fill(); g.stroke();
      g.beginPath(); g.moveTo(0, -hr * 1.08); g.lineTo(0, -hr * 0.5); g.stroke();
    } else if (s.hair === 'bald') {
      g.fillStyle = s.hairColor; for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(sd * hr * 0.9, -hr * 0.1, hr * 0.16, hr * 0.32, sd * 0.2, 0, 7); g.fill(); g.stroke(); }
    } else if (s.hair === 'buzz') {
      g.fillStyle = s.hairColor; g.beginPath(); g.moveTo(-hr * 0.96, -hr * 0.25); g.bezierCurveTo(-hr * 0.95, -hr * 1.08, hr * 0.95, -hr * 1.08, hr * 0.96, -hr * 0.25); g.bezierCurveTo(hr * 0.5, -hr * 0.55, -hr * 0.5, -hr * 0.55, -hr * 0.96, -hr * 0.25); g.fill(); g.stroke();
    }
  }
}

export function shadeHex(hex, f) {
  const n = parseInt(hex.slice(1), 16); const c = (v) => Math.max(0, Math.min(255, Math.round(v * f)));
  return `rgb(${c((n >> 16) & 255)},${c((n >> 8) & 255)},${c(n & 255)})`;
}

function drawFace(g, hr, spec, look, lw, t, cs) {
  const parts = spec.split(/\s+/); const [eyes = 'dot', brows = 'flat', mouth = 'line', ...extras] = parts;
  const fx = look * hr * 0.16; const ex = hr * 0.34, ey = -hr * 0.02;
  g.strokeStyle = INK; g.fillStyle = INK; g.lineCap = 'round'; g.lineWidth = lw * 0.9;
  // blink: overrides eyes
  let E = eyes;
  const blinkP = 3.1 + (cs.seed % 3) * 0.4; if (((t + cs.seed * 0.7) % blinkP) < 0.07 && E !== 'wide' && E !== 'happy') E = 'sleep';
  for (const sd of [-1, 1]) {
    const x = fx + sd * ex, y = ey;
    if (E === 'dot' || E === 'side') { g.beginPath(); g.ellipse(x + (E === 'side' ? hr * 0.09 : 0), y, hr * 0.075, hr * 0.105, 0, 0, 7); g.fill(); }
    else if (E === 'smug') { g.beginPath(); g.ellipse(x, y + hr * 0.03, hr * 0.075, hr * 0.07, 0, 0, Math.PI); g.fill(); g.beginPath(); g.moveTo(x - hr * 0.13, y + hr * 0.01); g.lineTo(x + hr * 0.13, y + hr * 0.01); g.stroke(); }
    else if (E === 'wide') { g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, hr * 0.19, 0, 7); g.fill(); g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(x + look * hr * 0.05, y, hr * 0.055, 0, 7); g.fill(); }
    else if (E === 'happy') { g.beginPath(); g.arc(x, y + hr * 0.06, hr * 0.12, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); }
    else if (E === 'squint') { g.beginPath(); g.moveTo(x - sd * hr * 0.12, y - hr * 0.09); g.lineTo(x + sd * hr * 0.06, y); g.lineTo(x - sd * hr * 0.12, y + hr * 0.09); g.stroke(); }
    else if (E === 'sleep') { g.beginPath(); g.arc(x, y - hr * 0.04, hr * 0.11, Math.PI * 0.15, Math.PI * 0.85); g.stroke(); }
    else if (E === 'star') { g.fillStyle = '#f5c518'; g.beginPath(); for (let i = 0; i < 10; i++) { const r = (i % 2 ? 0.06 : 0.15) * hr, a = i * Math.PI / 5 - Math.PI / 2; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.closePath(); g.fill(); g.lineWidth = lw * 0.5; g.stroke(); g.lineWidth = lw * 0.9; g.fillStyle = INK; }
  }
  // brows
  g.lineWidth = lw * 1.15;
  const by = -hr * 0.3;
  for (const sd of [-1, 1]) {
    const x = fx + sd * ex; let a = 0, dy = 0;
    if (brows === 'raised') dy = -hr * 0.09; if (brows === 'angry') a = sd * 0.35; if (brows === 'worried') { a = -sd * 0.35; dy = -hr * 0.04; }
    if (brows === 'one-up' && sd > 0) dy = -hr * 0.12; if (brows === 'none') continue;
    g.save(); g.translate(x, by + dy + (E === 'wide' ? -hr * 0.08 : 0)); g.rotate(a); g.beginPath(); g.moveTo(-hr * 0.13, 0); g.lineTo(hr * 0.13, 0); g.stroke(); g.restore();
  }
  // mouth
  g.lineWidth = lw * 0.9;
  const mx = fx * 1.1, my = hr * 0.42;
  const M = mouth;
  if (M === 'line') { g.beginPath(); g.moveTo(mx - hr * 0.12, my); g.lineTo(mx + hr * 0.12, my); g.stroke(); }
  else if (M === 'smirk') { g.beginPath(); g.moveTo(mx - hr * 0.14, my + hr * 0.02); g.quadraticCurveTo(mx + hr * 0.05, my + hr * 0.04, mx + hr * 0.17, my - hr * 0.07); g.stroke(); }
  else if (M === 'smile') { g.beginPath(); g.arc(mx, my - hr * 0.12, hr * 0.17, Math.PI * 0.2, Math.PI * 0.8); g.stroke(); }
  else if (M === 'frown') { g.beginPath(); g.arc(mx, my + hr * 0.12, hr * 0.15, Math.PI * 1.2, Math.PI * 1.8); g.stroke(); }
  else if (M === 'o') { g.beginPath(); g.ellipse(mx, my, hr * 0.065, hr * 0.085, 0, 0, 7); g.fill(); }
  else if (M === 'shout' || M === 'talk-a') {
    const s = M === 'shout' ? 1 : 0.62; g.fillStyle = '#4a1c1c'; g.beginPath(); g.moveTo(mx - hr * 0.22 * s, my - hr * 0.06); g.lineTo(mx + hr * 0.22 * s, my - hr * 0.06); g.quadraticCurveTo(mx + hr * 0.22 * s, my + hr * 0.3 * s, mx, my + hr * 0.3 * s); g.quadraticCurveTo(mx - hr * 0.22 * s, my + hr * 0.3 * s, mx - hr * 0.22 * s, my - hr * 0.06); g.fill(); g.stroke();
    g.save(); g.clip(); g.fillStyle = '#e25a5a'; g.beginPath(); g.ellipse(mx, my + hr * 0.3 * s, hr * 0.13 * s, hr * 0.1 * s, 0, 0, 7); g.fill(); g.restore(); g.fillStyle = INK;
  }
  else if (M === 'talk-o') { g.fillStyle = '#4a1c1c'; g.beginPath(); g.ellipse(mx, my + hr * 0.03, hr * 0.08, hr * 0.11, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = INK; }
  else if (M === 'talk-e') { g.fillStyle = '#4a1c1c'; g.beginPath(); g.ellipse(mx, my, hr * 0.15, hr * 0.06, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = INK; }
  else if (M === 'grin' || M === 'grimace') {
    const w = hr * 0.27, h = hr * 0.15, yy = my - hr * 0.03; g.fillStyle = '#fff'; g.beginPath();
    if (M === 'grin') { g.moveTo(mx - w, yy); g.lineTo(mx + w, yy); g.quadraticCurveTo(mx + w, yy + h * 1.6, mx, yy + h * 1.6); g.quadraticCurveTo(mx - w, yy + h * 1.6, mx - w, yy); }
    else { g.roundRect(mx - w, yy, w * 2, h, h * 0.3); }
    g.fill(); g.stroke(); g.save(); g.clip(); g.lineWidth = lw * 0.45; for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(mx + i * w * 0.36, yy); g.lineTo(mx + i * w * 0.36, yy + h * 1.8); g.stroke(); } if (M === 'grimace') { g.beginPath(); g.moveTo(mx - w, yy + h / 2); g.lineTo(mx + w, yy + h / 2); g.stroke(); } g.restore();
    if (M === 'grimace') { g.beginPath(); g.moveTo(mx - w, yy + h); g.lineTo(mx - w - hr * 0.06, yy + h + hr * 0.06); g.moveTo(mx + w, yy + h); g.lineTo(mx + w + hr * 0.06, yy + h + hr * 0.06); g.stroke(); }
    g.fillStyle = INK;
  }
  // mustache
  if (cs.mustache) { g.fillStyle = cs.hairColor || '#3a2418'; g.beginPath(); g.moveTo(mx, my - hr * 0.12); g.bezierCurveTo(mx - hr * 0.12, my - hr * 0.2, mx - hr * 0.3, my - hr * 0.12, mx - hr * 0.3, my - hr * 0.02); g.bezierCurveTo(mx - hr * 0.18, my - hr * 0.07, mx - hr * 0.08, my - hr * 0.04, mx, my - hr * 0.07); g.bezierCurveTo(mx + hr * 0.08, my - hr * 0.04, mx + hr * 0.18, my - hr * 0.07, mx + hr * 0.3, my - hr * 0.02); g.bezierCurveTo(mx + hr * 0.3, my - hr * 0.12, mx + hr * 0.12, my - hr * 0.2, mx, my - hr * 0.12); g.fill(); g.lineWidth = lw * 0.5; g.stroke(); }
  for (const x of extras) {
    if (x === 'sweat') { const yy = -hr * 0.45 + ((t * 60 * 1.2) % 40); g.fillStyle = '#9fd8ff'; g.lineWidth = lw * 0.55; g.beginPath(); const sx = hr * 0.78; g.moveTo(sx, yy - hr * 0.16); g.quadraticCurveTo(sx + hr * 0.12, yy, sx, yy + hr * 0.06); g.quadraticCurveTo(sx - hr * 0.12, yy, sx, yy - hr * 0.16); g.fill(); g.stroke(); }
    if (x === 'blush') { g.fillStyle = 'rgba(239,120,150,0.45)'; g.beginPath(); g.ellipse(fx - hr * 0.5, hr * 0.2, hr * 0.12, hr * 0.06, 0, 0, 7); g.ellipse(fx + hr * 0.5, hr * 0.2, hr * 0.12, hr * 0.06, 0, 0, 7); g.fill(); }
    if (x === 'stress') { g.lineWidth = lw * 0.6; for (const a of [-2.4, -2.0, -1.6]) { g.beginPath(); g.moveTo(Math.cos(a) * hr * 1.12 + hr * 0.4, Math.sin(a) * hr * 1.12); g.lineTo(Math.cos(a) * hr * 1.35 + hr * 0.4, Math.sin(a) * hr * 1.35); g.stroke(); } }
    if (x === 'sparkle') { g.fillStyle = '#ffd84a'; for (const [px, py] of [[-hr * 0.95, -hr * 0.9], [hr * 1.0, -hr * 0.7]]) { g.beginPath(); for (let i = 0; i < 8; i++) { const r = (i % 2 ? 0.04 : 0.16) * hr, a = i * Math.PI / 4; g.lineTo(px + Math.cos(a) * r, py + Math.sin(a) * r); } g.fill(); } }
  }
}

function drawProp(g, prop, X, Y, hands, lw, st) {
  const H = HP; g.lineWidth = lw * 0.8; g.strokeStyle = INK;
  if (prop === 'bill' || prop === 'billR' || prop === 'bill2' || prop === 'bill100' || prop === 'bill2R' || prop === 'bill100R') {
    const h = prop.endsWith('R') ? hands.R : [(hands.L[0] + hands.R[0]) / 2, (hands.L[1] + hands.R[1]) / 2];
    const den = globalThis.BILL_DEN || (prop.startsWith('bill100') ? '100' : prop.startsWith('bill2') ? '2' : '10');
    g.save(); g.translate(X(h[0]), Y(h[1]) - 0.02 * H); g.rotate(-0.15); bill(g, 0.62 * H, 0.28 * H, lw, den); g.restore();
  } else if (prop === 'coin') {
    const h = hands.R; g.save(); g.translate(X(h[0]), Y(h[1]) - 0.07 * H);
    g.fillStyle = '#c8733a'; g.strokeStyle = INK; g.lineWidth = lw * 0.6; g.beginPath(); g.arc(0, 0, 0.11 * H, 0, 7); g.fill(); g.stroke();
    g.fillStyle = '#e8a06a'; g.beginPath(); g.arc(-0.02 * H, -0.02 * H, 0.07 * H, 0, 7); g.fill();
    g.fillStyle = '#7a3e1a'; g.font = `800 ${0.1 * H}px Poppins`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('1¢', 0, 0.005 * H); g.restore();
  } else if (prop === 'bulb') {
    const h = hands.R; g.save(); g.translate(X(h[0]), Y(h[1]) - 0.17 * H);
    g.fillStyle = st.bulbOn ? '#fff7c2' : '#e9f3ff'; g.beginPath(); g.arc(0, -0.05 * H, 0.16 * H, 0, 7); g.fill(); g.stroke();
    g.fillStyle = '#9aa0a8'; g.fillRect(-0.08 * H, 0.08 * H, 0.16 * H, 0.12 * H); g.strokeRect(-0.08 * H, 0.08 * H, 0.16 * H, 0.12 * H);
    if (st.bulbOn) { g.strokeStyle = '#ffd84a'; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; g.beginPath(); g.moveTo(Math.cos(a) * 0.24 * H, -0.05 * H + Math.sin(a) * 0.24 * H); g.lineTo(Math.cos(a) * 0.36 * H, -0.05 * H + Math.sin(a) * 0.36 * H); g.stroke(); } }
    g.restore();
  } else if (prop === 'clipboard') {
    const h = hands.L; g.save(); g.translate(X(h[0]) - 0.05 * H, Y(h[1]) - 0.25 * H); g.rotate(0.12);
    g.fillStyle = '#b07a43'; g.fillRect(-0.2 * H, -0.05 * H, 0.42 * H, 0.55 * H); g.strokeRect(-0.2 * H, -0.05 * H, 0.42 * H, 0.55 * H);
    g.fillStyle = '#fff'; g.fillRect(-0.15 * H, 0.03 * H, 0.32 * H, 0.42 * H); g.fillStyle = '#9aa0a8'; g.fillRect(-0.07 * H, -0.08 * H, 0.16 * H, 0.08 * H);
    g.lineWidth = lw * 0.35; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(-0.11 * H, (0.1 + i * 0.07) * H); g.lineTo((0.1 - (i % 2) * 0.06) * H, (0.1 + i * 0.07) * H); g.stroke(); }
    g.restore();
  } else if (prop === 'phone') {
    const h = hands.R; g.save(); g.translate(X(h[0]) - 0.02 * H, Y(h[1]) - 0.2 * H); g.rotate(-0.1);
    g.fillStyle = '#231a17'; g.beginPath(); g.roundRect(-0.13 * H, -0.24 * H, 0.26 * H, 0.46 * H, 0.04 * H); g.fill(); g.stroke();
    g.fillStyle = '#7DD2FD'; g.fillRect(-0.1 * H, -0.2 * H, 0.2 * H, 0.36 * H); g.fillStyle = '#004EBA'; g.fillRect(-0.07 * H, -0.15 * H, 0.14 * H, 0.04 * H); g.fillStyle = '#7ED116'; g.fillRect(-0.07 * H, -0.06 * H, 0.1 * H, 0.04 * H); g.fillRect(-0.07 * H, 0.02 * H, 0.12 * H, 0.04 * H);
    g.restore();
  } else if (prop === 'paper' || prop === 'papers') {
    const h = [(hands.L[0] + hands.R[0]) / 2, (hands.L[1] + hands.R[1]) / 2];
    g.save(); g.translate(X(h[0]), Y(h[1]) - 0.2 * H); g.rotate(0.05);
    const n = prop === 'papers' ? 5 : 1;
    for (let i = n - 1; i >= 0; i--) { g.save(); g.translate(i * 0.03 * H, -i * 0.05 * H); g.rotate((i % 2 ? -1 : 1) * 0.06 * i); g.fillStyle = '#f6efd8'; g.fillRect(-0.3 * H, -0.36 * H, 0.6 * H, 0.72 * H); g.strokeRect(-0.3 * H, -0.36 * H, 0.6 * H, 0.72 * H);
      if (i === 0) { g.strokeStyle = '#b8893a'; g.lineWidth = lw * 0.5; g.strokeRect(-0.25 * H, -0.31 * H, 0.5 * H, 0.62 * H); g.fillStyle = INK; g.font = `800 ${0.07 * H}px Poppins`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('STOCK', 0, -0.2 * H); g.fillText('CERTIFICATE', 0, -0.12 * H); g.lineWidth = lw * 0.35; g.strokeStyle = INK; for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(-0.18 * H, (0.0 + k * 0.06) * H); g.lineTo(0.18 * H, (0.0 + k * 0.06) * H); g.stroke(); } g.fillStyle = '#d9342b'; g.beginPath(); g.arc(0.16 * H, 0.24 * H, 0.05 * H, 0, 7); g.fill(); }
      g.restore(); g.strokeStyle = INK; g.lineWidth = lw * 0.8; }
    g.restore();
  } else if (prop === 'news') {
    const h = [(hands.L[0] + hands.R[0]) / 2, (hands.L[1] + hands.R[1]) / 2];
    g.save(); g.translate(X(h[0]), Y(h[1]) - 0.25 * H); g.rotate(-0.04);
    g.fillStyle = '#efe9da'; g.fillRect(-0.42 * H, -0.36 * H, 0.84 * H, 0.66 * H); g.strokeRect(-0.42 * H, -0.36 * H, 0.84 * H, 0.66 * H);
    g.fillStyle = INK; g.font = `900 ${0.13 * H}px Poppins`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('NEWS', 0, -0.24 * H);
    g.fillRect(-0.36 * H, -0.15 * H, 0.72 * H, 0.03 * H); g.font = `800 ${0.07 * H}px Poppins`; g.fillStyle = '#d9342b'; g.fillText('STOCKS JUMP!', 0, -0.06 * H);
    g.lineWidth = lw * 0.3; for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(-0.34 * H, (0.04 + k * 0.06) * H); g.lineTo(0.34 * H, (0.04 + k * 0.06) * H); g.stroke(); }
    g.restore(); g.lineWidth = lw * 0.8;
  } else if (prop === 'jar' || prop === 'jarSprout') {
    const h = [(hands.L[0] + hands.R[0]) / 2, (hands.L[1] + hands.R[1]) / 2];
    g.save(); g.translate(X(h[0]), Y(h[1]) - 0.12 * H);
    const w = 0.9 * H, hh = 0.95 * H;
    // sprout
    const sp = st.sprout ?? 0;
    if (sp > 0) { g.strokeStyle = '#3c8a1e'; g.lineWidth = lw * 0.8; g.beginPath(); g.moveTo(0, -hh * 0.45); g.lineTo(0, -hh * 0.45 - 0.35 * H * sp); g.stroke(); g.fillStyle = '#7ED116'; g.strokeStyle = INK; g.lineWidth = lw * 0.5; for (const sd of [-1, 1]) { g.save(); g.translate(0, -hh * 0.45 - 0.3 * H * sp); g.rotate(sd * 0.7); g.scale(sp, sp); g.beginPath(); g.ellipse(sd * 0.1 * H, 0, 0.12 * H, 0.06 * H, 0, 0, 7); g.fill(); g.stroke(); g.restore(); } }
    g.strokeStyle = INK; g.lineWidth = lw * 0.8;
    g.fillStyle = 'rgba(205,236,248,0.92)'; g.beginPath(); g.roundRect(-w / 2, -hh / 2, w, hh, 0.12 * H); g.fill();
    // coins/bill inside
    g.lineWidth = lw * 0.5; for (const [cx, cy] of [[-0.18, 0.36], [0.02, 0.38], [0.2, 0.35], [-0.08, 0.27], [0.11, 0.27]]) { g.fillStyle = '#f5c518'; g.beginPath(); g.ellipse(cx * w, cy * hh, w * 0.11, hh * 0.05, 0, 0, 7); g.fill(); g.stroke(); } g.strokeStyle = INK; g.lineWidth = lw * 0.8;
    g.stroke();
    g.fillStyle = '#9aa0a8'; g.beginPath(); g.roundRect(-w * 0.42, -hh / 2 - 0.1 * H, w * 0.84, 0.12 * H, 0.03 * H); g.fill(); g.stroke();
    g.fillStyle = '#f6f3e8'; g.fillRect(-w * 0.4, -hh * 0.22, w * 0.8, hh * 0.26); g.strokeRect(-w * 0.4, -hh * 0.22, w * 0.8, hh * 0.26);
    g.fillStyle = INK; g.font = `800 ${0.14 * H}px Poppins`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText("PIP'S FUND", 0, -hh * 0.09);
    g.fillStyle = 'rgba(255,255,255,0.6)'; g.fillRect(-w * 0.38, -hh * 0.4, w * 0.08, hh * 0.75);
    g.restore();
  }
}
export function bill(g, w, h, lw, den = '10') {
  if (den === '100K') { g.fillStyle = '#f2c35a'; g.strokeStyle = INK; g.lineWidth = lw * 0.6; g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, h * 0.08); g.fill(); g.stroke(); g.strokeStyle = '#8a5a14'; g.lineWidth = lw * 0.35; g.strokeRect(-w * 0.42, -h * 0.36, w * 0.84, h * 0.72); g.fillStyle = '#fbe6b0'; g.beginPath(); g.ellipse(0, 0, h * 0.28, h * 0.32, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#6b3f0a'; g.font = `800 ${h * 0.3}px Poppins`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('100K', -w * 0.3, -h * 0.14); g.fillText('100K', w * 0.3, h * 0.16); return; }
  g.fillStyle = den === '100' ? '#cfe3c4' : '#9ccc7a'; g.strokeStyle = INK; g.lineWidth = lw * 0.6; g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, h * 0.08); g.fill(); g.stroke();
  g.strokeStyle = '#4f7a3a'; g.lineWidth = lw * 0.35; g.strokeRect(-w * 0.42, -h * 0.36, w * 0.84, h * 0.72);
  g.fillStyle = '#e3f0d3'; g.beginPath(); g.ellipse(0, 0, h * 0.28, h * 0.32, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = '#2f5a25'; g.font = `800 ${h * 0.42}px Poppins`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(den, -w * 0.32, -h * 0.12); g.fillText(den, w * 0.32, h * 0.14);
  if (den === '100') { g.fillStyle = '#2a6fd6'; g.fillRect(w * 0.12, -h * 0.5, w * 0.04, h); }
}
