// Everything on the stage, built in code. Geometries and materials are shared where the look is.
import {
  CanvasTexture,
  CylinderGeometry,
  DoubleSide,
  ExtrudeGeometry,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Path,
  PlaneGeometry,
  Shape,
  ShadowMaterial,
  Vector3,
  type BufferGeometry,
} from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { glassMat, type Glass } from './glass';
import { ramp, SIZE, type Pose } from './timeline';
import { blob, caustic, chip, groove, INK, nameTag, plate, relief, screen, tile, word, type Glyph, type Platform, type Strings } from './textures';

const LAYER_D = 1.1;
const BEVEL = 0.045;
const PART_D = 0.3;

/**
 * The two phones in millimetres, seen from the front. Keys: side (-1 left), centre from the top, length, how far out.
 * Pixel 11 Pro: size from Google's specs. Its front matches the Pixel 10 Pro, so screen, camera and keys come from that
 * emulator skin. iPhone 18 Pro: size from Apple's specs, screen corners from the Xcode simulator, the rest measured in
 * the drawings on Apple's spec page. The last key is Camera Control, which is flush.
 */
const DEVICES = {
  android: {
    h: 152.7,
    d: 8.4,
    metal: 1.4,
    edge: 3.05,
    corner: 9.24,
    camera: { w: 4.6, h: 4.6, y: 5.3 },
    keys: [[1, 48.8, 11.8, 0.6], [1, 72.3, 20.8, 0.6]],
  },
  ios: {
    h: 150,
    d: 8.75,
    metal: 1.2,
    edge: 2.65,
    corner: 10.3,
    camera: { w: 16.2, h: 6.6, y: 5.6 },
    keys: [[-1, 34.2, 7, 0.6], [-1, 48.3, 11.4, 0.6], [-1, 62.6, 11.4, 0.6], [1, 55.5, 17.8, 0.6], [1, 95, 16.6, 0.15]],
  },
} as const;
const MM = SIZE.phoneW / 71.9;

const FACE = '#07090e';
// Native parts are near black, layers written twice are a clearly lighter grey. Both close to neutral.
const RIM = '#33363d';
const GREY = '#55575e';

const solidMat = (color: string, roughness = 0.5) => new MeshStandardMaterial({ color, roughness });

function solid(geo: BufferGeometry, mat: MeshStandardMaterial | MeshStandardMaterial[]) {
  const mesh = new Mesh(geo, mat);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

/** A picture on a plane: labels and screens. Unlit, so text keeps its exact colour. */
function flat(map: CanvasTexture, w: number, h: number) {
  const mesh = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ map, transparent: true, depthWrite: false }));
  mesh.renderOrder = 2;
  return mesh;
}

function show(mesh: Mesh, opacity: number) {
  mesh.visible = opacity > 0.01;
  (mesh.material as MeshBasicMaterial).opacity = opacity;
}

/** Ground details are left out when the camera frames the scene. */
function soft<T extends Mesh>(mesh: T) {
  mesh.userData.soft = true;
  return mesh;
}

/** A rounded box whose width can change while its corners keep their shape. */
function stretchy(w: number, h: number, d: number, r: number) {
  const geo = new RoundedBoxGeometry(w, h, d, 4, r);
  const base = Float32Array.from(geo.attributes.position.array);
  let current = w;
  return {
    geo,
    set(width: number) {
      if (Math.abs(width - current) < 0.0005) return;
      current = width;
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = base[i * 3];
        pos.setX(i, x + Math.sign(x) * ((width - w) / 2));
      }
      pos.needsUpdate = true;
      geo.computeBoundingBox();
      geo.computeBoundingSphere();
    },
  };
}

function outline<T extends Path>(path: T, w: number, h: number, r: number) {
  path.moveTo(-w / 2 + r, -h / 2);
  path.lineTo(w / 2 - r, -h / 2);
  path.absarc(w / 2 - r, -h / 2 + r, r, -Math.PI / 2, 0, false);
  path.lineTo(w / 2, h / 2 - r);
  path.absarc(w / 2 - r, h / 2 - r, r, 0, Math.PI / 2, false);
  path.lineTo(-w / 2 + r, h / 2);
  path.absarc(-w / 2 + r, h / 2 - r, r, Math.PI / 2, Math.PI, false);
  path.lineTo(-w / 2, -h / 2 + r);
  path.absarc(-w / 2 + r, -h / 2 + r, r, Math.PI, Math.PI * 1.5, false);
  return path;
}

