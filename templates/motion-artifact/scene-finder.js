// "UpLead is just a lead finder. Not an all-in-one tool." — fullscreen title, white type over footage, black glass icon boxes.
// Pick: 'A' centred two lines · 'B' left-aligned editorial · 'C' labelled boxes · 'ALL' the three side by side, labelled, to compare.
const FD_VARIANT = 'A';
// Beats: 0.1 "UpLead is just a lead finder" · 1.6 "Not an all-in-one", then the three tools and "tool." carry straight on in the same 70 ms cascade · 5.6 out
const FD = { IN: 0.1, NOT: 1.6, OUT: 5.6 };
FD.BOX = FD.NOT + 4 * 0.07; FD.TOOL = FD.BOX + 3 * 0.07;
const FD_TOOLS = [['email', 'Email'], ['phone', 'Calls'], ['sequence', 'Sequences']];
function fdBuild(kit, V, root) {
  const P = window.PX, st = { V };
  const SH = 'text-shadow:0 2px 16px rgba(0,0,0,.35)';
  const W = (s, at) => '<span class="fd-r fd-t" data-at="' + at.toFixed(3) + '" style="display:inline-block">' + s + '</span>';
  const words = (s, at0) => s.split(' ').map((w, i) => W(w, at0 + i * 0.07)).join('');
  const logo = (size, at) => '<img class="fd-r" data-at="' + at.toFixed(3) + '" src="' + kit.assets.url('uplead-logo.png') + '" style="flex:none;width:' + size + 'px;height:' + size + 'px;border-radius:' + Math.round(size * 0.235) + 'px;display:block;box-shadow:0 6px 18px rgba(0,0,0,.3)">';
  // black glass icon box; its icon draws on just after it rises
  const box = (g, size, at, cap) => '<div class="fd-r" data-at="' + at.toFixed(3) + '" style="position:relative;flex:none;width:' + size + 'px;height:' + size + 'px">' +
    P.glass('', 'position:absolute;inset:0;border-radius:' + Math.round(size * 0.27) + 'px;display:flex;align-items:center;justify-content:center;color:var(--ground)', P.icon(g, Math.round(size * 0.6), 1.4, 'fd-ic'), true) +
    (cap ? '<span style="position:absolute;left:50%;top:' + (size + 18) + 'px;transform:translateX(-50%);font-size:28px;font-weight:500;letter-spacing:-0.01em;line-height:1;white-space:nowrap;color:color-mix(in srgb, var(--ground) 85%, transparent);' + SH + '">' + cap + '</span>' : '') + '</div>';
  const boxes = (size, gap, cap) => '<div style="display:flex;gap:' + gap + 'px">' + FD_TOOLS.map((tl, i) => box(tl[0], size, FD.BOX + i * 0.07, cap ? tl[1] : '')).join('') + '</div>';
  let h = '<div class="ground"><div class="fd-wrap" style="position:absolute;inset:0;color:var(--ground)">';
  if (V === 'A') {
    // A · Centred, two lines, the boxes sit inline in the second line
    h += '<div style="position:absolute;left:0;right:0;top:418px;display:flex;flex-direction:column;align-items:center;gap:40px;font-size:84px;font-weight:500;letter-spacing:-0.025em;line-height:1;white-space:nowrap;' + SH + '">' +
      '<div style="display:flex;align-items:center;gap:24px">' + logo(96, FD.IN) + '<div style="display:flex;gap:0.26em">' + words('UpLead is just a lead finder', FD.IN + 0.07) + '</div></div>' +
      '<div style="display:flex;align-items:center;gap:24px"><div style="display:flex;gap:0.26em">' + words('Not an all-in-one', FD.NOT) + '</div>' + boxes(108, 16) + W('tool.', FD.TOOL) + '</div></div>';
  } else if (V === 'B') {
    // B · Left-aligned editorial: "a lead finder." set large, the all-in-one line smaller underneath
    h += '<div style="position:absolute;left:160px;top:292px;display:flex;flex-direction:column;align-items:flex-start;gap:18px;font-weight:500;line-height:1;white-space:nowrap;' + SH + '">' +
      '<div style="display:flex;align-items:center;gap:20px;font-size:68px;letter-spacing:-0.02em">' + logo(80, FD.IN) + '<div style="display:flex;gap:0.26em">' + words('UpLead is just', FD.IN + 0.07) + '</div></div>' +
      '<div style="display:flex;gap:0.24em;font-size:168px;letter-spacing:-0.035em">' + words('a lead finder.', FD.IN + 0.3) + '</div>' +
      '<div style="display:flex;align-items:center;gap:20px;margin-top:22px;font-size:60px;letter-spacing:-0.02em;color:color-mix(in srgb, var(--ground) 92%, transparent)"><div style="display:flex;gap:0.26em">' + words('Not an all-in-one', FD.NOT) + '</div>' + boxes(84, 12) + W('tool.', FD.TOOL) + '</div></div>';
  } else {
    // C · Labelled boxes: the three tools are bigger, each captioned (Email, Calls, Sequences)
    h += '<div style="position:absolute;left:0;right:0;top:330px;display:flex;flex-direction:column;align-items:center;gap:64px;font-weight:500;line-height:1;white-space:nowrap;' + SH + '">' +
      '<div style="display:flex;align-items:center;gap:22px;font-size:76px;letter-spacing:-0.025em">' + logo(88, FD.IN) + '<div style="display:flex;gap:0.26em">' + words('UpLead is just a lead finder', FD.IN + 0.07) + '</div></div>' +
      '<div style="display:flex;align-items:center;gap:32px;font-size:76px;letter-spacing:-0.025em"><div style="display:flex;gap:0.26em">' + words('Not an all-in-one', FD.NOT) + '</div>' + boxes(144, 24, true) + W('tool.', FD.TOOL) + '</div></div>';
  }
  root.append(kit.h(h + '</div></div>'));
  st.wrap = root.querySelector('.fd-wrap').style;
  st.items = [...root.querySelectorAll('.fd-r')].map(e => ({ s: e.style, at: +e.dataset.at, ic: e.querySelector('.fd-ic'), txt: e.classList.contains('fd-t') }));
  return st;
}
function fdRender(st, t) {
  const P = window.PX;
  st.items.forEach(it => {
    P.rise(it.s, t, it.at, 40);
    if (it.ic) P.draw(it.ic, P.ease(t, it.at + 0.12, 0.7));
    // fill animator: each word starts red as it rises, then turns white once its entrance settles
    if (it.txt) it.s.color = P.mix('#ff0000', '#ffffff', P.ease(t, it.at + 0.12, 0.3));
  });
  // no card: everything exits with the 8px drop
  const out = P.sharp(P.prog(t, FD.OUT, 0.25));
  st.wrap.opacity = (1 - out).toFixed(4); st.wrap.transform = 'translateY(' + (out * 8).toFixed(2) + 'px)';
}
kit.scene('finder', {
  init(kit) {
    const LABEL = { A: 'A · Centred', B: 'B · Left-aligned', C: 'C · Labelled boxes' };
    this.st = [];
    if (FD_VARIANT === 'ALL') {
      ['A', 'B', 'C'].forEach((V, i) => {
        kit.stage.append(kit.h('<div style="position:absolute;left:' + (i * 640) + 'px;top:288px;width:640px;text-align:center;font-size:30px;font-weight:500;letter-spacing:-0.01em;color:var(--ground);text-shadow:0 2px 12px rgba(0,0,0,.35)">' + LABEL[V] + '</div>'));
        const root = kit.h('<div style="position:absolute;left:' + (i * 640) + 'px;top:360px;width:1920px;height:1080px;transform:scale(0.33333);transform-origin:0 0;overflow:hidden;outline:3px dashed color-mix(in srgb, var(--ground) 25%, transparent);outline-offset:-3px"></div>');
        kit.stage.append(root);
        this.st.push(fdBuild(kit, V, root));
      });
    } else {
      const root = kit.h('<div style="position:absolute;inset:0"></div>');
      kit.stage.append(root);
      this.st.push(fdBuild(kit, FD_VARIANT, root));
    }
  },
  render(t) { this.st.forEach(st => fdRender(st, t)); },
});
