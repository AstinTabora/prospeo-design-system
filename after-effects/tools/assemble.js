// Prospeo AE export assembler — paste into a design session's run_script.
// 1) svgToAE(d) converts an SVG path (24-grid) into AE {v,i,o,c} sub-paths centred on 0,0.
// 2) glyphData(kitSrc, name) pulls a STROKE_ICONS glyph from motion-kit.jsx.
// 3) capture: run CAPTURE_SNIPPET in save_screenshot steps (in_memory_png_key), then framesFromCaptures().
// 4) wrapExport(META, runtimeSrc, buildSrc) returns the final .prospeo-ae.jsx text.

function tokenize(d) {
  let i = 0;
  const ws = () => { while (i < d.length && /[\s,]/.test(d[i])) i++; };
  const num = () => { ws(); const m = /^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?/i.exec(d.slice(i)); if (!m) throw new Error('num at ' + i + ' in ' + d); i += m[0].length; return parseFloat(m[0]); };
  const flag = () => { ws(); return d[i++] === '1' ? 1 : 0; };
  return { num, flag, peek: () => { ws(); return i < d.length && /[a-zA-Z]/.test(d[i]) ? d[i] : null; }, next: () => { ws(); return d[i++]; }, done: () => { ws(); return i >= d.length; } };
}
function arcToCubics(x1, y1, rx, ry, phi, fa, fs, x2, y2) {
  const rad = phi * Math.PI / 180, cos = Math.cos(rad), sin = Math.sin(rad);
  const dx = (x1 - x2) / 2, dy = (y1 - y2) / 2, x1p = cos * dx + sin * dy, y1p = -sin * dx + cos * dy;
  rx = Math.abs(rx); ry = Math.abs(ry);
  const lam = (x1p * x1p) / (rx * rx) + (y1p * y1p) / (ry * ry); if (lam > 1) { rx *= Math.sqrt(lam); ry *= Math.sqrt(lam); }
  const sign = fa === fs ? -1 : 1, num = rx * rx * ry * ry - rx * rx * y1p * y1p - ry * ry * x1p * x1p;
  const co = sign * Math.sqrt(Math.max(0, num / (rx * rx * y1p * y1p + ry * ry * x1p * x1p)));
  const cxp = co * rx * y1p / ry, cyp = -co * ry * x1p / rx, cx = cos * cxp - sin * cyp + (x1 + x2) / 2, cy = sin * cxp + cos * cyp + (y1 + y2) / 2;
  const ang = (ux, uy, vx, vy) => Math.atan2(ux * vy - uy * vx, ux * vx + uy * vy);
  const t1 = ang(1, 0, (x1p - cxp) / rx, (y1p - cyp) / ry); let dt = ang((x1p - cxp) / rx, (y1p - cyp) / ry, (-x1p - cxp) / rx, (-y1p - cyp) / ry);
  if (!fs && dt > 0) dt -= 2 * Math.PI; if (fs && dt < 0) dt += 2 * Math.PI;
  const segs = Math.max(1, Math.ceil(Math.abs(dt) / (Math.PI / 2) - 1e-9)), out = [], step = dt / segs, k = 4 / 3 * Math.tan(step / 4);
  const pt = t => { const ex = rx * Math.cos(t), ey = ry * Math.sin(t); return [cos * ex - sin * ey + cx, sin * ex + cos * ey + cy]; };
  const dv = t => { const ex = -rx * Math.sin(t), ey = ry * Math.cos(t); return [cos * ex - sin * ey, sin * ex + cos * ey]; };
  for (let s = 0; s < segs; s++) { const a = t1 + s * step, b = a + step, p0 = pt(a), p3 = pt(b), d0 = dv(a), d3 = dv(b); out.push([[p0[0] + k * d0[0], p0[1] + k * d0[1]], [p3[0] - k * d3[0], p3[1] - k * d3[1]], p3]); }
  return out;
}
function svgToAE(d) {
  const T = tokenize(d), subs = []; let cur = null, x = 0, y = 0, sx = 0, sy = 0, cmd = null, lastC2 = null;
  const start = (px, py) => { cur = { v: [[px, py]], i: [[0, 0]], o: [[0, 0]], c: false }; subs.push(cur); sx = px; sy = py; };
  const line = (px, py) => { if (!cur) start(x, y); cur.v.push([px, py]); cur.i.push([0, 0]); cur.o.push([0, 0]); };
  const cubic = (c1, c2, p) => { if (!cur) start(x, y); const n = cur.v.length - 1; cur.o[n] = [c1[0] - cur.v[n][0], c1[1] - cur.v[n][1]]; cur.v.push(p); cur.i.push([c2[0] - p[0], c2[1] - p[1]]); cur.o.push([0, 0]); };
  while (!T.done()) {
    if (T.peek()) cmd = T.next();
    const rel = cmd === cmd.toLowerCase(), C = cmd.toUpperCase();
    let c2 = null;
    if (C === 'Z') { if (cur) { cur.c = true; const n = cur.v.length - 1; if (n > 0 && Math.abs(cur.v[n][0] - cur.v[0][0]) < 1e-6 && Math.abs(cur.v[n][1] - cur.v[0][1]) < 1e-6) { cur.i[0] = cur.i[n]; cur.v.pop(); cur.i.pop(); cur.o.pop(); } } x = sx; y = sy; cur = null; lastC2 = null; continue; }
    if (C === 'M') { let px = T.num(), py = T.num(); if (rel) { px += x; py += y; } x = px; y = py; start(x, y); cmd = rel ? 'l' : 'L'; lastC2 = null; continue; }
    if (C === 'L') { let px = T.num(), py = T.num(); if (rel) { px += x; py += y; } x = px; y = py; line(x, y); }
    else if (C === 'H') { let px = T.num(); if (rel) px += x; x = px; line(x, y); }
    else if (C === 'V') { let py = T.num(); if (rel) py += y; y = py; line(x, y); }
    else if (C === 'C') { const a = [T.num(), T.num()], b = [T.num(), T.num()], p = [T.num(), T.num()]; if (rel) { a[0] += x; a[1] += y; b[0] += x; b[1] += y; p[0] += x; p[1] += y; } cubic(a, b, p); x = p[0]; y = p[1]; c2 = b; }
    else if (C === 'S') { const a = lastC2 ? [2 * x - lastC2[0], 2 * y - lastC2[1]] : [x, y]; const b = [T.num(), T.num()], p = [T.num(), T.num()]; if (rel) { b[0] += x; b[1] += y; p[0] += x; p[1] += y; } cubic(a, b, p); x = p[0]; y = p[1]; c2 = b; }
    else if (C === 'A') { const rx = T.num(), ry = T.num(), ph = T.num(), fa = T.flag(), fs = T.flag(); let px = T.num(), py = T.num(); if (rel) { px += x; py += y; } for (const [a, b, p] of arcToCubics(x, y, rx, ry, ph, fa, fs, px, py)) cubic(a, b, p); x = px; y = py; }
    else throw new Error('Unsupported ' + cmd + ' in ' + d);
    lastC2 = c2;
  }
  const r = v => Math.round(v * 1000) / 1000;
  return subs.map(s => ({ v: s.v.map(p => [r(p[0] - 12), r(p[1] - 12)]), i: s.i.map(p => [r(p[0]), r(p[1])]), o: s.o.map(p => [r(p[0]), r(p[1])]), c: s.c }));
}
function glyphData(kitSrc, name) {
  const m = new RegExp("\\n  " + name + ": \\[([^\\n]*)\\],?\\n").exec(kitSrc);
  if (!m) throw new Error('glyph ' + name);
  return [...m[1].matchAll(/'([^']*)'/g)].map(x => svgToAE(x[1]));
}

