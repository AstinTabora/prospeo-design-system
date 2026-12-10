// Lower third: [Set filters] + [Build list] + [Export]. White glass boxes, black glass "+" circles overlapping each join.
const LT_STEPS = [['filter', 'Set filters'], ['list', 'Build list'], ['download', 'Export']];
const LT_BOX = [0.1, 1.0, 1.9], LT_PLUS = [0.85, 1.75], LT_OUT = 5.5;
kit.scene('filters', {
  init(kit) {
    const P = window.PX;
    let row = '';
    LT_STEPS.forEach((s, i) => {
      if (i > 0) row += P.glass('filters-plus', 'position:relative;flex:none;width:72px;height:72px;border-radius:999px;margin:0 -28px;z-index:2;display:flex;align-items:center;justify-content:center', P.icon('plus', 40, 2, 'filters-pic'), true);
      row += P.glass('filters-box', 'position:relative;flex:none;width:408px;height:128px;border-radius:32px;box-sizing:border-box;display:flex;align-items:center;justify-content:center',
        '<div class="filters-in" style="display:flex;align-items:center;gap:18px">' + P.icon(s[0], 64, 1.4, 'filters-ic') + '<span class="t-label">' + s[1] + '</span></div>');
    });
    kit.stage.append(kit.h('<div class="ground"><div style="position:absolute;left:0;right:0;top:862px;height:128px;display:flex;align-items:center;justify-content:center">' + row + '</div></div>'));
    const qe = s => [...kit.stage.querySelectorAll(s)];
    this.box = qe('.filters-box').map(e => e.style);
    this.ins = qe('.filters-in').map(e => e.style);
    this.ic = qe('.filters-ic');
    this.plus = qe('.filters-plus').map(e => e.style);
    this.pic = qe('.filters-pic');
  },
  render(t) {
    const P = window.PX;
    for (let i = 0; i < 3; i++) {
      P.enter(this.box[i], t, LT_BOX[i], LT_OUT + i * 0.05);
      P.rise(this.ins[i], t, LT_BOX[i] + 0.06, 56);
      P.draw(this.ic[i], P.ease(t, LT_BOX[i] + 0.12, 0.9));
    }
    for (let i = 0; i < 2; i++) {
      P.enter(this.plus[i], t, LT_PLUS[i], LT_OUT + 0.02 + i * 0.05, 24);
      P.draw(this.pic[i], P.ease(t, LT_PLUS[i] + 0.08, 0.5));
    }
  },
});