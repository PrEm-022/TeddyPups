import React from 'react';

// Geometry & Appearance Constants (Module 1063)
const COLOR_PINK = '#f9b9a6';
const COLOR_BROWN = '#a24a1a';
const EYE_Y = 98;
const COLOR_BODY = '#f2be6b';
const COLOR_LIGHT = '#fbe3b4';
const COLOR_DARK = '#e4a352';
const LEG_Y = 228;
const COLOR_STROKE = '#2a170e';
export const PUPPET_WIDTH = 300;
export const PUPPET_HEIGHT = 240;

const A_BODY = [196, 206];
const R_HEAD = [212, 100];
const S_FN = [186, 194];
const I_FF = [168, 192];
const N_BN = [110, 194];
const O_BF = [94, 192];
const L_TAIL = [84, 150];
const D_EARL = [174, 82];
const C_EARR = [250, 82];

const PUPPET_PATHS = {
  shadow: { cx: 150, cy: 230, rx: 92, ry: 7 },
  body: 'M76.8 175.6Q69.0 167.9 78.2 160.7Q76.6 151.8 90.3 147.3Q95.2 138.9 110.9 137.9Q121.6 131.3 136.7 134.0Q151.1 130.5 162.9 136.4Q178.7 136.4 185.3 144.5Q199.7 148.2 199.7 157.1Q210.3 163.7 203.9 171.9Q208.7 180.4 197.0 186.3Q195.3 195.2 180.3 198.0Q172.3 205.7 156.6 204.8Q143.7 210.0 130.0 205.6Q114.5 207.4 105.1 200.2Q89.7 198.3 86.3 189.6Q73.6 184.3 76.8 175.6Z',
  chest: 'M182.7 196.4Q169.4 196.9 166.6 183.0Q156.1 174.1 162.3 161.5Q159.6 147.6 171.9 142.2Q178.2 129.7 191.0 134.0Q203.3 128.7 210.5 140.8Q223.1 145.2 221.3 159.3Q228.4 171.5 218.5 181.0Q216.6 195.1 203.2 195.7Q193.3 205.1 182.7 196.4Z',
  tailStem: 'M86 152 C80 146 76 140 74 136',
  tail: 'M70.0 110.0Q78.1 105.0 80.9 113.7Q90.5 114.8 86.7 123.2Q93.4 129.9 84.7 134.0Q85.2 143.1 75.8 141.0Q70.0 148.3 64.2 141.0Q54.8 143.1 55.3 134.0Q46.6 129.9 53.3 123.2Q49.5 114.8 59.1 113.7Q61.9 105.0 70.0 110.0Z',
  haunch: 'M80.0 204.0Q75.1 194.9 85.7 189.9Q88.4 180.2 100.7 181.2Q110.0 174.6 119.3 181.2Q131.6 180.2 134.3 189.9Q144.9 194.9 140.0 204.0Q144.9 213.1 134.3 218.1Q131.6 227.8 119.3 226.8Q110.0 233.4 100.7 226.8Q88.4 227.8 85.7 218.1Q75.1 213.1 80.0 204.0Z',
  haunchPaw: 'M112 214 C126 212 142 214 146 221 C148 226 144 229 136 229 L116 229 C108 229 104 224 106 219 Z',
  head: 'M212.0 54.0Q223.4 48.2 231.5 57.5Q244.5 56.1 248.1 67.5Q260.7 70.7 259.1 82.4Q269.4 89.7 263.0 100.0Q269.4 110.3 259.1 117.6Q260.7 129.3 248.1 132.5Q244.5 143.9 231.5 142.5Q223.4 151.8 212.0 146.0Q200.6 151.8 192.5 142.5Q179.5 143.9 175.9 132.5Q163.3 129.3 164.9 117.6Q154.6 110.3 161.0 100.0Q154.6 89.7 164.9 82.4Q163.3 70.7 175.9 67.5Q179.5 56.1 192.5 57.5Q200.6 48.2 212.0 54.0Z',
  topknot: 'M195.0 52.0Q190.7 45.8 200.0 43.5Q203.2 36.9 212.0 40.0Q220.8 36.9 224.0 43.5Q233.3 45.8 229.0 52.0Q233.3 58.2 224.0 60.5Q220.8 67.1 212.0 64.0Q203.2 67.1 200.0 60.5Q190.7 58.2 195.0 52.0Z',
  muzzle: 'M188 120 C188 106 200 100 212 100 C224 100 236 106 236 120 C236 133 225 140 212 140 C199 140 188 133 188 120 Z',
  nose: 'M204.5 111.5 Q212 107.2 219.5 111.5 Q218.2 118.4 212 120 Q205.8 118.4 204.5 111.5 Z',
  mouth: 'M212 120 V124.5 M212 124.5 Q207.2 129.6 202.8 125.2 M212 124.5 Q216.8 129.6 221.2 125.2',
  mouthOpen: 'M203 126 Q212 122 221 126 Q219 138 212 139 Q205 138 203 126 Z',
  tongue: 'M207.6 127.4 Q212 136.6 216.4 127.4 Z',
  collar: 'M178 146 Q212 162 246 146 L246 154 Q212 170 178 154 Z',
  tag: 'M212 160 C212 156 206 155 206 159.4 C206 163 212 166.6 212 168.4 C212 166.6 218 163 218 159.4 C218 155 212 156 212 160 Z',
  earL: 'M177.1 78.7Q186.9 70.8 186.6 87.4Q196.0 89.9 189.9 105.5Q195.2 117.3 185.5 126.0Q184.7 142.8 175.2 141.2Q168.7 156.5 162.9 145.3Q153.1 153.2 153.4 136.6Q144.0 134.1 150.1 118.5Q144.8 106.7 154.5 98.0Q155.3 81.2 164.8 82.8Q171.3 67.5 177.1 78.7Z',
  earR: 'M246.9 78.7Q252.7 67.5 259.2 82.8Q268.7 81.2 269.5 98.0Q279.2 106.7 273.9 118.5Q280.0 134.1 270.6 136.6Q270.9 153.2 261.1 145.3Q255.3 156.5 248.8 141.2Q239.3 142.8 238.5 126.0Q228.8 117.3 234.1 105.5Q228.0 89.9 237.4 87.4Q237.1 70.8 246.9 78.7Z',
  ledgePaws: 'M175 159 C175 148 181 142 190 142 C199 142 205 148 205 159 Z M219 159 C219 148 225 142 234 142 C243 142 249 148 249 159 Z',
  ledgeToes: 'M186 153 v-4.5 M194 153 v-4.5 M230 153 v-4.5 M238 153 v-4.5'
};

