// Sample X — floating bullet list (right of speaker) as glass pills (Sample U pill style, thinner).
// Each pill hugs its text; stack is left-aligned and centred as a group. One pill per cue.
const X_ITEMS = [
  { cue: 'Empty searches', glyph: 'search-x', label: 'Credits are used on empty searches' },
  { cue: 'Pricing', glyph: 'eyeOff', label: 'Pricing isn’t visible' },
  { cue: 'Data', glyph: 'data', label: 'Data hasn’t been the same' },
];
const X_GRAIN = "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

function XPlate({ T }) {
  const d = Math.sin(T * 0.5) * 40, e = Math.cos(T * 0.4) * 30;
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#08080A', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', right: -480 - d, bottom: -620 - e, width: 1400, height: 1400, borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(170,0,0,0.75), rgba(100,0,0,0.35) 45%, rgba(50,0,0,0) 100%)' }}></div>
      <div style={{ position: 'absolute', left: -600 + d, top: -700 + e, width: 1300, height: 1300, borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(120,0,0,0.45), rgba(60,0,0,0) 100%)' }}></div>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: X_GRAIN, opacity: 0.07, mixBlendMode: 'overlay' }}></div>
    </div>);
}

function PieceX({ backdrop, glass = 0.62, tweaks = {} }) {
  const { T, CUES, time } = useComposition();
  const plate = (tweaks.plate ?? 'Gradient') === 'Gradient';
  const ats = X_ITEMS.map(it => CUES[it.cue] + 0.1);
  const OUT = CUES['Data'] + 2.7;
  const H = 84;
  return (
    <Frame backdrop={backdrop} label={`X · ${Math.floor(time)}s`}>
      {plate && <XPlate T={T} />}
      <div style={{ position: 'absolute', right: 96, top: 0, bottom: 0, display: 'flex', alignItems: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 18 }}>
          {X_ITEMS.map((it, i) => {
            const at = ats[i];
            return (
              <div key={i} style={MOTION.enter(T, at, OUT + i * 0.06, 40)}>
                <GlassCard fill={glass} radius={H * 0.3} style={{ height: H, padding: '0 36px 0 30px', display: 'flex', alignItems: 'center', gap: 18, whiteSpace: 'nowrap' }}>
                  <div style={MOTION.rise(T, at + 0.06, 24)}><StrokeIcon size={52} glyph={it.glyph} color={PK.ink} width={1.6} k={MOTION.ease(T, at + 0.1, 1.0)} /></div>
                  <span style={{ fontSize: 34, fontWeight: 500, letterSpacing: '-0.02em', color: PK.ink, ...MOTION.rise(T, at + 0.12, 24) }}>{it.label}</span>
                </GlassCard>
              </div>);
          })}
        </div>
      </div>
    </Frame>);
}

window.SampleXApp = makeSampleApp(PieceX, 'prospeo_downsides-list', {
  glass: true, glassDefault: 62, glassMin: 10,
  controls: (t, set) => (
    <React.Fragment>
      <TweakSection label="Background" />
      <TweakRadio label="Plate" value={t.plate ?? 'Gradient'} options={['Gradient', 'None']} onChange={v => set('plate', v)} />
    </React.Fragment>),
});
