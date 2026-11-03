  // ── Sample R · Obscure industries / Small companies — build ──
  var ICON_DATA = {"factory":[[{"v":[[-9.5,8.5],[9.5,8.5]],"i":[[0,0],[0,0]],"o":[[0,0],[0,0]],"c":false}],[{"v":[[-8,8.5],[-8,-1],[-3,2.2],[-3,-1],[2,2.2],[2,-7.5],[7.5,-7.5],[7.5,8.5]],"i":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],"c":false}],[{"v":[[-4.5,5.5],[-2.5,5.5]],"i":[[0,0],[0,0]],"o":[[0,0],[0,0]],"c":false},{"v":[[0,5.5],[2,5.5]],"i":[[0,0],[0,0]],"o":[[0,0],[0,0]],"c":false}]],"store":[[{"v":[[-8,-2.5],[-6.5,-7.5],[6.5,-7.5],[8,-2.5]],"i":[[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0]],"c":false}],[{"v":[[-8,-2.5],[-5.335,0.007],[-2.67,-2.5],[0,0.17],[2.67,-2.5],[5.335,0.007],[8,-2.5]],"i":[[0,0],[-1.411,0],[-0.086,1.409],[-1.475,0],[0,1.475],[-1.411,0],[-0.086,1.409]],"o":[[0.086,1.409],[1.411,0],[0,1.475],[1.475,0],[0.086,1.409],[1.411,0],[0,0]],"c":false}],[{"v":[[-6.5,0],[-6.5,8.5],[6.5,8.5],[6.5,0]],"i":[[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0]],"c":false}],[{"v":[[-2,8.5],[-2,3.5],[2,3.5],[2,8.5]],"i":[[0,0],[0,0],[0,0],[0,0]],"o":[[0,0],[0,0],[0,0],[0,0]],"c":false}]]};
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
    var FPS = 60, DUR = 5.6;
    var W = 460, H = 340, TOP = 330, R = 40;
    var T_OUT = 1.6 + 3.4;
    var INK = "#0F0F10", WHITE = "#FFFFFF";
    var FONT = "GeneralSans-Medium";
    var GLASS = 54; // card fill opacity % (Tweaks value)
    var ICON_PX = 151, ICON_SCALE = ICON_PX / 24 * 100;

    var main = app.project.items.addComp("Sample R – Obscure industries + Small companies", 1920, 1080, 1, DUR, FPS); main.parentFolder = folder;

    function rr(comp, name, parent, size, round) {
      var L = shapeLayer(comp, name);
      addGroup(L, [], "Box");
      addRect(L, ["Box"], "Box path", size, [W / 2, H / 2], round);
      L.parent = parent; L.transform.position.setValue([0, 0]);
      return L;
    }
    function strokeOnly(L, color, width) { addStroke(L, ["Box"], color, width); }
    function wipe(L, angle, completion, feather) {
      L.Effects.addProperty("ADBE Linear Wipe");
      var fx = L.effect("Linear Wipe");
      fx.property("ADBE Linear Wipe-0001").setValue(completion);
      fx.property("ADBE Linear Wipe-0002").setValue(angle);
      fx.property("ADBE Linear Wipe-0003").setValue(feather);
    }
    var PARENT_OP = "parent.transform.opacity";

    function card(label, x, at, glyph, labelText) {
      var ctl = main.layers.addNull(DUR); ctl.name = label + " · card";
      ctl.transform.anchorPoint.setValue([0, 0]);
      enterExit(ctl, at, T_OUT, [x, TOP], 24, 8);

      // Shadow (outside the card only, like CSS box-shadow)
      var sh = rr(main, label + " · shadow", ctl, [W, H], R); addFill(sh, ["Box"], WHITE);
      sh.Effects.addProperty("ADBE Drop Shadow");
      var ds = sh.effect("Drop Shadow");
      ds.property("ADBE Drop Shadow-0001").setValue([0, 0, 0, 1]);
      ds.property("ADBE Drop Shadow-0002").setValue(46);
      ds.property("ADBE Drop Shadow-0003").setValue(180);
      ds.property("ADBE Drop Shadow-0004").setValue(24);
      ds.property("ADBE Drop Shadow-0005").setValue(64);
      ds.property("ADBE Drop Shadow-0006").setValue(1);
      opacityTimes(sh, PARENT_OP);
      var cut = rr(main, label + " · shadow cutout", ctl, [W, H], R); addFill(cut, ["Box"], WHITE);
      setMatteInv(sh, cut);

      // Glass blur: adjustment layer shaped like the card (blurs footage below when imported into a comp)
      var bl = rr(main, label + " · glass blur", ctl, [W, H], R); addFill(bl, ["Box"], WHITE);
      bl.adjustmentLayer = true;
      bl.Effects.addProperty("ADBE Gaussian Blur 2");
      bl.effect("Gaussian Blur").property("ADBE Gaussian Blur 2-0001").setValue(48);
      try { bl.effect("Gaussian Blur").property("ADBE Gaussian Blur 2-0003").setValue(1); } catch (e) {}
      opacityTimes(bl, PARENT_OP);

      // Glass fill — change this layer's Opacity to retune the glass
      var fl = rr(main, label + " · glass fill", ctl, [W, H], R); addFill(fl, ["Box"], WHITE);
      fl.transform.opacity.setValue(GLASS); opacityTimes(fl, PARENT_OP);

      // Thin white gradient edge: faint base ring + two feathered highlights (top-left, bottom-right)
      var eb = rr(main, label + " · edge base", ctl, [W - 2, H - 2], R - 1); strokeOnly(eb, WHITE, 2);
      eb.transform.opacity.setValue(14); opacityTimes(eb, PARENT_OP);
      var ea = rr(main, label + " · edge highlight top", ctl, [W - 2, H - 2], R - 1); strokeOnly(ea, WHITE, 2);
      wipe(ea, 335, 52, 260); opacityTimes(ea, PARENT_OP);
      var eh = rr(main, label + " · edge highlight bottom", ctl, [W - 2, H - 2], R - 1); strokeOnly(eh, WHITE, 2);
      wipe(eh, 155, 62, 220); eh.transform.opacity.setValue(85); opacityTimes(eh, PARENT_OP);

      // Icon (draws on)
      var ic = shapeLayer(main, label + " · icon");
      iconFromData(ic, ICON_DATA[glyph], INK, ICON_SCALE, 1.1);
      keys(addSlider(ic, "Draw"), [[at + 0.1, 0], [at + 1.3, 100]]);
      ic.parent = ctl;
      rise(ic, at + 0.06, 56, 0.65, [W / 2, 135.8]);
      opacityTimes(ic, PARENT_OP);

      // Label
      var tx = addText(main, label + " · label", labelText, FONT, 44, INK, -20, ParagraphJustification.CENTER_JUSTIFY);
      tx.parent = ctl;
      rise(tx, at + 0.16, 56, 0.65, [W / 2, 287]);
      opacityTimes(tx, PARENT_OP);
    }

    card("Left", 96, 0 + 0.1, "factory", "Obscure industries");
    card("Right", 1920 - 96 - W, 1.6 + 0.1, "store", "Small companies");

    addMarkers(main, [[0, "obscure industries"], [1.6, "small companies"]]);
    return main;
  }
