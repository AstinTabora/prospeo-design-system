// Sample T — bounce-rate comparison, fullscreen. Seamless AI 37% vs Prospeo 2%.
// Versions: Dot grid (100 emails, bounced light red) · Bars (race bars on a 0–40% axis) ·
// Lanes (envelopes fly into an inbox; bounced ones ricochet back red).
function useDataUrlT(path) {
  const [src, setSrc] = React.useState(window.__dataUrls?.[path] || path);
  React.useEffect(() => {
    if (window.__dataUrls?.[path]) return;
    fetch(path).then(r => r.blob()).then(b => new Promise(res => { const fr = new FileReader(); fr.onload = () => res(fr.result); fr.readAsDataURL(b); }))
      .then(u => { (window.__dataUrls = window.__dataUrls || {})[path] = u; setSrc(u); }).catch(() => {});
  }, [path]);
  return src;
}

function seededShuffleRank(n, seed) {
  const a = Array.from({ length: n }, (_, i) => i); let s = seed;
  for (let i = n - 1; i > 0; i--) { s = (s * 9301 + 49297) % 233280; const j = Math.floor(s / 233280 * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  const rank = new Array(n); a.forEach((cell, r) => { rank[cell] = r; }); return rank;
}
const T_ORDER = seededShuffleRank(100, 7);
const T_BRANDS = [
  { key: 'seamless', name: 'Seamless AI', logo: 'assets/seamless-ai-logo.png', rate: 37, punch: true },
  { key: 'prospeo', name: 'Prospeo', logo: 'assets/prospeo-logo.png', rate: 2, punch: false },
];

function LogoName({ src, name, size = 72, font = 44 }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
      <div style={{ width: size, height: size, borderRadius: size * 0.28, overflow: 'hidden', flexShrink: 0, background: '#FFFFFF', boxShadow: 'inset 0 0 0 1px rgba(9,11,11,0.06)' }}>
        <img src={src} alt={name} style={{ width: size, height: size, display: 'block', objectFit: 'cover' }} />
      </div>
      <span style={{ fontSize: font, fontWeight: 500, letterSpacing: '-0.02em', whiteSpace: 'nowrap' }}>{name}</span>
    </div>);
}

// ── Version A · Dot grid ──
function GridView({ T, at, glass, logos, OUT }) {
  const W = 760, H = 760, GAP = 56, TOP = (1080 - H) / 2, L0 = (1920 - W * 2 - GAP) / 2;
  return T_BRANDS.map((b, bi) => {
    const IN = at[bi] + 0.1, R = d => MOTION.rise(T, IN + d);
    const countAt = IN + 0.45, countDur = b.rate > 5 ? 1.1 : 0.5;
    const n = Math.round(b.rate * MOTION.ease(T, countAt, countDur));
    const red = b.punch ? MOTION.ease(T, countAt + countDur - 0.1, 0.4) : 0;
    return (
      <div key={b.key} style={{ position: 'absolute', left: L0 + bi * (W + GAP), top: TOP, width: W, height: H, ...MOTION.enter(T, IN, OUT) }}>
        <GlassCard radius={40} fill={glass} style={{ position: 'absolute', inset: 0, padding: 48, display: 'flex', flexDirection: 'column', gap: 36 }}>
          <div style={R(0.06)}><LogoName src={logos[bi]} name={b.name} /></div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 20, ...R(0.14) }}>
            <span style={{ fontSize: 160, fontWeight: 300, letterSpacing: '-0.03em', lineHeight: 0.9, fontVariantNumeric: 'tabular-nums', color: hexMix('#0F0F10', '#FF0000', red) }}>{n}%</span>
            <span style={{ fontSize: 36, fontWeight: 500, color: PK.t3, whiteSpace: 'nowrap' }}>bounce rate</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(10, 26px)', gap: 14, ...R(0.22) }}>
            {T_ORDER.map((rank, i) => {
              const on = rank < b.rate ? MOTION.ease(T, countAt + countDur * (rank / Math.max(b.rate, 1)), 0.25) : 0;
              return (
                <div key={i} style={{ position: 'relative', width: 26, height: 26 }}>
                  <div style={{ position: 'absolute', inset: 0, borderRadius: 999, background: '#E1E2E3' }}></div>
                  <div style={{ position: 'absolute', inset: 0, borderRadius: 999, background: '#FF0000', opacity: on, transform: `scale(${0.4 + 0.6 * on})` }}></div>
                </div>);
            })}
          </div>
        </GlassCard>
      </div>);
  });
}

