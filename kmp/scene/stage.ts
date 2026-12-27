// Renderer, light and camera. Every scene has its own camera and, on wide screens, its own part of the
// canvas, worked out from where the page put that scene's text. The camera glides between them.
import {
  Box3,
  Color,
  DirectionalLight,
  Mesh,
  PCFShadowMap,
  PerspectiveCamera,
  PMREMGenerator,
  Scene,
  Vector3,
  WebGLRenderer,
} from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { build } from './objects';
import { mix, NARROW, poseAt, ramp, type Columns, type Input } from './timeline';
import type { Strings } from './textures';

const FOV = 22;

/** A scene's text box in canvas pixels. */
export interface Box {
  left: number;
  right: number;
  top: number;
  bottom: number;
}
/** Wide screens pass the measured boxes; narrow ones nothing, and every scene uses the whole canvas. */
export type Wide = { texts: Box[]; head: number } | null;

// Yaw and pitch of the camera, per scene.
const ANGLES: [number, number][] = [
  [-0.44, 0.09],
  [0, 0.13],
  [-0.34, 0.07],
  [-0.2, 0.46],
  [-0.26, 0.2],
  [0, 0.13],
];
const NARROW_ANGLES: [number, number][] = [
  [-0.34, 0.12],
  [-0.14, 0.14],
  [-0.3, 0.1],
  [-0.14, 0.44],
  [-0.2, 0.2],
  [0, 0.15],
];
// The packet positions each scene is framed and pictured with.
const REST: [number, number][] = [[0, 0], [0, 0], [0, 0], [1, 0], [1, 1], [1, 1]];

interface Shot {
  yaw: number;
  pitch: number;
  target: Vector3;
  distance: number;
  /** Shift of the picture, in pixels. */
  x: number;
  y: number;
}

