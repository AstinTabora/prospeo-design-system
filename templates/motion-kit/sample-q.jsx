// Sample Q — Prospeo YouTube channel card; only the Subscribe button animates
// (cursor glides in, clicks, button flips to "Subscribed" with a bell drawing on).
function useDataUrlQ(path) {
  const [src, setSrc] = React.useState(window.__dataUrls?.[path] || path);
  React.useEffect(() => {
    if (window.__dataUrls?.[path]) return;
    fetch(path).then(r => r.blob()).then(b => new Promise(res => { const fr = new FileReader(); fr.onload = () => res(fr.result); fr.readAsDataURL(b); }))
      .then(u => { (window.__dataUrls = window.__dataUrls || {})[path] = u; setSrc(u); }).catch(() => {});
  }, [path]);
  return src;
}

function Cursor({ x, y, press }) {
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: 52, height: 52, transform: `scale(${1 - 0.12 * press})`, transformOrigin: '6px 4px', filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.28))' }}>
      <svg viewBox="0 0 24 24" width="52" height="52" style={{ display: 'block', overflow: 'visible' }}>
        <path d="M4.5 2.5v16.2l4.3-4.1 3 6.6 2.6-1.2-3-6.5h6z" fill={PK.ink} stroke="#FFFFFF" strokeWidth="1.4" strokeLinejoin="round" />
      </svg>
    </div>);
}

function PieceQ({ backdrop, layout = 'Floating', variant = 'Right' }) {
  const { T, CUES, time } = useComposition();
  const A = CUES['Subscribe'];
  const IN = A + 0.2, OUT = A + 4.6;
  const logo = useDataUrlQ('assets/prospeo-logo.png');

  // Subscribe button timeline (the only animated element after the card lands)
  const tMove = A + 1.0, tArrive = tMove + 0.8, tClick = tArrive + 0.25, tFlip = tClick + 0.08;
  const press = MOTION.ease(T, tClick, 0.08) * (1 - MOTION.ease(T, tClick + 0.1, 0.3));
  const flip = MOTION.ease(T, tFlip, 0.35);
  const btnW = lerp(212, 290, MOTION.ease(T, tFlip, 0.45));
  const ring = prog(T, tClick, 0.6);

  const W = 760, H = 200;
  const left = layout === 'Lower third' ? 96 : (variant === 'Left' ? 96 : 1920 - 96 - W);
  const top = layout === 'Lower third' ? 1080 - 90 - H : 440 - H / 2;

  // Button sits at the card's right; cursor glides in from bottom-right to its centre
  // Click point is fixed where the button sat at click time — the cursor must not track the widening button
  const btnCx = left + W - 44 - 212 / 2, btnCy = top + H / 2;
  const R = at => MOTION.rise(T, at);
  const mv = MOTION.ease(T, tMove, 0.8), away = MOTION.ease(T, tFlip + 0.5, 0.7);
  const cx = lerp(btnCx + 220, btnCx + 10, mv) + 70 * away, cy = lerp(btnCy + 260, btnCy + 6, mv) + 60 * away;
  const cursorOp = clamp01(prog(T, tMove, 0.25)) * (1 - prog(T, OUT - 0.4, 0.25));

  return (
    <Frame backdrop={backdrop} label={`Q · ${layout} · ${Math.floor(time)}s`}>
      <div style={{ position: 'absolute', left, top, width: W, height: H, ...MOTION.enter(T, IN, OUT) }}>
        <Card radius={32} shadow="0 1px 2px rgba(15,15,16,0.06), 0 12px 36px rgba(15,15,16,0.07), 0 24px 64px rgba(0,0,0,0.16)" style={{ position: 'absolute', inset: 0, padding: '0 44px', display: 'flex', alignItems: 'center', gap: 28 }}>
          <div style={{ width: 112, height: 112, borderRadius: 999, overflow: 'hidden', flexShrink: 0, boxShadow: 'inset 0 0 0 1px rgba(9,11,11,0.06)', ...R(IN + 0.06) }}>
            <img src={logo} alt="Prospeo" style={{ width: 112, height: 112, display: 'block', objectFit: 'cover' }} />
          </div>
          <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 6, ...R(IN + 0.14) }}>
            <span style={{ fontSize: 48, fontWeight: 500, letterSpacing: '-0.02em', lineHeight: 1.1, whiteSpace: 'nowrap' }}>Prospeo</span>
            <span style={{ fontSize: 30, fontWeight: 500, color: PK.t3, whiteSpace: 'nowrap' }}>@Prospeo</span>
          </div>
          <div style={{ flexShrink: 0, ...R(IN + 0.22) }}><div style={{ position: 'relative', width: btnW, height: 84, transform: `scale(${1 - 0.08 * press})` }}>
            <div style={{ position: 'absolute', inset: 0, borderRadius: 999, background: hexMix('#FF0000', '#F2F2F3', flip), boxShadow: `0 8px 20px rgba(255,0,0,${0.25 * (1 - flip)})` }}></div>
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, fontWeight: 500, letterSpacing: '-0.01em', color: '#FFFFFF', whiteSpace: 'nowrap', opacity: 1 - flip, transform: `translateY(${-flip * 10}px)` }}>Subscribe</div>
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, fontSize: 32, fontWeight: 500, letterSpacing: '-0.01em', color: PK.ink, whiteSpace: 'nowrap', opacity: flip, transform: `translateY(${(1 - flip) * 10}px)` }}>
              <StrokeIcon size={38} glyph="bell" color={PK.ink} width={1.6} k={MOTION.ease(T, tFlip + 0.1, 0.8)} />
              Subscribed
            </div>
          </div></div>
        </Card>
      </div>
      {ring > 0 && ring < 1 && <div style={{ position: 'absolute', left: btnCx - 70 * EASE_OUT(ring), top: btnCy - 70 * EASE_OUT(ring), width: 140 * EASE_OUT(ring), height: 140 * EASE_OUT(ring), borderRadius: 999, border: `3px solid ${PK.red}`, boxSizing: 'border-box', opacity: 0.6 * (1 - ring) }}></div>}
      <div style={{ opacity: cursorOp }}><Cursor x={cx - 6} y={cy - 4} press={press} /></div>
    </Frame>);
}

window.SampleQApp = makeSampleApp(PieceQ, 'prospeo_youtube-subscribe', { layouts: ['Floating', 'Lower third'], variant: { key: 'side', label: 'Side (floating)', options: ['Right', 'Left'] } });
