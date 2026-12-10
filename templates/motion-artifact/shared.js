window.PX = (function () {
  function bz(x1, y1, x2, y2) {
    const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx, cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
    const X = s => ((ax * s + bx) * s + cx) * s, Y = s => ((ay * s + by) * s + cy) * s;
    return x => { if (x <= 0) return 0; if (x >= 1) return 1; let lo = 0, hi = 1, s = x; for (let i = 0; i < 26; i++) { if (X(s) < x) lo = s; else hi = s; s = (lo + hi) / 2; } return Y(s); };
  }
  const sharp = bz(0.6, 0, 0, 1);
  const c01 = v => Math.max(0, Math.min(1, v));
  const prog = (t, a, d) => d <= 0 ? (t >= a ? 1 : 0) : c01((t - a) / d);
  const ease = (t, at, dur) => sharp(prog(t, at, dur == null ? 0.4 : dur));
  const ICONS = {
    email: ['M6 4.5h12a3.5 3.5 0 013.5 3.5v8a3.5 3.5 0 01-3.5 3.5H6A3.5 3.5 0 012.5 16V8A3.5 3.5 0 016 4.5z', 'M6.5 9l5.5 3.8L17.5 9'],
    phone: ['M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a1 1 0 01-1 1A16 16 0 014 5a1 1 0 011-1z'],
    check: ['M5 12.5l4.5 4.5L19 7.5'],
    checkCircle: ['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z', 'M8 12.3l2.8 2.8L16 9.8'],
    users: ['M8.5 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z', 'M2.5 19.5c0-3.3 2.7-5.5 6-5.5c3.3 0 6 2.2 6 5.5', 'M15.5 4.3a3.5 3.5 0 0 1 0 6.4', 'M17.5 14.3c2.3.6 4 2.5 4 5.2'],
    download: ['M12 4v11', 'M7 10.5l5 5 5-5', 'M5 20h14'],
    shield: ['M12 3l7 2.8v5.4c0 4.4-3 8.2-7 9.8-4-1.6-7-5.4-7-9.8V5.8z', 'M9 12l2.2 2.2L15.5 10'],
    send: ['M20.5 3.5L3.5 10.2l7 3.3 3.3 7z', 'M20.5 3.5l-10 10'],
    dollar: ['M20.5 12a8.5 8.5 0 10-17 0a8.5 8.5 0 1017 0z', 'M14.75 9.4c-.4-1.05-1.5-1.8-2.75-1.8-1.6 0-2.75.9-2.75 2.1 0 2.9 5.5 1.6 5.5 4.6 0 1.2-1.15 2.1-2.75 2.1-1.3 0-2.4-.7-2.8-1.85', 'M12 5.9v1.7M12 16.5v1.6'],
    doc: ['M7 2.75h6.5L19 8.25V20a1.25 1.25 0 01-1.25 1.25H7A1.25 1.25 0 015.75 20V4A1.25 1.25 0 017 2.75z', 'M13.25 2.75v5.5H19', 'M9 12.5h6M9 16.5h4'],
    receipt: ['M6 3.5H18V20.5L16 19L14 20.5L12 19L10 20.5L8 19L6 20.5Z', 'M9 8h6M9 11.5h6M9 15h3.5'],
    calendar: ['M5 5.5h14a1.5 1.5 0 011.5 1.5v12a1.5 1.5 0 01-1.5 1.5H5A1.5 1.5 0 013.5 19V7A1.5 1.5 0 015 5.5z', 'M3.5 10h17', 'M8 3.5v4M16 3.5v4'],
    close: ['M6.5 6.5l11 11', 'M17.5 6.5l-11 11'],
    filter: ['M4 5h16l-6.2 7.4V18l-3.6 2v-7.6z'],
    list: ['M9 6.5h11M9 12h11M9 17.5h11', 'M4.5 6.5h.01M4.5 12h.01M4.5 17.5h.01'],
    plus: ['M12 5v14', 'M5 12h14'],
    sparkle: ['M11 3.5l1.8 5.2 5.2 1.8-5.2 1.8L11 17.5l-1.8-5.2L4 10.5l5.2-1.8z', 'M18 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z'],
    coin: ['M20.5 12a8.5 8.5 0 10-17 0a8.5 8.5 0 1017 0z', 'M16.25 12a4.25 4.25 0 10-8.5 0a4.25 4.25 0 108.5 0z'],
    ban: ['M20.5 12a8.5 8.5 0 10-17 0a8.5 8.5 0 1017 0z', 'M6 6l12 12'],
    clock: ['M20.5 12a8.5 8.5 0 10-17 0a8.5 8.5 0 1017 0z', 'M12 7.5V12l3 2'],
    lockBody: ['M7 11h10a1.5 1.5 0 011.5 1.5v6A1.5 1.5 0 0117 20H7a1.5 1.5 0 01-1.5-1.5v-6A1.5 1.5 0 017 11z'],
    lockShackle: ['M8.5 11V8a3.5 3.5 0 017 0v3'],
    undo: ['M9 14.5L4 9.5l5-5', 'M4 9.5h10.5a5.5 5.5 0 010 11H11'],
    sequence: ['M5 3h4a2 2 0 012 2v4a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2z', 'M7 11v4a2 2 0 002 2h4', 'M15 13h4a2 2 0 012 2v4a2 2 0 01-2 2h-4a2 2 0 01-2-2v-4a2 2 0 012-2z']
  };
  function icon(glyph, size, width, cls) {
    const s = Math.round(size * 0.82);
    return '<div class="ico ' + (cls || '') + '" style="width:' + size + 'px;height:' + size + 'px"><svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '">' + ICONS[glyph].map(d => '<path d="' + d + '" pathLength="1" stroke-width="' + width + '"/>').join('') + '</svg></div>';
  }
  function draw(el, k) {
    const ps = el.querySelectorAll('path'), n = ps.length, lag = 0.35;
    ps.forEach((p, i) => { const ki = c01(k * (1 + lag * (n - 1)) - i * lag); p.style.strokeDashoffset = String(1 - ki); p.style.opacity = ki > 0.001 ? '1' : '0'; });
  }
  function glass(cls, style, inner, dark) { return '<div class="glass ' + (dark ? 'glass-dark ' : '') + cls + '" style="' + style + '"><div class="glass-edge"></div>' + inner + '</div>'; }
  function enter(s, t, at, out, dy) { dy = dy == null ? 24 : dy; const k = sharp(prog(t, at, 0.4)), x = out == null ? 0 : sharp(prog(t, out, 0.25)); s.opacity = (k * (1 - x)).toFixed(4); s.transform = 'translateY(' + ((1 - k) * dy + x * 8).toFixed(2) + 'px)'; }
  function rise(s, t, at, dy, dur) { dy = dy == null ? 56 : dy; const k = sharp(prog(t, at, dur == null ? 0.65 : dur)); s.opacity = k.toFixed(4); s.transform = 'translateY(' + ((1 - k) * dy).toFixed(2) + 'px)'; }
  function pop(s, t, at) { const k = sharp(prog(t, at, 0.3)); s.opacity = c01(k * 1.8).toFixed(4); s.transform = 'scale(' + (0.9 + 0.1 * k).toFixed(4) + ')'; }
  function mix(a, b, k) { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); const A = p(a), B = p(b); return 'rgb(' + A.map((v, i) => Math.round(v + (B[i] - v) * k)).join(',') + ')'; }
  return { sharp, prog, ease, c01, icon, draw, glass, enter, rise, pop, mix };
})();