import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Char, HW } from './char.js';
import { buildDoor, buildSection, buildVault, buildStreet } from './sets.js';
import { buildOffice, buildHall, buildStreet2, setClock } from './sets2.js';
import * as FILM from './film.js';
const { CAST, EMPH, makeShots } = FILM;
import { clamp, lerp, lerp3, easeInOutSine, easeOutExpo, easeOutBack, easeOutCubic, noise1 } from './util.js';

let fontsReady = false;
const WIDTH = 1080, HEIGHT = 1920, FPS = 30;
const params = new URLSearchParams(location.search);
const SCALE = parseFloat(params.get('scale') || '1');
const RW = Math.round(WIDTH * SCALE), RH = Math.round(HEIGHT * SCALE);

// ---------- timeline (from VO) or estimate
let TL = window.TIMELINE;
if (!TL) {
  const lines = window.LINES; TL = []; let t = 0.25;
  for (const l of lines) { const ws = l.show.split(' '); const words = ws.map((w, i) => ({ w, s: t + i * 0.36, e: t + i * 0.36 + 0.3 })); const end = t + ws.length * 0.36; TL.push({ text: l.show, start: t, end, words }); t = end + (l.gap || 0.2); }
}
const W = (l, w) => TL[l].words[w].s;
const LS = (l) => TL[l].start;
const VO_END = TL[TL.length - 1].end;
const END = VO_END + 0.9;
const NFRAMES = Math.ceil(END * FPS);
const SHOTS = makeShots(W, LS, END);

// ---------- renderer
const glc = document.createElement('canvas');
const renderer = new THREE.WebGLRenderer({ canvas: glc, antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(1); renderer.setSize(RW, RH, false);
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.08;
renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer); scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.35;
const camera = new THREE.PerspectiveCamera(45, RW / RH, 0.05, 200);

await loadFonts();
const BUILDERS = { door: buildDoor, section: buildSection, vault: buildVault, street: buildStreet, office: buildOffice, hall: buildHall, street2: buildStreet2 };
const SETS = {}; for (const [name, cfg] of Object.entries(FILM.SETCFG)) SETS[name] = BUILDERS[cfg.type || name](scene, cfg);
const BG0 = { door: 0x1d1b20, section: 0xa9d2f2, vault: 0x1a1612, street: 0xbfe0f5, office: 0x2a1f18, hall: 0x1c1a16, street2: 0xbfe0f5 };
const GR0 = { door: { lift: [0.02, 0.015, 0.03], gain: [1.03, 1.0, 0.96], sat: 1.06, vig: 0.38, bloom: 0.35 }, section: { lift: [0.0, 0.01, 0.02], gain: [1.02, 1.0, 0.98], sat: 1.08, vig: 0.28, bloom: 0.35 }, vault: { lift: [0.03, 0.015, 0.0], gain: [1.06, 1.0, 0.9], sat: 1.12, vig: 0.4, bloom: 0.42 }, street: { lift: [0.01, 0.01, 0.02], gain: [1.02, 1.01, 0.97], sat: 1.08, vig: 0.25, bloom: 0.3 }, office: { lift: [0.02, 0.012, 0.0], gain: [1.04, 1.0, 0.93], sat: 1.1, vig: 0.36, bloom: 0.32 }, hall: { lift: [0.015, 0.02, 0.01], gain: [1.02, 1.01, 0.95], sat: 1.06, vig: 0.4, bloom: 0.35 } };
GR0.street2 = GR0.street;
const BG = {}, GRADE = {}; for (const [n, cfg] of Object.entries(FILM.SETCFG)) { const ty = cfg.type || n; BG[n] = cfg.bg ?? BG0[ty]; GRADE[n] = cfg.grade || GR0[ty]; }

// characters
const CH = {}; for (const [k, spec] of Object.entries(CAST)) { CH[k] = new Char(spec); CH[k].group.visible = false; scene.add(CH[k].group); }

// ---------- post
const rt = new THREE.WebGLRenderTarget(RW, RH, { type: THREE.HalfFloatType, samples: 4 });
const composer = new EffectComposer(renderer, rt); composer.setPixelRatio(1); composer.setSize(RW, RH);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(RW / 2, RH / 2), 0.5, 0.5, 0.86); composer.addPass(bloom);
const gradePass = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, lift: { value: new THREE.Vector3() }, gain: { value: new THREE.Vector3(1, 1, 1) }, sat: { value: 1 }, vig: { value: 0.3 }, time: { value: 0 }, grain: { value: 0.025 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);} ',
  fragmentShader: `uniform sampler2D tDiffuse; uniform vec3 lift, gain; uniform float sat, vig, time, grain; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)) + time*7.0) * 43758.5453); }
    void main(){ vec4 c=texture2D(tDiffuse,vUv); vec3 col=c.rgb*gain + lift*(1.0-c.rgb);
      float l=dot(col, vec3(0.2126,0.7152,0.0722)); col=mix(vec3(l), col, sat);
      vec2 d=(vUv-0.5)*vec2(1.0,1.25); col*=1.0-vig*smoothstep(0.25,0.85,length(d));
      col+= (h(vUv*1000.0)-0.5)*grain; gl_FragColor=vec4(col,c.a);} `,
});
composer.addPass(gradePass); composer.addPass(new OutputPass());

