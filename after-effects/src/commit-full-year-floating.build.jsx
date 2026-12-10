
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
    var FPS = 60, DUR = 4.5;
    // Floating, right of the speaker, 96px from the edge: "Commit to a [calendar] full year" in a black glass box
    var IN = 0.1, OUT = 4.2;
    var BOX_C = [1518.49, 540], BOX_S = [611.03, 120], BOX_R = 32;
    var WORDS = [["Commit to a", 1256.97, IN + 0.08], ["full year", 1618.98, IN + 0.24]], BASE = 555.5;
    var CAL = [1512.98, 498]; // calendar icon box (84 x 84), top-left
    var INK = "#0F0F10", WHITE = "#FFFFFF", BLACK = "#000000";
    var FONT = "GeneralSans-Medium";
    var GLASS = 78; // white glass fill opacity % (Tweaks value)
    var DARK = 25;  // black glass fill opacity %
    var OPX = "parent.transform.opacity";
    var TC;
    var main = app.project.items.addComp("Commit to a full year (Floating)", 1920, 1080, 1, DUR, FPS); main.parentFolder = folder;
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



    function cx(x) { return CAL[0] + x; }
    function cy(y) { return CAL[1] + y; }
    // ── Black glass box ──
    var bx = ctlNull("Commit box", IN, OUT);
    glassCard("Commit box", bx, BOX_C, BOX_S, BOX_R, true);
    // ── Words (rise 40px, staggered) ──
    for (var w = 0; w < WORDS.length; w++) {
      var wg = grp(WORDS[w][0] + " · rise", bx, WORDS[w][2], 40);
      txt(WORDS[w][0], wg, WORDS[w][0], 42, WHITE, -20, WORDS[w][1], BASE);
    }
    // ── Calendar (rises with the line) ──
    var cg = grp("Calendar · rise", bx, IN + 0.16, 40);
    // skeleton: outline (72 x 64, r13, 4px stroke) + two binder rings
    box("Calendar · outline", cg, cx(42), cy(46), 76, 68, 13, null, 100, WHITE, 4);
    var rings = shapeLayer(main, "Calendar · rings");
    addGroup(rings, [], "Rings");
    addPath(rings, ["Rings"], "Left", [[cx(27), cy(6)], [cx(27), cy(19)]], null, null, false);
    addPath(rings, ["Rings"], "Right", [[cx(57), cy(6)], [cx(57), cy(19)]], null, null, false);
    addStroke(rings, ["Rings"], WHITE, 4);
    rings.parent = cg; rings.transform.position.setValue([0, 0]); opacityTimes(rings, OPX);
    // empty month boxes (thin outlines at 45%)
    var empty = shapeLayer(main, "Calendar · empty months");
    var full = shapeLayer(main, "Calendar · months fill");
    for (var i = 0; i < 12; i++) {
      var c = i % 4, r = Math.floor(i / 4), mx = cx(21 + c * 13.5), my = cy(38 + r * 13.5), g = "Month " + (i + 1);
      addGroup(empty, [], g); addRect(empty, [g], g + " path", [10, 10], [mx, my], 3); addStroke(empty, [g], WHITE, 1.6);
      // the twelve months fill in one by one, left to right, top to bottom
      addGroup(full, [], g); addRect(full, [g], g + " path", [10, 10], [mx, my], 3); addFill(full, [g], WHITE);
      var at = IN + 0.5 + i * 0.07;
      keys(groupXform(full, [g]).property("ADBE Vector Group Opacity"), [[at, 0], [at + 0.2, 100]]);
    }
    empty.parent = cg; empty.transform.position.setValue([0, 0]); empty.transform.opacity.setValue(45); opacityTimes(empty, OPX);
    full.parent = cg; full.transform.position.setValue([0, 0]); opacityTimes(full, OPX);
    // ── Lock badge: rises into the centre of the calendar once it's full, then the lock clicks shut ──
    var bg = childNull("Lock badge · rise", cg);
    rise(bg, IN + 1.4, 16, 0.35, [0, 0]);
    var badge = shapeLayer(main, "Lock badge");
    addGroup(badge, [], "Badge"); addEllipse(badge, ["Badge"], "Badge path", [42.5, 42.5]); addStroke(badge, ["Badge"], "#810E0F", 1.5); addFill(badge, ["Badge"], "#3D1517");
    addDropShadow(badge, 56, 8, 40); // Red glass: #3D1517 fill, red 35% edge (flattened), #FFB3B5 lock
    badge.parent = bg; badge.transform.position.setValue([cx(42), cy(46)]); opacityTimes(badge, OPX);
    var LK = 26 / 24 * 100, LC = [cx(42), cy(45)];
    var body = shapeLayer(main, "Lock · body");
    addGroup(body, [], "Icon"); groupXform(body, ["Icon"]).property("ADBE Vector Scale").setValue([LK, LK]);
    addRect(body, ["Icon"], "Body path", [13, 9], [0, 3.5], 1.5); addStroke(body, ["Icon"], "#FFB3B5", 2.2);
    body.parent = bg; body.transform.position.setValue(LC); opacityTimes(body, OPX);
    var sh = shapeLayer(main, "Lock · shackle");
    addGroup(sh, [], "Icon"); groupXform(sh, ["Icon"]).property("ADBE Vector Scale").setValue([LK, LK]);
    var k = 3.5 * 0.5523;
    addPath(sh, ["Icon"], "Shackle path", [[-3.5, -1], [-3.5, -4], [0, -7.5], [3.5, -4], [3.5, -1]],
      [[0, 0], [0, 0], [-k, 0], [0, -k], [0, 0]], [[0, 0], [0, -k], [k, 0], [0, 0], [0, 0]], false);
    addStroke(sh, ["Icon"], "#FFB3B5", 2.2);
    sh.parent = bg;
    keys(sh.transform.position, [[IN + 1.8, [LC[0], LC[1] - 4]], [IN + 2.02, LC]]);
    opacityTimes(sh, OPX);
    addMarkers(main, [[IN, "commit to a"], [IN + 0.5, "months fill"], [IN + 1.8, "lock"]]);
    return main;
  }
