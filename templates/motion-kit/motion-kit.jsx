// Prospeo motion primitives — shared by the three "One credit" samples.
const PK = {
  ink: '#0F0F10', t2: '#494D50', t3: '#5D6265', faint: '#A3A8AB', chip: '#F2F2F3',
  skel: '#EFF0F0', hair: '#F2F2F3', red: '#FF0000',
  tileA: '#FCFCFC', tileB: '#F1F2F3', glyph: '#848D92',
  email: { a: '#FFFBC9', b: '#F8EE8A', g: '#7A4D00' },
  phone: { a: '#EAFBF0', b: '#CDEFD9', g: '#007E42' },
  find: { a: '#E6F1FF', b: '#CFE2FF', g: '#2F82CF' },
  purple: { a: '#FAEEFE', b: '#F1DBF8', g: '#8A41BB' },
  orange: { a: '#FFF3DD', b: '#FFE8BF', g: '#CC2900' },
  font: "'General Sans', system-ui, sans-serif",
  cardShadow: 'inset 0 0 0 1.5px rgba(255,255,255,0.6), 0 1px 2px rgba(15,15,16,0.06), 0 24px 64px rgba(0,0,0,0.22)',
  cellShadow: '0 1px 2px rgba(15,15,16,0.06), 0 10px 28px rgba(0,0,0,0.18)',
  tileShadow: '0 1px 2px rgba(15,15,16,0.06), 0 6px 16px rgba(15,15,16,0.08)',
  lineShadow: 'drop-shadow(0 4px 10px rgba(0,0,0,0.22))',
};

function cubicBezier(x1, y1, x2, y2) {
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
  const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  const sx = t => ((ax * t + bx) * t + cx) * t, sy = t => ((ay * t + by) * t + cy) * t;
  const dx = t => (3 * ax * t + 2 * bx) * t + cx;
  return x => {
    if (x <= 0) return 0; if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 8; i++) { const e = sx(t) - x, d = dx(t); if (Math.abs(e) < 1e-5 || Math.abs(d) < 1e-6) break; t -= e / d; }
    return sy(Math.min(1, Math.max(0, t)));
  };
}
// House curve: sharp ease-in-out, cubic-bezier(0.6, 0, 0, 1). All motion uses it.
const EASE_SHARP = cubicBezier(0.6, 0, 0, 1);
const EASE_OUT = EASE_SHARP;
const EASE_IN = EASE_SHARP;
const EASE_INOUT = EASE_SHARP;
const clamp01 = v => Math.max(0, Math.min(1, v));
const prog = (T, a, d) => (d <= 0 ? (T >= a ? 1 : 0) : clamp01((T - a) / d));
const lerp = (a, b, k) => a + (b - a) * k;

// The three motion helpers. Everything on screen moves through these.
const MOTION = {
  ease(T, at, dur = 0.4, curve = EASE_OUT) { return curve(prog(T, at, dur)); },
  enter(T, at, out, dy = 24) {
    const k = EASE_OUT(prog(T, at, 0.4));
    const x = out == null ? 0 : EASE_IN(prog(T, out, 0.25));
    return { opacity: k * (1 - x), transform: `translateY(${(1 - k) * dy + x * 8}px)` };
  },
  rise(T, at, dy = 56, dur = 0.65) {
    const k = EASE_OUT(prog(T, at, dur));
    return { opacity: k, transform: `translateY(${(1 - k) * dy}px)` };
  },
  pop(T, at, out) {
    const k = EASE_OUT(prog(T, at, 0.3));
    const x = out == null ? 0 : EASE_IN(prog(T, out, 0.25));
    return { opacity: clamp01(k * 1.8) * (1 - x), transform: `translateY(${x * 8}px) scale(${0.9 + 0.1 * k})` };
  },
};

