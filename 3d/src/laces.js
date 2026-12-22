// The Dunk export has one straight lace followed by six crossing pairs.
// Move a whole cross-section at a time so each textile strip keeps its width.
export function laceClearance(p) {
  const ring = 10, start = 310, rings = 46, strands = 12;
  if (p.length !== 3 * (start + strands * rings * ring)) return;
  const ease = t => t * t * (3 - 2 * t);
  const liftMM = [0, 0, 2.8, 2, 0, 0, 2, 1.8, 0, 0, 2, 2.25, 0];
  for (let id = 1; id <= strands; id++) {
    if (!liftMM[id] && id !== 12) continue;
    for (let r = 0; r < rings; r++) {
      const i = start + ((id - 1) * rings + r) * ring;
      let z = 0;
      for (let j = i; j < i + ring; j++) z += p[3 * j + 2];
      const edge = (Math.abs(z * 1000 / ring) - 9) / 9;
      let blend = 1 - ease(Math.max(0, Math.min(1, edge)));
      let spread = 0;
      if (id >= 11) {
        // Separate the especially narrow X at the collar, tapering to the eyelets.
        blend = ease(Math.max(0, Math.min(1, (r - 14) / 10, (45 - r) / 6)));
        spread = 2.5 * blend * Math.max(-1, Math.min(1, (32 - r) / 6));
      }
      const h = liftMM[id] * blend;
      const dx = (h * .38 + spread) / 1000, dy = (h - spread * .35) / 1000;
      for (let j = i; j < i + ring; j++) {
        p[3 * j] += dx;
        p[3 * j + 1] += dy;
      }
    }
  }
}
