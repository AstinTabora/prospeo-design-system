
  var ICON_DATA = {"send": [[{"v": [[8.5, -8.5], [-8.5, -1.8], [-1.5, 1.5], [1.8, 8.5]], "i": [[0, 0], [0, 0], [0, 0], [0, 0]], "o": [[0, 0], [0, 0], [0, 0], [0, 0]], "c": true}], [{"v": [[8.5, -8.5], [-1.5, 1.5]], "i": [[0, 0], [0, 0]], "o": [[0, 0], [0, 0]], "c": false}]], "phone": [[{"v": [[-7, -8], [-3, -8], [-1, -3], [-3.5, -1.5], [1.5, 3.5], [3, 1], [8, 3], [8, 7], [7, 8], [-8, -7]], "i": [[-0.552, 0], [0, 0], [0, 0], [0, 0], [-2.172, -1.071], [0, 0], [0, 0], [0, 0], [0.552, 0], [0.491, 8.072]], "o": [[0, 0], [0, 0], [0, 0], [1.071, 2.172], [0, 0], [0, 0], [0, 0], [0, 0.552], [-8.072, -0.491], [0, -0.552]], "c": true}]], "check": [[{"v": [[-7, 0.5], [-2.5, 5], [7, -4.5]], "i": [[0, 0], [0, 0], [0, 0]], "o": [[0, 0], [0, 0], [0, 0]], "c": false}]], "close": [[{"v": [[-5.5, -5.5], [5.5, 5.5]], "i": [[0, 0], [0, 0]], "o": [[0, 0], [0, 0]], "c": false}], [{"v": [[5.5, -5.5], [-5.5, 5.5]], "i": [[0, 0], [0, 0]], "o": [[0, 0], [0, 0]], "c": false}]]};
  function iconFromData(L, data, color, scale, width) {
    addGroup(L, [], "Icon");
    groupXform(L, ["Icon"]).property("ADBE Vector Scale").setValue([scale, scale]);
    for (var p = 0; p < data.length; p++) {
      var g = "Stroke " + (p + 1);
      addGroup(L, ["Icon"], g);
      for (var s = 0; s < data[p].length; s++) { var sp = data[p][s]; addPath(L, ["Icon", g], "Path " + (s + 1), sp.v, sp.i, sp.o, sp.c); }
      addTrim(L, ["Icon", g], p, data.length);
      vectors(L, ["Icon", g]).property("ADBE Vector Filter - Trim").property("ADBE Vector Trim Type").setValue(2);
      addStroke(L, ["Icon", g], color, width);
    }
  }
  function addEllipseAt(L, path, name, size, pos) {
    var e = vectors(L, path).addProperty("ADBE Vector Shape - Ellipse"); e.name = name;
    e.property("ADBE Vector Ellipse Size").setValue(size);
    e.property("ADBE Vector Ellipse Position").setValue(pos);
  }
  function shadowRGB(L, col, op255, dist, soft) {
    L.Effects.addProperty("ADBE Drop Shadow");
    var d = L.effect("Drop Shadow");
    d.property("ADBE Drop Shadow-0001").setValue(rgba(col));
    d.property("ADBE Drop Shadow-0002").setValue(op255);
    d.property("ADBE Drop Shadow-0003").setValue(180);
    d.property("ADBE Drop Shadow-0004").setValue(dist);
    d.property("ADBE Drop Shadow-0005").setValue(soft);
  }
  function setMatteInv(layer, matte) {
    try { if (layer.setTrackMatte) layer.setTrackMatte(matte, TrackMatteType.ALPHA_INVERTED); else layer.trackMatteType = TrackMatteType.ALPHA_INVERTED; }
    catch (e) { layer.trackMatteType = TrackMatteType.ALPHA_INVERTED; }
    matte.enabled = false;
  }
  function roundedMask(L, w, h, r) {
    var k = r * 0.5523, s = new Shape();
    s.vertices = [[r, 0], [w - r, 0], [w, r], [w, h - r], [w - r, h], [r, h], [0, h - r], [0, r]];
    s.inTangents = [[-k, 0], [0, 0], [0, -k], [0, 0], [k, 0], [0, 0], [0, k], [0, 0]];
    s.outTangents = [[0, 0], [k, 0], [0, 0], [0, k], [0, 0], [-k, 0], [0, 0], [0, -k]];
    s.closed = true;
    L.Masks.addProperty("ADBE Mask Atom").property("ADBE Mask Shape").setValue(s);
  }
  function addPoint(L, name) { var e = L.Effects.addProperty("ADBE Point Control"); e.name = name; return L.effect(name).property("ADBE Point Control-0001"); }
  function addEllipse(L, path, name, size) {
    var e = vectors(L, path).addProperty("ADBE Vector Shape - Ellipse"); e.name = name;
    e.property("ADBE Vector Ellipse Size").setValue(size);
  }


  function build(folder) {
    var FPS = 60, DUR = 5;
    // Floating, right of the speaker: white glass contact card. Beats: 0.1 in · 0.9 the email bounces · 1.9 the credit comes back · 4.6 out
    var IN = 0.1, BOUNCE = 0.9, BACK = 1.9, OUT = 4.6;
    var INK = "#0F0F10", WHITE = "#FFFFFF", BLACK = "#000000";
    var FONT = "GeneralSans-Medium", NUMFONT = "GeneralSans-Regular", T3 = "#5D6265";
    var GLASS = 78; // white glass fill opacity % (Tweaks value)
    var DARK = 25;  // black glass fill opacity %
    var OPX = "parent.transform.opacity";
    var TC;
    var main = app.project.items.addComp("Bounced email, credit back (Floating)", 1920, 1080, 1, DUR, FPS); main.parentFolder = folder;
    TC = main;
    // ── helpers ──
    function q(s) { return "\"" + s + "\""; }
    function GEO(n) {
      return "var G = thisComp.layer(" + q(n) + "), C = G.effect(\"Center\")(\"Point\"), S = G.effect(\"Size\")(\"Point\"), RAD = G.effect(\"Radius\")(\"Slider\");\n";
    }
    function ctlNull(name, tIn, tOut) {
      var L = main.layers.addNull(DUR); L.name = name; L.transform.anchorPoint.setValue([0, 0]);
      enterExit(L, tIn, tOut, [0, 0], 24, 8);
      return L;
    }
    function childNull(name, parent) {
      var L = TC.layers.addNull(DUR); L.name = name; L.transform.anchorPoint.setValue([0, 0]);
      L.parent = parent; L.transform.position.setValue([0, 0]);
      L.transform.opacity.setValue(100); // scripted nulls don't reliably start at 100%
      opacityTimes(L, OPX);
      return L;
    }
    // Rounded box driven by the geometry controls. inset shrinks it (edge base).
    function rr(name, parent, geom, inset) {
      var L = shapeLayer(main, name);
      addGroup(L, [], "Box"); addRect(L, ["Box"], "Box path", [100, 100], [0, 0], 0);
      L.parent = parent;
      var d = inset || 0;
      rectProp(L, ["Box"], "Box path", "ADBE Vector Rect Size").expression = geom + "S - [" + d + ", " + d + "];";
      rectProp(L, ["Box"], "Box path", "ADBE Vector Rect Roundness").expression = geom + "Math.max(0, RAD - " + (d / 2) + ");";
      L.transform.position.expression = geom + "C;";
      return L;
    }
    // Glass edge shine (same outline sampling as runtime glassEdgeShine) with a live radius (RAD from geom).
    function glassShine(name, parent, geom, tl, opacity) {
      var L = main.layers.addShape(); L.name = name; L.transform.anchorPoint.setValue([0, 0]);
      L.parent = parent;
      var g = L.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group"); g.name = "Shine";
      var v = g.property("ADBE Vectors Group");
      var p = v.addProperty("ADBE Vector Shape - Group"); p.name = "Shine path";
      var pre = geom + "var w = S[0] - 2, h = S[1] - 2, r = Math.min(RAD - 1, w / 2, h / 2);\n" +
        "var q = Math.PI * r / 2, sw = w - 2 * r, sh = h - 2 * r, per = 2 * sw + 2 * sh + 4 * q;\n" +
        "var back = q + Math.max(0, h * 0.9 - r), fwd = Math.max(0, w * 0.42 - r), tot = back + fwd;\n";
      p.property("ADBE Vector Shape").expression = pre +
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
      var st = v.addProperty("ADBE Vector Graphic - Stroke");
      st.property("ADBE Vector Stroke Color").setValue([1, 1, 1, 1]);
      st.property("ADBE Vector Stroke Width").setValue(2.5);
      st.property("ADBE Vector Stroke Line Cap").setValue(2);
      st.property("ADBE Vector Stroke Line Join").setValue(2);
      try {
        var tp = st.property("ADBE Vector Stroke Taper");
        tp.property("ADBE Vector Taper Start Length").expression = pre + "(back - q / 2) / tot * 100;";
        tp.property("ADBE Vector Taper End Length").expression = pre + "(fwd + q / 2) / tot * 100;";
      } catch (e) {}
      L.transform.position.expression = geom + "C;";
      L.transform.opacity.setValue(opacity);
      L.transform.opacity.expression = "value * parent.transform.opacity / 100";
      return L;
    }
    // Glass stack: shadow (inverted cut-out) → blur adjustment (200) → fill. Returns the fill layer.
    function glassBody(name, ctl, geom, dark) {
      var sh = rr(name + " · shadow", ctl, geom, 0); addFill(sh, ["Box"], WHITE);
      sh.Effects.addProperty("ADBE Drop Shadow");
      var ds = sh.effect("Drop Shadow");
      ds.property("ADBE Drop Shadow-0001").setValue([0, 0, 0, 1]);
      ds.property("ADBE Drop Shadow-0002").setValue(56);
      ds.property("ADBE Drop Shadow-0003").setValue(180);
      ds.property("ADBE Drop Shadow-0004").setValue(24);
      ds.property("ADBE Drop Shadow-0005").setValue(64);
      ds.property("ADBE Drop Shadow-0006").setValue(1);
      opacityTimes(sh, OPX);
      var cut = rr(name + " · shadow cutout", ctl, geom, 0); addFill(cut, ["Box"], WHITE);
      setMatteInv(sh, cut);
      var bl = rr(name + " · glass blur", ctl, geom, 0); addFill(bl, ["Box"], WHITE);
      bl.adjustmentLayer = true;
      bl.Effects.addProperty("ADBE Gaussian Blur 2");
      bl.effect("Gaussian Blur").property("ADBE Gaussian Blur 2-0001").setValue(200);
      try { bl.effect("Gaussian Blur").property("ADBE Gaussian Blur 2-0003").setValue(1); } catch (e) {}
      opacityTimes(bl, OPX);
      // Glass fill — change this layer's Opacity to retune the glass
      var fl = rr(name + (dark ? " · black glass fill" : " · white glass fill"), ctl, geom, 0); addFill(fl, ["Box"], dark ? BLACK : WHITE);
      fl.transform.opacity.setValue(dark ? DARK : GLASS); opacityTimes(fl, OPX);
      return fl;
    }
    function glassEdges(name, ctl, geom) {
      var eb = rr(name + " · edge base", ctl, geom, 2); addStroke(eb, ["Box"], WHITE, 2);
      eb.transform.opacity.setValue(14); opacityTimes(eb, OPX);
      glassShine(name + " · edge shine top-left", ctl, geom, true, 100);
      glassShine(name + " · edge shine bottom-right", ctl, geom, false, 85);
    }
    function geoControls(L, center, size, radius) {
      // Adding an effect invalidates earlier effect handles, so set each value right away and re-fetch later.
      addPoint(L, "Center").setValue(center);
      addPoint(L, "Size").setValue(size);
      addSlider(L, "Radius").setValue(radius);
    }
    function ptCtl(L, name) { return L.effect(name).property("ADBE Point Control-0001"); }
    function slCtl(L, name) { return L.effect(name).property("ADBE Slider Control-0001"); }
    // Rise whose offset lives in the keyframes; posExpr (ends without ";") adds the live base.
    function riseOn(L, at, dy, geom, posExpr, opExpr) {
      keys(L.transform.position, [[at, [0, dy]], [at + 0.65, [0, 0]]]);
      keys(L.transform.opacity, [[at, 0], [at + 0.65, 100]]);
      L.transform.position.expression = geom + posExpr + " + value;";
      opacityTimes(L, opExpr || OPX);
    }
    function strokeIcon(name, glyph, color, size, width, parent, drawAt, drawDur) {
      var L = shapeLayer(TC, name);
      iconFromData(L, ICON_DATA[glyph], color, Math.round(size * 0.82) / 24 * 100, width);
      var dr = addSlider(L, "Draw");
      if (drawAt === null) dr.setValue(100); else keys(dr, [[drawAt, 0], [drawAt + drawDur, 100]]);
      L.parent = parent;
      return L;
    }
    function logoLayer(footage, name, size, parent) {
      var L = TC.layers.add(footage); L.name = name;
      roundedMask(L, footage.width, footage.height, footage.width * 0.24);
      L.parent = parent;
      var sc = size / footage.width * 100; L.transform.scale.setValue([sc, sc]);
      return L;
    }
    // ── Sample AE helpers ──
    function grp(name, parent, at, dy) { // null that carries a rise; children sit at absolute comp positions
      var L = childNull(name, parent);
      if (at !== null) rise(L, at, dy, 0.65, [0, 0]);
      return L;
    }
    function ctlUnder(name, parent, tIn, tOut) { // ctlNull parented first, then keyed
      var L = main.layers.addNull(DUR); L.name = name; L.transform.anchorPoint.setValue([0, 0]);
      L.parent = parent; L.transform.position.setValue([0, 0]); L.transform.opacity.setValue(100);
      if (tOut === null) { rise(L, tIn, 24, 0.65, [0, 0]); opacityTimes(L, OPX); }
      else enterExit(L, tIn, tOut, [0, 0], 24, 8);
      return L;
    }
    function glassCard(name, ctl, center, size, radius, dark) {
      geoControls(ctl, center, size, radius);
      var g = GEO(name);
      glassBody(name, ctl, g, dark);
      glassEdges(name, ctl, g);
      return g;
    }
    function txt(name, parent, str, size, color, tracking, x, y, just, font) {
      var L = addText(main, name, str, font || FONT, size, color, tracking, just);
      L.parent = parent; L.transform.position.setValue([x, y]); linkOpacityToParent(L);
      return L;
    }
    function icon(name, parent, glyph, color, size, width, x, y, drawAt, drawDur) {
      var L = strokeIcon(name, glyph, color, size, width, parent, drawAt === undefined ? null : drawAt, drawDur || 0.9);
      L.transform.scale.setValue([100, 100]); L.transform.position.setValue([x, y]); linkOpacityToParent(L);
      return L;
    }
    function box(name, parent, cx, cy, w, h, r, fill, fillOp, stroke, strokeW) {
      var L = shapeLayer(main, name);
      addGroup(L, [], "Box"); addRect(L, ["Box"], "Box path", stroke ? [w - strokeW, h - strokeW] : [w, h], [0, 0], r);
      if (stroke) addStroke(L, ["Box"], stroke, strokeW); else addFill(L, ["Box"], fill);
      L.parent = parent; L.transform.scale.setValue([100, 100]); L.transform.position.setValue([cx, cy]);
      L.transform.opacity.setValue(fillOp); opacityTimes(L, OPX);
      return L;
    }
    // AEPill: tinted pill + stroke icon + label. size 24 or 28.
    function pill(name, parent, tone, glyph, str, size, cx, cy, w, h, iconX, textX, textBase) {
      var bg = tone === "green" ? "#EAFBF0" : WHITE, op = tone === "green" ? 100 : 14, col = tone === "green" ? "#007E42" : WHITE;
      box(name + " · bg", parent, cx, cy, w, h, size * 0.5, bg, op);
      icon(name + " · icon", parent, glyph, col, size * 1.05, 2, iconX, cy);
      txt(name + " · label", parent, str, size, col, 0, textX, textBase);
    }
    function badgeAE(name, parent, good, cx, cy, at) {
      var L = shapeLayer(main, name);
      addGroup(L, [], "Badge"); addEllipse(L, ["Badge"], "Badge path", [49, 49]);
      addStroke(L, ["Badge"], WHITE, 3); addFill(L, ["Badge"], good ? GREEN : RED);
      addDropShadow(L, 41, 6, 16);
      L.parent = parent; L.transform.position.setValue([cx, cy]);
      var ic = strokeIcon(name + " · icon", good ? "check" : "close", WHITE, 26, 3.2, L, null, 0);
      ic.transform.scale.setValue([100, 100]); ic.transform.position.setValue([0, 0]); linkOpacityToParent(ic);
      keys(L.transform.scale, [[at, [30, 30]], [at + 0.45, [100, 100]]]);
      L.transform.opacity.expression = "var k = (transform.scale[0] - 30) / 70; Math.min(1, Math.max(0, k * 2)) * " + OPX + ";";
      return L;
    }
    function line(name, parent, x0, x1, y, width, drawAt, drawDur) {
      var L = shapeLayer(main, name);
      addGroup(L, [], "Line"); addPath(L, ["Line"], "Line path", [[x0, y], [x1, y]], null, null, false);
      var tr = vectors(L, ["Line"]).addProperty("ADBE Vector Filter - Trim");
      keys(tr.property("ADBE Vector Trim End"), [[drawAt, 0], [drawAt + drawDur, 100]]);
      addStroke(L, ["Line"], WHITE, width);
      if (parent) { L.parent = parent; L.transform.position.setValue([0, 0]); }
      L.transform.opacity.expression = "value * (time >= " + drawAt.toFixed(3) + " ? 1 : 0)" + (parent ? " * " + OPX + " / 100" : "") + ";";
      return L;
    }



    // shared: haptic buzz null (7px, 3 cycles, 0.42 s), red tint flash, coin glyph
    function buzzNull(name, parent, at) {
      var L = childNull(name, parent);
      L.transform.position.expression = "var q = Math.min(1, Math.max(0, (time - " + at.toFixed(3) + ") / 0.42));\nvar s = (q > 0 && q < 1) ? 7 * Math.sin(2 * Math.PI * 3 * q) * (1 - q) : 0;\nvalue + [s, 0];";
      return L;
    }
    function tintFlash(name, parent, cx, cy, w, h, col, pct, at) {
      var L = shapeLayer(main, name);
      addGroup(L, [], "Box"); addRect(L, ["Box"], "Box path", [w, h], [0, 0], 20); addFill(L, ["Box"], col);
      vectors(L, ["Box"]).property("ADBE Vector Graphic - Fill").property("ADBE Vector Fill Opacity").setValue(pct);
      L.parent = parent; L.transform.position.setValue([cx, cy]);
      keys(L.transform.opacity, [[at + 0.25, 0], [at + 0.4, 100], [at + 0.55, 100], [at + 1.25, 0]]);
      opacityTimes(L, OPX);
      return L;
    }
    // X in a glass circle (52px): fill, 1.5px edge, shadow, X that draws on
    function xBadge(name, parent, cx, cy, at, fill, edge, xcol, shCol, shOp) {
      var g = childNull(name + " · rise", parent);
      rise(g, at, 24, 0.4, [0, 0]);
      var L = shapeLayer(main, name);
      addGroup(L, [], "Badge"); addEllipseAt(L, ["Badge"], "Badge path", [50.5, 50.5], [0, 0]); addStroke(L, ["Badge"], edge, 1.5); addFill(L, ["Badge"], fill);
      shadowRGB(L, shCol, shOp, 8, 40);
      L.parent = g; L.transform.position.setValue([cx, cy]); opacityTimes(L, OPX);
      icon(name + " · X", g, "close", xcol, 32, 2.6, cx, cy, at + 0.05, 0.45);
      return g;
    }

    var card = ctlNull("Contact card", IN, OUT);
    glassCard("Contact card", card, [1514, 540], [620, 292], 40, false);
    // ── Row 1: avatar, email, X — buzzes as one, with a red tint flash ──
    var r1 = grp("Email row · rise", card, IN + 0.1, 56);
    var bz = buzzNull("Email row · buzz", r1, BOUNCE + 0.3);
    tintFlash("Email row · red tint", bz, 1514, 466, 568, 84, "#D80125", 14, BOUNCE);
    var av = shapeLayer(main, "Avatar");
    // shape-layer contents render top-down: head, body (clipped to the disc), then the disc
    addGroup(av, [], "Head"); addEllipseAt(av, ["Head"], "Head path", [22.93, 22.93], [0, -6.4]); addFill(av, ["Head"], "#98C3F6");
    addGroup(av, [], "Body"); addEllipseAt(av, ["Body"], "Body path", [46.93, 43.73], [0, 36]); addEllipseAt(av, ["Body"], "Clip path", [64, 64], [0, 0]);
    try { vectors(av, ["Body"]).addProperty("ADBE Vector Filter - Merge").property("ADBE Vector Merge Type").setValue(4); } catch (eM) {}
    addFill(av, ["Body"], "#98C3F6");
    addGroup(av, [], "Disc"); addEllipseAt(av, ["Disc"], "Disc path", [64, 64], [0, 0]); addFill(av, ["Disc"], "#DAEAFF");
    av.parent = bz; av.transform.position.setValue([1276, 466]); opacityTimes(av, OPX);
    var ml = txt("Email", bz, "maya@northfield.co", 30, INK, -10, 1328, 464);
    addFillFx(ml, INK, "#8A8D91", BOUNCE, BOUNCE + 0.3);
    txt("Email · label", bz, "Work email", 20, T3, 0, 1328, 495);
    // Red glass (light): pale red fill, red X, soft red edge (flattened) and a red-tinted shadow
    xBadge("Bounced X", bz, 1758, 466, BOUNCE, "#FFE8E9", "#F4A7B2", "#D80125", "#D80125", 46);
    box("Divider", card, 1514, 539, 540, 2, 0, INK, 8);
    // ── Row 2: coin, credit balance 499 → 500, "+1 credit back" ──
    var r2 = grp("Credit row · rise", card, IN + 0.22, 56);
    var cn = shapeLayer(main, "Coin"), ck = 49 / 24 * 100;
    addGroup(cn, [], "Icon"); groupXform(cn, ["Icon"]).property("ADBE Vector Scale").setValue([ck, ck]);
    addEllipse(cn, ["Icon"], "Outer", [17, 17]); addEllipse(cn, ["Icon"], "Inner", [8.5, 8.5]); addStroke(cn, ["Icon"], INK, 1.4);
    cn.parent = r2; cn.transform.position.setValue([1276, 612]); opacityTimes(cn, OPX);
    txt("Credit balance · label", r2, "Credit balance", 20, T3, 0, 1328, 597);
    // the balance rolls: 499 slides up and out, 500 slides up into place, clipped to the number slot
    var nums = [["499", [[BACK, [1328, 643]], [BACK + 0.5, [1328, 599]]], [[BACK, 100], [BACK + 0.5, 0]]], ["500", [[BACK, [1328, 687]], [BACK + 0.5, [1328, 643]]], [[BACK, 0], [BACK + 0.5, 100]]]];
    for (var n = 0; n < 2; n++) {
      var N = txt("Credit balance · " + nums[n][0], r2, nums[n][0], 40, INK, -30, 1328, 643, null, NUMFONT);
      keys(N.transform.position, nums[n][1]); keys(N.transform.opacity, nums[n][2]); opacityTimes(N, OPX);
      var M = box("Credit balance · " + nums[n][0] + " slot matte", r2, 1388, 628, 120, 40, 0, WHITE, 100);
      setMatte(N, M);
    }
    var gp = grp("+1 credit back · rise", r2, null, 0);
    rise(gp, BACK + 0.1, 24, 0.4, [0, 0]);
    box("+1 credit back · pill", gp, 1672.3, 612, 223.39, 48, 24, "#EAFBF0", 100);
    icon("+1 credit back · check", gp, "check", "#007E42", 28, 2.2, 1588.61, 612);
    txt("+1 credit back · label", gp, "+1 credit back", 24, "#007E42", 0, 1610.61, 621);
    addMarkers(main, [[IN, "if an email bounces"], [BOUNCE, "bounce"], [BACK, "credit back"]]);
    return main;
  }
