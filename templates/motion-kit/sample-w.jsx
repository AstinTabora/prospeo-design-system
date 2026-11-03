// Sample W — segment title cards. Red/black gradient plate (matches the current title screen) + black glass.
// Three layouts: Glass tile · Chapter rail · Number split. Words reveal through a mask (no opacity fade).
const W_SEGS = [
  { n: 1, label: 'Pricing', glyph: 'tag' },
  { n: 2, label: 'Data quality', glyph: 'data' },
  { n: 3, label: 'Contract', glyph: 'doc' },
];
const W_SEG_OPTS = W_SEGS.map(s => `${s.n} · ${s.label}`);
const W_GRAIN = "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

function TitlePlate({ T }) {
  const d = Math.sin(T * 0.5) * 40, e = Math.cos(T * 0.4) * 30;
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#070707', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: -520 + d, top: -560 + e, width: 1300, height: 1300, borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(210,0,0,0.95), rgba(150,0,0,0.45) 45%, rgba(80,0,0,0) 100%)' }}></div>
      <div style={{ position: 'absolute', right: -560 - d, bottom: -620 - e, width: 1400, height: 1400, borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(190,0,0,0.85), rgba(120,0,0,0.4) 45%, rgba(60,0,0,0) 100%)' }}></div>
      <div style={{ position: 'absolute', left: 260, top: 160 + e, width: 1500, height: 900, borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(70,0,4,0.75), rgba(40,0,2,0) 100%)', transform: 'rotate(-18deg)' }}></div>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: W_GRAIN, opacity: 0.07, mixBlendMode: 'overlay' }}></div>
    </div>);
}

// Word-by-word mask reveal; each word slides up from behind its own clip.
function MaskWords({ T, at, text, size, weight, track, upper, color = '#FFFFFF', step = 0.09, out }) {
  const words = text.split(' ');
  const x = out == null ? 0 : EASE_SHARP(prog(T, out, 0.4));
  return (
    <div style={{ display: 'flex', gap: size * 0.26, justifyContent: 'center', fontSize: size, fontWeight: weight, letterSpacing: track, lineHeight: 1, color, textTransform: upper ? 'uppercase' : 'none', whiteSpace: 'nowrap' }}>
      {words.map((w, i) => {
        const k = MOTION.ease(T, at + i * step, 0.7);
        const xo = out == null ? 0 : EASE_SHARP(prog(T, out + i * 0.04, 0.4));
        return (
          <span key={i} style={{ display: 'block', overflow: 'hidden', padding: `${size * 0.1}px 0 ${size * 0.14}px`, margin: `-${size * 0.1}px 0 -${size * 0.14}px` }}>
            <span style={{ display: 'block', transform: `translateY(${(1 - k) * 110 - xo * 110}%)` }}>{w}</span>
          </span>);
      })}
    </div>);
}

function PieceW({ backdrop, layout, glass = 0.25, tweaks = {} }) {
  const { T, CUES, time } = useComposition();
  const seg = W_SEGS[Math.max(0, W_SEG_OPTS.indexOf(tweaks.segment))] || W_SEGS[0];
  const upper = (tweaks.titleCase ?? 'Upper') === 'Upper';
  const plate = (tweaks.plate ?? 'Gradient') === 'Gradient';
  const A = CUES['Enter'], B = CUES['Title'], OUT = CUES['Exit'];
  const tw = upper ? { weight: 600, track: '-0.01em' } : { weight: 500, track: '-0.03em' };
  const exitK = EASE_SHARP(prog(T, OUT, 0.45));
  const exit = { opacity: 1 - exitK, transform: `translateY(${exitK * 12}px)` };

  const splitRef = React.useRef(null);
  const [splitW, setSplitW] = React.useState(1240);
  React.useLayoutEffect(() => {
    const m = () => { const el = splitRef.current; if (!el) return; const w = Math.ceil(300 + 1.5 + el.scrollWidth); if (Math.abs(w - splitW) > 0.5) setSplitW(w); };
    m(); document.fonts?.ready.then(m);
  });
  let body = null;
  if (layout === 'Chapter rail') {
    const PW = 340, PH = 88, GAP = 12, P = 12;
    const railW = P * 2 + PW * 3 + GAP * 2;
    const idx = seg.n - 1, from = idx - 1;
    const slide = MOTION.ease(T, A + 0.45, 0.75);
    const pos = idx === 0 ? 0 : lerp(from, idx, slide);
    const hiOp = idx === 0 ? MOTION.ease(T, A + 0.45, 0.4) : 1;
    const hiS = idx === 0 ? 0.9 + 0.1 * hiOp : 1;
    body = (
      <div style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 72, ...exit }}>
        <MaskWords T={T} at={B - 0.35} text={seg.label} size={150} weight={tw.weight} track={tw.track} upper={upper} />
        <div style={MOTION.rise(T, A + 0.05, 40)}>
          <GlassCard tone="dark" fill={glass} radius={(PH + P * 2) / 2} style={{ width: railW, height: PH + P * 2, padding: P }}>
            <div style={{ position: 'absolute', left: P + pos * (PW + GAP), top: P, width: PW, height: PH, borderRadius: PH / 2, background: '#FFFFFF', opacity: hiOp, transform: `scale(${hiS})`, boxShadow: '0 10px 30px rgba(0,0,0,0.25)' }}></div>
            <div style={{ position: 'relative', display: 'flex', gap: GAP }}>
              {W_SEGS.map((s, i) => {
                const lit = clamp01(1 - Math.abs(pos - i)) * hiOp;
                const past = i < idx ? 1 : 0;
                const col = hexMix('#FFFFFF', '#0F0F10', lit);
                return (
                  <div key={i} style={{ width: PW, height: PH, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, opacity: 0.55 + 0.45 * Math.max(lit, past), ...MOTION.rise(T, A + 0.15 + i * 0.07, 24) }}>
                    <StrokeIcon size={40} glyph={s.glyph} color={col} width={1.4} k={i === idx ? MOTION.ease(T, A + 0.7, 0.9) : 1} />
                    <span style={{ fontSize: 34, fontWeight: 500, letterSpacing: '-0.02em', color: col, whiteSpace: 'nowrap' }}>{s.label}</span>
                  </div>);
              })}
            </div>
          </GlassCard>
        </div>
      </div>);
  } else if (layout === 'Number split') {
    const H = 300, grow = MOTION.ease(T, A + 0.1, 0.8), BW = splitW;
    const line = MOTION.ease(T, A + 0.55, 0.6);
    const numK = MOTION.ease(T, A + 0.45, 0.8);
    body = (
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', ...exit }}>
        <div style={{ width: lerp(H, BW, grow), height: H, ...MOTION.rise(T, A, 30, 0.5) }}>
          <GlassCard tone="dark" fill={glass} radius={56} style={{ width: '100%', height: '100%', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', left: 0, top: 0, width: BW, height: H, display: 'flex', alignItems: 'center', transform: `translateX(${(lerp(H, BW, grow) - BW) / 2}px)` }}>
              <div style={{ width: 300, height: H, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', flexShrink: 0 }}>
                <span style={{ fontSize: 230, fontWeight: 300, letterSpacing: '-0.04em', lineHeight: 1, color: '#FFFFFF', transform: `translateY(${(1 - numK) * 120}%)` }}>{seg.n}</span>
              </div>
              <div style={{ width: 1.5, height: 160 * line, background: 'rgba(255,255,255,0.4)', flexShrink: 0 }}></div>
              <div ref={splitRef} style={{ display: 'flex', alignItems: 'center', gap: 36, paddingLeft: 72, paddingRight: 88, flexShrink: 0 }}>
                <div style={MOTION.rise(T, A + 0.7, 30)}><StrokeIcon size={96} glyph={seg.glyph} color="#FFFFFF" width={1.1} k={MOTION.ease(T, A + 0.75, 1.0)} /></div>
                <MaskWords T={T} at={B - 0.3} text={seg.label} size={upper ? 104 : 112} weight={tw.weight} track={tw.track} upper={upper} />
              </div>
            </div>
          </GlassCard>
        </div>
      </div>);
  } else {
    const S = 220;
    body = (
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 64, ...exit }}>
        <div style={{ ...MOTION.rise(T, A + 0.05, 40), transform: `${MOTION.rise(T, A + 0.05, 40).transform} scale(${0.92 + 0.08 * MOTION.ease(T, A + 0.05, 0.65)})` }}>
          <GlassCard tone="dark" fill={glass} radius={64} style={{ width: S, height: S, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <StrokeIcon size={112} glyph={seg.glyph} color="#FFFFFF" width={1.1} k={MOTION.ease(T, A + 0.3, 1.1)} />
          </GlassCard>
        </div>
        <MaskWords T={T} at={B - 0.45} text={seg.label} size={150} weight={tw.weight} track={tw.track} upper={upper} />
      </div>);
  }

  return (
    <Frame backdrop={backdrop} label={`W · ${layout} · ${Math.floor(time)}s`}>
      {plate && <TitlePlate T={T} />}
      {body}
    </Frame>);
}

window.SampleWApp = makeSampleApp(PieceW, 'prospeo_segment-title', {
  layouts: ['Glass tile', 'Chapter rail', 'Number split'], glass: true, glassDefault: 25, glassMin: 10,
  controls: (t, set) => (
    <React.Fragment>
      <TweakSelect label="Segment" value={W_SEG_OPTS.includes(t.segment) ? t.segment : W_SEG_OPTS[0]} options={W_SEG_OPTS} onChange={v => set('segment', v)} />
      <TweakRadio label="Title case" value={t.titleCase ?? 'Upper'} options={['Upper', 'Sentence']} onChange={v => set('titleCase', v)} />
      <TweakRadio label="Plate" value={t.plate ?? 'Gradient'} options={['Gradient', 'None']} onChange={v => set('plate', v)} />
    </React.Fragment>),
});