/** A rounded slab facing the camera. RoundedBoxGeometry cannot round a thin phone enough. */
function slab(w: number, h: number, d: number, r: number, bevel = BEVEL) {
  const shape = outline(new Shape(), w - bevel * 2, h - bevel * 2, r - bevel);
  const geo = new ExtrudeGeometry(shape, { depth: d, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 4, curveSegments: 12 });
  geo.translate(0, 0, -d / 2);
  return geo;
}

/** The raised socket a phone plugs into. */
function collarGeo() {
  const shape = outline(new Shape(), SIZE.phoneW + 0.24, 0.62, 0.2);
  shape.holes.push(outline(new Path(), SIZE.phoneW - 0.02, 0.28, 0.12));
  const geo = new ExtrudeGeometry(shape, { depth: 0.13, bevelSize: 0.025, bevelThickness: 0.025, bevelSegments: 3, curveSegments: 10 });
  geo.rotateX(-Math.PI / 2);
  return geo;
}

function phone(platform: Platform, side: number, kit: string, s: Strings, shared: Shared) {
  const group = new Group();
  const device = DEVICES[platform];
  const tall = device.h * MM;
  const metal = device.metal * MM;
  const edge = device.edge * MM;
  const corner = device.corner * MM;
  const deep = device.d * MM - metal * 2;
  // Caps are the glass, the sides a lighter frame.
  const face = shared.make(FACE, 0.28);
  const frame = shared.make(RIM, 0.34);
  const rim = solidMat(RIM, 0.34);
  group.add(solid(slab(SIZE.phoneW, tall, deep, corner + edge, metal), [face.material, frame.material]));

  const w = SIZE.phoneW - edge * 2;
  const h = tall - edge * 2;
  const z = deep / 2 + metal + 0.004;
  const camera = { w: device.camera.w * MM, h: device.camera.h * MM, y: device.camera.y * MM };
  // The black border around the screen. It gives way to white when the screens are shared.
  const inner = [SIZE.phoneW - metal * 2, tall - metal * 2] as const;
  const border = flat(plate(...inner, corner + edge - metal), ...inner);
  border.position.z = z - 0.002;
  border.renderOrder = 1;
  group.add(border);
  // Bottom to top: the title, its shared version, then the rooms in grey, in colour and shared.
  const layers = (
    [
      [platform, 'base'],
      ['shared', 'base'],
      ['plain', 'rooms'],
      [platform, 'rooms'],
      ['shared', 'rooms'],
    ] as const
  ).map(([look, layer], i) => {
    const mesh = flat(screen(w, h, corner, camera, platform, look, layer, s), w, h);
    mesh.position.z = z + i * 0.002;
    mesh.renderOrder = 2 + i;
    group.add(mesh);
    return mesh;
  });

  // Side keys, and the connector that goes into the socket.
  for (const [at, y, length, out] of device.keys) {
    const key = solid(new RoundedBoxGeometry(0.08, length * MM, 0.085, 2, 0.03), rim);
    key.position.set(at * (SIZE.phoneW / 2 - 0.04 + out * MM), tall / 2 - y * MM, 0);
    group.add(key);
  }
  const plug = solid(new RoundedBoxGeometry(0.66, 0.26, 0.11, 2, 0.04), rim);
  plug.position.y = -tall / 2 - 0.1;
  plug.receiveShadow = false;
  const tipMat = shared.make(GREY);
  const tip = solid(new RoundedBoxGeometry(0.5, 0.07, 0.13, 2, 0.02), tipMat.material);
  tip.position.y = -tall / 2 - 0.22;
  group.add(plug, tip);

  // Platform parts on the outer side, each with its own connector and socket.
  const tiles = shared.parts.map(({ geo, map }, j) => {
    const y = -tall / 2 + SIZE.tileY + j * SIZE.tileStep;
    const part = new Group();
    part.add(solid(geo, shared.partMat));
    const text = flat(map, SIZE.tileW, SIZE.tileH);
    text.position.z = PART_D / 2 + BEVEL + 0.004;
    part.add(text);
    const pins = [-0.16, 0.16].map((dy) => {
      const pin = solid(shared.pinGeo, shared.metalMat);
      pin.rotation.z = Math.PI / 2;
      pin.position.y = dy;
      part.add(pin);
      return pin;
    });
    const socket = solid(shared.socketGeo, rim);
    socket.position.set(side * (SIZE.phoneW / 2 + 0.02), y, 0);
    const inside = solid(shared.socketInGeo, shared.accent.material);
    inside.position.set(side * (SIZE.phoneW / 2 + 0.05), y, 0);
    group.add(part, socket, inside);
    return { part, pins, socket, inside, y };
  });

  const name = platform === 'android' ? 'Android' : 'iOS';
  const tags = [kit, 'Compose Multiplatform'].map((k) => {
    const mesh = flat(nameTag(SIZE.nameW, SIZE.name, name, k), SIZE.nameW, SIZE.name);
    mesh.position.y = tall / 2 + SIZE.name / 2;
    group.add(mesh);
    return mesh;
  });

  return {
    group,
    apply(pose: Pose) {
      const x = side * pose.colX;
      group.position.set(x, pose.phoneY + tall / 2, 0);
      for (const mat of [face, frame]) {
        mat.set(0, pose.shared);
        mat.range(x, SIZE.phoneW / 2);
      }
      tipMat.set(0, pose.tint);
      tipMat.range(x, 0.25);
      const [base, baseShared, plain, rooms, roomsShared] = layers;
      show(base, 1);
      show(border, 1 - pose.shared);
      // The two titles sit at different heights, so they swap quickly rather than cross-fade.
      show(baseShared, ramp(pose.shared, 0.4, 0.6));
      const own = 1 - ramp(pose.shared, 0, 0.5);
      show(plain, own * (1 - pose.tint));
      show(rooms, own * pose.tint);
      show(roomsShared, ramp(pose.shared, 0.5, 1));
      show(tags[0], 1 - ramp(pose.shared, 0, 0.5));
      show(tags[1], ramp(pose.shared, 0.5, 1));
      // The connector shows while the phone is out of its socket.
      const out = pose.phoneY - pose.seatY > 0.03 || (pose.compact < 0.99 && pose.compact > 0.01);
      plug.visible = tip.visible = out;

      tiles.forEach(({ part, pins, socket, inside, y }, j) => {
        // Bottom first. A fast approach and a short, firm seat.
        const t = Math.min(1, Math.max(0, pose.parts * 1.5 - j * 0.25));
        const k = 1 - (1 - t) ** 3;
        part.visible = t > 0.02;
        part.position.set(side * (SIZE.tileOff + (1 - k) * 0.9), y, 0);
        part.scale.setScalar(0.7 + 0.3 * k);
        for (const pin of pins) pin.position.x = -side * (SIZE.tileW / 2 + 0.16);
        socket.visible = inside.visible = pose.parts > 0.01;
      });
    },
  };
}