// ── Version B · Bars ──
function BarsView({ T, at, glass, logos, OUT }) {
  const W = 1560, H = 560, MAX = 40, NAME_W = 380, TRACK_W = W - 112 - NAME_W - 32;
  const IN = at[0] + 0.1;
  return (
    <div style={{ position: 'absolute', left: (1920 - W) / 2, top: (1080 - H) / 2, width: W, height: H, ...MOTION.enter(T, IN, OUT) }}>
      <GlassCard radius={40} fill={glass} style={{ position: 'absolute', inset: 0, padding: '64px 56px 56px', display: 'flex', flexDirection: 'column', gap: 56 }}>
        {T_BRANDS.map((b, bi) => {
          const rowIn = at[bi] + 0.1, R = d => MOTION.rise(T, rowIn + d);
          const growAt = rowIn + 0.4, growDur = b.rate > 5 ? 1.2 : 0.6;
          const k = MOTION.ease(T, growAt, growDur);
          const fillW = Math.max(TRACK_W * (b.rate / MAX) * k, 0);
          const red = b.punch ? MOTION.ease(T, growAt + growDur - 0.1, 0.4) : 0;
          return (
            <div key={b.key} style={{ display: 'flex', alignItems: 'center', gap: 32, height: 120 }}>
              <div style={{ width: NAME_W, flexShrink: 0, ...R(0.06) }}><LogoName src={logos[bi]} name={b.name} /></div>
              <div style={{ position: 'relative', width: TRACK_W, height: 120, ...R(0.12) }}>
                <div style={{ position: 'absolute', left: 0, top: 24, width: fillW, height: 72, borderRadius: 18, background: b.punch ? '#FF0000' : '#0F0F10', minWidth: k > 0 ? 18 * Math.min(1, k * 4) : 0 }}></div>
                <div style={{ position: 'absolute', left: Math.max(fillW, k > 0 ? 18 : 0) + 24, top: 0, height: 120, display: 'flex', alignItems: 'center', gap: 14, opacity: Math.min(1, k * 3) }}>
                  <span style={{ fontSize: 112, fontWeight: 300, letterSpacing: '-0.03em', lineHeight: 1, fontVariantNumeric: 'tabular-nums', color: hexMix('#0F0F10', '#FF0000', red) }}>{Math.round(b.rate * k)}%</span>
                  <span style={{ fontSize: 32, fontWeight: 500, color: PK.t3, whiteSpace: 'nowrap', paddingTop: 22 }}>bounce rate</span>
                </div>
              </div>
            </div>);
        })}
        <div style={{ display: 'flex', gap: 32, marginTop: -16, ...MOTION.rise(T, IN + 0.2) }}>
          <div style={{ width: NAME_W, flexShrink: 0 }}></div>
          <div style={{ position: 'relative', width: TRACK_W, height: 40, borderTop: '2px solid #E1E2E3' }}>
            {[0, 10, 20, 30, 40].map(v => (
              <span key={v} style={{ position: 'absolute', left: TRACK_W * v / MAX, top: 12, transform: v === 0 ? 'none' : 'translateX(-50%)', fontSize: 24, fontWeight: 500, color: PK.t3, fontVariantNumeric: 'tabular-nums' }}>{v}%</span>
            ))}
          </div>
        </div>
      </GlassCard>
    </div>);
}