const legPath = (width, height) => {
  let half = width / 2;
  return `M${-half} -14 C${-half} 4 ${-half + 2} ${height - 16} ${-half + 2} ${height - 7} C${-half + 2} ${height} -7 ${height + 2} 0 ${height + 2} C${half - 2} ${height + 2} ${half - 1} ${height - 1} ${half - 1} ${height - 7} C${half - 1} ${height - 16} ${half} 4 ${half} -14`;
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

export const POSES = {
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

const DEFAULT_TIME_STATE = {
  phase: 0, stride: 0, time: 0, wag: 0, gazeX: 0, gazeY: 0, blink: 0, ear: 0
};

const r2 = e => Math.round(100 * e) / 100;
const rot = (deg, [x, y]) => `rotate(${r2(deg)} ${x} ${y})`;

export function evaluatePose(pose = DEFAULT_POSE, timeState = DEFAULT_TIME_STATE) {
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
      <path d={d} {...STROKE_COMMON} fill="none" />
      <path d="M-3.5 29 v5 M4.5 29 v5" {...STROKE_NONE} strokeWidth={2.4} />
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

const STATIC_STOP_SVGS = new Set(['sit', 'peek', 'bow']);

export function PupBuddy({
  pose = 'sit',
  facing = 'right',
  className = '',
  label,
  style,
  asStop = false,
  animated = false,
}) {
  const isAbs = className.includes('absolute');
  const combinedStyle = isAbs ? { position: 'absolute', ...style } : style;
  const animClass = animated && !asStop ? 'pup-buddy--animated' : '';

  if (asStop && !animated && STATIC_STOP_SVGS.has(pose)) {
    return (
      <div className={`pup-buddy ${className}`} data-facing={facing} style={combinedStyle}>
        <img
          src={`/brand/pup-${pose}.svg`}
          alt={label || ''}
          width={PUPPET_WIDTH}
          height={PUPPET_HEIGHT}
          loading="lazy"
          decoding="async"
          style={facing === 'left' ? { transform: 'scaleX(-1)' } : undefined}
          aria-hidden={!label || undefined}
        />
        <span aria-hidden="true" className="pup-bubble" data-show="false" />
      </div>
    );
  }

  const p = POSES[pose] || POSES.sit;
  const f = evaluatePose(p, DEFAULT_TIME_STATE);
  const flip = facing === 'left' ? `translate(${PUPPET_WIDTH} 0) scale(-1 1)` : undefined;

  return (
    <div className={`pup-buddy ${animClass} ${className}`} data-facing={facing} style={combinedStyle}>
      <svg
        viewBox={`0 0 ${PUPPET_WIDTH} ${PUPPET_HEIGHT}`}
        style={{ overflow: 'visible', width: '100%', height: 'auto', display: 'block' }}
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
    </div>
  );
}

export default PupBuddy;
