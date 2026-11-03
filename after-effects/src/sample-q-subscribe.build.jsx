  // ── Sample Q · YouTube subscribe (Lower third) — build ──
  function build(folder) {
    var FPS = 60, DUR = 5;
    var W = 760, H = 200, LEFT = 96, TOP = 1080 - 90 - H;
    var CX = LEFT + W / 2, CY = TOP + H / 2;
    var T_IN = 0.2, T_OUT = 4.6;
    var T_MOVE = 1.0, T_ARRIVE = 1.8, T_CLICK = 2.05, T_FLIP = 2.13;
    var INK = "#0F0F10", T3 = "#5D6265", RED = "#FF0000", CHIP = "#F2F2F3", WHITE = "#FFFFFF";
    var FONT = "GeneralSans-Medium";
    var BTN_W0 = 212, BTN_W1 = 290;
    var CARD_OP = "thisComp.layer(\"Card\").transform.opacity";

    var main = app.project.items.addComp("Sample Q – YouTube subscribe", 1920, 1080, 1, DUR, FPS); main.parentFolder = folder;

    // Card
    var card = shapeLayer(main, "Card");
    addGroup(card, [], "Card");
    addRect(card, ["Card"], "Card path", [W, H], [0, 0], 32);
    addFill(card, ["Card"], WHITE);
    enterExit(card, T_IN, T_OUT, [CX, CY], 24, 8);
    addDropShadow(card, 41, 24, 64);

    // Avatar (embedded logo, circle-masked)
    var logo = embeddedFootage("prospeo-logo.png", LOGO_B64);
    logo.parentFolder = folder;
    var av = main.layers.add(logo); av.name = "Avatar";
    ellipseMask(av, logo.width / 2, logo.height / 2, logo.width / 2);
    var s = 112 / logo.width * 100; av.transform.scale.setValue([s, s]);
    av.parent = card;
    rise(av, T_IN + 0.06, 56, 0.65, [-W / 2 + 44 + 56, 0]);
    opacityTimes(av, CARD_OP);

    // Name + handle
    var nameX = -W / 2 + 44 + 112 + 28;
    var nm = addText(main, "Prospeo", "Prospeo", FONT, 48, INK, -20);
    nm.parent = card; rise(nm, T_IN + 0.14, 56, 0.65, [nameX, -4]); opacityTimes(nm, CARD_OP);
    var hd = addText(main, "@Prospeo", "@Prospeo", FONT, 30, T3, 0);
    hd.parent = card; rise(hd, T_IN + 0.14, 56, 0.65, [nameX, 40]); opacityTimes(hd, CARD_OP);

    // Button (right-anchored; widens on flip)
    var btn = shapeLayer(main, "Button");
    addGroup(btn, [], "Button");
    addRect(btn, ["Button"], "Button path", [BTN_W0, 84], [-BTN_W0 / 2, 0], 42);
    addFill(btn, ["Button"], RED);
    var bfill = vectors(btn, ["Button"]).property("ADBE Vector Graphic - Fill").property("ADBE Vector Fill Color");
    keys(bfill, [[T_FLIP, rgba(RED)], [T_FLIP + 0.35, rgba(CHIP)]]);
    keys(rectProp(btn, ["Button"], "Button path", "ADBE Vector Rect Size"), [[T_FLIP, [BTN_W0, 84]], [T_FLIP + 0.45, [BTN_W1, 84]]]);
    rectProp(btn, ["Button"], "Button path", "ADBE Vector Rect Position").expression = "var s = content(\"Button\").content(\"Button path\").size; [-s[0] / 2, 0];";
    btn.parent = card;
    rise(btn, T_IN + 0.22, 56, 0.65, [W / 2 - 44, 0]);
    opacityTimes(btn, CARD_OP);
    keys(btn.transform.scale, [[T_CLICK, [100, 100]], [T_CLICK + 0.08, [92, 92]], [T_CLICK + 0.1, [92, 92]], [T_CLICK + 0.4, [100, 100]]]);
    btn.Effects.addProperty("ADBE Drop Shadow");
    var bs = btn.effect("Drop Shadow");
    bs.property("ADBE Drop Shadow-0001").setValue([1, 0, 0, 1]);
    keys(bs.property("ADBE Drop Shadow-0002"), [[T_FLIP, 64], [T_FLIP + 0.35, 0]]);
    bs.property("ADBE Drop Shadow-0003").setValue(180);
    bs.property("ADBE Drop Shadow-0004").setValue(8);
    bs.property("ADBE Drop Shadow-0005").setValue(20);
    var BTN_W = "thisComp.layer(\"Button\").content(\"Button\").content(\"Button path\").size[0]";

    var sub = addText(main, "Subscribe", "Subscribe", FONT, 32, WHITE, -10, ParagraphJustification.CENTER_JUSTIFY);
    sub.parent = btn;
    keys(sub.transform.position, [[T_FLIP, [0, 11]], [T_FLIP + 0.35, [0, 1]]]);
    sub.transform.position.expression = "[-(" + BTN_W + ") / 2, value[1]];";
    keys(sub.transform.opacity, [[T_FLIP, 100], [T_FLIP + 0.35, 0]]);
    opacityTimes(sub, "parent.transform.opacity");

    var subd = addText(main, "Subscribed", "Subscribed", FONT, 32, INK, -10);
    subd.parent = btn;
    keys(subd.transform.position, [[T_FLIP, [0, 21]], [T_FLIP + 0.35, [0, 11]]]);
    subd.transform.position.expression =
      "// Bell + label stay centred in the widening button\nvar w = " + BTN_W + ";\nvar tw = sourceRectAtTime(time, false).width;\nvar gw = 38 + 10 + tw;\n[-w / 2 - gw / 2 + 48, value[1]];";
    keys(subd.transform.opacity, [[T_FLIP, 0], [T_FLIP + 0.35, 100]]);
    opacityTimes(subd, "parent.transform.opacity");

    var bell = shapeLayer(main, "Bell");
    ICONS.bell(bell, INK, 129.8);
    keys(addSlider(bell, "Draw"), [[T_FLIP + 0.1, 0], [T_FLIP + 0.9, 100]]);
    bell.parent = subd; bell.transform.position.setValue([-10 - 19, -11]);
    bell.transform.opacity.expression = "parent.transform.opacity";

    // Click ring
    var BX = CX + W / 2 - 44 - BTN_W0 / 2;
    var ring = shapeLayer(main, "Click ring");
    addGroup(ring, [], "Ring");
    var el = vectors(ring, ["Ring"]).addProperty("ADBE Vector Shape - Ellipse"); el.name = "Ring path";
    keys(vectors(ring, ["Ring"]).property("Ring path").property("ADBE Vector Ellipse Size"), [[T_CLICK, [0, 0]], [T_CLICK + 0.6, [140, 140]]]);
    addStroke(ring, ["Ring"], RED, 3);
    ring.transform.position.setValue([BX, CY]);
    keys(ring.transform.opacity, [[T_CLICK, 60], [T_CLICK + 0.6, 0]]);

    // Cursor
    var cur = shapeLayer(main, "Cursor");
    addGroup(cur, [], "Arrow");
    groupXform(cur, ["Arrow"]).property("ADBE Vector Scale").setValue([216.7, 216.7]);
    addPath(cur, ["Arrow"], "Arrow path", [[4.5, 2.5], [4.5, 18.7], [8.8, 14.6], [11.8, 21.2], [14.4, 20], [11.4, 13.5], [17.4, 13.5]], null, null, true);
    addStroke(cur, ["Arrow"], WHITE, 1.4);
    addFill(cur, ["Arrow"], INK);
    cur.transform.anchorPoint.setValue([6, 4]);
    var tx = BX + 10, ty = CY + 6;
    keys(cur.transform.position, [[T_MOVE, [BX + 220, CY + 260]], [T_ARRIVE, [tx, ty]], [T_FLIP + 0.5, [tx, ty]], [T_FLIP + 1.2, [tx + 70, ty + 60]]]);
    keys(cur.transform.opacity, [[T_MOVE, 0], [T_MOVE + 0.25, 100], [T_OUT - 0.4, 100], [T_OUT - 0.15, 0]]);
    keys(cur.transform.scale, [[T_CLICK, [100, 100]], [T_CLICK + 0.08, [88, 88]], [T_CLICK + 0.1, [88, 88]], [T_CLICK + 0.4, [100, 100]]]);
    cur.Effects.addProperty("ADBE Drop Shadow");
    var cs = cur.effect("Drop Shadow");
    cs.property("ADBE Drop Shadow-0002").setValue(71);
    cs.property("ADBE Drop Shadow-0003").setValue(180);
    cs.property("ADBE Drop Shadow-0004").setValue(4);
    cs.property("ADBE Drop Shadow-0005").setValue(8);

    addMarkers(main, [[T_MOVE, "cursor in"], [T_CLICK, "click"], [T_FLIP, "subscribed"]]);
    return main;
  }
