// The story as numbers. A pure function of scroll progress (0 = scene 1, 5 = scene 6), the switch
// (0 = logic only, 1 = logic and screens), how far each data packet has been scrolled, and where this
// viewport puts the two columns in each scene. So it plays backwards and renders any still.

export const SIZE = {
  /** Both phones are 71.9 mm wide. The heights are in DEVICES, in objects.ts. */
  phoneW: 1.84,
  layerW: 2.24,
  layerH: 0.56,
  layerGap: 0.14,
  mergedW: 4.6,
  coreW: 4.7,
  dockCoreW: 3,
  coreH: 0.9,
  coreD: 1.3,
  dockH: 0.6,
  tileW: 1.34,
  tileH: 0.9,
  /** From the bottom of a phone to its first part, then from part to part. Clear of the iPhone's side keys. */
  tileY: 0.845,
  tileStep: 1.075,
  /** Phone centre to platform part centre. */
  tileOff: 1.92,
  nameW: 2.3,
  name: 0.82,
};

/** Distance from the middle to each phone, per scene. Wide screens replace some with measured values. */
export type Columns = [number, number, number, number, number, number];
export const NARROW: Columns = [1.2, 1.2, 1.2, 2.6, 1.05, 1.2];

export interface Input {
  p: number;
  mode: number;
  /** 0 to 1 while scene 4 or 5 holds still: the packet's way. */
  flow4: number;
  flow5: number;
}

export interface Pose {
  colX: number;
  /** Where the docks of scene 4 stand. */
  dockX: number;
  /** 0 = two grey twins, 1 = two halves joined into one layer of gradient glass. Order: network, data, business rules. */
  merge: [number, number, number];
  /** 0 = layers apart, 1 = pressed into the single core. */
  compact: number;
  layerH: number;
  layerGap: number;
  coreW: number;
  /** Underside of the phones, and the face they plug into. */
  phoneY: number;
  seatY: number;
  /** Platform names under the stacks, in the close-up. */
  floorNames: number;
  /** Separate docks and rails of scene 4. */
  dock: number;
  /** Camera, Bluetooth and payments parts plugging in. */
  parts: number;
  /** How far the packet has travelled, and how visible it is. */
  send: number;
  sendShown: number;
  call: number;
  callShown: number;
  /** "library" and "framework" on the docks. */
  tags: number;
  /** Rooms on the screens lit (1) or dim (0): dim while nothing is shared. In scene 4 both light up together. */
  tint: number;
  /** Screens shared too. */
  shared: number;
}

const clamp = (n: number) => Math.min(1, Math.max(0, n));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const ramp = (t: number, from: number, to: number) => {
  const k = clamp((t - from) / (to - from));
  return k * k * (3 - 2 * k);
};

export function poseAt({ p: progress, mode, flow4, flow5 }: Input, cols: Columns): Pose {
  const p = Math.min(5, Math.max(0, progress));
  // t(i) runs from 0 to 1 between scene i + 1 and scene i + 2.
  const t = (i: number) => clamp(p - i);
  const [t1, t2, t3, t4, t5] = [t(0), t(1), t(2), t(3), t(4)];

  const open = ramp(t1, 0.1, 0.55);
  const split = ramp(t1, 0.3, 0.8);
  const close = ramp(t3, 0.36, 0.54);
  const compact = 1 - open + open * close;
  const merge: Pose['merge'] = [
    1 - split + split * ramp(t2, 0.2, 0.95),
    1 - split + split * ramp(t3, 0, 0.28),
    1 - split + split * ramp(t3, 0.1, 0.38),
  ];

  // Columns: apart in scene 2, back for the close-up, out to the docks, in again, then out for scene 6.
  let colX = mix(cols[0], cols[1], split);
  colX = mix(colX, cols[2], ramp(t2, 0, 0.7));
  colX = mix(colX, cols[3], ramp(t3, 0.56, 0.8));
  colX = mix(colX, cols[4], ramp(t4, 0.22, 0.62));
  colX = mix(colX, cols[5], ramp(t5, 0.25, 0.7));

  const dock = ramp(t3, 0.56, 0.8) * (1 - ramp(t4, 0.22, 0.5));
  let coreW = mix(SIZE.coreW, SIZE.mergedW, open * (1 - close));
  // The core keeps clear of the docks where the screen puts them close.
  coreW = mix(coreW, Math.min(SIZE.dockCoreW, 2 * (cols[3] - SIZE.phoneW / 2 - 0.45)), ramp(t3, 0.56, 0.78));
  coreW = mix(coreW, SIZE.coreW, ramp(t4, 0.22, 0.6));
  coreW = mix(coreW, cols[5] * 2 + SIZE.phoneW + 0.4, ramp(t5, 0.25, 0.7));

  const layerH = mix(SIZE.layerH, SIZE.coreH / 3, compact);
  const layerGap = mix(SIZE.layerGap, 0, compact);
  const stack = 3 * layerH + 2 * layerGap;

  // Phones ride the stack, drop onto the docks in scene 4 and plug back into the core for scene 5.
  let seatY = mix(stack, SIZE.dockH, ramp(t3, 0.78, 0.9));
  seatY = mix(seatY, SIZE.coreH, ramp(t4, 0.22, 0.5));
  const unplug = ramp(t1, 0, 0.3) * (1 - ramp(t1, 0.6, 0.95));
  const hop = ramp(t3, 0.56, 0.7) * (1 - ramp(t3, 0.82, 0.92)) + ramp(t4, 0, 0.22) * (1 - ramp(t4, 0.68, 0.84));
  const phoneY = seatY - 0.06 + mix(0.14, 0, compact) * open + unplug * 0.5 + hop * 0.75;

  // The packet of scene 4 has reached both phones.
  const arrived = Math.max(ramp(flow4, 0.24, 0.36) * ramp(t3, 0.95, 1), ramp(t4, 0, 0.2));

  return {
    colX,
    dockX: cols[3],
    merge,
    compact,
    layerH,
    layerGap,
    coreW,
    phoneY,
    seatY,
    floorNames: ramp(t2, 0.35, 0.8) * (1 - ramp(t3, 0, 0.3)),
    dock,
    parts: ramp(t4, 0.6, 1) * (1 - ramp(t5, 0, 0.24)),
    send: ramp(flow4, 0, 0.3),
    sendShown: ramp(t3, 0.9, 1) * (1 - ramp(t4, 0, 0.15)),
    call: ramp(flow5, 0, 0.42),
    callShown: ramp(t4, 0.92, 1) * (1 - ramp(t5, 0, 0.12)),
    tags: ramp(t3, 0.86, 1) * (1 - ramp(t4, 0, 0.2)),
    tint: Math.max(1 - ramp(t1, 0.1, 0.5), arrived),
    shared: mode * ramp(t5, 0.55, 1),
  };
}
