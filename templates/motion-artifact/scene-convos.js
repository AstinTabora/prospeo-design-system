// "For a sales rep making a hundred dials a day, that's fourteen more conversations with the same list, and the same effort."
// Floating (right of the speaker, 96px from the edge). Pick: 'A' stat card · 'B' dial grid · 'C' typographic · 'ALL' the three side by side, labelled, to compare.
const CV_VARIANT = 'B';
// Beats: 0.1 in · 0.3 "a hundred dials a day" · 2.4 "fourteen more conversations" · 4.0 "same list" · 4.9 "same effort" · 6.6 out
const CV = { IN: 0.1, DIALS: 0.3, MORE: 2.4, LIST: 4.0, EFFORT: 4.9, OUT: 6.6 };
// the 14 dials (of 100) that turn into conversations, spread across the grid
const CV_HITS = [3, 11, 17, 26, 32, 38, 45, 51, 59, 64, 72, 78, 85, 93];
function cvBuild(kit, V, root) {
  const P = window.PX, st = { V };
  const q = s => root.querySelector(s), qe = s => [...root.querySelectorAll(s)];
  const SH = 'text-shadow:0 2px 14px rgba(0,0,0,.35)';
  // check pill: dark (on black glass) or light (white glass, for over footage)
  const pill = (label, dark) => '<div class="cv-p" style="display:flex;align-items:center;gap:10px;height:52px;padding:0 24px 0 16px;border-radius:26px;box-sizing:border-box;font-size:24px;font-weight:500;white-space:nowrap;' +
    (dark ? 'background:color-mix(in srgb, var(--ground) 14%, transparent);color:var(--ground)' : 'background:color-mix(in srgb, var(--ground) 86%, transparent);color:var(--second);box-shadow:0 1px 2px rgba(15,15,16,.06), 0 8px 20px rgba(0,0,0,.2)') + '">' +
    '<span style="display:flex;color:' + (dark ? '#5fd48c' : '#007e42') + '">' + P.icon('check', 28, 2.4) + '</span><span>' + label + '</span></div>';
  let h = '<div class="ground">';
  if (V === 'A') {
    // A · Stat card (black glass): "100 dials a day" / +14 more conversations / Same list · Same effort
    h += '<div class="cv-a cv-card" style="right:96px;top:351px;width:520px;height:378px;color:var(--ground)">' + P.glass('', 'inset:0;border-radius:40px', '', true) +
      '<div class="cv-a cv-h" style="left:40px;top:40px;display:flex;align-items:center;gap:14px;color:#c9cdd0">' + P.icon('phone', 40, 1.6) + '<span style="font-size:30px;font-weight:500;letter-spacing:-0.01em;line-height:1;white-space:nowrap">100 dials a day</span></div>' +
      '<div class="cv-a" style="left:40px;right:40px;top:108px;height:2px;background:color-mix(in srgb, var(--ground) 16%, transparent)"></div>' +
      '<div class="cv-a cv-big" style="left:40px;top:132px;display:flex;align-items:center;gap:22px"><span class="cv-n cv-num" style="font-size:132px">+14</span>' +
        '<span style="font-size:32px;font-weight:500;letter-spacing:-0.01em;line-height:1.15;white-space:nowrap">more<br>conversations</span></div>' +
      '<div class="cv-a" style="left:40px;top:286px;display:flex;gap:12px">' + pill('Same list', true) + pill('Same effort', true) + '</div></div>';
  } else if (V === 'B') {
    // B · Dial grid (black glass): 100 dots fill in as the dials; 14 of them light up green as conversations while +14 counts
    let dots = '';
    for (let i = 0; i < 100; i++) dots += '<div class="cv-dot" style="width:16px;height:16px;border-radius:999px;background:color-mix(in srgb, var(--ground) 22%, transparent)"></div>';
    h += '<div class="cv-a cv-card" style="right:96px;top:350px;width:640px;height:380px;color:var(--ground)">' + P.glass('', 'inset:0;border-radius:40px', '', true) +
      '<div class="cv-a cv-h" style="left:40px;top:40px;display:flex;align-items:center;gap:14px;color:#c9cdd0">' + P.icon('phone', 40, 1.6) + '<span style="font-size:30px;font-weight:500;letter-spacing:-0.01em;line-height:1;white-space:nowrap">100 dials a day</span></div>' +
      '<div class="cv-a" style="left:40px;top:108px;display:grid;grid-template-columns:repeat(10,16px);gap:8px">' + dots + '</div>' +
      '<div class="cv-a cv-big" style="left:316px;top:112px"><span class="cv-n cv-num" style="display:block;font-size:120px">+14</span>' +
        '<span style="display:block;margin-top:10px;font-size:30px;font-weight:500;letter-spacing:-0.01em;line-height:1;white-space:nowrap">more conversations</span></div>' +
      [['Same list', 278], ['Same effort', 316]].map(r => '<div class="cv-a cv-pl" style="left:316px;top:' + r[1] + 'px;display:flex;align-items:center;gap:10px;font-size:24px;font-weight:500;line-height:1;color:#c9cdd0;white-space:nowrap"><span style="display:flex;color:#5fd48c">' + P.icon('check', 28, 2.4) + '</span>' + r[0] + '</div>').join('') + '</div>';
  } else {
    // C · Typographic (no box, over footage): [phone] 100 dials a day / +14 more conversations / Same list · Same effort pills
    h += '<div class="cv-a cv-card" style="right:96px;top:338px;display:flex;flex-direction:column;align-items:flex-end;gap:18px;color:var(--ground)">' +
      '<div class="cv-h" style="display:flex;align-items:center;gap:14px;' + SH + '"><span style="filter:drop-shadow(0 2px 8px rgba(0,0,0,.3));display:flex">' + P.icon('phone', 48, 1.6) + '</span><span style="font-size:42px;font-weight:500;letter-spacing:-0.02em;line-height:1;white-space:nowrap">100 dials a day</span></div>' +
      '<div class="cv-big" style="display:flex;align-items:center;gap:24px;' + SH + '"><span class="cv-n cv-num" style="font-size:176px">+14</span>' +
        '<span style="font-size:46px;font-weight:500;letter-spacing:-0.02em;line-height:1.1;white-space:nowrap">more<br>conversations</span></div>' +
      '<div style="display:flex;gap:12px">' + pill('Same list', false) + pill('Same effort', false) + '</div></div>';
  }
  root.append(kit.h(h + '</div>'));
  st.card = q('.cv-card').style; st.h = q('.cv-h').style; st.big = q('.cv-big').style; st.num = q('.cv-num');
  st.pills = qe(V === 'B' ? '.cv-pl' : '.cv-p').map(e => e.style);
  if (V === 'B') st.dots = qe('.cv-dot').map(e => e.style);
  // fixed-width number (no jitter while counting)
  st.num.style.minWidth = '1.44em'; // fixed slot sized to "+14" in General Sans, so nothing shifts while it counts
  return st;
}
function cvRender(st, t) {
  const P = window.PX;
  if (st.V === 'C') { const out = P.sharp(P.prog(t, CV.OUT, 0.25)); st.card.opacity = (1 - out).toFixed(4); st.card.transform = 'translateY(' + (out * 8).toFixed(2) + 'px)'; }
  else P.enter(st.card, t, CV.IN, CV.OUT);
  // B: the card starts compact around the 100 dials, then widens (to the left) to make room for +14
  if (st.V === 'B') st.card.width = (328 + 312 * P.ease(t, CV.MORE - 0.75, 0.5)).toFixed(2) + 'px';
  P.rise(st.h, t, CV.IN + 0.1, 56);
  // "+14 more conversations" lands on its line and counts up
  // in B, +14 rises while the card is still widening (no empty gap), and the count and green dots start with it
  const lead = st.V === 'B' ? 0.3 : 0;
  P.rise(st.big, t, CV.MORE - (st.V === 'B' ? 0.5 : 0.1), 56);
  st.num.textContent = '+' + Math.round(14 * P.ease(t, CV.MORE - lead, st.V === 'B' ? 0.95 : 0.9));
  // Same list, then Same effort, each on its words
  [CV.LIST, CV.EFFORT].forEach((at, i) => P.rise(st.pills[i], t, at, st.V === 'B' ? 40 : 24, st.V === 'B' ? 0.65 : 0.4));
  if (st.V === 'B') {
    // the 100 dials tick in quickly, row by row
    st.dots.forEach((s, i) => { s.opacity = P.ease(t, CV.DIALS + 0.2 + i * 0.012, 0.2).toFixed(4); });
    // the 14 conversations: each stays a grey dot until its turn, then turns green
    CV_HITS.forEach((d, j) => { const s = st.dots[d], k = P.ease(t, CV.MORE - lead + j * 0.065, 0.2); s.background = 'color-mix(in srgb, #5fd48c ' + (k * 100).toFixed(1) + '%, color-mix(in srgb, var(--ground) 22%, transparent))'; });
  }
}
kit.scene('convos', {
  init(kit) {
    kit.css('.cv-a{position:absolute}.cv-n{font-weight:400;letter-spacing:-0.03em;line-height:1;font-variant-numeric:tabular-nums;white-space:nowrap;font-family:"GeneralSans-Regular", var(--sans, system-ui, sans-serif)}');
    const LABEL = { A: 'A · Stat card', B: 'B · Dial grid', C: 'C · Typographic' };
    this.st = [];
    if (CV_VARIANT === 'ALL') {
      ['A', 'B', 'C'].forEach((V, i) => {
        kit.stage.append(kit.h('<div class="cv-a" style="left:' + (i * 640) + 'px;top:288px;width:640px;text-align:center;font-size:30px;font-weight:500;letter-spacing:-0.01em;color:var(--ground);text-shadow:0 2px 12px rgba(0,0,0,.35)">' + LABEL[V] + '</div>'));
        const root = kit.h('<div class="cv-a" style="left:' + (i * 640) + 'px;top:360px;width:1920px;height:1080px;transform:scale(0.33333);transform-origin:0 0;outline:3px dashed color-mix(in srgb, var(--ground) 25%, transparent);outline-offset:-3px"></div>');
        kit.stage.append(root);
        this.st.push(cvBuild(kit, V, root));
      });
    } else {
      const root = kit.h('<div class="cv-a" style="inset:0"></div>');
      kit.stage.append(root);
      this.st.push(cvBuild(kit, CV_VARIANT, root));
    }
  },
  render(t) { this.st.forEach(st => cvRender(st, t)); },
});