// ---------- output canvas (captions etc.)
const out = document.createElement('canvas'); out.width = WIDTH; out.height = HEIGHT; document.body.appendChild(out);
const og = out.getContext('2d');
const prevC = document.createElement('canvas'); prevC.width = WIDTH; prevC.height = HEIGHT; const pg = prevC.getContext('2d');

// ---------- helpers
function setOf(shot) { return SETS[shot.set]; }
function W3(shot, p) { const o = setOf(shot).position; return new THREE.Vector3(p[0] + o.x, p[1] + o.y, p[2] + o.z); }
function keyAt(list, t, def) { let v = def; if (list) for (const [k, val] of list) if (t >= k) v = val; return v; }
function keyTime(list, t) { let k0 = -1; if (list) for (const [k] of list) if (t >= k) k0 = k; return k0; }
function activeWord(t) {
  for (let l = 0; l < TL.length; l++) { const L = TL[l]; const next = l + 1 < TL.length ? TL[l + 1].start : END; if (t >= L.start - 0.02 && t < next) { let wi = -1; for (let i = 0; i < L.words.length; i++) if (t >= L.words[i].s - 0.02) wi = i; return { l, wi, L }; } }
  return null;
}
function speaking(t, lines) { for (const l of lines) { const L = TL[l]; if (!L) continue; for (const w of L.words) if (t >= w.s && t <= w.e) return true; } return false; }

let lastSet = null;
function applySet(name) {
  for (const [k, G] of Object.entries(SETS)) { G.visible = k === name; const kl = G.userData.keyLight; if (kl) kl.castShadow = k === name; }
  if (lastSet !== name) { scene.background = new THREE.Color(BG[name]); const gr = GRADE[name]; gradePass.uniforms.lift.value.set(...gr.lift); gradePass.uniforms.gain.value.set(...gr.gain); gradePass.uniforms.sat.value = gr.sat; gradePass.uniforms.vig.value = gr.vig; bloom.strength = gr.bloom; lastSet = name; }
}

function cartX(shot, t) {
  const f = shot.fx && shot.fx.cart; if (!f) return null;
  if (f === 'end') return 1.0; const u = clamp((t - f[0]) / (f[1] - f[0]), 0, 1); return lerp(-2.7, 1.0, easeInOutSine(u));
}

