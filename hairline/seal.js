/**
 * Seal: a 20-litre can held upside down over a dispenser crown. Bring the
 * pointer to the dispenser and the can lowers onto the probe; seated, the
 * probe lifts the can's internal valve, so the cap is the bright edge. Away,
 * the can rises and the valve closes again: nothing spills while it is turned
 * over. The slider is how high the can waits above the crown, in units.
 *
 * Continuous input on one spring; the hit test unprojects onto the ground,
 * which never moves.
 */
const {
  Cam, clamp, facing, fit, hull, open, poly, proj, ringAt, rrect, run, prism, rings,
  spring, stepS, disposer, mk, solid, put, pointer, reflect, register,
} = HL;

const BW = 30, BH = 60, CR = 16, CH = 6, HOLE = 11.5, PR = 2.6, PT = 76;
const NR = 7.2, NH = 11, SH = 9, R = 24, LEN = 60, SEAT = BH + CH + 0.6;

/** A circle of radius r round the axis, as a ring. */
const ring = (r) => rrect(-r, -r, r, r, r, 14);

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let gap = value;

  // fitted with the can at its highest wait, so the far end stays in frame
  const C = Cam(45, 0.5, 1.42);
  const top = SEAT + 34 + 2 + NH + SH + LEN;
  fit(C, [[-BW, -BW, 0], [BW, BW, 0], [-R, -R, top], [R, R, top], [BW, -BW, 0], [-BW, BW, 0]], 200, 166);
  const P = proj(C), front = facing(C);

  const g = mk("g", {}, svg);
  const [bo, bi] = rings(-BW, -BW, BW, BW, 9, 1.6);
  reflect(svg, g, P, front, bo, 0, 14);

  // the dispenser: body, its tap on the near face, the crown, the hole, the probe
  put(solid(g), prism(P, front, bo, bi, 0, BH));
  const onFace = (q) => q.map((p) => P(BW, p.u, p.v));
  mk("path", { d: poly(onFace(rrect(-6, 30, 6, 40, 3, 5))), class: "nf" }, g);
  mk("path", { d: poly(onFace(rrect(-2.2, 24, 2.2, 31, 1.4, 4))), class: "nf lo" }, g);
  put(solid(g), prism(P, front, ring(CR), ring(CR - 1.4), BH, BH + CH));
  mk("path", { d: poly(ringAt(P, ring(HOLE), BH + CH)), class: "lo" }, g);
  const probe = solid(g);
  put(probe, prism(P, front, ring(PR), ring(PR - 0.8), BH + CH, PT));
  probe.sil.classList.add("hi");

  // the can, upside down: cap, neck, shoulder, body with two ribs and its base
  const can = mk("g", {}, g);
  const cap = mk("path", { class: "sil" }, can), capCr = mk("path", { class: "nf lo" }, can);
  const neck = solid(can), shoulder = mk("path", { class: "sil" }, can), body = solid(can);
  const ribs = mk("path", { class: "nf lo" }, can);

  let drawn = -1;
  function draw(z) {
    const zr = Math.round(z * 100) / 100;
    if (zr === drawn) return;
    drawn = zr;
    const c = prism(P, front, ring(NR + 0.8), ring(NR - 0.6), zr, zr + 2.2);
    cap.setAttribute("d", c.sil); capCr.setAttribute("d", c.crease);
    const z1 = zr + 2.2, z2 = z1 + NH, z3 = z2 + SH, z4 = z3 + LEN;
    put(neck, prism(P, front, ring(NR), ring(NR - 1), z1, z2));
    shoulder.setAttribute("d", poly(hull(ringAt(P, ring(NR), z2).concat(ringAt(P, ring(R), z3)))));
    put(body, prism(P, front, ring(R), ring(R - 2), z3, z4));
    const near = run(ring(R), front);
    ribs.setAttribute("d", [z3 + 24, z3 + 50].map((h) => open(ringAt(P, near, h))).join(""));
  }

  // how far the can has come down: 0 waiting, 1 seated on the probe
  const s = spring(0);
  const zOf = () => SEAT + gap * (1 - clamp(s.x, 0, 1.04));
  draw(zOf());

  let state = "";
  function mark(t) {
    const next = t > 0.98 ? "open" : t > 0 ? "lower" : "rest";
    if (next === state) return;
    state = next;
    probe.sil.classList.toggle("hi", next === "rest");
    cap.classList.toggle("hi", next === "open");
    neck.sil.classList.toggle("hi", next === "lower");
    read.textContent = next === "open" ? "valve open" : next === "lower" ? "lowering" : "rest";
  }
  mark(0);

  const B = register(stage, (dt) => { const m = stepS(s, dt); draw(zOf()); return m; });
  bag.add(B.unregister);

  // the crown's resting place on screen never moves, so the reach is measured from it
  const crown = P(0, 0, BH + CH);
  /** Screen distance from the crown, full within 46, nothing past 150. */
  function reach(p) {
    const d = Math.hypot(p[0] - crown[0], (p[1] - crown[1]) * 1.4);
    return d < 46 ? 1 : d > 150 ? 0 : clamp(1 - (d - 46) / 104, 0, 1);
  }

  bag.add(pointer(stage, {
    move: (p) => { const t = reach(p); s.t = t; mark(t); B.wake(); },
    leave: () => { s.t = 0; mark(0); B.wake(); },
  }));
  bag.add(() => svg.replaceChildren());

  return { set: (v) => { gap = v; drawn = -1; draw(zOf()); }, destroy: bag.dispose };
}

hairline({
  name: "seal",
  means: "A water can lowers onto the dispenser as you come near; seated, the probe opens its valve, and lifted, it seals.",
  rules: [1, 3, 5, 8],
  range: [14, 24, 34],
  tour: [[200, 300], [120, 250], [200, 250], null],
  mount,
});
