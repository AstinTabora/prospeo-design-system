// Price per contact, lower third: [UpLead] 170 contacts | $99 plan | $0.58 per contact. Black glass; the bar grows as each figure lands.
const PL_IN = 0.1, PL_OUT = 6.6, PL_AT = [0.3, 1.6, 2.9], PL_HIT = 3.75;
const PL_STATS = [[170, 85, 0, '', 'contacts'], [99, 49, 0, '$', 'plan'], [0.58, 0.29, 2, '$', 'per contact']];
kit.scene('pricelt', {
  init(kit) {
    const P = window.PX;
    kit.css('.pricelt-n{font-size:72px;font-weight:400;letter-spacing:-0.03em;line-height:1;font-variant-numeric:tabular-nums;white-space:nowrap;font-family:"GeneralSans-Regular", var(--sans, system-ui, sans-serif)}.pricelt-l{font-size:26px;font-weight:500;line-height:1;color:#c9cdd0;white-space:nowrap}.pricelt-slot{display:flex;align-items:center;overflow:hidden;flex:none}.pricelt-hr{flex:none;width:2px;height:88px;margin:0 48px;background:color-mix(in srgb, var(--ground) 16%, transparent)}');
    let row = '<img class="pricelt-logo" src="' + kit.assets.url('uplead-logo.png') + '" style="flex:none;width:80px;height:80px;border-radius:19px;margin-right:48px;display:block">';
    PL_STATS.forEach((s, i) => {
      const blk = '<div class="pricelt-b" style="display:flex;flex-direction:column;gap:12px;flex:none"><span class="pricelt-n"' + (i === 2 ? ' style="color:var(--main)"' : '') + '>' + s[3] + s[0].toFixed(s[2]) + '</span><span class="pricelt-l">' + s[4] + '</span></div>';
      row += i === 0 ? '<div class="pricelt-slot">' + blk + '</div>' : '<div class="pricelt-slot"><div class="pricelt-hr"></div>' + blk + '</div>';
    });
    kit.stage.append(kit.h('<div class="ground"><div style="position:absolute;left:0;right:0;top:822px;height:168px;display:flex;justify-content:center">' +
      P.glass('pricelt-card', 'position:relative;height:168px;border-radius:40px;padding:0 60px 0 44px;display:flex;align-items:center', row, true) + '</div></div>'));
    const qe = s => [...kit.stage.querySelectorAll(s)];
    this.card = kit.stage.querySelector('.pricelt-card').style;
    this.logo = kit.stage.querySelector('.pricelt-logo').style;
    this.slots = qe('.pricelt-slot');
    this.blocks = qe('.pricelt-b').map(e => e.style);
    this.nums = qe('.pricelt-n');
    // fixed-width number slots (no jitter while counting), and each slot's natural width for the grow
    this.nums.forEach(n => { n.style.minWidth = Math.ceil(n.getBoundingClientRect().width) + 'px'; });
    this.w = this.slots.map(e => e.getBoundingClientRect().width);
  },
  render(t) {
    const P = window.PX;
    P.enter(this.card, t, PL_IN, PL_OUT);
    P.rise(this.logo, t, PL_IN + 0.1, 24, 0.5);
    PL_STATS.forEach((s, i) => {
      const at = PL_AT[i];
      if (i > 0) this.slots[i].style.width = (this.w[i] * P.ease(t, at - 0.05, 0.6)).toFixed(2) + 'px';
      P.rise(this.blocks[i], t, at, 56);
      const v = s[1] + (s[0] - s[1]) * P.ease(t, at + 0.05, i === 2 ? 0.8 : 0.9);
      this.nums[i].textContent = s[3] + (s[2] ? v.toFixed(2) : String(Math.round(v)));
    });
    // price hit on the punchline: 7px, 3 cycles, decaying over 0.42 s
    const q = P.prog(t, PL_HIT, 0.42), shake = q > 0 && q < 1 ? 7 * Math.sin(2 * Math.PI * 3 * q) * (1 - q) : 0;
    this.blocks[2].transform += ' translateX(' + shake.toFixed(2) + 'px)';
  },
});
