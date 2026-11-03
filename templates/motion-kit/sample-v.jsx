// Sample V — centered lower third: who should look elsewhere (counterpart to Sample U).
// Clear glass (~25% fill) + white type. Bar grows from the centre per criterion;
// "Better options" box (no connector — added in edit) holds four blurred mystery logos with "?" overlays.
const V_ITEMS = [
  { cue: 'Team of two', glyph: 'users', label: 'Team of 2' },
  { cue: 'Outside the US', glyph: 'globe', label: 'Outside the US' },
  { cue: 'Bounce rate', glyph: 'mailBounce', label: 'Optimising for bounce rate' },
];
const V_GAP = 40, V_EST = [220, 290, 470];
const V_INK = '#FFFFFF';
// Fake logos: a colour tile with a few soft shapes, blurred, then a crisp "?" on top
const V_LOGOS = [
  { bg: '#A9C3FA', shapes: [{ l: 10, t: 9, w: 22, h: 22, r: 999, c: 'rgba(255,255,255,0.9)' }, { l: 26, t: 30, w: 22, h: 14, r: 4, c: 'rgba(60,90,170,0.35)' }] },
  { bg: '#F9C9A0', shapes: [{ l: 8, t: 26, w: 40, h: 10, r: 5, c: 'rgba(255,255,255,0.85)' }, { l: 30, t: 8, w: 16, h: 16, r: 999, c: 'rgba(200,110,50,0.35)' }] },
  { bg: '#CDB8FA', shapes: [{ l: 14, t: 12, w: 28, h: 28, r: 8, c: 'rgba(255,255,255,0.8)' }, { l: 22, t: 20, w: 12, h: 12, r: 999, c: 'rgba(120,80,200,0.35)' }] },
  { bg: '#9FE1D6', shapes: [{ l: 9, t: 10, w: 14, h: 34, r: 7, c: 'rgba(255,255,255,0.85)' }, { l: 28, t: 18, w: 20, h: 20, r: 999, c: 'rgba(30,140,120,0.35)' }] },
];

