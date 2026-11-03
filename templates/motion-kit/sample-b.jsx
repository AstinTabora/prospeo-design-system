// Sample B — Contact record: one credit (bracketed) unlocks both rows, then
// the record becomes the first row of a 50-contact list that scrolls to the end.
const B_INITS = ['JM', 'AK', 'RS', 'LT', 'MB', 'CN', 'DP', 'EW', 'HG', 'OV', 'SF', 'KB'];

function PieceB({ backdrop, glass = 0.78 }) {
  const { T, CUES, time } = useComposition();
  const A = CUES['One credit'], B = CUES['50 contacts'];
  const OUT = B + 4.55;
  const w = { one: A + 0.3, covers: A + 0.9, phone: A + 1.65, number: A + 1.95, email: A + 2.6 };

  const m = MOTION.ease(T, B, 0.6, EASE_INOUT);
  const cardTop = lerp(240, 120, m), cardH = lerp(600, 840, m);
  const recOp = 1 - prog(T, B, 0.25);
  const listOp = prog(T, B + 0.12, 0.3);
  const cardLeft = lerp(180, 420, m);
  const cardExit = EASE_IN(prog(T, OUT, 0.25));

  const tick = MOTION.ease(T, w.covers, 0.2, EASE_INOUT);
  const branch = MOTION.ease(T, w.covers + 0.15, 0.5, EASE_INOUT);
  const bracketOp = 1 - EASE_IN(prog(T, B, 0.25));

  // Card contents rise further and slower than the card, top band first, overlapping.
  const rise = i => { const k = MOTION.ease(T, A + 0.15 + i * 0.08, 0.65); return { opacity: k, transform: `translateY(${(1 - k) * 56}px)` }; };

  const Row = ({ at, litAt, drawAt, tint, glyph, label, masked, value, style }) => {
    const k = MOTION.ease(T, at, 0.8);
    const lit = MOTION.ease(T, litAt, 0.45);
    const iconLit = MOTION.ease(T, litAt - 0.1, 0.9);
    return (
      <div style={{ height: 190, padding: '0 40px', display: 'flex', alignItems: 'center', gap: 28, ...style }}>
        <div style={{ width: 112, height: 112, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><StrokeIcon size={104} glyph={glyph} color={hexMix('#A3A8AB', '#0F0F10', iconLit)} width={1.18} k={MOTION.ease(T, drawAt, 0.7)} /></div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1, minWidth: 0 }}>
          <span style={{ fontSize: 28, fontWeight: 500, color: PK.t3 }}>{label}</span>
          <div style={{ position: 'relative', height: 58 }}>
            <span style={{ position: 'absolute', left: 0, top: 0, fontSize: 48, fontWeight: 400, letterSpacing: '-0.01em', color: PK.faint, opacity: 1 - k, whiteSpace: 'nowrap' }}>{masked}</span>
            <span style={{ position: 'absolute', left: 0, top: 0, fontSize: 48, fontWeight: 500, letterSpacing: '-0.01em', opacity: k, transform: `translateY(${(1 - k) * 18}px)`, whiteSpace: 'nowrap' }}>{value}</span>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: PK.phone.a, color: PK.phone.g, borderRadius: 12, padding: '8px 18px 8px 12px', fontSize: 28, fontWeight: 500, opacity: lit, transform: `scale(${0.9 + 0.1 * lit})` }}>
          <Glyph name="check" size={24} color={PK.phone.g} />Verified
        </div>
      </div>);
  };

  // List
  const ROW = 96, VISIBLE = 7, N = 50;
  const scroll = (N - VISIBLE) * ROW * MOTION.ease(T, B + 0.8, 0.8, EASE_INOUT);
  let count = 0;
  for (let i = 0; i < VISIBLE; i++) if (T >= B + 0.35 + i * 0.06) count++;
  if (T >= B + 0.8) count = Math.min(N, VISIBLE + Math.floor(scroll / ROW + 0.001));
  const rows = [];
  for (let i = 0; i < N; i++) {
    const y = i * ROW - scroll;
    if (y < -ROW || y > 700) continue;
    const st = i < VISIBLE ? MOTION.pop(T, B + 0.35 + i * 0.06) : {};
    rows.push(
      <div key={i} style={{ position: 'absolute', left: 0, right: 0, top: y, height: ROW }}>
        <div style={{ height: ROW, padding: '0 40px', display: 'flex', alignItems: 'center', gap: 24, borderBottom: `2px solid ${PK.hair}`, boxSizing: 'border-box', ...st }}>
          <Initials size={56} text={B_INITS[i % B_INITS.length]} />
          {i === 0 ? <span style={{ fontSize: 36, fontWeight: 500, letterSpacing: '-0.01em' }}>Jordan Miles</span> : <Skel w={160 + ((i * 37) % 140)} h={20} />}
          <div style={{ flex: 1 }}></div>
          <StrokeIcon size={52} glyph="phone" color={PK.ink} width={1.5} k={i < VISIBLE ? MOTION.ease(T, B + 0.35 + i * 0.06, 0.6) : 1} />
          <StrokeIcon size={52} glyph="email" color={PK.ink} width={1.5} k={i < VISIBLE ? MOTION.ease(T, B + 0.4 + i * 0.06, 0.6) : 1} />
        </div>
      </div>);
  }

  return (
    <Frame backdrop={backdrop} label={`B · ${Math.floor(time)}s`} push={1}>
      <div style={{ position: 'absolute', left: cardLeft, top: cardTop, width: 1080, height: cardH, ...MOTION.enter(T, A + 0.1), opacity: MOTION.enter(T, A + 0.1).opacity * (1 - cardExit) }}>
        <div style={{ position: 'absolute', inset: 0, transform: `translateY(${cardExit * 8}px)` }}>
          <GlassCard radius={32} fill={glass} style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
            <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 600, opacity: recOp }}>
              <div style={{ height: 184, padding: '0 40px', display: 'flex', alignItems: 'center', gap: 28, ...rise(0) }}>
                <Initials size={104} text="JM" />
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14, flex: 1 }}>
                  <span style={{ fontSize: 52, fontWeight: 500, letterSpacing: '-0.02em', lineHeight: 1 }}>Jordan Miles</span>
                </div>
                <Dots />
              </div>
              <div style={{ height: 2, margin: '0 40px', background: PK.hair, ...rise(1) }}></div>
              <Row style={rise(2)} drawAt={A + 0.15 + 2 * 0.08} at={w.phone} litAt={w.number} tint={PK.phone} glyph="phone" label="Phone number" masked="+1 ••• ••• ••••" value="+1 415 555 0132" />
              <div style={{ height: 2, margin: '0 40px', background: PK.hair, ...rise(3) }}></div>
              <Row style={rise(4)} drawAt={A + 0.15 + 4 * 0.08} at={w.email} litAt={w.email + 0.25} tint={PK.email} glyph="email" label="Email" masked="j•••••@•••••.com" value="jordan@gmail.com" />
            </div>
            <div style={{ position: 'absolute', inset: 0, opacity: listOp }}>
              <div style={{ height: 150, padding: '0 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 52, fontWeight: 500, letterSpacing: '-0.02em' }}>Contacts</span>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 16 }}>
                  <span style={{ width: 120, textAlign: 'right', fontSize: 96, lineHeight: 1, fontWeight: 500, letterSpacing: '-0.03em', color: PK.red, fontVariantNumeric: 'tabular-nums' }}>{Math.max(1, count)}</span>
                  <span style={{ fontSize: 36, fontWeight: 500, color: PK.t3 }}>total</span>
                </div>
              </div>
              <div style={{ height: 2, margin: '0 40px', background: PK.hair }}></div>
              <div style={{ position: 'absolute', left: 0, right: 0, top: 152, bottom: 0, overflow: 'hidden', WebkitMaskImage: 'linear-gradient(transparent, #000 36px, #000 calc(100% - 56px), transparent)', maskImage: 'linear-gradient(transparent, #000 36px, #000 calc(100% - 56px), transparent)' }}>
                {rows}
              </div>
            </div>
          </GlassCard>
        </div>
      </div>

      <div style={{ position: 'absolute', inset: 0, opacity: bracketOp }}>
        <svg width="1920" height="1080" style={{ position: 'absolute', inset: 0, overflow: 'visible', filter: PK.lineShadow }}>
          <Line d="M1370 640 H1330" k={tick} />
          <Line d="M1330 640 V561 Q1330 541 1310 541 H1290" k={branch} />
          <Line d="M1330 640 V719 Q1330 739 1310 739 H1290" k={branch} />
        </svg>
      </div>
    </Frame>);
}

window.SampleBApp = makeSampleApp(PieceB, 'prospeo_one-credit_contact-record', { glass: true });
