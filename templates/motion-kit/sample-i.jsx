// Sample I — Real cost (list only): Sample H without the total column.
const H_ROWS = [
  { label: 'Base plan', glyph: 'tag' },
  { label: 'AI Assistant', glyph: 'sparkle', tint: PK.purple },
  { label: 'Data enrichment', glyph: 'data', tint: PK.find },
  { label: 'Autopilot', glyph: 'bolt', tint: PK.orange },
  { label: 'Buyer intent', glyph: 'trend', tint: PK.phone },
  { label: 'Credit packs', glyph: 'coin', tint: PK.email },
];
const H_SKEL = [180, 220, 280, 190, 230, 240];
const H_SEG = [
  { bg: 'linear-gradient(180deg,#5D6265,#494D50)', ring: 'rgba(9,11,11,0.1)' },
  { bg: 'linear-gradient(180deg,#FF5252,#D6001F)', ring: 'rgba(126,0,22,0.25)' },
  { bg: 'linear-gradient(180deg,#FFB3B3,#FF8080)', ring: 'rgba(184,0,30,0.22)' },
];
const money = v => Math.round(v).toLocaleString('en-US');

function Swap({ k, a, b, align = 'flex-end' }) {
  return (
    <div style={{ position: 'relative', display: 'grid', justifyItems: align === 'flex-end' ? 'end' : 'start', alignItems: 'center' }}>
      <div style={{ gridArea: '1/1', opacity: 1 - k, transform: `translateY(${-k * 8}px)` }}>{a}</div>
      <div style={{ gridArea: '1/1', opacity: k, transform: `translateY(${(1 - k) * 10}px)` }}>{b}</div>
    </div>);
}

// Inlined as a data URL so the PNG survives the SVG-rasterised export.
function useDataUrl(path) {
  const [src, setSrc] = React.useState(window.__dataUrls?.[path] || path);
  React.useEffect(() => {
    if (window.__dataUrls?.[path]) return;
    fetch(path).then(r => r.blob()).then(b => new Promise(res => { const fr = new FileReader(); fr.onload = () => res(fr.result); fr.readAsDataURL(b); }))
      .then(u => { (window.__dataUrls = window.__dataUrls || {})[path] = u; setSrc(u); }).catch(() => {});
  }, [path]);
  return src;
}
function LogoTile({ src, size, style }) {
  return <div style={{ width: size, height: size, flexShrink: 0, ...style }}><img src={src} alt="seamless.ai" style={{ width: size, height: size, display: 'block', borderRadius: Math.round(size * 0.22), boxShadow: '0 1px 2px rgba(15,15,16,0.06), 0 6px 16px rgba(15,15,16,0.10)' }} /></div>;
}

