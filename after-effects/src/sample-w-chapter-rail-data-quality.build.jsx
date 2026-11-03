  // ── Sample W · Segment title — Chapter rail · 2 Data quality — build ──
  var ICON_DATA = {"tag":[[{"v":[[-8.5,-7.5],[-7.5,-8.5],[0.1,-8.5],[8.5,-0.1],[8.92,0.9],[8.5,1.9],[1.9,8.5],[0.9,8.92],[-0.1,8.5],[-8.5,0.1]],"i":[[0,0],[-0.552,0],[0,0],[0,0],[0,-0.376],[0.269,-0.263],[0,0],[0.376,0],[0.263,0.269],[0,0]],"o":[[0,-0.552],[0,0],[0,0],[0.269,0.263],[0,0.376],[0,0],[-0.263,0.269],[-0.376,0],[0,0],[0,0]],"c":true}],[{"v":[[-2.25,-3.75],[-3.75,-5.25],[-5.25,-3.75],[-3.75,-2.25]],"i":[[0,0.828],[0.828,0],[0,-0.828],[-0.828,0]],"o":[[0,-0.828],[-0.828,0],[0,0.828],[0.828,0]],"c":true}]],"data":[[{"v":[[-7.5,-6],[0,-9],[7.5,-6],[0,-3]],"i":[[0,1.7],[-4.1,0],[0,-1.7],[4.1,0]],"o":[[0,-1.7],[4.1,0],[0,1.7],[-4.1,0]],"c":true}],[{"v":[[-7.5,-6],[-7.5,6],[0,9],[7.5,6],[7.5,-6]],"i":[[0,0],[0,0],[-4.1,0],[0,1.7],[0,0]],"o":[[0,0],[0,1.7],[4.1,0],[0,0],[0,0]],"c":false}],[{"v":[[-7.5,0],[0,3],[7.5,0]],"i":[[0,0],[-4.1,0],[0,1.7]],"o":[[0,1.7],[4.1,0],[0,0]],"c":false}]],"doc":[[{"v":[[-5,-9.25],[1.5,-9.25],[7,-3.75],[7,8],[5.75,9.25],[-5,9.25],[-6.25,8],[-6.25,-8]],"i":[[-0.69,0],[0,0],[0,0],[0,0],[0.69,0],[0,0],[0,0.69],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0.69],[0,0],[-0.69,0],[0,0],[0,-0.69]],"c":true}],[{"v":[[1.25,-9.25],[1.25,-3.75],[7,-3.75]],"i":[[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0]],"c":false}],[{"v":[[-3,0.5],[3,0.5]],"i":[[0,0],[0,0]],"o":[[0,0],[0,0]],"c":false},{"v":[[-3,4.5],[1,4.5]],"i":[[0,0],[0,0]],"o":[[0,0],[0,0]],"c":false}]]};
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
    var A = 0, B = 1.4, OUT = 4;
    var WHITE = "#FFFFFF", INK = "#0F0F10", BLACK = "#000000";
    var GLASS = 25; // black glass fill opacity % (Tweaks value)
    var TITLE = "Data quality", TITLE_FONT = "GeneralSans-Medium", TITLE_TRACK = -30;
    var FONT = "GeneralSans-Medium";
    var SEGS = [["Pricing", "tag"], ["Data quality", "data"], ["Contract", "doc"]], CUR = 1;
    var PW = 340, PH = 88, PG = 12, P = 12, RW = P * 2 + PW * 3 + PG * 2, RH = PH + P * 2, RR = RH / 2;
    var TOP = 540 - (150 + 72 + RH) / 2, TITLE_CY = TOP + 75, RAIL_CY = TOP + 150 + 72 + RH / 2, RAIL_L = 960 - RW / 2;
    var main = app.project.items.addComp("Sample W – Chapter rail · 2 Data quality", 1920, 1080, 1, DUR, FPS); main.parentFolder = folder;

    // ── Title card master (exit: fade + 12px drop) ──
    var master = main.layers.addNull(DUR); master.name = "Title card"; master.transform.anchorPoint.setValue([0, 0]);
    master.transform.position.setValue([0, 0]);
    keys(master.transform.position, [[OUT, [0, 0]], [OUT + 0.45, [0, 12]]]);
    keys(master.transform.opacity, [[OUT, 100], [OUT + 0.45, 0]]);
    var rail = main.layers.addNull(DUR); rail.name = "Rail"; rail.transform.anchorPoint.setValue([0, 0]); rail.parent = master;
    rise(rail, A + 0.05, 40, 0.65, [0, 0]);
    var OPR = "thisComp.layer(\"Rail\").transform.opacity * thisComp.layer(\"Title card\").transform.opacity / 100";

    function rr(name, size, pos, r) {
      var L = shapeLayer(main, name);
      addGroup(L, [], "Box");
      addRect(L, ["Box"], "Box path", size, [0, 0], r);
      L.parent = rail; L.transform.position.setValue(pos);
      return L;
    }
    function wipeOff() {}
    // Rail glass (black fill)
    var C = [960, RAIL_CY];
    var sh = rr("Rail · shadow", [RW, RH], C, RR); addFill(sh, ["Box"], WHITE);
    sh.Effects.addProperty("ADBE Drop Shadow");
    var ds = sh.effect("Drop Shadow");
    ds.property("ADBE Drop Shadow-0001").setValue([0, 0, 0, 1]);
    ds.property("ADBE Drop Shadow-0002").setValue(46);
    ds.property("ADBE Drop Shadow-0003").setValue(180);
    ds.property("ADBE Drop Shadow-0004").setValue(24);
    ds.property("ADBE Drop Shadow-0005").setValue(64);
    ds.property("ADBE Drop Shadow-0006").setValue(1);
    opacityTimes(sh, OPR);
    var cut = rr("Rail · shadow cutout", [RW, RH], C, RR); addFill(cut, ["Box"], WHITE);
    setMatteInv(sh, cut);
    var bl = rr("Rail · glass blur", [RW, RH], C, RR); addFill(bl, ["Box"], WHITE);
    bl.adjustmentLayer = true;
    bl.Effects.addProperty("ADBE Gaussian Blur 2");
    bl.effect("Gaussian Blur").property("ADBE Gaussian Blur 2-0001").setValue(48);
    try { bl.effect("Gaussian Blur").property("ADBE Gaussian Blur 2-0003").setValue(1); } catch (e) {}
    opacityTimes(bl, OPR);
    var fl = rr("Rail · glass fill (black)", [RW, RH], C, RR); addFill(fl, ["Box"], BLACK);
    fl.transform.opacity.setValue(GLASS); opacityTimes(fl, OPR);
    var eb = rr("Rail · edge base", [RW - 2, RH - 2], C, RR - 1); addStroke(eb, ["Box"], WHITE, 2);
    eb.transform.opacity.setValue(14); opacityTimes(eb, OPR);
    var s1 = glassEdgeShine(main, "Rail · edge shine top-left", rail, RR, "", "[" + RW + ", " + RH + "];", "[" + C[0] + ", " + C[1] + "];", true, 100, 2.5);
    s1.transform.opacity.expression = "value * (" + OPR + ") / 100";
    var s2 = glassEdgeShine(main, "Rail · edge shine bottom-right", rail, RR, "", "[" + RW + ", " + RH + "];", "[" + C[0] + ", " + C[1] + "];", false, 85, 2.5);
    s2.transform.opacity.expression = "value * (" + OPR + ") / 100";

    // Highlight pill on the current segment (pops in place; "Lit" slider drives it + the segment colour)
    // Highlight pill: "Pos" slides it from the previous segment; "Lit" pops it (segment 1 only)
    var hl = rr("Rail highlight", [PW, PH], [0, RAIL_CY], PH / 2); addFill(hl, ["Box"], WHITE);
    addDropShadow(hl, 64, 10, 30);
    addSlider(hl, "Lit"); addSlider(hl, "Pos");
    var litS = hl.effect("Lit").property("ADBE Slider Control-0001"), posS = hl.effect("Pos").property("ADBE Slider Control-0001");
    if (CUR === 0) { keys(litS, [[A + 0.45, 0], [A + 0.85, 100]]); posS.setValue(0); }
    else { litS.setValue(100); keys(posS, [[A + 0.45, CUR - 1], [A + 1.2, CUR]]); }
    hl.transform.position.expression = "[" + (RAIL_L + P + PW / 2) + " + effect(\"Pos\")(\"Slider\") * " + (PW + PG) + ", value[1]];";
    hl.transform.opacity.expression = "effect(\"Lit\")(\"Slider\") * (" + OPR + ") / 100";
    hl.transform.scale.expression = "var k = effect(\"Lit\")(\"Slider\") / 100; [90 + 10 * k, 90 + 10 * k];";
    function LITI(i) { var h = "thisComp.layer(\"Rail highlight\")"; return "(Math.max(0, 1 - Math.abs(" + h + ".effect(\"Pos\")(\"Slider\") - " + i + ")) * " + h + ".effect(\"Lit\")(\"Slider\") / 100)"; }

    for (var i = 0; i < 3; i++) {
      var cx = RAIL_L + P + i * (PW + PG) + PW / 2, at = A + 0.15 + i * 0.07, nm = SEGS[i][0];
      var LI = LITI(i), dim = i < CUR ? "100" : "(55 + 45 * " + LI + ")";
      var X0 = "var cw = 56 + thisComp.layer(\"" + nm + "\").sourceRectAtTime(time, false).width; var x0 = " + cx + " - cw / 2;\n";
      var tx = addText(main, nm, nm, FONT, 34, WHITE, -20);
      tx.parent = rail;
      rise(tx, at, 24, 0.65, [0, RAIL_CY + 12]);
      tx.transform.position.expression = X0 + "[x0 + 56, value[1]];";
      tx.transform.opacity.expression = "value * " + dim + " / 100 * (" + OPR + ") / 100";
      var ic = shapeLayer(main, nm + " · icon");
      iconFromData(ic, ICON_DATA[SEGS[i][1]], WHITE, 40 / 24 * 100, 1.4);
      var dr = addSlider(ic, "Draw");
      if (i === CUR) keys(dr, [[A + 0.7, 0], [A + 1.6, 100]]); else dr.setValue(100);
      ic.parent = rail;
      rise(ic, at, 24, 0.65, [0, RAIL_CY]);
      ic.transform.position.expression = X0 + "[x0 + 20, value[1]];";
      ic.transform.opacity.expression = "value * " + dim + " / 100 * (" + OPR + ") / 100";
      {
        var lay = [tx, ic];
        for (var q = 0; q < 2; q++) {
          var f = lay[q].Effects.addProperty("ADBE Fill"); f.name = "Colour";
          lay[q].effect("Colour").property("ADBE Fill-0002").expression = "var k = " + LI + "; linear(k, 0, 1, [1, 1, 1, 1], [0.059, 0.059, 0.063, 1]);";
        }
      }
    }

    // Title: slides up out of a static clip (track matte), no fade
    var tt = addText(main, "Title", TITLE, TITLE_FONT, 150, WHITE, TITLE_TRACK, ParagraphJustification.CENTER_JUSTIFY);
    tt.parent = master;
    keys(tt.transform.position, [[B - 0.35, [960, TITLE_CY + 52 + 165]], [B + 0.35, [960, TITLE_CY + 52]]]);
    tt.transform.opacity.expression = "thisComp.layer(\"Title card\").transform.opacity";
    var mt = shapeLayer(main, "Title clip");
    addGroup(mt, [], "Box"); addRect(mt, ["Box"], "Box path", [1700, 186], [0, 0], 0); addFill(mt, ["Box"], WHITE);
    mt.parent = master; mt.transform.position.setValue([960, TITLE_CY + 3]);
    setMatte(tt, mt);

    addMarkers(main, [[A, "enter"], [B, "title"], [OUT, "exit"]]);
    return main;
  }
