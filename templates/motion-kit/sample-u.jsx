// Sample U — centered lower third: who Seamless suits.
// Bar: one glass bar grows from the centre as each criterion is spoken.
// Chain: four separate glass boxes linked by connector lines; each line draws, then its box rises.
// Final slot in both: [Seamless logo] [Seamless AI] [check-circle].
function useDataUrlU(path) {
  const [src, setSrc] = React.useState(window.__dataUrls?.[path] || path);
  React.useEffect(() => {
    if (window.__dataUrls?.[path]) return;
    fetch(path).then(r => r.blob()).then(b => new Promise(res => { const fr = new FileReader(); fr.onload = () => res(fr.result); fr.readAsDataURL(b); }))
      .then(u => { (window.__dataUrls = window.__dataUrls || {})[path] = u; setSrc(u); }).catch(() => {});
  }, [path]);
  return src;
}

const U_ITEMS = [
  { cue: 'US team', glyph: 'users', label: 'US team of 5+' },
  { cue: 'Obscure companies', glyph: 'store', label: 'Niche & small companies' },
  { cue: 'Renewal date', glyph: 'calendar', label: 'Renewal date tracked' },
];
const U_GAP = 40, U_EST = [300, 400, 370, 330];
const U_GREEN = '#1FA855';

function SeamlessSlot({ T, at, logo, size = 56, font = 32 }) {
  return (
    <React.Fragment>
      <div style={{ width: size, height: size, borderRadius: size * 0.28, overflow: 'hidden', flexShrink: 0, background: '#FFFFFF', boxShadow: 'inset 0 0 0 1px rgba(9,11,11,0.06)', ...MOTION.rise(T, at + 0.04, 40) }}>
        <img src={logo} alt="Seamless AI" style={{ width: size, height: size, display: 'block', objectFit: 'cover' }} />
      </div>
      <span style={{ fontSize: font, fontWeight: 500, letterSpacing: '-0.015em', whiteSpace: 'nowrap', ...MOTION.rise(T, at + 0.1, 40) }}>Seamless AI</span>
      <div style={{ width: size * 0.8, height: size * 0.8, borderRadius: 999, background: '#077249', border: `${Math.round(size * 0.07)}px solid #FFFFFF`, boxSizing: 'border-box', boxShadow: '0 2px 4px rgba(15,15,16,0.10), 0 6px 16px rgba(15,15,16,0.16)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, ...MOTION.rise(T, at + 0.16, 40) }}>
        <StrokeIcon size={size * 0.46} glyph="check" color="#FFFFFF" width={3.2} k={MOTION.ease(T, at + 0.22, 0.8, EASE_INOUT)} />
      </div>
    </React.Fragment>);
}

function CriterionSlot({ T, at, it, icon = 56, font = 32 }) {
  return (
    <React.Fragment>
      <div style={MOTION.rise(T, at + 0.04, 40)}><StrokeIcon size={icon} glyph={it.glyph} color={PK.ink} width={1.3} k={MOTION.ease(T, at + 0.08, 1.0, EASE_INOUT)} /></div>
      <span style={{ fontSize: font, fontWeight: 500, letterSpacing: '-0.015em', whiteSpace: 'nowrap', ...MOTION.rise(T, at + 0.12, 40) }}>{it.label}</span>
    </React.Fragment>);
}

// ── Bar ── (three criteria share one glass bar; Seamless sits in its own box, linked by a dashed line)
function BarU({ T, ats, glass, logo, IN, OUT, tree = false }) {
  const refs = React.useRef([]);
  const boxRef = React.useRef(null);
  const [widths, setWidths] = React.useState(U_EST);
  const [boxW, setBoxW] = React.useState(330);
  React.useLayoutEffect(() => {
    const measure = () => {
      const w = refs.current.slice(0, 3).map((el, i) => el ? el.scrollWidth : U_EST[i]);
      if (w.some((v, i) => Math.abs(v - widths[i]) > 0.5)) setWidths(w);
      const b = boxRef.current ? boxRef.current.offsetWidth : boxW;
      if (Math.abs(b - boxW) > 0.5) setBoxW(b);
    };
    measure(); document.fonts?.ready.then(measure);
  });
  const H = 128, PADX = 36, LINK = 72;
  const slotK = i => i === 0 ? 1 : MOTION.ease(T, ats[i] + 0.1, 0.6);
  const slot = (i, content) => {
    const k = slotK(i), at = ats[i] + 0.1 + (i === 0 ? 0 : 0.15);
    return (
      <div key={i} style={{ width: (widths[i] + (i === 0 ? 0 : U_GAP)) * k, height: H, overflow: 'hidden', flexShrink: 0, position: 'relative' }}>
        <div ref={el => (refs.current[i] = el)} style={{ position: 'absolute', left: i === 0 ? 0 : U_GAP, top: 0, height: H, display: 'flex', alignItems: 'center', gap: 16, whiteSpace: 'nowrap' }}>
          {i > 0 && <div style={{ position: 'absolute', left: -U_GAP / 2, top: (H - 52) / 2, width: 1, height: 52, background: 'rgba(9,11,11,0.1)', opacity: k }}></div>}
          {content(at)}
        </div>
      </div>);
  };
  // Seamless group: reserved width grows so the whole row stays centred
  const sAt = ats[3] + 0.1;
  const grow = MOTION.ease(T, sAt, 0.6);
  const lineK = MOTION.ease(T, sAt + 0.1, 0.45);
  const boxAt = sAt + 0.4;
  const out = MOTION.ease(T, OUT, 0.25);

  // Tree: Seamless box centred above the bar; elbow connectors rise from each criterion into the box
  let treeLayer = null;
  if (tree) {
    const BW = PADX * 2 + widths[0] + widths[1] + widths[2] + U_GAP * 2, bl = 960 - BW / 2;
    const cx = [bl + PADX + widths[0] / 2, bl + PADX + widths[0] + U_GAP + widths[1] / 2, bl + PADX + widths[0] + widths[1] + U_GAP * 2 + widths[2] / 2];
    const barTop = 1080 - 90 - H, BH = 108, boxBottom = barTop - 72, boxTop = boxBottom - BH, midY = boxTop + BH / 2;
    const bxL = 960 - boxW / 2, bxR = 960 + boxW / 2, r = 18;
    const elbow = (x, dir) => `M${x} ${barTop} V${midY + r} Q${x} ${midY} ${x + dir * r} ${midY} H${dir > 0 ? bxL : bxR}`;
    const paths = [elbow(cx[0], 1), `M${Math.min(Math.max(cx[1], bxL + 40), bxR - 40)} ${barTop} V${boxBottom}`, elbow(cx[2], -1)];
    const lk = i => MOTION.ease(T, sAt + 0.05 + (i === 1 ? 0.08 : 0), 0.55);
    treeLayer = (
      <React.Fragment>
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none', opacity: 1 - out, filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.22))' }}>
          {paths.map((d, i) => <path key={i} d={d} fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - lk(i)} />)}
        </svg>
        <div ref={boxRef} style={{ position: 'absolute', left: bxL, top: boxTop, ...MOTION.enter(T, sAt + 0.5, OUT) }}>
          <GlassCard radius={30} fill={glass} style={{ height: BH, padding: '0 32px', display: 'flex', alignItems: 'center', gap: 16, whiteSpace: 'nowrap' }}>
            <SeamlessSlot T={T} at={sAt + 0.5} logo={logo} size={54} font={32} />
          </GlassCard>
        </div>
      </React.Fragment>);
  }
  return (
    <React.Fragment>
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 90, display: 'flex', justifyContent: 'center' }}>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <div style={{ flexShrink: 0, ...MOTION.enter(T, IN, OUT) }}>
          <GlassCard radius={32} fill={glass} style={{ height: H, padding: `0 ${PADX}px`, display: 'flex', alignItems: 'center' }}>
            {U_ITEMS.map((it, i) => slot(i, at => <CriterionSlot T={T} at={at} it={it} />))}
          </GlassCard>
        </div>
        {!tree && <div style={{ position: 'relative', width: (LINK + boxW) * grow, height: H, flexShrink: 0 }}>
          <div style={{ position: 'absolute', left: 0, top: H / 2 - 2, width: LINK * lineK, height: 4, overflow: 'hidden', opacity: 1 - out }}>
            <div style={{ width: LINK, height: 4, backgroundImage: 'repeating-linear-gradient(90deg, #FFFFFF 0 10px, transparent 10px 18px)', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.22))' }}></div>
          </div>
          <div ref={boxRef} style={{ position: 'absolute', left: LINK, top: 0, ...MOTION.enter(T, boxAt, OUT) }}>
            <GlassCard radius={32} fill={glass} style={{ height: H, padding: `0 ${PADX}px`, display: 'flex', alignItems: 'center', gap: 16, whiteSpace: 'nowrap' }}>
              <SeamlessSlot T={T} at={boxAt} logo={logo} />
            </GlassCard>
          </div>
        </div>}
      </div>
    </div>
    {tree && treeLayer}
    </React.Fragment>);
}

