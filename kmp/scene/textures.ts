// Every word and screen in the scene is drawn here on a 2D canvas.
import { CanvasTexture, SRGBColorSpace } from 'three';

export interface Strings {
  rules: string;
  data: string;
  network: string;
  core: string;
  library: string;
  framework: string;
  camera: string;
  bluetooth: string;
  payments: string;
  screenTitle: string;
  rooms: string[];
  free: string;
  book: string;
}

/** Labels on the page and on grey parts. */
export const TEXT = '#f4f6fb';
/** Labels on white glass and other white parts. */
export const INK = '#101522';
const SCREEN = '#121722';
// Material tones for the Android screen in dark mode, in neutrals. The filled one carries dark text.
const CONTAINER = '#293042';
const FILLED = '#e9edf5';
const SOFT = '#aab4c7';
const FONT = "'Schibsted Grotesk Variable', system-ui, sans-serif";

type Draw = (c: CanvasRenderingContext2D, w: number, h: number) => void;

/** A transparent texture for a plane of w by h world units. */
export function texture(w: number, h: number, draw: Draw, perUnit = 300) {
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(w * perUnit);
  canvas.height = Math.round(h * perUnit);
  draw(canvas.getContext('2d')!, canvas.width, canvas.height);
  const t = new CanvasTexture(canvas);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

/** One line of text, made smaller if it would not fit. */
function line(c: CanvasRenderingContext2D, text: string, x: number, y: number, size: number, max: number, weight = 750) {
  c.font = `${weight} ${size}px ${FONT}`;
  const width = c.measureText(text).width;
  if (width > max) c.font = `${weight} ${(size * max) / width}px ${FONT}`;
  c.fillText(text, x, y);
}

export const word = (w: number, h: number, text: string, em: number, color = TEXT) =>
  texture(w, h, (c, cw, ch) => {
    c.fillStyle = color;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    line(c, text, cw / 2, ch / 2, em * 300, cw * 0.82);
  });

/** A word on a dark chip, for tags that sit on the white docks. */
export const chip = (w: number, h: number, text: string, em: number) =>
  texture(w, h, (c, cw, ch) => {
    c.fillStyle = INK;
    c.beginPath();
    c.roundRect(0, 0, cw, ch, ch * 0.24);
    c.fill();
    c.fillStyle = TEXT;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    line(c, text, cw / 2, ch / 2 + 2, em * 300, cw * 0.86);
  });

/** A plain black plate with round corners. */
export const plate = (w: number, h: number, radius: number) =>
  texture(w, h, (c, cw, ch) => {
    c.fillStyle = '#000000';
    c.beginPath();
    c.roundRect(0, 0, cw, ch, radius * 300);
    c.fill();
  });

/** Platform name over a phone, with the kit that draws its screen. */
export const nameTag = (w: number, h: number, name: string, kit: string) =>
  texture(w, h, (c, cw, ch) => {
    c.textAlign = 'center';
    c.textBaseline = 'alphabetic';
    c.fillStyle = TEXT;
    line(c, name, cw / 2, ch * 0.5, 0.39 * 300, cw, 800);
    c.fillStyle = SOFT;
    // Narrower than the gap between the phones, so the two tags never read as one line.
    line(c, kit, cw / 2, ch * 0.88, 0.24 * 300, cw * 0.88, 600);
  });

export type Glyph = 'camera' | 'bluetooth' | 'payments';

/** A platform part: its glyph over its name. */
export const tile = (w: number, h: number, glyph: Glyph, text: string) =>
  texture(
    w,
    h,
    (c, cw, ch) => {
      const s = ch * 0.36;
      const x = (cw - s) / 2;
      const y = ch * 0.13;
      c.strokeStyle = c.fillStyle = TEXT;
      c.lineWidth = s * 0.11;
      c.lineCap = c.lineJoin = 'round';
      c.beginPath();
      if (glyph === 'camera') {
        c.roundRect(x, y + s * 0.18, s, s * 0.72, s * 0.14);
        c.moveTo(x + s * 0.3, y + s * 0.18);
        c.lineTo(x + s * 0.4, y + s * 0.03);
        c.lineTo(x + s * 0.6, y + s * 0.03);
        c.lineTo(x + s * 0.7, y + s * 0.18);
        c.moveTo(x + s * 0.68, y + s * 0.54);
        c.arc(x + s * 0.5, y + s * 0.54, s * 0.18, 0, Math.PI * 2);
      } else if (glyph === 'bluetooth') {
        const m = x + s / 2;
        c.moveTo(m - s * 0.27, y + s * 0.28);
        c.lineTo(m + s * 0.27, y + s * 0.73);
        c.lineTo(m, y + s);
        c.lineTo(m, y);
        c.lineTo(m + s * 0.27, y + s * 0.27);
        c.lineTo(m - s * 0.27, y + s * 0.72);
      } else {
        c.roundRect(x, y + s * 0.14, s, s * 0.72, s * 0.12);
        c.moveTo(x, y + s * 0.38);
        c.lineTo(x + s, y + s * 0.38);
        c.moveTo(x + s * 0.18, y + s * 0.66);
        c.lineTo(x + s * 0.42, y + s * 0.66);
      }
      c.stroke();
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      line(c, text, cw / 2, ch * 0.73, ch * 0.23, cw * 0.76);
    },
    300,
  );

/** Lines pressed into the ground: a shaded edge above a lit one, gone before the picture ends. */
export function relief() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 512;
  const g = canvas.getContext('2d')!;
  g.lineWidth = 5;
  for (const inset of [80, 32]) {
    for (const [color, shift] of [['rgba(0,0,0,0.7)', 0], ['rgba(190,204,232,0.13)', 5]] as const) {
      g.strokeStyle = color;
      g.beginPath();
      g.roundRect(inset, inset + shift, 512 - inset * 2, 512 - inset * 2, 120 - inset / 2);
      g.stroke();
    }
  }
  const fade = g.createRadialGradient(256, 256, 130, 256, 256, 254);
  fade.addColorStop(0, '#000');
  fade.addColorStop(1, 'rgba(0,0,0,0)');
  g.globalCompositeOperation = 'destination-in';
  g.fillStyle = fade;
  g.fillRect(0, 0, 512, 512);
  return new CanvasTexture(canvas);
}

