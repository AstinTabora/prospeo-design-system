  // ── Sample Z · Buy or skip (floating pair: white glass BUY left, black glass SKIP right) — build ──
  function setMatteInv(layer, matte) {
    try { if (layer.setTrackMatte) layer.setTrackMatte(matte, TrackMatteType.ALPHA_INVERTED); else layer.trackMatteType = TrackMatteType.ALPHA_INVERTED; }
    catch (e) { layer.trackMatteType = TrackMatteType.ALPHA_INVERTED; }
    matte.enabled = false;
  }

  function build(folder) {
    var FPS = 60, DUR = 4.6;
    var W = 260, H = 140, TOP = 470, R = 36;
    var T_OUT = 4;
    var INK = "#0F0F10", WHITE = "#FFFFFF", BLACK = "#000000";
    var FONT = "GeneralSans-Medium";
    var GLASS_WHITE = 54; // white glass fill opacity % (Tweaks value)
    var GLASS_BLACK = 25;          // black glass fill opacity %
    var main = app.project.items.addComp("Sample Z – Buy or skip", 1920, 1080, 1, DUR, FPS); main.parentFolder = folder;

    function rr(name, parent, size, round) {
      var L = shapeLayer(main, name);
      addGroup(L, [], "Box");
      addRect(L, ["Box"], "Box path", size, [W / 2, H / 2], round);
      L.parent = parent; L.transform.position.setValue([0, 0]);
      return L;
    }
    var PARENT_OP = "parent.transform.opacity";
    var SIZE = "[" + W + ", " + H + "];", POS = "[" + (W / 2) + ", " + (H / 2) + "];";

    function card(label, x, at, text, dark) {
      var ink = dark ? WHITE : INK;
      var ctl = main.layers.addNull(DUR); ctl.name = label + " · card";
      ctl.transform.anchorPoint.setValue([0, 0]);
      enterExit(ctl, at, T_OUT, [x, TOP], 24, 8);

      var sh = rr(label + " · shadow", ctl, [W, H], R); addFill(sh, ["Box"], WHITE);
      sh.Effects.addProperty("ADBE Drop Shadow");
      var ds = sh.effect("Drop Shadow");
      ds.property("ADBE Drop Shadow-0001").setValue([0, 0, 0, 1]);
      ds.property("ADBE Drop Shadow-0002").setValue(46);
      ds.property("ADBE Drop Shadow-0003").setValue(180);
      ds.property("ADBE Drop Shadow-0004").setValue(24);
      ds.property("ADBE Drop Shadow-0005").setValue(64);
      ds.property("ADBE Drop Shadow-0006").setValue(1);
      opacityTimes(sh, PARENT_OP);
      var cut = rr(label + " · shadow cutout", ctl, [W, H], R); addFill(cut, ["Box"], WHITE);
      setMatteInv(sh, cut);

      var bl = rr(label + " · glass blur", ctl, [W, H], R); addFill(bl, ["Box"], WHITE);
      bl.adjustmentLayer = true;
      bl.Effects.addProperty("ADBE Gaussian Blur 2");
      bl.effect("Gaussian Blur").property("ADBE Gaussian Blur 2-0001").setValue(48);
      try { bl.effect("Gaussian Blur").property("ADBE Gaussian Blur 2-0003").setValue(1); } catch (e) {}
      opacityTimes(bl, PARENT_OP);

      // Glass fill — change this layer's Opacity to retune the glass
      var fl = rr(label + (dark ? " · black glass fill" : " · white glass fill"), ctl, [W, H], R); addFill(fl, ["Box"], dark ? BLACK : WHITE);
      fl.transform.opacity.setValue(dark ? GLASS_BLACK : GLASS_WHITE); opacityTimes(fl, PARENT_OP);

      var eb = rr(label + " · edge base", ctl, [W - 2, H - 2], R - 1); addStroke(eb, ["Box"], WHITE, 2);
      eb.transform.opacity.setValue(14); opacityTimes(eb, PARENT_OP);
      glassEdgeShine(main, label + " · edge shine top-left", ctl, R, "", SIZE, POS, true, 100, 2.5);
      glassEdgeShine(main, label + " · edge shine bottom-right", ctl, R, "", SIZE, POS, false, 85, 2.5);

      var tx = addText(main, label + " · label", text, FONT, 56, ink, -20, ParagraphJustification.CENTER_JUSTIFY);
      tx.parent = ctl;
      rise(tx, at + 0.08, 56, 0.65, [W / 2, H / 2 + 20]);
      opacityTimes(tx, PARENT_OP);
    }

    card("Buy", 96, 0 + 0.1, "BUY", false);
    card("Skip", 1920 - 96 - W, 0.8 + 0.1, "SKIP", true);

    addMarkers(main, [[0, "buy"], [0.8, "skip"]]);
    return main;
  }