function Glyph({ name, size = 48, color = PK.glyph, filled = false, cut = '#FFFFFF' }) {
  const sv = { width: size, height: size, display: 'block', overflow: 'visible' };
  const st = { fill: 'none', stroke: color, strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' };
  const ct = { fill: 'none', stroke: cut, strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' };
  const fl = { fill: color, stroke: color, strokeWidth: 1.5, strokeLinejoin: 'round' };
  if (name === 'email') return (
    <svg viewBox="0 0 24 24" style={sv}><rect x="2.5" y="4.5" width="19" height="15" rx="3.5" {...(filled ? { fill: color } : st)} /><path d="M6.5 9l5.5 3.8L17.5 9" {...(filled ? ct : st)} /></svg>);
  if (name === 'phone') return (
    <svg viewBox="0 0 24 24" style={sv}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a1 1 0 01-1 1A16 16 0 014 5a1 1 0 011-1z" {...(filled ? fl : st)} /></svg>);
  if (name === 'coin') return (
    <svg viewBox="0 0 24 24" style={sv}><circle cx="12" cy="12" r="8.5" {...(filled ? { fill: color } : st)} /><circle cx="12" cy="12" r="4.25" {...(filled ? ct : st)} /></svg>);
  if (name === 'person') return (
    <svg viewBox="0 0 24 24" style={sv}><circle cx="12" cy="8" r="3.75" {...(filled ? { fill: color } : st)} /><path d="M4.75 20a7.25 7.25 0 0114.5 0z" {...(filled ? fl : st)} /></svg>);
  if (name === 'tag') return (
    <svg viewBox="0 0 24 24" style={sv}><path d="M3.5 4.5a1 1 0 011-1h7.6l8.4 8.4a1.4 1.4 0 010 2l-6.6 6.6a1.4 1.4 0 01-2 0L3.5 12.1z" {...(filled ? fl : st)} /><circle cx="8.25" cy="8.25" r="1.5" {...(filled ? { fill: cut } : st)} /></svg>);
  if (name === 'doc') return (
    <svg viewBox="0 0 24 24" style={sv}><path d="M7 2.75h6.5L19 8.25V20a1.25 1.25 0 01-1.25 1.25H7A1.25 1.25 0 015.75 20V4A1.25 1.25 0 017 2.75z" {...(filled ? fl : st)} /><path d="M9 12.5h6M9 16.5h4" {...(filled ? ct : st)} /></svg>);
  if (name === 'data') return (
    <svg viewBox="0 0 24 24" style={sv}><path d="M5 6c0-1.5 3.1-2.75 7-2.75S19 4.5 19 6v12c0 1.5-3.1 2.75-7 2.75S5 19.5 5 18z" {...(filled ? fl : st)} /><path d="M5 6c0 1.5 3.1 2.75 7 2.75S19 7.5 19 6M5 12c0 1.5 3.1 2.75 7 2.75S19 13.5 19 12" {...(filled ? ct : st)} /></svg>);
  if (name === 'sparkle') return (
    <svg viewBox="0 0 24 24" style={sv}><path d="M11 3.5l1.8 5.2 5.2 1.8-5.2 1.8L11 17.5l-1.8-5.2L4 10.5l5.2-1.8z" {...(filled ? fl : st)} /><path d="M18 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" {...(filled ? fl : st)} /></svg>);
  if (name === 'bolt') return (
    <svg viewBox="0 0 24 24" style={sv}><path d="M13.25 2.75L5.5 13.25h5.75l-.75 8 7.75-10.5h-5.75z" {...(filled ? fl : st)} /></svg>);
  if (name === 'target') return (
    <svg viewBox="0 0 24 24" style={sv}><circle cx="12" cy="12" r="8.5" {...(filled ? { fill: color } : st)} /><circle cx="12" cy="12" r="4.5" {...(filled ? ct : st)} /><circle cx="12" cy="12" r="1.25" {...(filled ? { fill: cut } : { fill: color })} /></svg>);
  if (name === 'search') return (
    <svg viewBox="0 0 24 24" style={sv}><circle cx="10.5" cy="10.5" r="6.25" {...st} strokeWidth={filled ? 2.2 : 1.5} /><path d="M15.25 15.25l5 5" {...st} strokeWidth={filled ? 2.2 : 1.5} /></svg>);
  if (name === 'trend') return (
    <svg viewBox="0 0 24 24" style={sv}><path d="M3.5 17l5.5-5.5 4 4 7.5-8" fill="none" stroke={filled ? color : color} strokeWidth={filled ? 2.4 : 1.5} strokeLinecap="round" strokeLinejoin="round" /><path d="M15.5 7.5h5v5" fill="none" stroke={color} strokeWidth={filled ? 2.4 : 1.5} strokeLinecap="round" strokeLinejoin="round" /></svg>);
  if (name === 'check') return (
    <svg viewBox="0 0 24 24" style={sv}><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>);
  return null;
}

// Faux-3D coin icon: stacked rim layers parallax with the spin angle th.
// red 0→1 crossfades the grey resting coin to the lit brand-red coin.
const hexMix = (a, b, k) => { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); const A = p(a), B = p(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], k))).join(',')})`; };
function Coin3D({ size, glyph, th = 0, red = 1 }) {
  const c = Math.cos(th), s = Math.sin(th);
  const sx = Math.max(0.03, Math.abs(c)), front = c >= 0;
  const depth = size * 0.16, L = 12;
  const near = (front ? 1 : -1) * (depth / 2) * s;
  const disc = { position: 'absolute', left: 0, top: 0, width: size, height: size, borderRadius: 999 };
  const rimA = hexMix('#B9BEC1', '#B8001E', red), rimB = hexMix('#AEB3B6', '#9E0019', red);
  const layers = [];
  for (let i = 0; i < L; i++) {
    const off = lerp(-near, near, i / (L - 1));
    layers.push(<div key={i} style={{ ...disc, transform: `translateX(${off}px) scaleX(${sx})`, background: i % 2 ? rimA : rimB, boxShadow: i === 0 ? `0 ${Math.round(size * 0.1)}px ${Math.round(size * 0.22)}px rgba(${Math.round(lerp(15, 216, red))},${Math.round(lerp(15, 1, red))},${Math.round(lerp(16, 37, red))},${lerp(0.14, 0.3, red)})` : 'none' }}></div>);
  }
  const face = (bg, glyphColor, cut, op) => (
    <div style={{ ...disc, background: bg, opacity: op }}>
      <div style={{ position: 'absolute', left: '11%', top: '11%', width: '78%', height: '78%', borderRadius: 999, boxShadow: `inset 0 2px 3px rgba(${red > 0.5 ? '80,0,10' : '60,66,70'},0.35), 0 1.5px 0 rgba(255,255,255,0.45)`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: front ? 1 : 0 }}>
        <div style={{ filter: `drop-shadow(0 ${Math.max(1, size * 0.02)}px ${Math.max(1, size * 0.03)}px rgba(40,0,6,0.3))` }}><Glyph name={glyph} size={Math.round(size * 0.44)} color={glyphColor} filled cut={cut} /></div>
      </div>
    </div>);
  return (
    <div style={{ width: size, height: size, position: 'relative', flexShrink: 0 }}>
      {layers}
      <div style={{ ...disc, transform: `translateX(${near}px) scaleX(${sx})`, overflow: 'hidden', boxShadow: 'inset 0 3px 2px rgba(255,255,255,0.45), inset 0 -4px 6px rgba(40,0,6,0.25)' }}>
        {face('radial-gradient(circle at 35% 30%, #FFFFFF 0%, #ECEEEF 45%, #D3D7D9 100%)', PK.glyph, '#E9EBEC', 1 - red)}
        {face(front ? 'radial-gradient(circle at 35% 30%, #FF5A5A 0%, #F2132E 45%, #C9001F 100%)' : 'radial-gradient(circle at 35% 30%, #E81530 0%, #C0001F 60%, #9E0019 100%)', '#FFFFFF', '#E0001F', red)}
        <div style={{ position: 'absolute', inset: 0, borderRadius: 999, background: `linear-gradient(${115 + s * 50}deg, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.12) 28%, rgba(255,255,255,0) 50%)` }}></div>
        <div style={{ position: 'absolute', inset: 0, borderRadius: 999, background: `rgba(40,0,6,${(1 - sx) * 0.28})` }}></div>
      </div>
    </div>);
}

// Extruded 3D glyph icons. Each shape = silhouette (extruded) + face details.
const ICON3D = {
  tag: { s: [{ d: 'M3.5 4.5a1 1 0 011-1h7.6l8.4 8.4a1.4 1.4 0 010 2l-6.6 6.6a1.4 1.4 0 01-2 0L3.5 12.1z M9.75 8.25a1.5 1.5 0 10-3 0a1.5 1.5 0 103 0z' }] },
  sparkle: { s: [{ d: 'M11 3l2 5.6 5.6 2-5.6 2L11 18.2l-2-5.6-5.6-2 5.6-2z' }, { d: 'M18.2 14.8l.9 2.4 2.4.9-2.4.9-.9 2.4-.9-2.4-2.4-.9 2.4-.9z' }] },
  data: { s: [{ d: 'M4.5 6c0-1.7 3.4-3 7.5-3s7.5 1.3 7.5 3v12c0 1.7-3.4 3-7.5 3s-7.5-1.3-7.5-3z' }], det: ['M4.5 6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3', 'M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3'] },
  bolt: { s: [{ d: 'M13.6 2.5L5 13.6h6.1l-.9 7.9 8.8-11.4h-6.2z' }] },
  trend: { s: [{ d: 'M3.5 17.5l5.5-5.5 4 4 7.5-8', w: 3.4 }, { d: 'M15.2 7.6h5.4v5.4', w: 3.4 }] },
  coin: { s: [{ d: 'M20.5 12a8.5 8.5 0 10-17 0a8.5 8.5 0 1017 0z' }], det: ['M16.25 12a4.25 4.25 0 10-8.5 0a4.25 4.25 0 108.5 0z'] },
  search: { s: [{ d: 'M16.75 10.25a6.25 6.25 0 10-12.5 0a6.25 6.25 0 1012.5 0z', w: 3 }, { d: 'M15.25 15.25l5 5', w: 3.6 }] },
};
function Icon3D({ size, glyph, th = 0, red = 1 }) {
  const def = ICON3D[glyph] || ICON3D.coin;
  const c = Math.cos(th), s = Math.sin(th);
  const sx = Math.max(0.04, Math.abs(c));
  const L = 12, dx = (0.9 + 1.8 * s) * red, dy = 1.5 * red; // grey = flat 2D, depth grows as it lights
  const id = `i3d-${glyph}-${size}`;
  const top = hexMix('#A3A8AB', '#FF5252', red), bot = hexMix('#8C9397', '#D6001F', red);
  const rimNear = [hexMix('#B4B9BC', '#B8001E', red)], rimFar = [hexMix('#8F9498', '#7E0016', red)];
  const rgbMix = (a, b, k) => { const p = x => x.match(/\d+/g).map(Number); const A = p(a), B = p(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], k))).join(',')})`; };
  const groove = hexMix('#A9AEB1', '#A3001B', red);
  const shape = (sh, i, fill, extra = {}) => sh.w
    ? <path key={i} d={sh.d} fill="none" stroke={fill} strokeWidth={sh.w} strokeLinecap="round" strokeLinejoin="round" {...extra} />
    : <path key={i} d={sh.d} fill={fill} fillRule="evenodd" strokeLinejoin="round" {...extra} />;
  const layers = [];
  for (let l = L; l >= 1; l--) {
    const f = l / L;
    layers.push(<g key={l} transform={`translate(${dx * f} ${dy * f})`}>{def.s.map((sh, i) => shape(sh, i, rgbMix(rimFar[0], rimNear[0], 1 - f)))}</g>);
  }
  const shadow = `drop-shadow(0 ${Math.round(size * 0.1)}px ${Math.round(size * 0.14)}px rgba(${Math.round(lerp(15, 216, red))},${Math.round(lerp(15, 1, red))},${Math.round(lerp(16, 37, red))},${0.32 * red}))`;
  return (
    <div style={{ width: size, height: size, flexShrink: 0, transform: `scaleX(${sx})`, filter: shadow }}>
      <svg viewBox="0 0 24 24" width={size} height={size} style={{ display: 'block', overflow: 'visible' }}>
        <defs>
          <linearGradient id={`${id}-f`} x1="0" y1="0" x2="0.35" y2="1"><stop offset="0" stopColor={top} /><stop offset="1" stopColor={bot} /></linearGradient>
          <linearGradient id={`${id}-h`} x1="0" y1="0" x2="0.6" y2="1"><stop offset="0" stopColor="#FFFFFF" stopOpacity="0.6" /><stop offset="0.45" stopColor="#FFFFFF" stopOpacity="0" /></linearGradient>
        </defs>
        {layers}
        {def.s.map((sh, i) => shape(sh, 'f' + i, `url(#${id}-f)`))}
        <g opacity={red}>{def.s.map((sh, i) => shape(sh, 'h' + i, `url(#${id}-h)`))}</g>
        {def.s.map((sh, i) => sh.w ? null : <path key={'e' + i} d={sh.d} fill="none" fillRule="evenodd" opacity={red} stroke="rgba(255,255,255,0.55)" strokeWidth="0.45" strokeLinejoin="round" />)}
        {(def.det || []).map((d, i) => (
          <g key={'d' + i}>
            <path d={d} fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="0.7" strokeLinecap="round" transform="translate(0 0.55)" />
            <path d={d} fill="none" stroke={groove} strokeWidth="1" strokeLinecap="round" />
          </g>))}
      </svg>
    </div>);
}