/**
 * A channel pressed into the ground along the paths, in scene units, on a w by d plane starting at (x0, z0):
 * a shaded wall on the near side of the light, a lit one opposite.
 */
export function groove(x0: number, z0: number, w: number, d: number, paths: [number, number][][]) {
  const per = 160;
  return texture(
    w,
    d,
    (c) => {
      c.lineCap = c.lineJoin = 'round';
      for (const [color, width, dx, dy] of [
        ['#3a445a', 0.5, 3, 5],
        ['#030407', 0.46, 0, 0],
        ['#1a202d', 0.38, 3, 6],
      ] as const) {
        c.strokeStyle = color;
        c.lineWidth = width * per;
        c.beginPath();
        for (const path of paths) {
          path.forEach(([x, z], i) => {
            const px = (x - x0) * per + dx;
            const py = (z - z0) * per + dy;
            if (i) c.lineTo(px, py);
            else c.moveTo(px, py);
          });
        }
        c.stroke();
      }
    },
    per,
  );
}

/** The ground under an object: a contact shadow in the middle of a faint pool of light, or it would not show on black. */
export function blob() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const g = canvas.getContext('2d')!;
  const fade = g.createRadialGradient(64, 64, 6, 64, 64, 64);
  fade.addColorStop(0, 'rgba(3,4,7,0.9)');
  fade.addColorStop(0.4, 'rgba(24,29,41,0.75)');
  fade.addColorStop(0.7, 'rgba(26,32,45,0.4)');
  fade.addColorStop(1, 'rgba(26,32,45,0)');
  g.fillStyle = fade;
  g.fillRect(0, 0, 128, 128);
  return new CanvasTexture(canvas);
}

