
  var ICON_DATA = {"phone": [[{"v": [[-7, -8], [-3, -8], [-1, -3], [-3.5, -1.5], [1.5, 3.5], [3, 1], [8, 3], [8, 7], [7, 8], [-8, -7]], "i": [[-0.552, 0], [0, 0], [0, 0], [0, 0], [-2.172, -1.071], [0, 0], [0, 0], [0, 0], [0.552, 0], [0.491, 8.072]], "o": [[0, 0], [0, 0], [0, 0], [1.071, 2.172], [0, 0], [0, 0], [0, 0], [0, 0.552], [-8.072, -0.491], [0, -0.552]], "c": true}]], "check": [[{"v": [[-7, 0.5], [-2.5, 5], [7, -4.5]], "i": [[0, 0], [0, 0], [0, 0]], "o": [[0, 0], [0, 0], [0, 0]], "c": false}]]};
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
    var FPS = 60, DUR = 7;
    // Floating, right of the speaker: black glass card that starts compact around the dials and widens for +14.
    // Beats: 0.1 in · 0.3 "a hundred dials a day" · 2.4 "fourteen more conversations" · 4.0 "same list" · 4.9 "same effort" · 6.6 out
    var IN = 0.1, DIALS = 0.3, MORE = 2.4, LIST = 4.0, EFFORT = 4.9, OUT = 6.6, LEAD = 0.3;
    var HITS = [3, 11, 17, 26, 32, 38, 45, 51, 59, 64, 72, 78, 85, 93], GREEN = "#5FD48C", GREY = "#C9CDD0";
    var INK = "#0F0F10", WHITE = "#FFFFFF", BLACK = "#000000";
    var FONT = "GeneralSans-Medium", NUMFONT = "GeneralSans-Regular", T3 = "#5D6265";
    var GLASS = 78; // white glass fill opacity % (Tweaks value)
    var DARK = 25;  // black glass fill opacity %
    var OPX = "parent.transform.opacity";
    var TC;
    var main = app.project.items.addComp("+14 conversations (Floating)", 1920, 1080, 1, DUR, FPS); main.parentFolder = folder;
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



    function buzzNull(name, parent, at) {
      var L = childNull(name, parent);
      L.transform.position.expression = "var q = Math.min(1, Math.max(0, (time - " + at.toFixed(3) + ") / 0.42));\nvar s = (q > 0 && q < 1) ? 7 * Math.sin(2 * Math.PI * 3 * q) * (1 - q) : 0;\nvalue + [s, 0];";
      return L;
    }
    // X in a glass circle: fill, 1.5px edge, shadow, X that draws on
    function xBadge(name, parent, cx, cy, at, size, isz, fill, edge, xcol, shCol, shOp) {
      var g = childNull(name + " · rise", parent);
      rise(g, at, 24, 0.35, [0, 0]);
      var L = shapeLayer(main, name);
      addGroup(L, [], "Badge"); addEllipseAt(L, ["Badge"], "Badge path", [size - 1.5, size - 1.5], [0, 0]); addStroke(L, ["Badge"], edge, 1.5); addFill(L, ["Badge"], fill);
      shadowRGB(L, shCol, shOp, 8, 40);
      L.parent = g; L.transform.position.setValue([cx, cy]); opacityTimes(L, OPX);
      icon(name + " · X", g, "close", xcol, isz, 2.6, cx, cy, at + 0.05, 0.45);
      return g;
    }
    // group that only exits (8px drop over 0.25 s) — for boxless graphics
    function exitNull(name, tOut) {
      var L = main.layers.addNull(DUR); L.name = name; L.transform.anchorPoint.setValue([0, 0]);
      keys(L.transform.position, [[tOut, [0, 0]], [tOut + 0.25, [0, 8]]]);
      keys(L.transform.opacity, [[tOut, 100], [tOut + 0.25, 0]]);
      return L;
    }

    var card = ctlNull("Dials card", IN, OUT);
    glassCard("Dials card", card, [1504, 540], [640, 380], 40, true);
    // the card widens to the left (right edge stays 96px from the frame edge): 328 → 640 px
    var W0 = MORE - 0.75, W1 = W0 + 0.5;
    keys(ptCtl(card, "Size"), [[W0, [328, 380]], [W1, [640, 380]]]);
    keys(ptCtl(card, "Center"), [[W0, [1660, 540]], [W1, [1504, 540]]]);
    // everything inside is anchored to the card's left edge, so it slides with it
    var slide = childNull("Content · slide", card);
    keys(slide.transform.position, [[W0, [312, 0]], [W1, [0, 0]]]);
    var hd = grp("Header · rise", slide, IN + 0.1, 56);
    icon("Header · phone", hd, "phone", GREY, 40, 1.6, 1244, 410);
    txt("Header · 100 dials a day", hd, "100 dials a day", 30, GREY, -10, 1278, 421);
    // 100 dials: dots tick in row by row; 14 of them turn green as conversations
    var dots = shapeLayer(main, "Dials · 100 dots"), hits = shapeLayer(main, "Dials · 14 conversations");
    var hitIx = {};
    for (var h = 0; h < HITS.length; h++) hitIx[HITS[h]] = h;
    for (var d = 0; d < 100; d++) {
      var dx = 1232 + (d % 10) * 24, dy = 466 + Math.floor(d / 10) * 24, g = "Dial " + (d + 1);
      addGroup(dots, [], g); addEllipseAt(dots, [g], g + " path", [16, 16], [dx, dy]); addFill(dots, [g], WHITE);
      var at = DIALS + 0.2 + d * 0.012;
      keys(groupXform(dots, [g]).property("ADBE Vector Group Opacity"), [[at, 0], [at + 0.2, 100]]);
      if (hitIx[d] !== undefined) {
        addGroup(hits, [], g); addEllipseAt(hits, [g], g + " path", [16, 16], [dx, dy]); addFill(hits, [g], GREEN);
        var ht = MORE - LEAD + hitIx[d] * 0.065;
        keys(groupXform(hits, [g]).property("ADBE Vector Group Opacity"), [[ht, 0], [ht + 0.2, 100]]);
      }
    }
    dots.parent = slide; dots.transform.position.setValue([0, 0]); dots.transform.opacity.setValue(22); opacityTimes(dots, OPX);
    hits.parent = slide; hits.transform.position.setValue([0, 0]); opacityTimes(hits, OPX);
    // +14 more conversations: rises while the card is still widening, counts with the green dots
    var big = grp("+14 · rise", slide, MORE - 0.5, 56);
    var num = txt("+14", big, "+14", 120, WHITE, -30, 1500, 568, null, NUMFONT);
    keys(addSlider(num, "Count"), [[MORE - LEAD, 0], [MORE - LEAD + 0.95, 14]]);
    num.property("ADBE Text Properties").property("ADBE Text Document").expression = "\"+\" + Math.round(effect(\"Count\")(\"Slider\"));";
    txt("more conversations", big, "more conversations", 30, WHITE, -10, 1500, 618);
    // Same list, Same effort
    var CH = [["Same list", LIST, 642, 650.6], ["Same effort", EFFORT, 680, 688.6]];
    for (var c = 0; c < 2; c++) {
      var cg = grp(CH[c][0] + " · rise", slide, CH[c][1], 40);
      icon(CH[c][0] + " · check", cg, "check", GREEN, 28, 2.4, 1514, CH[c][2]);
      txt(CH[c][0], cg, CH[c][0], 24, GREY, 0, 1538, CH[c][3]);
    }
    addMarkers(main, [[DIALS, "a hundred dials a day"], [MORE, "fourteen more conversations"], [LIST, "same list"], [EFFORT, "same effort"]]);
    return main;
  }