// 2D stroke icons that draw on (k 0→1); sub-paths start in sequence.
const STROKE_ICONS = {
  sparkle: ['M11 3.5l1.8 5.2 5.2 1.8-5.2 1.8L11 17.5l-1.8-5.2L4 10.5l5.2-1.8z', 'M18 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z'],
  data: ['M4.5 6c0-1.7 3.4-3 7.5-3s7.5 1.3 7.5 3-3.4 3-7.5 3-7.5-1.3-7.5-3z', 'M4.5 6v12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V6', 'M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3'],
  bolt: ['M13.25 2.75L5.5 13.25h5.75l-.75 8 7.75-10.5h-5.75z'],
  trend: ['M3.5 17l5.5-5.5 4 4 7.5-8', 'M15.5 7.5h5v5'],
  coin: ['M20.5 12a8.5 8.5 0 10-17 0a8.5 8.5 0 1017 0z', 'M16.25 12a4.25 4.25 0 10-8.5 0a4.25 4.25 0 108.5 0z'],
  tag: ['M3.5 4.5a1 1 0 011-1h7.6l8.4 8.4a1.4 1.4 0 010 2l-6.6 6.6a1.4 1.4 0 01-2 0L3.5 12.1z', 'M9.75 8.25a1.5 1.5 0 10-3 0a1.5 1.5 0 103 0z'],
  search: ['M16.75 10.25a6.25 6.25 0 10-12.5 0a6.25 6.25 0 1012.5 0z', 'M15.25 15.25l5 5'],
  send: ['M20.5 3.5L3.5 10.2l7 3.3 3.3 7z', 'M20.5 3.5l-10 10'],
  user: ['M15.75 8a3.75 3.75 0 10-7.5 0a3.75 3.75 0 107.5 0z', 'M4.75 20a7.25 7.25 0 0114.5 0'],
  infinity: ['M12 12c-2-2.7-3.6-4-5.5-4a4 4 0 000 8c1.9 0 3.5-1.3 5.5-4zm0 0c2 2.7 3.6 4 5.5 4a4 4 0 000-8c-1.9 0-3.5 1.3-5.5 4z'],
  bell: ['M6 16.5V11a6 6 0 0112 0v5.5l1.5 1.5h-15z', 'M10 20.5a2 2 0 004 0'],
  shield: ['M12 3l7 2.8v5.4c0 4.4-3 8.2-7 9.8-4-1.6-7-5.4-7-9.8V5.8z', 'M9 12l2.2 2.2L15.5 10'],
  envelope: ['M3.5 6.5h17v11h-17z', 'M3.5 7l8.5 6 8.5-6'],
  users: ['M8.5 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z', 'M2.5 19.5c0-3.3 2.7-5.5 6-5.5c3.3 0 6 2.2 6 5.5', 'M15.5 4.3a3.5 3.5 0 0 1 0 6.4', 'M17.5 14.3c2.3.6 4 2.5 4 5.2'],
  check: ['M5 12.5l4.5 4.5L19 7.5'],
  eyeOff: ['M3.5 3.5l17 17', 'M10.6 5.1c.5-.1.9-.1 1.4-.1c5 0 8.5 4.5 9.5 7c-.4 1-1.2 2.3-2.4 3.5', 'M6.6 6.6C4.5 8 3.1 10.1 2.5 12c1 2.5 4.5 7 9.5 7c1.9 0 3.6-.6 5-1.5', 'M9.9 9.9a3 3 0 0 0 4.2 4.2'],
  globe: ['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z', 'M3 12h18', 'M12 3c2.5 2.6 3.8 5.6 3.8 9c0 3.4-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9c0-3.4 1.3-6.4 3.8-9z'],
  mailBounce: ['M20.5 11V6.5h-17v11H12', 'M3.5 7l8.5 6 8.5-6', 'M21 18.5h-5.5', 'M17.5 16l-2.5 2.5 2.5 2.5'],
  checkCircle: ['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z', 'M8 12.3l2.8 2.8L16 9.8'],
  inboxTray: ['M3.5 13.5l2.5-8h12l2.5 8v5h-17z', 'M3.5 13.5h5l1.5 2.5h4l1.5-2.5h5'],
  factory: ['M2.5 20.5h19', 'M4 20.5V11l5 3.2V11l5 3.2V4.5h5.5v16', 'M7.5 17.5h2M12 17.5h2'],
  store: ['M4 9.5l1.5-5h13L20 9.5', 'M4 9.5a2.67 2.67 0 005.33 0a2.67 2.67 0 005.34 0a2.67 2.67 0 005.33 0', 'M5.5 12v8.5h13V12', 'M10 20.5v-5h4v5'],
  calendar: ['M5 5.5h14a1.5 1.5 0 011.5 1.5v12a1.5 1.5 0 01-1.5 1.5H5A1.5 1.5 0 013.5 19V7A1.5 1.5 0 015 5.5z', 'M3.5 10h17', 'M8 3.5v4M16 3.5v4'],
  doc: ['M7 2.75h6.5L19 8.25V20a1.25 1.25 0 01-1.25 1.25H7A1.25 1.25 0 015.75 20V4A1.25 1.25 0 017 2.75z', 'M13.25 2.75v5.5H19', 'M9 12.5h6M9 16.5h4'],
  'search-x': ['M16.75 10.25a6.25 6.25 0 10-12.5 0a6.25 6.25 0 1012.5 0z', 'M15.25 15.25l5 5', 'M8.25 8.25l4 4', 'M12.25 8.25l-4 4'],
  flame: ['M12 21c-3.6 0-6-2.4-6-5.6 0-3.4 2.6-5 3.4-8.4 2 1.4 3 3.2 3 5 1-.6 1.6-1.6 1.8-2.8 2 1.6 3.8 3.8 3.8 6.2 0 3.2-2.4 5.6-6 5.6z'],
  clock: ['M20.5 12a8.5 8.5 0 10-17 0a8.5 8.5 0 1017 0z', 'M12 7.5V12l3 2'],
  ban: ['M20.5 12a8.5 8.5 0 10-17 0a8.5 8.5 0 1017 0z', 'M6 6l12 12'],
  dollar: ['M20.5 12a8.5 8.5 0 10-17 0a8.5 8.5 0 1017 0z', 'M14.75 9.4c-.4-1.05-1.5-1.8-2.75-1.8-1.6 0-2.75.9-2.75 2.1 0 2.9 5.5 1.6 5.5 4.6 0 1.2-1.15 2.1-2.75 2.1-1.3 0-2.4-.7-2.8-1.85', 'M12 5.9v1.7M12 16.5v1.6'],
  phone: ['M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a1 1 0 01-1 1A16 16 0 014 5a1 1 0 011-1z'],
  email: ['M6 4.5h12a3.5 3.5 0 013.5 3.5v8a3.5 3.5 0 01-3.5 3.5H6A3.5 3.5 0 012.5 16V8A3.5 3.5 0 016 4.5z', 'M6.5 9l5.5 3.8L17.5 9'],
  // Added December 2026 (UpLead episode)
  download: ['M12 4v11', 'M7 10.5l5 5 5-5', 'M5 20h14'],
  receipt: ['M6 3.5H18V20.5L16 19L14 20.5L12 19L10 20.5L8 19L6 20.5Z', 'M9 8h6M9 11.5h6M9 15h3.5'],
  close: ['M6.5 6.5l11 11', 'M17.5 6.5l-11 11'],
  filter: ['M4 5h16l-6.2 7.4V18l-3.6 2v-7.6z'],
  list: ['M9 6.5h11M9 12h11M9 17.5h11', 'M4.5 6.5h.01M4.5 12h.01M4.5 17.5h.01'],
  plus: ['M12 5v14', 'M5 12h14'],
  lock: ['M7 11h10a1.5 1.5 0 011.5 1.5v6A1.5 1.5 0 0117 20H7a1.5 1.5 0 01-1.5-1.5v-6A1.5 1.5 0 017 11z', 'M8.5 11V8a3.5 3.5 0 017 0v3'],
  undo: ['M9 14.5L4 9.5l5-5', 'M4 9.5h10.5a5.5 5.5 0 010 11H11'],
  sequence: ['M5 3h4a2 2 0 012 2v4a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2z', 'M7 11v4a2 2 0 002 2h4', 'M15 13h4a2 2 0 012 2v4a2 2 0 01-2 2h-4a2 2 0 01-2-2v-4a2 2 0 012-2z'],
};
function StrokeIcon({ size, glyph, k = 1, color = '#FF0000', width = 1.75 }) {
  const paths = STROKE_ICONS[glyph] || STROKE_ICONS.coin, n = paths.length, lag = 0.35;
  return (
    <div style={{ width: size, height: size, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg viewBox="0 0 24 24" width={Math.round(size * 0.82)} height={Math.round(size * 0.82)} style={{ display: 'block', overflow: 'visible' }}>
        {paths.map((d, i) => {
          const ki = clamp01((k * (1 + lag * (n - 1)) - i * lag));
          return <path key={i} d={d} pathLength={1} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1 1" strokeDashoffset={1 - ki} opacity={ki > 0.001 ? 1 : 0} />;
        })}
      </svg>
    </div>);
}

// Two-layer soft tile. lit 0→1 crossfades grey/stroke → tint/fill.
function Tile({ size = 120, tint, glyph, lit = 0, ink = false }) {
  const pad = Math.round(size * 0.075), r = Math.round(size * 0.283), ir = r - pad, g = Math.round(size * 0.42);
  const layer = { position: 'absolute', inset: 0, borderRadius: ir, display: 'flex', alignItems: 'center', justifyContent: 'center' };
  if (ink) return (
    <div style={{ width: size, height: size, borderRadius: r, padding: pad, boxSizing: 'border-box', flexShrink: 0, background: ink === 'onwhite' ? PK.ink : 'rgba(255,255,255,0.08)' }}>
      <div style={{ position: 'relative', width: '100%', height: '100%' }}>
        <div style={{ ...layer, background: 'linear-gradient(180deg,#2E3133,#202223)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.1)' }}>
          <Glyph name={glyph} size={g} color="#E8EAEB" filled cut="#26292A" />
        </div>
      </div>
    </div>);
  return (
    <div style={{ width: size, height: size, borderRadius: r, padding: pad, boxSizing: 'border-box', flexShrink: 0, background: '#FFFFFF', boxShadow: PK.tileShadow }}>
      <div style={{ position: 'relative', width: '100%', height: '100%' }}>
        <div style={{ ...layer, background: `linear-gradient(180deg,${PK.tileA},${PK.tileB})`, boxShadow: 'inset 0 1px 0 #FFFFFF, inset 0 0 0 1px rgba(9,11,11,0.04)', opacity: 1 - lit }}>
          <Glyph name={glyph} size={g} color={PK.glyph} />
        </div>
        {tint && <div style={{ ...layer, background: `linear-gradient(180deg,${tint.a},${tint.b})`, boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.8), inset 0 0 0 1px rgba(9,11,11,0.04)', opacity: lit }}>
          <Glyph name={glyph} size={g} color={tint.g} filled cut={tint.a} />
        </div>}
      </div>
    </div>);
}

function MiniTile({ size = 34, tint, glyph }) {
  return (
    <div style={{ width: size, height: size, borderRadius: Math.round(size * 0.3), flexShrink: 0, background: `linear-gradient(180deg,${tint.a},${tint.b})`, boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.8), inset 0 0 0 1px rgba(9,11,11,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Glyph name={glyph} size={Math.round(size * 0.52)} color={tint.g} filled cut={tint.a} />
    </div>);
}

function Initials({ size = 56, text }) {
  return (
    <div style={{ width: size, height: size, borderRadius: 999, flexShrink: 0, background: `linear-gradient(180deg,${PK.find.a},${PK.find.b})`, color: PK.find.g, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: Math.round(size * 0.38), fontWeight: 500, letterSpacing: '-0.01em' }}>{text}</div>);
}

function Card({ radius = 32, shadow = PK.cardShadow, style, children }) {
  return <div style={{ background: '#FFFFFF', borderRadius: radius, boxShadow: shadow, position: 'relative', boxSizing: 'border-box', ...style }}>{children}</div>;
}

// Glass card: translucent white fill + thin white gradient stroke (masked ring).
function GlassCard({ radius = 32, fill = 0.78, tone = 'light', style, children }) {
  const rgb = tone === 'dark' ? '0,0,0' : '255,255,255';
  return (
    <div style={{ borderRadius: radius, position: 'relative', boxSizing: 'border-box', background: `linear-gradient(180deg, rgba(${rgb},${fill + 0.06}), rgba(${rgb},${fill - 0.06}))`, backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)', boxShadow: '0 1px 2px rgba(15,15,16,0.05), 0 24px 64px rgba(0,0,0,0.18)', ...style }}>
      <div style={{ position: 'absolute', inset: 0, borderRadius: radius, padding: 2, pointerEvents: 'none', background: 'linear-gradient(155deg, rgba(255,255,255,1) 0%, rgba(255,255,255,0.35) 38%, rgba(255,255,255,0.12) 62%, rgba(255,255,255,0.85) 100%)', WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)', WebkitMaskComposite: 'xor', mask: 'linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)' }}></div>
      {children}
    </div>);
}

function InkPill({ style, children }) {
  return (
    <div style={{ background: PK.ink, borderRadius: 44, padding: '22px 44px 22px 22px', display: 'flex', alignItems: 'center', gap: 28, color: '#FFFFFF', whiteSpace: 'nowrap', boxShadow: 'inset 0 0 0 1.5px rgba(255,255,255,0.08), 0 24px 64px rgba(0,0,0,0.35)', ...style }}>{children}</div>);
}

const Skel = ({ w, h = 18 }) => <div style={{ width: w, height: h, borderRadius: h / 2, background: PK.skel, flexShrink: 0 }}></div>;

function Dots({ size = 8, color = PK.t2 }) {
  const d = { width: size, height: size, borderRadius: 999, background: color };
  return <div style={{ display: 'flex', gap: size * 0.75 }}><span style={d}></span><span style={d}></span><span style={d}></span></div>;
}

// Rolling two-digit counter. value is continuous; fixed digit width = no jitter.
function Odometer({ value, size, color = PK.ink, weight = 300 }) {
  const dw = size * 0.6;
  const ones = ((value % 10) + 10) % 10;
  const tens = Math.floor(value / 10) + Math.max(0, (value % 10) - 9);
  const showT = clamp01(value - 9);
  const col = (pos, key, w, op) => (
    <div key={key} style={{ width: w, height: size, overflow: 'hidden', position: 'relative', opacity: op }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width: dw, transform: `translateY(${-pos * size}px)` }}>
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((d, i) => <div key={i} style={{ height: size, lineHeight: `${size}px`, textAlign: 'center' }}>{d}</div>)}
      </div>
    </div>);
  return (
    <div style={{ display: 'flex', fontSize: size, fontWeight: weight, color, fontVariantNumeric: 'tabular-nums', letterSpacing: '-0.03em' }}>
      {col(tens % 10, 't', dw * showT, showT)}
      {col(ones, 'o', dw, 1)}
    </div>);
}

// Preview-only backdrops. "Transparent" is what you export.
function Backdrop({ mode }) {
  if (mode === 'Checker') return <div style={{ position: 'absolute', inset: 0, backgroundColor: '#FFFFFF', backgroundImage: 'conic-gradient(#E6E7E8 25%, transparent 0 50%, #E6E7E8 0 75%, transparent 0)', backgroundSize: '48px 48px' }}></div>;
  if (mode === 'Footage') return <FootageBackdrop />;
  return null;
}

// Preview-only footage plate (real speaker frame). Inlined as a data URL so html-to-image captures it.
function FootageBackdrop() {
  const path = 'assets/footage-backdrop.png';
  const [src, setSrc] = React.useState(window.__dataUrls?.[path] || null);
  React.useEffect(() => {
    if (src) return;
    fetch(path).then(r => r.blob()).then(b => new Promise(res => { const fr = new FileReader(); fr.onload = () => res(fr.result); fr.readAsDataURL(b); }))
      .then(u => { (window.__dataUrls = window.__dataUrls || {})[path] = u; setSrc(u); }).catch(() => {});
  }, []);
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#1B1F2E' }}>
      {src && <img src={src} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />}
    </div>);
}

function Frame({ backdrop, label, push = 1, children }) {
  return (
    <div data-screen-label={label} style={{ position: 'absolute', inset: 0, fontFamily: PK.font, color: PK.ink, WebkitFontSmoothing: 'antialiased' }}>
      <Backdrop mode={backdrop} />
      <div style={{ position: 'absolute', inset: 0, transform: `scale(${push})`, transformOrigin: '50% 50%' }}>{children}</div>
    </div>);
}

// White connector line that draws on (k 0→1).
function Line({ d, k, width = 6, color = '#FFFFFF' }) {
  return <path d={d} pathLength={1} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1 1" strokeDashoffset={1 - k} opacity={k > 0.001 ? 1 : 0} />;
}

// ── Transparent PNG-sequence renderer ──────────────────────────────────────────────
// Seeks the stage frame by frame, rasterises the self-describing svg with its
// alpha channel intact, and packs the PNGs into a store-only zip.
const CRC_TABLE = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
function crc32(u8) { let c = 0xFFFFFFFF; for (let i = 0; i < u8.length; i++) c = CRC_TABLE[(c ^ u8[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
function zipStore(files) {
  const parts = [], central = []; let offset = 0;
  const enc = new TextEncoder();
  for (const f of files) {
    const name = enc.encode(f.name), crc = crc32(f.data), size = f.data.length;
    const lh = new DataView(new ArrayBuffer(30));
    lh.setUint32(0, 0x04034b50, true); lh.setUint16(4, 20, true); lh.setUint16(8, 0, true);
    lh.setUint32(14, crc, true); lh.setUint32(18, size, true); lh.setUint32(22, size, true); lh.setUint16(26, name.length, true);
    parts.push(lh.buffer, name, f.data);
    const ch = new DataView(new ArrayBuffer(46));
    ch.setUint32(0, 0x02014b50, true); ch.setUint16(4, 20, true); ch.setUint16(6, 20, true);
    ch.setUint32(16, crc, true); ch.setUint32(20, size, true); ch.setUint32(24, size, true); ch.setUint16(28, name.length, true); ch.setUint32(42, offset, true);
    central.push(ch.buffer, name);
    offset += 30 + name.length + size;
  }
  const cdSize = central.reduce((s, p) => s + (p.byteLength ?? p.length), 0);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true); end.setUint16(8, files.length, true); end.setUint16(10, files.length, true);
  end.setUint32(12, cdSize, true); end.setUint32(16, offset, true);
  return new Blob([...parts, ...central, end.buffer], { type: 'application/zip' });
}
function stageSvg() { return document.querySelector('[data-om-exportable-video-with-duration-secs]'); }
function seekStage(t) { stageSvg().dispatchEvent(new CustomEvent('data-om-seek-to-time-frame', { detail: { time: t, sync: true } })); }
async function rasterFrame(scale) {
  const svg = stageSvg(), W = +svg.getAttribute('width'), H = +svg.getAttribute('height');
  const clone = svg.cloneNode(true);
  clone.removeAttribute('style');
  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  clone.setAttribute('width', W * scale); clone.setAttribute('height', H * scale);
  clone.setAttribute('viewBox', `0 0 ${W} ${H}`);
  const fo = clone.querySelector('foreignObject'); fo.setAttribute('width', W); fo.setAttribute('height', H);
  const url = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(clone));
  const img = new Image(); img.decoding = 'sync';
  await new Promise((res, rej) => { img.onload = res; img.onerror = rej; img.src = url; });
  const c = document.createElement('canvas'); c.width = W * scale; c.height = H * scale;
  const ctx = c.getContext('2d'); ctx.clearRect(0, 0, c.width, c.height); ctx.drawImage(img, 0, 0, c.width, c.height);
  return c;
}
async function renderPngSequence({ fps = 60, scale = 1, name = 'animation', onProgress = () => {} }) {
  const svg = stageSvg();
  for (let i = 0; i < 100 && svg.getAttribute('data-om-fonts-inlined') !== 'true'; i++) await new Promise(r => setTimeout(r, 100));
  await document.fonts.ready;
  const dur = +svg.getAttribute('data-om-exportable-video-with-duration-secs');
  const n = Math.round(dur * fps), files = [];
  for (let f = 0; f < n; f++) {
    seekStage(f / fps);
    await new Promise(r => requestAnimationFrame(r));
    const c = await rasterFrame(scale);
    const blob = await new Promise(r => c.toBlob(r, 'image/png'));
    files.push({ name: `${name}/${name}_${String(f).padStart(5, '0')}.png`, data: new Uint8Array(await blob.arrayBuffer()) });
    onProgress(f + 1, n);
  }
  seekStage(0);
  const zip = zipStore(files);
  const a = document.createElement('a');
  a.href = URL.createObjectURL(zip); a.download = `${name}.zip`;
  document.body.appendChild(a); a.click(); a.remove();
  window.__lastRenderZip = zip;
  return { frames: n, bytes: zip.size };
}

// Shared content + word cues for the "three things" set.
const THREE_ITEMS = [
  { label: 'Pricing', glyph: 'tag', tint: PK.email },
  { label: 'Data quality', glyph: 'data', tint: PK.phone },
  { label: 'Contract', glyph: 'doc', tint: PK.find },
];
const THREE_CUES = (A, B) => ({ three: A + 1.6, things: A + 2.3, spending: A + 4.0, seamless: A + 5.2, items: [B + 0.2, B + 0.95, B + 1.9] });

// Skeleton bar that crossfades into a label (k 0→1).
function LabelSwap({ k, text, size, skelW, align = 'left', weight = 500, color = PK.ink }) {
  const center = align === 'center';
  return (
    <div style={{ position: 'relative', height: Math.round(size * 1.2), display: 'flex', alignItems: 'center', justifyContent: center ? 'center' : 'flex-start' }}>
      <div style={{ position: 'absolute', top: '50%', left: center ? '50%' : 0, transform: `translate(${center ? '-50%' : '0'}, -50%)`, opacity: 1 - k }}><Skel w={skelW} h={Math.round(size * 0.42)} /></div>
      <span style={{ fontSize: size, fontWeight: weight, letterSpacing: '-0.02em', lineHeight: 1.2, whiteSpace: 'nowrap', color, opacity: k, transform: `translateY(${(1 - k) * 10}px)` }}>{text}</span>
    </div>);
}

function makeSampleApp(Piece, fileBase = 'animation', opts = {}) {
  const layouts = opts.layouts;
  return function SampleApp() {
    const [t, setTweak] = useTweaks(window.TWEAK_DEFAULTS || { motionEditor: true, backdrop: 'Transparent' });
    const [status, setStatus] = React.useState('');
    const layout = layouts ? (layouts.includes(t.layout) ? t.layout : layouts[0]) : undefined;
    const slug = layout ? '_' + layout.toLowerCase().replace(/[^a-z0-9]+/g, '-') : '';
    const [fmt, setFmt] = React.useState('1080p');
    const [fps, setFps] = React.useState('60');
    const render = async () => {
      if (status.startsWith('Rendering')) return;
      setTweak('backdrop', 'Transparent');
      await new Promise(r => setTimeout(r, 100));
      const scale = fmt === '4K' ? 2 : 1;
      const name = `${fileBase}${slug}_${fmt}_${fps}fps_alpha`;
      try {
        const r = await renderPngSequence({ fps: +fps, scale, name, onProgress: (i, n) => setStatus(`Rendering frame ${i} / ${n}`) });
        setStatus(`Done — ${r.frames} frames, ${(r.bytes / 1048576).toFixed(1)} MB`);
      } catch (e) { setStatus('Render failed: ' + (e && e.message || e)); }
    };
    window.__renderPngSequence = (o) => renderPngSequence({ name: fileBase + slug, ...o });
    return (
      <React.Fragment>
        <CompositionStage width={1920} height={1080} bg="transparent" scenes={window.OM_SCENES} playback={window.OM_PLAYBACK}>
          <Piece backdrop={t.backdrop} layout={layout} glass={opts.glass ? (t.glass ?? (opts.glassDefault ?? 78)) / 100 : undefined} variant={opts.variant ? (opts.variant.options.includes(t[opts.variant.key]) ? t[opts.variant.key] : opts.variant.options[0]) : undefined} tweaks={t} />
        </CompositionStage>
        <TweaksPanel>
          {layouts && <TweakSection label="Version" />}
          {layouts && <TweakRadio label="Layout" value={layout} options={layouts} onChange={v => setTweak('layout', v)} />}
          {opts.variant && <TweakSelect label={opts.variant.label} value={opts.variant.options.includes(t[opts.variant.key]) ? t[opts.variant.key] : opts.variant.options[0]} options={opts.variant.options} onChange={v => setTweak(opts.variant.key, v)} />}
          {opts.controls && opts.controls(t, setTweak)}
          {opts.glass && <TweakSection label="Glass" />}
          {opts.glass && <TweakSlider label="Fill opacity" value={t.glass ?? (opts.glassDefault ?? 78)} min={opts.glassMin ?? 40} max={100} step={2} unit="%" onChange={v => setTweak('glass', v)} />}
          <TweakSection label="Preview" />
          <TweakRadio label="Backdrop" value={t.backdrop} options={['Transparent', 'Checker', 'Footage']} onChange={v => setTweak('backdrop', v)} />
          <TweakToggle label="Motion editor" value={t.motionEditor} onChange={v => setTweak('motionEditor', v)} />
          <TweakSection label="Export · transparent PNG sequence" />
          <TweakRadio label="Resolution" value={fmt} options={['1080p', '4K']} onChange={setFmt} />
          <TweakRadio label="Frame rate" value={fps} options={['30', '60']} onChange={setFps} />
          <TweakButton label="Render & download .zip" onClick={render} />
          {status && <div style={{ fontSize: 11, lineHeight: 1.4, opacity: 0.75, padding: '2px 2px 0' }}>{status}</div>}
        </TweaksPanel>
      </React.Fragment>);
  };
}

Object.assign(window, { PK, EASE_SHARP, EASE_OUT, EASE_IN, EASE_INOUT, clamp01, prog, lerp, MOTION, Glyph, Tile, MiniTile, Initials, Card, InkPill, Skel, Dots, Odometer, GlassCard, Coin3D, Icon3D, StrokeIcon, hexMix, Backdrop, Frame, Line, THREE_ITEMS, THREE_CUES, LabelSwap, rasterFrame, renderPngSequence, makeSampleApp });