// save_screenshot step code: first define __cap, then call window.__cap(t) per step (delay ≥ 900ms), finally remove #__cap.
const CAPTURE_SNIPPET = "window.__cap=async t=>{const svg=document.querySelector('[data-om-exportable-video-with-duration-secs]');svg.dispatchEvent(new CustomEvent('data-om-seek-to-time-frame',{detail:{time:t,sync:true}}));await new Promise(r=>setTimeout(r,150));const c=await window.rasterFrame(0.5);let img=document.getElementById('__cap');if(!img){img=document.createElement('img');img.id='__cap';img.style.cssText='position:fixed;left:0;top:0;width:100vw;height:56.25vw;z-index:2147483647;background:#2B2D2F;display:block';document.body.appendChild(img);}img.src=c.toDataURL();};";

async function framesFromCaptures(blobs) { // blobs[0] = warm-up, [1] = poster, [2..9] = frames
  const b2u = b => new Promise(res => { const fr = new FileReader(); fr.onload = () => res(fr.result); fr.readAsDataURL(b); });
  const toURL = async (bb, w, q) => {
    const bmp = await createImageBitmap(bb);
    const srcW = bmp.width, srcH = Math.min(Math.round(srcW * 9 / 16), bmp.height);
    const c = createCanvas(w, Math.round(w * 9 / 16));
    c.getContext('2d').drawImage(bmp, 0, 0, srcW, srcH, 0, 0, c.width, c.height);
    const out = c.convertToBlob ? await c.convertToBlob({ type: 'image/jpeg', quality: q }) : await new Promise(r => c.toBlob(r, 'image/jpeg', q));
    return b2u(out);
  };
  const s = blobs.slice(1);
  const frames = []; for (let i = 1; i < s.length; i++) frames.push(await toURL(s[i], 320, 0.72));
  return { poster: await toURL(s[0], 640, 0.82), frames };
}

// META: { format:1, id, version, name, sample, layout, dialogue, duration, fps:60, width:1920, height:1080, fonts:[…], cues:[{t,label}], created, runtime:1, previewBackground:'#2B2D2F', poster, frames, frameTimes }
function wrapExport(META, runtimeSrc, buildSrc) {
  return `/* @prospeo-ae-meta
${JSON.stringify(META)}
@end-prospeo-ae-meta */
// ${META.name} — Prospeo motion export (format ${META.format}, runtime v${META.runtime})
// Run standalone: File > Scripts > Run Script File…  ·  Or import from the Prospeo watcher app.
(function () {
  var META = { id: ${JSON.stringify(META.id)}, version: ${META.version}, name: ${JSON.stringify(META.name)}, collapse: true };
${runtimeSrc}
${buildSrc}
  return runImport(META, build);
})();
`;
}
