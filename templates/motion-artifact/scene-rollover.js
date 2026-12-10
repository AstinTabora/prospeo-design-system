// "And the credits don't roll over…" — fullscreen, three versions in one segment.
// Pick which version plays here: 'A' credit meter · 'B' month to month · 'C' cycle countdown · 'ALL' the three side by side, labelled, to compare.
const RO_VARIANT = 'A';
// Beats (seconds into the segment), matched to the line:
// 0.1 card in · 0.45 the used half starts filling with the card's entrance ("slow month… only use half") · 5.6 "the other half does not roll over" · 8.4 "at the end of the cycle" · 10.6 out
const RO = { IN: 0.1, HALF: 0.45, OTHER: 5.6, END: 8.4, OUT: 10.6 };
function roKeys(P, t, k) {
  if (t <= k[0][0]) return k[0][1];
  for (let i = 0; i < k.length - 1; i++) if (t < k[i + 1][0]) return k[i][1] + (k[i + 1][1] - k[i][1]) * P.sharp(P.prog(t, k[i][0], k[i + 1][0] - k[i][0]));
  return k[k.length - 1][1];
}
function roShake(P, t, at) { const q = P.prog(t, at, 0.42); return q > 0 && q < 1 ? 7 * Math.sin(2 * Math.PI * 3 * q) * (1 - q) : 0; }
const roFmt = n => Math.round(n).toLocaleString('en-US');
// builds one version into root (a full 1920x1080 box) and returns its state
function roBuild(kit, V, root) {
  const P = window.PX, st = { V };
    const q = s => root.querySelector(s), qe = s => [...root.querySelectorAll(s)];
  let h = '<div class="ground">';
  if (V === 'A') {
    // A · Credit meter (black glass, UpLead): ten segments, 500 used in white, the unused 500 chips away in red
    let segs = '';
    for (let i = 0; i < 10; i++) segs += '<div class="ro-a ro-seg" style="left:' + (i * 96) + 'px;top:0;width:84px;height:40px;border-radius:10px;background:#3a3b3e"><div class="ro-a ro-segf" style="inset:0;border-radius:10px;background:var(--ground)"></div></div>';
    h += '<div class="ro-a ro-card" style="left:420px;top:307px;width:1080px;height:466px;color:var(--ground)">' + P.glass('', 'inset:0;border-radius:40px', '', true) +
      '<div class="ro-g ro-h">' + '<div class="ro-a" style="left:48px;top:48px;display:flex;align-items:center;gap:20px">' + '<img src="' + kit.assets.url('uplead-logo.png') + '" style="width:72px;height:72px;border-radius:17px;display:block">' + '<span class="t-title">Monthly credits</span></div>' +
      '<div class="ro-a" style="left:48px;right:48px;top:156px;height:2px;background:color-mix(in srgb, var(--ground) 16%, transparent)"></div></div>' +
      '<div class="ro-g ro-used"><span class="ro-c ro-a" style="left:66px;top:204px;color:#c9cdd0">Used</span><div class="ro-a" style="left:60px;top:246px;height:96px;display:flex;align-items:center;gap:14px">' + P.icon('coin', 76, 1.4) + '<span class="ro-n ro-usedn" style="font-size:96px">500</span></div></div>' +
      '<div class="ro-g ro-unused"><span class="ro-c ro-a ro-unl" style="right:66px;top:204px;text-align:right;color:#c9cdd0">Unused</span><div class="ro-a ro-unw" style="right:64px;top:246px;height:96px;display:flex;align-items:center;gap:14px">' + P.icon('coin', 76, 1.4) + '<span class="ro-n ro-unn" style="font-size:96px;text-align:right">1,000</span></div></div>' +
      '<div class="ro-a ro-bar" style="left:66px;top:378px;width:948px;height:40px">' + segs + '</div>' +
      '</div>';
  } else if (V === 'B') {
    // B · Month to month: May drains to half, the unused 500 tries to carry into June and is stopped
    const card = (cls, x, month, cap) => '<div class="ro-a ' + cls + '" style="left:' + x + 'px;top:320px;width:560px;height:400px">' + P.glass('', 'inset:0;border-radius:40px', '', true) +
      '<div class="ro-a" style="left:44px;top:44px;display:flex;align-items:center;gap:18px;color:var(--ground)">' + P.icon('calendar', 60, 1.3) + '<span class="t-title">' + month + '</span></div>' +
      '<span class="ro-n ro-a ' + cls + '-n" style="left:44px;top:168px;font-size:120px;color:var(--ground)">1,000</span>' +
      '<span class="ro-c ro-a ' + cls + '-c" style="left:46px;top:300px;color:#c9cdd0">' + cap + '</span>' +
      '<div class="ro-a" style="left:44px;right:44px;top:346px;height:14px;border-radius:7px;background:color-mix(in srgb, var(--ground) 16%, transparent)"><div class="ro-a ' + cls + '-f" style="left:0;top:0;bottom:0;width:100%;border-radius:7px;background:var(--ground)"></div></div></div>';
    h += card('ro-may', 280, 'May', 'credits left') + card('ro-jun', 1080, 'June', 'fresh credits, no carry-over') +
      '<svg class="ro-a ro-link" width="1920" height="1080" viewBox="0 0 1920 1080" style="left:0;top:0;overflow:visible;filter:drop-shadow(0 4px 10px rgba(0,0,0,.22))"><path d="M864 520 H1056" pathLength="1" fill="none" stroke="var(--ground)" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 1"/></svg>' +
      '<div class="ro-a ro-chip" style="left:0;top:0"><div class="ro-pill" style="background:var(--ground);color:var(--second);transform:translate(-50%,-50%)"><span class="ro-n" style="font-size:34px">500</span></div></div>' +
      '<div class="ro-a ro-stop" style="left:922px;top:482px;width:76px;height:76px;border-radius:999px;background:#353538;border:2px solid color-mix(in srgb, var(--ground) 30%, transparent);box-sizing:border-box;display:flex;align-items:center;justify-content:center;color:#ff6b6e;box-shadow:0 8px 20px rgba(0,0,0,.3)">' + P.icon('ban', 48, 2, 'ro-ban') + '</div>' +
      '<div class="ro-a ro-pillw" style="left:960px;top:784px;transform:translateX(-50%)"><div class="ro-pill" style="background:#3d1517;color:#ffb3b5;border:1.5px solid rgba(255,0,0,.35)"><span>Unused credits don’t roll over</span></div></div>';
  } else {
    // C · Cycle countdown: 500 unused credits ride the month out, then drop to 0 at the end of the cycle
    h += '<div class="ro-a ro-card" style="left:510px;top:200px;width:900px;height:680px">' + P.glass('', 'inset:0;border-radius:40px', '', false) +
      '<div class="ro-g ro-h"><div class="ro-a" style="left:0;right:0;top:56px;display:flex;justify-content:center;align-items:center;gap:14px">' + P.icon('clock', 44, 1.6, 'ro-clock') + '<span class="ro-c" style="font-size:34px;color:var(--second)">Unused credits</span></div></div>' +
      '<div class="ro-g ro-num"><span class="ro-n ro-a ro-big" style="left:450px;top:140px;font-size:200px;transform:translateX(-50%)">500</span></div>' +
      '<div class="ro-g ro-sub"><span class="ro-c ro-a ro-subt" style="left:450px;top:372px;transform:translateX(-50%)">of 1,000 this month</span></div>' +
      '<div class="ro-g ro-trk"><div class="ro-a" style="left:90px;right:90px;top:470px;height:10px;border-radius:5px;background:#eaebec"><div class="ro-a ro-fill" style="left:0;top:0;bottom:0;width:0;border-radius:5px;background:var(--second)"></div></div>' +
      '<div class="ro-a ro-dot" style="left:90px;top:463px;width:24px;height:24px;margin-left:-12px;border-radius:999px;background:var(--second);border:4px solid var(--ground);box-sizing:border-box;box-shadow:0 2px 6px rgba(0,0,0,.2)"></div>' +
      '<span class="ro-c ro-a" style="left:90px;top:510px;font-size:26px">May 1</span><span class="ro-c ro-a" style="right:90px;top:510px;font-size:26px">May 31</span></div>' +
      '<div class="ro-a ro-pillw" style="left:450px;top:580px;transform:translateX(-50%)"><div class="ro-pill" style="background:#ffe9ea;color:#d80125">' + P.icon('ban', 38, 1.8, 'ro-ban') + '<span>Doesn’t roll over</span></div></div></div>';
  }
  root.append(kit.h(h + '</div>'));
  st.V = V;
  if (V === 'A') {
    st.card = q('.ro-card').style; st.head = q('.ro-h').style; 
    st.used = q('.ro-used').style; st.unused = q('.ro-unused').style; st.usedN = q('.ro-usedn'); st.unL = q('.ro-unl'); st.unN = q('.ro-unn'); st.unW = q('.ro-unw').style;
    st.segs = qe('.ro-seg').map(e => e.style); st.fills = qe('.ro-segf').map(e => e.style); st.bar = q('.ro-bar').style;
    
    st.usedN.style.minWidth = Math.ceil(st.usedN.getBoundingClientRect().width) + 'px'; // the unused number hugs its coin instead (no fixed slot)
    st.unN.style.textAlign = 'right';
  } else if (V === 'B') {
    st.may = q('.ro-may').style; st.jun = q('.ro-jun').style; st.mayN = q('.ro-may-n'); st.mayF = q('.ro-may-f').style;
    st.link = q('.ro-link path'); st.chip = q('.ro-chip').style; st.chipIn = q('.ro-chip .ro-pill').style; st.stop = q('.ro-stop').style; st.ban = q('.ro-ban');
    st.pill = q('.ro-pillw').style; st.mayN.style.minWidth = Math.ceil(st.mayN.getBoundingClientRect().width) + 'px';
  } else {
    st.card = q('.ro-card').style; st.head = q('.ro-h').style; st.clock = q('.ro-clock'); st.num = q('.ro-num').style; st.big = q('.ro-big');
    st.sub = q('.ro-sub').style; st.subT = q('.ro-subt'); st.trk = q('.ro-trk').style; st.fill = q('.ro-fill').style; st.dot = q('.ro-dot').style;
    st.pill = q('.ro-pillw').style; st.ban = q('.ro-ban');
    st.big.style.minWidth = Math.ceil(st.big.getBoundingClientRect().width) + 'px'; st.big.style.textAlign = 'center';
  }
  return st;
}
function roRender(st, t) {
    const P = window.PX, K = k => roKeys(P, t, k);
  const pillIn = (at, s) => { P.rise(st.pill, t, at, 24, 0.5); st.pill.transform = 'translateX(-50%) ' + st.pill.transform; P.draw(st.ban, P.ease(t, at + 0.1, 0.6)); };
  if (st.V === 'A') {
    P.enter(st.card, t, RO.IN, RO.OUT);
    P.rise(st.head, t, RO.IN + 0.12, 56);
    P.rise(st.bar, t, RO.IN + 0.3, 56);
    // the slow month: half the segments fill, one by one
    for (let i = 0; i < 10; i++) {
      const used = i < 5, f = used ? P.ease(t, RO.HALF + i * 0.22, 0.35) : 0;
      st.fills[i].opacity = f.toFixed(4);
      if (!used) {
        const at = RO.OTHER + 0.3 + (9 - i) * 0.14, red = P.ease(t, RO.OTHER, 0.3), k = P.ease(t, at, 0.55);
        st.segs[i].background = P.mix('#3a3b3e', '#ff6b6e', red);
        st.segs[i].transform = 'translate(' + (k * 10).toFixed(2) + 'px,' + (k * 46).toFixed(2) + 'px) rotate(' + (k * (i % 2 ? 24 : -18)).toFixed(2) + 'deg)';
        st.segs[i].opacity = (1 - k).toFixed(4);
      }
    }
    P.rise(st.used, t, RO.HALF, 56);
    st.usedN.textContent = roFmt(K([[RO.HALF + 0.05, 250], [RO.HALF + 1.15, 500]]));
    P.rise(st.unused, t, RO.HALF + 0.06, 56); // rises together with "Used"
    st.unN.textContent = roFmt(K([[RO.HALF + 0.05, 1000], [RO.HALF + 1.15, 500]])); // unused drains from 1,000 to 500 as the used half fills
    const flip = P.prog(t, RO.OTHER + 0.1, 0.3);
    st.unL.textContent = flip < 0.5 ? 'Unused' : 'Doesn\u2019t roll over';
    st.unL.style.opacity = (Math.abs(flip - 0.5) * 2).toFixed(3);
    st.unL.style.color = flip < 0.5 ? '#c9cdd0' : '#ff6b6e';
    // a softer red that sits with the black glass; the coin turns red with the number
    st.unN.style.color = P.mix('#ffffff', '#ff6b6e', P.ease(t, RO.OTHER, 0.3)); st.unW.color = st.unN.style.color;
    // haptic buzz on the whole unused group: coin, 500 and the "Doesn't roll over" label together
    const buzz = 'translateX(' + roShake(P, t, RO.OTHER + 0.4).toFixed(2) + 'px)';
    st.unW.transform = buzz; st.unL.style.transform = buzz;
    // (no pill: the red "Wasted 500" carries the point)
  } else if (st.V === 'B') {
    P.enter(st.may, t, RO.IN, RO.OUT);
    // May drains to half over the slow month
    const left = K([[RO.HALF, 1000], [RO.HALF + 1.4, 500]]);
    st.mayN.textContent = roFmt(left); st.mayF.width = (left / 10).toFixed(2) + '%';
    P.enter(st.jun, t, RO.OTHER - 0.6, RO.OUT + 0.05);
    st.link.style.strokeDashoffset = String(1 - P.ease(t, RO.OTHER - 0.3, 0.5));
    st.link.style.opacity = t < RO.OTHER - 0.3 ? '0' : (1 - P.ease(t, RO.OUT, 0.25)).toFixed(4);
    // the unused 500 sets off for June, hits the stop, turns red, buzzes and drops away
    const cx = K([[RO.OTHER + 0.2, 560], [RO.OTHER + 1.0, 880]]), drop = P.ease(t, RO.OTHER + 1.9, 0.6);
    st.chip.transform = 'translate(' + (cx + roShake(P, t, RO.OTHER + 1.05)).toFixed(2) + 'px,' + (520 + drop * 60).toFixed(2) + 'px)';
    st.chip.opacity = (P.ease(t, RO.OTHER + 0.2, 0.3) * (1 - drop)).toFixed(4);
    const bad = P.ease(t, RO.OTHER + 1.0, 0.3);
    st.chipIn.background = P.mix('#ffffff', '#3d1517', bad); st.chipIn.color = P.mix('#0f0f10', '#ffb3b5', bad);
    P.rise(st.stop, t, RO.OTHER + 0.6, 24, 0.4); st.stop.opacity = (+st.stop.opacity * (1 - P.ease(t, RO.OUT, 0.25))).toFixed(4);
    P.draw(st.ban, P.ease(t, RO.OTHER + 0.7, 0.6));
    P.rise(st.pill, t, RO.OTHER + 2.4, 24, 0.5); st.pill.transform = 'translateX(-50%) ' + st.pill.transform;
    st.pill.opacity = (+st.pill.opacity * (1 - P.ease(t, RO.OUT, 0.25))).toFixed(4);
  } else {
    P.enter(st.card, t, RO.IN, RO.OUT);
    P.rise(st.head, t, RO.IN + 0.12, 56); P.draw(st.clock, P.ease(t, RO.IN + 0.2, 0.9));
    P.rise(st.trk, t, RO.IN + 0.28, 56);
    // the month runs; half the credits are left unused, then they drop to 0 when the cycle ends
    P.rise(st.num, t, RO.HALF, 56); P.rise(st.sub, t, RO.HALF + 0.1, 56);
    const v = t < RO.END ? K([[RO.HALF + 0.05, 250], [RO.HALF + 1.05, 500]]) : K([[RO.END, 500], [RO.END + 0.6, 0]]);
    st.big.textContent = roFmt(v);
    st.big.style.color = P.mix('#0f0f10', '#ff0000', P.ease(t, RO.END, 0.3));
    st.big.style.transform = 'translateX(calc(-50% + ' + roShake(P, t, RO.END + 0.6).toFixed(2) + 'px))';
    const flip = P.prog(t, RO.END + 0.2, 0.3);
    st.subT.textContent = flip < 0.5 ? 'of 1,000 this month' : 'gone at the end of the cycle';
    st.subT.style.opacity = (Math.abs(flip - 0.5) * 2).toFixed(3);
    const pos = K([[RO.HALF, 0], [RO.END, 1]]);
    st.fill.width = (pos * 100).toFixed(2) + '%'; st.dot.left = (90 + pos * 720).toFixed(2) + 'px';
    st.fill.background = P.mix('#0f0f10', '#ff0000', P.ease(t, RO.END, 0.3)); st.dot.background = st.fill.background;
    pillIn(RO.END + 1.0);
  }
}
kit.scene('rollover', {
  init(kit) {
    kit.css('.ro-a{position:absolute}.ro-g{position:absolute;inset:0}.ro-n{font-weight:400;letter-spacing:-0.03em;line-height:1;font-variant-numeric:tabular-nums;white-space:nowrap;font-family:"GeneralSans-Regular", var(--sans, system-ui, sans-serif)}' +
      '.ro-c{font-size:30px;font-weight:500;letter-spacing:-0.01em;color:var(--t3);white-space:nowrap;line-height:1}.ro-pill{display:flex;align-items:center;gap:12px;height:64px;padding:0 30px 0 22px;border-radius:32px;box-sizing:border-box;font-size:32px;font-weight:500;letter-spacing:-0.01em;white-space:nowrap;box-shadow:0 1px 2px rgba(15,15,16,.08), 0 8px 20px rgba(0,0,0,.22)}');
    const LABEL = { A: 'A \u00b7 Credit meter', B: 'B \u00b7 Month to month', C: 'C \u00b7 Cycle countdown' };
    this.st = [];
    if (RO_VARIANT === 'ALL') {
      // compare mode: the three versions run side by side at a third of their size, each under its letter
      ['A', 'B', 'C'].forEach((V, i) => {
        kit.stage.append(kit.h('<div class="ro-a" style="left:' + (i * 640) + 'px;top:288px;width:640px;text-align:center;font-size:30px;font-weight:500;letter-spacing:-0.01em;color:var(--ground);text-shadow:0 2px 12px rgba(0,0,0,.35)">' + LABEL[V] + '</div>'));
        const root = kit.h('<div class="ro-a" style="left:' + (i * 640) + 'px;top:360px;width:1920px;height:1080px;transform:scale(0.33333);transform-origin:0 0"></div>');
        kit.stage.append(root);
        this.st.push(roBuild(kit, V, root));
      });
    } else {
      const root = kit.h('<div class="ro-g"></div>');
      kit.stage.append(root);
      this.st.push(roBuild(kit, RO_VARIANT, root));
    }
  },
  render(t) {
    this.st.forEach(st => roRender(st, t));
  },
});
