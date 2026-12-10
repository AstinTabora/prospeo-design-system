// "There's no email sequencing. There's no call dialer built-in" — floating (right of the speaker, 96px from the edge).
// Pick: 'A' feature card · 'B' struck-out boxes · 'ALL' the two side by side, labelled, to compare.
const NF_VARIANT = 'A';
// Beats: 0.1 in · 0.6 "no email sequencing" · 2.0 "no call dialer built-in" · 4.6 out
const NF = { IN: 0.1, AT: [0.6, 2.0], OUT: 4.6 };
const NF_ROWS = [['send', 'Email sequencing'], ['phone', 'Call dialer']];
function nfShake(P, t, at) { const q = P.prog(t, at, 0.42); return q > 0 && q < 1 ? 7 * Math.sin(2 * Math.PI * 3 * q) * (1 - q) : 0; }
function nfBuild(kit, V, root) {
  const P = window.PX, st = { V };
  const q = s => root.querySelector(s), qe = s => [...root.querySelectorAll(s)];
  const strike = (label, size, col, h) => '<span class="nf-lw" style="position:relative;display:inline-block;font-size:' + size + 'px;font-weight:500;letter-spacing:-0.02em;line-height:1;white-space:nowrap">' + label +
    '<span class="nf-a nf-strike" style="left:-4px;top:50%;height:' + h + 'px;margin-top:-' + (h / 2) + 'px;width:0;border-radius:' + h + 'px;background:' + col + '"></span></span>';
  let h = '<div class="ground">';
  if (V === 'A') {
    // A · Feature card (black glass): UpLead, then two feature rows that each get a red X and a strike-through as they're named
    h += '<div class="nf-a nf-card" style="right:96px;top:380px;width:600px;height:320px;color:var(--ground)">' + P.glass('', 'inset:0;border-radius:40px', '', true) +
      '<div class="nf-a nf-head" style="left:36px;top:36px;display:flex;align-items:center;gap:16px"><img src="' + kit.assets.url('uplead-logo.png') + '" style="width:48px;height:48px;border-radius:12px;display:block"><span style="font-size:30px;font-weight:500;letter-spacing:-0.02em;line-height:1">UpLead</span></div>' +
      '<div class="nf-a" style="left:36px;right:36px;top:108px;height:2px;background:color-mix(in srgb, var(--ground) 16%, transparent)"></div>';
    NF_ROWS.forEach((r, i) => {
      h += '<div class="nf-a nf-row" style="left:36px;right:36px;top:' + (132 + i * 88) + 'px;height:64px;display:flex;align-items:center;gap:20px;isolation:isolate">' +
        '<div class="nf-a nf-tint" style="left:-14px;right:-14px;top:-8px;bottom:-8px;border-radius:20px;background:rgba(255,70,70,.16);z-index:-1;opacity:0"></div>' +
        '<div style="flex:none;width:64px;height:64px;display:flex;align-items:center;justify-content:center;color:var(--ground)">' + P.icon(r[0], 60, 1.4) + '</div>' +
        '<span class="nf-lab" style="flex:1">' + strike(r[1], 30, '#c2474b', 3) + '</span>' +
        '<div class="nf-x" style="flex:none;width:52px;height:52px;box-sizing:border-box;border-radius:999px;background:#3d1517;color:#ffb3b5;border:1.5px solid rgba(255,0,0,.35);box-shadow:0 1px 2px rgba(15,15,16,.08), 0 8px 20px rgba(0,0,0,.22);display:flex;align-items:center;justify-content:center">' + P.icon('close', 32, 2.6, 'nf-xi') + '</div></div>';
    });
    h += '</div>';
  } else {
    // B · Struck-out boxes (black glass, stacked, right-aligned): each feature is crossed out in red and dims, a red X badge lands on its icon
    h += '<div class="nf-a" style="right:96px;top:428px;display:flex;flex-direction:column;align-items:flex-end;gap:16px">';
    NF_ROWS.forEach((r, i) => {
      h += '<div class="nf-box" style="position:relative">' + P.glass('', 'position:relative;height:104px;border-radius:32px;padding:0 44px 0 30px;display:flex;align-items:center;gap:22px;color:var(--ground)',
        '<div style="position:relative;flex:none;width:56px;height:56px">' + P.icon(r[0], 56, 1.5) +
          '<div class="nf-a nf-x" style="right:-8px;bottom:-6px;width:30px;height:30px;border-radius:999px;background:#c2474b;color:var(--ground);display:flex;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,.3)">' + P.icon('close', 20, 3) + '</div></div>' +
        '<span class="nf-lab">' + strike(r[1], 40, '#c2474b', 4) + '</span>', true) + '</div>';
    });
    h += '</div>';
  }
  root.append(kit.h(h + '</div>'));
  st.strikes = qe('.nf-strike').map(e => e.style); st.labs = qe('.nf-lab').map(e => e.style); st.xs = qe('.nf-x').map(e => e.style);
  if (V === 'A') { st.card = q('.nf-card').style; st.head = q('.nf-head').style; st.rows = qe('.nf-row').map(e => e.style); st.tints = qe('.nf-tint').map(e => e.style); st.xi = qe('.nf-xi'); }
  else st.boxes = qe('.nf-box').map(e => e.style);
  return st;
}
function nfRender(st, t) {
  const P = window.PX;
  if (st.V === 'A') {
    P.enter(st.card, t, NF.IN, NF.OUT);
    P.rise(st.head, t, NF.IN + 0.1, 56);
    st.rows.forEach((s, i) => P.rise(s, t, NF.IN + 0.18 + i * 0.08, 56));
  } else st.boxes.forEach((s, i) => P.enter(s, t, NF.IN + i * 0.12, NF.OUT + i * 0.04));
  NF.AT.forEach((at, i) => {
    // the X lands (and buzzes), the strike draws through the label, which fades back
    P.rise(st.xs[i], t, at, st.V === 'A' ? 24 : 16, 0.35);
    const buzz = ' translateX(' + nfShake(P, t, at + 0.3).toFixed(2) + 'px)';
    if (st.V === 'A') {
      // the whole row buzzes, with a red tint that flashes in on the buzz and fades out
      st.rows[i].transform += buzz;
      st.tints[i].opacity = (P.ease(t, at + 0.25, 0.15) * (1 - P.ease(t, at + 0.55, 0.7))).toFixed(4);
    } else st.xs[i].transform += buzz;
    if (st.V === 'A') P.draw(st.xi[i], P.ease(t, at + 0.05, 0.45));
    const k = P.ease(t, at + 0.1, 0.45);
    st.strikes[i].width = 'calc(' + (k * 100).toFixed(2) + '% + ' + (8 * k).toFixed(2) + 'px)';
    // the label fades back (colour only, so the red strike stays at full strength)
    const d = P.ease(t, at + 0.3, 0.4);
    st.labs[i].color = P.mix('#ffffff', '#86888b', d);
  });
}
kit.scene('nofeat', {
  init(kit) {
    kit.css('.nf-a{position:absolute}');
    const LABEL = { A: 'A · Feature card', B: 'B · Struck-out boxes' };
    this.st = [];
    if (NF_VARIANT === 'ALL') {
      ['A', 'B'].forEach((V, i) => {
        kit.stage.append(kit.h('<div class="nf-a" style="left:' + (i * 960) + 'px;top:196px;width:960px;text-align:center;font-size:34px;font-weight:500;letter-spacing:-0.01em;color:var(--ground);text-shadow:0 2px 12px rgba(0,0,0,.35)">' + LABEL[V] + '</div>'));
        // each tile shows the full 1920x1080 frame at half size, with a faint outline so the floating position reads
        const root = kit.h('<div class="nf-a" style="left:' + (i * 960) + 'px;top:270px;width:1920px;height:1080px;transform:scale(0.5);transform-origin:0 0;outline:3px dashed color-mix(in srgb, var(--ground) 25%, transparent);outline-offset:-3px"></div>');
        kit.stage.append(root);
        this.st.push(nfBuild(kit, V, root));
      });
    } else {
      const root = kit.h('<div class="nf-a" style="inset:0"></div>');
      kit.stage.append(root);
      this.st.push(nfBuild(kit, NF_VARIANT, root));
    }
  },
  render(t) { this.st.forEach(st => nfRender(st, t)); },
});
