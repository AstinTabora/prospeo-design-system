  // ── Sample S · Domain reputation (Lower third) — build ──
  var ICON_DATA = {"shield":[[{"v":[[0,-9],[7,-6.2],[7,-0.8],[0,9],[-7,-0.8],[-7,-6.2]],"i":[[0,0],[0,0],[0,0],[4,-1.6],[0,4.4],[0,0]],"o":[[0,0],[0,0],[0,4.4],[-4,-1.6],[0,0],[0,0]],"c":true}],[{"v":[[-3,0],[-0.8,2.2],[3.5,-2]],"i":[[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0]],"c":false}]]};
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
    var FPS = 60, DUR = 4.9;
    var A = 0, B = 0.9;
    var IN = A + 0.1, OUT = B + 3.6;
    // Card hugs content: pad 28 · icon 116 · gap 32 · bar 394 · gap 32+40 · pill 140 · pad 40
    var W = 822, H = 168, R = 32, LEFT = 96, TOP = 1080 - 90 - H;
    var INK = "#0F0F10", WHITE = "#FFFFFF", GREEN = "#1FA855", RED = "#FF0000", TRACK = "#EAEBEC";
    var FONT = "GeneralSans-Medium";
    var GLASS = 72; // card fill opacity % (Tweaks value)
    var SEGS = 10, KEEP = 4, SEG_W = 34, SEG_H = 18, SEG_GAP = 6;
    var COL_X = 176, BAR_Y = 115, PILL_CX = 712, PILL_W = 140, PILL_H = 56, MID_Y = H / 2;
    function chipAt(i) { return B + 0.15 + (SEGS - 1 - i) * 0.14; }
    var T_BAD = chipAt(KEEP), T_FLIP = chipAt(KEEP + 2);
    var PARENT_OP = "parent.transform.opacity";

    var main = app.project.items.addComp("Sample S – Domain reputation", 1920, 1080, 1, DUR, FPS); main.parentFolder = folder;

    function rr(name, parent, size, pos, round) {
      var L = shapeLayer(main, name);
      addGroup(L, [], "Box");
      addRect(L, ["Box"], "Box path", size, [0, 0], round);
      L.parent = parent; L.transform.position.setValue(pos);
      return L;
    }
    function wipe(L, angle, completion, feather) {
      L.Effects.addProperty("ADBE Linear Wipe");
      var fx = L.effect("Linear Wipe");
      fx.property("ADBE Linear Wipe-0001").setValue(completion);
      fx.property("ADBE Linear Wipe-0002").setValue(angle);
      fx.property("ADBE Linear Wipe-0003").setValue(feather);
    }

    // Card control null (top-left of card)
    var ctl = main.layers.addNull(DUR); ctl.name = "Card";
    ctl.transform.anchorPoint.setValue([0, 0]);
    enterExit(ctl, IN, OUT, [LEFT, TOP], 24, 8);
    var C = [W / 2, H / 2];

    // Glass card stack
    var sh = rr("Card · shadow", ctl, [W, H], C, R); addFill(sh, ["Box"], WHITE);
    sh.Effects.addProperty("ADBE Drop Shadow");
    var ds = sh.effect("Drop Shadow");
    ds.property("ADBE Drop Shadow-0001").setValue([0, 0, 0, 1]);
    ds.property("ADBE Drop Shadow-0002").setValue(46);
    ds.property("ADBE Drop Shadow-0003").setValue(180);
    ds.property("ADBE Drop Shadow-0004").setValue(24);
    ds.property("ADBE Drop Shadow-0005").setValue(64);
    ds.property("ADBE Drop Shadow-0006").setValue(1);
    opacityTimes(sh, PARENT_OP);
    var cut = rr("Card · shadow cutout", ctl, [W, H], C, R); addFill(cut, ["Box"], WHITE);
    setMatteInv(sh, cut);
    var bl = rr("Card · glass blur", ctl, [W, H], C, R); addFill(bl, ["Box"], WHITE);
    bl.adjustmentLayer = true;
    bl.Effects.addProperty("ADBE Gaussian Blur 2");
    bl.effect("Gaussian Blur").property("ADBE Gaussian Blur 2-0001").setValue(48);
    try { bl.effect("Gaussian Blur").property("ADBE Gaussian Blur 2-0003").setValue(1); } catch (e) {}
    opacityTimes(bl, PARENT_OP);
    var fl = rr("Card · glass fill", ctl, [W, H], C, R); addFill(fl, ["Box"], WHITE);
    fl.transform.opacity.setValue(GLASS); opacityTimes(fl, PARENT_OP);
    var eb = rr("Card · edge base", ctl, [W - 2, H - 2], C, R - 1); addStroke(eb, ["Box"], WHITE, 2);
    eb.transform.opacity.setValue(14); opacityTimes(eb, PARENT_OP);
    var ea = rr("Card · edge highlight top", ctl, [W - 2, H - 2], C, R - 1); addStroke(ea, ["Box"], WHITE, 2);
    wipe(ea, 335, 52, 260); opacityTimes(ea, PARENT_OP);
    var eh = rr("Card · edge highlight bottom", ctl, [W - 2, H - 2], C, R - 1); addStroke(eh, ["Box"], WHITE, 2);
    wipe(eh, 155, 62, 220); eh.transform.opacity.setValue(85); opacityTimes(eh, PARENT_OP);

    // Shield icon (draws on)
    var ic = shapeLayer(main, "Shield icon");
    iconFromData(ic, ICON_DATA.shield, INK, 116 / 24 * 100, 1.1);
    keys(addSlider(ic, "Draw"), [[IN + 0.1, 0], [IN + 1.2, 100]]);
    ic.parent = ctl;
    rise(ic, IN + 0.06, 56, 0.65, [28 + 58, MID_Y]);
    opacityTimes(ic, PARENT_OP);

    // Title
    var tt = addText(main, "Domain reputation", "Domain reputation", FONT, 40, INK, -20);
    tt.parent = ctl;
    rise(tt, IN + 0.12, 56, 0.65, [COL_X, 86]);
    opacityTimes(tt, PARENT_OP);

    // Reputation bar: one null rises the row; each segment = grey track + green chip that breaks off
    var barN = main.layers.addNull(DUR); barN.name = "Bar"; barN.parent = ctl;
    barN.transform.anchorPoint.setValue([0, 0]);
    rise(barN, IN + 0.22, 56, 0.65, [COL_X, BAR_Y]);
    opacityTimes(barN, PARENT_OP);
    for (var i = 0; i < SEGS; i++) {
      var x = i * (SEG_W + SEG_GAP) + SEG_W / 2;
      var tr = rr("Segment " + (i + 1) + " · track", barN, [SEG_W, SEG_H], [x, 0], 6); addFill(tr, ["Box"], TRACK);
      opacityTimes(tr, "thisComp.layer(\"Bar\").transform.opacity");
      var sg = rr("Segment " + (i + 1), barN, [SEG_W, SEG_H], [x, 0], 6); addFill(sg, ["Box"], GREEN);
      if (i >= KEEP) {
        var t0 = chipAt(i), t1 = t0 + 0.55;
        keys(sg.transform.position, [[t0, [x, 0]], [t1, [x + 10, 46]]]);
        keys(sg.transform.rotation, [[t0, 0], [t1, (i % 2) ? 24 : -18]]);
        keys(sg.transform.opacity, [[t0, 100], [t1, 0]]);
      } else {
        keys(vectors(sg, ["Box"]).property("ADBE Vector Graphic - Fill").property("ADBE Vector Fill Color"), [[T_BAD, rgba(GREEN)], [T_BAD + 0.4, rgba(RED)]]);
      }
      opacityTimes(sg, "thisComp.layer(\"Bar\").transform.opacity");
    }

    // Status pill (Good → Poor)
    var pl = rr("Status pill", ctl, [PILL_W, PILL_H], [PILL_CX, MID_Y], 28); addFill(pl, ["Box"], "#E3F6EA");
    keys(vectors(pl, ["Box"]).property("ADBE Vector Graphic - Fill").property("ADBE Vector Fill Color"), [[T_FLIP, rgba("#E3F6EA")], [T_FLIP + 0.35, rgba("#FFE9EA")]]);
    rise(pl, IN + 0.18, 56, 0.65, [PILL_CX, MID_Y]);
    opacityTimes(pl, PARENT_OP);

    var good = addText(main, "Good", "Good", FONT, 30, "#0E7A3E", -10);
    good.parent = pl;
    keys(good.transform.position, [[T_FLIP, [0, 11]], [T_FLIP + 0.35, [0, 1]]]);
    good.transform.position.expression = "var tw = sourceRectAtTime(time, false).width; [-(22 + tw) / 2 + 22, value[1]];";
    keys(good.transform.opacity, [[T_FLIP, 100], [T_FLIP + 0.35, 0]]);
    opacityTimes(good, PARENT_OP);

    var poor = addText(main, "Poor", "Poor", FONT, 30, "#C4001A", -10);
    poor.parent = pl;
    keys(poor.transform.position, [[T_FLIP, [0, 21]], [T_FLIP + 0.35, [0, 11]]]);
    poor.transform.position.expression = "var tw = sourceRectAtTime(time, false).width; [-(22 + tw) / 2 + 22, value[1]];";
    keys(poor.transform.opacity, [[T_FLIP, 0], [T_FLIP + 0.35, 100]]);
    opacityTimes(poor, PARENT_OP);

    var dot = shapeLayer(main, "Status dot");
    addGroup(dot, [], "Dot");
    vectors(dot, ["Dot"]).addProperty("ADBE Vector Shape - Ellipse").property("ADBE Vector Ellipse Size").setValue([12, 12]);
    addFill(dot, ["Dot"], GREEN);
    keys(vectors(dot, ["Dot"]).property("ADBE Vector Graphic - Fill").property("ADBE Vector Fill Color"), [[T_FLIP, rgba(GREEN)], [T_FLIP + 0.35, rgba(RED)]]);
    dot.parent = pl;
    dot.transform.position.expression = "var g = thisComp.layer(\"Good\").sourceRectAtTime(time, false).width, p = thisComp.layer(\"Poor\").sourceRectAtTime(time, false).width;\nvar k = thisComp.layer(\"Poor\").transform.opacity / 100; var tw = g + (p - g) * k;\n[-(22 + tw) / 2 + 6, 0];";
    opacityTimes(dot, PARENT_OP);

    addMarkers(main, [[A, "domain"], [B, "chipped away"]]);
    return main;
  }
