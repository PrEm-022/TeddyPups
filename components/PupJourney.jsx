'use client';

import React, { useRef, useEffect } from 'react';

// Paw path generator (Module 49054)
function ellipsePath(cx, cy, rx, ry, deg) {
  let rad = (deg * Math.PI) / 180;
  let cos = Math.cos(rad);
  let sin = Math.sin(rad);
  let pt = (x, y) => `${(cx + x * cos - y * sin).toFixed(2)} ${(cy + x * sin + y * cos).toFixed(2)}`;
  return `M${pt(rx, 0)}C${pt(rx, 0.5523 * ry)} ${pt(0.5523 * rx, ry)} ${pt(0, ry)}C${pt(-0.5523 * rx, ry)} ${pt(-rx, 0.5523 * ry)} ${pt(-rx, 0)}C${pt(-rx, -0.5523 * ry)} ${pt(-0.5523 * rx, -ry)} ${pt(0, -ry)}C${pt(0.5523 * rx, -ry)} ${pt(rx, -0.5523 * ry)} ${pt(rx, 0)}Z`;
}

export const PAW_PATH =
  'M32 30.5c-7.6 0-15.6 8.3-15.6 15.5 0 5.4 4.2 8.3 9.2 8.3 2.6 0 4.5-1.1 6.4-1.1s3.8 1.1 6.4 1.1c5 0 9.2-2.9 9.2-8.3 0-7.2-8-15.5-15.6-15.5z' +
  ellipsePath(14.6, 29.2, 5.3, 6.9, -28) +
  ellipsePath(24.2, 16.6, 5.5, 7.3, -10) +
  ellipsePath(39.8, 16.6, 5.5, 7.3, 10) +
  ellipsePath(49.4, 29.2, 5.3, 6.9, 28);

// Geometry & Appearance Constants (Module 1063)
const COLOR_PINK = '#f9b9a6';
const COLOR_BROWN = '#a24a1a';
const EYE_Y = 98;
const COLOR_BODY = '#f2be6b';
const COLOR_LIGHT = '#fbe3b4';
const COLOR_DARK = '#e4a352';
const LEG_Y = 228;
const EYE_POS = [212, 100];
const COLOR_STROKE = '#2a170e';
const PUPPET_WIDTH = 300;
const PUPPET_HEIGHT = 240;

const A_BODY = [196, 206];
const R_HEAD = [212, 100];
const S_FN = [186, 194];
const I_FF = [168, 192];
const N_BN = [110, 194];
const O_BF = [94, 192];
const L_TAIL = [84, 150];
const D_EARL = [174, 82];
const C_EARR = [250, 82];

function puffPath(cx, cy, rx, ry, bumps, puffDepth, startAngle = -Math.PI / 2, tiltDeg = 0) {
  let tiltRad = (tiltDeg * Math.PI) / 180;
  let pt = (angle, extra) => {
    let x = Math.cos(angle) * (rx + extra);
    let y = Math.sin(angle) * (ry + (ry / rx) * extra);
    return `${(cx + x * Math.cos(tiltRad) - y * Math.sin(tiltRad)).toFixed(1)} ${(cy + x * Math.sin(tiltRad) + y * Math.cos(tiltRad)).toFixed(1)}`;
  };
  let d = '';
  for (let i = 0; i < bumps; i++) {
    let a1 = startAngle + (i / bumps) * Math.PI * 2;
    let a2 = startAngle + ((i + 1) / bumps) * Math.PI * 2;
    let amid = (a1 + a2) / 2;
    d += `${i === 0 ? `M${pt(a1, 0)}` : ''}Q${pt(amid, 2.1 * puffDepth)} ${pt(a2, 0)}`;
  }
  return `${d}Z`;
}

function legPath(width, height) {
  let half = width / 2;
  return `M${-half} -14 C${-half} 4 -12 ${height - 18} -12 ${height - 9} C-12 ${height - 2} -7 ${height} 0 ${height} C9 ${height} 13 ${height - 3} 13 ${height - 9} C13 ${height - 18} ${half} 4 ${half} -14`;
}

const PUPPET_PATHS = {
  body: puffPath(140, 170, 64, 36, 15, 3.4, 0.95 * Math.PI),
  chest: puffPath(192, 166, 30, 32, 9, 3.2, 0.6 * Math.PI),
  tail: puffPath(70, 126, 17, 16, 9, 3.2),
  tailStem: 'M86 152 C80 146 76 140 74 136',
  haunch: puffPath(110, 204, 30, 24, 10, 3.2, Math.PI),
  haunchPaw: 'M112 214 C126 212 142 214 146 221 C148 226 144 229 136 229 L116 229 C108 229 104 224 106 219 Z',
  head: puffPath(212, 100, 51, 46, 16, 3.6),
  topknot: puffPath(212, 52, 17, 12, 8, 2.9, Math.PI),
  earL: puffPath(170, 112, 19, 34, 10, 3.2, -Math.PI / 2, 12),
  earR: puffPath(254, 112, 19, 34, 10, 3.2, -Math.PI / 2, -12),
  muzzle: 'M188 120 C188 106 200 100 212 100 C224 100 236 106 236 120 C236 133 225 140 212 140 C199 140 188 133 188 120 Z',
  nose: 'M204.5 111.5 Q212 107.2 219.5 111.5 Q218.2 118.4 212 120 Q205.8 118.4 204.5 111.5 Z',
  mouth: 'M212 120 V124.5 M212 124.5 Q207.2 129.6 202.8 125.2 M212 124.5 Q216.8 129.6 221.2 125.2',
  mouthOpen: 'M203 126 Q212 122 221 126 Q219 138 212 139 Q205 138 203 126 Z',
  tongue: 'M207.6 127.4 Q212 136.6 216.4 127.4 Z',
  collar: 'M178 146 Q212 162 246 146 L246 154 Q212 170 178 154 Z',
  tag: 'M212 160 C212 156 206 155 206 159.4 C206 163 212 166.6 212 168.4 C212 166.6 218 163 218 159.4 C218 155 212 156 212 160 Z',
  ledgePaws: 'M175 159 C175 148 181 142 190 142 C199 142 205 148 205 159 Z M219 159 C219 148 225 142 234 142 C243 142 249 148 249 159 Z',
  ledgeToes: 'M186 153 v-4.5 M194 153 v-4.5 M230 153 v-4.5 M238 153 v-4.5',
  shadow: { cx: 150, cy: 230, rx: 92, ry: 7 }
};

const LIMB_PATHS = {
  front: legPath(24, 228 - S_FN[1]),
  frontFar: legPath(22, 228 - I_FF[1]),
  back: legPath(30, 228 - N_BN[1]),
  backFar: legPath(28, 228 - O_BF[1])
};

const DEFAULT_POSE = {
  bodyRot: 0, bodyX: 0, bodyY: 0, stretch: 1, headX: 0, headY: 0, headRot: 0,
  earL: 0, earR: 0, tail: 0, fn: 0, ff: 0, bn: 0, bf: 0, sit: 0, eyes: 1,
  happy: 0, tongue: 0, mouth: 0, front: 0
};

const POSES = {
  stand: DEFAULT_POSE,
  walk: { ...DEFAULT_POSE, tail: -6, tongue: 1 },
  sit: { ...DEFAULT_POSE, bodyRot: -24, bodyY: -2, headX: -10, headY: -6, tail: 34, sit: 1, tongue: 1 },
  peek: { ...DEFAULT_POSE, headY: 4, earL: -6, earR: 6, tail: -20, front: 1, tongue: 1 },
  snug: { ...DEFAULT_POSE, headY: 9, headRot: 4, earL: 3, earR: -3, tail: -20, front: 1, tongue: 0 },
  lie: { ...DEFAULT_POSE, bodyRot: -5, bodyY: 22, headX: 12, headY: 40, headRot: 3, fn: -84, ff: -80, sit: 1, tail: 58, tongue: 0 },
  sleep: { ...DEFAULT_POSE, bodyRot: -5, bodyY: 22, headX: 14, headY: 44, headRot: -8, fn: -84, ff: -80, sit: 1, tail: 64, eyes: 0, earL: 4, earR: -4 },
  settle: { ...DEFAULT_POSE, bodyRot: -5, bodyY: 22, headX: 10, headY: 16, fn: -84, ff: -80, sit: 1, tail: 40, tongue: 1 },
  hop: { ...DEFAULT_POSE, bodyRot: -9, stretch: 1.06, headY: -6, fn: -42, ff: -32, bn: 40, bf: 30, earL: -26, earR: 26, tail: -24, tongue: 1 },
  sniff: { ...DEFAULT_POSE, bodyRot: 7, headX: 16, headY: 32, headRot: 9, tail: -14, fn: 6, ff: 4 },
  bow: { ...DEFAULT_POSE, bodyRot: 15, bodyY: 2, headX: 14, headY: 30, fn: -58, ff: -52, tail: -32, happy: 1, tongue: 1 },
  beg: { ...DEFAULT_POSE, bodyRot: -36, bodyY: -6, headX: -18, headY: -18, sit: 1, fn: -70, ff: -64, tail: 30, happy: 1, tongue: 1 }
};

const POSE_KEYS = Object.keys(DEFAULT_POSE);
const DEFAULT_TIME_STATE = {
  phase: 0, stride: 0, time: 0, wag: 0, gazeX: 0, gazeY: 0, blink: 0, ear: 0
};

const r2 = e => Math.round(100 * e) / 100;
const rot = (deg, [x, y]) => `rotate(${r2(deg)} ${x} ${y})`;

function lerpPose(p1, p2, alpha) {
  let res = { ...p1 };
  for (let k of POSE_KEYS) {
    res[k] = p1[k] + (p2[k] - p1[k]) * alpha;
  }
  return res;
}