interface Shared {
  make: (color: string, roughness?: number) => Glass;
  /** Flat white for the small joints of scene 5. */
  accent: Glass;
  metalMat: MeshStandardMaterial;
  partMat: MeshStandardMaterial;
  pinGeo: BufferGeometry;
  socketGeo: BufferGeometry;
  socketInGeo: BufferGeometry;
  parts: { geo: BufferGeometry; map: CanvasTexture }[];
}

/** A thin rod from a to b. */
function span(mesh: Mesh, a: Vector3, b: Vector3) {
  const length = a.distanceTo(b);
  mesh.visible = length > 0.01;
  mesh.position.copy(a).add(b).multiplyScalar(0.5);
  mesh.scale.y = length;
  mesh.quaternion.setFromUnitVectors(UP, b.clone().sub(a).normalize());
}
const UP = new Vector3(0, 1, 0);

/** The point a share t of the way along a path. */
function along(path: Vector3[], t: number, out: Vector3) {
  const lengths = path.slice(1).map((p, i) => p.distanceTo(path[i]));
  let left = t * lengths.reduce((a, b) => a + b, 0);
  let i = 0;
  while (i < lengths.length - 1 && left > lengths[i]) left -= lengths[i++];
  return out.copy(path[i]).lerp(path[i + 1], lengths[i] ? Math.min(1, left / lengths[i]) : 0);
}

