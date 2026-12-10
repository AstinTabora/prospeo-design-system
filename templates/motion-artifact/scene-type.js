// Typewriter text in a black glass box (no dialogue). Edit TW_TEXT (use \n for a line break): the box is sized to the full text from the start,
// and the text types into it left to right; the box never moves while typing.
const TW_TEXT = 'Find verified contacts in seconds.';
// Beats: 0.1 box in (already at full size, empty) · 0.5 typing starts at TW_CPS characters a second · 4.6 out
const TW = { IN: 0.1, START: 0.5, OUT: 4.6 }, TW_CPS = 20;
kit.scene('type', {
  init(kit) {
    const P = window.PX;
    // an invisible copy of the full line sizes the box; the typed characters sit on top of it, left-aligned
    const F = 'font-size:56px;font-weight:500;letter-spacing:-0.02em;line-height:1.2;white-space:pre';
    kit.stage.append(kit.h('<div class="ground"><div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center">' +
      P.glass('tw-box', 'position:relative;min-height:120px;box-sizing:border-box;border-radius:32px;padding:26px 48px;display:flex;align-items:center;color:var(--ground)',
        '<span style="position:relative;display:block">' +
          '<span class="tw-full" style="display:block;visibility:hidden;' + F + '"></span>' +
          '<span class="tw-txt" style="position:absolute;left:0;top:0;' + F + '"></span></span>', true) + '</div></div>'));
    kit.stage.querySelector('.tw-full').textContent = TW_TEXT;
    this.box = kit.stage.querySelector('.tw-box').style;
    this.txt = kit.stage.querySelector('.tw-txt');
  },
  render(t) {
    const P = window.PX;
    P.enter(this.box, t, TW.IN, TW.OUT);
    // typewriter: a fixed rate, one character at a time, into the already-sized box
    const n = Math.max(0, Math.min(TW_TEXT.length, Math.floor((t - TW.START) * TW_CPS)));
    this.txt.textContent = TW_TEXT.slice(0, n);
  },
});