export type Platform = 'android' | 'ios';
export type Look = Platform | 'plain' | 'shared';

/**
 * The screen is two layers: a base with the title, and the rooms on top so they can arrive.
 * "android" is Material, "ios" is Liquid Glass, "plain" is this platform with nothing shared (greys) and
 * "shared" is the one Compose screen, in Material on both.
 */
export function screen(
  w: number,
  h: number,
  radius: number,
  camera: { w: number; h: number; y: number },
  platform: Platform,
  look: Look,
  layer: 'base' | 'rooms',
  s: Strings,
) {
  return texture(
    w,
    h,
    (c, cw, ch) => {
      const u = cw / 534;
      // The bar at the bottom belongs to the system, like the camera, so it follows the device. Drawn last on both layers.
      const homeBar = () => {
        const bar = platform === 'ios' ? 185 * u : 140 * u;
        c.fillStyle = TEXT;
        c.beginPath();
        c.roundRect((cw - bar) / 2, ch - 22 * u, bar, 7 * u, 3.5 * u);
        c.fill();
      };
      c.textBaseline = 'alphabetic';
      if (layer === 'base') {
        c.fillStyle = SCREEN;
        c.beginPath();
        c.roundRect(0, 0, cw, ch, radius * 300);
        c.fill();
        // The camera cut-out belongs to the device, so it stays when the screen is shared.
        c.fillStyle = '#000000';
        c.beginPath();
        c.roundRect(cw / 2 - camera.w * 150, (camera.y - camera.h / 2) * 300, camera.w * 300, camera.h * 300, camera.h * 150);
        c.fill();
        c.fillStyle = TEXT;
        const large = look === 'ios';
        line(c, s.screenTitle, 40 * u, (large ? 236 : 200) * u, (large ? 112 : 80) * u, cw - 80 * u, 800);
        homeBar();
        return;
      }
      const colour = look !== 'plain';
      const glassy = look === 'ios' || (look === 'plain' && platform === 'ios');
      // One size for all the names, small enough for the longest to stay clear of the arrow on iOS.
      const max = cw - (glassy ? 180 : 144) * u;
      c.font = `750 ${56 * u}px ${FONT}`;
      const size = 56 * u * Math.min(1, max / Math.max(...s.rooms.map((room) => c.measureText(room).width)));
      if (glassy) wash(c, cw, ch, radius * 300, u, colour);
      s.rooms.forEach((room, i) => {
        const y = (290 + i * 258) * u;
        if (glassy) {
          pane(c, 24 * u, y, cw - 48 * u, 232 * u, 66 * u, u, () => wash(c, cw, ch, radius * 300, u, colour));
          c.strokeStyle = SOFT;
          c.lineWidth = 9 * u;
          c.lineCap = c.lineJoin = 'round';
          c.beginPath();
          c.moveTo(cw - 90 * u, y + 90 * u);
          c.lineTo(cw - 64 * u, y + 116 * u);
          c.lineTo(cw - 90 * u, y + 142 * u);
          c.stroke();
        } else {
          c.fillStyle = colour ? CONTAINER : '#1d2330';
          c.beginPath();
          c.roundRect(24 * u, y, cw - 48 * u, 232 * u, 40 * u);
          c.fill();
          // The Material filled button, the stronger tone of the same colour.
          c.fillStyle = colour ? FILLED : '#4a5367';
          c.beginPath();
          c.roundRect(cw - 230 * u, y + 126 * u, 180 * u, 80 * u, 40 * u);
          c.fill();
          c.fillStyle = colour ? INK : TEXT;
          c.textAlign = 'center';
          line(c, s.book, cw - 140 * u, y + 181 * u, 44 * u, 150 * u);
          c.textAlign = 'left';
        }
        c.fillStyle = TEXT;
        line(c, room, 56 * u, y + 90 * u, size, max);
        c.fillStyle = TEXT;
        c.globalAlpha = 0.92;
        line(c, s.free, 56 * u, y + 181 * u, 48 * u, cw * 0.45, 650);
        c.globalAlpha = 1;
      });
      homeBar();
    },
    300,
  );
}

