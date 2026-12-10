  // ───────────────────────── Prospeo AE runtime v1 ─────────────────────────
  // Shared by every *.prospeo-ae.jsx export. ExtendScript (ES3) only.
  // Easing: house curve cubic-bezier(0.6, 0, 0, 1) → out influence 60%, in influence 100%, speed 0.

  function rgb(h) { return [parseInt(h.substr(1, 2), 16) / 255, parseInt(h.substr(3, 2), 16) / 255, parseInt(h.substr(5, 2), 16) / 255]; }
  function rgba(h) { var c = rgb(h); c.push(1); return c; }
  function easeArr(n, inf) { var a = []; for (var i = 0; i < n; i++) a.push(new KeyframeEase(0, inf)); return a; }
  function sharp(prop) {
    for (var i = 1; i <= prop.numKeys; i++) {
      try { prop.setInterpolationTypeAtKey(i, KeyframeInterpolationType.BEZIER, KeyframeInterpolationType.BEZIER); } catch (e) {}
      var ok = false;
      for (var n = 1; n <= 3 && !ok; n++) { try { prop.setTemporalEaseAtKey(i, easeArr(n, 100), easeArr(n, 60)); ok = true; } catch (e2) {} }
    }
  }
  function keys(prop, list) { for (var i = 0; i < list.length; i++) prop.setValueAtTime(list[i][0], list[i][1]); sharp(prop); }
  function rise(L, at, dy, dur, base) {
    keys(L.transform.position, [[at, [base[0], base[1] + dy]], [at + dur, base]]);
    keys(L.transform.opacity, [[at, 0], [at + dur, 100]]);
  }
  function enterExit(L, tIn, tOut, base, dyIn, dyOut) {
    keys(L.transform.position, [[tIn, [base[0], base[1] + dyIn]], [tIn + 0.4, base], [tOut, base], [tOut + 0.25, [base[0], base[1] + dyOut]]]);
    keys(L.transform.opacity, [[tIn, 0], [tIn + 0.4, 100], [tOut, 100], [tOut + 0.25, 0]]);
  }
  function zeros(n) { var a = []; for (var i = 0; i < n; i++) a.push([0, 0]); return a; }
  function vectors(L, names) {
    var p = L.property("ADBE Root Vectors Group");
    for (var i = 0; i < names.length; i++) p = p.property(names[i]).property("ADBE Vectors Group");
    return p;
  }
  function addGroup(L, path, name) { var g = vectors(L, path).addProperty("ADBE Vector Group"); g.name = name; }
  function groupXform(L, path) {
    var p = L.property("ADBE Root Vectors Group");
    for (var i = 0; i < path.length - 1; i++) p = p.property(path[i]).property("ADBE Vectors Group");
    return p.property(path[path.length - 1]).property("ADBE Vector Transform Group");
  }
  function addRect(L, path, name, size, pos, round) {
    var r = vectors(L, path).addProperty("ADBE Vector Shape - Rect"); r.name = name;
    r.property("ADBE Vector Rect Size").setValue(size);
    r.property("ADBE Vector Rect Position").setValue(pos);
    r.property("ADBE Vector Rect Roundness").setValue(round);
  }
  function rectProp(L, path, name, prop) { return vectors(L, path).property(name).property(prop); }
  function addPath(L, path, name, verts, inT, outT, closed) {
    var p = vectors(L, path).addProperty("ADBE Vector Shape - Group"); p.name = name;
    var s = new Shape(); s.vertices = verts; s.inTangents = inT || zeros(verts.length); s.outTangents = outT || zeros(verts.length); s.closed = !!closed;
    p.property("ADBE Vector Shape").setValue(s);
  }
  function addFill(L, path, color) { vectors(L, path).addProperty("ADBE Vector Graphic - Fill").property("ADBE Vector Fill Color").setValue(rgba(color)); }
  function addStroke(L, path, color, width) {
    var s = vectors(L, path).addProperty("ADBE Vector Graphic - Stroke");
    s.property("ADBE Vector Stroke Color").setValue(rgba(color));
    s.property("ADBE Vector Stroke Width").setValue(width);
    s.property("ADBE Vector Stroke Line Cap").setValue(2);
    s.property("ADBE Vector Stroke Line Join").setValue(2);
  }
  function addTrim(L, path, i, n) {
    vectors(L, path).addProperty("ADBE Vector Filter - Trim").property("ADBE Vector Trim End").expression =
      "// Draw-on: sub-paths start in sequence (0.35 lag)\nvar k = effect(\"Draw\")(\"Slider\") / 100;\nvar n = " + n + ", i = " + i + ", lag = 0.35;\nMath.min(1, Math.max(0, k * (1 + lag * (n - 1)) - i * lag)) * 100;";
  }
  function addSlider(L, name) { var s = L.Effects.addProperty("ADBE Slider Control"); s.name = name; return L.effect(name).property("ADBE Slider Control-0001"); }
  function addFillFx(L, from, to, t0, t1) {
    var f = L.Effects.addProperty("ADBE Fill"); f.name = "Colour";
    var c = L.effect("Colour").property("ADBE Fill-0002");
    if (to) keys(c, [[t0, rgba(from)], [t1, rgba(to)]]); else c.setValue(rgba(from));
  }
  function addDropShadow(L, opacity255, distance, softness) {
    L.Effects.addProperty("ADBE Drop Shadow");
    var d = L.effect("Drop Shadow");
    d.property("ADBE Drop Shadow-0001").setValue([0, 0, 0, 1]);
    d.property("ADBE Drop Shadow-0002").setValue(opacity255);
    d.property("ADBE Drop Shadow-0003").setValue(180);
    d.property("ADBE Drop Shadow-0004").setValue(distance);
    d.property("ADBE Drop Shadow-0005").setValue(softness);
  }
  function addText(comp, name, str, font, size, color, tracking, just) {
    var L = comp.layers.addText(str); L.name = name;
    var p = L.property("ADBE Text Properties").property("ADBE Text Document");
    var td = p.value;
    try { td.resetCharStyle(); } catch (e) {}
    td.font = font; td.fontSize = size; td.applyFill = true; td.fillColor = rgb(color); td.applyStroke = false;
    td.tracking = tracking; td.justification = just || ParagraphJustification.LEFT_JUSTIFY;
    p.setValue(td);
    return L;
  }
  function shapeLayer(comp, name) { var L = comp.layers.addShape(); L.name = name; L.transform.anchorPoint.setValue([0, 0]); return L; }
  function linkOpacityToParent(L) { L.transform.opacity.expression = "parent.transform.opacity"; }
  function setMatte(layer, matte) {
    try { if (layer.setTrackMatte) layer.setTrackMatte(matte, TrackMatteType.ALPHA); else layer.trackMatteType = TrackMatteType.ALPHA; }
    catch (e) { layer.trackMatteType = TrackMatteType.ALPHA; }
    matte.enabled = false;
  }
  function addMarkers(comp, cues) { for (var m = 0; m < cues.length; m++) comp.markerProperty.setValueAtTime(cues[m][0], new MarkerValue(cues[m][1])); }

  // ── Stroke icon library (24-unit grid, centred on 0,0) ──
  var ICONS = {
    calendar: function (L, color, scale) {
      addGroup(L, [], "Calendar");
      groupXform(L, ["Calendar"]).property("ADBE Vector Scale").setValue([scale, scale]);
      addGroup(L, ["Calendar"], "Body");
      addRect(L, ["Calendar", "Body"], "Body path", [17, 15], [0, 1], 1.5);
      addTrim(L, ["Calendar", "Body"], 0, 3); addStroke(L, ["Calendar", "Body"], color, 1.5);
      addGroup(L, ["Calendar"], "Header");
      addPath(L, ["Calendar", "Header"], "Header path", [[-8.5, -2], [8.5, -2]]);
      addTrim(L, ["Calendar", "Header"], 1, 3); addStroke(L, ["Calendar", "Header"], color, 1.5);
      addGroup(L, ["Calendar"], "Rings");
      addPath(L, ["Calendar", "Rings"], "Ring L", [[-4, -8.5], [-4, -4.5]]);
      addPath(L, ["Calendar", "Rings"], "Ring R", [[4, -8.5], [4, -4.5]]);
      addTrim(L, ["Calendar", "Rings"], 2, 3); addStroke(L, ["Calendar", "Rings"], color, 1.5);
    },
    infinity: function (L, color, scale) {
      addGroup(L, [], "Infinity");
      groupXform(L, ["Infinity"]).property("ADBE Vector Scale").setValue([scale, scale]);
      addGroup(L, ["Infinity"], "Loop");
      var V = [[0, 0], [-5.5, -4], [-9.5, 0], [-5.5, 4], [0, 0], [5.5, 4], [9.5, 0], [5.5, -4]];
      var I = [[2, -2.7], [1.9, 0], [0, -2.209], [-2.209, 0], [-2, 2.7], [-1.9, 0], [0, 2.209], [2.209, 0]];
      var O = [[-2, -2.7], [-2.209, 0], [0, 2.209], [1.9, 0], [2, 2.7], [2.209, 0], [0, -2.209], [-1.9, 0]];
      addPath(L, ["Infinity", "Loop"], "Loop path", V, I, O, true);
      addTrim(L, ["Infinity", "Loop"], 0, 1); addStroke(L, ["Infinity", "Loop"], color, 1.7);
    },
    bell: function (L, color, scale) {
      addGroup(L, [], "Bell");
      groupXform(L, ["Bell"]).property("ADBE Vector Scale").setValue([scale, scale]);
      addGroup(L, ["Bell"], "Body");
      addPath(L, ["Bell", "Body"], "Body path",
        [[-6, 4.5], [-6, -1], [0, -7], [6, -1], [6, 4.5], [7.5, 6], [-7.5, 6]],
        [[0, 0], [0, 0], [-3.314, 0], [0, -3.314], [0, 0], [0, 0], [0, 0]],
        [[0, 0], [0, -3.314], [3.314, 0], [0, 0], [0, 0], [0, 0], [0, 0]], true);
      addTrim(L, ["Bell", "Body"], 0, 2); addStroke(L, ["Bell", "Body"], color, 1.6);
      addGroup(L, ["Bell"], "Clapper");
      addPath(L, ["Bell", "Clapper"], "Clapper path", [[-2, 8.5], [0, 10.5], [2, 8.5]], [[0, 0], [-1.1046, 0], [0, 1.1046]], [[0, 1.1046], [1.1046, 0], [0, 0]], false);
      addTrim(L, ["Bell", "Clapper"], 1, 2); addStroke(L, ["Bell", "Clapper"], color, 1.6);
    }
  };

  // ── Opacity chaining (children fade with their card) ──
  function opacityTimes(L, expr) { L.transform.opacity.expression = "value * (" + expr + ") / 100"; }

  // ── Embedded images: base64 → file on disk → project footage (reused if present) ──
  function b64decode(s) {
    var map = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", out = [], buf = 0, bits = 0;
    for (var i = 0; i < s.length; i++) {
      var c = s.charAt(i); if (c === "=") break;
      var v = map.indexOf(c); if (v < 0) continue;
      buf = (buf << 6) | v; bits += 6;
      if (bits >= 8) { bits -= 8; out.push(String.fromCharCode((buf >> bits) & 255)); buf = buf & ((1 << bits) - 1); }
    }
    return out.join("");
  }
  function embeddedFootage(fileName, b64) {
    var dir = new Folder("~/Movies/Prospeo Motion/_assets");
    if (!dir.exists) dir.create();
    var f = new File(dir.fsName + "/" + fileName);
    if (!f.exists) { f.encoding = "BINARY"; f.open("w"); f.write(b64decode(b64)); f.close(); }
    for (var i = 1; i <= app.project.numItems; i++) {
      var it = app.project.item(i);
      if (it instanceof FootageItem && it.file && it.file.fsName === f.fsName) return it;
    }
    return app.project.importFile(new ImportOptions(f));
  }
  function ellipseMask(L, cx, cy, r) {
    var k = r * 0.5523, s = new Shape();
    s.vertices = [[cx, cy - r], [cx + r, cy], [cx, cy + r], [cx - r, cy]];
    s.inTangents = [[-k, 0], [0, -k], [k, 0], [0, k]];
    s.outTangents = [[k, 0], [0, k], [-k, 0], [0, -k]];
    s.closed = true;
    L.Masks.addProperty("ADBE Mask Atom").property("ADBE Mask Shape").setValue(s);
  }


  // ── Glass edge shine: tapered white stroke that follows the rounded-rect perimeter around one corner ──
  // Sampled along the true outline (straights + quarter arcs), so it hugs any radius incl. full pills.
  // tl = top-left, else bottom-right. geom: expression prelude; sizeExpr/posExpr end with ";".
  function glassEdgeShine(comp, name, parent, radius, geom, sizeExpr, posExpr, tl, opacity, width) {
    var L = comp.layers.addShape(); L.name = name; L.transform.anchorPoint.setValue([0, 0]);
    if (parent) L.parent = parent;
    var root = L.property("ADBE Root Vectors Group");
    var g = root.addProperty("ADBE Vector Group"); g.name = "Shine";
    var v = g.property("ADBE Vectors Group");
    var p = v.addProperty("ADBE Vector Shape - Group"); p.name = "Shine path";
    var pre = geom + "var S = " + sizeExpr + "\nvar w = S[0] - 2, h = S[1] - 2, r = Math.min(" + (radius - 1) + ", w / 2, h / 2);\n" +
      "var q = Math.PI * r / 2, sw = w - 2 * r, sh = h - 2 * r, per = 2 * sw + 2 * sh + 4 * q;\n" +
      "var back = q + Math.max(0, h * 0.9 - r), fwd = Math.max(0, w * 0.42 - r), tot = back + fwd;\n";
    var body = pre +
      "function arc(cx, cy, a0, u){ var a = a0 + u * Math.PI / 2; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; }\n" +
      "function pt(s){ s = ((s % per) + per) % per;\n" +
      "  if (s < sw) return [-w/2 + r + s, -h/2]; s -= sw;\n" +
      "  if (s < q) return arc(w/2 - r, -h/2 + r, -Math.PI/2, s / q); s -= q;\n" +
      "  if (s < sh) return [w/2, -h/2 + r + s]; s -= sh;\n" +
      "  if (s < q) return arc(w/2 - r, h/2 - r, 0, s / q); s -= q;\n" +
      "  if (s < sw) return [w/2 - r - s, h/2]; s -= sw;\n" +
      "  if (s < q) return arc(-w/2 + r, h/2 - r, Math.PI/2, s / q); s -= q;\n" +
      "  if (s < sh) return [-w/2, h/2 - r - s]; s -= sh;\n" +
      "  return arc(-w/2 + r, -h/2 + r, Math.PI, s / q); }\n" +
      "var n = Math.max(8, Math.ceil(tot / 3)), pts = [];\n" +
      "for (var i = 0; i <= n; i++) { var SP = pt(-back + tot * i / n); pts.push(" + (tl ? "SP" : "[-SP[0], -SP[1]]") + "); }\n" +
      "createPath(pts, [], [], false);";
    p.property("ADBE Vector Shape").expression = body;
    var st = v.addProperty("ADBE Vector Graphic - Stroke");
    st.property("ADBE Vector Stroke Color").setValue([1, 1, 1, 1]);
    st.property("ADBE Vector Stroke Width").setValue(width || 2.5);
    st.property("ADBE Vector Stroke Line Cap").setValue(2);
    st.property("ADBE Vector Stroke Line Join").setValue(2);
    try {
      var tp = st.property("ADBE Vector Stroke Taper");
      tp.property("ADBE Vector Taper Start Length").expression = pre + "(back - q / 2) / tot * 100;";
      tp.property("ADBE Vector Taper End Length").expression = pre + "(fwd + q / 2) / tot * 100;";
    } catch (e) {}
    L.transform.position.expression = geom + posExpr;
    L.transform.opacity.setValue(opacity);
    L.transform.opacity.expression = "value * parent.transform.opacity / 100";
    return L;
  }

  // ── Import wrapper ──
  // Standalone (File > Scripts > Run Script File): builds into a new comp and opens it.
  // From the watcher app: set $.global.PROSPEO_IMPORT = { mode: "new" | "active", startTime: <sec|null>,
  //   replace: <bool>, resultPath: "/tmp/…json" } before $.evalFile(this file).
  function jsonStr(v) {
    if (v === null || v === undefined) return "null";
    if (typeof v === "number" || typeof v === "boolean") return String(v);
    if (typeof v === "string") return "\"" + v.replace(/\\/g, "\\\\").replace(/"/g, "\\\"").replace(/\n/g, "\\n") + "\"";
    var out = [], k;
    for (k in v) if (v.hasOwnProperty(k)) out.push(jsonStr(k) + ":" + jsonStr(v[k]));
    return "{" + out.join(",") + "}";
  }
  function runImport(META, build) {
    var OPT = $.global.PROSPEO_IMPORT || {}; $.global.PROSPEO_IMPORT = null;
    var mode = OPT.mode || "new";
    var res = { ok: false, id: META.id, version: META.version, mode: mode, comp: null, replaced: 0, error: null };
    app.beginUndoGroup("Prospeo – " + META.name);
    try {
      var target = null;
      if (mode === "active") {
        target = app.project.activeItem;
        if (!(target instanceof CompItem)) throw new Error("No active comp. Open a comp in the timeline, then import again.");
      }
      var folder = app.project.items.addFolder(META.name + " · v" + META.version);
      var main = build(folder);
      var tag = "prospeo:" + META.id;
      if (target) {
        if (OPT.replace) {
          for (var i = 1; i <= target.numLayers; i++) {
            var L = target.layer(i);
            if (L.comment && L.comment.indexOf(tag + "@") === 0) { L.replaceSource(main, false); L.comment = tag + "@v" + META.version; res.replaced++; }
          }
        }
        if (!res.replaced) {
          var nl = target.layers.add(main);
          nl.startTime = (OPT.startTime !== undefined && OPT.startTime !== null) ? OPT.startTime : target.time;
          nl.comment = tag + "@v" + META.version;
          if (META.collapse) { try { nl.collapseTransformation = true; } catch (eC) {} } // lets glass blur reach the footage below
          if (main.width !== target.width) { var s = target.width / main.width * 100; nl.transform.scale.setValue([s, s]); }
        }
        target.openInViewer();
      } else {
        main.openInViewer();
      }
      res.ok = true; res.comp = main.name;
    } catch (e) {
      res.error = e.toString() + (e.line ? " (line " + e.line + ")" : "");
      if (!OPT.resultPath) alert("Prospeo import failed\n\n" + res.error);
    }
    app.endUndoGroup();
    if (OPT.resultPath) { try { var f = new File(OPT.resultPath); f.encoding = "UTF-8"; f.open("w"); f.write(jsonStr(res)); f.close(); } catch (e2) {} }
    return res;
  }
  // ─────────────────────────────────────────────────────────────────────────