function PieceI({ backdrop, layout, variant = 'Right', glass = 0.78 }) {
  const { T, CUES, time } = useComposition();
  const logoSrc = useDataUrl('assets/seamless-ai-logo.png');
  const A = CUES['Add-ons'], B = CUES['Buyer intent'], C = CUES['Credit packs'], D = CUES['Seventeen'];
  const IN = A + 0.6, OUT = D + 8.4;
  const w = { four: A + 4.1, items: [A + 7.8, A + 8.5, A + 9.3, A + 10.0], five: B + 3.4, credit: C + 1.9, three: C + 6.0, nine: D + 0.75, seventeen: D + 4.9 };
  const fs = layout !== 'Half screen';
  const measRef = React.useRef(null);
  const [numEm, setNumEm] = React.useState(3.7);
  React.useLayoutEffect(() => { const el = measRef.current; if (!el) return; const v = el.offsetWidth / 100; if (v > 0 && Math.abs(v - numEm) > 0.005) setNumEm(v); });
  const numAvail = fs ? 610 : 720;
  const S = fs
    ? { rowH: 96, tile: 72, label: 40, side: 34, badge: 26, num: 140, per: 34, barH: 48, barMax: 600, legend: 24, chip: 28 }
    : { rowH: 66, tile: 52, label: 32, side: 30, badge: 22, num: 120, per: 30, barH: 40, barMax: 680, legend: 22, chip: 24 };
  const R = at => MOTION.rise(T, at);

  const e5 = MOTION.ease(T, w.five, 0.9, EASE_INOUT), e3 = MOTION.ease(T, w.three, 0.9, EASE_INOUT);
  const eBase = MOTION.ease(T, IN + 0.35, 0.7, EASE_INOUT);
  const total = 9000 + 5000 * e5 + 3000 * e3;
  const fin = MOTION.ease(T, w.seventeen, 0.3);
  const numColor = `rgb(${Math.round(lerp(15, 255, fin))},${Math.round(lerp(15, 0, fin))},${Math.round(lerp(16, 0, fin))})`;

  const win = (a, b) => MOTION.ease(T, a, 0.35) * (1 - MOTION.ease(T, b, 0.35));
  // Focus hands off row to row; the dim level stays constant through handoffs (no flash).
  const focus = [win(w.nine - 0.2, w.seventeen), 0, 0, 0, win(B, w.credit - 0.3), win(w.credit - 0.3, w.nine - 0.2)];
  const anyF = win(B, w.seventeen);

  // Each add-on arrives already lit, on its own word — no grey placeholder rows.
  const litAt = [IN + 0.3, ...w.items, w.credit];
  const appear = [IN + 0.2, ...w.items.map(t => t - 0.05), w.credit - 0.05];

  const badge = (text) => <span style={{ fontSize: S.badge, fontWeight: 500, color: PK.t2, background: PK.chip, borderRadius: 999, padding: '6px 16px', whiteSpace: 'nowrap' }}>{text}</span>;
  const price = (text, color = PK.ink) => <span style={{ fontSize: S.side, fontWeight: 500, letterSpacing: '-0.01em', fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap', color }}>{text}</span>;

  const row = (i) => {
    const it = H_ROWS[i], k = MOTION.ease(T, litAt[i], 0.25);
    let right;
    if (i === 0) right = <div style={{ opacity: k }}>{price('$9,000')}</div>;
    else if (i === 4) right = <Swap k={MOTION.ease(T, w.five, 0.3)} a={<div style={{ opacity: k }}>{badge('Add-on')}</div>} b={price('$5,000', hexMix('#0F0F10', '#FF0000', MOTION.ease(T, w.five + 0.12, 0.2) * (1 - MOTION.ease(T, w.five + 0.9, 0.6, EASE_INOUT))))} />;
    else if (i === 5) right = <Swap k={MOTION.ease(T, w.three, 0.3)} a={<Skel w={110} h={Math.round(S.side * 0.42)} />} b={price('$3,000', hexMix('#0F0F10', '#FF0000', MOTION.ease(T, w.three + 0.12, 0.2) * (1 - MOTION.ease(T, w.three + 0.9, 0.6, EASE_INOUT))))} />;
    else right = <div style={{ opacity: k }}>{badge('Add-on')}</div>;
    const sp = i === 4 ? prog(T, w.five + 0.12, 0.42) : (i === 5 ? prog(T, w.three + 0.12, 0.42) : 0);
    const shake = sp > 0 && sp < 1 ? Math.sin(sp * Math.PI * 6) * 7 * Math.pow(1 - sp, 2) : 0;
    const flash = i === 4 ? MOTION.ease(T, w.five + 0.12, 0.2) * (1 - MOTION.ease(T, w.five + 0.9, 0.6, EASE_INOUT)) : (i === 5 ? MOTION.ease(T, w.three + 0.12, 0.2) * (1 - MOTION.ease(T, w.three + 0.9, 0.6, EASE_INOUT)) : 0);
    const rowBg = flash > 0 ? `rgba(${Math.round(lerp(9, 255, flash))},${Math.round(lerp(11, 0, flash))},${Math.round(lerp(11, 0, flash))},${lerp(0.045, 0.08, flash) * focus[i]})` : `rgba(9,11,11,${0.045 * focus[i]})`;
    return (
      <div key={i} style={R(appear[i])}>
        <div style={{ height: S.rowH, margin: '0 -16px', padding: '0 16px', borderRadius: 22, display: 'flex', alignItems: 'center', gap: fs ? 28 : 22, background: rowBg, opacity: 1 - 0.6 * clamp01(anyF - focus[i]), transform: `translateX(${shake}px)` }}>
          {i === 0 ? <LogoTile src={logoSrc} size={S.tile} style={MOTION.pop(T, litAt[0])} /> : <StrokeIcon size={S.tile} glyph={it.glyph} color={PK.ink} width={1.4} k={MOTION.ease(T, litAt[i], 0.7, EASE_INOUT)} />}
          <div style={{ flex: 1, minWidth: 0 }}><LabelSwap k={k} text={it.label} size={S.label} skelW={Math.round(H_SKEL[i] * (fs ? 1 : 0.8))} /></div>
          {right}
        </div>
      </div>);
  };
  const hair = (at) => <div style={{ height: 2, background: PK.hair, ...R(at) }}></div>;

  const addonsHead = (
    <div style={{ height: fs ? 64 : 48, display: 'flex', alignItems: 'center', gap: 14, ...R(w.four) }}>
      <span style={{ fontSize: S.badge + 4, fontWeight: 500, color: PK.t3 }}>Add-ons</span>
    </div>);

  // Card grows with its content: each slot's height eases open as it appears.
  const headH = fs ? 64 : 48;
  const slots = [
    ['row', 0, null], ['hair', null, w.four - 0.2], ['head', null, w.four - 0.2],
    ['row', 1, appear[1] - 0.2], ['row', 2, appear[2] - 0.2], ['row', 3, appear[3] - 0.2], ['row', 4, appear[4] - 0.2],
    ['hair', null, w.credit - 0.35], ['row', 5, appear[5] - 0.25],
  ].map(([t, i, at]) => {
    const full = t === 'row' ? S.rowH + (i === 0 ? (fs ? 14 : 10) : 0) : t === 'hair' ? 2 : headH;
    return { t, i, at, h: at == null ? full : full * MOTION.ease(T, at, 0.5, EASE_INOUT) };
  });
  const listH = slots.reduce((s, x) => s + x.h, 0);
  const list = (
    <div style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden', margin: '0 -16px', padding: '0 16px' }}>
      {slots.map((x, n) => (
        <div key={n} style={{ height: x.h, flexShrink: 0 }}>
          {x.t === 'row' ? row(x.i) : x.t === 'hair' ? hair(x.at + 0.2) : addonsHead}
        </div>))}
    </div>);

  const px = S.barMax / 17000;
  const segs = [9000 * eBase, 5000 * e5, 3000 * e3];
  let x = 0;
  const bar = segs.map((v, i) => {
    const wpx = v * px, g = i ? 4 * clamp01(v / 300) : 0, left = x + g;
    x = left + wpx;
    return { left, wpx, i };
  });
  const legendTxt = ['$9,000', '$5,000', '$3,000'], legendK = [eBase, e5, e3];

  const quoted = (
    <div style={{ ...MOTION.pop(T, w.nine), position: 'relative', display: 'flex', alignItems: 'center', gap: 10, background: PK.chip, borderRadius: 999, padding: '8px 20px', whiteSpace: 'nowrap', fontSize: S.chip, fontWeight: 500 }}>
      <span style={{ color: PK.t3 }}>Quoted</span><span style={{ color: PK.t2, fontVariantNumeric: 'tabular-nums' }}>$9,000</span>
      <div style={{ position: 'absolute', left: 14, right: 14, top: '50%', height: 3, marginTop: -1.5, borderRadius: 2, background: PK.red, transformOrigin: '0 50%', transform: `scaleX(${MOTION.ease(T, w.seventeen + 0.1, 0.35, EASE_INOUT)})` }}></div>
    </div>);

  const totalBlock = (
    <div style={{ display: 'flex', flexDirection: 'column', gap: fs ? 20 : 14 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20, minHeight: S.chip * 1.9, ...R(IN + 0.1) }}>
        <Swap align="flex-start" k={fin} a={<span style={{ fontSize: S.per, fontWeight: 500, color: PK.t3, whiteSpace: 'nowrap' }}>Total per year</span>} b={<span style={{ fontSize: S.per, fontWeight: 500, color: PK.ink, whiteSpace: 'nowrap' }}>Actual cost per year</span>} />
        {quoted}
      </div>
      <div style={{ ...R(IN + 0.18), position: 'relative', fontSize: Math.floor(numAvail / numEm), lineHeight: 1, fontWeight: 400, letterSpacing: '-0.03em', fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap', color: numColor }}>
        <span ref={measRef} style={{ position: 'absolute', left: 0, top: 0, visibility: 'hidden', fontSize: 100, letterSpacing: '-0.03em' }}>$17,000</span>
        <span style={{ color: PK.red }}>$</span>{money(Math.round(total / 10) * 10)}
      </div>
      <div style={{ ...R(IN + 0.26), display: 'flex', flexDirection: 'column', gap: 12, marginTop: fs ? 12 : 8 }}>
        <div style={{ position: 'relative', height: S.barH, width: S.barMax }}>
          {bar.map(b => <div key={b.i} style={{ position: 'absolute', left: b.left, top: 0, width: b.wpx, height: S.barH, borderRadius: 12, background: H_SEG[b.i].bg, boxShadow: `inset 0 1px 0 rgba(255,255,255,0.5), inset 0 0 0 1px ${H_SEG[b.i].ring}`, opacity: b.wpx > 1 ? 1 : 0 }}></div>)}
        </div>
        <div style={{ position: 'relative', height: S.legend * 1.3, width: S.barMax }}>
          {bar.map(b => <span key={b.i} style={{ position: 'absolute', left: b.i ? b.left + b.wpx / 2 : 0, transform: b.i ? 'translateX(-50%)' : 'none', fontSize: S.legend, fontWeight: 500, color: PK.t2, whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums', opacity: legendK[b.i] }}>{legendTxt[b.i]}</span>)}
        </div>
      </div>
    </div>);

  if (fs) return (
    <Frame backdrop={backdrop} label={`I · ${layout} · ${Math.floor(time)}s`}>
      <div style={{ position: 'absolute', left: 530, top: 540 - (listH + 112) / 2, width: 860, height: listH + 112, ...MOTION.enter(T, IN, OUT) }}>
        <GlassCard radius={40} fill={glass} style={{ position: 'absolute', inset: 0 }}>
          <div style={{ position: 'absolute', left: 64, top: 56, width: 732 }}>
            {list}
          </div>
        </GlassCard>
      </div>
    </Frame>);

  return (
    <Frame backdrop={backdrop} label={`I · ${layout} · ${Math.floor(time)}s`}>
      <div style={{ position: 'absolute', left: variant === 'Left' ? 96 : 1008, top: 540 - (listH + 96) / 2, width: 816, height: listH + 96, ...MOTION.enter(T, IN, OUT) }}>
        <GlassCard radius={40} fill={glass} style={{ position: 'absolute', inset: 0, padding: 48 }}>
          {list}
        </GlassCard>
      </div>
    </Frame>);
}

window.SampleIApp = makeSampleApp(PieceI, 'prospeo_real-cost-list', { layouts: ['Fullscreen', 'Half screen'], variant: { key: 'side', label: 'Half-screen side', options: ['Right', 'Left'] }, glass: true });