function evaluatePose(pose, timeState = DEFAULT_TIME_STATE) {
  let sinPhase = Math.sin(timeState.phase);
  let sinPhaseOffset = Math.sin(timeState.phase + Math.PI);
  let strideAngle = 20 + 10 * timeState.stride;
  let strideBob = (1 - Math.cos(2 * timeState.phase)) / 2;
  let isWalking = +(timeState.stride > 0.01);
  let idleBreath = Math.sin(2.4 * timeState.time) * (1 - isWalking);
  let bodyY = pose.bodyY - strideBob * (2.5 + 4 * timeState.stride) * isWalking + 0.6 * idleBreath;
  let bodyRot = pose.bodyRot + 1.6 * Math.sin(timeState.phase) * isWalking;
  let counterRot = -pose.bodyRot;
  let wagAmp = 5 + 17 * timeState.wag;
  let wagFreq = 1.2 + 2.6 * timeState.wag;
  let tailRot = pose.tail + Math.sin(timeState.time * wagFreq * Math.PI * 2) * wagAmp;
  let headYBob = -((1 - Math.cos(2 * timeState.phase - 0.7)) / 2) * (2 + 3 * timeState.stride) * isWalking + 0.9 * idleBreath;

  return {
    body: `translate(${r2(pose.bodyX)} ${r2(bodyY)}) ${rot(bodyRot, A_BODY)} translate(${A_BODY[0]} 0) scale(${r2(pose.stretch)} 1) translate(${-A_BODY[0]} 0)`,
    fn: `translate(${S_FN[0]} ${S_FN[1]}) rotate(${r2(pose.fn + counterRot + sinPhase * strideAngle * isWalking)})`,
    ff: `translate(${I_FF[0]} ${I_FF[1]}) rotate(${r2(pose.ff + counterRot + sinPhaseOffset * strideAngle * isWalking)})`,
    bn: `translate(${N_BN[0]} ${N_BN[1]}) rotate(${r2(pose.bn + sinPhaseOffset * strideAngle * isWalking)})`,
    bf: `translate(${O_BF[0]} ${O_BF[1]}) rotate(${r2(pose.bf + sinPhase * strideAngle * isWalking)})`,
    tail: rot(tailRot, L_TAIL),
    haunch: `translate(0 ${r2(-0.06 * pose.bodyRot)})`,
    head: `translate(${r2(pose.headX)} ${r2(pose.headY + headYBob)}) ${rot(pose.headRot + 1.4 * Math.sin(timeState.phase) * isWalking, R_HEAD)}`,
    earL: rot(pose.earL + timeState.ear + 4 * Math.sin(2 * timeState.phase) * isWalking, D_EARL),
    earR: rot(pose.earR - timeState.ear - 4 * Math.sin(2 * timeState.phase) * isWalking, C_EARR),
    eyes: `translate(${r2(3.4 * timeState.gazeX)} ${r2(2.6 * timeState.gazeY)})`,
    blink: `translate(0 ${r2(98 * timeState.blink * 0.92)}) scale(1 ${r2(1 - 0.92 * timeState.blink)})`,
    openEyes: r2(Math.max(0, pose.eyes - pose.happy)),
    happyEyes: r2(Math.min(pose.happy, pose.eyes)),
    shutEyes: r2(1 - pose.eyes),
    tongue: r2(pose.tongue * (1 - pose.mouth)),
    mouth: r2(pose.mouth),
    backLegs: r2(1 - pose.sit),
    haunchOpacity: r2(pose.sit * (1 - pose.front)),
    side: r2(1 - pose.front),
    ledge: r2(pose.front),
    shadow: `translate(${r2(0.6 * pose.bodyX)} 0) scale(${r2(1 - 0.05 * strideBob * isWalking)} 1)`,
    shadowOpacity: r2(0.12 * (1 - pose.front))
  };
}

// Puppet SVG Component (Module 55334)
const STROKE_COMMON = {
  stroke: COLOR_STROKE,
  strokeWidth: 3.4,
  strokeLinejoin: 'round',
  strokeLinecap: 'round'
};
const STROKE_NONE = { ...STROKE_COMMON, fill: 'none' };

function PuppetLimb({ part, d, len, fill, transform, opacity }) {
  return (
    <g data-p={part} transform={transform} opacity={opacity}>
      <path d={`${d}Z`} fill={fill} />
      <path d={d} {...STROKE_NONE} />
      <path d={`M-3.5 ${len - 7} v5 M4.5 ${len - 7} v5`} {...STROKE_NONE} strokeWidth={2.4} />
    </g>
  );
}

function PuppetEyes() {
  return (
    <>
      <ellipse cx={194} cy={EYE_Y} rx={7.4} ry={8.6} fill={COLOR_STROKE} />
      <ellipse cx={230} cy={EYE_Y} rx={7.4} ry={8.6} fill={COLOR_STROKE} />
      <circle cx={196.6} cy={EYE_Y - 3.4} r={2.7} fill="#fff" />
      <circle cx={232.6} cy={EYE_Y - 3.4} r={2.7} fill="#fff" />
      <circle cx={192} cy={EYE_Y + 3.2} r={1.2} fill="#fff" />
      <circle cx={228} cy={EYE_Y + 3.2} r={1.2} fill="#fff" />
    </>
  );
}

export function PupBuddy({ pose = 'sit', facing = 'right', className = '', label, style, asStop = false }) {
  let p = POSES[pose] || POSES.sit;
  let f = evaluatePose(p);
  let flip = facing === 'left' ? `translate(${PUPPET_WIDTH} 0) scale(-1 1)` : undefined;

  return (
    <svg
      viewBox={`0 0 ${PUPPET_WIDTH} ${PUPPET_HEIGHT}`}
      className={className}
      style={{ overflow: 'visible', ...style }}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={!label || undefined}
      focusable="false"
    >
      <g data-p="root" transform={flip}>
        <ellipse
          data-p="shadow"
          {...PUPPET_PATHS.shadow}
          fill={COLOR_STROKE}
          opacity={f.shadowOpacity}
          transform={f.shadow}
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        />
        <g data-p="body" transform={f.body} opacity={f.side}>
          <PuppetLimb part="bf" d={LIMB_PATHS.backFar} len={LEG_Y - 192} fill={COLOR_DARK} transform={f.bf} opacity={f.backLegs} />
          <PuppetLimb part="ff" d={LIMB_PATHS.frontFar} len={LEG_Y - 192} fill={COLOR_DARK} transform={f.ff} />
          <g data-p="tail" transform={f.tail}>
            <path d={PUPPET_PATHS.tailStem} {...STROKE_NONE} strokeWidth={9} />
            <path d={PUPPET_PATHS.tailStem} stroke={COLOR_BODY} strokeWidth={4} fill="none" strokeLinecap="round" />
            <path d={PUPPET_PATHS.tail} fill={COLOR_BODY} {...STROKE_COMMON} />
          </g>
          <PuppetLimb part="bn" d={LIMB_PATHS.back} len={LEG_Y - 194} fill={COLOR_BODY} transform={f.bn} opacity={f.backLegs} />
          <path d={PUPPET_PATHS.body} fill={COLOR_BODY} {...STROKE_COMMON} />
          <path d={PUPPET_PATHS.chest} fill={COLOR_BODY} {...STROKE_COMMON} />
          <PuppetLimb part="fn" d={LIMB_PATHS.front} len={LEG_Y - 194} fill={COLOR_BODY} transform={f.fn} />
        </g>
        <g data-p="haunch" opacity={f.haunchOpacity} transform={f.haunch}>
          <path d={PUPPET_PATHS.haunch} fill={COLOR_BODY} {...STROKE_COMMON} />
          <path d={PUPPET_PATHS.haunchPaw} fill={COLOR_BODY} {...STROKE_COMMON} />
          <path d="M132 222v5M139 222v5" {...STROKE_NONE} strokeWidth={2.4} />
        </g>
        <g data-p="head" transform={f.head}>
          <path d={PUPPET_PATHS.collar} fill={COLOR_BROWN} {...STROKE_COMMON} strokeWidth={3} />
          <path d={PUPPET_PATHS.tag} fill={COLOR_LIGHT} {...STROKE_COMMON} strokeWidth={2.4} />
          <path data-p="earL" d={PUPPET_PATHS.earL} fill={COLOR_DARK} {...STROKE_COMMON} transform={f.earL} />
          <path data-p="earR" d={PUPPET_PATHS.earR} fill={COLOR_DARK} {...STROKE_COMMON} transform={f.earR} />
          <path d={PUPPET_PATHS.head} fill={COLOR_BODY} {...STROKE_COMMON} />
          <path d={PUPPET_PATHS.topknot} fill={COLOR_BODY} {...STROKE_COMMON} strokeWidth={3} />
          <path d={PUPPET_PATHS.muzzle} fill={COLOR_LIGHT} />
          <circle cx={181} cy={116} r={7} fill={COLOR_PINK} opacity={0.85} />
          <circle cx={243} cy={116} r={7} fill={COLOR_PINK} opacity={0.85} />
          <g data-p="eyes" transform={f.eyes}>
            <g data-p="open" opacity={f.openEyes}>
              <g data-p="blink" transform={f.blink}>
                <PuppetEyes />
              </g>
            </g>
          </g>
          <path data-p="happy" d="M186.5 101 Q194 91.5 201.5 101 M222.5 101 Q230 91.5 237.5 101" {...STROKE_NONE} opacity={f.happyEyes} />
          <path data-p="shut" d="M186.5 97 Q194 103.5 201.5 97 M222.5 97 Q230 103.5 237.5 97" {...STROKE_NONE} opacity={f.shutEyes} />
          <path d={PUPPET_PATHS.nose} fill={COLOR_STROKE} />
          <path d={PUPPET_PATHS.mouth} {...STROKE_NONE} strokeWidth={3} />
          <path data-p="tongue" d={PUPPET_PATHS.tongue} fill="#e98c8c" stroke={COLOR_STROKE} strokeWidth={2.2} strokeLinejoin="round" opacity={f.tongue} />
          <g data-p="mouth" opacity={f.mouth}>
            <path d={PUPPET_PATHS.mouthOpen} fill="#6b2a1c" {...STROKE_COMMON} strokeWidth={2.6} />
            <path d="M206.5 133.5 Q212 130 217.5 133.5 Q215 138 212 138 Q209 138 206.5 133.5 Z" fill="#e98c8c" />
          </g>
        </g>
        <g data-p="ledge" opacity={f.ledge}>
          <path d={PUPPET_PATHS.ledgePaws} fill={COLOR_BODY} {...STROKE_COMMON} />
          <path d={PUPPET_PATHS.ledgeToes} {...STROKE_NONE} strokeWidth={2.4} />
        </g>
      </g>
    </svg>
  );
}

