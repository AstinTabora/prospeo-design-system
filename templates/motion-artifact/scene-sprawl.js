// Tool sprawl (Pipeline): rebuilt 1:1 from "Sample AE - Tool sprawl Pipeline.prospeo-ae.jsx" (same comp coordinates and beats).
const SP = { L0: 0, S: 2.6, X: 5.2, M: 8.0, P: 12.4, A: 15.4 };
SP.PAY1 = SP.S + 1.6; SP.EXPORT = SP.X + 0.3; SP.UPLOAD = SP.X + 2.6; SP.MATCH = SP.M + 0.6; SP.WRONG = SP.M + 2.6;
SP.CALL = SP.P + 0.1; SP.PAY2 = SP.P + 1.8; SP.INVOICE = SP.A + 1.0; SP.CONTRACT = SP.A + 1.9; SP.RENEWAL = SP.A + 2.9; SP.OUT = SP.A + 5.2;
const SP_PEOPLE = [['MC', 'Maya Chen'], ['LP', 'Leo Park'], ['AR', 'Ava Ruiz']];
const SP_FIELDS = [['First name', 'full_name', false], ['Company', 'company', true], ['Email', 'email', true], ['Phone', 'mobile_no', false]];
const SP_BADGE_ORDER = [1, 2, 0, 3]; // Company ✓, Email ✓, then First name ✗, Phone ✗
const SP_TOOLS = [['UpLead', null], ['Email sender', 'send'], ['Dialer', 'phone']];
const SP_ADMIN = [['receipt', 'Invoice'], ['doc', 'Contract'], ['calendar', 'Renews ']];
const SP_RENEW = ['Mar 14', 'Jun 2', 'Sep 9'];
// per-lead pastel tints from the kit (find blue, close green, connect purple): [top, bottom, initials]
const SP_TINT = [['#e6f1ff', '#cfe2ff', '#2f82cf'], ['#eafbf0', '#cdefd9', '#007e42'], ['#faeefe', '#f1dbf8', '#8a41bb']];
// piecewise keys on the house curve: [[t, v], ...]
function spKeys(P, t, k) {
  if (t <= k[0][0]) return k[0][1];
  for (let i = 0; i < k.length - 1; i++) if (t < k[i + 1][0]) return k[i][1] + (k[i + 1][1] - k[i][1]) * P.sharp(P.prog(t, k[i][0], k[i + 1][0] - k[i][0]));
  return k[k.length - 1][1];
}
kit.scene('sprawl', {
  init(kit) {
    const P = window.PX;
    kit.css('.sprawl-g{position:absolute;inset:0}.sprawl-t{position:absolute;margin:0;line-height:1;white-space:nowrap;font-weight:500;font-family:"GeneralSans-Medium", var(--sans, system-ui, sans-serif)}.sprawl-a{position:absolute}.sprawl-slot{height:60px;box-sizing:border-box;padding:0 26px 0 22px;border-radius:30px;display:flex;align-items:center;transform:translateX(-50%);color:var(--ground);font-size:38px;font-weight:500;letter-spacing:-0.02em;font-family:"GeneralSans-Medium", var(--sans, system-ui, sans-serif);white-space:nowrap}.sprawl-plus{line-height:46px;margin-right:2px}.sprawl-reel{display:block;width:0.64em;height:46px;overflow:hidden}.sprawl-strip{display:block}.sprawl-strip>span{display:block;height:46px;line-height:46px;text-align:center}');
    const T = (s, size, col, tr, x, base, c) => '<div class="sprawl-t" style="left:' + x + 'px;top:' + (base - 0.885 * size).toFixed(2) + 'px;font-size:' + size + 'px;color:' + col + ';letter-spacing:' + (tr / 1000) + 'em' + (c ? ';transform:translateX(-50%)' : '') + '">' + s + '</div>';
    const B = (cx, cy, w, h, r, css) => '<div class="sprawl-a" style="left:' + (cx - w / 2).toFixed(2) + 'px;top:' + (cy - h / 2).toFixed(2) + 'px;width:' + w + 'px;height:' + h + 'px;border-radius:' + r + 'px;box-sizing:border-box;' + css + '"></div>';
    const I = (g, size, w, x, y, col, cls) => '<div class="sprawl-a" style="left:' + (x - size / 2).toFixed(2) + 'px;top:' + (y - size / 2).toFixed(2) + 'px;color:' + col + '">' + P.icon(g, size, w, cls || '') + '</div>';
    const G = (cls, inner) => '<div class="sprawl-g ' + cls + '">' + inner + '</div>';
    const GL = (cls, cx, cy, w, h, r, dark) => P.glass(cls, 'left:' + (cx - w / 2) + 'px;top:' + (cy - h / 2) + 'px;width:' + w + 'px;height:' + h + 'px;border-radius:' + r + 'px', '', dark);
    const pill = (tone, g, s, size, cx, cy, w, h, ix, tx, tb, css) => {
      const green = tone === 'green', col = green ? '#007e42' : 'var(--ground)';
      return B(cx, cy, w, h, size * 0.5, (green ? 'background:#eafbf0' : 'background:color-mix(in srgb, var(--ground) 14%, transparent)') + (css ? ';' + css : '')) + I(g, size * 1.05, 2, ix, cy, col) + T(s, size, col, 0, tx, tb);
    };
    // cost tag (dark-mode red tint: deep red ground, light red ink, to sit with the black glass): three reels that roll like a slot machine and land on $
    const SLOT_SYMS = ['\u20ac', '\u00a3', '\u00a5', '$', '\u20ac', '\u00a3', '\u00a5', '$', '\u20ac', '\u00a3', '$'];
    const reel = () => '<span class="sprawl-reel"><span class="sprawl-strip">' + SLOT_SYMS.map(c => '<span>' + c + '</span>').join('') + '</span></span>';
    const slot = (cx, cy, css) => '<div class="sprawl-a sprawl-slot" style="left:' + cx + 'px;top:' + (cy - 30) + 'px;' + css + '"><span class="sprawl-plus">\u2212</span>' + reel() + reel() + reel() + '</div>';
    // Lineup tags sit on the card's bottom edge (card bottom y 498), solid with a soft shadow for depth
    const TAG_SH = 'box-shadow:0 1px 2px rgba(15,15,16,.08), 0 8px 20px rgba(0,0,0,.22)';
    const line = (cls, x0, x1, y, w, shadow) => '<svg class="' + cls + '" width="1920" height="1080" viewBox="0 0 1920 1080" style="position:absolute;left:0;top:0;overflow:visible' + (shadow ? ';filter:drop-shadow(0 4px 10px rgba(0,0,0,.22))' : '') + '"><path d="M' + x0 + ' ' + y + ' H' + x1 + '" pathLength="1" fill="none" stroke="var(--ground)" stroke-width="' + w + '" stroke-linecap="round" stroke-dasharray="1 1"/></svg>';
    // "New tool" tag: white pill with a sparkle, sits on a card's top edge near its right corner
    const newTag = (cx, cy, k) => '<div class="sprawl-a" style="left:' + cx + 'px;top:' + (cy - 28) + 'px;height:56px;transform:translateX(-50%) scale(' + (k || 1) + ');display:flex;align-items:center;gap:10px;padding:0 24px 0 18px;border-radius:28px;box-sizing:border-box;background:var(--ground);color:var(--second);white-space:nowrap;' + TAG_SH + '">' + P.icon('sparkle', 34, 1.6, 'sprawl-sp') + '<span class="sprawl-t" style="position:static;font-size:30px;letter-spacing:-0.01em">New tool</span></div>';
    let h = '<div class="ground">';
    // 3 · Connector line + CSV chip: under both tool cards, chip above the line
    h += line('sprawl-cl', 780, 1140, 540, 4, true);
    h += '<div class="sprawl-a sprawl-csv" style="left:0;top:0;width:0;height:0">' + GL('', 0, 0, 184, 88, 29, false) + I('doc', 48, 1.6, -46, 0, 'var(--second)') + T('CSV', 36, 'var(--second)', -10, -10, 13) + '</div>';
    // 1 · UpLead card (white glass), slides left when the email tool arrives
    let people = '';
    SP_PEOPLE.forEach((p, i) => {
      const y = 504 + 72 * i;
      people += G('sprawl-up-p', B(318, y, 44, 44, 22, 'background:linear-gradient(180deg, ' + SP_TINT[i][0] + ', ' + SP_TINT[i][1] + ')') + T(p[0], 16.72, SP_TINT[i][2], -10, 318, y + 6.22, true) + T(p[1], 30, 'var(--second)', -10, 356, y + 11) + I('phone', 44, 1.5, 670, y, 'var(--second)', 'sprawl-up-ph') + I('email', 44, 1.5, 726, y, 'var(--second)', 'sprawl-up-em'));
    });
    h += G('sprawl-up', GL('sprawl-up-gl', 960, 540, 520, 360, 36, false) + G('sprawl-upc',
      G('sprawl-up-h', '<img class="sprawl-a" src="' + kit.assets.url('uplead-logo.png') + '" style="left:296px;top:392px;width:56px;height:56px;border-radius:13px">' + T('UpLead List', 36, 'var(--second)', -20, 368, 433.5)) +
      G('sprawl-up-d', B(520, 461, 448, 2, 0, 'background:var(--hair)')) + people));
    // 2 · Email sender card (black glass)
    h += G('sprawl-es', GL('', 1400, 540, 520, 360, 36, true) + G('sprawl-es-c', G('sprawl-es-i', I('send', 104, 1.2, 1400, 470, 'var(--ground)', 'sprawl-es-ic')) +
      G('sprawl-es-n', T('Email sender', 40, 'var(--ground)', -20, 1400, 582, true))) +
      G('sprawl-es-p', slot(1400, 648, 'background:#3d1517;color:#ffb3b5;border:1.5px solid rgba(255,0,0,.35);' + TAG_SH + ';transform:translateX(-50%) scale(1.25)')) +
      // "New tool" label on the card's top edge, near the right corner
      G('sprawl-es-new', newTag(1548, 360)));
    // 4 · Field mapping card (black glass)
    let fields = '';
    SP_FIELDS.forEach((f, i) => {
      const fy = 396 + 96 * i;
      fields += G('sprawl-mp-s', B(638, fy, 300, 64, 20, 'background:color-mix(in srgb, var(--ground) 92%, transparent)') + T(f[0], 30, 'var(--second)', 0, 512, fy + 11)) +
        G('sprawl-mp-t', B(1282, fy, 298, 62, 20, 'border:2px solid color-mix(in srgb, var(--ground) 35%, transparent)') + T(f[1], 30, 'var(--ground)', 0, 1158, fy + 11)) +
        line('sprawl-mp-l', 792, 1128, fy, 3, false) +
        '<div class="sprawl-a sprawl-mp-b" style="left:' + (960 - 26) + 'px;top:' + (fy - 26) + 'px;width:52px;height:52px;border-radius:999px;box-sizing:border-box;border:3px solid var(--ground);background:' + (f[2] ? '#077249' : 'var(--main)') + ';box-shadow:0 6px 16px rgba(0,0,0,.16);display:flex;align-items:center;justify-content:center;color:var(--ground)">' + P.icon(f[2] ? 'check' : 'close', 26, 3.2) + '</div>';
    });
    h += G('sprawl-mp', GL('', 960, 540, 1040, 480, 36, true) + fields);
    // 5 · Tool lineup: each tool grows invoice, contract and renewal pills
    let tools = '';
    SP_TOOLS.forEach((tl, c) => {
      const cx = 480 + 480 * c, dark = c > 0, ink = dark ? 'var(--ground)' : 'var(--second)';
      let admin = '';
      SP_ADMIN.forEach((a, j) => {
        const ay = 578 + 78 * j;
        admin += G('sprawl-lu-a', GL('', cx, ay, 440, 64, 22, true) + I(a[0], 36, 1.6, cx - 180, ay, 'var(--ground)') + T(j === 2 ? a[1] + SP_RENEW[c] : a[1], 26, 'var(--ground)', 0, cx - 150, ay + 9.5));
      });
      tools += G('sprawl-lu-c', GL('', cx, 398, 440, 200, 32, dark) +
        G('sprawl-lu-m', dark ? I(tl[1], 80, 1.3, cx, 354.5, 'var(--ground)', 'sprawl-lu-ic') : '<img class="sprawl-a" src="' + kit.assets.url('uplead-logo.png') + '" style="left:' + (cx - 36) + 'px;top:318.5px;width:72px;height:72px;border-radius:17px">') +
        G('sprawl-lu-n', T(tl[0], 36, ink, -20, cx, 442.5, true)) +
        (dark ? G('sprawl-lu-new', newTag(cx + 128, 298, 0.72)) : '') + // smaller on the lineup cards
        G('sprawl-lu-p', dark ? slot(cx, 498, 'background:#3d1517;color:#ffb3b5;border:1.5px solid rgba(255,0,0,.35);' + TAG_SH) : '<div class="sprawl-a" style="left:' + cx + 'px;top:468px;height:60px;transform:translateX(-50%);display:flex;align-items:center;gap:10px;padding:0 28px 0 22px;border-radius:30px;box-sizing:border-box;background:#eafbf0;color:#007e42;white-space:nowrap;' + TAG_SH + '">' + P.icon('check', 34, 2) + '<span class="sprawl-t" style="position:static;font-size:32px;letter-spacing:-0.01em">List built</span></div>') + admin);
    });
    h += G('sprawl-lu', tools) + '</div>';
    kit.stage.append(kit.h(h));
    const q = s => kit.stage.querySelector(s), qa = s => [...kit.stage.querySelectorAll(s)].map(e => e.style), qe = s => [...kit.stage.querySelectorAll(s)];
    this.up = q('.sprawl-up').style; this.upGl = q('.sprawl-up-gl').style; this.upc = q('.sprawl-upc').style;
    this.upH = q('.sprawl-up-h').style; this.upD = q('.sprawl-up-d').style; this.upP = qa('.sprawl-up-p'); this.upEm = qe('.sprawl-up-em'); this.upPh = qe('.sprawl-up-ph');
    this.es = q('.sprawl-es').style; this.esI = q('.sprawl-es-i').style; this.esIc = q('.sprawl-es-ic'); this.esN = q('.sprawl-es-n').style; this.esP = q('.sprawl-es-p').style; this.esC = q('.sprawl-es-c').style; this.esNew = q('.sprawl-es-new').style; this.esSp = q('.sprawl-es-new .sprawl-sp');
    this.cl = q('.sprawl-cl'); this.clP = q('.sprawl-cl path'); this.csv = q('.sprawl-csv').style;
    this.mp = q('.sprawl-mp').style; this.mpS = qa('.sprawl-mp-s'); this.mpT = qa('.sprawl-mp-t'); this.mpL = qe('.sprawl-mp-l path'); this.mpB = qa('.sprawl-mp-b');
    this.strips = qe('.sprawl-slot').map(e => [...e.querySelectorAll('.sprawl-strip')].map(x => x.style));
    this.lu = q('.sprawl-lu').style; this.luC = qa('.sprawl-lu-c'); this.luM = qa('.sprawl-lu-m'); this.luIc = qe('.sprawl-lu-ic'); this.luN = qa('.sprawl-lu-n'); this.luP = qa('.sprawl-lu-p'); this.luA = qa('.sprawl-lu-a'); this.luNew = qa('.sprawl-lu-new'); this.luSp = qe('.sprawl-lu-new .sprawl-sp');
  },
  render(t) {
    const P = window.PX, K = (k) => spKeys(P, t, k);
    // 1 · UpLead card
    P.enter(this.up, t, SP.L0 + 0.1, SP.M);
    this.upGl.left = (K([[SP.S, 960], [SP.S + 0.6, 520]]) - 260).toFixed(2) + 'px';
    this.upc.transform = 'translateX(' + K([[SP.S, 440], [SP.S + 0.6, 0]]).toFixed(2) + 'px)';
    P.rise(this.upH, t, SP.L0 + 0.15, 40);
    P.rise(this.upD, t, SP.L0 + 0.2, 40);
    this.upP.forEach((s, i) => P.rise(s, t, SP.L0 + 0.25 + i * 0.08, 40));
    this.upPh.forEach((e, i) => P.draw(e, P.ease(t, SP.L0 + 0.35 + i * 0.08, 0.7)));
    this.upEm.forEach((e, i) => P.draw(e, P.ease(t, SP.L0 + 0.4 + i * 0.08, 0.7)));
    // 2 · Email sender
    P.enter(this.es, t, SP.S + 0.2, SP.M);
    P.rise(this.esI, t, SP.S + 0.25, 40);
    P.draw(this.esIc, P.ease(t, SP.S + 0.3, 0.9));
    P.rise(this.esN, t, SP.S + 0.32, 40);
    // icon + name sit centred in the card until the cost tag arrives, then move up to make room
    this.esC.transform = 'translateY(' + K([[SP.PAY1, 35], [SP.PAY1 + 0.65, 0]]).toFixed(2) + 'px)';
    P.rise(this.esP, t, SP.PAY1, 24);
    P.rise(this.esNew, t, SP.S + 0.45, 24);
    P.draw(this.esSp, P.ease(t, SP.S + 0.5, 0.7));
    // 3 · Connector + CSV chip
    const ck = P.ease(t, SP.X, 0.5);
    this.clP.style.strokeDashoffset = String(1 - ck);
    this.cl.style.opacity = t < SP.X ? '0' : (1 - P.ease(t, SP.M, 0.25)).toFixed(4);
    // two moves: eases into the centre, holds briefly, then eases on under the Email sender card
    const cx = K([[SP.EXPORT + 0.45, 670], [SP.EXPORT + 1.25, 960], [SP.EXPORT + 1.45, 960], [SP.EXPORT + 2.25, 1250]]);
    const cs = t < SP.UPLOAD ? K([[SP.EXPORT, 0.9], [SP.EXPORT + 0.35, 1]]) : K([[SP.UPLOAD, 1], [SP.UPLOAD + 0.3, 0.85]]);
    this.csv.transform = 'translate(' + cx.toFixed(2) + 'px,540px) scale(' + cs.toFixed(4) + ')';
    this.csv.opacity = (t < SP.UPLOAD ? K([[SP.EXPORT, 0], [SP.EXPORT + 0.35, 1]]) : K([[SP.UPLOAD, 1], [SP.UPLOAD + 0.3, 0]])).toFixed(4);
    // "+$$$" reels: spin from each tag's entrance, landing left to right
    const SPIN = [SP.PAY1, SP.P + 0.1 + 0.08 + 0.16, SP.CALL + 0.4 + 0.16];
    this.strips.forEach((reels, n) => reels.forEach((st, i) => {
      const k = 1 - Math.pow(1 - P.prog(t, SPIN[n] + 0.05, 0.75 + 0.15 * i), 3);
      st.transform = 'translateY(' + (-k * 10 * 46).toFixed(2) + 'px)';
    }));
    // 4 · Field mapping
    P.enter(this.mp, t, SP.M + 0.1, SP.P);
    SP_FIELDS.forEach((f, i) => {
      // links draw in a cascade 80 ms apart; the badges come later, one at a time: both checks first, then both crosses
      const fa = SP.MATCH + i * 0.08, good = f[2], hit = SP.M + 1.2 + SP_BADGE_ORDER.indexOf(i) * 0.45;
      P.rise(this.mpS[i], t, SP.M + 0.2 + i * 0.08, 40);
      P.rise(this.mpT[i], t, SP.M + 0.26 + i * 0.08, 40);
      const p = this.mpL[i];
      p.style.strokeDashoffset = String(1 - P.ease(t, fa, 0.4));
      p.style.opacity = t >= fa ? '1' : '0';
      if (!good) p.style.stroke = P.mix('#ffffff', '#ff0000', P.ease(t, hit, 0.3));
      const s = 30 + 70 * P.ease(t, hit, 0.45);
      // X badges: a subtle haptic side-to-side buzz as they land (6px, 3 cycles, decaying over 0.42 s)
      const hq = P.prog(t, hit + 0.2, 0.42), buzz = !good && hq > 0 && hq < 1 ? 6 * Math.sin(2 * Math.PI * 3 * hq) * (1 - hq) : 0;
      this.mpB[i].transform = 'translateX(' + buzz.toFixed(2) + 'px) scale(' + (s / 100).toFixed(4) + ')';
      this.mpB[i].opacity = P.c01((s - 30) / 70 * 2).toFixed(4);
    });
    // 5 · Tool lineup (stays centred as the admin pills open)
    this.lu.transform = 'translateY(' + K([[SP.INVOICE - 0.1, 137.5], [SP.INVOICE + 0.4, 93.5], [SP.CONTRACT - 0.1, 93.5], [SP.CONTRACT + 0.4, 54.5], [SP.RENEWAL - 0.1, 54.5], [SP.RENEWAL + 0.4, 15.5]]).toFixed(2) + 'px)';
    const ADMIN_AT = [SP.INVOICE, SP.CONTRACT, SP.RENEWAL];
    for (let c = 0; c < 3; c++) {
      const at = c < 2 ? SP.P + 0.1 + c * 0.08 : SP.CALL + 0.4;
      P.enter(this.luC[c], t, at, SP.OUT);
      P.rise(this.luM[c], t, at + 0.05, 40);
      if (c > 0) P.draw(this.luIc[c - 1], P.ease(t, at + 0.1, 0.9));
      P.rise(this.luN[c], t, at + 0.1, 40);
      P.rise(this.luP[c], t, at + 0.16, 24);
      if (c > 0) { P.rise(this.luNew[c - 1], t, at + 0.2, 24); P.draw(this.luSp[c - 1], P.ease(t, at + 0.25, 0.7)); }
      for (let j = 0; j < 3; j++) P.rise(this.luA[c * 3 + j], t, ADMIN_AT[j] + c * 0.08, 24);
    }
  },
});