function MysteryLogo({ T, at, spec, size = 56 }) {
  const q = MOTION.ease(T, at + 0.18, 0.4);
  return (
    <div style={{ position: 'relative', width: size, height: size, borderRadius: size * 0.28, overflow: 'hidden', flexShrink: 0, background: spec.bg, boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.28)', ...MOTION.rise(T, at, 14) }}>
      <div style={{ position: 'absolute', inset: 0, filter: 'blur(5px)', transform: 'scale(1.2)' }}>
        {spec.shapes.map((p, i) => <div key={i} style={{ position: 'absolute', left: p.l, top: p.t, width: p.w, height: p.h, borderRadius: p.r, background: p.c }}></div>)}
      </div>
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(255,255,255,0.12)' }}></div>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: size * 0.78, fontWeight: 600, color: '#FFFFFF', lineHeight: 1, opacity: q, transform: `scale(${0.6 + 0.4 * q})` }}>?</div>
    </div>);
}

function BetterOptionsSlot({ T, at, size = 56, font = 32 }) {
  return (
    <React.Fragment>
      <span style={{ fontSize: font, fontWeight: 500, letterSpacing: '-0.015em', whiteSpace: 'nowrap', color: V_INK, ...MOTION.rise(T, at + 0.04, 40) }}>Better options</span>
      <div style={{ display: 'flex', gap: 12, marginLeft: 8 }}>
        {V_LOGOS.map((spec, i) => <MysteryLogo key={i} T={T} at={at + 0.12 + i * 0.07} spec={spec} size={size} />)}
      </div>
    </React.Fragment>);
}

function CriterionSlotV({ T, at, it, icon = 56, font = 32 }) {
  return (
    <React.Fragment>
      <div style={MOTION.rise(T, at + 0.04, 40)}><StrokeIcon size={icon} glyph={it.glyph} color={V_INK} width={1.3} k={MOTION.ease(T, at + 0.08, 1.0, EASE_INOUT)} /></div>
      <span style={{ fontSize: font, fontWeight: 500, letterSpacing: '-0.015em', whiteSpace: 'nowrap', color: V_INK, ...MOTION.rise(T, at + 0.12, 40) }}>{it.label}</span>
    </React.Fragment>);
}

function PieceV({ backdrop, glass = 0.25, variant, position }) {
  position = position || variant || 'Above';
  const { T, CUES, time } = useComposition();
  const ats = [...V_ITEMS.map(it => CUES[it.cue]), CUES['Better options']];
  const IN = ats[0] + 0.1, OUT = ats[3] + 3;

  const refs = React.useRef([]);
  const boxRef = React.useRef(null);
  const [widths, setWidths] = React.useState(V_EST);
  const [boxW, setBoxW] = React.useState(560);
  React.useLayoutEffect(() => {
    const measure = () => {
      const w = refs.current.slice(0, 3).map((el, i) => el ? el.scrollWidth : V_EST[i]);
      if (w.some((v, i) => Math.abs(v - widths[i]) > 0.5)) setWidths(w);
      const b = boxRef.current ? boxRef.current.offsetWidth : boxW;
      if (Math.abs(b - boxW) > 0.5) setBoxW(b);
    };
    measure(); document.fonts?.ready.then(measure);
  });

  const H = 128, PADX = 36, SIDE_GAP = 48, ABOVE_GAP = 40, BH = 108;
  const slotK = i => i === 0 ? 1 : MOTION.ease(T, ats[i] + 0.1, 0.6);
  const slot = (i, content) => {
    const k = slotK(i), at = ats[i] + 0.1 + (i === 0 ? 0 : 0.15);
    return (
      <div key={i} style={{ width: (widths[i] + (i === 0 ? 0 : V_GAP)) * k, height: H, overflow: 'hidden', flexShrink: 0, position: 'relative' }}>
        <div ref={el => (refs.current[i] = el)} style={{ position: 'absolute', left: i === 0 ? 0 : V_GAP, top: 0, height: H, display: 'flex', alignItems: 'center', gap: 16, whiteSpace: 'nowrap' }}>
          {i > 0 && <div style={{ position: 'absolute', left: -V_GAP / 2, top: (H - 52) / 2, width: 1, height: 52, background: 'rgba(255,255,255,0.28)', opacity: k }}></div>}
          {content(at)}
        </div>
      </div>);
  };
  const sAt = ats[3] + 0.1, boxAt = sAt + (position === 'Beside' ? 0.3 : 0);
  const grow = position === 'Beside' ? MOTION.ease(T, sAt, 0.6) : 0;

  const box = (h) => (
    <GlassCard tone="dark" radius={h === H ? 32 : 30} fill={glass} style={{ height: h, padding: `0 ${PADX}px`, display: 'flex', alignItems: 'center', gap: 16, whiteSpace: 'nowrap' }}>
      <BetterOptionsSlot T={T} at={boxAt} />
    </GlassCard>);

  return (
    <Frame backdrop={backdrop} label={`V · ${position} · ${Math.floor(time)}s`}>
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 90, display: 'flex', justifyContent: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div style={{ flexShrink: 0, ...MOTION.enter(T, IN, OUT) }}>
            <GlassCard tone="dark" radius={32} fill={glass} style={{ height: H, padding: `0 ${PADX}px`, display: 'flex', alignItems: 'center' }}>
              {V_ITEMS.map((it, i) => slot(i, at => <CriterionSlotV T={T} at={at} it={it} />))}
            </GlassCard>
          </div>
          {position === 'Beside' && (
            <div style={{ position: 'relative', width: (SIDE_GAP + boxW) * grow, height: H, flexShrink: 0 }}>
              <div ref={boxRef} style={{ position: 'absolute', left: SIDE_GAP, top: 0, ...MOTION.enter(T, boxAt, OUT) }}>{box(H)}</div>
            </div>)}
        </div>
      </div>
      {position === 'Above' && (
        <div ref={boxRef} style={{ position: 'absolute', left: 960 - boxW / 2, top: 1080 - 90 - H - ABOVE_GAP - BH, ...MOTION.enter(T, boxAt, OUT) }}>{box(BH)}</div>)}
    </Frame>);
}

window.SampleVApp = makeSampleApp(PieceV, 'prospeo_better-options', { glass: true, glassDefault: 25, glassMin: 10, variant: { key: 'position', label: 'Better options box', options: ['Above', 'Beside'] } });