// Puppet Controller Class (Module 89681)
const PUPPET_ELEMENT_MAP = [
  ['root', 'transform', 'root'],
  ['shadow', 'transform', 'shadow'],
  ['shadow', 'opacity', 'shadowOpacity'],
  ['body', 'transform', 'body'],
  ['body', 'opacity', 'side'],
  ['bf', 'transform', 'bf'],
  ['bf', 'opacity', 'backLegs'],
  ['bn', 'transform', 'bn'],
  ['bn', 'opacity', 'backLegs'],
  ['ff', 'transform', 'ff'],
  ['fn', 'transform', 'fn'],
  ['tail', 'transform', 'tail'],
  ['haunch', 'transform', 'haunch'],
  ['haunch', 'opacity', 'haunchOpacity'],
  ['head', 'transform', 'head'],
  ['earL', 'transform', 'earL'],
  ['earR', 'transform', 'earR'],
  ['eyes', 'transform', 'eyes'],
  ['open', 'opacity', 'openEyes'],
  ['blink', 'transform', 'blink'],
  ['happy', 'opacity', 'happyEyes'],
  ['shut', 'opacity', 'shutEyes'],
  ['tongue', 'opacity', 'tongue'],
  ['mouth', 'opacity', 'mouth'],
  ['ledge', 'opacity', 'ledge']
];

const smoothExp = (dt, tau) => 1 - Math.exp(-dt / tau);
const clamp = (val, min = -1, max = 1) => Math.max(min, Math.min(max, val));

export class Puppet {
  constructor(svg, initialPose = 'sit', initialFacing = 1) {
    this.svg = svg;
    this.els = new Map();
    this.written = new Map();
    this.m = { ...DEFAULT_TIME_STATE };
    this.strideTarget = 0;
    this.wagTarget = 0.35;
    this.gazeTarget = { x: 0, y: 0 };
    this.tilt = 0;
    this.tiltTarget = 0;
    this.earV = 0;
    this.nextBlink = 1.2;
    this.blinkAt = -1;
    this.woofUntil = 0;
    this.bounce = 0;
    this.bounceV = 0;
    this.offset = 0;
    this.offsetTarget = 0;
    this.pet = 0;
    this.petTarget = 0;
    this.turn = 0.07;
    this.lean = 0;

    svg.querySelectorAll('[data-p]').forEach(el => this.els.set(el.dataset.p, el));
    this.pose = { ...(POSES[initialPose] || POSES.sit) };
    this.target = this.pose;
    this.facing = initialFacing;
    this.facingTarget = initialFacing;
  }

  setPose(pose) {
    this.target = typeof pose === 'string' ? POSES[pose] || POSES.sit : pose;
  }

  jump(pose, facing) {
    let p = POSES[pose] || POSES.sit;
    this.pose = { ...p };
    this.target = p;
    if (facing) this.facing = this.facingTarget = facing;
  }

  face(dir, turn = 0.07) {
    this.facingTarget = dir;
    this.turn = turn;
  }

  get facingDir() {
    return this.facingTarget;
  }

  stride(val) {
    this.strideTarget = clamp(val, 0, 1);
  }

  advance(dist) {
    this.m.phase += (dist / 46) * Math.PI;
  }

  walkedTo(dist) {
    this.m.phase = (dist / 46) * Math.PI;
  }

  wag(val) {
    this.wagTarget = clamp(val, 0, 1);
  }

  cock(deg) {
    this.tiltTarget = deg;
  }

  lookAt(point, svgRect) {
    if (!point) {
      this.gazeTarget = { x: 0, y: 0 };
      return;
    }
    let rect = svgRect || this.svg.getBoundingClientRect();
    let eyeX = this.facingTarget > 0 ? EYE_POS[0] : PUPPET_WIDTH - EYE_POS[0];
    let gx = rect.left + (eyeX / PUPPET_WIDTH) * rect.width;
    let gy = rect.top + (EYE_Y / PUPPET_HEIGHT) * rect.height;
    let dx = point.x - gx;
    let dy = point.y - gy;
    let dist = Math.hypot(dx, dy) || 1;
    let scale = Math.min(1, dist / 160);
    this.gazeTarget = {
      x: (dx / dist) * scale * this.facingTarget,
      y: (dy / dist) * scale
    };
  }

  woof(time) {
    this.woofUntil = time + 0.34;
    this.bounceV = -150;
    this.earV += 260;
  }

  jolt(amt = 1) {
    this.earV += 220 * amt;
  }

  hop(amt = 1) {
    this.bounceV = -230 * amt;
    this.earV += 200 * amt;
  }

  yawn(time, dur = 0.9) {
    this.woofUntil = time + dur;
  }

  dash(offset) {
    this.offsetTarget = offset;
  }

  petting(bool) {
    this.petTarget = +!!bool;
  }

  reset() {
    this.offsetTarget = 0;
    this.tiltTarget = 0;
    this.petTarget = 0;
  }

  tick(dt, time) {
    dt = Math.min(dt, 0.05);
    let m = this.m;
    m.time = time;
    this.pose = lerpPose(this.pose, this.target, smoothExp(dt, 0.16));
    this.facing += (this.facingTarget - this.facing) * smoothExp(dt, this.turn);
    m.stride += (this.strideTarget - m.stride) * smoothExp(dt, 0.12);
    if (m.stride < 0.012 && this.strideTarget === 0) m.stride = 0;
    m.wag += (this.wagTarget - m.wag) * smoothExp(dt, 0.4);
    m.gazeX += (this.gazeTarget.x - m.gazeX) * smoothExp(dt, 0.07);
    m.gazeY += (this.gazeTarget.y - m.gazeY) * smoothExp(dt, 0.07);
    this.tilt += (this.tiltTarget + 3 * m.gazeX - this.tilt) * smoothExp(dt, 0.18);
    this.earV += (-150 * m.ear - 10 * this.earV) * dt;
    m.ear = clamp(m.ear + this.earV * dt, -28, 28);
    this.bounceV += (-260 * this.bounce - 16 * this.bounceV) * dt;
    this.bounce += this.bounceV * dt;

    let prevOffset = this.offset;
    this.offset += (this.offsetTarget - this.offset) * smoothExp(dt, 0.2);
    if (Math.abs(this.offsetTarget - this.offset) < 0.05) this.offset = this.offsetTarget;
    let dOffset = Math.abs(this.offset - prevOffset);
    if (dOffset) this.advance(dOffset);

    let offsetStride = dt > 0 ? Math.min(1, dOffset / dt / 180) : 0;
    this.pet += (this.petTarget - this.pet) * smoothExp(dt, 0.15);

    if (time > this.nextBlink && this.pose.eyes > 0.6) {
      this.blinkAt = time;
      this.nextBlink = time + 2.2 + 3.8 * Math.random();
      if (Math.random() < 0.18) this.nextBlink = time + 0.32;
    }
    let blinkProgress = (time - this.blinkAt) / 0.15;
    m.blink = blinkProgress >= 0 && blinkProgress <= 1 ? Math.sin(blinkProgress * Math.PI) : 0;

    let currentPose = {
      ...this.pose,
      headRot: this.pose.headRot + this.tilt,
      bodyRot: this.pose.bodyRot + this.lean,
      bodyY: this.pose.bodyY + this.bounce,
      headY: this.pose.headY + 1.15 * this.bounce,
      mouth: time < this.woofUntil ? 1 : this.pose.mouth,
      happy: Math.max(this.pose.happy, this.pet)
    };

    let evaluated = evaluatePose(
      currentPose,
      offsetStride > m.stride ? { ...m, stride: offsetStride } : m
    );

    let faceVal = Math.abs(this.facing) < 0.02 ? 0.02 * Math.sign(this.facing || 1) : this.facing;
    let rootTransform = `translate(${this.offset.toFixed(1)} 0) translate(${PUPPET_WIDTH / 2} 0) scale(${faceVal.toFixed(3)} 1) translate(${-PUPPET_WIDTH / 2} 0)`;

    for (let [partName, attr, evalKey] of PUPPET_ELEMENT_MAP) {
      let el = this.els.get(partName);
      if (!el) continue;
      let val = evalKey === 'root' ? rootTransform : String(evaluated[evalKey]);
      let cacheKey = `${partName}:${attr}`;
      if (this.written.get(cacheKey) !== val) {
        el.setAttribute(attr, val);
        this.written.set(cacheKey, val);
      }
    }
  }
}

// Tricks & Hearts (Module 8478)
export function spawnHearts(container, x, y) {
  for (let r = 0; r < 5; r++) {
    let s = document.createElement('span');
    s.className = 'pup-heart';
    s.textContent = '♥';
    s.style.left = `${x}px`;
    s.style.top = `${y}px`;
    container.append(s);
    let dx = (Math.random() - 0.5) * 90;
    let dy = -70 - 60 * Math.random();
    s.animate(
      [
        { transform: 'translate(-50%, 0) scale(0.4)', opacity: 0 },
        { opacity: 1, offset: 0.2 },
        { transform: `translate(calc(-50% + ${dx.toFixed(0)}px), ${dy.toFixed(0)}px) scale(1.1)`, opacity: 0 }
      ],
      {
        duration: 1150 + 110 * r,
        delay: 80 * r,
        easing: 'cubic-bezier(.2,.7,.3,1)',
        fill: 'backwards'
      }
    ).finished.then(() => s.remove(), () => s.remove());
  }
}

