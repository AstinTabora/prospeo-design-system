const HL_IN = 0.1, HL_OUT = 7.45;
kit.scene('headline', {
  init(kit) {
    const P = window.PX;
    kit.stage.append(kit.h('<div class="ground">' +
      '<div class="headline-card" style="position:absolute;left:260px;top:300px;width:1400px;height:480px">' +
      P.glass('', 'inset:0;border-radius:40px;padding:72px 80px;display:flex;flex-direction:column;justify-content:center;gap:44px',
        '<div class="words" style="position:relative;gap:6px">' +
        '<p class="line headline-l" style="color:var(--ground)">UpLead verifies the data</p>' +
        '<p class="line headline-l" style="color:var(--ground)">at the moment you export</p></div>' +
        '<div class="headline-okw" style="display:flex"><div class="ok" style="font-size:34px;padding:10px 24px 10px 16px;border-radius:14px">' + P.icon('check', 36, 2.4, 'headline-okic') + '<span>Verified on export</span></div></div>', true) +
      '</div></div>'));
    const q = s => kit.stage.querySelector(s);
    this.card = q('.headline-card').style;
    this.words = [];
    let i = 0;
    [...kit.stage.querySelectorAll('.headline-l')].forEach((el, li) => {
      const ws = el.textContent.split(' ');
      el.innerHTML = ws.map(w => '<span style="display:inline-block">' + kit.esc(w) + '</span>').join(' ');
      [...el.children].forEach((sp, j) => { this.words.push({ s: sp.style, at: HL_IN + 0.45 + (li ? 1.15 : 0) + j * 0.17 }); });
    });
    this.okw = q('.headline-okw').style;
    this.okic = q('.headline-okic');
  },
  render(t) {
    const P = window.PX;
    P.enter(this.card, t, HL_IN, HL_OUT);
    for (const w of this.words) w.s.opacity = t >= w.at ? '1' : '0';
    P.rise(this.okw, t, 2.65);
    P.draw(this.okic, P.ease(t, 2.85, 0.5));
  },
});