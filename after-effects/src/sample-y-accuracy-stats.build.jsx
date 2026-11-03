  // ── Sample Y · Accuracy stats (floating, right of speaker, black glass) — build ──
  var ICON_DATA = {"email":[[{"v":[[-6,-7.5],[6,-7.5],[9.5,-4],[9.5,4],[6,7.5],[-6,7.5],[-9.5,4],[-9.5,-4]],"i":[[-1.933,0],[0,0],[0,-1.933],[0,0],[1.933,0],[0,0],[0,1.933],[0,0]],"o":[[0,0],[1.933,0],[0,0],[0,1.933],[0,0],[-1.933,0],[0,0],[0,-1.933]],"c":true}],[{"v":[[-5.5,-3],[0,0.8],[5.5,-3]],"i":[[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0]],"c":false}]],"phone":[[{"v":[[-7,-8],[-3,-8],[-1,-3],[-3.5,-1.5],[1.5,3.5],[3,1],[8,3],[8,7],[7,8],[-8,-7]],"i":[[-0.552,0],[0,0],[0,0],[0,0],[-2.172,-1.071],[0,0],[0,0],[0,0],[0.552,0],[0.491,8.072]],"o":[[0,0],[0,0],[0,0],[1.071,2.172],[0,0],[0,0],[0,0],[0,0.552],[-8.072,-0.491],[0,-0.552]],"c":true}]]};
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

  function build(folder) {
    var FPS = 60, DUR = 4.8;
    var ATS = [0,1.6];
    var OUT = ATS[1] + 2.7;
    var H = 84, R = 25.2, GAP = 18, RIGHT = 1920 - 96, PADL = 30, ICON = 52, IGAP = 18, NGAP = 14, PADR = 36;
    var N = 2, TOP = 540 - (N * H + (N - 1) * GAP) / 2, BASE = 13;
    var WHITE = "#FFFFFF", BLACK = "#000000";
    var FONT = "GeneralSans-Medium", NUM_FONT = "GeneralSans-Semibold";
    var GLASS = 25; // black glass fill opacity % (Tweaks value)
    var VALUES = [75, 62], LABELS = ["Email accuracy", "Phone data"], GLYPHS = ["email", "phone"];
    var main = app.project.items.addComp("Sample Y – Accuracy stats", 1920, 1080, 1, DUR, FPS); main.parentFolder = folder;

    // Live layout. Number slot width comes from a hidden guide holding the final value, so the box never resizes while counting.
    var GEOM = [
      "function tw(n){ return thisComp.layer(n).sourceRectAtTime(time, false).width; }",
      "var nw = [tw(\"Number guide 1\"), tw(\"Number guide 2\")], lw = [tw(\"Label 1\"), tw(\"Label 2\")], pw = [];",
      "for (var q = 0; q < " + N + "; q++) pw[q] = " + (PADL + ICON + IGAP) + " + nw[q] + " + NGAP + " + lw[q] + " + PADR + ";",
      "var left = " + RIGHT + " - Math.max(pw[0], pw[1]);",
      ""].join("\n");
    function rr(name, parent, r) {
      var L = shapeLayer(main, name);
      addGroup(L, [], "Box");
      addRect(L, ["Box"], "Box path", [100, H], [0, 0], r);
      L.parent = parent;
      return L;
    }
    function sizePos(L, sizeExpr, posExpr) {
      rectProp(L, ["Box"], "Box path", "ADBE Vector Rect Size").expression = GEOM + sizeExpr;
      L.transform.position.expression = GEOM + posExpr;
    }
    var PARENT_OP = "parent.transform.opacity";

    for (var i = 0; i < N; i++) {
      var at = ATS[i] + 0.1, cy = TOP + H / 2 + i * (H + GAP), n = i + 1;
      var SIZE = "[pw[" + i + "], " + H + "];", POS = "[left + pw[" + i + "] / 2, " + cy + "];";
      var NUM_R = "left + " + (PADL + ICON + IGAP) + " + nw[" + i + "]";

      var ctl = main.layers.addNull(DUR); ctl.name = "Pill " + n; ctl.transform.anchorPoint.setValue([0, 0]);
      enterExit(ctl, at, OUT + i * 0.06, [0, 0], 40, 8);

      var sh = rr("Pill " + n + " · shadow", ctl, R); addFill(sh, ["Box"], WHITE); sizePos(sh, SIZE, POS);
      sh.Effects.addProperty("ADBE Drop Shadow");
      var ds = sh.effect("Drop Shadow");
      ds.property("ADBE Drop Shadow-0001").setValue([0, 0, 0, 1]);
      ds.property("ADBE Drop Shadow-0002").setValue(46);
      ds.property("ADBE Drop Shadow-0003").setValue(180);
      ds.property("ADBE Drop Shadow-0004").setValue(24);
      ds.property("ADBE Drop Shadow-0005").setValue(64);
      ds.property("ADBE Drop Shadow-0006").setValue(1);
      opacityTimes(sh, PARENT_OP);
      var cut = rr("Pill " + n + " · shadow cutout", ctl, R); addFill(cut, ["Box"], WHITE); sizePos(cut, SIZE, POS);
      setMatteInv(sh, cut);
      var bl = rr("Pill " + n + " · glass blur", ctl, R); addFill(bl, ["Box"], WHITE); sizePos(bl, SIZE, POS);
      bl.adjustmentLayer = true;
      bl.Effects.addProperty("ADBE Gaussian Blur 2");
      bl.effect("Gaussian Blur").property("ADBE Gaussian Blur 2-0001").setValue(48);
      try { bl.effect("Gaussian Blur").property("ADBE Gaussian Blur 2-0003").setValue(1); } catch (e) {}
      opacityTimes(bl, PARENT_OP);
      var fl = rr("Pill " + n + " · black glass fill", ctl, R); addFill(fl, ["Box"], BLACK); sizePos(fl, SIZE, POS);
      fl.transform.opacity.setValue(GLASS); opacityTimes(fl, PARENT_OP);
      var eb = rr("Pill " + n + " · edge base", ctl, R - 1); addStroke(eb, ["Box"], WHITE, 2); sizePos(eb, SIZE.replace(/;$/, "") + " - [2, 2];", POS);
      eb.transform.opacity.setValue(14); opacityTimes(eb, PARENT_OP);
      glassEdgeShine(main, "Pill " + n + " · edge shine top-left", ctl, R, GEOM, SIZE, POS, true, 100, 2.5);
      glassEdgeShine(main, "Pill " + n + " · edge shine bottom-right", ctl, R, GEOM, SIZE, POS, false, 85, 2.5);

      var ic = shapeLayer(main, "Pill " + n + " · icon");
      iconFromData(ic, ICON_DATA[GLYPHS[i]], WHITE, ICON / 24 * 100, 1.6);
      keys(addSlider(ic, "Draw"), [[at + 0.1, 0], [at + 1.1, 100]]);
      ic.parent = ctl;
      rise(ic, at + 0.06, 24, 0.65, [0, cy]);
      ic.transform.position.expression = GEOM + "[left + " + (PADL + ICON / 2) + ", value[1]];";
      opacityTimes(ic, PARENT_OP);

      // Guide: final value, hidden — sets the number slot width (edit its text if you change the stat)
      var gd = addText(main, "Number guide " + n, VALUES[i] + "%", NUM_FONT, 40, WHITE, -20);
      gd.guideLayer = true; gd.enabled = false; gd.transform.position.setValue([0, cy + BASE]);

      // Counter: right-aligned in the fixed slot; "Count" slider drives the digits
      var nm = addText(main, "Number " + n, VALUES[i] + "%", NUM_FONT, 40, WHITE, -20, ParagraphJustification.RIGHT_JUSTIFY);
      keys(addSlider(nm, "Count"), [[at + 0.15, 0], [at + 1.05, VALUES[i]]]);
      nm.property("ADBE Text Properties").property("ADBE Text Document").expression = "Math.round(effect(\"Count\")(\"Slider\")) + \"%\"";
      nm.parent = ctl;
      rise(nm, at + 0.12, 24, 0.65, [0, cy + BASE]);
      nm.transform.position.expression = GEOM + "[" + NUM_R + ", value[1]];";
      opacityTimes(nm, PARENT_OP);

      var tx = addText(main, "Label " + n, LABELS[i], FONT, 34, WHITE, -20);
      tx.parent = ctl;
      rise(tx, at + 0.12, 24, 0.65, [0, cy + BASE]);
      tx.transform.position.expression = GEOM + "[" + NUM_R + " + " + NGAP + ", value[1]];";
      opacityTimes(tx, PARENT_OP);
    }
    addMarkers(main, [[ATS[0], "email accuracy"], [ATS[1], "phone data"]]);
    return main;
  }
