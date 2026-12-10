const CH_OUT = 7.45;
kit.scene('chain', {
  init(kit) {
    const P = window.PX;
    const link = cls => '<svg class="' + cls + '" width="150" height="132" viewBox="0 0 150 132" style="flex:none;overflow:visible;filter:drop-shadow(0 4px 10px rgba(0,0,0,.22))"><path d="M12 66 H138" pathLength="1" fill="none" stroke="var(--ground)" stroke-width="6" stroke-linecap="round" stroke-dasharray="1 1"/></svg>';
    kit.stage.append(kit.h('<div class="ground"><div style="position:absolute;left:0;right:0;top:474px;height:132px;display:flex;align-items:center;justify-content:center">' +
      '<div class="chain-a" style="position:relative;height:132px">' + P.glass('', 'position:relative;height:132px;border-radius:40px;padding:0 48px 0 34px;display:flex;align-items:center;gap:18px',
        P.icon('users', 68, 1.4, 'chain-ic1') + '<span class="t-label">Contacts</span>') + '</div>' +
      link('chain-l1') +
      '<div class="chain-b"><div class="cta chain-btn" style="height:132px;padding:0 52px 0 40px;font-size:44px;border-radius:40px">' + P.icon('download', 60, 1.5, 'chain-ic2') + '<span>Export</span></div></div>' +
      link('chain-l2') +
      '<div class="chain-c"><div class="ok" style="height:132px;box-sizing:border-box;padding:0 52px 0 38px;gap:18px;border-radius:40px;font-size:40px;letter-spacing:-0.02em;box-shadow:0 1px 2px rgba(15,15,16,.06), 0 10px 28px rgba(0,0,0,.18)">' + P.icon('checkCircle', 68, 1.5, 'chain-ic3') + '<span>Verified</span></div></div>' +
      '</div></div>'));
    const q = s => kit.stage.querySelector(s);
    this.a = q('.chain-a').style; this.b = q('.chain-b').style; this.c = q('.chain-c').style;
    this.btn = q('.chain-btn').style;
    this.l1 = q('.chain-l1 path'); this.l2 = q('.chain-l2 path');
    this.ic = [q('.chain-ic1'), q('.chain-ic2'), q('.chain-ic3')];
  },
  render(t) {
    const P = window.PX;
    const out = (s, d) => { const x = P.sharp(P.prog(t, CH_OUT + d, 0.25)); s.opacity = (+s.opacity * (1 - x)).toFixed(4); return x; };
    P.enter(this.a, t, 0.1, CH_OUT);
    P.draw(this.ic[0], P.ease(t, 0.25, 0.9));
    const line = (p, k) => { p.style.strokeDashoffset = String(1 - k); p.style.opacity = k > 0.001 ? '1' : '0'; };
    line(this.l1, P.ease(t, 0.75, 0.5));
    P.pop(this.b, t, 1.1);
    const xb = out(this.b, 0.04);
    const press = Math.sin(Math.PI * P.prog(t, 1.75, 0.2));
    this.btn.transform = 'translateY(' + (xb * 8).toFixed(2) + 'px) scale(' + (1 - 0.04 * press).toFixed(4) + ')';
    P.draw(this.ic[1], P.ease(t, 1.15, 0.7));
    line(this.l2, P.ease(t, 1.95, 0.5));
    P.pop(this.c, t, 2.35);
    const xc = out(this.c, 0.08);
    this.c.transform += ' translateY(' + (xc * 8).toFixed(2) + 'px)';
    P.draw(this.ic[2], P.ease(t, 2.45, 0.8));
    const xl = P.sharp(P.prog(t, CH_OUT, 0.25));
    this.l1.style.opacity = (+this.l1.style.opacity * (1 - xl)).toFixed(4);
    this.l2.style.opacity = (+this.l2.style.opacity * (1 - xl)).toFixed(4);
  },
});