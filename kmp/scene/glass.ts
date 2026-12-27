// One material for everything that can become shared code: matte dark grey when nothing is shared, then
// milky white glass, or flat white. The change is two uniforms, so nothing is recompiled on the way. The tones are
// read in world space, so halves that merge share one run of light.
import { Color, MeshPhysicalMaterial, ShaderChunk, Vector2, Vector4 } from 'three';

export const STOPS = ['#eef1f8', '#e3e8f2', '#d5dbe8'] as const;

/** The tones mix as they do in CSS, so they are passed as written, not as linear light. */
const srgb = (hex: string) => new Color().setStyle(hex, '');

const PARS = /* glsl */ `
uniform float uGlass;
uniform float uTint;
uniform vec2 uRange;
uniform vec4 uBox;
uniform vec3 uStops[3];
varying vec3 vAt;
varying vec3 vFace;
// How much of what is behind comes through. The page is black, so clear glass would be black too.
#define MILK 0.22
vec3 kmp(float t) {
  vec3 c = t < 0.58 ? mix(uStops[0], uStops[1], t / 0.58) : mix(uStops[1], uStops[2], (t - 0.58) / 0.42);
  return pow(c, vec3(2.2));
}
`;

// A little clearer in the middle than along the edges, as thick glass is. Dark labels sit on it.
const COLOUR = /* glsl */ `
float kmpAt = clamp((vAt.x - uRange.x) / (2.0 * uRange.y) + 0.5 - (vAt.y - 0.5) * 0.04, 0.0, 1.0);
vec3 kmpColour = kmp(kmpAt);
float kmpSide = uBox.y - abs(vAt.x - uBox.x);
float kmpRise = vAt.y - uBox.z;
float kmpEdge = min(kmpSide, min(kmpRise, uBox.w - vAt.y));
if (vFace.y > 0.7) kmpEdge = kmpSide;
// A side face is seen through the block's length, so it keeps its own clear middle.
if (abs(vFace.x) > 0.7) kmpEdge = min(kmpRise, uBox.w - vAt.y);
// Thin blocks keep a clear middle too: the deep edges shrink with the block.
float kmpTall = uBox.w - uBox.z;
float kmpDensity = mix(1.0, 0.975, smoothstep(0.02, min(0.34, kmpTall * 0.38), kmpEdge));
kmpDensity += 0.2 * (1.0 - smoothstep(0.0, min(0.42, kmpTall * 0.45), kmpRise));
if (vFace.y > 0.7) kmpDensity *= 0.93;
vec3 kmpGlass = mix(vec3(1.0), kmpColour, clamp(kmpDensity, 0.0, 1.0));
diffuseColor.rgb = mix(diffuseColor.rgb, mix(kmpColour, kmpGlass, uGlass), uTint);
`;

// What the light does on the surface: a bright rim where it enters, a second line inside it for the
// thickness, a deeper edge where it leaves and one soft reflection across the front.
const LIGHT = /* glsl */ `
float kmpBevel = smoothstep(0.02, 0.24, 1.0 - max(abs(vFace.x), max(abs(vFace.y), abs(vFace.z))));
float kmpLit = dot(vFace, normalize(vec3(-0.45, 0.78, 0.44)));
float kmpFront = smoothstep(0.9, 0.99, vFace.z);
// No rim or shade on the faces that meet in the middle: a label runs across that seam.
float kmpSeam = smoothstep(0.1, 0.3, abs(vFace.x)) * (1.0 - smoothstep(0.1, 0.2, abs(vAt.x - uBox.x)));
outgoingLight = mix(outgoingLight, kmpColour * 0.62, uGlass * kmpBevel * (1.0 - kmpSeam) * clamp((0.34 - kmpLit) * 1.3, 0.0, 0.7));
// The unlit side of the seam takes the tone of the front it belongs to.
outgoingLight = mix(outgoingLight, kmpColour * 0.8, uGlass * kmpSeam * kmpBevel);
float kmpShine = kmpBevel * (1.0 - kmpSeam) * clamp((kmpLit - 0.3) * 1.9, 0.0, 0.95);
kmpShine += kmpFront * 0.5 * (1.0 - smoothstep(0.008, 0.022, abs(kmpEdge - 0.085)));
float kmpSweep = (vAt.x - uBox.x) / max(uBox.y, 0.01) * 0.9 - (vAt.y - uBox.w) * 0.9;
kmpShine += kmpFront * 0.09 * (1.0 - smoothstep(0.0, 0.16, abs(kmpSweep + 0.2))) * smoothstep(0.1, 0.5, kmpRise / max(uBox.w - uBox.z, 0.01));
outgoingLight = mix(outgoingLight, vec3(1.0), uGlass * clamp(kmpShine, 0.0, 0.85));
`;

export function glassMat(color: string, roughness = 0.55) {
  const uniforms = {
    uGlass: { value: 0 },
    uTint: { value: 0 },
    /** Centre and half width the tones run across. */
    uRange: { value: new Vector2(0, 1) },
    /** The block the edges belong to: centre x, half width, bottom, top. */
    uBox: { value: new Vector4(0, 1, 0, 1) },
    uStops: { value: STOPS.map(srgb) },
  };
  const material = new MeshPhysicalMaterial({
    color,
    roughness,
    specularIntensity: 0.6,
    // Above zero from the start: crossing zero would recompile the shader.
    transmission: 1,
    thickness: 0.9,
    ior: 1.42,
    dispersion: 0.2,
  });
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vAt;\nvarying vec3 vFace;')
      .replace(
        '#include <project_vertex>',
        '#include <project_vertex>\nvAt = (modelMatrix * vec4(transformed, 1.0)).xyz;\nvFace = normalize(mat3(modelMatrix) * objectNormal);',
      );
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\n${PARS}`)
      .replace('#include <color_fragment>', `#include <color_fragment>\n${COLOUR}`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, 0.07, uGlass);')
      .replace(
        '#include <transmission_fragment>',
        ShaderChunk.transmission_fragment.replace('material.transmission = transmission;', 'material.transmission = transmission * uGlass * MILK;'),
      )
      .replace('#include <opaque_fragment>', `${LIGHT}\n#include <opaque_fragment>`);
  };
  material.customProgramCacheKey = () => 'kmp-glass';
  return {
    material,
    /** glass: 0 matte to 1 clear. tint: 0 its own colour to 1 white. */
    set(glass: number, tint: number) {
      uniforms.uGlass.value = glass;
      uniforms.uTint.value = tint;
    },
    range(x: number, half: number) {
      uniforms.uRange.value.set(x, Math.max(0.05, half));
    },
    box(x: number, half: number, bottom: number, top: number) {
      uniforms.uBox.value.set(x, half, bottom, top);
    },
  };
}

export type Glass = ReturnType<typeof glassMat>;
