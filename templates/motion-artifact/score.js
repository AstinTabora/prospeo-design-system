kit.score(function (S, T) {
  S.tempo(120, { t0: 0 });
  // Foley only: these graphics sit under a voiceover.
  S.fx('pop', T.record + 0.9, { vel: 50 });
  S.fx('click', T.record + 2.0, { vel: 72 });
  S.fx('pop', T.record + 2.55, { vel: 58 });
  S.fx('pop', T.record + 3.15, { vel: 58 });
  for (let i = 0; i < 6; i++) S.fx('tick', T.list + 0.55 + 0.1 * i, { vel: 34 });
  S.fx('click', T.list + 2.45, { vel: 72 });
  for (let i = 0; i < 6; i++) S.fx('pop', T.list + 2.75 + 0.18 * i, { vel: 44 + i * 3 });
  const w = [0, 1, 2, 3].map(j => 0.55 + j * 0.17).concat([0, 1, 2, 3, 4].map(j => 1.7 + j * 0.17));
  w.forEach(x => S.fx('tick', T.headline + x, { vel: 30 }));
  S.fx('ding', T.headline + 2.85, { vel: 56 });
  S.fx('pop', T.chain + 0.15, { vel: 48 });
  S.fx('whoosh', T.chain + 0.75, { dur: 0.5, vel: 30 });
  S.fx('pop', T.chain + 1.1, { vel: 52 });
  S.fx('click', T.chain + 1.75, { vel: 70 });
  S.fx('whoosh', T.chain + 1.95, { dur: 0.5, vel: 30 });
  S.fx('chime', T.chain + 2.45, { vel: 60 });
  // Tool sprawl
  const TS = T.sprawl;
  S.fx('pop', TS + 0.15, { vel: 46 });
  S.fx('whoosh', TS + 2.6, { dur: 0.5, vel: 28 });
  S.fx('pop', TS + 2.85, { vel: 48 });
  S.fx('roll', TS + 4.25, { dur: 1.1, vel: 46 });
  S.fx('roll', TS + 12.79, { dur: 1.1, vel: 36 });
  S.fx('roll', TS + 13.11, { dur: 1.1, vel: 36 });
  S.fx('whoosh', TS + 5.95, { dur: 0.6, vel: 28 });
  S.fx('whoosh', TS + 6.95, { dur: 0.6, vel: 28 });
  S.fx('pop', TS + 7.8, { vel: 40 });
  S.fx('whoosh', TS + 8.6, { dur: 0.4, vel: 26 });
  // field badges one at a time: Company ✓, Email ✓, then First name ✗, Phone ✗
  ['pop', 'pop', 'thud', 'thud'].forEach((fx, k) => S.fx(fx, TS + 9.2 + k * 0.45, { vel: 48 }));
  S.fx('pop', TS + 12.5, { vel: 44 }); S.fx('pop', TS + 12.58, { vel: 44 }); S.fx('pop', TS + 12.9, { vel: 48 });
  [16.4, 17.3, 18.3].forEach(x => S.fx('tick', TS + x, { vel: 40 }));
  // Filters, list, export (lower third)
  [0.1, 1.0, 1.9].forEach(x => S.fx('pop', T.filters + x, { vel: 46 }));
  [0.85, 1.75].forEach(x => S.fx('tick', T.filters + x, { vel: 34 }));
  // Price per contact (lower third, then floating): pops as figures land, a roll under each count, a thud on the price hit
  ['pricelt', 'pricefloat'].forEach(id => {
    S.fx('pop', T[id] + 0.1, { vel: 44 });
    [0.3, 1.6, 2.9].forEach((x, i) => S.fx('roll', T[id] + x + 0.05, { dur: i === 2 ? 0.8 : 0.85, vel: 32 }));
    S.fx('thud', T[id] + (id === 'pricefloat' ? 3.9 : 3.75), { vel: 58 });
    if (id === 'pricefloat') { S.fx('whoosh', T[id] + 0.2, { dur: 1.0, vel: 24 }); S.fx('whoosh', T[id] + 3.0, { dur: 0.6, vel: 22, into: 1 }); S.fx('roll', T[id] + 2.95, { dur: 1.05, vel: 40 }); }
  });
  // Credits don't roll over (beats shared by all three versions)
  const RT = T.rollover;
  S.fx('pop', RT + 0.1, { vel: 44 });
  [0, 1, 2, 3, 4].forEach(i => S.fx('tick', RT + 0.45 + i * 0.22, { vel: 32 }));
  S.fx('thud', RT + 5.9, { vel: 52 });
  S.fx('whoosh', RT + 6.0, { dur: 0.7, vel: 26 });
  S.fx('thud', RT + 9.0, { vel: 56 });
  // Commit to a full year: a pop as it lands, soft ticks through the twelve months, a click as it locks in
  const CT = T.commit;
  S.fx('pop', CT + 0.1, { vel: 44 });
  for (let i = 0; i < 12; i++) S.fx('tick', CT + 0.6 + i * 0.07, { vel: 24 });
  S.fx('pop', CT + 1.5, { vel: 40 });
  S.fx('click', CT + 1.95, { vel: 62 });
  // Bounced email, credit back: pop in, a thud on the bounce, a ding as the credit comes back
  const BT = T.bounce;
  S.fx('pop', BT + 0.1, { vel: 44 });
  S.fx('thud', BT + 0.95, { vel: 50 });
  S.fx('ding', BT + 1.95, { vel: 52 });
  // No sequencing, no dialer: pop in, a thud as each feature is crossed out
  const NT = T.nofeat;
  S.fx('pop', NT + 0.1, { vel: 44 });
  [0.6, 2.0].forEach(x => S.fx('thud', NT + x + 0.05, { vel: 50 }));
  // After UpLead gives you a contact → can't email or call: a soft pop for the opening line, a pop as the icons come in, a thud on each crossing
  const CC = T.nocall;
  S.fx('pop', CC + 0.1, { vel: 36 });
  S.fx('pop', CC + 3.1, { vel: 42 });
  [3.7, 4.2].forEach(x => S.fx('thud', CC + x + 0.05, { vel: 48 }));
  // +14 conversations: pop in, a roll under the count, a pop for each "same"
  const VT = T.convos;
  S.fx('pop', VT + 0.1, { vel: 42 });
  S.fx('roll', VT + 2.4, { dur: 0.9, vel: 36 });
  S.fx('ding', VT + 3.3, { vel: 46 });
  [4.0, 4.9].forEach(x => S.fx('pop', VT + x, { vel: 40 }));
  // Just a lead finder: soft pop for the title, a tick for each tool box
  const FT = T.finder;
  S.fx('pop', FT + 0.1, { vel: 38 });
  [1.88, 1.95, 2.02].forEach(x => S.fx('tick', FT + x, { vel: 34 }));
  // Typewriter box: a soft pop for the box, a light key tick per character (34 at 20 a second)
  S.fx('pop', T.type + 0.1, { vel: 34 });
  for (let i = 0; i < 34; i++) S.fx('tick', T.type + 0.5 + i / 20, { vel: 16 });
  S.master({ gain: -6, fadeOut: 0.6 });
});