// ── Version C · Lanes ──
const LANE_N = 30;
const LANE_BOUNCE = [new Set(seededShuffleRank(LANE_N, 11).map((r, i) => r < 11 ? i : -1).filter(i => i >= 0)), new Set([17])];
// Each delivered envelope kicks the inbox: decaying rotation wobble + small scale bump
function inboxWiggle(T, sendAt, step, travel, bounced) {
  let r = 0, s = 0;
  for (let i = 0; i < LANE_N; i++) {
    if (bounced.has(i)) continue;
    const d = T - (sendAt + i * step + travel);
    if (d >= 0 && d < 0.4) { const a = 1 - d / 0.4; r += a * Math.sin(d * 45) * 7; s += a * 0.07; }
  }
  return `rotate(${Math.max(-10, Math.min(10, r))}deg) scale(${1 + Math.min(s, 0.12)})`;
}
function LanesView({ T, at, glass, logos, OUT }) {
  const W = 1600, H = 680, PAD = 56, INNER = W - PAD * 2, TRACK_H = 120, ENV = 48, INBOX = 84;
  const IN = at[0] + 0.1;
  const end = INNER - INBOX - 12 - ENV;
  return (
    <div style={{ position: 'absolute', left: (1920 - W) / 2, top: (1080 - H) / 2, width: W, height: H, ...MOTION.enter(T, IN, OUT) }}>
      <GlassCard radius={40} fill={glass} style={{ position: 'absolute', inset: 0, padding: PAD, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        {T_BRANDS.map((b, bi) => {
          const laneIn = at[0] + 0.1 + bi * 0.08, R = d => MOTION.rise(T, laneIn + d); // both lanes reveal together
          const sendAt = (bi === 0 ? laneIn : at[1] + 0.1) + 0.45, step = 0.08, travel = 0.7; // Prospeo emails wait for their cue
          const countDur = (LANE_N - 1) * step + travel;
          const n = Math.round(b.rate * MOTION.ease(T, sendAt, countDur, EASE_INOUT));
          const red = b.punch ? MOTION.ease(T, sendAt + countDur - 0.1, 0.4) : 0;
          const envs = [];
          for (let i = 0; i < LANE_N; i++) {
            const t0 = sendAt + i * step, p = prog(T, t0, travel);
            if (p <= 0) continue;
            const bounced = LANE_BOUNCE[bi].has(i);
            let x, y = 0, op = 1, tint = 0, rot = 0;
            if (!bounced) {
              x = end * EASE_INOUT(p);
              op = 1 - clamp01((p - 0.82) / 0.18);
              if (p >= 1) continue;
            } else {
              const hit = 0.55, back = prog(T, t0 + travel * hit, 0.6);
              if (back >= 1) continue;
              const fwd = EASE_INOUT(clamp01(p / hit));
              x = end * 0.92 * fwd - end * 0.28 * EASE_OUT(back);
              y = -64 * Math.sin(Math.PI * back) * (back > 0 ? 1 : 0) + 30 * back * back;
              rot = -28 * back;
              tint = clamp01(back * 4);
              op = 1 - clamp01((back - 0.55) / 0.45);
            }
            envs.push(
              <div key={i} style={{ position: 'absolute', left: x, top: (TRACK_H - ENV) / 2 + y, width: ENV, height: ENV, opacity: op, transform: `rotate(${rot}deg)` }}>
                <StrokeIcon size={ENV} glyph="envelope" color={hexMix('#0F0F10', '#FF0000', tint)} width={1.5} k={1} />
              </div>);
          }
          return (
            <React.Fragment key={b.key}>
              {bi === 1 && <div style={{ height: 1, background: 'rgba(9,11,11,0.08)', ...MOTION.rise(T, laneIn) }}></div>}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', ...R(0.06) }}>
                  <LogoName src={logos[bi]} name={b.name} size={64} font={40} />
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 14 }}>
                    <span style={{ fontSize: 88, fontWeight: 300, letterSpacing: '-0.03em', lineHeight: 1, fontVariantNumeric: 'tabular-nums', color: hexMix('#0F0F10', '#FF0000', red) }}>{n}%</span>
                    <span style={{ fontSize: 30, fontWeight: 500, color: PK.t3 }}>bounced</span>
                  </div>
                </div>
                <div style={{ position: 'relative', height: TRACK_H, ...R(0.14) }}>
                  <div style={{ position: 'absolute', left: 0, right: INBOX + 12, top: TRACK_H / 2 - 1, height: 0, borderTop: '2px dashed #D9DADB' }}></div>
                  <div style={{ position: 'absolute', right: 0, top: (TRACK_H - INBOX) / 2, transformOrigin: '50% 70%', transform: inboxWiggle(T, sendAt, step, travel, LANE_BOUNCE[bi]) }}>
                    <StrokeIcon size={INBOX} glyph="inboxTray" color={PK.ink} width={1.3} k={MOTION.ease(T, laneIn + 0.1, 1.0, EASE_INOUT)} />
                  </div>
                  {envs}
                </div>
              </div>
            </React.Fragment>);
        })}
      </GlassCard>
    </div>);
}

