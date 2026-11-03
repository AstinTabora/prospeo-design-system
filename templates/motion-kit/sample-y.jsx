// Sample Y — floating stat pills (right of speaker), black glass. Sample X structure; % counts up.
const Y_ITEMS = [
  { cue: 'Email accuracy', glyph: 'email', value: 75, label: 'Email accuracy' },
  { cue: 'Phone data', glyph: 'phone', value: 62, label: 'Phone data' },
];

function PieceY({ backdrop, glass = 0.25 }) {
  const { T, CUES, time } = useComposition();
  const ats = Y_ITEMS.map(it => CUES[it.cue] + 0.1);
  const OUT = CUES['Phone data'] + 2.7;
  const H = 84, W = '#FFFFFF';
  return (
    <Frame backdrop={backdrop} label={`Y · ${Math.floor(time)}s`}>
      <div style={{ position: 'absolute', right: 96, top: 0, bottom: 0, display: 'flex', alignItems: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 18 }}>
          {Y_ITEMS.map((it, i) => {
            const at = ats[i];
            const n = Math.round(it.value * MOTION.ease(T, at + 0.15, 0.9));
            return (
              <div key={i} style={MOTION.enter(T, at, OUT + i * 0.06, 40)}>
                <GlassCard tone="dark" fill={glass} radius={H * 0.3} style={{ height: H, padding: '0 36px 0 30px', display: 'flex', alignItems: 'center', gap: 18, whiteSpace: 'nowrap' }}>
                  <div style={MOTION.rise(T, at + 0.06, 24)}><StrokeIcon size={52} glyph={it.glyph} color={W} width={1.6} k={MOTION.ease(T, at + 0.1, 1.0)} /></div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, ...MOTION.rise(T, at + 0.12, 24) }}>
                    <span style={{ display: 'flex', fontSize: 40, fontWeight: 600, letterSpacing: '-0.02em', color: W, fontVariantNumeric: 'tabular-nums' }}>
                      {String(n).padStart(String(it.value).length, ' ').split('').map((ch, d) => (
                        <span key={d} style={{ display: 'inline-block', width: '0.6em', textAlign: 'center' }}>{ch === ' ' ? '' : ch}</span>))}
                      <span>%</span>
                    </span>
                    <span style={{ fontSize: 34, fontWeight: 500, letterSpacing: '-0.02em', color: W }}>{it.label}</span>
                  </div>
                </GlassCard>
              </div>);
          })}
        </div>
      </div>
    </Frame>);
}

window.SampleYApp = makeSampleApp(PieceY, 'prospeo_accuracy-stats', { glass: true, glassDefault: 25, glassMin: 10 });