// ── Chain ──
function ChainU({ T, ats, glass, logo, OUT }) {
  const H = 112, LINK = 56, OVER = 0;
  const box = (i, children) => {
    const at = ats[i] + 0.1 + (i === 0 ? 0 : 0.28);
    return (
      <div style={{ flexShrink: 0, ...MOTION.enter(T, at, OUT) }}>
        <GlassCard radius={28} fill={glass} style={{ height: H, padding: '0 30px', display: 'flex', alignItems: 'center', gap: 14 }}>
          {children(at)}
        </GlassCard>
      </div>);
  };
  const link = i => {
    const k = MOTION.ease(T, ats[i] + 0.1, 0.4);
    const out = MOTION.ease(T, OUT, 0.25);
    return (
      <div style={{ position: 'relative', width: LINK, height: H, flexShrink: 0, zIndex: 0 }}>
        <div style={{ position: 'absolute', left: -OVER, top: H / 2 - 2, width: (LINK + OVER * 2) * k, height: 4, borderRadius: 2, background: '#FFFFFF', boxShadow: '0 2px 8px rgba(0,0,0,0.18)', opacity: 1 - out }}></div>
      </div>);
  };
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 90, display: 'flex', justifyContent: 'center' }}>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        {U_ITEMS.map((it, i) => (
          <React.Fragment key={i}>
            {i > 0 && link(i)}
            {box(i, at => <CriterionSlot T={T} at={at} it={it} icon={50} font={30} />)}
          </React.Fragment>))}
        {link(3)}
        {box(3, at => <SeamlessSlot T={T} at={at} logo={logo} size={52} font={30} />)}
      </div>
    </div>);
}

function PieceU({ backdrop, glass = 0.78, variant, version }) {
  version = version || variant || 'Bar';
  const { T, CUES, time } = useComposition();
  const logo = useDataUrlU('assets/seamless-ai-logo.png');
  const ats = [...U_ITEMS.map(it => CUES[it.cue]), CUES['Good choice']];
  const IN = ats[0] + 0.1, OUT = ats[3] + 3;
  return (
    <Frame backdrop={backdrop} label={`U · ${version} · ${Math.floor(time)}s`}>
      {version === 'Chain'
        ? <ChainU T={T} ats={ats} glass={glass} logo={logo} OUT={OUT} />
        : <BarU T={T} ats={ats} glass={glass} logo={logo} IN={IN} OUT={OUT} tree={version === 'Tree'} />}
    </Frame>);
}

window.SampleUApp = makeSampleApp(PieceU, 'prospeo_seamless-good-fit', { glass: true, variant: { key: 'version', label: 'Version', options: ['Bar', 'Chain', 'Tree'] } });
