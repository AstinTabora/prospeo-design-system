// "If an email bounces, you get the credit back into your account automatically" — floating (right of the speaker, 96px from the edge).
// Pick: 'A' contact card · 'B' notification swap · 'C' return arrow · 'ALL' the three side by side, labelled, to compare.
const BO_VARIANT = 'A';
// Beats: 0.1 in · 0.9 the email bounces · 1.9 the credit comes back · 4.6 out
const BO = { IN: 0.1, BOUNCE: 0.9, BACK: 1.9, OUT: 4.6 };
function boShake(P, t, at) { const q = P.prog(t, at, 0.42); return q > 0 && q < 1 ? 7 * Math.sin(2 * Math.PI * 3 * q) * (1 - q) : 0; }
function boBuild(kit, V, root) {
  const P = window.PX, st = { V };
  const q = s => root.querySelector(s), qe = s => [...root.querySelectorAll(s)];
  const pill = (cls, bg, col, glyph, label) => '<div class="' + cls + '" style="display:flex;align-items:center;gap:8px;height:48px;padding:0 20px 0 14px;border-radius:24px;box-sizing:border-box;background:' + bg + ';color:' + col + ';font-size:24px;font-weight:500;white-space:nowrap">' + P.icon(glyph, 28, 2.2) + '<span>' + label + '</span></div>';
  let h = '<div class="ground">';
  if (V === 'A') {
    // A · Contact card (white glass): the work email bounces, then the credit balance ticks back up with a green "+1 credit back"
    h += '<div class="bo-a bo-card" style="right:96px;top:394px;width:620px;height:292px">' + P.glass('', 'inset:0;border-radius:40px', '', false) +
      '<div class="bo-a bo-r1" style="left:40px;top:40px;right:40px;height:64px;isolation:isolate">' +
        '<div class="bo-a bo-tint" style="left:-14px;right:-14px;top:-10px;bottom:-10px;border-radius:20px;background:rgba(216,1,37,.14);z-index:-1;opacity:0"></div>' +
        // the contact: a person silhouette on a pastel tint, like the contact wall
        '<div class="bo-a" style="left:0;top:0;width:64px;height:64px;border-radius:999px;overflow:hidden;display:flex;align-items:flex-end;background:linear-gradient(180deg, #e6f1ff, #cfe2ff);color:#98c3f6"><svg viewBox="0 0 24 24" width="64" height="64" style="display:block"><circle cx="12" cy="9.6" r="4.3" fill="currentColor"/><path d="M3.2 25.5a8.8 8.2 0 0 1 17.6 0z" fill="currentColor"/></svg></div>' +
        '<span class="bo-a bo-mail" style="left:84px;top:4px;font-size:30px;font-weight:500;letter-spacing:-0.01em;line-height:1;white-space:nowrap">maya@northfield.co</span>' +
        '<span class="bo-a" style="left:84px;top:44px;font-size:20px;font-weight:500;line-height:1;color:var(--t3)">Work email</span>' +
        // bounced: just the X, in a Red glass (light) circle: pale red fill, kit-red X, soft red edge and shadow
        '<div class="bo-a bo-bad" style="right:0;top:6px;width:52px;height:52px;box-sizing:border-box;border-radius:999px;background:linear-gradient(180deg, #fff1f1, #ffdfe1);color:#d80125;border:1.5px solid rgba(216,1,37,.28);box-shadow:0 1px 2px rgba(15,15,16,.06), 0 8px 20px rgba(216,1,37,.18);display:flex;align-items:center;justify-content:center">' + P.icon('close', 32, 2.6, 'bo-badx') + '</div></div>' +
      '<div class="bo-a" style="left:40px;right:40px;top:144px;height:2px;background:rgba(15,15,16,.08)"></div>' +
      '<div class="bo-a bo-r2" style="left:40px;top:186px;right:40px;height:64px">' +
        '<div class="bo-a" style="left:0;top:0;width:64px;height:64px;display:flex;align-items:center;justify-content:center;color:var(--second)">' + P.icon('coin', 60, 1.4) + '</div>' +
        '<span class="bo-a" style="left:84px;top:0;font-size:20px;font-weight:500;line-height:1;color:var(--t3)">Credit balance</span>' +
        '<div class="bo-a" style="left:84px;top:28px;width:120px;height:40px;overflow:hidden"><span class="bo-a bo-n bo-n1" style="left:0;top:0;font-size:40px">499</span><span class="bo-a bo-n bo-n2" style="left:0;top:0;font-size:40px">500</span></div>' +
        '<div class="bo-a bo-good" style="right:0;top:8px">' + pill('', '#eafbf0', '#007e42', 'check', '+1 credit back') + '</div></div></div>';
  } else if (V === 'B') {
    // B · Notification swap (black glass, one line): "Email bounced" with a red badge, then the line rolls over to "Credit back, automatically"
    h += '<div class="bo-a bo-card" style="right:96px;top:480px;height:120px">' + P.glass('', 'position:relative;height:120px;border-radius:32px;padding:0 48px 0 36px;display:flex;align-items:center;gap:24px',
        '<div class="bo-ic" style="position:relative;flex:none;width:72px;height:72px;color:var(--ground)">' +
          '<div class="bo-a bo-ic1" style="inset:0;display:flex;align-items:center;justify-content:center">' + P.icon('email', 64, 1.5) + '</div>' +
          '<div class="bo-a bo-ic2" style="inset:0;display:flex;align-items:center;justify-content:center">' + P.icon('coin', 64, 1.5) + '</div>' +
          '<div class="bo-a bo-badge" style="right:-8px;bottom:-4px;width:32px;height:32px;border-radius:999px;background:#ff6b6e;color:var(--ground);display:flex;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,.3)">' +
            '<div class="bo-a bo-bx" style="inset:0;display:flex;align-items:center;justify-content:center">' + P.icon('close', 20, 3) + '</div>' +
            '<div class="bo-a bo-bc" style="inset:0;display:flex;align-items:center;justify-content:center">' + P.icon('check', 20, 3) + '</div></div></div>' +
        '<div class="bo-reel" style="display:grid;overflow:hidden;height:60px;align-items:center">' +
          '<span class="bo-l1" style="grid-area:1/1;font-size:42px;font-weight:500;letter-spacing:-0.02em;white-space:nowrap;line-height:60px">Email bounced</span>' +
          '<span class="bo-l2" style="grid-area:1/1;font-size:42px;font-weight:500;letter-spacing:-0.02em;white-space:nowrap;line-height:60px">Credit back, automatically</span></div>', true) + '</div>';
  } else {
    // C · Return arrow (text only, white with a soft shadow): "If an email bounces" / [return arrow] "+1 credit" / "back in your account, automatically"
    h += '<div class="bo-a bo-card" style="right:96px;top:372px;display:flex;flex-direction:column;align-items:flex-end;gap:14px;color:var(--ground);text-shadow:0 2px 14px rgba(0,0,0,.35)">' +
      '<div class="bo-c1" style="display:flex;align-items:center;gap:14px"><div class="bo-cm" style="position:relative;filter:drop-shadow(0 2px 8px rgba(0,0,0,.3))">' + P.icon('email', 48, 1.6) +
        '<div class="bo-a bo-cx" style="right:-6px;bottom:-2px;width:22px;height:22px;border-radius:999px;background:#ff6b6e;display:flex;align-items:center;justify-content:center">' + P.icon('close', 14, 3.4) + '</div></div>' +
        '<span style="font-size:40px;font-weight:500;letter-spacing:-0.02em;white-space:nowrap">If an email bounces</span></div>' +
      '<div class="bo-c2" style="display:flex;align-items:center;gap:20px"><div style="filter:drop-shadow(0 2px 10px rgba(0,0,0,.3))">' + P.icon('undo', 120, 1.5, 'bo-undo') + '</div>' +
        '<span class="bo-n" style="font-size:136px;line-height:1">+1 credit</span></div>' +
      '<span class="bo-c3" style="font-size:36px;font-weight:500;letter-spacing:-0.01em;white-space:nowrap;color:color-mix(in srgb, var(--ground) 88%, transparent)">back in your account, automatically</span></div>';
  }
  root.append(kit.h(h + '</div>'));
  st.card = q('.bo-card').style;
  if (V === 'A') { st.r1 = q('.bo-r1').style; st.mail = q('.bo-mail').style; st.tint = q('.bo-tint').style; st.bad = q('.bo-bad').style; st.badx = q('.bo-badx'); st.r2 = q('.bo-r2').style; st.n1 = q('.bo-n1').style; st.n2 = q('.bo-n2').style; st.good = q('.bo-good').style; }
  else if (V === 'B') { st.ic = q('.bo-ic').style; st.ic1 = q('.bo-ic1').style; st.ic2 = q('.bo-ic2').style; st.badge = q('.bo-badge').style; st.bx = q('.bo-bx').style; st.bc = q('.bo-bc').style; st.l1 = q('.bo-l1').style; st.l2 = q('.bo-l2').style; }
  else { st.c1 = q('.bo-c1').style; st.cx = q('.bo-cx').style; st.c2 = q('.bo-c2').style; st.undo = q('.bo-undo'); st.c3 = q('.bo-c3').style; }
  return st;
}
function boRender(st, t) {
  const P = window.PX;
  P.enter(st.card, t, BO.IN, BO.OUT);
  if (st.V === 'A') {
    P.rise(st.r1, t, BO.IN + 0.1, 56);
    P.rise(st.r2, t, BO.IN + 0.22, 56);
    // the email bounces: the X rises in and draws on, the address greys out
    P.rise(st.bad, t, BO.BOUNCE, 24, 0.4);
    P.draw(st.badx, P.ease(t, BO.BOUNCE + 0.05, 0.45));
    st.mail.color = P.mix('#0f0f10', '#8a8d91', P.ease(t, BO.BOUNCE, 0.3));
    // haptic buzz on the whole row (avatar, email, label and the X) once the X has landed
    st.r1.transform += ' translateX(' + boShake(P, t, BO.BOUNCE + 0.3).toFixed(2) + 'px)';
    // with the buzz, a red tint flashes in behind the row and fades out
    st.tint.opacity = (P.ease(t, BO.BOUNCE + 0.25, 0.15) * (1 - P.ease(t, BO.BOUNCE + 0.55, 0.7))).toFixed(4);
    // the credit comes back: 499 rolls up out, 500 rolls in, the green pill rises
    const k = P.ease(t, BO.BACK, 0.5);
    st.n1.transform = 'translateY(' + (-44 * k).toFixed(2) + 'px)'; st.n1.opacity = (1 - k).toFixed(4);
    st.n2.transform = 'translateY(' + (44 * (1 - k)).toFixed(2) + 'px)'; st.n2.opacity = k.toFixed(4);
    P.rise(st.good, t, BO.BACK + 0.1, 24, 0.4);
  } else if (st.V === 'B') {
    P.rise(st.l1, t, BO.IN + 0.1, 40);
    P.rise(st.ic, t, BO.IN + 0.06, 40);
    // bounce: the red badge rises onto the envelope, which buzzes
    P.rise(st.badge, t, BO.BOUNCE, 16, 0.35);
    st.ic1.transform = 'translateX(' + boShake(P, t, BO.BOUNCE + 0.1).toFixed(2) + 'px)';
    // credit back: the line rolls over, the envelope becomes a coin, the badge turns green with a check
    const k = P.ease(t, BO.BACK, 0.5);
    st.l1.transform = 'translateY(' + (-60 * k).toFixed(2) + 'px)'; st.l1.opacity = (1 - k).toFixed(4);
    st.l2.transform = 'translateY(' + (60 * (1 - k)).toFixed(2) + 'px)'; st.l2.opacity = k.toFixed(4);
    st.ic1.opacity = (1 - k).toFixed(4); st.ic2.opacity = k.toFixed(4);
    st.ic2.transform = 'translateY(' + (24 * (1 - k)).toFixed(2) + 'px)';
    st.badge.background = P.mix('#ff6b6e', '#1fa855', k); st.bx.opacity = (1 - k).toFixed(4); st.bc.opacity = k.toFixed(4);
  } else {
    P.rise(st.c1, t, BO.IN + 0.1, 40);
    P.rise(st.cx, t, BO.BOUNCE - 0.2, 12, 0.35);
    // the credit comes back: the return arrow draws on as "+1 credit" rises, then the last line follows
    P.rise(st.c2, t, BO.BOUNCE + 0.2, 56);
    P.draw(st.undo, P.ease(t, BO.BOUNCE + 0.3, 0.8));
    P.rise(st.c3, t, BO.BACK - 0.3, 56);
  }
}
kit.scene('bounce', {
  init(kit) {
    kit.css('.bo-a{position:absolute}.bo-n{font-weight:400;letter-spacing:-0.03em;line-height:1;font-variant-numeric:tabular-nums;white-space:nowrap;font-family:"GeneralSans-Regular", var(--sans, system-ui, sans-serif)}');
    const LABEL = { A: 'A · Contact card', B: 'B · Notification swap', C: 'C · Return arrow' };
    this.st = [];
    if (BO_VARIANT === 'ALL') {
      ['A', 'B', 'C'].forEach((V, i) => {
        kit.stage.append(kit.h('<div class="bo-a" style="left:' + (i * 640) + 'px;top:288px;width:640px;text-align:center;font-size:30px;font-weight:500;letter-spacing:-0.01em;color:var(--ground);text-shadow:0 2px 12px rgba(0,0,0,.35)">' + LABEL[V] + '</div>'));
        // each tile shows the full 1920x1080 frame at a third of its size, with a faint outline so the floating position reads
        const root = kit.h('<div class="bo-a" style="left:' + (i * 640) + 'px;top:360px;width:1920px;height:1080px;transform:scale(0.33333);transform-origin:0 0;outline:3px dashed color-mix(in srgb, var(--ground) 25%, transparent);outline-offset:-3px"></div>');
        kit.stage.append(root);
        this.st.push(boBuild(kit, V, root));
      });
    } else {
      const root = kit.h('<div class="bo-a" style="inset:0"></div>');
      kit.stage.append(root);
      this.st.push(boBuild(kit, BO_VARIANT, root));
    }
  },
  render(t) { this.st.forEach(st => boRender(st, t)); },
});
