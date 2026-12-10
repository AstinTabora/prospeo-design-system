// "After UpLead gives you a contact, you can't email or call your contacts inside of the platform" — floating (right of the speaker, 96px from the edge), no boxes.
// One paragraph: "After [logo] UpLead gives you a contact" rises in on its own (centred), then slides up as the icons and the rest come in below it.
// Pick: 'A' crossed-out icons · 'B' struck-out words · 'ALL' the two side by side, labelled, to compare.
const NC_VARIANT = 'A';
// Beats: 0.1 "After UpLead gives you a contact" · 2.8 it slides up · 3.1 icons in · 3.7 "email" · 4.2 "call" · 7.1 out
const NC = { PRE: 0.1, MOVE: 2.8, IN: 3.1, AT: [3.7, 4.2], OUT: 7.1 };
const NC_LIFT = 147; // how far below its final spot the opening line sits while it plays alone (centres it on the frame)
const NC_RED = 'background:#3d1517;color:#ffb3b5;border:1.5px solid rgba(255,0,0,.35);box-shadow:0 1px 2px rgba(15,15,16,.08), 0 8px 20px rgba(0,0,0,.22)'; // Red glass
function ncShake(P, t, at) { const q = P.prog(t, at, 0.42); return q > 0 && q < 1 ? 7 * Math.sin(2 * Math.PI * 3 * q) * (1 - q) : 0; }
function ncBuild(kit, V, root) {
  const P = window.PX, st = { V };
  const q = s => root.querySelector(s), qe = s => [...root.querySelectorAll(s)];
  const SH = 'text-shadow:0 2px 14px rgba(0,0,0,.35)', ISH = 'filter:drop-shadow(0 2px 10px rgba(0,0,0,.3))';
  let h = '<div class="ground">';
  if (V === 'A') {
    // A · Crossed-out icons: a big email and phone icon, each gets a Red glass X that buzzes in, then the line underneath
    const W = x => '<span class="nc-w" style="display:inline-block">' + x + '</span>';
    h += '<div class="nc-a nc-wrap" style="right:96px;top:367px;display:flex;flex-direction:column;align-items:flex-end;gap:30px;color:var(--ground)">' +
      '<div class="nc-l0" style="display:flex;align-items:center;gap:14px;height:52px;font-size:44px;font-weight:500;letter-spacing:-0.02em;line-height:1;white-space:nowrap;' + SH + '">' +
        W('After') + '<img class="nc-w" src="' + kit.assets.url('uplead-logo.png') + '" style="width:52px;height:52px;border-radius:12px;display:block;box-shadow:0 4px 14px rgba(0,0,0,.3)">' +
        W('UpLead') + W('gives') + W('you') + W('a') + W('contact') + '</div>' +
      '<div style="display:flex;gap:44px;padding-right:16px">' +
      ['email', 'phone'].map(g => '<div class="nc-ic" style="position:relative;width:132px;height:132px"><div style="' + ISH + '">' + P.icon(g, 132, 1.3, 'nc-g') + '</div>' +
        '<div class="nc-a nc-x" style="right:-14px;bottom:-6px;width:56px;height:56px;box-sizing:border-box;border-radius:999px;' + NC_RED + ';display:flex;align-items:center;justify-content:center">' + P.icon('close', 34, 2.6, 'nc-xi') + '</div></div>').join('') + '</div>' +
      '<div style="display:flex;flex-direction:column;align-items:flex-end;gap:12px;' + SH + '">' +
        '<span class="nc-l1" style="font-size:56px;font-weight:500;letter-spacing:-0.02em;line-height:1;white-space:nowrap">Can’t email or call</span>' +
        '<span class="nc-l2" style="font-size:34px;font-weight:500;letter-spacing:-0.01em;line-height:1;white-space:nowrap;color:color-mix(in srgb, var(--ground) 88%, transparent)">your contacts inside the platform</span></div></div>';
  } else {
    // B · Struck-out words: "You can't" / [icon] Email / [icon] Call, each struck through in red as it's said, then the rest of the line
    const row = (g, w) => '<div class="nc-row" style="display:flex;align-items:center;gap:22px"><div style="' + ISH + '">' + P.icon(g, 88, 1.4) + '</div>' +
      '<span class="nc-lab" style="position:relative;display:inline-block;font-size:104px;font-weight:500;letter-spacing:-0.03em;line-height:1;white-space:nowrap;' + SH + '">' + w +
      '<span class="nc-a nc-strike" style="left:-6px;top:54%;height:6px;margin-top:-3px;width:0;border-radius:6px;background:#c2474b;box-shadow:0 2px 8px rgba(0,0,0,.25)"></span></span></div>';
    h += '<div class="nc-a nc-wrap" style="right:96px;top:318px;display:flex;flex-direction:column;align-items:flex-end;gap:14px;color:var(--ground)">' +
      '<span class="nc-l1" style="font-size:44px;font-weight:500;letter-spacing:-0.02em;line-height:1;white-space:nowrap;' + SH + '">You can’t</span>' +
      row('email', 'Email') + row('phone', 'Call') +
      '<span class="nc-l2" style="margin-top:6px;font-size:36px;font-weight:500;letter-spacing:-0.01em;line-height:1;white-space:nowrap;color:color-mix(in srgb, var(--ground) 88%, transparent);' + SH + '">your contacts inside the platform</span></div>';
  }
  root.append(kit.h(h + '</div>'));
  st.wrap = q('.nc-wrap').style; st.l1 = q('.nc-l1').style; st.l2 = q('.nc-l2').style;
  if (V === 'A') { st.l0 = q('.nc-l0').style; st.ws = qe('.nc-w').map(e => e.style); st.ics = qe('.nc-ic').map(e => e.style); st.gs = qe('.nc-g'); st.xs = qe('.nc-x').map(e => e.style); st.xi = qe('.nc-xi'); }
  else { st.rows = qe('.nc-row').map(e => e.style); st.labs = qe('.nc-lab').map(e => e.style); st.strikes = qe('.nc-strike').map(e => e.style); }
  return st;
}
function ncRender(st, t) {
  const P = window.PX;
  // no box: the group simply exits with the 8px drop
  const out = P.sharp(P.prog(t, NC.OUT, 0.25));
  st.wrap.opacity = (1 - out).toFixed(4); st.wrap.transform = 'translateY(' + (out * 8).toFixed(2) + 'px)';
  if (st.V === 'A') {
    // the opening line: words rise in left to right, then the line slides up into its header spot
    st.ws.forEach((s, i) => P.rise(s, t, NC.PRE + i * 0.07, 40));
    st.l0.transform = 'translateY(' + (NC_LIFT * (1 - P.ease(t, NC.MOVE, 0.6))).toFixed(2) + 'px)';
    st.ics.forEach((s, i) => { P.rise(s, t, NC.IN + i * 0.1, 56); P.draw(st.gs[i], P.ease(t, NC.IN + 0.05 + i * 0.1, 0.8)); });
    NC.AT.forEach((at, i) => {
      P.rise(st.xs[i], t, at, 24, 0.35); P.draw(st.xi[i], P.ease(t, at + 0.05, 0.45));
      // icon and its X buzz together
      st.ics[i].transform += ' translateX(' + ncShake(P, t, at + 0.3).toFixed(2) + 'px)';
    });
    P.rise(st.l1, t, NC.IN + 0.3, 56); P.rise(st.l2, t, NC.IN + 0.4, 56);
  } else {
    P.rise(st.l1, t, NC.IN, 40);
    st.rows.forEach((s, i) => P.rise(s, t, NC.IN + 0.08 + i * 0.08, 56));
    NC.AT.forEach((at, i) => {
      const k = P.ease(t, at + 0.05, 0.4);
      st.strikes[i].width = 'calc(' + (k * 100).toFixed(2) + '% + ' + (12 * k).toFixed(2) + 'px)';
      st.labs[i].color = P.mix('#ffffff', '#a3a5a8', P.ease(t, at + 0.3, 0.4));
      st.rows[i].transform += ' translateX(' + ncShake(P, t, at + 0.3).toFixed(2) + 'px)';
    });
    P.rise(st.l2, t, NC.IN + 0.3, 56);
  }
}
kit.scene('nocall', {
  init(kit) {
    kit.css('.nc-a{position:absolute}');
    const LABEL = { A: 'A · Crossed-out icons', B: 'B · Struck-out words' };
    this.st = [];
    if (NC_VARIANT === 'ALL') {
      ['A', 'B'].forEach((V, i) => {
        kit.stage.append(kit.h('<div class="nc-a" style="left:' + (i * 960) + 'px;top:196px;width:960px;text-align:center;font-size:34px;font-weight:500;letter-spacing:-0.01em;color:var(--ground);text-shadow:0 2px 12px rgba(0,0,0,.35)">' + LABEL[V] + '</div>'));
        const root = kit.h('<div class="nc-a" style="left:' + (i * 960) + 'px;top:270px;width:1920px;height:1080px;transform:scale(0.5);transform-origin:0 0;outline:3px dashed color-mix(in srgb, var(--ground) 25%, transparent);outline-offset:-3px"></div>');
        kit.stage.append(root);
        this.st.push(ncBuild(kit, V, root));
      });
    } else {
      const root = kit.h('<div class="nc-a" style="inset:0"></div>');
      kit.stage.append(root);
      this.st.push(ncBuild(kit, NC_VARIANT, root));
    }
  },
  render(t) { this.st.forEach(st => ncRender(st, t)); },
});
