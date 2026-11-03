// Sample Z — "Buy or skip?": white glass "Buy" (left) · black glass "Skip" (right), flanking the speaker.
function PieceZ({ backdrop, glass = 0.54 }) {
  const { T, CUES, time } = useComposition();
  const A = CUES['Buy'], B = CUES['Skip'];
  const OUT = B + 3.2;
  const W = 260, H = 140, TOP = 470;

  const card = (x, at, glyph, label, dark) => {
    const R = d => MOTION.rise(T, at + d);
    const ink = dark ? '#FFFFFF' : PK.ink;
    return (
      <div style={{ position: 'absolute', left: x, top: TOP, width: W, height: H, ...MOTION.enter(T, at, OUT) }}>
        <GlassCard radius={36} tone={dark ? 'dark' : undefined} fill={dark ? 0.25 : glass} style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontSize: 56, fontWeight: 500, letterSpacing: '-0.02em', lineHeight: 1.1, whiteSpace: 'nowrap', color: ink, ...R(0.08) }}>{label}</span>
        </GlassCard>
      </div>);
  };

  return (
    <Frame backdrop={backdrop} label={`Z · ${Math.floor(time)}s`}>
      {card(96, A + 0.1, 'checkCircle', 'BUY', false)}
      {card(1920 - 96 - W, B + 0.1, 'ban', 'SKIP', true)}
    </Frame>);
}

window.SampleZApp = makeSampleApp(PieceZ, 'prospeo_buy-or-skip', { glass: true });
