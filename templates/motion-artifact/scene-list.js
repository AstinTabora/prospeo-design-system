const LIST_PEOPLE = [['MC', 'Maya Chen', 'maya@northfield.co'], ['DO', 'Daniel Ortiz', 'd.ortiz@brightway.io'], ['PN', 'Priya Nair', 'priya@kestrelhq.com'], ['LW', 'Liam Walsh', 'liam@harborlane.co'], ['SR', 'Sofia Rossi', 'sofia@veltra.io'], ['NK', 'Noah Kim', 'noah@ashgrove.com']];
const LIST_TINT = [['#e6f1ff', '#cfe2ff', '#98c3f6'], ['#eafbf0', '#cdefd9', '#8fd6ac'], ['#faeefe', '#f1dbf8', '#d3a9ec'], ['#fff3dd', '#ffe8bf', '#f6c47e'], ['#fffbc9', '#f8ee8a', '#e3cf4f'], ['#e6f1ff', '#cfe2ff', '#98c3f6']];
const LIST_ROW = 96, LIST_IN = 0.1, LIST_OUT = 7.45;
const listRowAt = i => LIST_IN + 0.45 + i * 0.1;
const listOkAt = i => 2.75 + i * 0.18;
// "VERIFIED" bracket: draws down the right side of the checks once the last one lands, then the label rises beside it
const LIST_BRACKET = 3.95;
kit.scene('list', {
  init(kit) {
    const P = window.PX;
    let rows = '';
    LIST_PEOPLE.forEach((p, i) => {
      rows += '<div class="list-row" style="position:absolute;left:0;right:0;top:' + (152 + i * LIST_ROW) + 'px;height:' + LIST_ROW + 'px;padding:0 40px;display:flex;align-items:center;gap:24px;box-sizing:border-box;border-bottom:2px solid var(--hair)">' +
        '<div class="ini" style="width:56px;height:56px;overflow:hidden;align-items:flex-end;background:linear-gradient(180deg, ' + LIST_TINT[i][0] + ', ' + LIST_TINT[i][1] + ');color:' + LIST_TINT[i][2] + '"><svg viewBox="0 0 24 24" width="56" height="56" style="display:block"><circle cx="12" cy="9.6" r="4.3" fill="currentColor"/><path d="M3.2 25.5a8.8 8.2 0 0 1 17.6 0z" fill="currentColor"/></svg></div>' +
        '<span style="font-size:36px;font-weight:500;letter-spacing:-0.01em;white-space:nowrap;width:300px">' + p[1] + '</span>' +
        '<span class="t-cap" style="flex:1">' + p[2] + '</span>' +
        '<div style="position:relative;width:56px;height:56px">' +
        '<div class="badge list-on">' + P.icon('check', 34, 2.6, 'list-onic') + '</div></div></div>';
    });
    // bracket in card coordinates: spans the six checks (badge tops 172 → bottoms 708), 32px right of the card edge, ticks point back at the checks
    const bracket = '<svg class="list-br" width="1000" height="744" viewBox="0 0 1000 744" style="position:absolute;left:0;top:0;overflow:visible;filter:drop-shadow(0 2px 8px rgba(0,0,0,.3))">' +
      '<path d="M1018 172 H1032 V708 H1018" pathLength="1" fill="none" stroke="var(--ground)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 1" stroke-dashoffset="1"/></svg>' +
      '<div class="list-vf" style="position:absolute;left:1052px;top:440px;margin-top:-14px;font-size:28px;line-height:1;font-weight:600;font-family:\'GeneralSans-Semibold\', var(--sans, system-ui, sans-serif);letter-spacing:0.14em;color:var(--ground);white-space:nowrap;text-shadow:0 2px 12px rgba(0,0,0,.35)">VERIFIED</div>';
    kit.stage.append(kit.h('<div class="ground">' +
      '<div class="list-card" style="position:absolute;left:460px;top:168px;width:1000px;height:744px">' +
      P.glass('list-glass', 'left:0;top:0;width:100%;height:152px;overflow:hidden',
        '<div class="list-head" style="height:150px;padding:0 40px;display:flex;align-items:center;justify-content:space-between"><div style="display:flex;align-items:center;gap:20px"><img class="list-logo" src="' + kit.assets.url('uplead-logo.png') + '" style="width:64px;height:64px;display:block;filter:drop-shadow(0 6px 16px rgba(15,15,16,.12))"><span class="t-title">Contacts</span></div>' +
        '<div class="cta list-btn" style="width:220px;height:76px;font-size:32px">' + P.icon('download', 36, 1.6, 'list-dl') + '<span>Export</span></div></div>' +
        '<div class="hair list-head" style="margin:0 40px"></div>' + rows) +
      bracket + '</div></div>'));
    const q = s => kit.stage.querySelector(s), qa = s => [...kit.stage.querySelectorAll(s)];
    this.card = q('.list-card').style;
    this.glass = q('.list-glass').style;
    this.heads = qa('.list-head').map(e => e.style);
    this.rows = qa('.list-row').map(e => ({ s: e.style, on: e.querySelector('.list-on').style, onic: e.querySelector('.list-onic') }));
    this.logo = q('.list-logo').style;
    this.btn = q('.list-btn').style;
    this.dl = q('.list-dl');
    this.br = q('.list-br path').style; this.vf = q('.list-vf').style;
  },
  render(t) {
    const P = window.PX;
    P.enter(this.card, t, LIST_IN, LIST_OUT);
    this.heads.forEach((s, i) => P.rise(s, t, LIST_IN + 0.12 + i * 0.08));
    P.rise(this.logo, t, LIST_IN + 0.24, 24, 0.5);
    let grow = 0;
    this.rows.forEach((r, i) => {
      const at = listRowAt(i);
      grow += P.ease(t, at, 0.4);
      P.pop(r.s, t, at);
      P.pop(r.on, t, listOkAt(i));
      const soft = x => 0.5 - 0.5 * Math.cos(Math.PI * x);
      const tint = soft(P.prog(t, listOkAt(i) - 0.05, 0.45)) * (1 - soft(P.prog(t, listOkAt(i) + 0.5, 1.1)));
      r.s.background = 'color-mix(in srgb, var(--accent) ' + (tint * 12).toFixed(2) + '%, transparent)';
      P.draw(r.onic, P.ease(t, listOkAt(i) + 0.12, 0.4));
    });
    this.glass.height = (152 + (LIST_PEOPLE.length * LIST_ROW + 16) * P.ease(t, listRowAt(0) - 0.05, 0.6)).toFixed(1) + 'px';
    const down = P.ease(t, 2.4, 0.12), up = P.ease(t, 2.56, 0.3);
    const press = down * (1 - up);
    this.btn.transform = 'scale(' + (1 - 0.12 * press).toFixed(4) + ')';
    const grey = P.ease(t, 2.5, 0.45);
    const red = press > 0 && grey < 1 ? P.mix('#ff0000', '#d80125', press) : '';
    this.btn.background = grey > 0 ? 'color-mix(in srgb, #e1e2e3 ' + (grey * 100).toFixed(1) + '%, ' + (red || '#ff0000') + ')' : (red || '');
    this.btn.color = P.mix('#ffffff', '#848d92', grey);
    this.btn.boxShadow = grey > 0 ? '0 1px 2px rgba(15,15,16,' + (0.06 * (1 - grey)).toFixed(3) + '), 0 10px 28px rgba(0,0,0,' + (0.18 * (1 - grey)).toFixed(3) + ')' : '';
    P.draw(this.dl, P.ease(t, LIST_IN + 0.3, 0.7));
    // VERIFIED bracket: line draws on top to bottom, then the label rises in beside it
    const bk = P.ease(t, LIST_BRACKET, 0.6);
    this.br.strokeDashoffset = String(1 - bk); this.br.opacity = t < LIST_BRACKET ? '0' : '1';
    P.rise(this.vf, t, LIST_BRACKET + 0.3, 24, 0.5);
  },
});
