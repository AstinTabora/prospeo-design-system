  // ── Sample X · Downsides list (floating, right of speaker) — build ──
  var ICON_DATA = {"searchX":[[{"v":[[4.75,-1.75],[-1.5,-8],[-7.75,-1.75],[-1.5,4.5]],"i":[[0,3.452],[3.452,0],[0,-3.452],[-3.452,0]],"o":[[0,-3.452],[-3.452,0],[0,3.452],[3.452,0]],"c":true}],[{"v":[[3.25,3.25],[8.25,8.25]],"i":[[0,0],[0,0]],"o":[[0,0],[0,0]],"c":false}],[{"v":[[-3.75,-3.75],[0.25,0.25]],"i":[[0,0],[0,0]],"o":[[0,0],[0,0]],"c":false}],[{"v":[[0.25,-3.75],[-3.75,0.25]],"i":[[0,0],[0,0]],"o":[[0,0],[0,0]],"c":false}]],"eyeOff":[[{"v":[[-8.5,-8.5],[8.5,8.5]],"i":[[0,0],[0,0]],"o":[[0,0],[0,0]],"c":false}],[{"v":[[-1.4,-6.9],[0,-7],[9.5,0],[7.1,3.5]],"i":[[0,0],[-0.5,0],[-1,-2.5],[1.2,-1.2]],"o":[[0.5,-0.1],[5,0],[-0.4,1],[0,0]],"c":false}],[{"v":[[-5.4,-5.4],[-9.5,0],[0,7],[5,5.5]],"i":[[0,0],[0.6,-1.9],[-5,0],[-1.4,0.9]],"o":[[-2.1,1.4],[1,2.5],[1.9,0],[0,0]],"c":false}],[{"v":[[-2.1,-2.1],[-1.821,1.821],[2.1,2.1]],"i":[[0,0],[-1.056,-1.056],[-1.194,0.896]],"o":[[-0.896,1.194],[1.056,1.056],[0,0]],"c":false}]],"data":[[{"v":[[-7.5,-6],[0,-9],[7.5,-6],[0,-3]],"i":[[0,1.7],[-4.1,0],[0,-1.7],[4.1,0]],"o":[[0,-1.7],[4.1,0],[0,1.7],[-4.1,0]],"c":true}],[{"v":[[-7.5,-6],[-7.5,6],[0,9],[7.5,6],[7.5,-6]],"i":[[0,0],[0,0],[-4.1,0],[0,1.7],[0,0]],"o":[[0,0],[0,1.7],[4.1,0],[0,0],[0,0]],"c":false}],[{"v":[[-7.5,0],[0,3],[7.5,0]],"i":[[0,0],[-4.1,0],[0,1.7]],"o":[[0,1.7],[4.1,0],[0,0]],"c":false}]]};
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
    var FPS = 60, DUR = 6.2;
    var ATS = [0,1.6,3];
    var OUT = ATS[2] + 2.7;
    var H = 84, R = 25.2, GAP = 18, RIGHT = 1920 - 96, PADL = 30, ICON = 52, IGAP = 18, PADR = 36;
    var TOP = 540 - (3 * H + 2 * GAP) / 2;
    var INK = "#0F0F10", WHITE = "#FFFFFF";
    var FONT = "GeneralSans-Medium";
    var GLASS = 62; // card fill opacity % (Tweaks value)
    var LABELS = ["Credits are used on empty searches", "Pricing isn\u2019t visible", "Data hasn\u2019t been the same"], GLYPHS = ["searchX", "eyeOff", "data"];
    var main = app.project.items.addComp("Sample X – Downsides list", 1920, 1080, 1, DUR, FPS); main.parentFolder = folder;

    // Live layout: each pill hugs its label; the stack's left edge = right margin − widest pill
    var GEOM = [
      "function tw(n){ return thisComp.layer(n).sourceRectAtTime(time, false).width; }",
      "var pw = [tw(\"Label 1\"), tw(\"Label 2\"), tw(\"Label 3\")];",
      "for (var q = 0; q < 3; q++) pw[q] += " + (PADL + ICON + IGAP + PADR) + ";",
      "var left = " + RIGHT + " - Math.max(pw[0], Math.max(pw[1], pw[2]));",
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

    for (var i = 0; i < 3; i++) {
      var at = ATS[i] + 0.1, cy = TOP + H / 2 + i * (H + GAP), n = i + 1;
      var SIZE = "[pw[" + i + "], " + H + "];", POS = "[left + pw[" + i + "] / 2, " + cy + "];";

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
      var fl = rr("Pill " + n + " · glass fill", ctl, R); addFill(fl, ["Box"], WHITE); sizePos(fl, SIZE, POS);
      fl.transform.opacity.setValue(GLASS); opacityTimes(fl, PARENT_OP);
      var eb = rr("Pill " + n + " · edge base", ctl, R - 1); addStroke(eb, ["Box"], WHITE, 2); sizePos(eb, SIZE.replace(/;$/, "") + " - [2, 2];", POS);
      eb.transform.opacity.setValue(14); opacityTimes(eb, PARENT_OP);
      glassEdgeShine(main, "Pill " + n + " · edge shine top-left", ctl, R, GEOM, SIZE, POS, true, 100, 2.5);
      glassEdgeShine(main, "Pill " + n + " · edge shine bottom-right", ctl, R, GEOM, SIZE, POS, false, 85, 2.5);

      var ic = shapeLayer(main, "Pill " + n + " · icon");
      iconFromData(ic, ICON_DATA[GLYPHS[i]], INK, ICON / 24 * 100, 1.6);
      keys(addSlider(ic, "Draw"), [[at + 0.1, 0], [at + 1.1, 100]]);
      ic.parent = ctl;
      rise(ic, at + 0.06, 24, 0.65, [0, cy]);
      ic.transform.position.expression = GEOM + "[left + " + (PADL + ICON / 2) + ", value[1]];";
      opacityTimes(ic, PARENT_OP);

      var tx = addText(main, "Label " + n, LABELS[i], FONT, 34, INK, -20);
      tx.parent = ctl;
      rise(tx, at + 0.12, 24, 0.65, [0, cy + 12]);
      tx.transform.position.expression = GEOM + "[left + " + (PADL + ICON + IGAP) + ", value[1]];";
      opacityTimes(tx, PARENT_OP);
    }
    addMarkers(main, [[ATS[0], "empty searches"], [ATS[1], "pricing"], [ATS[2], "data"]]);
    return main;
  }