export function createStage(canvas: HTMLCanvasElement, strings: Strings) {
  // Opaque, in the page's colour (--paper), so what the glass bends is what the reader sees.
  const renderer = new WebGLRenderer({ canvas, antialias: true });
  renderer.transmissionResolutionScale = 0.75;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;

  const scene = new Scene();
  scene.background = new Color('#0a0c12');
  const world = build(strings);
  scene.add(world.root);

  const pmrem = new PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const env = pmrem.fromScene(room, 0.04);
  scene.environment = env.texture;
  scene.environmentIntensity = 0.42;
  room.dispose();
  pmrem.dispose();

  // Key from the upper left, so fronts, tops and sides read apart. A rim light from behind lifts dark parts off the black page.
  const sun = new DirectionalLight(0xffffff, 2.5);
  sun.position.set(-7, 20, 11);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.radius = 9;
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -12, right: 12, top: 12, bottom: -8, near: 4, far: 46 });
  const rim = new DirectionalLight(0xffffff, 2.2);
  rim.position.set(10, 6, -8);
  scene.add(sun, rim);

  const camera = new PerspectiveCamera(FOV, 1, 0.5, 300);
  const toCamera = new Vector3();
  let width = 1;
  let height = 1;
  let columns: Columns = [...NARROW];
  let shots: Shot[] = [];

  function aim(shot: Pick<Shot, 'yaw' | 'pitch' | 'target' | 'distance' | 'x' | 'y'>) {
    toCamera.set(Math.sin(shot.yaw) * Math.cos(shot.pitch), Math.sin(shot.pitch), Math.cos(shot.yaw) * Math.cos(shot.pitch));
    camera.position.copy(toCamera).multiplyScalar(shot.distance).add(shot.target);
    camera.lookAt(shot.target);
    camera.aspect = width / height;
    camera.setViewOffset(width, height, -shot.x, -shot.y, width, height);
    camera.updateMatrixWorld();
  }

  /** Corners of everything that can be seen, in world space. */
  function corners() {
    const points: Vector3[] = [];
    world.root.updateMatrixWorld(true);
    world.root.traverseVisible((o) => {
      if (!(o instanceof Mesh) || o.userData.soft) return;
      if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
      const { min, max } = o.geometry.boundingBox!;
      for (const x of [min.x, max.x])
        for (const y of [min.y, max.y])
          for (const z of [min.z, max.z]) points.push(new Vector3(x, y, z).applyMatrix4(o.matrixWorld));
    });
    return points;
  }

  function extent(points: Vector3[]) {
    const v = new Vector3();
    let left = Infinity;
    let right = -Infinity;
    let top = Infinity;
    let bottom = -Infinity;
    for (const point of points) {
      v.copy(point).project(camera);
      const x = ((v.x + 1) / 2) * width;
      const y = ((1 - v.y) / 2) * height;
      left = Math.min(left, x);
      right = Math.max(right, x);
      top = Math.min(top, y);
      bottom = Math.max(bottom, y);
    }
    return { left, right, top, bottom };
  }

  /** The camera that shows these points as large as they go inside the region, centred in it. */
  function frame(points: Vector3[], [yaw, pitch]: [number, number], region: Box): Shot {
    const target = new Box3().setFromPoints(points).getCenter(new Vector3());
    const shot: Shot = { yaw, pitch, target, distance: 30, x: 0, y: 0 };
    for (let i = 0; i < 7; i++) {
      aim(shot);
      const e = extent(points);
      shot.distance *= Math.max((e.right - e.left) / (region.right - region.left), (e.bottom - e.top) / (region.bottom - region.top));
    }
    aim(shot);
    const e = extent(points);
    shot.x = (region.left + region.right - e.left - e.right) / 2;
    shot.y = (region.top + region.bottom - e.top - e.bottom) / 2;
    return shot;
  }

  const inputFor = (i: number, mode = 0): Input => ({ p: i, mode, flow4: REST[i][0], flow5: REST[i][1] });

  /** For scenes with text between the phones: how far apart they stand so that it fits. */
  function apart(box: Box, half: number, tall: number, region: Box) {
    const gap = box.right - box.left + 48;
    const scale = Math.min((region.bottom - region.top) / tall, (width - 48 - gap) / (4 * half));
    return Math.max(1.35, (width / 2 - 24) / scale - half);
  }

  function compose(wide: Wide) {
    // Room at the sides, where the styles fade the canvas into the page.
    const whole: Box = { left: 16, right: width - 16, top: 6, bottom: height - 8 };
    let regions: Box[] = Array(6).fill(whole);
    let angles = NARROW_ANGLES;
    columns = [...NARROW];
    if (wide) {
      angles = ANGLES;
      const [a, b, c, d, e, f] = wide.texts;
      const all: Box = { left: 24, right: width - 24, top: 28, bottom: height - 46 };
      regions = [
        { ...all, left: a.right + 32, top: wide.head + 30 },
        all,
        { ...all, left: 32, right: c.left - 40, top: height * 0.17, bottom: height * 0.88 },
        { ...all, top: height * 0.13 },
        { ...all, left: e.right + 28 },
        all,
      ];
      columns = [1.2, apart(b, 1.2, 7.6, regions[1]), 1.2, apart(d, 1.2, 5.9, regions[3]), 1.25, apart(f, 1.2, 6, regions[5])];
    }
    shots = regions.map((region, i) => {
      world.apply(poseAt(inputFor(i), columns));
      // Scene 3 is a close-up of the joint: the phones are allowed to leave the top of the picture.
      const points =
        i === 2
          ? [-2.35, 2.35].flatMap((x) => [-0.55, 2.5].flatMap((y) => [-0.55, 0.65].map((z) => new Vector3(x, y, z))))
          : corners();
      return frame(points, angles[i], region);
    });
  }

  const between = { target: new Vector3() } as Shot;

  return {
    resize(w: number, h: number, ratio: number, wide: Wide) {
      width = w;
      height = h;
      renderer.setPixelRatio(ratio);
      renderer.setSize(w, h, false);
      compose(wide);
    },
    render(input: Input, tiltX = 0, tiltY = 0) {
      const p = Math.min(5, Math.max(0, input.p));
      const i = Math.min(4, Math.floor(p));
      const k = ramp(p - i, 0, 1);
      const a = shots[i];
      const b = shots[i + 1];
      world.apply(poseAt(input, columns));
      world.root.rotation.set(tiltY * 0.025, tiltX * 0.06, 0);
      between.yaw = mix(a.yaw, b.yaw, k);
      between.pitch = mix(a.pitch, b.pitch, k);
      // Step back a little on the way, so nothing is cut off while the parts travel.
      between.distance = a.distance * (b.distance / a.distance) ** k * (1 + 0.11 * Math.sin(Math.PI * k));
      between.x = mix(a.x, b.x, k);
      between.y = mix(a.y, b.y, k);
      between.target.lerpVectors(a.target, b.target, k);
      aim(between);
      renderer.render(scene, camera);
    },
    /** One scene at rest, cropped to what is in it. For scripts/make-kmp-stills.mjs. */
    still(progress: number, mode: number, h: number) {
      columns = [...NARROW];
      world.apply(poseAt(inputFor(progress, mode), columns));
      const points = corners();
      // Measure in a square first, to learn the shape of the picture.
      width = height = h;
      const square = frame(points, NARROW_ANGLES[progress], { left: 0, right: h, top: 0, bottom: h });
      aim(square);
      const e = extent(points);
      width = Math.round(h * Math.min(1.5, ((e.right - e.left) / (e.bottom - e.top)) * 1.04));
      renderer.setPixelRatio(1);
      renderer.setSize(width, height, false);
      aim(frame(points, NARROW_ANGLES[progress], { left: 10, right: width - 10, top: 10, bottom: height - 16 }));
      renderer.render(scene, camera);
      return width;
    },
    /** Screen rectangles of the objects in the last picture, for the overlap check. */
    rects() {
      const out: Box[] = [];
      world.root.updateMatrixWorld(true);
      world.root.traverseVisible((o) => {
        if (!(o instanceof Mesh) || o.userData.soft) return;
        if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
        const { min, max } = o.geometry.boundingBox!;
        const points = [min.x, max.x].flatMap((x) =>
          [min.y, max.y].flatMap((y) => [min.z, max.z].map((z) => new Vector3(x, y, z).applyMatrix4(o.matrixWorld))),
        );
        out.push(extent(points));
      });
      return out;
    },
    cheap: world.cheap,
    dispose() {
      env.dispose();
      renderer.dispose();
    },
  };
}