const flipDir = dir => (dir === 1 ? -1 : 1);
const TRICKS = {
  woof: ({ d, say }, t) => [
    [t, cur => { d.woof(cur); say('woof!'); }],
    [t + 0.42, cur => { d.woof(cur); say('woof woof!'); }]
  ],
  spin: ({ d, rest, facing, say }, t) => [
    [t, () => { d.setPose('stand'); d.hop(0.5); }],
    [t + 0.14, () => d.face(flipDir(facing))],
    [t + 0.38, () => d.face(facing)],
    [t + 0.62, () => d.face(flipDir(facing))],
    [t + 0.86, () => { d.face(facing); say('wheee!'); }],
    [t + 1.3, () => d.setPose(rest)]
  ],
  beg: ({ d, rest, say }, t) => [
    [t, () => { d.setPose('beg'); d.wag(1); say('treat, please?', 1.7); }],
    [t + 1.9, () => { d.setPose(rest); d.wag(0.7); }]
  ],
  bow: ({ d, rest, say }, t) => [
    [t, () => { d.setPose('bow'); d.wag(1); say('play with me!'); }],
    [t + 0.55, () => d.hop(0.45)],
    [t + 1.7, () => { d.setPose(rest); d.wag(0.7); }]
  ],
  hop: ({ d, rest, say }, t) => [
    [t, () => { d.setPose('hop'); d.hop(1.1); say('boing!'); }],
    [t + 0.36, () => d.setPose(rest)],
    [t + 0.62, () => { d.setPose('hop'); d.hop(0.8); }],
    [t + 0.98, () => d.setPose(rest)]
  ],
  love: ({ d, rest, say, hearts }, t) => [
    [t, () => { d.setPose({ ...rest, happy: 1, tongue: 1 }); d.wag(1); hearts(); say('I like you!', 1.5); }],
    [t + 1.9, () => { d.setPose(rest); d.wag(0.7); }]
  ],
  tilt: ({ d, say }, t) => [
    [t, () => { d.cock(-14); say('hm?'); }],
    [t + 0.8, () => d.cock(12)],
    [t + 1.6, () => d.cock(0)]
  ],
  sneeze: ({ d, say }, t) => [
    [t, () => d.cock(-8)],
    [t + 0.32, cur => { d.cock(10); d.jolt(1.4); d.hop(0.35); d.yawn(cur, 0.22); say('achoo!'); }],
    [t + 0.8, () => d.cock(0)]
  ],
  zoomies: ({ d, rest, facing, say }, t) => [
    [t, () => { d.setPose('walk'); d.wag(1); say('zoomies!', 2); }],
    [t + 0.05, () => { d.face(1); d.dash(70); }],
    [t + 0.5, () => { d.face(-1); d.dash(-70); }],
    [t + 0.98, () => { d.face(1); d.dash(50); }],
    [t + 1.4, () => { d.face(-1); d.dash(-30); }],
    [t + 1.78, () => { d.face(1); d.dash(0); }],
    [t + 2.25, () => { d.face(facing); d.setPose(rest); d.wag(0.7); }]
  ],
  peekaboo: ({ d, say }, t) => [
    [t, () => d.setPose({ ...POSES.peek, headY: 120 })],
    [t + 0.55, () => { d.setPose('peek'); d.jolt(1.2); say('peekaboo!'); }]
  ]
};

const TRICK_LIST = ['woof', 'spin', 'beg', 'bow', 'hop', 'love', 'tilt', 'sneeze'];
let trickBag = [];
function pickTrick(lastTrick, clickStreak) {
  if (clickStreak >= 4) return 'zoomies';
  if (!trickBag.length) {
    trickBag = TRICK_LIST.filter(k => k !== lastTrick).sort(() => Math.random() - 0.5);
  }
  return trickBag.pop();
}

// Math & Journey Interpolation (Module 91360)
const PIVOT = { x: 150, y: 228 };
const DEFAULT_BOX = [48, 30, 288, 236];
const clamp01 = e => Math.min(1, Math.max(0, e));
const smoothstep = e => e * e * (3 - 2 * e);
const smoothRemap = (e, t, a) => (t === e ? +(a >= t) : smoothstep(clamp01((a - e) / (t - e))));
const lerpVal = (e, t, a) => e + (t - e) * a;

function getTrackPoint(stop, scrollY) {
  let tr = stop.track;
  let top =
    tr.kind === 'page'
      ? tr.top - scrollY
      : tr.kind === 'screen'
      ? tr.top
      : scrollY < tr.from
      ? tr.top - (scrollY - tr.from)
      : scrollY > tr.to
      ? tr.top - (scrollY - tr.to)
      : tr.top;
  return {
    x: stop.x + PIVOT.x * stop.s,
    y: top + PIVOT.y * stop.s
  };
}

function findInterval(stops, scrollY) {
  if (!stops.length || scrollY <= stops[0][1]) return { k: 0, t: 0 };
  for (let a = 0; a < stops.length - 1; a++) {
    let from = stops[a][1];
    let to = stops[a + 1][0];
    if (scrollY < to) return { k: a, t: clamp01((scrollY - from) / Math.max(1, to - from)) };
    if (scrollY <= stops[a + 1][1]) return { k: a + 1, t: 0 };
  }
  return { k: stops.length - 1, t: 0 };
}

const softMax = (val, min, margin) => {
  let diff = (val - min) / margin;
  return diff > 20 ? val : min + margin * Math.log1p(Math.exp(diff));
};
const softClamp = (val, min, margin) => -softMax(-val, -min, margin);

function clampToViewport(x, y, scale, box, bounds, margin = 8) {
  let leftDist = (PIVOT.x - box[0]) * scale;
  let rightDist = (box[2] - PIVOT.x) * scale;
  let topDist = (PIVOT.y - box[1]) * scale;
  let bottomDist = (box[3] - PIVOT.y) * scale;
  let clampedX =
    bounds.right - bounds.left > leftDist + rightDist
      ? softClamp(softMax(x, bounds.left + leftDist, margin), bounds.right - rightDist, margin)
      : (bounds.left + bounds.right) / 2 - (rightDist - leftDist) / 2;
  let clampedY =
    bounds.bottom - bounds.top > topDist + bottomDist
      ? softClamp(softMax(y, bounds.top + topDist, margin), bounds.bottom - bottomDist, margin)
      : bounds.bottom - bottomDist;
  return { x: clampedX, y: clampedY };
}

const lerpBox = (b1, b2, t) => [
  lerpVal(b1[0], b2[0], t),
  lerpVal(b1[1], b2[1], t),
  lerpVal(b1[2], b2[2], t),
  lerpVal(b1[3], b2[3], t)
];

const cubicBezier = (p0, c1, c2, p1, t) => {
  let u = 1 - t;
  let tt = t * t;
  let uu = u * u;
  let uuu = uu * u;
  let ttt = tt * t;
  return {
    x: uuu * p0.x + 3 * uu * t * c1.x + 3 * u * tt * c2.x + ttt * p1.x,
    y: uuu * p0.y + 3 * uu * t * c1.y + 3 * u * tt * c2.y + ttt * p1.y
  };
};

const POSE_BOXES = {
  sit: [50, 26, 284, 234],
  peek: [148, 34, 280, 163],
  snug: [148, 40, 280, 163],
  bow: [58, 56, 292, 236]
};
const getPoseBox = pose => POSE_BOXES[pose] || DEFAULT_BOX;
const SINK_OFFSET = PIVOT.y - 159;
const LANE_MOBILE_RANGE = [0.6, 0.86];
const DESKTOP_RANGE = [0.42, 0.78];
const RANDOM_TRICKS = ['jump', 'woof', 'love', 'sneeze'];

const setDataset = (el, attr, val) => {
  if (el && el.dataset[attr] !== val) el.dataset[attr] = val;
};