// ── Version D · Columns (simple vertical bar graph) ──
function ColumnsView({ T, at, glass, logos, OUT }) {
  const W = 1120, H = 860, MAX = 40, PLOT_H = 460, BAR_W = 240, COL_W = 400;
  const IN = at[0] + 0.1;
  return (
    <div style={{ position: 'absolute', left: (1920 - W) / 2, top: (1080 - H) / 2, width: W, height: H, ...MOTION.enter(T, IN, OUT) }}>
      <GlassCard radius={40} fill={glass} style={{ position: 'absolute', inset: 0, padding: '56px 56px 48px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ position: 'relative', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: 80, height: PLOT_H + 140 }}>
          {T_BRANDS.map((b, bi) => {
            const colIn = at[bi] + 0.1, R = d => MOTION.rise(T, colIn + d);
            const growAt = colIn + 0.35, growDur = b.rate > 5 ? 1.2 : 0.6;
            const k = MOTION.ease(T, growAt, growDur);
            const h = Math.max(PLOT_H * (b.rate / MAX) * k, k > 0 ? 6 : 0);
            const red = b.punch ? MOTION.ease(T, growAt + growDur - 0.1, 0.4) : 0;
            return (
              <div key={b.key} style={{ width: COL_W, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, opacity: Math.min(1, k * 3), transform: `translateY(${(1 - Math.min(1, k * 2)) * 16}px)` }}>
                  <span style={{ fontSize: 120, fontWeight: 300, letterSpacing: '-0.03em', lineHeight: 1, fontVariantNumeric: 'tabular-nums', color: hexMix('#0F0F10', '#FF0000', red) }}>{Math.round(b.rate * k)}%</span>
                </div>
                <div style={{ width: BAR_W, height: h, borderRadius: '20px 20px 6px 6px', background: b.punch ? '#FF0000' : '#0F0F10', ...R(0) }}></div>
              </div>);
          })}
        </div>
        <div style={{ width: COL_W * 2 + 80 + 80, height: 2, background: '#E1E2E3', ...MOTION.rise(T, IN + 0.08) }}></div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 80, paddingTop: 32 }}>
          {T_BRANDS.map((b, bi) => (
            <div key={b.key} style={{ width: COL_W, display: 'flex', justifyContent: 'center', ...MOTION.rise(T, at[bi] + 0.16) }}>
              <LogoName src={logos[bi]} name={b.name} size={64} font={40} />
            </div>))}
        </div>
      </GlassCard>
    </div>);
}

function PieceT({ backdrop, glass = 0.78, variant, version }) {
  version = version || variant || 'Dot grid';
  const { T, CUES, time } = useComposition();
  const at = [CUES['Seamless AI'], CUES['Prospeo']];
  const OUT = at[1] + 4;
  const logos = [useDataUrlT(T_BRANDS[0].logo), useDataUrlT(T_BRANDS[1].logo)];
  const View = version === 'Bars' ? BarsView : version === 'Lanes' ? LanesView : version === 'Columns' ? ColumnsView : GridView;
  return (
    <Frame backdrop={backdrop} label={`T · ${version} · ${Math.floor(time)}s`}>
      <View T={T} at={at} glass={glass} logos={logos} OUT={OUT} />
    </Frame>);
}

window.SampleTApp = makeSampleApp(PieceT, 'prospeo_bounce-rate', { glass: true, variant: { key: 'version', label: 'Version', options: ['Dot grid', 'Bars', 'Columns', 'Lanes'] } });
