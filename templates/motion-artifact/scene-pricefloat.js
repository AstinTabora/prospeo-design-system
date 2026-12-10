// Price per contact, fullscreen: a wall of mini contacts ("170 contacts"), "$99" lands in the middle and the wall makes room,
// then "$0.58" takes its place, the wall clears and one contact stays beside the price.
const PF = { IN: 0.1, PRICE: 1.6, EACH: 2.9, HIT: 3.9, OUT: 6.6 };
const PF_COLS = 7, PF_ROWS = 11, PF_W = 248, PF_H = 84, PF_GX = 18, PF_GY = 14;
const PF_FIRST = ['Maya', 'Leo', 'Ava', 'Noah', 'Priya', 'Liam', 'Sofia', 'Ethan', 'Zoe', 'Mateo', 'Aisha', 'Owen', 'Chloe', 'Ravi', 'Nina', 'Jonas', 'Elena', 'Kai', 'Grace', 'Omar'];
const PF_LAST = ['Chen', 'Park', 'Ruiz', 'Kim', 'Nair', 'Walsh', 'Rossi', 'Brooks', 'Lopez', 'Silva', 'Khan', 'Reid', 'Moreau', 'Shah', 'Novak', 'Berg', 'Costa', 'Ito', 'Hayes', 'Farah'];
const PF_CO = ['Northfield', 'Brightway', 'Kestrel', 'Harborlane', 'Veltra', 'Ashgrove', 'Tidewell', 'Coppermill', 'Lumen & Co', 'Bluepeak', 'Fernhill', 'Quayside'];
const PF_TINT = [['#e6f1ff', '#cfe2ff', '#98c3f6'], ['#eafbf0', '#cdefd9', '#8fd6ac'], ['#faeefe', '#f1dbf8', '#d3a9ec'], ['#fff3dd', '#ffe8bf', '#f6c47e'], ['#fffbc9', '#f8ee8a', '#e3cf4f']];
const PF_KEEP = 5 * PF_COLS + 2; // middle row, third card from the left: the contact that stays
const PF_KEEP_AT = [640, 540];
function pfKeys(P, t, k) {
  if (t <= k[0][0]) return k[0][1];
  for (let i = 0; i < k.length - 1; i++) if (t < k[i + 1][0]) return k[i][1] + (k[i + 1][1] - k[i][1]) * P.sharp(P.prog(t, k[i][0], k[i + 1][0] - k[i][0]));
  return k[k.length - 1][1];
}
kit.scene('pricefloat', {
  init(kit) {
    const P = window.PX, R = kit.rng(29);
    kit.css('.pf-m{position:absolute;width:' + PF_W + 'px;height:' + PF_H + 'px;margin:-' + (PF_H / 2) + 'px 0 0 -' + (PF_W / 2) + 'px;box-sizing:border-box;border-radius:20px;padding:0 18px;display:flex;align-items:center;gap:14px;background:linear-gradient(180deg, color-mix(in srgb, var(--ground) 92%, transparent), color-mix(in srgb, var(--ground) 80%, transparent));box-shadow:inset 0 0 0 1.5px color-mix(in srgb, var(--ground) 60%, transparent), 0 1px 2px rgba(15,15,16,.06), 0 10px 28px rgba(0,0,0,.18)}' +
      '.pf-av{flex:none;width:44px;height:44px;border-radius:999px;overflow:hidden;display:flex;align-items:flex-end}.pf-tx{display:flex;flex-direction:column;gap:6px;min-width:0}.pf-nm{font-size:22px;font-weight:500;letter-spacing:-0.01em;line-height:1;white-space:nowrap}.pf-co{font-size:16px;font-weight:500;line-height:1;color:var(--t3);white-space:nowrap}' +
      '.pf-reel{display:inline-block;width:0.54em;height:1.1em;overflow:hidden;vertical-align:top}.pf-strip{display:block}.pf-strip>span{display:block;height:1.1em;line-height:1.1em;text-align:center}' +
      '.pf-n{position:absolute;left:0;right:0;top:44px;text-align:center;font-size:200px;color:var(--ground);text-shadow:0 4px 24px rgba(0,0,0,.35);font-weight:400;letter-spacing:-0.03em;line-height:1;font-variant-numeric:tabular-nums;white-space:nowrap;font-family:"GeneralSans-Regular", var(--sans, system-ui, sans-serif)}.pf-c{position:absolute;left:0;right:0;top:250px;text-align:center;font-size:32px;font-weight:600;font-family:"GeneralSans-Semibold", var(--sans, system-ui, sans-serif);color:color-mix(in srgb, var(--ground) 85%, transparent);text-shadow:0 2px 12px rgba(0,0,0,.35);white-space:nowrap;line-height:1}');
    const sil = '<svg viewBox="0 0 24 24" width="44" height="44" style="display:block"><circle cx="12" cy="9.6" r="4.3" fill="currentColor"/><path d="M3.2 25.5a8.8 8.2 0 0 1 17.6 0z" fill="currentColor"/></svg>';
    const ox = (1920 - (PF_COLS * PF_W + (PF_COLS - 1) * PF_GX)) / 2 + PF_W / 2, oy = (1080 - (PF_ROWS * PF_H + (PF_ROWS - 1) * PF_GY)) / 2 + PF_H / 2;
    this.m = [];
    let h = '<div class="ground">';
    for (let r = 0; r < PF_ROWS; r++) for (let c = 0; c < PF_COLS; c++) {
      const i = r * PF_COLS + c, x = ox + c * (PF_W + PF_GX) + (r % 2 ? 22 : -22), y = oy + r * (PF_H + PF_GY), tn = PF_TINT[(i * 3 + r) % 5];
      h += '<div class="pf-m" style="left:' + x.toFixed(1) + 'px;top:' + y.toFixed(1) + 'px"><div class="pf-av" style="background:linear-gradient(180deg, ' + tn[0] + ', ' + tn[1] + ');color:' + tn[2] + '">' + sil + '</div>' +
        '<div class="pf-tx"><span class="pf-nm">' + PF_FIRST[(i * 7) % 20] + ' ' + PF_LAST[(i * 11 + r) % 20] + '</span><span class="pf-co">' + PF_CO[(i * 5 + c) % 12] + '</span></div></div>';
      const vx = x - 960, vy = y - 540, dn = Math.sqrt((vx / 640) * (vx / 640) + (vy / 300) * (vy / 300));
      // making room for the price: only the three middle rows part, left and right (row spacing kept even, no overlaps)
      const dy = 0, mid = r >= 4 && r <= 6, odd = r % 2 === 1;
      // the opening is staggered row by row (top row nudged right, bottom row left) so it doesn't read as a square cut-out
      const skew = r === 4 ? (x < 960 ? 90 : -120) : r === 6 ? (x < 960 ? 120 : -90) : 0;
      const dx = !mid ? 0 : (x < 960 ? -(odd ? 230 : 452) : (odd ? 452 : 230)) + skew;
      this.m.push({ x, y, dx, dy, r, dn, at: PF.IN + 0.05 + Math.min(dn, 2.2) * 0.42 + R() * 0.12, out: PF.EACH + 0.05 + R() * 0.5 });
    }
    // "$0.58" digits are slot reels: each spins through the digits and lands on its own, left to right
    const reel = d => { let c = ''; for (let k = 0; k < 10; k++) c += '<span>' + ((d + 1 + k * 3) % 10) + '</span>'; return '<span class="pf-reel"><span class="pf-strip">' + c + '<span>' + d + '</span></span></span>'; };
    // the price is text only (no card behind it), white with a soft shadow so it reads over footage; the punchline is red
    h += '<div class="pf-card" style="position:absolute;left:0;top:0;width:640px;height:320px;margin:-160px 0 0 -320px"><span class="pf-n pf-n1">$99</span><span class="pf-n pf-n2" style="display:flex;justify-content:center;line-height:1.1;top:34px"><span style="color:var(--main);margin-right:-0.02em">$</span>' + reel(0) + '<span style="margin:0 -0.04em">.</span>' + reel(5) + reel(8) + '</span><span class="pf-c pf-c1">for 170 contacts</span><span class="pf-c pf-c2">per contact</span></div>';
    kit.stage.append(kit.h(h + '</div>'));
    const q = s => kit.stage.querySelector(s);
    [...kit.stage.querySelectorAll('.pf-m')].forEach((e, i) => { this.m[i].s = e.style; });
    this.card = q('.pf-card').style; this.n1 = q('.pf-n1').style; this.n2 = q('.pf-n2').style; this.c1 = q('.pf-c1').style; this.strips = [...kit.stage.querySelectorAll('.pf-strip')].map(e => e.style); this.c2 = q('.pf-c2').style;
    // the keeper is drawn above the price card's neighbours
    this.m[PF_KEEP].s.zIndex = '3';
  },
  render(t) {
    const P = window.PX, K = k => pfKeys(P, t, k);
    const out = P.sharp(P.prog(t, PF.OUT, 0.25));
    this.m.forEach((m, i) => {
      const k = P.sharp(P.prog(t, m.at, 0.4)), push = P.ease(t, PF.PRICE - 0.1 + Math.abs(m.r - 5) * 0.03, 0.7);
      let x = m.x + m.dx * push, y = m.y + m.dy * push + (1 - k) * 24, sc = 1, op = k;
      if (i === PF_KEEP) {
        // the one contact that stays: glides next to the price and grows
        const g = P.ease(t, PF.EACH + 0.1, 0.8);
        x = x + (PF_KEEP_AT[0] - x) * g; y = y + (PF_KEEP_AT[1] - y) * g; sc = 1 + 0.5 * g;
        y += out * 8; op *= 1 - out;
      } else {
        const e = P.sharp(P.prog(t, m.out, 0.25));
        y += e * 8; op *= 1 - e;
      }
      m.s.transform = 'translate(' + (x - m.x).toFixed(2) + 'px,' + (y - m.y).toFixed(2) + 'px) scale(' + sc.toFixed(4) + ')';
      m.s.opacity = op.toFixed(4);
    });
    // the price card: "$99" lands in the middle, then "$0.58" takes over and the card shifts right to sit beside the contact
    const cx = K([[PF.EACH + 0.1, 960], [PF.EACH + 0.9, 1180]]);
    const k = P.sharp(P.prog(t, PF.PRICE, 0.4));
    this.card.left = cx.toFixed(2) + 'px'; this.card.top = '540px';
    this.card.opacity = (k * (1 - out)).toFixed(4);
    this.card.transform = 'translateY(' + ((1 - k) * 24 + out * 8).toFixed(2) + 'px)';
    const sw = P.ease(t, PF.EACH, 0.45);
    this.n1.opacity = (1 - sw).toFixed(4); this.n1.transform = 'translateY(' + (-sw * 30).toFixed(2) + 'px)';
    this.n2.opacity = sw.toFixed(4); this.n2.transform = 'translateY(' + ((1 - sw) * 30).toFixed(2) + 'px)';
    this.strips.forEach((st, i) => { const kp = 1 - Math.pow(1 - P.prog(t, PF.EACH + 0.05, 0.75 + 0.15 * i), 3); st.transform = 'translateY(' + (-kp * 2200).toFixed(2) + 'px)'; });
    this.c1.opacity = (1 - sw).toFixed(4); this.c2.opacity = sw.toFixed(4);
  },
});
