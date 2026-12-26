/* Shapes for the sunset scenes, worked out in code so every building and leaf is our own drawing. */
const r1 = (n: number) => Math.round(n * 10) / 10;

/** Same seed, same city: the build never changes a drawing by itself. */
const random = (seed: number) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

interface City { seed: number; base: number; w: [number, number]; h: [number, number]; from?: number; to?: number; lit?: number }

/** A row of buildings as one path, and its lit windows as another. */
export function city({ seed, base, w, h, from = -40, to = 1640, lit = 0.3 }: City) {
  const rnd = random(seed);
  const between = ([a, b]: [number, number]) => a + rnd() * (b - a);
  let walls = `M${from} ${base}`;
  let windows = '';
  for (let x = from; x < to;) {
    const bw = Math.round(between(w));
    const top = Math.round(base - between(h));
    const kind = rnd();
    if (kind < 0.2) walls += `V${top + 16}h${Math.round(bw * 0.2)}v-16h${Math.round(bw * 0.6)}v16h${bw - Math.round(bw * 0.2) - Math.round(bw * 0.6)}`;
    else if (kind < 0.32) walls += `V${top}h${Math.round(bw / 2) - 1}v-26h2v26h${bw - Math.round(bw / 2) - 1}`;
    else walls += `V${top}h${bw}`;
    for (let wy = top + 24; wy < base - 16; wy += 20) {
      for (let wx = x + 9; wx < x + bw - 12; wx += 16) if (rnd() < lit) windows += `M${wx} ${wy}h7v9h-7z`;
    }
    x += bw;
  }
  return { walls: `${walls}V${base}z`, windows };
}

/** A palm with its foot at 0,0 and its crown about 300 units up. Every leaf is a rib with thin blades hanging off it. */
export function palm(seed: number, lean: number) {
  const rnd = random(seed);
  const cx = lean;
  const cy = -300;
  let d = `M-9 0Q${r1(lean * 0.15 - 6)} -160 ${cx - 4} ${cy}L${cx + 5} ${cy}Q${r1(lean * 0.15 + 9)} -160 10 0z`;
  const leaves = 11;
  for (let i = 0; i < leaves; i++) {
    const a = Math.PI * (1.12 - (1.24 * i) / (leaves - 1)) + (rnd() - 0.5) * 0.16;
    const len = 118 + rnd() * 34;
    const ex = cx + Math.cos(a) * len;
    const ey = cy - Math.sin(a) * len * 0.62 + 46;
    const mx = cx + Math.cos(a) * len * 0.5;
    const my = cy - Math.sin(a) * len * 0.8 - 26;
    d += `M${cx} ${cy - 3}Q${r1(mx)} ${r1(my - 2)} ${r1(ex)} ${r1(ey)}Q${r1(mx)} ${r1(my + 5)} ${cx} ${cy + 4}z`;
    for (let k = 1; k <= 9; k++) {
      const t = k / 9.5;
      const px = (1 - t) ** 2 * cx + 2 * (1 - t) * t * mx + t * t * ex;
      const py = (1 - t) ** 2 * cy + 2 * (1 - t) * t * my + t * t * ey;
      const blade = 46 * Math.sin(Math.PI * (0.18 + t * 0.72));
      const side = Math.cos(a) >= 0 ? 1 : -1;
      d += `M${r1(px - 4)} ${r1(py)}L${r1(px + side * blade * 0.5)} ${r1(py + blade)}L${r1(px + 4)} ${r1(py)}z`;
    }
  }
  return d;
}

/** A pointed arch, for the windows of the Mushaf and mosque scenes. */
export const arch = (cx: number, half: number, top: number, bottom: number) => {
  const spring = top + half * 1.25;
  return `M${cx - half} ${bottom}V${spring}C${cx - half} ${spring - half * 0.75} ${cx - half * 0.35} ${top + half * 0.35} ${cx} ${top}C${cx + half * 0.35} ${top + half * 0.35} ${cx + half} ${spring - half * 0.75} ${cx + half} ${spring}V${bottom}z`;
};
