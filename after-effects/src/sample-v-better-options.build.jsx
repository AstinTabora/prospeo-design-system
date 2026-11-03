  // ── Sample V · Better options (centred lower third, box above) — build ──
  var ICON_DATA = {"users":[[{"v":[[-3.5,-1],[0,-4.5],[-3.5,-8],[-7,-4.5]],"i":[[-1.933,0],[0,1.933],[1.933,0],[0,-1.933]],"o":[[1.933,0],[0,-1.933],[-1.933,0],[0,1.933]],"c":true}],[{"v":[[-9.5,7.5],[-3.5,2],[2.5,7.5]],"i":[[0,0],[-3.3,0],[0,-3.3]],"o":[[0,-3.3],[3.3,0],[0,0]],"c":false}],[{"v":[[3.5,-7.7],[5.582,-4.5],[3.5,-1.3]],"i":[[0,0],[0,-1.385],[1.266,-0.561]],"o":[[1.266,0.561],[0,1.385],[0,0]],"c":false}],[{"v":[[5.5,2.3],[9.5,7.5]],"i":[[0,0],[0,-2.7]],"o":[[2.3,0.6],[0,0]],"c":false}]],"globe":[[{"v":[[0,9],[9,0],[0,-9],[-9,0]],"i":[[-4.971,0],[0,4.971],[4.971,0],[0,-4.971]],"o":[[4.971,0],[0,-4.971],[-4.971,0],[0,4.971]],"c":true}],[{"v":[[-9,0],[9,0]],"i":[[0,0],[0,0]],"o":[[0,0],[0,0]],"c":false}],[{"v":[[0,-9],[3.8,0],[0,9],[-3.8,0]],"i":[[-2.5,2.6],[0,-3.4],[2.5,-2.6],[0,3.4]],"o":[[2.5,2.6],[0,3.4],[-2.5,-2.6],[0,-3.4]],"c":true}]],"mailBounce":[[{"v":[[8.5,-1],[8.5,-5.5],[-8.5,-5.5],[-8.5,5.5],[0,5.5]],"i":[[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0]],"c":false}],[{"v":[[-8.5,-5],[0,1],[8.5,-5]],"i":[[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0]],"c":false}],[{"v":[[9,6.5],[3.5,6.5]],"i":[[0,0],[0,0]],"o":[[0,0],[0,0]],"c":false}],[{"v":[[5.5,4],[3,6.5],[5.5,9]],"i":[[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0]],"c":false}]]};
  var V_LOGOS = [{"bg":"#A9C3FA","shapes":[{"l":10,"t":9,"w":22,"h":22,"r":999,"c":"rgba(255,255,255,0.9)"},{"l":26,"t":30,"w":22,"h":14,"r":4,"c":"rgba(60,90,170,0.35)"}]},{"bg":"#F9C9A0","shapes":[{"l":8,"t":26,"w":40,"h":10,"r":5,"c":"rgba(255,255,255,0.85)"},{"l":30,"t":8,"w":16,"h":16,"r":999,"c":"rgba(200,110,50,0.35)"}]},{"bg":"#CDB8FA","shapes":[{"l":14,"t":12,"w":28,"h":28,"r":8,"c":"rgba(255,255,255,0.8)"},{"l":22,"t":20,"w":12,"h":12,"r":999,"c":"rgba(120,80,200,0.35)"}]},{"bg":"#9FE1D6","shapes":[{"l":9,"t":10,"w":14,"h":34,"r":7,"c":"rgba(255,255,255,0.85)"},{"l":28,"t":18,"w":20,"h":20,"r":999,"c":"rgba(30,140,120,0.35)"}]}];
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

  function build(folder) {
    var FPS = 60, DUR = 8.7;
    var ATS = [0,1.4,3,5.2];
    var IN = ATS[0] + 0.1, OUT = ATS[3] + 3, BOX_AT = ATS[3] + 0.1;
    var H = 128, CY = 1080 - 90 - H / 2, R = 32, PADX = 36, GAP = 40;
    var BH = 108, BR = 30, BCY = 1080 - 90 - H - 40 - BH / 2, TILE = 56, TGAP = 12;
    var INK = "#FFFFFF", BLACK = "#000000", WHITE = "#FFFFFF";
    var FONT = "GeneralSans-Medium", FONT_Q = "GeneralSans-Semibold";
    var GLASS = 25; // black fill opacity % (Tweaks value)
    var LABELS = ["Team of 2", "Outside the US", "Optimising for bounce rate"], GLYPHS = ["users", "globe", "mailBounce"];
    var UID = String(Math.floor(Math.random() * 1e6));
    var MAIN_NAME = "Sample V – Better options #" + UID, INNER_NAME = "Sample V – Bar contents #" + UID;

    var main = app.project.items.addComp(MAIN_NAME, 1920, 1080, 1, DUR, FPS); main.parentFolder = folder;
    var inner = app.project.items.addComp(INNER_NAME, 1920, 1080, 1, DUR, FPS); inner.parentFolder = folder;

    // Live layout from text widths: bar centred, box centred above it
    var GEOM = [
      "var CI = comp(\"" + INNER_NAME + "\"), CM = comp(\"" + MAIN_NAME + "\");",
      "function E(x){ if (x <= 0) return 0; if (x >= 1) return 1; var cx = 1.8, bx = -3.6, ax = 2.8, by = 3, ay = -2, t = x;",
      "  for (var i = 0; i < 8; i++) { var e = ((ax*t+bx)*t+cx)*t - x, d = (3*ax*t+2*bx)*t+cx; if (Math.abs(e) < 1e-5 || Math.abs(d) < 1e-6) break; t -= e/d; }",
      "  t = Math.min(1, Math.max(0, t)); return (ay*t+by)*t*t; }",
      "function P(a, d){ return E((time - a) / d); }",
      "function tw(c, n){ return c.layer(n).sourceRectAtTime(time, false).width; }",
      "var w0 = 72 + tw(CI, \"" + LABELS[0] + "\"), w1 = 72 + tw(CI, \"" + LABELS[1] + "\"), w2 = 72 + tw(CI, \"" + LABELS[2] + "\");",
      "var k1 = P(" + (ATS[1] + 0.1) + ", 0.6), k2 = P(" + (ATS[2] + 0.1) + ", 0.6);",
      "var barW = " + (PADX * 2) + " + w0 + (" + GAP + " + w1) * k1 + (" + GAP + " + w2) * k2;",
      "var barL = 960 - barW / 2;",
      "var off = [0, w0 + " + GAP + ", w0 + w1 + " + (GAP * 2) + "];",
      "var btw = tw(CM, \"Better options\");",
      "var boxW = " + (PADX * 2) + " + btw + 24 + " + (TILE * 4 + TGAP * 3) + ";",
      "var boxL = 960 - boxW / 2;",
      ""].join("\n");

    function rr(comp, name, parent, h, r) {
      var L = shapeLayer(comp, name);
      addGroup(L, [], "Box");
      addRect(L, ["Box"], "Box path", [100, h], [0, 0], r);
      if (parent) L.parent = parent;
      return L;
    }
    function sizePos(L, sizeExpr, posExpr) {
      rectProp(L, ["Box"], "Box path", "ADBE Vector Rect Size").expression = GEOM + sizeExpr;
      L.transform.position.expression = GEOM + posExpr;
    }
    function wipe(L, angle, completion, feather) {
      L.Effects.addProperty("ADBE Linear Wipe");
      var fx = L.effect("Linear Wipe");
      fx.property("ADBE Linear Wipe-0001").setValue(completion);
      fx.property("ADBE Linear Wipe-0002").setValue(angle);
      fx.property("ADBE Linear Wipe-0003").setValue(feather);
    }
    var PARENT_OP = "parent.transform.opacity";
    function glassStack(prefix, ctl, h, r, sizeExpr, posExpr) {
      var sh = rr(main, prefix + " · shadow", ctl, h, r); addFill(sh, ["Box"], WHITE); sizePos(sh, sizeExpr, posExpr);
      sh.Effects.addProperty("ADBE Drop Shadow");
      var ds = sh.effect("Drop Shadow");
      ds.property("ADBE Drop Shadow-0001").setValue([0, 0, 0, 1]);
      ds.property("ADBE Drop Shadow-0002").setValue(46);
      ds.property("ADBE Drop Shadow-0003").setValue(180);
      ds.property("ADBE Drop Shadow-0004").setValue(24);
      ds.property("ADBE Drop Shadow-0005").setValue(64);
      ds.property("ADBE Drop Shadow-0006").setValue(1);
      opacityTimes(sh, PARENT_OP);
      var cut = rr(main, prefix + " · shadow cutout", ctl, h, r); addFill(cut, ["Box"], WHITE); sizePos(cut, sizeExpr, posExpr);
      setMatteInv(sh, cut);
      var bl = rr(main, prefix + " · glass blur", ctl, h, r); addFill(bl, ["Box"], WHITE); sizePos(bl, sizeExpr, posExpr);
      bl.adjustmentLayer = true;
      bl.Effects.addProperty("ADBE Gaussian Blur 2");
      bl.effect("Gaussian Blur").property("ADBE Gaussian Blur 2-0001").setValue(48);
      try { bl.effect("Gaussian Blur").property("ADBE Gaussian Blur 2-0003").setValue(1); } catch (e) {}
      opacityTimes(bl, PARENT_OP);
      // Black glass fill — change this layer's Opacity to retune
      var fl = rr(main, prefix + " · glass fill (black)", ctl, h, r); addFill(fl, ["Box"], BLACK); sizePos(fl, sizeExpr, posExpr);
      fl.transform.opacity.setValue(GLASS); opacityTimes(fl, PARENT_OP);
      var inset = sizeExpr.replace(/;\s*$/, "") + " - [2, 2];";
      var eb = rr(main, prefix + " · edge base", ctl, h, r - 1); addStroke(eb, ["Box"], WHITE, 2); sizePos(eb, inset, posExpr);
      eb.transform.opacity.setValue(14); opacityTimes(eb, PARENT_OP);
      glassEdgeShine(main, prefix + " · edge shine top-left", ctl, r, GEOM, sizeExpr, posExpr, true, 100, 2.5);
      glassEdgeShine(main, prefix + " · edge shine bottom-right", ctl, r, GEOM, sizeExpr, posExpr, false, 85, 2.5);
    }
    function ctlNull(name, at) {
      var n = main.layers.addNull(DUR); n.name = name; n.transform.anchorPoint.setValue([0, 0]);
      enterExit(n, at, OUT, [0, 0], 24, 8);
      return n;
    }
    function riseX(L, at, dy, baseY, xExpr) {
      rise(L, at, dy, 0.65, [0, baseY]);
      L.transform.position.expression = GEOM + "[" + xExpr + ", value[1]];";
    }

    // Bar contents (inner comp, clipped to the bar)
    for (var i = 0; i < 3; i++) {
      var at = ATS[i] + 0.1 + (i === 0 ? 0 : 0.15);
      var tx = addText(inner, LABELS[i], LABELS[i], FONT, 32, INK, -15);
      riseX(tx, at + 0.12, 40, CY + 11, "barL + " + PADX + " + off[" + i + "] + 72");
      var ic = shapeLayer(inner, LABELS[i] + " · icon");
      iconFromData(ic, ICON_DATA[GLYPHS[i]], INK, 56 / 24 * 100, 1.3);
      keys(addSlider(ic, "Draw"), [[at + 0.08, 0], [at + 1.08, 100]]);
      riseX(ic, at + 0.04, 40, CY, "barL + " + PADX + " + off[" + i + "] + 28");
      if (i > 0) {
        var dv = shapeLayer(inner, "Divider " + i);
        addGroup(dv, [], "Box"); addRect(dv, ["Box"], "Box path", [1, 52], [0, 0], 0); addFill(dv, ["Box"], WHITE);
        dv.transform.position.expression = GEOM + "[barL + " + PADX + " + off[" + i + "] - " + (GAP / 2) + ", " + CY + "];";
        dv.transform.opacity.expression = GEOM + "28 * k" + i + ";";
      }
    }

    var barCtl = ctlNull("Bar card", IN);
    glassStack("Bar", barCtl, H, R, "[barW, " + H + "];", "[barL + barW / 2, " + CY + "];");
    var cont = main.layers.add(inner); cont.name = "Bar contents"; cont.parent = barCtl;
    cont.transform.position.setValue([960, 540]);
    cont.transform.opacity.expression = "thisComp.layer(\"Bar card\").transform.opacity";
    var matte = rr(main, "Bar matte", barCtl, H, R); addFill(matte, ["Box"], WHITE);
    sizePos(matte, "[barW, " + H + "];", "[barL + barW / 2, " + CY + "];");
    setMatte(cont, matte);

    // Better options box (above; no connector — add your own)
    var bCtl = ctlNull("Better options card", BOX_AT);
    glassStack("Better options", bCtl, BH, BR, "[boxW, " + BH + "];", "[960, " + BCY + "];");
    var bt = addText(main, "Better options", "Better options", FONT, 32, INK, -15);
    bt.parent = bCtl; riseX(bt, BOX_AT + 0.04, 40, BCY + 11, "boxL + " + PADX); opacityTimes(bt, PARENT_OP);

    // Mystery logos: one plain shape layer each (pastel rounded tile + faint inner ring) + a "?" text layer. No precomps, no blur.
    for (var m = 0; m < V_LOGOS.length; m++) {
      var spec = V_LOGOS[m], tAt = BOX_AT + 0.12 + m * 0.07;
      var tl = shapeLayer(main, "Mystery logo " + (m + 1));
      addGroup(tl, [], "Ring");
      addRect(tl, ["Ring"], "Ring path", [TILE - 1, TILE - 1], [0, 0], TILE * 0.28 - 0.5);
      addStroke(tl, ["Ring"], WHITE, 1);
      groupXform(tl, ["Ring"]).property("ADBE Vector Group Opacity").setValue(28);
      addGroup(tl, [], "Tile");
      addRect(tl, ["Tile"], "Tile path", [TILE, TILE], [0, 0], TILE * 0.28);
      addFill(tl, ["Tile"], spec.bg);
      tl.parent = bCtl;
      riseX(tl, tAt, 14, BCY, "boxL + " + PADX + " + btw + 24 + " + (TILE / 2) + " + " + m + " * " + (TILE + TGAP));
      opacityTimes(tl, PARENT_OP);

      var q = addText(main, "Mystery logo " + (m + 1) + " · ?", "?", FONT_Q, Math.round(TILE * 0.78), WHITE, 0, ParagraphJustification.CENTER_JUSTIFY);
      q.parent = tl;
      q.transform.position.setValue([0, Math.round(TILE * 0.27)]);
      keys(q.transform.opacity, [[tAt + 0.18, 0], [tAt + 0.58, 100]]);
      keys(q.transform.scale, [[tAt + 0.18, [60, 60]], [tAt + 0.58, [100, 100]]]);
      opacityTimes(q, PARENT_OP);
    }

    addMarkers(main, [[ATS[0], "team of two"], [ATS[1], "outside the US"], [ATS[2], "bounce rate"], [ATS[3], "better options"]]);
    return main;
  }