export function build(s: Strings) {
  const root = new Group();
  const sides = [-1, 1];
  const glasses: Glass[] = [];
  const make = (color: string, roughness?: number) => {
    const g = glassMat(color, roughness);
    glasses.push(g);
    return g;
  };
  const accent = make(GREY, 0.4);
  accent.set(0, 1);

  const glyphs: [Glyph, string][] = [
    ['camera', s.camera],
    ['bluetooth', s.bluetooth],
    ['payments', s.payments],
  ];
  const tileGeo = slab(SIZE.tileW, SIZE.tileH, PART_D, 0.16);
  const shared: Shared = {
    make,
    accent,
    metalMat: solidMat('#92949b', 0.3),
    partMat: solidMat('#26282e'),
    pinGeo: new CylinderGeometry(0.055, 0.055, 0.42, 12),
    socketGeo: new RoundedBoxGeometry(0.07, 0.5, 0.18, 2, 0.03),
    socketInGeo: new RoundedBoxGeometry(0.03, 0.4, 0.08, 2, 0.012),
    parts: glyphs.map(([glyph, label]) => ({ geo: tileGeo, map: tile(SIZE.tileW, SIZE.tileH, glyph, label) })),
  };

  const phones = [
    phone('android', -1, 'Jetpack Compose', s, shared),
    phone('ios', 1, 'SwiftUI', s, shared),
  ];
  for (const p of phones) root.add(p.group);

  // Logic layers, bottom to top: network, data, business rules. Each starts as a pair of halves with pegs
  // on top, and a peg and hole on the faces that meet.
  const studGeo = new CylinderGeometry(0.085, 0.1, 0.12, 20);
  const pegGeo = new CylinderGeometry(0.07, 0.07, 0.2, 16).rotateZ(Math.PI / 2);
  const holeGeo = new CylinderGeometry(0.09, 0.09, 0.012, 20).rotateZ(Math.PI / 2);
  const layers = [s.network, s.data, s.rules].map((label) => {
    const glass = make(GREY, 0.5);
    const mat = glass.material;
    const twinMap = word(SIZE.layerW, SIZE.layerH, label, 0.29);
    const twins = sides.map((side) => {
      const shape = stretchy(SIZE.layerW, 1, LAYER_D, 0.07);
      const box = solid(shape.geo, mat);
      const text = flat(twinMap, SIZE.layerW, SIZE.layerH);
      const studs = [-0.6, 0.6].flatMap((x) =>
        [-0.28, 0.2].map((z) => {
          const stud = solid(studGeo, mat);
          root.add(stud);
          return { stud, x, z };
        }),
      );
      const joint = [-0.25, 0.25].map((z) => {
        const mesh = solid(side < 0 ? pegGeo : holeGeo, side < 0 ? mat : shared.metalMat);
        root.add(mesh);
        return { mesh, z };
      });
      root.add(box, text);
      return { box, shape, text, studs, joint };
    });
    const one = flat(word(SIZE.mergedW, SIZE.layerH, label, 0.33, INK), SIZE.mergedW, SIZE.layerH);
    root.add(one);
    return { glass, twins, one };
  });

  // The core: one thick block of glass, with ports where code leaves it.
  const coreGlass = make(GREY);
  coreGlass.set(1, 1);
  const body = stretchy(SIZE.coreW, SIZE.coreH, SIZE.coreD, 0.17);
  const core = solid(body.geo, coreGlass.material);
  core.position.y = SIZE.coreH / 2;
  core.castShadow = false;
  core.receiveShadow = false;
  const coreText = flat(word(2.3, SIZE.coreH, s.core, 0.36, INK), 2.3, SIZE.coreH);
  coreText.position.set(0, SIZE.coreH / 2, SIZE.coreD / 2 + 0.006);
  const portGeo = new RoundedBoxGeometry(0.05, 0.26, 0.34, 2, 0.02);
  const ports = sides.map((side) => ({ mesh: solid(portGeo, accent.material), side }));
  root.add(core, coreText, ...ports.map((p) => p.mesh));

  // Sockets under the phones, and the separate docks of scene 4.
  const ring = collarGeo();
  const floorGeo = new PlaneGeometry(SIZE.phoneW - 0.02, 0.28).rotateX(-Math.PI / 2);
  const dockShape = slab(SIZE.phoneW + 0.45, SIZE.dockH, 0.95, 0.14);
  const seats = sides.map((side, i) => {
    const mat = make(GREY);
    const collar = new Group();
    const rimMesh = solid(ring, mat.material);
    const floor = new Mesh(floorGeo, shared.metalMat);
    floor.position.y = 0.012;
    floor.receiveShadow = true;
    collar.add(rimMesh, floor);
    const dockMat = make(GREY);
    const dock = solid(dockShape, dockMat.material);
    const tag = flat(chip(1.6, 0.42, [s.library, s.framework][i], 0.27), 1.6, 0.42);
    root.add(collar, dock, tag);
    return { side, collar, mat, dock, dockMat, tag };
  });

  // Scene 4: a groove in the ground from the core's front to both docks.
  const BUS = 1.45;
  const rails = new Mesh(new PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new MeshBasicMaterial({ transparent: true, depthWrite: false }));
  rails.position.set(0, 0.008, (SIZE.coreD / 2 - 0.3 + BUS + 0.4) / 2);
  root.add(rails);
  let drawnFor = 0;
  /** Redrawn only when this viewport puts the docks somewhere else. */
  function lay(colX: number) {
    if (Math.abs(colX - drawnFor) < 0.001) return;
    drawnFor = colX;
    const material = rails.material as MeshBasicMaterial;
    material.map?.dispose();
    const x0 = -colX - 0.4;
    const z0 = SIZE.coreD / 2 - 0.3;
    material.map = groove(x0, z0, -x0 * 2, BUS + 0.4 - z0, [
      [[0, SIZE.coreD / 2 - 0.1], [0, BUS]],
      [[-colX, 0.4], [-colX, BUS], [colX, BUS], [colX, 0.4]],
    ]);
    material.needsUpdate = true;
    rails.scale.set(-x0 * 2, 1, BUS + 0.4 - z0);
  }

  const packetGeo = new RoundedBoxGeometry(0.4, 0.3, 0.4, 3, 0.09);
  const packetGlass = make(GREY);
  packetGlass.set(0.3, 1);
  const packets = [0, 1, 2].map(() => {
    const mesh = solid(packetGeo, packetGlass.material);
    root.add(mesh);
    return mesh;
  });

  // Scene 5: a link from each end of the core up to the parts.
  const rodGeo = new CylinderGeometry(0.05, 0.05, 1, 12);
  const links = sides.map(() => [0, 1].map(() => solid(rodGeo, accent.material)));
  root.add(...links.flat());

  // Ground: it only holds shadows, so the page is the floor and there is no edge to see.
  const ground = soft(new Mesh(new PlaneGeometry(80, 60).rotateX(-Math.PI / 2), new ShadowMaterial({ opacity: 0.5, side: DoubleSide, depthWrite: false })));
  ground.receiveShadow = true;
  ground.position.y = -0.002;
  root.add(ground);
  const blobMap = blob();
  const contactGeo = new PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
  const contact = () => {
    const mesh = soft(new Mesh(contactGeo, new MeshBasicMaterial({ map: blobMap, transparent: true, depthWrite: false })));
    mesh.position.y = 0.004;
    root.add(mesh);
    return mesh;
  };
  const contacts = [contact(), contact(), contact()];
  // The light the core throws on the ground around it.
  const spill = soft(new Mesh(contactGeo, new MeshBasicMaterial({ map: caustic(), transparent: true, depthWrite: false })));
  spill.position.set(0.35, 0.006, -0.1);
  root.add(spill);

  // A shallow relief pressed into the ground around each column. It fades out, so it has no edge.
  const reliefMap = relief();
  const reliefs = sides.map(() => {
    const mesh = soft(new Mesh(contactGeo, new MeshBasicMaterial({ map: reliefMap, transparent: true, depthWrite: false })));
    mesh.position.y = 0.001;
    mesh.scale.set(5.6, 1, 4.4);
    root.add(mesh);
    return mesh;
  });

  // Platform names under each stack, for the close-up where the tags above the phones are out of the picture.
  const floorNames = ['Android', 'iOS'].map((name) => {
    const mesh = flat(word(1.8, 0.5, name, 0.38), 1.8, 0.5);
    root.add(mesh);
    return mesh;
  });

  function apply(pose: Pose) {
    const { compact, layerH, layerGap, colX, coreW, dock } = pose;
    for (const p of phones) p.apply(pose);

    // Fully pressed together, the three layers are swapped for the one core.
    const single = compact > 0.995;
    const labels = 1 - ramp(compact, 0.05, 0.25);
    layers.forEach((layer, i) => {
      const m = pose.merge[i];
      const y = i * (layerH + layerGap) + layerH / 2;
      const half = coreW / 2 - 0.006;
      const w = SIZE.layerW + (half - SIZE.layerW) * m;
      const d = LAYER_D + (SIZE.coreD - LAYER_D) * compact;
      const joined = ramp(m, 0.3, 0.75);
      // While the layers press together their edges become the edges of the one block.
      const stack = 3 * layerH + 2 * layerGap;
      layer.glass.set(joined, joined);
      layer.glass.range(0, coreW / 2);
      layer.glass.box(0, coreW / 2, (y - layerH / 2) * (1 - compact), (y + layerH / 2) * (1 - compact) + stack * compact);
      layer.twins.forEach(({ box, shape, text, studs, joint }, k) => {
        const side = sides[k];
        const x = side * (colX * (1 - m) + (coreW / 4) * m);
        shape.set(w);
        box.castShadow = joined < 0.5;
        box.visible = !single;
        box.position.set(x, y, 0);
        box.scale.set(1, layerH, d / LAYER_D);
        text.position.set(x, y, d / 2 + 0.006);
        show(text, labels * (1 - ramp(m, 0, 0.3)));
        for (const { stud, x: sx, z } of studs) {
          stud.visible = !single && compact < 0.5;
          stud.position.set(x + sx, y + layerH / 2 + 0.05, z);
        }
        for (const { mesh, z } of joint) {
          mesh.visible = !single && m < 0.97 && compact < 0.5;
          mesh.position.set(x - side * (w / 2 + (k ? 0.001 : 0.06)), y, z);
        }
      });
      layer.one.position.set(0, y, d / 2 + 0.008);
      show(layer.one, labels * ramp(m, 0.75, 1));
    });

    body.set(coreW);
    core.visible = single;
    coreGlass.range(0, coreW / 2);
    coreGlass.box(0, coreW / 2, 0, SIZE.coreH);
    accent.range(0, colX + SIZE.tileOff);
    packetGlass.range(0, colX);
    packetGlass.box(0, colX + 1, -0.3, 0.6);
    show(coreText, ramp(compact, 0.75, 1));
    coreText.scale.setScalar(Math.min(1, coreW / 2.3));
    for (const { mesh, side } of ports) {
      mesh.visible = single && pose.parts > 0.01;
      mesh.position.set(side * (coreW / 2 - 0.012), SIZE.coreH / 2, 0);
    }

    const arrived = ramp(pose.send, 0.93, 0.98) * ramp(pose.sendShown, 0.45, 0.55);
    seats.forEach(({ side, collar, mat, dock: block, dockMat, tag }, i) => {
      const x = side * colX;
      // A socket only shows where there is something under the whole of it.
      const held = dock > 0.6 ? 1 : single && dock < 0.02 ? ramp(coreW / 2 - colX - SIZE.phoneW / 2, 0, 0.12) : 0;
      collar.visible = held > 0.01;
      collar.scale.y = Math.max(0.02, held);
      collar.position.set(x, pose.seatY - 0.02, 0);
      const lit = 1 - dock * (1 - arrived);
      mat.set(lit, lit);
      // On the core the sockets share its tones; on a dock, the dock's.
      if (dock > 0.6) mat.range(x, SIZE.phoneW / 2 + 0.22);
      else mat.range(0, coreW / 2);
      mat.box(x, SIZE.phoneW / 2 + 0.14, pose.seatY - 0.3, pose.seatY + 0.14);
      block.visible = dock > 0.02;
      block.position.set(x, (SIZE.dockH / 2) * dock, 0);
      block.scale.set(1, Math.max(0.02, dock), 1);
      dockMat.set(arrived, arrived);
      dockMat.range(x, SIZE.phoneW / 2 + 0.22);
      dockMat.box(x, SIZE.phoneW / 2 + 0.22, 0, SIZE.dockH);
      block.castShadow = arrived < 0.5;
      tag.position.set(x, SIZE.dockH / 2, 0.95 / 2 + BEVEL + 0.006);
      show(tag, pose.tags);

      reliefs[i].position.x = x;
      floorNames[i].position.set(x, -0.3, 0.6);
      show(floorNames[i], pose.floorNames);
    });
    rails.visible = dock > 0.02;
    if (rails.visible) {
      lay(pose.dockX);
      (rails.material as MeshBasicMaterial).opacity = ramp(dock, 0.3, 1);
    }

    // One packet leaves the core, splits at the junction and reaches both docks at the same moment.
    const t = pose.send;
    const sending = pose.sendShown > 0.5 && t > 0.001 && t < 0.99;
    packets[0].visible = sending && t < 0.3;
    packets[0].position.set(0, 0.16, SIZE.coreD / 2 + (BUS - SIZE.coreD / 2) * (t / 0.3));
    for (const k of [0, 1]) {
      const mesh = packets[k + 1];
      mesh.visible = sending && t >= 0.3;
      const x = sides[k] * colX;
      along([new Vector3(0, 0.16, BUS), new Vector3(x, 0.16, BUS), new Vector3(x, 0.16, 0.72)], (t - 0.3) / 0.7, mesh.position);
    }

    // The parts hang from the shared code by a link at each end of the core.
    const linked = ramp(pose.parts, 0, 0.5);
    links.forEach(([flatRod, riser], k) => {
      const side = sides[k];
      const x = side * (colX + SIZE.tileOff);
      const from = new Vector3(side * (coreW / 2 - 0.02), 0.42, 0);
      const corner = new Vector3(x, 0.42, 0);
      const top = new Vector3(x, pose.phoneY + SIZE.tileY - SIZE.tileH / 2 + 0.02, 0);
      if (linked > 0.01) {
        span(flatRod, from, from.clone().lerp(corner, Math.min(1, linked * 2)));
        span(riser, corner, corner.clone().lerp(top, Math.max(0, linked * 2 - 1)));
      } else flatRod.visible = riser.visible = false;
      if (k === 0) {
        // In scene 5 the same packet goes through one part: up the link into the camera.
        const calling = pose.callShown > 0.5 && pose.call > 0.001 && pose.call < 0.99;
        const packet = packets[0];
        if (calling) {
          packet.visible = true;
          along([from, corner, top], pose.call, packet.position);
        }
      }
    });

    spill.visible = single;
    spill.scale.set(coreW + 1.1, 1, 2.4);
    const spots: [number, number, number][] = [
      [-colX, 3.4, 1],
      [colX, 3.4, 1],
      [0, coreW + 1.2, compact],
    ];
    contacts.forEach((mesh, i) => {
      const [x, w, o] = spots[i];
      mesh.position.x = x;
      mesh.scale.set(w, 1, 2.3);
      (mesh.material as MeshBasicMaterial).opacity = o;
      mesh.visible = o > 0.01;
    });
  }

  /** Drops the refraction for slow devices. The glass keeps its colour and its light. */
  function cheap() {
    for (const g of glasses) g.material.transmission = 0;
  }

  return { root, apply, cheap };
}
