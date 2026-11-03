  // ── Sample P · Forever — build ──
  function build(folder) {
    var FPS = 60, DUR = 5.6;
    var W = 704, H = 295, SMALL = 300, RIGHT = 1824, TOP = 300;
    var T_IN = 0.2, T_OUT = 5.2, T_CREDITS = 0.6, T_JUST = 2.1, T_FOREVER = 2.75;
    var T_COUNT_END = T_CREDITS + 0.8, T_EXPAND = T_COUNT_END + 0.1, T_MONTH = T_EXPAND + 0.3;
    var INK = "#0F0F10", GREY = "#A3A8AB", T3 = "#5D6265", RED = "#FF0000", HAIR = "#F2F2F3", CHIP = "#F3F3F3", WHITE = "#FFFFFF";
    var FONT = "GeneralSans-Medium";

    var main = app.project.items.addComp("Sample P – Forever", 1920, 1080, 1, DUR, FPS); main.parentFolder = folder;
    var inner = app.project.items.addComp("Sample P – Card contents", W, H, 1, DUR, FPS); inner.parentFolder = folder;

    // Card contents (laid out from the card's left edge)
    var num = addText(inner, "50", "50", FONT, 160, INK, -30);
    keys(addSlider(num, "Count"), [[T_CREDITS, 0], [T_COUNT_END, 50]]);
    num.property("ADBE Text Properties").property("ADBE Text Document").expression = "\"\" + Math.round(effect(\"Count\")(\"Slider\"));";
    addFillFx(num, INK, RED, T_FOREVER, T_FOREVER + 0.4);
    rise(num, T_IN + 0.06, 56, 0.65, [48, 180]);

    var credits = addText(inner, "Credits", "Credits", FONT, 36, T3, 0);
    rise(credits, T_CREDITS + 0.1, 56, 0.65, [54, 242]);

    var div = shapeLayer(inner, "Divider");
    addGroup(div, [], "Divider");
    addRect(div, ["Divider"], "Divider path", [2, 207], [0, 0], 0);
    addFill(div, ["Divider"], HAIR);
    rise(div, T_IN + 0.12, 56, 0.65, [285, 147.5]);

    function pill(text, y, bg, fg, icon, iconBox, iconScale, at, drawAt, drawDur, withStrike) {
      var t = addText(inner, text, text, FONT, 38, fg, -20);
      var P = shapeLayer(inner, text + " pill");
      addGroup(P, [], "Pill");
      addRect(P, ["Pill"], "Pill path", [300, 88], [150, 0], 44);
      addFill(P, ["Pill"], bg);
      rectProp(P, ["Pill"], "Pill path", "ADBE Vector Rect Size").expression =
        "// Pill hugs its label: retype the text and it resizes\nvar r = thisComp.layer(\"" + text + "\").sourceRectAtTime(time, false);\n[24 + " + iconBox + " + 16 + r.width + 34, 88];";
      rectProp(P, ["Pill"], "Pill path", "ADBE Vector Rect Position").expression = "var s = content(\"Pill\").content(\"Pill path\").size; [s[0] / 2, 0];";
      P.transform.position.setValue([330, y]);
      t.moveBefore(P);
      rise(P, at, 16, 0.65, [330, y]);

      var ic = shapeLayer(inner, text + " icon");
      ICONS[icon](ic, fg, iconScale);
      keys(addSlider(ic, "Draw"), [[drawAt, 0], [drawAt + drawDur, 100]]);
      ic.parent = P; ic.transform.position.setValue([24 + iconBox / 2, 0]); linkOpacityToParent(ic);
      t.parent = P; t.transform.position.setValue([24 + iconBox + 16, 13]); linkOpacityToParent(t);

      if (withStrike) {
        addFillFx(t, fg, GREY, T_JUST, T_JUST + 0.45);
        addFillFx(ic, fg, GREY, T_JUST, T_JUST + 0.45);
        var S = shapeLayer(inner, text + " strike");
        addGroup(S, [], "Strike");
        addRect(S, ["Strike"], "Strike path", [100, 4], [50, 0], 2);
        addFill(S, ["Strike"], RED);
        rectProp(S, ["Strike"], "Strike path", "ADBE Vector Rect Size").expression = "var r = thisComp.layer(\"" + text + "\").sourceRectAtTime(time, false); [r.width + 8, 4];";
        rectProp(S, ["Strike"], "Strike path", "ADBE Vector Rect Position").expression = "var s = content(\"Strike\").content(\"Strike path\").size; [s[0] / 2, 0];";
        S.parent = P; S.transform.position.setValue([24 + iconBox + 16 - 4, 0]); linkOpacityToParent(S);
        keys(S.transform.scale, [[T_JUST, [0, 100]], [T_JUST + 0.45, [100, 100]]]);
      }
    }
    pill("a month", 95.5, CHIP, INK, "calendar", 44, 150.3, T_MONTH, T_MONTH + 0.1, 0.8, true);
    pill("forever", 199.5, RED, WHITE, "infinity", 48, 164, T_FOREVER, T_FOREVER + 0.1, 0.9, false);

    // Main: right-anchored card that widens; contents clipped to it
    var cy = TOP + H / 2;
    var card = shapeLayer(main, "Card");
    addGroup(card, [], "Card");
    addRect(card, ["Card"], "Card path", [SMALL, H], [-SMALL / 2, 0], 32);
    addFill(card, ["Card"], WHITE);
    keys(rectProp(card, ["Card"], "Card path", "ADBE Vector Rect Size"), [[T_EXPAND, [SMALL, H]], [T_EXPAND + 0.6, [W, H]]]);
    rectProp(card, ["Card"], "Card path", "ADBE Vector Rect Position").expression =
      "// Right edge stays put; card grows toward the speaker\nvar s = content(\"Card\").content(\"Card path\").size; [-s[0] / 2, 0];";
    enterExit(card, T_IN, T_OUT, [RIGHT, cy], 24, 8);
    addDropShadow(card, 41, 24, 64);

    var contents = main.layers.add(inner);
    contents.name = "Card contents";
    contents.parent = card;
    contents.transform.anchorPoint.setValue([0, H / 2]);
    contents.transform.position.expression = "var s = thisComp.layer(\"Card\").content(\"Card\").content(\"Card path\").size; [-s[0], 0];";
    contents.transform.opacity.expression = "thisComp.layer(\"Card\").transform.opacity";

    var matte = shapeLayer(main, "Card matte");
    addGroup(matte, [], "Card");
    addRect(matte, ["Card"], "Card path", [SMALL, H], [-SMALL / 2, 0], 32);
    addFill(matte, ["Card"], WHITE);
    rectProp(matte, ["Card"], "Card path", "ADBE Vector Rect Size").expression = "thisComp.layer(\"Card\").content(\"Card\").content(\"Card path\").size";
    rectProp(matte, ["Card"], "Card path", "ADBE Vector Rect Position").expression = "var s = content(\"Card\").content(\"Card path\").size; [-s[0] / 2, 0];";
    matte.parent = card;
    matte.transform.position.setValue([0, 0]);
    setMatte(contents, matte);

    addMarkers(main, [[0.3, "not"], [T_CREDITS, "50 credits"], [1.3, "a month"], [T_JUST, "just"], [T_FOREVER, "forever"]]);
    return main;
  }