function calculateStops(probeEl) {
  let isMobile = matchMedia('(max-width: 767px), (pointer: coarse) and (max-height: 519px)').matches;
  let clientW = document.documentElement.clientWidth;
  let screenH = probeEl.getBoundingClientRect().height || window.innerHeight;
  let headerH = document.getElementById('site-header')?.offsetHeight ?? 76;
  let waBar = document.querySelector('[data-whatsapp-bar]');
  let safeBounds = {
    left: 10,
    top: headerH + 10,
    right: clientW - 10,
    bottom: screenH - 10 - (waBar?.getClientRects().length ? waBar.getBoundingClientRect().height : 0)
  };
  let mainEl = document.getElementById('main');
  let stops = [];
  let meta = [];
  let holdRanges = [];

  let processStop = el => {
    let rect = el.getBoundingClientRect();
    let pose = el.dataset.pose || 'sit';
    let act = el.dataset.act ?? '';
    let scaleRatio = rect.width / 300;
    let s = act === 'basket' || isMobile ? scaleRatio : 1.12 * scaleRatio;
    let anchor = pose === 'peek' ? { x: PIVOT.x, y: 159 } : PIVOT;

    let trackInfo = (function (elem, elemRect) {
      let stickyParent = (function (node) {
        for (let p = node.parentElement; p && p !== document.body; p = p.parentElement) {
          if (getComputedStyle(p).position === 'sticky') return p;
        }
        return null;
      })(elem);

      if (!stickyParent) return { kind: 'page', top: elemRect.top + window.scrollY };

      let stickyTop = parseFloat(getComputedStyle(stickyParent).top) || 0;
      let offsetInSticky = elemRect.top - stickyParent.getBoundingClientRect().top;
      let prevPos = stickyParent.style.position;
      stickyParent.style.position = 'relative';
      let parentRect = stickyParent.getBoundingClientRect();
      let grandparent = stickyParent.parentElement;
      let bottomLim =
        grandparent.getBoundingClientRect().bottom - (parseFloat(getComputedStyle(grandparent).paddingBottom) || 0);
      stickyParent.style.position = prevPos;
      let fromScroll = parentRect.top + window.scrollY - stickyTop;
      let toScroll = bottomLim + window.scrollY - parentRect.height - stickyTop;
      return toScroll <= fromScroll
        ? { kind: 'page', top: parentRect.top + window.scrollY + offsetInSticky }
        : { kind: 'pin', top: stickyTop + offsetInSticky, from: fromScroll, to: toScroll };
    })(el, rect);

    if (trackInfo.kind !== 'screen') trackInfo.top += anchor.y * (scaleRatio - s);

    let stopItem = {
      x: rect.left + anchor.x * (scaleRatio - s),
      track: trackInfo,
      s,
      behind: el.dataset.behind === 'true',
      sink: 0,
      box: getPoseBox(pose)
    };
    let scene = el.closest('[data-pup-scene]');
    stops.push(stopItem);
    meta.push({
      scene,
      pose,
      facing: el.dataset.facing === 'left' ? -1 : 1,
      act,
      looks: scene ? [...scene.querySelectorAll('[data-pup-look]')] : [],
      track: act === 'treadmill' ? scene?.querySelector('[data-treadmill]') ?? null : null
    });

    let holdRange = (function (st, bounds, rangeRatio) {
      if (st.track.kind === 'pin') return [st.track.from, st.track.to];
      let top = st.track.top;
      let boxTop = top + st.box[1] * st.s;
      let boxBottom = top + st.box[3] * st.s;
      let mid = (boxTop + boxBottom) / 2;
      let height = bounds.bottom - bounds.top;
      let holdFrom = mid - (bounds.top + rangeRatio[1] * height);
      let holdTo = mid - (bounds.top + rangeRatio[0] * height);
      holdFrom = Math.max(holdFrom, boxBottom - bounds.bottom);
      if (holdFrom > (holdTo = Math.min(holdTo, boxTop - bounds.top))) {
        holdFrom = holdTo = mid - (bounds.top + height / 2);
      }
      return [holdFrom, holdTo];
    })(stopItem, safeBounds, isMobile ? LANE_MOBILE_RANGE : DESKTOP_RANGE);

    if (!isMobile && scene && stopItem.track.kind === 'page' && act !== 'basket' && act !== 'peekaboo') {
      let height = safeBounds.bottom - safeBounds.top;
      let sceneTop = scene.getBoundingClientRect().top + window.scrollY - safeBounds.top + 0.08 * height;
      let stopBottom = stopItem.track.top + stopItem.box[3] * stopItem.s - safeBounds.bottom;
      if (holdRange[1] > sceneTop) {
        let maxT = Math.max(sceneTop, stopBottom + 0.12 * height);
        holdRange = [Math.max(stopBottom, maxT - Math.max(holdRange[1] - holdRange[0], 0.2 * height)), maxT];
      }
    }
    holdRanges.push(holdRange);
  };

  let allStopEls = [...document.querySelectorAll('[data-pup-stop]')].filter(e => e.getClientRects().length);
  if (isMobile) {
    let laneStops = allStopEls.filter(e => e.dataset.lane === 'true');
    let firstStop = laneStops[0];
    let lastStop = laneStops.length > 1 ? laneStops[laneStops.length - 1] : undefined;
    if (firstStop) processStop(firstStop);
    let firstScene = meta[0]?.scene ?? null;
    let scenes = [...document.querySelectorAll('#main [data-pup-scene]')].filter(
      e => e !== firstScene && e.getClientRects().length
    );
    let mobileScale = Math.min(0.62, Math.max(0.5, clientW / 650));
    let peekBox = getPoseBox('peek');
    scenes.forEach((sceneEl, idx) => {
      let isEven = idx % 2 === 0;
      let posX = isEven ? safeBounds.left + 2 - peekBox[0] * mobileScale : safeBounds.right - 2 - peekBox[2] * mobileScale;
      stops.push({
        x: posX,
        track: { kind: 'screen', top: 0 },
        s: mobileScale,
        behind: false,
        sink: SINK_OFFSET,
        box: peekBox
      });
      meta.push({
        scene: sceneEl,
        pose: 'peek',
        facing: isEven ? 1 : -1,
        act: 'lane',
        looks: [],
        track: null
      });
      let sRect = sceneEl.getBoundingClientRect();
      let topY = sRect.top + window.scrollY - 0.42 * screenH;
      let botY = sRect.bottom + window.scrollY - 0.58 * screenH;
      holdRanges.push(topY <= botY ? [topY, botY] : [(topY + botY) / 2, (topY + botY) / 2]);
    });
    if (lastStop) processStop(lastStop);
  } else {
    allStopEls.forEach(processStop);
  }

  let totalScroll = document.documentElement.scrollHeight - window.innerHeight;
  return {
    lane: isMobile,
    stops,
    meta,
    holds: (function (ranges, maxTransitions, maxScroll) {
      let getTrans = i => (typeof maxTransitions === 'number' ? maxTransitions : maxTransitions[i] ?? 0);
      let res = ranges.map(r => (r[0] <= r[1] ? [r[0], r[1]] : [(r[0] + r[1]) / 2, (r[0] + r[1]) / 2]));
      if (!res.length) return res;
      res[0][0] = -Infinity;
      let last = res[res.length - 1];
      last[1] = Infinity;
      last[0] = Math.min(last[0], maxScroll - 1);
      for (let i = 0; i < res.length - 1; i++) {
        let cur = res[i];
        let next = res[i + 1];
        if (next[0] < cur[1]) {
          let mid = (cur[1] + next[0]) / 2;
          cur[1] = Math.max(cur[0], mid);
          next[0] = Math.min(next[1], mid);
          if (next[0] < cur[1]) next[0] = cur[1];
        }
        let excess = getTrans(i) - (next[0] - cur[1]);
        if (excess > 0) {
          let leftShift = Math.min(excess / 2, cur[1] - cur[0]);
          let rightShift = Math.min(excess / 2, next[1] - next[0]);
          cur[1] -= leftShift;
          next[0] += rightShift;
          let remaining = Math.min((excess -= leftShift + rightShift), next[1] - next[0]);
          next[0] += remaining;
          if ((excess -= remaining) > 0) cur[1] -= Math.min(excess, cur[1] - cur[0]);
        }
      }
      for (let r of res) if (r[1] < r[0]) r[1] = r[0];
      return res;
    })(
      holdRanges,
      stops.slice(1).map((st, i) => {
        let prev = stops[i];
        let rangeSpan = (DESKTOP_RANGE[1] - DESKTOP_RANGE[0]) * screenH;
        let baseSpan = (isMobile ? 0.32 : 0.5) * screenH;
        return Math.min(
          1.4 * screenH,
          Math.max(
            baseSpan,
            1.15 * Math.hypot(Math.abs(st.x + PIVOT.x * st.s - (prev.x + PIVOT.x * prev.s)), rangeSpan)
          )
        );
      }),
      totalScroll
    ),
    blend: 0.12 * screenH,
    mainTop: mainEl ? mainEl.getBoundingClientRect().top + window.scrollY : 0
  };
}

function measureSafeBounds(isMobile, headerEl, waBarEl) {
  let headerH = headerEl?.offsetHeight ?? 76;
  let clientW = document.documentElement.clientWidth;
  let waVisible = Boolean(waBarEl?.getClientRects().length);
  let waTop = waVisible ? waBarEl.getBoundingClientRect().top : window.innerHeight;
  return {
    waTop: waVisible ? waTop : window.innerHeight - 6,
    bounds: isMobile
      ? {
          left: 10,
          top: headerH + 10,
          right: clientW - 10,
          bottom: (waVisible ? waTop : window.innerHeight - 6) + 40
        }
      : {
          left: 10,
          top: headerH + 10,
          right: clientW - 10,
          bottom: Math.min(window.innerHeight, waTop) - 10
        }
  };
}

function evaluateJourneyScroll(journey, scrollY, safeBounds) {
  let stops = journey.stops;
  let holds = journey.holds;
  let { k, t } = findInterval(holds, scrollY);

  if (t <= 0 || k >= stops.length - 1) {
    let st = stops[k];
    let pt = getTrackPoint(st, scrollY);
    let clamped = clampToViewport(pt.x, pt.y, st.s, st.box, safeBounds);
    return {
      x: clamped.x,
      y: clamped.y,
      s: st.s,
      front: !st.behind,
      airborne: false,
      k,
      t: 0,
      walked: 0
    };
  }

  let curStop = stops[k];
  let nextStop = stops[k + 1];
  let startHold = holds[k][1];
  let endHold = holds[k + 1][0];
  let span = Math.max(1, endHold - startHold);
  let progress = clamp01((scrollY - startHold) / span);
  let pStart = getTrackPoint(curStop, startHold);
  let pEnd = getTrackPoint(nextStop, endHold);

  let bez = (function (p0, p1, bounds) {
    let dx = p1.x - p0.x;
    let boundW = bounds.right - bounds.left;
    let dist = Math.max(0.45 * Math.abs(dx), 0);
    let dir = dx >= 0 ? 1 : -1;
    let c1 = { x: p0.x + dir * dist, y: p0.y };
    let c2 = { x: p1.x - dir * dist, y: p1.y };
    let minD = 0.14 * boundW;
    if (Math.abs(dx) < minD) {
      let shift = ((p0.x + p1.x) / 2 < (bounds.left + bounds.right) / 2 ? 1 : -1) * (minD - Math.abs(dx)) * 0.9;
      c1 = { x: c1.x + shift, y: lerpVal(p0.y, p1.y, 0.2) };
      c2 = { x: c2.x + shift, y: lerpVal(p0.y, p1.y, 0.8) };
    }
    let clampPt = pt => ({
      x: Math.min(bounds.right, Math.max(bounds.left, pt.x)),
      y: Math.min(bounds.bottom, Math.max(bounds.top, pt.y))
    });
    return { p0, c1: clampPt(c1), c2: clampPt(c2), p1 };
  })(
    { x: pStart.x, y: pStart.y - curStop.sink * curStop.s },
    { x: pEnd.x, y: pEnd.y - nextStop.sink * nextStop.s },
    safeBounds
  );

  let easeT = progress * progress * progress * (progress * (6 * progress - 15) + 10);
  let pt = cubicBezier(bez.p0, bez.c1, bez.c2, bez.p1, easeT);
  let scale = lerpVal(curStop.s, nextStop.s, smoothstep(clamp01(progress / 0.65)));
  let blendSpan = Math.min(0.3, Math.max(0.06, journey.blend / span));
  let wStart = 1 - smoothRemap(0, blendSpan, progress);
  let wEnd = smoothRemap(1 - blendSpan, 1, progress);
  let y = pt.y + wStart * (getTrackPoint(curStop, scrollY).y - pStart.y) + wEnd * (getTrackPoint(nextStop, scrollY).y - pEnd.y);
  let x = pt.x;

  y += curStop.sink * curStop.s * (1 - smoothRemap(0, 0.22, progress)) + nextStop.sink * nextStop.s * smoothRemap(0.78, 1, progress);
  let airborne = false;
  if (curStop.behind && progress < 0.36) {
    y -= Math.sin((progress / 0.36) * Math.PI) * Math.min(64 * curStop.s, 72);
    airborne = progress < 0.32;
  }
  if (nextStop.behind && progress > 0.68) {
    y -= Math.sin(((progress - 0.68) / 0.32) * Math.PI) * Math.min(56 * nextStop.s, 60);
    airborne = true;
  }
  if (curStop.sink && progress < 0.2) airborne = true;
  let isFront = !(curStop.behind && progress < 0.12 || nextStop.behind && progress > 0.92);

  let blendedBox =
    progress < 0.5
      ? lerpBox(curStop.box, DEFAULT_BOX, smoothRemap(0, curStop.sink ? 0.22 : curStop.behind ? 0.36 : 0.06, progress))
      : lerpBox(DEFAULT_BOX, nextStop.box, smoothRemap(nextStop.sink ? 0.78 : nextStop.behind ? 0.68 : 0.94, 1, progress));

  let clamped = clampToViewport(x, y, scale, blendedBox, safeBounds);

  let walked = (function (curve, tVal) {
    let dist = 0;
    let prev = curve.p0;
    let steps = Math.max(1, Math.ceil(32 * clamp01(tVal)));
    for (let i = 1; i <= steps; i++) {
      let cur = cubicBezier(curve.p0, curve.c1, curve.c2, curve.p1, (i / steps) * clamp01(tVal));
      dist += Math.hypot(cur.x - prev.x, cur.y - prev.y);
      prev = cur;
    }
    return dist;
  })(bez, easeT);

  return {
    x: clamped.x,
    y: clamped.y,
    s: scale,
    front: isFront,
    airborne,
    k,
    t: progress,
    walked
  };
}

