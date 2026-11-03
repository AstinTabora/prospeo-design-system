// Sample R — two glass cards flanking the speaker: "Obscure industries" (left) · "Small companies" (right).
// Each: card enters, stroke icon draws on, label rises below.
function PieceR({ backdrop, layout, glass = 0.78 }) {
  const { T, CUES, time } = useComposition();
  const A = CUES['Obscure industries'], B = CUES['Small companies'];
  const OUT = B + 3.4;
  const W = 460, H = 340, TOP = 330;

  const card = (x, at, glyph, label) => {
    const R = d => MOTION.rise(T, at + d);
    return (
      <div style={{ position: 'absolute', left: x, top: TOP, width: W, height: H, ...MOTION.enter(T, at, OUT) }}>
        <GlassCard radius={40} fill={glass} style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20 }}>
          <div style={R(0.06)}>
            <StrokeIcon size={184} glyph={glyph} color={PK.ink} width={1.1} k={MOTION.ease(T, at + 0.1, 1.2, EASE_INOUT)} />
          </div>
          <span style={{ fontSize: 44, fontWeight: 500, letterSpacing: '-0.02em', lineHeight: 1.1, whiteSpace: 'nowrap', ...R(0.16) }}>{label}</span>
        </GlassCard>
      </div>);
  };

  return (
    <Frame backdrop={backdrop} label={`R · ${Math.floor(time)}s`}>
      {card(96, A + 0.1, 'factory', 'Obscure industries')}
      {card(1920 - 96 - W, B + 0.1, 'store', 'Small companies')}
    </Frame>);
}

window.SampleRApp = makeSampleApp(PieceR, 'prospeo_obscure-small', { glass: true });
