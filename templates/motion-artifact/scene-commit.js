// "Commit to a full year" — floating (right of the speaker, 96px from the edge). Three versions in one segment.
// Pick: 'A' calendar tile · 'B' calendar + lock · 'C' month strip · 'ALL' the three side by side, labelled, to compare.
const CM_VARIANT = 'B';
const CM = { IN: 0.1, OUT: 4.2 };
const CM_MONTHS = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
function cmBuild(kit, V, root) {
  const P = window.PX, st = { V };
  const q = s => root.querySelector(s), qe = s => [...root.querySelectorAll(s)];
  let h = '<div class="ground">';
  if (V === 'A') {
    // A · Calendar tile: "Commit to a" / [calendar counting 1→12 months] "full year" — white glass card
    h += '<div class="cm-a cm-card" style="left:1264px;top:390px;width:560px;height:300px">' + P.glass('', 'inset:0;border-radius:40px', '', false) +
      '<div class="cm-a cm-l1" style="left:48px;top:52px;font-size:44px;font-weight:500;letter-spacing:-0.02em;line-height:1;white-space:nowrap">Commit to a</div>' +
      '<div class="cm-a cm-tile" style="left:48px;top:132px;width:120px;height:120px;border-radius:26px;overflow:hidden;background:var(--ground);box-shadow:0 1px 2px rgba(15,15,16,.06), 0 10px 28px rgba(0,0,0,.18)">' +
        '<div class="cm-a" style="left:0;right:0;top:0;height:30px;background:var(--main)"></div>' +
        '<div class="cm-a" style="left:36px;top:-6px;width:8px;height:18px;border-radius:4px;background:var(--second)"></div><div class="cm-a" style="right:36px;top:-6px;width:8px;height:18px;border-radius:4px;background:var(--second)"></div>' +
        '<span class="cm-a cm-n cm-num" style="left:0;right:0;top:38px;text-align:center;font-size:52px">1</span>' +
        '<span class="cm-a" style="left:0;right:0;top:92px;text-align:center;font-size:17px;font-weight:500;color:var(--t3);line-height:1">months</span></div>' +
      '<div class="cm-a cm-l2" style="left:196px;top:154px;font-size:68px;font-weight:500;letter-spacing:-0.025em;line-height:1;white-space:nowrap">full year</div></div>';
  } else if (V === 'B') {
    // B · Calendar + lock: one line in a black glass box with rounded corners, "Commit to a [calendar] full year".
    // The calendar starts as a skeleton (outline + 12 empty month boxes), the months fill in one by one, then a lock badge rises in the centre of the calendar and clicks shut.
    let cells = '';
    for (let i = 0; i < 12; i++) {
      const c = i % 4, r = Math.floor(i / 4);
      cells += '<rect class="cm-cell" x="' + (16 + c * 13.5).toFixed(1) + '" y="' + (33 + r * 13.5).toFixed(1) + '" width="10" height="10" rx="3" fill="currentColor" fill-opacity="0"/>';
    }
    const cal = '<svg width="84" height="84" viewBox="0 0 84 84" style="position:absolute;inset:0;overflow:visible" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">' +
      '<rect x="6" y="14" width="72" height="64" rx="13"/><line x1="6" y1="27" x2="78" y2="27" stroke-opacity="0"/><line x1="27" y1="6" x2="27" y2="19"/><line x1="57" y1="6" x2="57" y2="19"/>' +
      '<g stroke="none">' + cells + '</g>' +
      '<g class="cm-cells-o" stroke-width="1.6" stroke-opacity="0.45">' + cells.replace(/class="cm-cell" /g, '').replace(/fill="currentColor" fill-opacity="0"/g, 'fill="none"') + '</g></svg>';
    h += '<div class="cm-a cm-card" style="right:96px;top:480px;height:120px;transform-origin:100% 50%">' + P.glass('', 'position:relative;height:120px;border-radius:32px;padding:0 48px 0 44px;display:flex;align-items:center;gap:22px',
        '<span class="cm-w" style="font-size:42px;font-weight:500;letter-spacing:-0.02em;white-space:nowrap">Commit to a</span>' +
        '<div class="cm-ring" style="position:relative;flex:none;width:84px;height:84px;color:var(--ground)">' + cal +
        '<div class="cm-badge" style="position:absolute;left:20px;top:24px;width:44px;height:44px;box-sizing:border-box;border-radius:999px;background:#3d1517;color:#ffb3b5;border:1.5px solid rgba(255,0,0,.35);box-shadow:0 1px 2px rgba(15,15,16,.08), 0 8px 20px rgba(0,0,0,.22)">' +
          '<div style="position:absolute;left:4.5px;top:3.5px;width:32px;height:32px"><div class="cm-shackle" style="position:absolute;inset:0">' + P.icon('lockShackle', 32, 2.2) + '</div><div style="position:absolute;inset:0">' + P.icon('lockBody', 32, 2.2) + '</div></div></div></div>' +
        '<span class="cm-w" style="font-size:42px;font-weight:500;letter-spacing:-0.02em;white-space:nowrap">full year</span>', true) + '</div>';
  } else {
    // C · Month strip: text only (white, soft shadow), "Commit to a" + twelve month blocks that fill in turn, then "full year" large
    let months = '';
    CM_MONTHS.forEach(m => { months += '<div class="cm-m" style="width:30px;height:40px;border-radius:9px;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:500;line-height:1;background:color-mix(in srgb, var(--ground) 18%, transparent);color:var(--ground)">' + m + '</div>'; });
    h += '<div class="cm-a cm-card" style="right:96px;top:400px;display:flex;flex-direction:column;align-items:flex-end;gap:18px;color:var(--ground);text-shadow:0 2px 14px rgba(0,0,0,.35)">' +
      '<div style="display:flex;align-items:center;gap:20px"><span class="cm-l1" style="font-size:46px;font-weight:500;letter-spacing:-0.02em;white-space:nowrap">Commit to a</span>' +
      '<div class="cm-strip" style="display:flex;gap:6px;text-shadow:none">' + months + '</div></div>' +
      '<span class="cm-l2" style="font-size:112px;font-weight:500;letter-spacing:-0.03em;line-height:1;white-space:nowrap">full year</span></div>';
  }
  root.append(kit.h(h + '</div>'));
  st.card = q('.cm-card').style;
  if (V === 'A') { st.l1 = q('.cm-l1').style; st.tile = q('.cm-tile').style; st.num = q('.cm-num'); st.l2 = q('.cm-l2').style; }
  else if (V === 'B') { st.words = qe('.cm-w').map(e => e.style); st.ring = q('.cm-ring').style; st.cells = qe('.cm-cell'); st.badge = q('.cm-badge').style; st.shackle = q('.cm-shackle').style; }
  else { st.l1 = q('.cm-l1').style; st.ms = qe('.cm-m').map(e => e.style); st.l2 = q('.cm-l2').style; }
  return st;
}
function cmRender(st, t) {
  const P = window.PX;
  if (st.V === 'A') {
    P.enter(st.card, t, CM.IN, CM.OUT);
    P.rise(st.l1, t, CM.IN + 0.1, 56);
    P.rise(st.tile, t, CM.IN + 0.3, 40, 0.5);
    P.rise(st.l2, t, CM.IN + 0.4, 56);
    // the calendar flips through the months, 1 → 12, easing into 12
    st.num.textContent = String(Math.max(1, Math.round(1 + 11 * P.ease(t, CM.IN + 0.5, 1.1))));
  } else if (st.V === 'B') {
    P.enter(st.card, t, CM.IN, CM.OUT);
    st.words.forEach((s, i) => P.rise(s, t, CM.IN + 0.08 + i * 0.16, 40));
    P.rise(st.ring, t, CM.IN + 0.16, 40);
    // the twelve month boxes fill in one by one, left to right, top to bottom
    st.cells.forEach((c, i) => c.setAttribute('fill-opacity', P.ease(t, CM.IN + 0.5 + i * 0.07, 0.2).toFixed(3)));
    // once the calendar is full, the lock badge rises in, then clicks shut
    P.rise(st.badge, t, CM.IN + 1.4, 16, 0.35);
    const k = P.ease(t, CM.IN + 1.8, 0.22);
    st.shackle.transform = 'translateY(' + (-4 * (1 - k)).toFixed(2) + 'px)';
  } else {
    P.enter(st.card, t, CM.IN, CM.OUT);
    P.rise(st.l1, t, CM.IN + 0.1, 40);
    st.ms.forEach((s, i) => {
      const a = P.ease(t, CM.IN + 0.2 + i * 0.03, 0.3), f = P.ease(t, CM.IN + 0.5 + i * 0.08, 0.25);
      s.opacity = a.toFixed(3); s.transform = 'translateY(' + ((1 - a) * 16).toFixed(2) + 'px)';
      s.background = 'color-mix(in srgb, var(--ground) ' + (18 + 82 * f).toFixed(1) + '%, transparent)';
      s.color = P.mix('#ffffff', '#0f0f10', f);
    });
    P.rise(st.l2, t, CM.IN + 0.3, 56);
  }
}
kit.scene('commit', {
  init(kit) {
    kit.css('.cm-a{position:absolute}.cm-n{font-weight:400;letter-spacing:-0.03em;line-height:1;font-variant-numeric:tabular-nums;font-family:"GeneralSans-Regular", var(--sans, system-ui, sans-serif)}');
    const LABEL = { A: 'A · Calendar tile', B: 'B · Calendar + lock', C: 'C · Month strip' };
    this.st = [];
    if (CM_VARIANT === 'ALL') {
      ['A', 'B', 'C'].forEach((V, i) => {
        kit.stage.append(kit.h('<div class="cm-a" style="left:' + (i * 640) + 'px;top:288px;width:640px;text-align:center;font-size:30px;font-weight:500;letter-spacing:-0.01em;color:var(--ground);text-shadow:0 2px 12px rgba(0,0,0,.35)">' + LABEL[V] + '</div>'));
        // each tile shows the full 1920x1080 frame at a third of its size, with a faint outline so the floating position reads
        const root = kit.h('<div class="cm-a" style="left:' + (i * 640) + 'px;top:360px;width:1920px;height:1080px;transform:scale(0.33333);transform-origin:0 0;outline:3px dashed color-mix(in srgb, var(--ground) 25%, transparent);outline-offset:-3px"></div>');
        kit.stage.append(root);
        this.st.push(cmBuild(kit, V, root));
      });
    } else {
      const root = kit.h('<div class="cm-a" style="inset:0"></div>');
      kit.stage.append(root);
      this.st.push(cmBuild(kit, CM_VARIANT, root));
    }
  },
  render(t) { this.st.forEach(st => cmRender(st, t)); },
});