function drawMonitor(t, shot) {
  const M = SETS.vault.userData.monitor; const c = M.canvas, g = c.getContext('2d');
  g.fillStyle = '#071a22'; g.fillRect(0, 0, 1024, 600);
  g.strokeStyle = 'rgba(80,220,255,0.08)'; for (let y = 0; y < 600; y += 6) { g.beginPath(); g.moveTo(0, y); g.lineTo(1024, y); g.stroke(); }
  g.fillStyle = '#3fe0ff'; g.font = '800 62px Poppins'; g.textAlign = 'left'; g.textBaseline = 'top';
  g.fillText('GOLD TRANSFER ORDER', 50, 40); g.fillRect(50, 118, 924, 6);
  const t0 = LS(6);
  const lines = [['FROM:  CAGE 12', 0.0, '#f6f3e8'], ['TO:      CAGE 31', 0.5, '#f6f3e8'], ['BARS:   48', 1.0, '#ffd84a']];
  lines.forEach(([s, d, col], i) => { if (t >= t0 + d) { g.fillStyle = col; g.font = '800 70px Poppins'; g.fillText(s, 70, 160 + i * 92); } });
  const st = shot.fx && shot.fx.stamp; const stampT = st || W(6, 8);
  if (t >= stampT) { const k = clamp((t - stampT) / 0.13, 0, 1); const s = lerp(1.8, 1, easeOutBack(k)); g.save(); g.translate(512, 500); g.rotate(-0.06); g.scale(s, s); g.globalAlpha = k; g.strokeStyle = '#ff3b3b'; g.lineWidth = 10; g.strokeRect(-330, -55, 660, 110); g.fillStyle = '#ff3b3b'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '800 74px Poppins'; g.fillText('SHIPPING: NONE', 0, 4); g.restore(); }
  else if (Math.floor(t * 2) % 2) { g.fillStyle = '#3fe0ff'; g.fillRect(70, 470, 30, 60); }
  M.tex.needsUpdate = true;
}

