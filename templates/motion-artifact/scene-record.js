const { seg } = kit;
kit.scene('record', {
  init(kit) {
    const P = window.PX;
    const row = (cls, glyph, label, masked, value) =>
      '<div class="record-row ' + cls + '" style="height:190px;padding:0 40px;display:flex;align-items:center;gap:28px">' +
      P.icon(glyph, 104, 1.18, 'record-ic') +
      '<div style="display:flex;flex-direction:column;gap:8px;flex:1;min-width:0"><span class="t-cap">' + label + '</span>' +
      '<div style="position:relative;height:58px"><span class="t-value record-mask" style="position:absolute;left:0;top:0;font-weight:400;color:var(--faint)">' + masked + '</span>' +
      '<span class="t-value record-val" style="position:absolute;left:0;top:0">' + value + '</span></div></div>' +
      '<div class="ok record-ok">' + P.icon('check', 28, 2.4, 'record-okic') + '<span>Verified</span></div></div>';
    kit.stage.append(kit.h('<div class="ground">' +
      '<div class="record-card" style="position:absolute;left:420px;top:184px;width:1080px;height:568px">' +
      P.glass('', 'inset:0;overflow:hidden',
        '<div class="record-in" style="height:184px;padding:0 40px;display:flex;align-items:center;gap:28px"><div class="ini" style="width:104px;height:104px;font-size:40px">MC</div><span class="t-title">Maya Chen</span></div>' +
        '<div class="hair record-in" style="margin:0 40px"></div>' +
        row('record-in', 'email', 'Email', 'm•••@••••••••.co', 'maya@northfield.co') +
        '<div class="hair record-in" style="margin:0 40px"></div>' +
        row('record-in', 'phone', 'Phone number', '+1 ••• ••• ••••', '+1 415 555 0187')) +
      '</div>' +
      '<div class="record-btnw" style="position:absolute;left:810px;top:800px;width:300px;height:96px"><div class="cta record-btn" style="width:100%;height:100%;font-size:40px">' + P.icon('download', 44, 1.6, 'record-dl') + '<span>Export</span></div></div>' +
      '</div>'));
    const q = s => kit.stage.querySelector(s), qa = s => [...kit.stage.querySelectorAll(s)];
    this.card = q('.record-card').style;
    this.ins = qa('.record-in').map(e => e.style);
    this.rows = qa('.record-row').map(e => ({ ic: e.querySelector('.record-ic'), mask: e.querySelector('.record-mask').style, val: e.querySelector('.record-val').style, ok: e.querySelector('.record-ok').style, okic: e.querySelector('.record-okic') }));
    this.btnw = q('.record-btnw').style;
    this.btn = q('.record-btn').style;
    this.dl = q('.record-dl');
    this.cur = kit.cursor();
    this.cur.keys = [{ t: 1.0, at: [1380, 1010] }, { t: 1.85, at: [985, 852], bow: 0.12 }];
    this.cur.clicks = [2.0];
    this.cur.visible = t => P.c01((t - 1.0) / 0.2) * (1 - seg(t, 2.55, 2.85));
  },
  render(t) {
    const P = window.PX, IN = -0.25, OUT = 7.45;
    P.enter(this.card, t, IN, OUT);
    this.ins.forEach((s, i) => P.rise(s, t, IN + 0.15 + i * 0.08));
    const reveal = [2.25, 2.85];
    this.rows.forEach((r, i) => {
      const at = reveal[i];
      P.draw(r.ic, P.ease(t, IN + 0.3 + i * 0.16, 0.7));
      r.ic.style.color = P.mix('#a3a8ab', '#0f0f10', P.ease(t, at - 0.1, 0.9));
      const k = P.ease(t, at, 0.8);
      r.mask.opacity = (1 - k).toFixed(4);
      r.val.opacity = k.toFixed(4);
      r.val.transform = 'translateY(' + ((1 - k) * 18).toFixed(2) + 'px)';
      const lit = P.ease(t, at + 0.3, 0.45);
      r.ok.opacity = lit.toFixed(4);
      r.ok.transform = 'scale(' + (0.9 + 0.1 * lit).toFixed(4) + ')';
      P.draw(r.okic, P.ease(t, at + 0.4, 0.5));
    });
    P.pop(this.btnw, t, 0.9);
    const x = P.sharp(P.prog(t, OUT, 0.25));
    this.btnw.opacity = (+this.btnw.opacity * (1 - x)).toFixed(4);
    const press = Math.sin(Math.PI * P.prog(t, 1.98, 0.2));
    this.btn.transform = 'translateY(' + (x * 8).toFixed(2) + 'px) scale(' + (1 - 0.04 * press).toFixed(4) + ')';
    P.draw(this.dl, P.ease(t, 1.0, 0.7));
    this.cur.render(t);
  },
});