let activeTeardown = null;

export default function PupJourney() {
  const layerRef = useRef(null);
  const actorRef = useRef(null);
  const bodyRef = useRef(null);
  const bubbleRef = useRef(null);
  const bubbleAtRef = useRef(null);
  const printsRef = useRef(null);
  const probeRef = useRef(null);

  useEffect(() => {
    let resizeTimer;
    activeTeardown?.();

    let layer = layerRef.current;
    let actor = actorRef.current;
    let body = bodyRef.current;
    let bubble = bubbleRef.current;
    let bubbleAt = bubbleAtRef.current;
    let printsContainer = printsRef.current;
    let probe = probeRef.current;
    let svg = body?.querySelector('svg');
    let docEl = document.documentElement;

    if (!layer || !actor || !body || !bubble || !bubbleAt || !printsContainer || !probe || !svg) return;

    let journey = null;
    let puppet = null;
    let isLive = false;
    let isMounted = true;
    let printSVGs = [...printsContainer.children];
    let printIdx = 0;
    let bubbleUntil = 0;

    // Cached DOM elements & viewport bounds (updated on resize / start only — never per frame)
    const headerEl = document.getElementById('site-header');
    const waBarEl = document.querySelector('[data-whatsapp-bar]');
    let cachedMetrics = measureSafeBounds(false, headerEl, waBarEl);

    const refreshBounds = () => {
      if (!journey) return;
      cachedMetrics = measureSafeBounds(journey.lane, headerEl, waBarEl);
    };

    const say = (text, time, duration = 1.4) => {
      bubble.textContent = text;
      bubble.dataset.show = 'true';
      bubbleUntil = time + duration;
    };

    let pointerPos = null;
    let lookTarget = null;
    let cachedLookCenter = null;

    const refreshLookCenter = () => {
      if (lookTarget?.el) {
        let lRect = lookTarget.el.getBoundingClientRect();
        cachedLookCenter = { x: lRect.left + lRect.width / 2, y: lRect.top + lRect.height / 2 };
      } else {
        cachedLookCenter = null;
      }
    };

    let lastTime = performance.now() / 1000;
    let lastScrollY = window.scrollY;
    let lastPos = null;
    let currentPos = null;
    let springDelta = { x: 0, y: 0, s: 0 };
    let stationarySecs = 0;
    let currentStopIdx = -1;
    let stopArrivalTime = 0;
    let lastMoveTime = 0;
    let lastActivityTime = lastTime;
    let queuedActions = [];
    let lookTimer = 0;
    let lookCycleIdx = -1;
    let lastTreadmillLeft = null;
    let treadmillIdleSecs = 0;
    let lastPrintIdx = -1;
    let lastPrintCount = 0;
    let basketActionTimer = 0;
    let lastScrollTime = lastTime;
    let scrollDirection = 1;
    let isSettled = false;
    let mobileSmoothPos = null;
    let mobileBottomOffset = 0;
    let mobileAccumWalked = 0;
    let layerOffsetTop = 0;
    let lastAnchorMode = '';
    let rafId = null;
    let idleTimer = null;

    const clearIdleTimer = () => {
      if (idleTimer !== null) {
        clearTimeout(idleTimer);
        idleTimer = null;
      }
    };

    const wake = () => {
      if (!isLive || !isMounted || document.hidden) return;
      clearIdleTimer();
      lastActivityTime = performance.now() / 1000;
      if (rafId === null) {
        lastTime = lastActivityTime;
        rafId = requestAnimationFrame(tickFrame);
      }
    };

    const scheduleIdleWake = (delayMs) => {
      clearIdleTimer();
      if (!isLive || !isMounted || document.hidden) return;
      const clamped = Math.max(120, Math.min(delayMs, 6000));
      idleTimer = setTimeout(() => {
        idleTimer = null;
        if (!isLive || !isMounted || document.hidden) return;
        if (rafId === null) {
          lastTime = performance.now() / 1000;
          rafId = requestAnimationFrame(tickFrame);
        }
      }, clamped);
    };

    const onScrollWake = () => {
      lastScrollTime = performance.now() / 1000;
      if (lookTarget?.el) refreshLookCenter();
      wake();
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        if (rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
        clearIdleTimer();
      } else {
        wake();
      }
    };

    const onPointerMove = e => {
      if (e.pointerType === 'mouse') {
        pointerPos = { x: e.clientX, y: e.clientY, t: performance.now() / 1000 };
        wake();
      }
    };

    const onPupCue = e => {
      let detail = e.detail;
      let activeScene = currentStopIdx >= 0 ? journey?.meta[currentStopIdx]?.scene : null;
      if (!activeScene || (detail.look && !activeScene.contains(detail.look))) return;
      let now = performance.now() / 1000;
      if (detail.look) {
        lookTarget = { el: detail.look, until: now + (detail.secs ?? 1.6) };
        refreshLookCenter();
      }
      if (detail.say) say(detail.say, now);
      wake();
    };

    const onFocusIn = e => {
      let t = e.target;
      if (t instanceof HTMLElement && t.matches('a, button, input, textarea, select, summary')) {
        lookTarget = { el: t, until: performance.now() / 1000 + 1.4 };
        refreshLookCenter();
        wake();
      }
    };

    const getTrickContext = metaItem => ({
      d: puppet,
      rest: POSES[metaItem.pose] || POSES.sit,
      facing: metaItem.facing,
      say: (txt, dur) => say(txt, performance.now() / 1000, dur),
      hearts: () => {
        if (!currentPos) return;
        let x = currentPos.x - PIVOT.x * currentPos.s + (puppet.facingDir > 0 ? 212 : PUPPET_WIDTH - 212) * currentPos.s;
        let y = currentPos.y - (PIVOT.y - 40) * currentPos.s - layerOffsetTop;
        spawnHearts(layer, x, y);
      }
    });

    const tickFrame = () => {
      rafId = null;
      if (!journey || !puppet || !isLive || !isMounted || document.hidden) return;
      let now = performance.now() / 1000;
      let dt = Math.min(0.05, now - lastTime);
      lastTime = now;

      let curScroll = window.scrollY;
      let scrollDelta = curScroll - lastScrollY;
      lastScrollY = curScroll;
      if (Math.abs(scrollDelta) > 0.5) {
        lastScrollTime = now;
        lastActivityTime = now;
        scrollDirection = scrollDelta > 0 ? 1 : -1;
      }

      let p = puppet;
      while (queuedActions.length && queuedActions[0][0] <= now) {
        queuedActions.shift()[1](now);
        lastActivityTime = now;
      }

      let targetScroll =
        now - lastScrollTime > 0.25
          ? (function (stops, holds, scroll) {
              let { k, t } = findInterval(holds, scroll);
              if (t <= 0 || k >= stops.length - 1) return scroll;
              let cur = stops[k];
              let next = stops[k + 1];
              let sinkFrom = cur.sink ? 0.22 : 0.36 * !!cur.behind;
              let sinkTo = next.sink ? 0.78 : next.behind ? 0.68 : 1;
              let snapT = t;
              if (t < sinkFrom) snapT = t < sinkFrom / 2 ? 0 : sinkFrom;
              else if (t > sinkTo) snapT = t > (1 + sinkTo) / 2 ? 1 : sinkTo;
              return snapT === t ? scroll : holds[k][1] + snapT * (holds[k + 1][0] - holds[k][1]);
            })(journey.stops, journey.holds, curScroll)
          : curScroll;

      let evaluated = evaluateJourneyScroll(journey, targetScroll, cachedMetrics.bounds);
      let isMobileScreenTrack =
        journey.lane &&
        journey.stops[evaluated.k]?.track.kind === 'screen' &&
        journey.stops[evaluated.k + (evaluated.t > 0 ? 1 : 0)]?.track.kind === 'screen';

      let springDamp = Math.exp(-dt / 0.28);
      springDelta.x *= springDamp;
      springDelta.y *= springDamp;
      springDelta.s *= springDamp;
      if (Math.abs(springDelta.x) < 0.05 && Math.abs(springDelta.y) < 0.05) {
        springDelta.x = springDelta.y = 0;
      }

      let settling = targetScroll !== curScroll;
      if (settling !== isSettled && lastPos && !isMobileScreenTrack) {
        springDelta.x = lastPos.x - evaluated.x;
        springDelta.y = lastPos.y - evaluated.y;
      }
      isSettled = settling;

      let scale = evaluated.s + springDelta.s;
      let posX = evaluated.x + springDelta.x;
      let posY = evaluated.y + springDelta.y;
      let mobileY = journey.lane ? cachedMetrics.waTop : 0;
      let isNearStop = true;

      if (isMobileScreenTrack) {
        if (!mobileSmoothPos) {
          mobileSmoothPos = lastPos ? { x: lastPos.x, y: lastPos.y - mobileBottomOffset } : { x: posX, y: posY - mobileY };
        }
        let smoothAlpha = 1 - Math.exp(-dt / 0.14);
        mobileSmoothPos.x += (posX - mobileSmoothPos.x) * smoothAlpha;
        mobileSmoothPos.y += (posY - mobileY - mobileSmoothPos.y) * smoothAlpha;
        isNearStop = Math.hypot(posX - mobileSmoothPos.x, posY - mobileY - mobileSmoothPos.y) < 1.5;
        posX = mobileSmoothPos.x;
        posY = mobileY + mobileSmoothPos.y;
      } else if (mobileSmoothPos) {
        springDelta.x = (lastPos?.x ?? posX) - evaluated.x;
        springDelta.y = (lastPos?.y ?? posY) - evaluated.y;
        posX = evaluated.x + springDelta.x;
        posY = evaluated.y + springDelta.y;
        mobileSmoothPos = null;
      }

      mobileBottomOffset = mobileY;
      currentPos = { ...evaluated, x: posX, y: posY, s: scale };

      // Read layerOffsetTop ONLY when anchor mode changes (not every frame)
      const anchorMode = isMobileScreenTrack ? 'bottom' : 'top';
      if (lastAnchorMode !== anchorMode) {
        lastAnchorMode = anchorMode;
        setDataset(layer, 'anchor', anchorMode);
        layerOffsetTop = isMobileScreenTrack ? layer.getBoundingClientRect().top : 0;
      }

      let atStop = evaluated.t === 0 && isNearStop;
      let stopIdx = evaluated.k;

      if (atStop) {
        if (currentStopIdx !== stopIdx) {
          let stopMeta = journey.meta[stopIdx];
          queuedActions = [];
          lookTarget = null;
          cachedLookCenter = null;
          currentStopIdx = stopIdx;
          stopArrivalTime = now;
          lastMoveTime = now;
          lastActivityTime = now;
          lastTreadmillLeft = null;
          p.reset();
          p.setPose(stopMeta.pose);
          p.face(stopMeta.facing, 0.14);
          p.stride(0);
          p.wag(stopMeta.act === 'basket' ? 0.3 : 0.7);
          p.jolt(0.4);
          basketActionTimer = now + 2.4;
        }

        let stopMeta = journey.meta[stopIdx];
        if (stopMeta.track && !queuedActions.length && Math.abs(scrollDelta) > 0.1) {
          let treadmillLeft = stopMeta.track.getBoundingClientRect().left;
          let diff = lastTreadmillLeft === null ? 0 : treadmillLeft - lastTreadmillLeft;
          lastTreadmillLeft = treadmillLeft;
          p.walkedTo(-treadmillLeft / scale);
          if (Math.abs(diff) > 0.15) {
            treadmillIdleSecs = 0;
            p.setPose('walk');
            p.stride(1);
            p.face(diff < 0 ? 1 : -1, 0.16);
          }
        } else if (stopMeta.track && !queuedActions.length && p.m.stride > 0 && (treadmillIdleSecs += dt) > 0.25) {
          p.setPose('stand');
          p.stride(0);
        }

        if (stopMeta.act === 'tilt' && !queuedActions.length && now - stopArrivalTime > 1.2) {
          p.cock(Math.sin(0.9 * now) > 0.35 ? 13 : Math.sin(0.9 * now) < -0.35 ? -10 : 0);
        }
        if (stopMeta.act === 'basket' && !queuedActions.length && now > basketActionTimer) {
          basketActionTimer = now + 4.5 + 3 * Math.random();
          if (Math.random() < 0.7) p.jolt(0.55);
          else p.yawn(now, 0.7);
          lastActivityTime = now;
        }

        let hasActiveLook = (lookTarget && lookTarget.until > now) || (pointerPos && now - pointerPos.t < 2.5);
        if (stopMeta.looks.length && !hasActiveLook && now - stopArrivalTime > 0.8 && now - lookTimer > 1.7 && now - lastActivityTime < 2.8) {
          lookTimer = now;
          lookCycleIdx = (lookCycleIdx + 1) % (stopMeta.looks.length + 1);
          if (lookCycleIdx < stopMeta.looks.length) {
            lookTarget = { el: stopMeta.looks[lookCycleIdx], until: now + 1.4 };
            refreshLookCenter();
          }
        }

        if (Math.abs(scrollDelta) > 0.5) lastMoveTime = now;
        if (!queuedActions.length && !stopMeta.track && stopMeta.act !== 'basket' && now - lastMoveTime > 9) {
          lastMoveTime = now;
          lastActivityTime = now;
          queuedActions =
            Math.random() < 0.55
              ? TRICKS.tilt(getTrickContext(stopMeta), now)
              : [
                  [now, () => p.wag(1)],
                  [now + 2.4, () => p.wag(0.7)]
                ];
        }
      } else {
        if (currentStopIdx !== -1) {
          currentStopIdx = -1;
          queuedActions = [];
          p?.reset();
        }
        let distMoved = lastPos ? Math.hypot(posX - lastPos.x, posY - lastPos.y) : 0;
        stationarySecs = distMoved > 0.25 ? 0 : stationarySecs + dt;

        let isAirborne = evaluated.airborne;
        if (journey.lane && evaluated.t > 0) {
          let s1 = journey.stops[stopIdx];
          let s2 = journey.stops[stopIdx + 1];
          if (s1.sink && evaluated.t < 0.22) isAirborne = scrollDirection > 0;
          else if (s2?.sink && evaluated.t > 0.78) isAirborne = scrollDirection < 0;
        }

        if (isAirborne) {
          p.setPose('hop');
          p.stride(0);
        } else if (stationarySecs > 0.3) {
          p.setPose('stand');
          p.stride(0);
          if (stationarySecs > 2.6 && stationarySecs - dt <= 2.6) {
            say('coming?', now);
          }
        } else {
          p.setPose('walk');
          p.stride(1);
        }

        p.walkedTo((isMobileScreenTrack ? (mobileAccumWalked += distMoved) : evaluated.walked) / Math.max(0.05, scale));

        if (lastPos) {
          let dx = posX - lastPos.x;
          if (Math.abs(dx) > 0.6 && Math.abs(dx) > 0.35 * Math.abs(posY - lastPos.y)) {
            p.face(dx > 0 ? 1 : -1, 0.16);
          }
        }

        // Paw print decal stamping
        if (!journey.lane) {
          let stepCount = Math.floor(evaluated.walked / (34 * scale));
          if (lastPrintIdx === stopIdx && stepCount !== lastPrintCount && !evaluated.airborne && lastPos) {
            let alt = stepCount & 1;
            let offsetLeg = alt ? 186 : 110;
            let originX = posX - PIVOT.x * scale;
            let originY = posY - PIVOT.y * scale;
            let pawX = originX + (p.facingDir > 0 ? offsetLeg : PUPPET_WIDTH - offsetLeg) * scale;
            let pawY = originY + 226 * scale + curScroll - journey.mainTop + (alt ? -4 : 4) * scale;
            let angle = Math.atan2(posY - lastPos.y + scrollDelta, posX - lastPos.x) + Math.PI / 2;
            let pawSize = 14 * Math.max(0.75, 1.5 * scale);
            let pawSVG = printSVGs[printIdx++ % printSVGs.length];
            if (pawSVG) {
              pawSVG.style.transform = `translate(${(pawX - pawSize / 2).toFixed(1)}px, ${(pawY - pawSize / 2).toFixed(1)}px) rotate(${angle.toFixed(3)}rad)`;
              pawSVG.style.width = pawSVG.style.height = `${pawSize.toFixed(1)}px`;
              pawSVG.animate(
                [
                  { opacity: 0 },
                  { opacity: 0.45, offset: 0.08 },
                  { opacity: 0.45, offset: 0.5 },
                  { opacity: 0 }
                ],
                { duration: 2600, easing: 'ease-out' }
              );
            }
          }
          lastPrintIdx = stopIdx;
          lastPrintCount = stepCount;
        }
      }

      lastPos = { x: posX, y: posY };

      // Update section 'here' and 'visited' datasets
      journey?.meta.forEach((item, idx) => {
        if (item.scene) {
          setDataset(item.scene, 'here', String(atStop && idx === stopIdx));
          setDataset(item.scene, 'visited', String(idx <= stopIdx || (idx === stopIdx + 1 && evaluated.t > 0.92)));
        }
      });

      // Compute actor screen rect mathematically — zero getBoundingClientRect() per frame
      const actorLeft = posX - PIVOT.x * scale;
      const actorTop = posY - PIVOT.y * scale - layerOffsetTop;
      const syntheticSvgRect = {
        left: actorLeft,
        top: actorTop,
        width: PUPPET_WIDTH * scale,
        height: PUPPET_HEIGHT * scale
      };

      // Gaze tracking (uses cached lookTarget center, zero DOM reads per frame)
      if (lookTarget && lookTarget.until > now && cachedLookCenter) {
        p.lookAt(cachedLookCenter, syntheticSvgRect);
      } else if (pointerPos && now - pointerPos.t < 2.5) {
        p.lookAt(pointerPos, syntheticSvgRect);
      } else {
        p.lookAt(null, syntheticSvgRect);
      }

      // Position actor
      actor.style.transform = `translate3d(${actorLeft.toFixed(2)}px, ${actorTop.toFixed(2)}px, 0)`;
      body.style.transform = `scale(${scale.toFixed(4)})`;
      setDataset(layer, 'front', String(evaluated.front));
      setDataset(actor, 'holding', String(atStop));

      if (bubble.dataset.show === 'true') {
        if (now > bubbleUntil) bubble.dataset.show = 'false';
        let bOffset = (p.facingDir > 0 ? 214 : PUPPET_WIDTH - 214) * scale;
        bubbleAt.style.transform = `translate(${bOffset.toFixed(1)}px, ${(30 * scale).toFixed(1)}px)`;
      }

      p.tick(dt, now);

      // Determine whether continuous 60fps loop is actually needed or if we can sleep until next event
      const hasSpring =
        Math.abs(springDelta.x) > 0.05 ||
        Math.abs(springDelta.y) > 0.05 ||
        Math.abs(springDelta.s) > 0.001 ||
        Boolean(mobileSmoothPos && !isNearStop);
      const hasPuppetMotion =
        now < p.woofUntil ||
        Math.abs(p.bounce) > 0.08 ||
        Math.abs(p.bounceV) > 0.5 ||
        Math.abs(p.offset - p.offsetTarget) > 0.08 ||
        Math.abs(p.ear) > 0.12 ||
        Math.abs(p.earV) > 0.5 ||
        Math.abs(p.facing - p.facingTarget) > 0.01 ||
        p.m.stride > 0.012 ||
        (p.blinkAt >= 0 && now - p.blinkAt <= 0.18) ||
        Math.abs(p.pose.headY - p.target.headY) > 0.1 ||
        Math.abs(p.pose.bodyY - p.target.bodyY) > 0.1 ||
        Math.abs(p.pose.bodyRot - p.target.bodyRot) > 0.1 ||
        Math.abs(p.m.gazeX - p.gazeTarget.x) > 0.01 ||
        Math.abs(p.m.gazeY - p.gazeTarget.y) > 0.01;
      const isBusy =
        now - lastScrollTime < 0.35 ||
        now - lastActivityTime < 2.2 ||
        evaluated.t > 0 ||
        queuedActions.length > 0 ||
        (bubble.dataset.show === 'true' && now <= bubbleUntil) ||
        (lookTarget && lookTarget.until > now) ||
        (pointerPos && now - pointerPos.t < 2.5) ||
        hasSpring ||
        hasPuppetMotion;

      if (isBusy) {
        rafId = requestAnimationFrame(tickFrame);
      } else {
        // Sleep when idle; wake only for the next blink or basket action instead of polling 60-120x/s
        const nextBlinkMs = p.pose.eyes > 0.6 ? Math.max(400, (p.nextBlink - now) * 1000) : 5000;
        const stopMeta = currentStopIdx >= 0 ? journey.meta[currentStopIdx] : null;
        const nextBasketMs = stopMeta?.act === 'basket' ? Math.max(400, (basketActionTimer - now) * 1000) : Infinity;
        scheduleIdleWake(Math.min(nextBlinkMs, nextBasketMs));
      }
    };

    let clickStreak = 0;
    let lastClickTime = 0;
    let lastTrickName = null;

    const onActorClick = () => {
      if (!puppet || !journey) return;
      wake();
      let p = puppet;
      let now = performance.now() / 1000;
      clickStreak = now - lastClickTime < 0.7 ? clickStreak + 1 : 1;
      lastClickTime = now;
      lastMoveTime = now;

      if (currentStopIdx < 0) {
        let metaItem = journey.meta[Math.max(0, currentPos?.k ?? 0)];
        let chosen = RANDOM_TRICKS.filter(t => t !== lastTrickName);
        let trick = chosen[Math.floor(Math.random() * chosen.length)];
        lastTrickName = trick;
        let ctx = getTrickContext(metaItem);
        queuedActions =
          trick === 'jump'
            ? [
                [now, () => { p.hop(1.35); ctx.say(['wheee!', 'boing!', 'yip!'][Math.floor(Math.random() * 3)]); }],
                [now + 0.5, () => p.hop(0.7)]
              ]
            : trick === 'woof'
            ? [
                [now, cur => { p.woof(cur); ctx.say('woof!'); }],
                [now + 0.4, cur => p.woof(cur)]
              ]
            : trick === 'love'
            ? [
                [now, () => { p.wag(1); p.hop(0.5); ctx.hearts(); ctx.say('I like you!'); }]
              ]
            : [
                [now, cur => { p.jolt(1.4); p.hop(0.4); p.yawn(cur, 0.22); ctx.say('achoo!'); }]
              ];
        return;
      }

      let metaItem = journey.meta[currentStopIdx];
      let trick;
      if (metaItem.track) {
        let list = ['woof', 'hop', 'love'].filter(t => t !== lastTrickName);
        trick = list[Math.floor(Math.random() * list.length)];
      } else if (metaItem.act === 'basket') {
        let list = ['tilt', 'love', 'sneeze', 'woof'].filter(t => t !== lastTrickName);
        trick = list[Math.floor(Math.random() * list.length)];
      } else if (metaItem.pose === 'peek') {
        let list = ['peekaboo', 'woof', 'tilt', 'sneeze'].filter(t => t !== lastTrickName);
        trick = list[Math.floor(Math.random() * list.length)];
      } else {
        trick = pickTrick(lastTrickName, clickStreak);
        if (trick === 'zoomies') trick = 'spin';
      }

      if (trick === 'peekaboo' && queuedActions.length) return;
      lastTrickName = trick;
      p.reset();
      queuedActions = TRICKS[trick](getTrickContext(metaItem), now);
    };

    const onPointerEnter = e => {
      if (e.pointerType === 'mouse' && puppet && currentStopIdx >= 0) {
        puppet.petting(true);
        puppet.wag(1);
        wake();
      }
    };

    const onPointerLeave = () => {
      if (puppet) {
        puppet.petting(false);
        if (currentStopIdx >= 0) {
          puppet.wag(journey?.meta[currentStopIdx]?.act === 'basket' ? 0.3 : 0.7);
        }
        wake();
      }
    };

    const startJourney = () => {
      if (isLive || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      let calculated = calculateStops(probe);
      if (calculated.stops.length < 2) return;
      journey = calculated;
      cachedMetrics = measureSafeBounds(calculated.lane, headerEl, waBarEl);
      lastAnchorMode = '';
      isLive = true;
      docEl.dataset.pup = calculated.lane ? 'lane' : 'live';
      layer.hidden = false;

      let firstMeta = calculated.meta[0];
      puppet = new Puppet(svg, firstMeta.pose, firstMeta.facing);
      lastScrollY = window.scrollY;
      lastPos = null;
      lastScrollTime = lastActivityTime = lastTime = performance.now() / 1000;
      isSettled = false;
      mobileSmoothPos = null;

      let evalInitial = evaluateJourneyScroll(calculated, window.scrollY, cachedMetrics.bounds);
      if (evalInitial.k === 0 && evalInitial.t === 0 && firstMeta.act === 'peekaboo') {
        currentStopIdx = 0;
        stopArrivalTime = lastTime;
        let friends = firstMeta.scene?.querySelectorAll('[data-pup-friend]') ?? [];
        let f1 = friends[0];
        let f2 = friends[friends.length - 1];
        queuedActions = [
          [lastTime + 0.1, () => puppet.setPose({ ...POSES.peek, headY: 120 })],
          [lastTime + 0.7, cur => { puppet.setPose('peek'); puppet.jolt(1.2); say('peekaboo!', cur, 1.6); }],
          [lastTime + 1.5, cur => { if (f1) { lookTarget = { el: f1, until: cur + 0.8 }; refreshLookCenter(); } }],
          [lastTime + 2.3, cur => { if (f2) { lookTarget = { el: f2, until: cur + 0.8 }; refreshLookCenter(); } }],
          [lastTime + 3.1, () => { lookTarget = null; cachedLookCenter = null; puppet.wag(1); }]
        ];
      } else {
        currentStopIdx = -1;
      }

      window.addEventListener('scroll', onScrollWake, { passive: true });
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('pup:cue', onPupCue);
      window.addEventListener('focusin', onFocusIn);
      document.addEventListener('visibilitychange', onVisibilityChange);
      actor.addEventListener('click', onActorClick);
      actor.addEventListener('pointerenter', onPointerEnter);
      actor.addEventListener('pointerleave', onPointerLeave);

      if (!document.hidden) {
        rafId = requestAnimationFrame(tickFrame);
      }
    };

    const stopJourney = () => {
      if (!isLive) return;
      isLive = false;
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      clearIdleTimer();
      delete docEl.dataset.pup;
      layer.hidden = true;
      delete layer.dataset.anchor;
      lastAnchorMode = '';
      layerOffsetTop = 0;
      journey?.meta.forEach(m => {
        if (m.scene) {
          delete m.scene.dataset.here;
          delete m.scene.dataset.visited;
        }
      });
      journey = null;
      puppet = null;
      currentStopIdx = -1;
      window.removeEventListener('scroll', onScrollWake);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pup:cue', onPupCue);
      window.removeEventListener('focusin', onFocusIn);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      actor.removeEventListener('click', onActorClick);
      actor.removeEventListener('pointerenter', onPointerEnter);
      actor.removeEventListener('pointerleave', onPointerLeave);
    };

    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (!isLive || !journey || !isMounted) return;
        let newCalc = calculateStops(probe);
        if (newCalc.stops.length < 2) return stopJourney();
        let prevPos = currentPos;
        let laneChanged = newCalc.lane !== journey.lane;
        journey = newCalc;
        refreshBounds();
        lastAnchorMode = '';
        if (lookTarget?.el) refreshLookCenter();
        docEl.dataset.pup = newCalc.lane ? 'lane' : 'live';
        if (laneChanged) currentStopIdx = -1;
        if (prevPos) {
          let reEval = evaluateJourneyScroll(newCalc, window.scrollY, cachedMetrics.bounds);
          springDelta.x = prevPos.x - reEval.x;
          springDelta.y = prevPos.y - reEval.y;
          springDelta.s = prevPos.s - reEval.s;
        }
        wake();
      }, 120);
    };

    let ro = new ResizeObserver(onResize);
    ro.observe(document.body);
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('load', onResize);

    let reducedMotionQuery = matchMedia('(prefers-reduced-motion: reduce)');
    let onMotionChange = () => (matchMedia('(prefers-reduced-motion: reduce)').matches ? stopJourney() : startJourney());
    reducedMotionQuery.addEventListener('change', onMotionChange);

    startJourney();
    document.fonts?.ready.then(() => {
      if (isMounted) onResize();
    });

    const teardown = () => {
      isMounted = false;
      stopJourney();
      clearTimeout(resizeTimer);
      ro.disconnect();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('load', onResize);
      reducedMotionQuery.removeEventListener('change', onMotionChange);
      if (activeTeardown === teardown) activeTeardown = null;
    };

    activeTeardown = teardown;
    return teardown;
  }, []);

  return (
    <>
      <div ref={probeRef} aria-hidden="true" className="pup-probe" />
      <div ref={printsRef} aria-hidden="true" className="pup-prints">
        {Array.from({ length: 24 }, (_, i) => (
          <svg key={i} viewBox="0 0 64 64">
            <path d={PAW_PATH} />
          </svg>
        ))}
      </div>
      <div ref={layerRef} aria-hidden="true" className="pup-layer" hidden data-front="true">
        <div ref={actorRef} className="pup-actor">
          <div ref={bodyRef} className="pup-actor__body">
            <PupBuddy pose="peek" />
          </div>
          <span ref={bubbleAtRef} className="pup-bubble-at">
            <span ref={bubbleRef} className="pup-bubble" data-show="false" />
          </span>
        </div>
      </div>
    </>
  );
}