// ---------- render one shot at time t into the WebGL canvas
function renderShot(shot, t) {
  const G = setOf(shot); applySet(shot.set);
  const dur = shot.t1 - shot.t; const u = clamp((t - shot.t) / dur, 0, 1);
  // props / fx
  const cv = G.userData.canvases || {};
  for (const [nm, C] of Object.entries(cv)) { const fn = FILM.DRAW && FILM.DRAW[shot.set + '.' + nm]; if (fn) { fn(C.canvas.getContext('2d'), t, shot, { W, LS, C, END }); C.tex.needsUpdate = true; } }
  if (FILM.CLOCK && G.userData.clocks) setClock(G, FILM.CLOCK(t, shot, { W, LS }));
  if (G.userData.leaves) { for (const l of G.userData.leaves) { const d = l.userData; const y = 5 - ((t * d.sp + d.ph) % 1) * 5.5; l.position.set(d.x + Math.sin(t + d.ph) * 0.4, y, d.z); l.rotation.set(t * 2 + d.ph, t * 1.3, 0); } }
  if (FILM.UPDATE) FILM.UPDATE(shot, t, G, { W, LS, u, SETS });
  G.traverse((o) => { if (o.userData.update) o.userData.update(t); });
  for (const s of (G.userData.glints || [])) { const v = Math.max(0, Math.sin(t * 2.2 + s.userData.ph * 3)); s.scale.setScalar(s.userData.base * Math.pow(v, 6) + 0.0001); }
  // camera
  const c = shot.cam; const e = c.ease === 'inout' ? easeInOutSine(u) : easeInOutSine(u);
  let pos = lerp3(c.from, c.to, e);
  let look;
  if (c.look === 'pip' || c.look === 'a0') { const a = shot.actors[0]; const p = a.to ? lerp3(a.pos, a.to, easeInOutSine(u)) : a.pos; look = [p[0], 1.0, p[2]]; }
  else look = c.lookTo ? lerp3(c.look, c.lookTo, e) : c.look;
  // snap zoom
  if (shot.snap && t >= shot.snap) { const k = easeOutExpo(clamp((t - shot.snap) / 0.13, 0, 1)); pos = lerp3(pos, look, 0.22 * k); }
  const P = W3(shot, pos), L = W3(shot, look);
  // handheld drift
  const hs = 0.012; P.x += noise1(t * 0.9, 1) * hs; P.y += noise1(t * 0.8, 2) * hs; L.x += noise1(t * 0.7, 3) * hs * 1.5; L.y += noise1(t * 0.6, 4) * hs * 1.5;
  camera.position.copy(P); camera.fov = c.fov; camera.updateProjectionMatrix(); camera.lookAt(L);
  // whip-in: fast yaw settle in the first 6 frames
  if (shot.trans === 'whip') { const k = clamp((t - shot.t) / 0.2, 0, 1); camera.rotateY((1 - easeOutExpo(k)) * 0.5); }
  // actors
  for (const ch of Object.values(CH)) ch.group.visible = false;
  for (const a of (shot.actors || [])) {
    const ch = CH[a.c]; ch.group.visible = true;
    let p = a.pos;
    if (a.to) p = lerp3(a.pos, a.to, easeInOutSine(u));
    if (a.tt) { const k = easeInOutSine(clamp((t - a.tt[0]) / (a.tt[1] - a.tt[0]), 0, 1)); p = lerp3(a.pos, a.to2, k); }
    const wp = W3(shot, p); ch.group.position.copy(wp);
    ch.group.rotation.y = Math.atan2(camera.position.x - wp.x, camera.position.z - wp.z);
    const tint = G.userData.tint || [1, 1, 1]; ch.mat.color.setRGB(...tint);
    // screen-constant line width
    const dist = camera.position.distanceTo(wp.clone().add(new THREE.Vector3(0, 1.0, 0)));
    const hpx = HW / (2 * dist * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))) * HEIGHT;
    const line = clamp(7.5 * 300 / hpx, 5, 24);
    const pose = keyAt(a.poses, t, a.pose); const pk = keyTime(a.poses, t);
    let prevPose = a.pose; if (a.poses) { let pp = a.pose; for (const [k, v] of a.poses) { if (t >= k) { prevPose = pp; pp = v; } } }
    let face = keyAt(a.faces, t, 'dot flat line');
    if (a.talk !== undefined) { const tl = Array.isArray(a.talk) ? a.talk : [a.talk]; const sp = speaking(t, tl); const shapes = ['talk-a', 'talk-o', 'talk-e', 'line', 'talk-a', 'smile']; face = face.replace('talk', sp ? shapes[Math.floor(t * 9.5) % shapes.length] : 'smile'); }
    let squash = 1; if (shot.snap && t >= shot.snap) { const k = (t - shot.snap) / 0.1; squash = k < 1 ? 1.12 : k < 2 ? 0.94 : 1; }
    const prop = a.prop; let sprout = 0; if (shot.fx && shot.fx.sprout) { const s = shot.fx.sprout; sprout = s[1] < 0.1 ? 1.25 : easeOutBack(clamp((t - s[0]) / (s[1] - s[0]), 0, 1)) * 1.0; }
    ch.draw({ pose, prevPose, poseT: pk < 0 ? 9 : t - pk, face, look: a.look || 0, lightX: G.userData.lightX, t, line, prop, walking: a.walking, walk: t * 1.6, crouch: a.pose === 'crouch', squash, bulbOn: false, sprout, rim: (FILM.RIM && FILM.RIM[shot.set]) || null });
  }
  gradePass.uniforms.time.value = t;
  composer.render();
}

