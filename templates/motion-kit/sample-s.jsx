// Sample S — "it chipped away my domain's reputation"
// Domain card with a 10-segment reputation bar. On "chipped away" the segments break off
// from the right one at a time (each chip drops + tilts out), the score counts down and turns red,
// and the status pill flips Good → Poor.
const S_SEGS = 10, S_KEEP = 4;

function PieceS({ backdrop, layout = 'Floating', glass = 0.78 }) {
  const { T, CUES, time } = useComposition();
  const A = CUES['Domain'], B = CUES['Chipped away'];
  const IN = A + 0.1, OUT = B + 3.6;
  const lower = layout === 'Lower third';
  const R = d => MOTION.rise(T, IN + d);

  // Chip timeline: right-most segment first, overlapping
  const chipAt = i => B + 0.15 + (S_SEGS - 1 - i) * 0.14;
  const chipK = i => i >= S_KEEP ? MOTION.ease(T, chipAt(i), 0.55) : 0;
  const lost = Array.from({ length: S_SEGS }, (_, i) => chipK(i)).reduce((a, b) => a + b, 0);
  const score = Math.round(96 - lost * ((96 - 38) / (S_SEGS - S_KEEP)));
  const bad = MOTION.ease(T, chipAt(S_KEEP), 0.4);
  const flip = MOTION.ease(T, chipAt(S_KEEP + 2), 0.35);

  const segW = lower ? 34 : 46, segH = lower ? 18 : 22, segGap = lower ? 6 : 8;
  const bar = (
    <div style={{ display: 'flex', gap: segGap, ...R(0.22) }}>
      {Array.from({ length: S_SEGS }, (_, i) => {
        const k = chipK(i);
        const col = i < S_KEEP ? hexMix('#1FA855', '#FF0000', bad) : '#1FA855';
        return (
          <div key={i} style={{ position: 'relative', width: segW, height: segH, borderRadius: 6, background: '#EAEBEC' }}>
            <div style={{ position: 'absolute', inset: 0, borderRadius: 6, background: col, opacity: 1 - k, transform: `translate(${k * 10}px, ${k * 46}px) rotate(${k * (i % 2 ? 24 : -18)}deg)` }}></div>
          </div>);
      })}
    </div>);

  const pill = (
    <div style={{ position: 'relative', height: lower ? 56 : 52, width: lower ? 140 : 128, flexShrink: 0 }}>
      <div style={{ position: 'absolute', inset: 0, borderRadius: 999, background: hexMix('#E3F6EA', '#FFE9EA', flip) }}></div>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, fontSize: lower ? 30 : 28, fontWeight: 500, color: hexMix('#0E7A3E', '#C4001A', flip), whiteSpace: 'nowrap' }}>
        <span style={{ width: 12, height: 12, borderRadius: 999, background: hexMix('#1FA855', '#FF0000', flip) }}></span>
        <span style={{ display: 'grid' }}>
          <span style={{ gridArea: '1/1', opacity: 1 - flip, transform: `translateY(${-flip * 10}px)` }}>Good</span>
          <span style={{ gridArea: '1/1', opacity: flip, transform: `translateY(${(1 - flip) * 10}px)` }}>Poor</span>
        </span>
      </div>
    </div>);

  const scoreEl = (
    <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, color: hexMix('#0F0F10', '#FF0000', bad) }}>
      <span style={{ fontSize: lower ? 72 : 120, fontWeight: 300, letterSpacing: '-0.03em', lineHeight: 1, fontVariantNumeric: 'tabular-nums' }}>{score}</span>
      <span style={{ fontSize: lower ? 28 : 36, fontWeight: 500, color: PK.t3 }}>/100</span>
    </div>);

  if (lower) {
    const W = 960, H = 168;
    return (
      <Frame backdrop={backdrop} label={`S · Lower third · ${Math.floor(time)}s`}>
        <div style={{ position: 'absolute', left: 96, top: 1080 - 90 - H, height: H, ...MOTION.enter(T, IN, OUT) }}>
          <GlassCard radius={32} fill={glass} style={{ height: '100%', padding: '0 40px 0 28px', display: 'flex', alignItems: 'center', gap: 32 }}>
            <div style={R(0.06)}><StrokeIcon size={116} glyph="shield" color={PK.ink} width={1.1} k={MOTION.ease(T, IN + 0.1, 1.1, EASE_INOUT)} /></div>
            <div style={{ flex: 'none', display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, ...R(0.12) }}>
                <span style={{ fontSize: 40, fontWeight: 500, letterSpacing: '-0.02em', whiteSpace: 'nowrap' }}>Domain reputation</span>
              </div>
              {bar}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', paddingLeft: 40, ...R(0.18) }}>{pill}</div>
          </GlassCard>
        </div>
      </Frame>);
  }

  const W = 640, H = 420, left = 1824 - W, top = 440 - H / 2;
  return (
    <Frame backdrop={backdrop} label={`S · Floating · ${Math.floor(time)}s`}>
      <div style={{ position: 'absolute', left, top, width: W, height: H, ...MOTION.enter(T, IN, OUT) }}>
        <GlassCard radius={40} fill={glass} style={{ position: 'absolute', inset: 0, padding: 44, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 22, ...R(0.06) }}>
            <StrokeIcon size={84} glyph="shield" color={PK.ink} width={1.2} k={MOTION.ease(T, IN + 0.1, 1.1, EASE_INOUT)} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0 }}>
              <span style={{ fontSize: 40, fontWeight: 500, letterSpacing: '-0.02em', whiteSpace: 'nowrap' }}>yourcompany.com</span>
              <span style={{ fontSize: 28, fontWeight: 500, color: PK.t3, whiteSpace: 'nowrap' }}>Domain reputation</span>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', ...R(0.14) }}>
            {scoreEl}
            <div style={{ paddingBottom: 12 }}>{pill}</div>
          </div>
          {bar}
        </GlassCard>
      </div>
    </Frame>);
}

window.SampleSApp = makeSampleApp(PieceS, 'prospeo_domain-reputation', { layouts: ['Floating', 'Lower third'], glass: true });
