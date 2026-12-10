  // ── Price per contact (fullscreen): wall of mini contacts → "$99" in the gap → "$0.58" (slot reels), one contact stays — build ──
  var CARDS = [{"x": 140, "y": 50, "dx": 0, "r": 0, "at": 1.047, "out": 3.025, "nm": "Maya Chen", "co": "Northfield", "disc": "#DAEAFF", "sil": "#98C3F6"}, {"x": 406, "y": 50, "dx": 0, "r": 0, "at": 0.964, "out": 3.075, "nm": "Ethan Reid", "co": "Tidewell", "disc": "#FFEECE", "sil": "#F6C47E"}, {"x": 672, "y": 50, "dx": 0, "r": 0, "at": 0.908, "out": 3.123, "nm": "Nina Ruiz", "co": "Northfield", "disc": "#DCF5E4", "sil": "#8FD6AC"}, {"x": 938, "y": 50, "dx": 0, "r": 0, "at": 0.879, "out": 3.111, "nm": "Leo Shah", "co": "Tidewell", "disc": "#FCF4AA", "sil": "#E3CF4F"}, {"x": 1204, "y": 50, "dx": 0, "r": 0, "at": 0.884, "out": 2.968, "nm": "Zoe Nair", "co": "Northfield", "disc": "#F6E4FB", "sil": "#D3A9EC"}, {"x": 1470, "y": 50, "dx": 0, "r": 0, "at": 0.991, "out": 2.952, "nm": "Jonas Berg", "co": "Tidewell", "disc": "#DAEAFF", "sil": "#98C3F6"}, {"x": 1736, "y": 50, "dx": 0, "r": 0, "at": 1.078, "out": 3.32, "nm": "Ava Rossi", "co": "Northfield", "disc": "#FFEECE", "sil": "#F6C47E"}, {"x": 184, "y": 148, "dx": 0, "r": 1, "at": 1.014, "out": 3.193, "nm": "Mateo Hayes", "co": "Quayside", "disc": "#F6E4FB", "sil": "#D3A9EC"}, {"x": 450, "y": 148, "dx": 0, "r": 1, "at": 0.876, "out": 2.978, "nm": "Elena Silva", "co": "Ashgrove", "disc": "#DAEAFF", "sil": "#98C3F6"}, {"x": 716, "y": 148, "dx": 0, "r": 1, "at": 0.832, "out": 3.372, "nm": "Noah Chen", "co": "Quayside", "disc": "#FFEECE", "sil": "#F6C47E"}, {"x": 982, "y": 148, "dx": 0, "r": 1, "at": 0.79, "out": 3.087, "nm": "Aisha Reid", "co": "Ashgrove", "disc": "#DCF5E4", "sil": "#8FD6AC"}, {"x": 1248, "y": 148, "dx": 0, "r": 1, "at": 0.799, "out": 3.0, "nm": "Kai Ruiz", "co": "Quayside", "disc": "#FCF4AA", "sil": "#E3CF4F"}, {"x": 1514, "y": 148, "dx": 0, "r": 1, "at": 0.842, "out": 2.993, "nm": "Priya Shah", "co": "Ashgrove", "disc": "#F6E4FB", "sil": "#D3A9EC"}, {"x": 1780, "y": 148, "dx": 0, "r": 1, "at": 0.927, "out": 3.257, "nm": "Owen Nair", "co": "Quayside", "disc": "#DAEAFF", "sil": "#98C3F6"}, {"x": 140, "y": 246, "dx": 0, "r": 2, "at": 0.858, "out": 3.124, "nm": "Grace Costa", "co": "Fernhill", "disc": "#FCF4AA", "sil": "#E3CF4F"}, {"x": 406, "y": 246, "dx": 0, "r": 2, "at": 0.718, "out": 3.107, "nm": "Liam Brooks", "co": "Veltra", "disc": "#F6E4FB", "sil": "#D3A9EC"}, {"x": 672, "y": 246, "dx": 0, "r": 2, "at": 0.678, "out": 3.106, "nm": "Chloe Hayes", "co": "Fernhill", "disc": "#DAEAFF", "sil": "#98C3F6"}, {"x": 938, "y": 246, "dx": 0, "r": 2, "at": 0.668, "out": 3.322, "nm": "Omar Silva", "co": "Veltra", "disc": "#FFEECE", "sil": "#F6C47E"}, {"x": 1204, "y": 246, "dx": 0, "r": 2, "at": 0.666, "out": 3.114, "nm": "Sofia Chen", "co": "Fernhill", "disc": "#DCF5E4", "sil": "#8FD6AC"}, {"x": 1470, "y": 246, "dx": 0, "r": 2, "at": 0.78, "out": 3.216, "nm": "Ravi Reid", "co": "Veltra", "disc": "#FCF4AA", "sil": "#E3CF4F"}, {"x": 1736, "y": 246, "dx": 0, "r": 2, "at": 0.903, "out": 2.991, "nm": "Maya Ruiz", "co": "Fernhill", "disc": "#F6E4FB", "sil": "#D3A9EC"}, {"x": 184, "y": 344, "dx": 0, "r": 3, "at": 0.739, "out": 3.34, "nm": "Ethan Novak", "co": "Bluepeak", "disc": "#DCF5E4", "sil": "#8FD6AC"}, {"x": 450, "y": 344, "dx": 0, "r": 3, "at": 0.618, "out": 2.968, "nm": "Nina Walsh", "co": "Harborlane", "disc": "#FCF4AA", "sil": "#E3CF4F"}, {"x": 716, "y": 344, "dx": 0, "r": 3, "at": 0.557, "out": 3.165, "nm": "Leo Costa", "co": "Bluepeak", "disc": "#F6E4FB", "sil": "#D3A9EC"}, {"x": 982, "y": 344, "dx": 0, "r": 3, "at": 0.449, "out": 3.032, "nm": "Zoe Brooks", "co": "Harborlane", "disc": "#DAEAFF", "sil": "#98C3F6"}, {"x": 1248, "y": 344, "dx": 0, "r": 3, "at": 0.556, "out": 3.062, "nm": "Jonas Hayes", "co": "Bluepeak", "disc": "#FFEECE", "sil": "#F6C47E"}, {"x": 1514, "y": 344, "dx": 0, "r": 3, "at": 0.636, "out": 3.269, "nm": "Ava Silva", "co": "Harborlane", "disc": "#DCF5E4", "sil": "#8FD6AC"}, {"x": 1780, "y": 344, "dx": 0, "r": 3, "at": 0.825, "out": 3.007, "nm": "Mateo Chen", "co": "Bluepeak", "disc": "#FCF4AA", "sil": "#E3CF4F"}, {"x": 140, "y": 442, "dx": -362, "r": 4, "at": 0.794, "out": 3.226, "nm": "Elena Moreau", "co": "Lumen & Co", "disc": "#FFEECE", "sil": "#F6C47E"}, {"x": 406, "y": 442, "dx": -362, "r": 4, "at": 0.595, "out": 3.177, "nm": "Noah Kim", "co": "Kestrel", "disc": "#DCF5E4", "sil": "#8FD6AC"}, {"x": 672, "y": 442, "dx": -362, "r": 4, "at": 0.408, "out": 3.39, "nm": "Aisha Novak", "co": "Lumen & Co", "disc": "#FCF4AA", "sil": "#E3CF4F"}, {"x": 938, "y": 442, "dx": -362, "r": 4, "at": 0.305, "out": 3.402, "nm": "Kai Walsh", "co": "Kestrel", "disc": "#F6E4FB", "sil": "#D3A9EC"}, {"x": 1204, "y": 442, "dx": 110, "r": 4, "at": 0.397, "out": 3.385, "nm": "Priya Costa", "co": "Lumen & Co", "disc": "#DAEAFF", "sil": "#98C3F6"}, {"x": 1470, "y": 442, "dx": 110, "r": 4, "at": 0.546, "out": 3.344, "nm": "Owen Brooks", "co": "Kestrel", "disc": "#FFEECE", "sil": "#F6C47E"}, {"x": 1736, "y": 442, "dx": 110, "r": 4, "at": 0.781, "out": 3.143, "nm": "Grace Hayes", "co": "Lumen & Co", "disc": "#DCF5E4", "sil": "#8FD6AC"}, {"x": 184, "y": 540, "dx": -230, "r": 5, "at": 0.715, "out": 3.172, "nm": "Liam Khan", "co": "Coppermill", "disc": "#DAEAFF", "sil": "#98C3F6"}, {"x": 450, "y": 540, "dx": -230, "r": 5, "at": 0.592, "out": 3.081, "nm": "Chloe Park", "co": "Brightway", "disc": "#FFEECE", "sil": "#F6C47E"}, {"x": 716, "y": 540, "dx": -230, "r": 5, "at": 0.364, "out": 3.047, "nm": "Omar Moreau", "co": "Coppermill", "disc": "#DCF5E4", "sil": "#8FD6AC"}, {"x": 982, "y": 540, "dx": 452, "r": 5, "at": 0.208, "out": 3.394, "nm": "Sofia Kim", "co": "Brightway", "disc": "#FCF4AA", "sil": "#E3CF4F"}, {"x": 1248, "y": 540, "dx": 452, "r": 5, "at": 0.451, "out": 3.203, "nm": "Ravi Novak", "co": "Coppermill", "disc": "#F6E4FB", "sil": "#D3A9EC"}, {"x": 1514, "y": 540, "dx": 452, "r": 5, "at": 0.56, "out": 2.976, "nm": "Maya Walsh", "co": "Brightway", "disc": "#DAEAFF", "sil": "#98C3F6"}, {"x": 1780, "y": 540, "dx": 452, "r": 5, "at": 0.699, "out": 3.163, "nm": "Ethan Costa", "co": "Coppermill", "disc": "#FFEECE", "sil": "#F6C47E"}, {"x": 140, "y": 638, "dx": -332, "r": 6, "at": 0.776, "out": 3.172, "nm": "Nina Lopez", "co": "Tidewell", "disc": "#F6E4FB", "sil": "#D3A9EC"}, {"x": 406, "y": 638, "dx": -332, "r": 6, "at": 0.607, "out": 3.062, "nm": "Leo Farah", "co": "Northfield", "disc": "#DAEAFF", "sil": "#98C3F6"}, {"x": 672, "y": 638, "dx": -332, "r": 6, "at": 0.41, "out": 3.449, "nm": "Zoe Khan", "co": "Tidewell", "disc": "#FFEECE", "sil": "#F6C47E"}, {"x": 938, "y": 638, "dx": -332, "r": 6, "at": 0.362, "out": 3.038, "nm": "Jonas Park", "co": "Northfield", "disc": "#DCF5E4", "sil": "#8FD6AC"}, {"x": 1204, "y": 638, "dx": 140, "r": 6, "at": 0.44, "out": 3.156, "nm": "Ava Moreau", "co": "Tidewell", "disc": "#FCF4AA", "sil": "#E3CF4F"}, {"x": 1470, "y": 638, "dx": 140, "r": 6, "at": 0.565, "out": 3.288, "nm": "Mateo Kim", "co": "Northfield", "disc": "#F6E4FB", "sil": "#D3A9EC"}, {"x": 1736, "y": 638, "dx": 140, "r": 6, "at": 0.777, "out": 3.244, "nm": "Elena Novak", "co": "Tidewell", "disc": "#DAEAFF", "sil": "#98C3F6"}, {"x": 184, "y": 736, "dx": 0, "r": 7, "at": 0.837, "out": 3.185, "nm": "Noah Rossi", "co": "Ashgrove", "disc": "#FCF4AA", "sil": "#E3CF4F"}, {"x": 450, "y": 736, "dx": 0, "r": 7, "at": 0.67, "out": 3.38, "nm": "Aisha Ito", "co": "Quayside", "disc": "#F6E4FB", "sil": "#D3A9EC"}, {"x": 716, "y": 736, "dx": 0, "r": 7, "at": 0.498, "out": 3.011, "nm": "Kai Lopez", "co": "Ashgrove", "disc": "#DAEAFF", "sil": "#98C3F6"}, {"x": 982, "y": 736, "dx": 0, "r": 7, "at": 0.492, "out": 3.29, "nm": "Priya Farah", "co": "Quayside", "disc": "#FFEECE", "sil": "#F6C47E"}, {"x": 1248, "y": 736, "dx": 0, "r": 7, "at": 0.521, "out": 3.369, "nm": "Owen Khan", "co": "Ashgrove", "disc": "#DCF5E4", "sil": "#8FD6AC"}, {"x": 1514, "y": 736, "dx": 0, "r": 7, "at": 0.705, "out": 3.396, "nm": "Grace Park", "co": "Quayside", "disc": "#FCF4AA", "sil": "#E3CF4F"}, {"x": 1780, "y": 736, "dx": 0, "r": 7, "at": 0.806, "out": 3.069, "nm": "Liam Moreau", "co": "Ashgrove", "disc": "#F6E4FB", "sil": "#D3A9EC"}, {"x": 140, "y": 834, "dx": 0, "r": 8, "at": 0.892, "out": 3.276, "nm": "Chloe Nair", "co": "Veltra", "disc": "#DCF5E4", "sil": "#8FD6AC"}, {"x": 406, "y": 834, "dx": 0, "r": 8, "at": 0.72, "out": 3.217, "nm": "Omar Berg", "co": "Fernhill", "disc": "#FCF4AA", "sil": "#E3CF4F"}, {"x": 672, "y": 834, "dx": 0, "r": 8, "at": 0.63, "out": 3.113, "nm": "Sofia Rossi", "co": "Veltra", "disc": "#F6E4FB", "sil": "#D3A9EC"}, {"x": 938, "y": 834, "dx": 0, "r": 8, "at": 0.645, "out": 3.042, "nm": "Ravi Ito", "co": "Fernhill", "disc": "#DAEAFF", "sil": "#98C3F6"}, {"x": 1204, "y": 834, "dx": 0, "r": 8, "at": 0.66, "out": 3.097, "nm": "Maya Lopez", "co": "Veltra", "disc": "#FFEECE", "sil": "#F6C47E"}, {"x": 1470, "y": 834, "dx": 0, "r": 8, "at": 0.796, "out": 3.329, "nm": "Ethan Farah", "co": "Fernhill", "disc": "#DCF5E4", "sil": "#8FD6AC"}, {"x": 1736, "y": 834, "dx": 0, "r": 8, "at": 0.821, "out": 3.239, "nm": "Nina Khan", "co": "Veltra", "disc": "#FCF4AA", "sil": "#E3CF4F"}, {"x": 184, "y": 932, "dx": 0, "r": 9, "at": 0.899, "out": 3.239, "nm": "Leo Ruiz", "co": "Harborlane", "disc": "#FFEECE", "sil": "#F6C47E"}, {"x": 450, "y": 932, "dx": 0, "r": 9, "at": 0.864, "out": 3.137, "nm": "Zoe Shah", "co": "Bluepeak", "disc": "#DCF5E4", "sil": "#8FD6AC"}, {"x": 716, "y": 932, "dx": 0, "r": 9, "at": 0.825, "out": 3.169, "nm": "Jonas Nair", "co": "Harborlane", "disc": "#FCF4AA", "sil": "#E3CF4F"}, {"x": 982, "y": 932, "dx": 0, "r": 9, "at": 0.7, "out": 3.25, "nm": "Ava Berg", "co": "Bluepeak", "disc": "#F6E4FB", "sil": "#D3A9EC"}, {"x": 1248, "y": 932, "dx": 0, "r": 9, "at": 0.76, "out": 3.089, "nm": "Mateo Rossi", "co": "Harborlane", "disc": "#DAEAFF", "sil": "#98C3F6"}, {"x": 1514, "y": 932, "dx": 0, "r": 9, "at": 0.912, "out": 3.092, "nm": "Elena Ito", "co": "Bluepeak", "disc": "#FFEECE", "sil": "#F6C47E"}, {"x": 1780, "y": 932, "dx": 0, "r": 9, "at": 0.955, "out": 3.079, "nm": "Noah Lopez", "co": "Harborlane", "disc": "#DCF5E4", "sil": "#8FD6AC"}, {"x": 140, "y": 1030, "dx": 0, "r": 10, "at": 1.101, "out": 3.258, "nm": "Aisha Chen", "co": "Kestrel", "disc": "#DAEAFF", "sil": "#98C3F6"}, {"x": 406, "y": 1030, "dx": 0, "r": 10, "at": 0.992, "out": 3.003, "nm": "Kai Reid", "co": "Lumen & Co", "disc": "#FFEECE", "sil": "#F6C47E"}, {"x": 672, "y": 1030, "dx": 0, "r": 10, "at": 0.981, "out": 3.225, "nm": "Priya Ruiz", "co": "Kestrel", "disc": "#DCF5E4", "sil": "#8FD6AC"}, {"x": 938, "y": 1030, "dx": 0, "r": 10, "at": 0.912, "out": 3.237, "nm": "Owen Shah", "co": "Lumen & Co", "disc": "#FCF4AA", "sil": "#E3CF4F"}, {"x": 1204, "y": 1030, "dx": 0, "r": 10, "at": 0.871, "out": 3.341, "nm": "Grace Nair", "co": "Kestrel", "disc": "#F6E4FB", "sil": "#D3A9EC"}, {"x": 1470, "y": 1030, "dx": 0, "r": 10, "at": 0.926, "out": 3.015, "nm": "Liam Berg", "co": "Lumen & Co", "disc": "#DAEAFF", "sil": "#98C3F6"}, {"x": 1736, "y": 1030, "dx": 0, "r": 10, "at": 1.079, "out": 3.405, "nm": "Chloe Rossi", "co": "Kestrel", "disc": "#FFEECE", "sil": "#F6C47E"}];
  function addEllipseAt(L, path, name, size, pos) {
    var e = vectors(L, path).addProperty("ADBE Vector Shape - Ellipse"); e.name = name;
    e.property("ADBE Vector Ellipse Size").setValue(size);
    e.property("ADBE Vector Ellipse Position").setValue(pos);
  }
  function shadow(L, op255, dist, soft) {
    L.Effects.addProperty("ADBE Drop Shadow");
    var d = L.effect("Drop Shadow");
    d.property("ADBE Drop Shadow-0001").setValue([0, 0, 0, 1]);
    d.property("ADBE Drop Shadow-0002").setValue(op255);
    d.property("ADBE Drop Shadow-0003").setValue(180);
    d.property("ADBE Drop Shadow-0004").setValue(dist);
    d.property("ADBE Drop Shadow-0005").setValue(soft);
  }

  function build(folder) {
    var FPS = 60, DUR = 7;
    var IN = 0.1, PRICE = 1.6, EACH = 2.9, OUT = 6.6, KEEP = 37, KEEP_AT = [640, 540];
    var INK = "#0F0F10", T3 = "#5D6265", WHITE = "#FFFFFF", RED = "#FF0000";
    var F_MED = "GeneralSans-Medium", F_REG = "GeneralSans-Regular", F_SEMI = "GeneralSans-Semibold";
    var main = app.project.items.addComp("Price per contact (Fullscreen)", 1920, 1080, 1, DUR, FPS); main.parentFolder = folder;

    // ── Mini contact card: one shape layer (card, edge, avatar) + name and company text, parented to it ──
    function miniCard(i) {
      var C = CARDS[i], n = i + 1, keep = i === KEEP;
      var L = shapeLayer(main, "Contact " + n + " · " + C.nm);
      // shape-layer contents render top-down: avatar first, card last
      addGroup(L, [], "Avatar head"); addEllipseAt(L, ["Avatar head"], "Head path", [15.77, 15.77], [-84, -4.4]); addFill(L, ["Avatar head"], C.sil);
      addGroup(L, [], "Avatar body"); addEllipseAt(L, ["Avatar body"], "Body path", [32.27, 30.07], [-84, 24.75]); addEllipseAt(L, ["Avatar body"], "Clip path", [44, 44], [-84, 0]);
      try { vectors(L, ["Avatar body"]).addProperty("ADBE Vector Filter - Merge").property("ADBE Vector Merge Type").setValue(4); } catch (eM) {}
      addFill(L, ["Avatar body"], C.sil);
      addGroup(L, [], "Avatar disc"); addEllipseAt(L, ["Avatar disc"], "Disc path", [44, 44], [-84, 0]); addFill(L, ["Avatar disc"], C.disc);
      addGroup(L, [], "Edge"); addRect(L, ["Edge"], "Edge path", [246.5, 82.5], [0, 0], 19.25); addStroke(L, ["Edge"], WHITE, 1.5);
      vectors(L, ["Edge"]).property("ADBE Vector Graphic - Stroke").property("ADBE Vector Stroke Opacity").setValue(60);
      addGroup(L, [], "Card"); addRect(L, ["Card"], "Card path", [248, 84], [0, 0], 20); addFill(L, ["Card"], WHITE);
      vectors(L, ["Card"]).property("ADBE Vector Graphic - Fill").property("ADBE Vector Fill Opacity").setValue(86);
      shadow(L, 46, 10, 28);
      var nm = addText(main, "Contact " + n + " · name", C.nm, F_MED, 22, INK, -10); nm.parent = L; nm.transform.position.setValue([-48, -3]); linkOpacityToParent(nm);
      var co = addText(main, "Contact " + n + " · company", C.co, F_MED, 16, T3, 0); co.parent = L; co.transform.position.setValue([-48, 20]); linkOpacityToParent(co);
      // motion: rise in (ripple from the centre) → part to make room for the price → clear (or, for the keeper, glide beside the price and grow)
      var x = C.x, y = C.y, x2 = x + C.dx, P0 = PRICE - 0.1 + Math.abs(C.r - 5) * 0.03;
      var pk = [[C.at, [x, y + 24]], [C.at + 0.4, [x, y]]], ok = [[C.at, 0], [C.at + 0.4, 100]];
      if (C.dx !== 0) { pk.push([P0, [x, y]]); pk.push([P0 + 0.7, [x2, y]]); }
      if (keep) {
        pk.push([EACH + 0.1, [x2, y]]); pk.push([EACH + 0.9, KEEP_AT]); pk.push([OUT, KEEP_AT]); pk.push([OUT + 0.25, [KEEP_AT[0], KEEP_AT[1] + 8]]);
        ok.push([OUT, 100]); ok.push([OUT + 0.25, 0]);
        keys(L.transform.scale, [[EACH + 0.1, [100, 100]], [EACH + 0.9, [150, 150]]]);
      } else {
        pk.push([C.out, [x2, y]]); pk.push([C.out + 0.25, [x2, y + 8]]);
        ok.push([C.out, 100]); ok.push([C.out + 0.25, 0]);
      }
      keys(L.transform.position, pk);
      keys(L.transform.opacity, ok);
      return L;
    }
    for (var i = 0; i < CARDS.length; i++) if (i !== KEEP) miniCard(i);
    miniCard(KEEP); // built last so it sits above the rest

    // ── Price (text only, white with a soft shadow; "$" red). The "Price" null carries the entrance, the shift right and the exit ──
    var pr = main.layers.addNull(DUR); pr.name = "Price"; pr.transform.anchorPoint.setValue([0, 0]);
    keys(pr.transform.position, [[PRICE, [960, 564]], [PRICE + 0.4, [960, 540]], [EACH + 0.1, [960, 540]], [EACH + 0.9, [1180, 540]], [OUT, [1180, 540]], [OUT + 0.25, [1180, 548]]]);
    keys(pr.transform.opacity, [[PRICE, 0], [PRICE + 0.4, 100], [OUT, 100], [OUT + 0.25, 0]]);
    function grp(name, posK, opK) {
      var G = main.layers.addNull(DUR); G.name = name; G.transform.anchorPoint.setValue([0, 0]);
      G.parent = pr; keys(G.transform.position, posK); keys(G.transform.opacity, opK); opacityTimes(G, "parent.transform.opacity");
      return G;
    }
    function ptxt(name, parent, str, font, size, color, tracking, x, y, op) {
      var L = addText(main, name, str, font, size, color, tracking, ParagraphJustification.CENTER_JUSTIFY);
      L.parent = parent; L.transform.position.setValue([x, y]);
      L.transform.opacity.setValue(op || 100); opacityTimes(L, "parent.transform.opacity");
      if (size > 100) shadow(L, 89, 4, 24); else shadow(L, 89, 2, 12);
      return L;
    }
    var g99 = grp("Price · $99", [[EACH, [0, 0]], [EACH + 0.45, [0, -30]]], [[EACH, 100], [EACH + 0.45, 0]]);
    ptxt("$99", g99, "$99", F_REG, 200, WHITE, -30, 0, 61);
    ptxt("for 170 contacts", g99, "for 170 contacts", F_SEMI, 32, WHITE, 0, 0, 117, 85);
    var g58 = grp("Price · $0.58", [[EACH, [0, 30]], [EACH + 0.45, [0, 0]]], [[EACH, 0], [EACH + 0.45, 100]]);
    ptxt("$ (red)", g58, "$", F_REG, 200, RED, 0, -174.8, 61);
    ptxt(".", g58, ".", F_REG, 200, WHITE, 0, 0.3, 61);
    ptxt("per contact", g58, "per contact", F_SEMI, 32, WHITE, 0, 0, 117, 85);
    // "0", "5", "8": slot reels. Each is a column of digits (fixed 220px leading) seen through one shared window matte; they land left to right.
    var win = shapeLayer(main, "$0.58 · reel window");
    addGroup(win, [], "Box"); addRect(win, ["Box"], "Box path", [353.6, 220], [0, 0], 0); addFill(win, ["Box"], WHITE);
    win.parent = g58; win.transform.position.setValue([54.3, -16]);
    var DIG = [0, 5, 8], RX = [-68.5, 69.11, 177.11];
    for (var r = 0; r < 3; r++) {
      var d = DIG[r], s = "";
      for (var k = 0; k < 10; k++) s += ((d + 1 + k * 3) % 10) + "\r";
      s += d;
      var L = ptxt("$0.58 · reel " + (r + 1), g58, s, F_REG, 200, WHITE, 0, RX[r], 61);
      var tdp = L.property("ADBE Text Properties").property("ADBE Text Document"), td = tdp.value;
      try { td.autoLeading = false; td.leading = 220; tdp.setValue(td); } catch (eL) {}
      L.transform.position.expression = "var p = Math.min(1, Math.max(0, (time - " + (EACH + 0.05).toFixed(2) + ") / " + (0.75 + 0.15 * r).toFixed(2) + "));\nvar k = 1 - Math.pow(1 - p, 3);\n[value[0], value[1] - k * 2200];";
      setMatte(L, win);
    }
    addMarkers(main, [[IN, "170 contacts"], [PRICE, "for $99"], [EACH, "58 cents each"]]);
    return main;
  }
