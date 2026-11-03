// Sample P — "It's not 50 credits a month, it's just 50 forever."
//  Chart   — expected monthly refills stack up as grey bars, then collapse
//            to a flat 50 in red; dashed ghosts keep what you expected.
//  Forever — a "50 credits" disc; the "a month" pill is struck out and a
//            red "forever" pill lands with an infinity icon drawing on.
const P_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];

function PieceP({ backdrop, layout = 'Chart', variant = 'Right' }) {
  const { T, CUES, time } = useComposition();
  const A = CUES['Forever'];
  const w = { not: A + 0.3, credits: A + 0.6, month: A + 1.3, just: A + 2.1, forever: A + 2.75 };
  const IN = A + 0.2, OUT = A + 5.2;
  const R = at => MOTION.rise(T, at);
  const W = 704, left = variant === 'Left' ? 96 : 1920 - 96 - W;
  const label = `P · ${layout} · ${variant} · ${Math.floor(time)}s`;
  const cardShadow = '0 1px 2px rgba(15,15,16,0.06), 0 12px 36px rgba(15,15,16,0.07), 0 24px 64px rgba(0,0,0,0.16)';

  if (layout !== 'Forever' && layout !== 'Pills only') {
    // ── Chart ──
    const CH = 300, PX = CH / 300, BW = 82, GAP = 24;
    const bars = P_MONTHS.map((m, i) => {
      const exp = 50 * (i + 1);
      const grow = MOTION.ease(T, i === 0 ? w.credits : w.month + (i - 1) * 0.08, 0.6);
      const k = MOTION.ease(T, w.forever + i * 0.05, 0.7);
      const hExp = exp * PX * grow, h = lerp(hExp, 50 * PX, i === 0 ? 0 : k);
      return { m, i, exp, grow, k, hExp, h };
    });
    const legendAt = w.forever + 0.4;
    return (
      <Frame backdrop={backdrop} label={label}>
        <div style={{ position: 'absolute', left, top: 200, width: W, ...MOTION.enter(T, IN, OUT) }}>
          <Card radius={32} shadow={cardShadow} style={{ padding: '44px 44px 36px' }}>
            <div style={{ position: 'relative', height: CH + 56 }}>
              {bars.map(b => {
                const x = b.i * (BW + GAP), color = hexMix('#DCDFE1', '#FF0000', b.k);
                const showExp = 1 - MOTION.ease(T, w.forever + b.i * 0.05, 0.35);
                return (
                  <React.Fragment key={b.i}>
                    {b.i > 0 && <div style={{ position: 'absolute', left: x, bottom: 0, width: BW, height: b.exp * PX, borderRadius: 14, border: '2.5px dashed #A3A8AB', boxSizing: 'border-box', opacity: b.k }}></div>}
                    <div style={{ position: 'absolute', left: x, bottom: 0, width: BW, height: b.h, borderRadius: 14, background: color, opacity: b.grow > 0.001 ? 1 : 0 }}></div>
                    <div style={{ position: 'absolute', left: x - 20, width: BW + 40, bottom: b.h + 12, textAlign: 'center', fontSize: 30, fontWeight: 500, fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap', opacity: b.grow }}>
                      <span style={{ position: 'absolute', left: 0, right: 0, bottom: 0, color: PK.t3, opacity: b.i === 0 ? 1 - b.k : showExp }}>{b.exp}</span>
                      <span style={{ position: 'absolute', left: 0, right: 0, bottom: 0, color: PK.red, opacity: b.k }}>50</span>
                    </div>
                  </React.Fragment>);
              })}
            </div>
            <div style={{ height: 2, background: PK.hair, ...R(IN + 0.1) }}></div>
            <div style={{ display: 'flex', gap: GAP, marginTop: 16, ...R(IN + 0.14) }}>
              {P_MONTHS.map(m => <span key={m} style={{ width: BW, textAlign: 'center', fontSize: 28, fontWeight: 500, color: PK.t3 }}>{m}</span>)}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 32, marginTop: 28 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, ...MOTION.rise(T, legendAt, 16) }}>
                <span style={{ width: 22, height: 22, borderRadius: 6, border: '2.5px dashed #A3A8AB', boxSizing: 'border-box' }}></span>
                <span style={{ fontSize: 28, fontWeight: 500, color: PK.t2 }}>Expected</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, ...MOTION.rise(T, legendAt + 0.08, 16) }}>
                <StrokeIcon size={34} glyph="infinity" color={PK.red} width={1.7} k={MOTION.ease(T, legendAt + 0.15, 0.9)} />
                <span style={{ fontSize: 28, fontWeight: 500, color: PK.ink }}>50 forever</span>
              </div>
            </div>
          </Card>
        </div>
      </Frame>);
  }

  // ── Forever ── (single card: count on the left, pills on the right)
  const count = lerp(0, 50, MOTION.ease(T, w.credits, 0.8));
  const red = MOTION.ease(T, w.forever, 0.4);
  const strike = MOTION.ease(T, w.just, 0.45);
  const pillsOnly = layout === 'Pills only';
  // Card starts snug around "50 credits", then widens just before the first pill lands.
  const countEnd = w.credits + 0.8, expandAt = Math.max(w.month - 0.35, countEnd + 0.1), monthAt = Math.max(w.month, expandAt + 0.3);
  const SMALL = 300, cardW = lerp(SMALL, W, MOTION.ease(T, expandAt, 0.6));
  const pill = { height: 88, borderRadius: 999, display: 'flex', alignItems: 'center', gap: 16, padding: '0 34px 0 24px', fontSize: 38, fontWeight: 500, letterSpacing: '-0.02em', whiteSpace: 'nowrap' };
  if (pillsOnly) {
    // Free-standing pills (no card); solid fills + shadow so they read over footage.
    const PW = 420, px = variant === 'Left' ? 96 : 1920 - 96 - PW;
    const lift = '0 1px 2px rgba(15,15,16,0.06), 0 12px 32px rgba(0,0,0,0.18)';
    return (
      <Frame backdrop={backdrop} label={label}>
        <div style={{ position: 'absolute', left: px, top: 300, width: PW, display: 'flex', flexDirection: 'column', alignItems: variant === 'Left' ? 'flex-start' : 'flex-end', gap: 48 }}>
          <div style={MOTION.enter(T, w.month, OUT, 16)}>
            <div style={{ ...pill, background: '#FFFFFF', boxShadow: lift, color: hexMix('#0F0F10', '#A3A8AB', strike) }}>
              <StrokeIcon size={44} glyph="calendar" color={hexMix('#0F0F10', '#A3A8AB', strike)} width={1.5} k={MOTION.ease(T, monthAt + 0.1, 0.8)} />
              <span style={{ position: 'relative' }}>
                a month
                <span style={{ position: 'absolute', left: -4, right: -4, top: '50%', height: 4, marginTop: -2, borderRadius: 2, background: PK.red, transformOrigin: '0 50%', transform: `scaleX(${strike})` }}></span>
              </span>
            </div>
          </div>
          <div style={MOTION.enter(T, w.forever, OUT, 16)}>
            <div style={{ ...pill, background: PK.red, color: '#FFFFFF', boxShadow: '0 12px 32px rgba(255,0,0,0.28)' }}>
              <StrokeIcon size={48} glyph="infinity" color="#FFFFFF" width={1.7} k={MOTION.ease(T, w.forever + 0.1, 0.9)} />
              forever
            </div>
          </div>
        </div>
      </Frame>);
  }
  return (
    <Frame backdrop={backdrop} label={label}>
      <div style={{ position: 'absolute', left: variant === 'Left' ? 96 : 1920 - 96 - cardW, top: 300, width: cardW, ...MOTION.enter(T, IN, OUT) }}>
        <Card radius={32} shadow={cardShadow} style={{ overflow: 'hidden' }}>
        <div style={{ width: W, boxSizing: 'border-box', padding: '44px 48px', display: 'flex', alignItems: 'center', gap: 44 }}>
          {!pillsOnly && <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 4, flexShrink: 0, ...R(IN + 0.06) }}>
            <Odometer value={count} size={160} weight={500} color={hexMix('#0F0F10', '#FF0000', red)} />
            <span style={{ fontSize: 36, fontWeight: 500, color: PK.t3, paddingLeft: 6, ...R(w.credits + 0.1) }}>Credits</span>
          </div>}
          {!pillsOnly && <div style={{ width: 2, alignSelf: 'stretch', background: PK.hair, ...R(IN + 0.12) }}></div>}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 16, flex: 1, minWidth: 0 }}>
            <div style={MOTION.rise(T, monthAt, 16)}>
              <div style={{ ...pill, background: 'rgba(9,11,11,0.05)', color: hexMix('#0F0F10', '#A3A8AB', strike) }}>
                <StrokeIcon size={44} glyph="calendar" color={hexMix('#0F0F10', '#A3A8AB', strike)} width={1.5} k={MOTION.ease(T, w.month + 0.1, 0.8)} />
                <span style={{ position: 'relative' }}>
                  a month
                  <span style={{ position: 'absolute', left: -4, right: -4, top: '50%', height: 4, marginTop: -2, borderRadius: 2, background: PK.red, transformOrigin: '0 50%', transform: `scaleX(${strike})` }}></span>
                </span>
              </div>
            </div>
            <div style={MOTION.rise(T, w.forever, 16)}>
              <div style={{ ...pill, background: PK.red, color: '#FFFFFF' }}>
                <StrokeIcon size={48} glyph="infinity" color="#FFFFFF" width={1.7} k={MOTION.ease(T, w.forever + 0.1, 0.9)} />
                forever
              </div>
            </div>
          </div>
        </div>
        </Card>
      </div>
    </Frame>);
}

window.SamplePApp = makeSampleApp(PieceP, 'prospeo_50-forever', { layouts: ['Chart', 'Forever', 'Pills only'], variant: { key: 'side', label: 'Side', options: ['Right', 'Left'] } });