/** The soft wash the glass rows float over: lighter where logic is shared, faint where nothing is. */
function wash(c: CanvasRenderingContext2D, cw: number, ch: number, r: number, u: number, colour: boolean) {
  // Down the screen, beginning softly under the title.
  const g = c.createLinearGradient(0, 250 * u, 0, ch);
  const [a, b, d] = colour ? ['#222938', '#394257', '#4c566c'] : ['#181d29', '#232937', '#1c222e'];
  g.addColorStop(0, colour ? 'rgba(34,41,56,0)' : 'rgba(24,29,41,0)');
  g.addColorStop(0.12, a);
  g.addColorStop(0.6, b);
  g.addColorStop(1, d);
  c.save();
  c.beginPath();
  c.roundRect(0, 0, cw, ch, r);
  c.clip();
  c.fillStyle = g;
  c.fillRect(0, 250 * u, cw, ch - 250 * u);
  c.restore();
}

/** A pane of Liquid Glass: it lifts off the wash, bends it at the edges and catches light on its rim. */
function pane(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  u: number,
  behind: () => void,
) {
  const shape = () => {
    c.beginPath();
    c.roundRect(x, y, w, h, r);
  };
  c.save();
  c.shadowColor = 'rgba(0,0,0,0.55)';
  c.shadowBlur = 26 * u;
  c.shadowOffsetY = 10 * u;
  c.fillStyle = SCREEN;
  shape();
  c.fill();
  c.restore();
  c.save();
  shape();
  c.clip();
  // What is behind, magnified: the lens at the edges.
  c.translate(x + w / 2, y + h / 2);
  c.scale(1.12, 1.3);
  c.translate(-x - w / 2, -y - h / 2);
  behind();
  c.setTransform(1, 0, 0, 1, 0, 0);
  const frost = c.createLinearGradient(0, y, 0, y + h);
  frost.addColorStop(0, 'rgba(206,218,244,0.2)');
  frost.addColorStop(0.45, 'rgba(206,218,244,0.1)');
  frost.addColorStop(1, 'rgba(206,218,244,0.07)');
  c.fillStyle = frost;
  c.fillRect(x, y, w, h);
  c.restore();
  const rim = c.createLinearGradient(x, y, x + w, y + h);
  rim.addColorStop(0, 'rgba(222,231,250,0.75)');
  rim.addColorStop(0.5, 'rgba(222,231,250,0.14)');
  rim.addColorStop(1, 'rgba(255,255,255,0.5)');
  c.strokeStyle = rim;
  c.lineWidth = 7 * u;
  c.beginPath();
  c.roundRect(x + 3.5 * u, y + 3.5 * u, w - 7 * u, h - 7 * u, r - 3.5 * u);
  c.stroke();
}

/** The light the white core spills on the ground, soft on every side. */
export function caustic() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const g = canvas.getContext('2d')!;
  const colour = g.createLinearGradient(20, 0, 236, 0);
  colour.addColorStop(0, 'rgba(205,215,238,0.2)');
  colour.addColorStop(0.58, 'rgba(205,215,238,0.26)');
  colour.addColorStop(1, 'rgba(205,215,238,0.26)');
  g.fillStyle = colour;
  g.fillRect(0, 0, 256, 128);
  g.globalCompositeOperation = 'destination-in';
  g.translate(128, 64);
  g.scale(2, 1);
  const fade = g.createRadialGradient(0, 0, 16, 0, 0, 64);
  fade.addColorStop(0, '#000');
  fade.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = fade;
  g.fillRect(-64, -64, 128, 128);
  const t = new CanvasTexture(canvas);
  t.colorSpace = SRGBColorSpace;
  return t;
}