// ---------- captions & overlays
async function loadFonts() {
  if (fontsReady) return;
  for (const [w, f] of [[800, 'Poppins-ExtraBold'], [900, 'Poppins-Black']]) { const ff = new FontFace('Poppins', `url(../fonts/${f}.ttf)`, { weight: String(w) }); await ff.load(); document.fonts.add(ff); }
  fontsReady = true;
}
function caption(t) {
  const a = activeWord(t); if (!a || a.wi < 0) return;
  const w = a.L.words[a.wi]; const word = w.w; const emph = EMPH.some(([l, i]) => l === a.l && i === a.wi);
  const k = clamp((t - w.s) / (4 / FPS), 0, 1); const s = (k < 1 ? lerp(0.6, 1.0, easeOutBack(k)) : 1) * (emph ? 1.15 : 1);
  og.save(); og.translate(WIDTH / 2, HEIGHT * 0.70); og.scale(s, s);
  og.font = '800 86px Poppins'; og.textAlign = 'center'; og.textBaseline = 'middle'; og.lineJoin = 'round';
  og.shadowColor = 'rgba(0,0,0,0.45)'; og.shadowOffsetY = 4; og.shadowBlur = 6; og.lineWidth = 11; og.strokeStyle = '#000'; og.strokeText(word, 0, 0);
  og.shadowColor = 'transparent'; og.fillStyle = emph ? '#ffd84a' : '#ffffff'; og.fillText(word, 0, 0); og.restore();
}
function hookBanner(t) {
  if (t >= (FILM.HOOK_END ? FILM.HOOK_END({ W, LS }) : LS(1)) - 0.05) return;
  og.save(); og.textAlign = 'center'; og.textBaseline = 'middle'; og.lineJoin = 'round';
  let y = 300; for (const [s, col, sz] of FILM.HOOK) { og.font = `900 ${sz}px Poppins`; og.lineWidth = 14; og.strokeStyle = '#000'; og.strokeText(s, WIDTH / 2, y); og.fillStyle = col; og.fillText(s, WIDTH / 2, y); y += sz * 1.12; }
  og.restore();
}
function footnote(t) {
  for (const F of (FILM.FOOT || [])) {
    if (t < LS(F.l0) || t >= (F.l1 >= TL.length ? END : LS(F.l1))) continue;
    og.save(); og.font = '800 30px Poppins'; og.textAlign = 'center'; og.lineJoin = 'round'; og.lineWidth = 6; og.strokeStyle = 'rgba(0,0,0,0.85)'; og.fillStyle = '#ffffff';
    og.strokeText(F.text, WIDTH / 2, 1520); og.fillText(F.text, WIDTH / 2, 1520); og.restore();
  }
}
function iris(t, shot) {
  const t0 = VO_END + 0.2; if (t < t0) return; const k = easeInOutSine(clamp((t - t0) / 0.6, 0, 1));
  const cx = WIDTH * (FILM.IRIS ? FILM.IRIS[0] : 0.5), cy = HEIGHT * (FILM.IRIS ? FILM.IRIS[1] : 0.45); const R = lerp(1400, 0, k);
  og.save(); og.fillStyle = '#0d0a09'; og.beginPath(); og.rect(0, 0, WIDTH, HEIGHT); og.arc(cx, cy, Math.max(R, 0.1), 0, Math.PI * 2, true); og.fill('evenodd');
  og.strokeStyle = '#231a17'; og.lineWidth = 18; og.beginPath(); og.arc(cx, cy, Math.max(R, 0.1), 0, Math.PI * 2); og.stroke(); og.restore();
}

function shotAt(t) { let i = 0; for (let k = 0; k < SHOTS.length; k++) if (t >= SHOTS[k].t) i = k; return i; }

async function renderFrame(f) {
  if (!fontsReady) await loadFonts();
  const t = f / FPS; const i = shotAt(t); const shot = SHOTS[i];
  renderShot(shot, t);
  og.drawImage(glc, 0, 0, WIDTH, HEIGHT);
  // dissolve: blend previous shot over the first 10 frames
  if (shot.trans === 'dissolve' && i > 0 && t - shot.t < 10 / FPS) {
    const a = 1 - (t - shot.t) / (10 / FPS); pg.drawImage(out, 0, 0); renderShot(SHOTS[i - 1], t); og.drawImage(glc, 0, 0, WIDTH, HEIGHT); const cur = pg; og.globalAlpha = 1 - a; og.drawImage(prevC, 0, 0); og.globalAlpha = 1;
  }
  if (shot.trans === 'flash' && t - shot.t < 2 / FPS) { og.fillStyle = 'rgba(255,255,255,0.85)'; og.fillRect(0, 0, WIDTH, HEIGHT); }
  if (shot.fx && shot.fx.stamp && t >= shot.fx.stamp && t - shot.fx.stamp < 2 / FPS) { og.fillStyle = 'rgba(255,60,60,0.45)'; og.fillRect(0, 0, WIDTH, HEIGHT); }
  hookBanner(t); footnote(t); caption(t); iris(t, shot);
  return out.toDataURL('image/jpeg', 0.93);
}

window.ENGINE = { renderFrame, NFRAMES, FPS, END, SHOTS: SHOTS.map((s) => ({ id: s.id, t: s.t, t1: s.t1 })), TL };
window.ENGINE_READY = true;
