import { useId } from 'react';

/* ------------------------------------------------------------------ */
/* Brand logo                                                          */
/* ------------------------------------------------------------------ */
export function Logo({ mono = false, className = '', height = 56, label = true }) {
  const gold = mono ? 'currentColor' : '#D4AF37';
  const amber = mono ? 'currentColor' : '#F59E0B';
  const snow = mono ? 'currentColor' : '#F8FAFC';
  const w = label ? 236 : 64;
  const rays = [-160, -135, -110, -90, -70, -45, -20].map((deg) => {
    const a = (deg * Math.PI) / 180;
    const c = 32, y0 = 38;
    return [c + Math.cos(a) * 17, y0 + Math.sin(a) * 17, c + Math.cos(a) * 23, y0 + Math.sin(a) * 23];
  });
  return (
    <svg viewBox={`0 0 ${w} 64`} height={height} width={(w / 64) * height} className={className} role="img" aria-label="Zim365 Travel">
      <title>Zim365 Travel</title>
      <circle cx="32" cy="32" r="29" fill="none" stroke={gold} strokeWidth="1.6" strokeDasharray="1.2 3.4" strokeLinecap="round" opacity={mono ? 0.7 : 1} />
      <circle cx="32" cy="32" r="25.5" fill="none" stroke={gold} strokeWidth="1.2" opacity={mono ? 0.5 : 0.55} />
      <path d="M18 38 A14 14 0 0 1 46 38 Z" fill={gold} />
      <path d="M24 38 A8 8 0 0 1 40 38 Z" fill={amber} opacity={mono ? 0.0 : 0.9} />
      {rays.map((r, i) => (
        <line key={i} x1={r[0]} y1={r[1]} x2={r[2]} y2={r[3]} stroke={gold} strokeWidth="1.8" strokeLinecap="round" />
      ))}
      <path d="M12 42.5 H52" stroke={snow} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M17 47 q3.75 -3 7.5 0 t7.5 0 t7.5 0 t7.5 0" fill="none" stroke={gold} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M22 51.5 q3 -2.4 6 0 t6 0 t6 0" fill="none" stroke={gold} strokeWidth="1.3" strokeLinecap="round" opacity="0.6" />
      {label && (
        <g>
          <text x="78" y="36" fontFamily="Fraunces, Georgia, serif" fontSize="30" fontWeight="600" fill={snow} letterSpacing="0.5">
            ZIM<tspan fill={gold}>365</tspan>
          </text>
          <text x="79" y="54" fontFamily="'DM Sans', system-ui, sans-serif" fontSize="10.5" fontWeight="500" fill={snow} letterSpacing="6.4" opacity="0.85">
            TRAVEL
          </text>
        </g>
      )}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Illustrated scenes (used where no photograph is available)          */
/* ------------------------------------------------------------------ */
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function Sky({ id, stops }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
      {stops.map(([o, c], i) => <stop key={i} offset={o} stopColor={c} />)}
    </linearGradient>
  );
}

function Falls({ uid }) {
  const r = rng(7);
  return (
    <>
      <defs>
        <Sky id={`${uid}s`} stops={[[0, '#1d2a44'], [0.45, '#7a5a52'], [0.75, '#e8a05a'], [1, '#f6c27a']]} />
        <linearGradient id={`${uid}m`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.05" />
        </linearGradient>
        <filter id={`${uid}b`}><feGaussianBlur stdDeviation="8" /></filter>
      </defs>
      <rect width="400" height="500" fill={`url(#${uid}s)`} />
      <circle cx="270" cy="230" r="38" fill="#ffe3a8" opacity="0.9" />
      <path d="M0 250 L400 250 L400 500 L0 500Z" fill="#2c2a2a" />
      <path d="M0 260 H400" stroke="#4b3a30" strokeWidth="2" />
      <path d="M0 250 L150 250 L150 330 L120 350 L120 420 L90 440 L90 500 L0 500Z" fill="#241f20" />
      <path d="M400 250 L250 250 L250 330 L280 350 L280 420 L310 440 L310 500 L400 500Z" fill="#241f20" />
      <rect x="150" y="248" width="100" height="250" fill="#2e3a40" />
      <rect x="168" y="250" width="64" height="200" fill={`url(#${uid}m)`} filter={`url(#${uid}b)`} />
      <rect x="150" y="320" width="100" height="180" fill="#fff" opacity="0.14" filter={`url(#${uid}b)`} />
      <path d="M135 300 Q200 330 265 300 L265 312 Q200 345 135 312Z" fill="#101215" opacity="0.7" />
      {Array.from({ length: 14 }).map((_, i) => (
        <path key={i} d={`M${60 + i * 20} ${380 + r() * 80} h${14 + r() * 20}`} stroke="#fff" strokeOpacity={0.12 + r() * 0.2} strokeWidth="2" />
      ))}
      <path d="M60 350 Q200 280 340 350" fill="none" stroke="#0b0b0c" strokeWidth="5" opacity="0.8" />
      <path d="M60 350 H340" stroke="#0b0b0c" strokeWidth="4" opacity="0.8" />
      {Array.from({ length: 12 }).map((_, i) => (
        <line key={i} x1={80 + i * 22} y1={350} x2={80 + i * 22} y2={350 - Math.sin((i / 11) * Math.PI) * 52} stroke="#0b0b0c" strokeWidth="1.5" opacity="0.7" />
      ))}
    </>
  );
}

function River({ uid }) {
  const r = rng(21);
  return (
    <>
      <defs>
        <Sky id={`${uid}s`} stops={[[0, '#17213b'], [0.4, '#5b3f63'], [0.7, '#e0794d'], [1, '#f7c06d']]} />
        <linearGradient id={`${uid}w`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f09a56" />
          <stop offset="1" stopColor="#1b2540" />
        </linearGradient>
        <radialGradient id={`${uid}g`}><stop offset="0" stopColor="#ffe7ad" /><stop offset="1" stopColor="#ffe7ad" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width="400" height="500" fill={`url(#${uid}s)`} />
      <circle cx="210" cy="272" r="120" fill={`url(#${uid}g)`} opacity="0.7" />
      <circle cx="210" cy="272" r="30" fill="#fff0c4" />
      <rect y="280" width="400" height="220" fill={`url(#${uid}w)`} />
      {Array.from({ length: 22 }).map((_, i) => (
        <rect key={i} x={210 - 40 + r() * 20 - i * 1.2} y={286 + i * 8.5} width={18 + i * 3 + r() * 20} height="2" fill="#ffe0a0" opacity={0.7 - i * 0.026} />
      ))}
      <path d="M0 282 Q60 262 120 278 T250 280 T400 270 V284 H0Z" fill="#1a1620" />
      {[30, 70, 330, 370].map((x, i) => (
        <g key={i} transform={`translate(${x} ${282})`} fill="#14111a">
          <rect x="-1.5" y={-34 - i * 3} width="3" height={34 + i * 3} />
          <ellipse cx="0" cy={-36 - i * 3} rx={22} ry={5} />
        </g>
      ))}
      <path d="M255 420 l70 0 l-12 22 h-48z" fill="#0f1018" />
      <path d="M284 420 V388 L310 420Z" fill="#0f1018" />
      <rect x="283" y="380" width="2" height="40" fill="#0f1018" />
    </>
  );
}

function City({ uid }) {
  const r = rng(3);
  const blocks = [];
  let x = -10;
  while (x < 410) {
    const w = 22 + r() * 30, h = 90 + r() * 170;
    blocks.push({ x, w, h });
    x += w + 3;
  }
  return (
    <>
      <defs>
        <Sky id={`${uid}s`} stops={[[0, '#201a3d'], [0.5, '#6d4a86'], [0.8, '#d98aa0'], [1, '#f5b88a']]} />
      </defs>
      <rect width="400" height="500" fill={`url(#${uid}s)`} />
      <circle cx="300" cy="190" r="28" fill="#ffe6bf" opacity="0.85" />
      {blocks.map((b, i) => (
        <g key={i}>
          <rect x={b.x} y={420 - b.h} width={b.w} height={b.h + 80} fill={i % 3 === 0 ? '#1a1626' : '#14111d'} />
          {Array.from({ length: Math.floor(b.h / 16) }).map((_, j) =>
            r() > 0.55 ? <rect key={j} x={b.x + 4 + (r() > 0.5 ? 0 : b.w / 2 - 2)} y={420 - b.h + 8 + j * 16} width="4" height="5" fill="#ffd27a" opacity="0.85" /> : null
          )}
        </g>
      ))}
      <rect y="420" width="400" height="80" fill="#0d0b13" />
      {[60, 150, 290, 360].map((x, i) => (
        <g key={i}>
          <rect x={x - 3} y="400" width="6" height="100" fill="#120d16" />
          {[[-26, 372, 34], [8, 360, 36], [28, 386, 30], [-10, 346, 32], [14, 340, 24]].map(([dx, dy, rr], k) => (
            <circle key={k} cx={x + dx} cy={dy + (i % 2) * 8} r={rr} fill="#8b5fbf" opacity={0.85 - k * 0.05} />
          ))}
        </g>
      ))}
    </>
  );
}

function Highlands({ uid }) {
  const r = rng(11);
  const ridge = (y, amp, seed, fill, op = 1) => {
    const q = rng(seed);
    let d = `M0 ${y}`;
    for (let x = 0; x <= 400; x += 40) d += ` L${x} ${y - q() * amp}`;
    d += ' V500 H0Z';
    return <path d={d} fill={fill} opacity={op} />;
  };
  return (
    <>
      <defs>
        <Sky id={`${uid}s`} stops={[[0, '#26385c'], [0.5, '#7b8fa8'], [0.85, '#f1c28d'], [1, '#f7d9a6']]} />
        <linearGradient id={`${uid}f`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dfe8ee" stopOpacity="0.9" /><stop offset="1" stopColor="#dfe8ee" stopOpacity="0" /></linearGradient>
      </defs>
      <rect width="400" height="500" fill={`url(#${uid}s)`} />
      <circle cx="120" cy="210" r="32" fill="#fff1cc" opacity="0.9" />
      {ridge(290, 90, 5, '#52667c')}
      <rect y="270" width="400" height="60" fill={`url(#${uid}f)`} />
      {ridge(340, 70, 9, '#3a5266')}
      <rect y="320" width="400" height="60" fill={`url(#${uid}f)`} opacity="0.8" />
      {ridge(400, 60, 14, '#27403a')}
      {ridge(450, 40, 19, '#16241f')}
      {Array.from({ length: 26 }).map((_, i) => {
        const x = r() * 400, y = 430 + r() * 70, s = 10 + r() * 16;
        return <path key={i} d={`M${x} ${y - s * 2.4} L${x + s * 0.55} ${y} L${x - s * 0.55} ${y}Z`} fill="#0d1713" />;
      })}
    </>
  );
}

function Ruins({ uid }) {
  const r = rng(17);
  const courses = [];
  for (let row = 0; row < 11; row++) {
    for (let col = 0; col < 14; col++) {
      courses.push(<rect key={`${row}-${col}`} x={30 + col * 24 + (row % 2) * 12} y={330 + row * 11} width="22" height="9" rx="1.5" fill={`hsl(24 ${22 + r() * 8}% ${18 + r() * 10}%)`} />);
    }
  }
  return (
    <>
      <defs>
        <Sky id={`${uid}s`} stops={[[0, '#2b3a58'], [0.45, '#9a6a5c'], [0.8, '#f0a35e'], [1, '#f8cf84']]} />
        <clipPath id={`${uid}c`}><path d="M20 440 V345 Q20 325 40 325 H360 Q380 325 380 345 V440Z" /></clipPath>
      </defs>
      <rect width="400" height="500" fill={`url(#${uid}s)`} />
      <circle cx="320" cy="250" r="30" fill="#ffe6ad" opacity="0.9" />
      <path d="M0 360 Q80 250 160 300 Q200 220 270 290 Q340 240 400 330 V500 H0Z" fill="#3b2a27" />
      <path d="M150 330 L158 220 Q160 212 168 212 Q176 212 178 220 L186 330Z" fill="#21170f" />
      <path d="M154 262 H182 M153 290 H183" stroke="#5a3d2a" strokeWidth="2" />
      <g clipPath={`url(#${uid}c)`}>
        <rect x="20" y="325" width="360" height="120" fill="#2a1d16" />
        {courses}
        <path d="M20 325 H380 V345 H20Z" fill="#000" opacity="0.18" />
      </g>
      <path d="M20 325 H380" stroke="#e7b57c" strokeWidth="2" opacity="0.7" />
      <rect y="440" width="400" height="60" fill="#150f0c" />
      {Array.from({ length: 30 }).map((_, i) => (
        <path key={i} d={`M${r() * 400} 470 q3 -${10 + r() * 14} 6 0`} stroke="#3c2f1a" strokeWidth="1.5" fill="none" />
      ))}
    </>
  );
}

export function Scene({ kind = 'falls', className = '' }) {
  const uid = useId().replace(/[:]/g, '');
  const Comp = { falls: Falls, river: River, city: City, highlands: Highlands, ruins: Ruins }[kind] || Falls;
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      <Comp uid={uid} />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* White vehicles (side profile)                                       */
/* ------------------------------------------------------------------ */
function Wheel({ cx, cy = 120, r = 21 }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#101115" />
      <circle cx={cx} cy={cy} r={r * 0.62} fill="#d9dde5" />
      <circle cx={cx} cy={cy} r={r * 0.62} fill="none" stroke="#9aa0ad" strokeWidth="1.2" />
      {[0, 72, 144, 216, 288].map((a) => (
        <line key={a} x1={cx} y1={cy} x2={cx + Math.cos((a * Math.PI) / 180) * r * 0.55} y2={cy + Math.sin((a * Math.PI) / 180) * r * 0.55} stroke="#8d93a1" strokeWidth="2" />
      ))}
      <circle cx={cx} cy={cy} r={r * 0.16} fill="#4a4f5c" />
    </g>
  );
}
function Arch({ cx, cy = 120, r = 27 }) {
  return <path d={`M${cx - r} ${cy} A${r} ${r} 0 0 1 ${cx + r} ${cy}Z`} fill="#0b0c0f" />;
}

export function Vehicle({ kind, className = '' }) {
  const uid = useId().replace(/[:]/g, '');
  const body = `url(#${uid}b)`;
  const glass = '#1b2029';
  const shine = 'rgba(255,255,255,0.14)';
  const line = '#c4c9d3';
  let inner = null;
  let wheels = [100, 318];
  let wr = 21;
  switch (kind) {
    case 'hatch':
      inner = (
        <>
          <path d="M34 120 L34 102 Q34 94 44 92 L84 86 L112 56 Q116 50 124 50 L236 50 Q246 50 254 58 L290 88 L356 94 Q382 98 386 112 L388 120Z" fill={body} />
          <path d="M122 58 L158 58 L158 86 L100 86Z M166 58 L236 58 L268 86 L166 86Z" fill={glass} />
          <path d="M170 62 L196 62 L178 82 L170 82Z" fill={shine} />
          <path d="M162 86 V118 M262 90 V118" stroke={line} strokeWidth="1.4" />
          <rect x="36" y="99" width="10" height="6" rx="2" fill="#d6453d" />
          <path d="M372 100 q10 0 13 9 l-14 -1z" fill="#ffd27a" />
          <rect x="196" y="95" width="12" height="2.6" rx="1.3" fill={line} />
        </>
      );
      break;
    case 'sedan':
      wheels = [104, 330];
      inner = (
        <>
          <path d="M26 120 L26 104 Q26 96 38 94 L82 90 Q104 58 142 56 L244 56 Q262 56 278 76 L300 92 L368 98 Q392 102 396 114 L398 120Z" fill={body} />
          <path d="M124 64 L168 64 L168 90 L98 90Z M176 64 L240 64 L270 90 L176 90Z" fill={glass} />
          <path d="M182 68 L208 68 L190 86 L182 86Z" fill={shine} />
          <path d="M172 90 V118 M272 92 V118" stroke={line} strokeWidth="1.4" />
          <rect x="28" y="100" width="12" height="6" rx="2" fill="#d6453d" />
          <path d="M382 103 q10 1 13 9 l-15 -1z" fill="#ffd27a" />
          <rect x="204" y="98" width="12" height="2.6" rx="1.3" fill={line} />
        </>
      );
      break;
    case 'suv':
      wr = 22;
      inner = (
        <>
          <path d="M32 122 L32 92 Q32 82 42 80 L70 78 L82 54 Q86 46 96 46 L250 46 Q262 46 270 54 L300 82 L362 90 Q386 94 390 110 L392 122Z" fill={body} />
          <path d="M92 54 L150 54 L150 82 L78 82Z M158 54 L246 54 L276 82 L158 82Z" fill={glass} />
          <path d="M164 58 L192 58 L172 80 L164 80Z" fill={shine} />
          <path d="M92 40 H248" stroke="#aeb4c0" strokeWidth="3" strokeLinecap="round" />
          <path d="M154 82 V120 M266 84 V120" stroke={line} strokeWidth="1.4" />
          <rect x="34" y="94" width="10" height="7" rx="2" fill="#d6453d" />
          <path d="M374 96 q10 0 14 10 l-15 -1z" fill="#ffd27a" />
          <rect x="196" y="98" width="12" height="2.6" rx="1.3" fill={line} />
          <rect x="30" y="116" width="362" height="5" fill="#c9ced8" />
        </>
      );
      break;
    case 'safari':
      wr = 25;
      wheels = [104, 322];
      inner = (
        <>
          <path d="M60 52 V38 M120 52 V38 M180 52 V38 M240 52 V38" stroke="#9097a5" strokeWidth="2" />
          <path d="M52 38 H256" stroke="#aeb4c0" strokeWidth="3.4" strokeLinecap="round" />
          <path d="M60 41 H250 M60 45 H250" stroke="#7a8190" strokeWidth="1" />
          <rect x="94" y="30" width="62" height="8" rx="2" fill="#cfd4dd" />
          <path d="M28 120 V72 L50 68 V52 H250 V68 L288 72 L302 94 L378 96 Q394 98 396 112 V120Z" fill={body} />
          <path d="M58 60 H118 V90 H58Z M126 60 H188 V90 H126Z M196 60 H244 V90 H196Z" fill={glass} />
          <path d="M254 60 L286 72 L296 90 L254 90Z" fill={glass} />
          <path d="M62 64 L90 64 L72 86 L62 86Z" fill={shine} />
          <path d="M122 60 V120 M192 60 V120 M250 60 V120" stroke={line} strokeWidth="1.4" />
          <rect x="30" y="86" width="9" height="8" rx="2" fill="#d6453d" />
          <rect x="260" y="48" width="6" height="46" rx="3" fill="#cdd2db" />
          <path d="M260 48 q6 -8 6 0" fill="#cdd2db" />
          <path d="M386 96 V118 M376 100 V118" stroke="#8d93a1" strokeWidth="3" strokeLinecap="round" />
          <path d="M384 98 q8 2 10 8 l-12 0z" fill="#ffd27a" />
          <rect x="26" y="114" width="372" height="6" fill="#c9ced8" />
        </>
      );
      break;
    case 'pickup':
      wr = 23;
      wheels = [96, 326];
      inner = (
        <>
          <path d="M28 122 L28 80 H196 L202 54 Q204 46 214 46 L274 46 Q286 46 294 56 L320 84 L368 90 Q392 94 394 110 L396 122Z" fill={body} />
          <path d="M210 54 L246 54 L246 82 L206 82Z M254 54 L274 54 L304 82 L254 82Z" fill={glass} />
          <path d="M34 80 H192" stroke="#9aa0ad" strokeWidth="4" strokeLinecap="round" />
          <path d="M34 84 H192 V106 H34Z" fill="#e1e5ec" />
          <path d="M60 86 V104 M92 86 V104 M124 86 V104 M156 86 V104" stroke="#cfd4dc" strokeWidth="1.6" />
          <path d="M250 82 V120 M198 82 V120" stroke={line} strokeWidth="1.4" />
          <rect x="30" y="92" width="7" height="9" rx="2" fill="#d6453d" />
          <path d="M378 96 q10 0 14 10 l-15 -1z" fill="#ffd27a" />
          <rect x="262" y="94" width="12" height="2.6" rx="1.3" fill={line} />
          <rect x="26" y="116" width="372" height="6" fill="#c9ced8" />
        </>
      );
      break;
    case 'van':
    default:
      wheels = [96, 326];
      inner = (
        <>
          <path d="M26 122 L26 58 Q26 46 40 46 L290 46 Q304 46 312 58 L338 92 L380 98 Q396 102 396 116 V122Z" fill={body} />
          <path d="M42 56 H96 V86 H42Z M104 56 H158 V86 H104Z M166 56 H220 V86 H166Z M228 56 H282 V86 H228Z" fill={glass} />
          <path d="M292 56 L306 56 L328 88 L292 88Z" fill={glass} />
          <path d="M46 60 L66 60 L52 82 L46 82Z" fill={shine} />
          <path d="M162 46 V120 M224 46 V120 M288 46 V120" stroke={line} strokeWidth="1.4" />
          <rect x="28" y="90" width="9" height="10" rx="2" fill="#d6453d" />
          <path d="M382 104 q10 0 13 9 l-14 0z" fill="#ffd27a" />
          <path d="M94 36 H226" stroke="#cfd4dd" strokeWidth="6" strokeLinecap="round" />
          <rect x="28" y="116" width="368" height="6" fill="#c9ced8" />
        </>
      );
  }
  return (
    <svg viewBox="14 26 396 122" className={className} role="img" aria-label={`${kind} vehicle`}>
      <defs>
        <linearGradient id={`${uid}b`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.55" stopColor="#f1f3f7" />
          <stop offset="1" stopColor="#cfd4de" />
        </linearGradient>
        <radialGradient id={`${uid}s`}><stop offset="0" stopColor="#000" stopOpacity="0.7" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
      </defs>
      <ellipse cx="210" cy="143" rx="190" ry="9" fill={`url(#${uid}s)`} />
      {wheels.map((x) => <Arch key={x} cx={x} r={wr + 6} />)}
      {inner}
      {wheels.map((x) => <Arch key={`a${x}`} cx={x} r={wr + 5} />)}
      {wheels.map((x) => <Wheel key={`w${x}`} cx={x} r={wr} />)}
    </svg>
  );
}
