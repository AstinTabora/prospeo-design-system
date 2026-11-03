  // ── Sample U · Seamless good fit (Bar, centred lower third) — build ──
  var ICON_DATA = {"users":[[{"v":[[-3.5,-1],[0,-4.5],[-3.5,-8],[-7,-4.5]],"i":[[-1.933,0],[0,1.933],[1.933,0],[0,-1.933]],"o":[[1.933,0],[0,-1.933],[-1.933,0],[0,1.933]],"c":true}],[{"v":[[-9.5,7.5],[-3.5,2],[2.5,7.5]],"i":[[0,0],[-3.3,0],[0,-3.3]],"o":[[0,-3.3],[3.3,0],[0,0]],"c":false}],[{"v":[[3.5,-7.7],[5.582,-4.5],[3.5,-1.3]],"i":[[0,0],[0,-1.385],[1.266,-0.561]],"o":[[1.266,0.561],[0,1.385],[0,0]],"c":false}],[{"v":[[5.5,2.3],[9.5,7.5]],"i":[[0,0],[0,-2.7]],"o":[[2.3,0.6],[0,0]],"c":false}]],"store":[[{"v":[[-8,-2.5],[-6.5,-7.5],[6.5,-7.5],[8,-2.5]],"i":[[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0]],"c":false}],[{"v":[[-8,-2.5],[-5.335,0.007],[-2.67,-2.5],[0,0.17],[2.67,-2.5],[5.335,0.007],[8,-2.5]],"i":[[0,0],[-1.411,0],[-0.086,1.409],[-1.475,0],[0,1.475],[-1.411,0],[-0.086,1.409]],"o":[[0.086,1.409],[1.411,0],[0,1.475],[1.475,0],[0.086,1.409],[1.411,0],[0,0]],"c":false}],[{"v":[[-6.5,0],[-6.5,8.5],[6.5,8.5],[6.5,0]],"i":[[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0]],"c":false}],[{"v":[[-2,8.5],[-2,3.5],[2,3.5],[2,8.5]],"i":[[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0]],"c":false}]],"calendar":[[{"v":[[-7,-6.5],[7,-6.5],[8.5,-5],[8.5,7],[7,8.5],[-7,8.5],[-8.5,7],[-8.5,-5]],"i":[[-0.828,0],[0,0],[0,-0.828],[0,0],[0.828,0],[0,0],[0,0.828],[0,0]],"o":[[0,0],[0.828,0],[0,0],[0,0.828],[0,0],[-0.828,0],[0,0],[0,-0.828]],"c":true}],[{"v":[[-8.5,-2],[8.5,-2]],"i":[[0,0],[0,0]],"o":[[0,0],[0,0]],"c":false}],[{"v":[[-4,-8.5],[-4,-4.5]],"i":[[0,0],[0,0]],"o":[[0,0],[0,0]],"c":false},{"v":[[4,-8.5],[4,-4.5]],"i":[[0,0],[0,0]],"o":[[0,0],[0,0]],"c":false}]],"check":[[{"v":[[-7,0.5],[-2.5,5],[7,-4.5]],"i":[[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0]],"c":false}]]};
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
    var FPS = 60, DUR = 9.1;
    var ATS = [0,1.6,3.8,5.6];
    var IN = ATS[0] + 0.1, OUT = ATS[3] + 3, S_AT = ATS[3] + 0.1, BOX_AT = S_AT + 0.4;
    var H = 128, CY = 1080 - 90 - H / 2, R = 32, PADX = 36, GAP = 40, LINK = 72;
    var INK = "#0F0F10", WHITE = "#FFFFFF", GREEN = "#077249";
    var FONT = "GeneralSans-Medium";
    var GLASS = 62; // card fill opacity % (Tweaks value)
    var LABELS = ["US team of 5+", "Niche & small companies", "Renewal date tracked"], GLYPHS = ["users", "store", "calendar"];
    var UID = String(Math.floor(Math.random() * 1e6));
    var MAIN_NAME = "Sample U – Seamless good fit #" + UID, INNER_NAME = "Sample U – Bar contents #" + UID;

    var main = app.project.items.addComp(MAIN_NAME, 1920, 1080, 1, DUR, FPS); main.parentFolder = folder;
    var inner = app.project.items.addComp(INNER_NAME, 1920, 1080, 1, DUR, FPS); inner.parentFolder = folder;
    var logo = embeddedFootage("seamless-ai-logo.png", SEAMLESS_B64); logo.parentFolder = folder;

    // Shared live layout: text widths drive every size; the row stays centred while it grows
    var GEOM = [
      "var CI = comp(\"" + INNER_NAME + "\"), CM = comp(\"" + MAIN_NAME + "\");",
      "function E(x){ if (x <= 0) return 0; if (x >= 1) return 1; var cx = 1.8, bx = -3.6, ax = 2.8, by = 3, ay = -2, t = x;",
      "  for (var i = 0; i < 8; i++) { var e = ((ax*t+bx)*t+cx)*t - x, d = (3*ax*t+2*bx)*t+cx; if (Math.abs(e) < 1e-5 || Math.abs(d) < 1e-6) break; t -= e/d; }",
      "  t = Math.min(1, Math.max(0, t)); return (ay*t+by)*t*t; }",
      "function P(a, d){ return E((time - a) / d); }",
      "function tw(c, n){ return c.layer(n).sourceRectAtTime(time, false).width; }",
      "var w0 = 72 + tw(CI, \"" + LABELS[0] + "\"), w1 = 72 + tw(CI, \"" + LABELS[1] + "\"), w2 = 72 + tw(CI, \"" + LABELS[2] + "\");",
      "var k1 = P(" + (ATS[1] + 0.1) + ", 0.6), k2 = P(" + (ATS[2] + 0.1) + ", 0.6), g = P(" + S_AT + ", 0.6);",
      "var boxW = " + (PADX * 2) + " + 56 + 16 + tw(CM, \"Seamless AI\") + 16 + 44.8;",
      "var barW = " + (PADX * 2) + " + w0 + (" + GAP + " + w1) * k1 + (" + GAP + " + w2) * k2;",
      "var barL = 960 - (barW + (" + LINK + " + boxW) * g) / 2;",
      "var off = [0, w0 + " + GAP + ", w0 + w1 + " + (GAP * 2) + "];",
      ""].join("\n");

    function rr(comp, name, parent) {
      var L = shapeLayer(comp, name);
      addGroup(L, [], "Box");
      addRect(L, ["Box"], "Box path", [100, H], [0, 0], R);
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
    function glassStack(prefix, ctl, sizeExpr, posExpr) {
      var sh = rr(main, prefix + " · shadow", ctl); addFill(sh, ["Box"], WHITE); sizePos(sh, sizeExpr, posExpr);
      sh.Effects.addProperty("ADBE Drop Shadow");
      var ds = sh.effect("Drop Shadow");
      ds.property("ADBE Drop Shadow-0001").setValue([0, 0, 0, 1]);
      ds.property("ADBE Drop Shadow-0002").setValue(46);
      ds.property("ADBE Drop Shadow-0003").setValue(180);
      ds.property("ADBE Drop Shadow-0004").setValue(24);
      ds.property("ADBE Drop Shadow-0005").setValue(64);
      ds.property("ADBE Drop Shadow-0006").setValue(1);
      opacityTimes(sh, PARENT_OP);
      var cut = rr(main, prefix + " · shadow cutout", ctl); addFill(cut, ["Box"], WHITE); sizePos(cut, sizeExpr, posExpr);
      setMatteInv(sh, cut);
      var bl = rr(main, prefix + " · glass blur", ctl); addFill(bl, ["Box"], WHITE); sizePos(bl, sizeExpr, posExpr);
      bl.adjustmentLayer = true;
      bl.Effects.addProperty("ADBE Gaussian Blur 2");
      bl.effect("Gaussian Blur").property("ADBE Gaussian Blur 2-0001").setValue(48);
      try { bl.effect("Gaussian Blur").property("ADBE Gaussian Blur 2-0003").setValue(1); } catch (e) {}
      opacityTimes(bl, PARENT_OP);
      var fl = rr(main, prefix + " · glass fill", ctl); addFill(fl, ["Box"], WHITE); sizePos(fl, sizeExpr, posExpr);
      fl.transform.opacity.setValue(GLASS); opacityTimes(fl, PARENT_OP);
      var inset = sizeExpr.replace(/;\s*$/, "") + " - [2, 2];";
      var eb = rr(main, prefix + " · edge base", ctl); addStroke(eb, ["Box"], WHITE, 2); sizePos(eb, inset, posExpr);
      eb.transform.opacity.setValue(14); opacityTimes(eb, PARENT_OP);
      var ea = rr(main, prefix + " · edge highlight top", ctl); addStroke(ea, ["Box"], WHITE, 2); sizePos(ea, inset, posExpr);
      wipe(ea, 335, 52, 260); opacityTimes(ea, PARENT_OP);
      var eh = rr(main, prefix + " · edge highlight bottom", ctl); addStroke(eh, ["Box"], WHITE, 2); sizePos(eh, inset, posExpr);
      wipe(eh, 155, 62, 220); eh.transform.opacity.setValue(85); opacityTimes(eh, PARENT_OP);
    }
    function ctlNull(name, at) {
      var n = main.layers.addNull(DUR); n.name = name; n.transform.anchorPoint.setValue([0, 0]);
      enterExit(n, at, OUT, [0, 0], 24, 8);
      return n;
    }
    // Rise keyframes live on Y; X comes from the live layout
    function riseX(L, at, baseY, xExpr) {
      rise(L, at, 40, 0.65, [0, baseY]);
      L.transform.position.expression = GEOM + "[" + xExpr + ", value[1]];";
    }

    // Bar contents (inner comp; clipped to the bar in main)
    for (var i = 0; i < 3; i++) {
      var at = ATS[i] + 0.1 + (i === 0 ? 0 : 0.15);
      var tx = addText(inner, LABELS[i], LABELS[i], FONT, 32, INK, -15);
      riseX(tx, at + 0.12, CY + 11, "barL + " + PADX + " + off[" + i + "] + 72");
      var ic = shapeLayer(inner, LABELS[i] + " · icon");
      iconFromData(ic, ICON_DATA[GLYPHS[i]], INK, 56 / 24 * 100, 1.3);
      keys(addSlider(ic, "Draw"), [[at + 0.08, 0], [at + 1.08, 100]]);
      riseX(ic, at + 0.04, CY, "barL + " + PADX + " + off[" + i + "] + 28");
      if (i > 0) {
        var dv = shapeLayer(inner, "Divider " + i);
        addGroup(dv, [], "Box"); addRect(dv, ["Box"], "Box path", [1, 52], [0, 0], 0); addFill(dv, ["Box"], INK);
        dv.transform.position.expression = GEOM + "[barL + " + PADX + " + off[" + i + "] - " + (GAP / 2) + ", " + CY + "];";
        dv.transform.opacity.expression = GEOM + "10 * k" + i + ";";
      }
    }

    // Bar card
    var barCtl = ctlNull("Bar card", IN);
    glassStack("Bar", barCtl, "[barW, " + H + "];", "[barL + barW / 2, " + CY + "];");
    var cont = main.layers.add(inner); cont.name = "Bar contents"; cont.parent = barCtl;
    cont.transform.position.setValue([960, 540]);
    cont.transform.opacity.expression = "thisComp.layer(\"Bar card\").transform.opacity";
    var matte = rr(main, "Bar matte", barCtl); addFill(matte, ["Box"], WHITE);
    sizePos(matte, "[barW, " + H + "];", "[barL + barW / 2, " + CY + "];");
    setMatte(cont, matte);

    // Dashed link (draws right from the bar)
    var ln = shapeLayer(main, "Dashed link");
    addGroup(ln, [], "Line");
    addPath(ln, ["Line"], "Line path", [[0, 0], [LINK, 0]]);
    var tr = vectors(ln, ["Line"]).addProperty("ADBE Vector Filter - Trim");
    keys(tr.property("ADBE Vector Trim End"), [[S_AT + 0.1, 0], [S_AT + 0.55, 100]]);
    var st = vectors(ln, ["Line"]).addProperty("ADBE Vector Graphic - Stroke");
    st.property("ADBE Vector Stroke Color").setValue(rgba(WHITE));
    st.property("ADBE Vector Stroke Width").setValue(4);
    var dsh = st.property("ADBE Vector Stroke Dashes");
    dsh.addProperty("ADBE Vector Stroke Dash 1").setValue(10);
    dsh.addProperty("ADBE Vector Stroke Gap 1").setValue(8);
    ln.transform.position.expression = GEOM + "[barL + barW, " + CY + "];";
    keys(ln.transform.opacity, [[OUT, 100], [OUT + 0.25, 0]]);
    addDropShadow(ln, 56, 2, 4);

    // Seamless box
    var sCtl = ctlNull("Seamless card", BOX_AT);
    var BOXL = "barL + barW + " + LINK;
    glassStack("Seamless", sCtl, "[boxW, " + H + "];", "[" + BOXL + " + boxW / 2, " + CY + "];");

    var lg = main.layers.add(logo); lg.name = "Seamless logo";
    roundedMask(lg, logo.width, logo.height, logo.width * 0.28);
    var sc = 56 / logo.width * 100; lg.transform.scale.setValue([sc, sc]);
    lg.parent = sCtl; riseX(lg, BOX_AT + 0.04, CY, BOXL + " + " + PADX + " + 28"); opacityTimes(lg, PARENT_OP);

    var sl = addText(main, "Seamless AI", "Seamless AI", FONT, 32, INK, -15);
    sl.parent = sCtl; riseX(sl, BOX_AT + 0.1, CY + 11, BOXL + " + " + PADX + " + 72"); opacityTimes(sl, PARENT_OP);

    var BADGE_X = BOXL + " + " + PADX + " + 72 + tw(CM, \"Seamless AI\") + 16 + 22.4";
    var bd = shapeLayer(main, "Check badge");
    addGroup(bd, [], "Disc");
    vectors(bd, ["Disc"]).addProperty("ADBE Vector Shape - Ellipse").property("ADBE Vector Ellipse Size").setValue([40.9, 40.9]);
    addStroke(bd, ["Disc"], WHITE, 3.9);
    addFill(bd, ["Disc"], GREEN);
    addDropShadow(bd, 41, 6, 16);
    bd.parent = sCtl; riseX(bd, BOX_AT + 0.16, CY, BADGE_X); opacityTimes(bd, PARENT_OP);

    var ck = shapeLayer(main, "Check tick");
    iconFromData(ck, ICON_DATA.check, WHITE, 25.8 / 24 * 100, 3.2);
    keys(addSlider(ck, "Draw"), [[BOX_AT + 0.22, 0], [BOX_AT + 1.02, 100]]);
    ck.parent = bd; ck.transform.position.setValue([0, 0]);
    ck.transform.opacity.expression = "parent.transform.opacity";

    addMarkers(main, [[ATS[0], "US team"], [ATS[1], "obscure companies"], [ATS[2], "renewal date"], [ATS[3], "good choice"]]);
    return main;
  }
