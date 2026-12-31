// WebGL2 hero scene, drawn in three passes:
//   1. SCENE: dotted globe and market chart, lit floor, drifting light and the bird's
//      reflection, into a texture
//   2. GLASS: that texture, refracted and frosted by fluted glass on the left
//   3. EAGLE: the rigged bird in front of it all (see eagleRig.js)
//   4. EYE: close up, the bird's eye in full detail, and the light inside it
// Scrolling moves the camera into the eye, through darkness, to the next section.
// Slow GPUs get passes 1 and 2 at a lower resolution; the bird stays sharp.
// Shader coordinates are CSS pixels with y pointing down.

import { createEagle, RIG_FRAG, RIG_VERT } from './eagleRig';
import { readLand } from './landMap';

export const GLASS_SPLIT = 0.484; // share of the hero width covered by glass

// The journey, in shares of the pinned scroll
const FILLED = 0.64; // the iris fills the screen
const LIGHT = [0.46, 0.78]; // darkness opens from the pupil, edged with blue light
const REVEAL = [0.81, 1]; // the darkness dissolves over the next section
const PACE = 1.1; // the camera's top speed, in journeys per second
// About 60 frames a second at most: 120/144 Hz screens would otherwise draw twice as often for
// no visible gain. 75 Hz screens still get every frame.
const MIN_FRAME = 12.5; // ms
const EAGLE_WAIT = 1500; // ms the opening waits for the bird's picture, so both appear together
const BACKDROP_PIXELS = 2.4e6; // most CSS-px-sized pixels the frosted backdrop is drawn at
const BACKDROP_DPR = 1.5; // the frost hides anything finer
const WEAK_SCALE = 0.75; // of the resolution, on weak graphics chips and until a chip has proved itself
const STEADY_FRAMES = 40; // at full speed, before the backdrop goes up to full resolution
const ARRIVAL = 0.8; // seconds the bird takes to fly in
const GLASS_IN = 0.65; // seconds the glass takes to slide in
const STRIP_PIXELS = 1e6; // most pixels sent to the GPU in one go
const WEAK_CHIP = /swiftshader|llvmpipe|basic render|intel.*\bu?hd graphics|mali-(4|t|g3|g5)|adreno\D*[3-5]\d\d\b|powervr/i;
const MAX_FLUTES = 10; // glass strips on the left
const MIN_FLUTE = 45; // CSS px, roughly; narrow screens get fewer strips instead of thinner ones

const VERT = `#version 300 es
in vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }`;

const SCENE = `#version 300 es
precision highp float;
uniform vec2 uRes;
uniform float uDpr, uTime, uFloor;
uniform vec3 uStage;          // centre x, centre y, size
uniform vec2 uMouse;          // -1..1
uniform vec4 uWind[7], uMotes[16];
uniform vec4 uShadow;         // x, y, half width, strength
uniform vec4 uView;           // camera: point it closes in on, 1 / zoom, brightness
uniform vec2 uViewTo;         // where that point sits on screen
uniform sampler2D uLand;      // world map: 1 for land
out vec4 o;

float blob(vec2 p, vec2 c, vec2 r) { vec2 d = (p - c) / r; return exp(-dot(d, d)); }
float random(float x) { return fract(sin(x * 127.1) * 43758.5453); }
// height of the market at t (0..1 across the hero), as a share of the chart
float market(float t) { return 0.74 - 0.56 * pow(clamp(t, 0.0, 1.2), 1.35) + sin(t * 13.0) * 0.04; }

// dotted world, turning slowly; q runs -1..1 across it, R is its radius in px
vec3 globe(vec3 col, vec2 q, float R, float quiet) {
  float r = length(q);
  float rim = (r - 1.0) / 0.12;
  col += vec3(0.12, 0.38, 1.0) * exp(-rim * rim) * 0.42 * smoothstep(0.4, -0.9, q.y + q.x * 0.2);
  if (r >= 1.0) return col;
  // tilted towards the viewer, so the northern continents show above the bird
  vec3 s = vec3(q.x, -q.y, sqrt(1.0 - r * r));
  s = vec3(s.x, s.y * 0.985 + s.z * 0.174, s.z * 0.985 - s.y * 0.174);
  float lat = asin(clamp(s.y, -1.0, 1.0));
  float ring = cos(lat);
  float lon = atan(s.x, s.z) - uTime * 0.03 + 0.5;
  // rows of evenly spaced dots, a whole number to each row
  float gap = max(0.034, 9.0 / R);
  float row = floor(lat / gap) + 0.5;
  float count = max(6.0, floor(6.28318 * cos(row * gap) / gap));
  float turn = lon / 6.28318 * count;
  vec2 cell = vec2((fract(turn) - 0.5) / count * 6.28318 * ring, lat - row * gap) * R;
  vec2 at = vec2(fract((floor(turn) + 0.5) / count + 0.5), 0.5 - row * gap / 3.14159);
  float land = textureLod(uLand, at, 0.0).r;
  float spot = smoothstep(3.6, 1.8, length(cell));
  float shade = 0.30 + 0.85 * smoothstep(0.7, -0.8, q.y + q.x * 0.15);
  col = mix(col, vec3(0.010, 0.035, 0.11) + vec3(0.015, 0.06, 0.18) * shade, 0.72);
  col += mix(vec3(0.028, 0.077, 0.198), vec3(0.31, 0.60, 0.92), land) * spot * shade * quiet;
  // meridians and parallels, every 30 degrees
  float line = min(abs(fract(lon / 0.5236) - 0.5) * ring, abs(fract(lat / 0.5236) - 0.5)) * 0.5236 * R;
  col += vec3(0.2, 0.45, 0.9) * exp(-line * line * 0.9) * 0.18 * shade * quiet;
  return col + vec3(0.25, 0.58, 1.0) * pow(r, 9.0) * 0.55 * shade;
}

// candles and trend line; area: left, top, width, height
vec3 chart(vec2 px, vec4 area, float from) {
  vec2 p = px - area.xy;
  float t = p.x / area.z;
  float shown = smoothstep(from, from + 0.24, t);
  if (shown <= 0.0) return vec3(0.0);
  float w = clamp(area.z * 0.02, 15.0, 44.0);
  vec3 sum = vec3(0.0);
  float mid = floor(p.x / w);
  for (float i = mid - 1.0; i <= mid + 1.0; i++) {
    float tall = area.w * (0.026 + 0.07 * random(i * 3.7 + 3.0)) * (1.0 + 0.14 * sin(uTime * 1.3 + i * 2.4));
    float y = market((i + 0.5) * w / area.z) + (random(i + 3.0) - 0.5) * 0.12 + 0.006 * sin(uTime * 0.9 + i * 1.7);
    vec2 q = vec2(p.x - (i + 0.5) * w, p.y - y * area.w);
    vec3 tint = random(i * 9.1 + 9.0) < 0.22 ? vec3(1.0, 0.64, 0.25) : vec3(0.20, 0.54, 1.0);
    vec2 b = abs(q) - vec2(w * 0.30, tall);
    float body = smoothstep(0.9, -0.9, max(b.x, b.y));
    float wick = smoothstep(0.9, -0.9, max(abs(q.x) - 1.1, abs(q.y) - tall * 2.0));
    vec2 g = q / vec2(w * 0.8, tall * 2.4);
    sum += tint * (body * (0.40 + 0.60 * smoothstep(tall, -tall, q.y)) + wick * 0.6 + exp(-dot(g, g) * 1.6) * 0.18);
  }
  // the trend, with a glint running along it
  float slope = (market(t + 0.002) - market(t - 0.002)) * area.w / (0.004 * area.z);
  float e = abs(p.y - (market(t) - 0.02) * area.w) / sqrt(1.0 + slope * slope);
  float glint = (t - mix(from - 0.1, 1.3, fract(uTime * 0.10))) / 0.035;
  sum = sum * 0.62 + vec3(0.6, 0.84, 1.0) * (exp(-e * e * 0.35) * 0.9 + exp(-e / 14.0) * (0.25 + 0.55 * exp(-glint * glint)));
  return sum * shown;
}

void main() {
  vec2 px = vec2(gl_FragCoord.x, uRes.y * uDpr - gl_FragCoord.y) / uDpr;
  px = uView.xy + (px - uViewTo) * uView.z;
  vec2 n = px / uRes;
  float unit = uStage.z;

  // backdrop
  vec3 col = vec3(0.006, 0.014, 0.045);
  col += vec3(0.17, 0.33, 0.52) * blob(n, vec2(0.22 + 0.02 * sin(uTime * 0.3), 0.22), vec2(0.28, 0.30)) * 0.85;
  col += vec3(0.03, 0.08, 0.20) * blob(px, uStage.xy, vec2(unit * 0.62));

  // globe and chart: right of the copy, or on narrow screens around the bird below it
  bool beside = uStage.x > uRes.x * 0.51;
  vec2 centre = uStage.xy + (beside ? vec2(0.36, 0.06) : vec2(0.0, -0.02)) * unit;
  float radius = unit * (beside ? 0.60 : 0.54);
  float quiet = mix(0.45, 1.0, smoothstep(60.0, 150.0, px.y)); // dimmer behind the navigation
  if (px.y < uFloor + 2.0) {
    col = globe(col, (px - centre) / radius, radius, quiet);
    float top = beside ? 0.0 : uStage.y - unit * 0.62;
    col += chart(px, vec4(0.0, top, uRes.x, uFloor - top), beside ? 0.36 : 0.0) * quiet;
  }

  // floor
  float d = (px.y - uFloor) / unit;
  float breathe = 0.94 + 0.06 * sin(uTime * 0.7);
  float rise = smoothstep(-0.20, 0.0, d);
  col = mix(col, vec3(0.30, 0.43, 0.68), rise * 0.75);
  col = mix(col, vec3(0.07, 0.13, 0.27), smoothstep(0.02, 0.22, d) * 0.85);
  float across = blob(vec2(n.x, 0.0), vec2(0.6, 0.0), vec2(0.62, 1.0));
  col += vec3(0.62, 0.70, 0.80) * exp(-d * d * 210.0) * across * breathe;

  // lines running away across the floor
  if (px.y > uFloor) {
    float z = uRes.y * 0.35 / (px.y - uFloor + 6.0);
    float g = abs(fract((px.x - uStage.x) * z / 92.0) - 0.5) / z * 92.0;
    col += vec3(0.35, 0.6, 1.0) * exp(-g * g * 0.8) * 0.26 * smoothstep(0.0, 40.0, px.y - uFloor);
  }

  // the bird's shadow
  col *= 1.0 - uShadow.w * blob(px, uShadow.xy, vec2(uShadow.z, uShadow.z * 0.085) + 1.0);

  // light streaks: x, y, length, strength
  for (int i = 0; i < 7; i++) {
    vec4 w = uWind[i];
    float dy = px.y - w.y - 9.0 * sin(px.x * 0.008 + float(i));
    float along = (px.x - w.x) / w.z;
    if (abs(dy) > 3.0 || along < 0.0 || along > 1.0) continue;
    col += vec3(0.45, 0.68, 1.0) * smoothstep(0.0, 0.12, along) * smoothstep(1.0, 0.12, along) * exp(-dy * dy * 1.2) * w.w;
  }

  // drifting light motes: x, y, radius, strength
  for (int i = 0; i < 16; i++) {
    vec4 m = uMotes[i];
    vec2 q = (px - m.xy) / m.z;
    float dd = dot(q, q);
    if (dd < 9.0) col += vec3(0.45, 0.7, 1.0) * exp(-dd * 0.7) * m.w;
  }
  o = vec4(clamp(col * uView.w, 0.0, 1.0), 1.0);
}`;

const GLASS = `#version 300 es
precision highp float;
uniform vec2 uRes, uMouse;
uniform float uDpr, uTime, uSplit, uFlute;
uniform float uHover[${MAX_FLUTES}]; // 0..1 per flute, counted from the pane's edge
uniform sampler2D uScene;
out vec4 o;

float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

vec3 scene(vec2 px, float lod) {
  return textureLod(uScene, vec2(px.x, uRes.y - px.y) / uRes, lod).rgb;
}

void main() {
  vec2 px = vec2(gl_FragCoord.x, uRes.y * uDpr - gl_FragCoord.y) / uDpr;
  float edge = uSplit * uRes.x;
  float grain = hash(gl_FragCoord.xy);
  vec3 col;

  if (px.x < edge) {
    // measured from the pane's edge, so the flutes slide in with it
    float k = (px.x - edge) / uFlute;
    float x = fract(k);
    float u = x * 2.0 - 1.0;
    float hover = uHover[clamp(int(-floor(k)) - 1, 0, ${MAX_FLUTES - 1})];
    // a hovered flute lifts the light behind it, most in the middle of the rib
    float lift = hover * uRes.y * 0.075 * (1.0 - 0.35 * u * u);

    // half-cylinder lens: bends harder towards each rib
    float curve = u / sqrt(1.35 - u * u);
    float shift = curve * uFlute * 0.80;
    float radius = uFlute * 0.34; // deep frost: only soft light and colour come through
    float lod = log2(max(radius * uDpr * 0.75, 1.0));

    // 12 frosted taps spread over the spectrum: blur and dispersion together
    vec3 sum = vec3(0.0), wsum = vec3(0.0);
    float spin = grain * 0.7;
    for (int i = 0; i < 12; i++) {
      float f = (float(i) + 0.5) / 12.0;
      float a = float(i) * 2.39996 + spin;
      vec2 off = vec2(cos(a), sin(a)) * sqrt(f) * radius;
      float hue = fract(float(i) * 0.61803);
      vec3 w = 0.45 + max(vec3(0.0), 1.0 - abs(hue - vec3(0.1, 0.5, 0.9)) * 2.4);
      sum += scene(px + off + vec2(shift * (0.90 + 0.20 * hue) * (1.0 + 0.5 * hover), lift), lod) * w;
      wsum += w;
    }
    col = sum / wsum;

    // body of the glass: shaded on one side of the rib, lit on the other
    col *= mix(0.45, 1.14, smoothstep(0.0, 0.85, x));

    // hover: the strip glows from within and its ribs catch the light
    col *= 1.0 + 0.55 * hover;
    col += vec3(0.05, 0.13, 0.30) * hover * (0.35 + 0.65 * smoothstep(0.0, 1.0, px.y / uRes.y)) * (1.0 - 0.6 * u * u);

    // rib highlight, brighter near the pointer and where the sweep passes
    float px1 = 1.0 / uFlute;
    float rib = smoothstep(1.0 - 2.2 * px1, 1.0 - 0.6 * px1, x);
    float groove = 1.0 - smoothstep(0.0, 5.0 * px1, x);
    float sweepX = mix(-0.5, 1.5, fract(uTime * 0.085)) * edge;
    float sw = (px.x + px.y * 0.28 - sweepX) / (uFlute * 2.0);
    float sweep = exp(-sw * sw);
    vec2 mp = (uMouse * 0.5 + 0.5) * uRes;
    float near = exp(-dot(px - mp, px - mp) / (uFlute * uFlute * 9.0));
    float spec = exp(-pow((x - 0.80) / 0.11, 2.0));
    col *= 1.0 - 0.35 * groove;
    col += vec3(0.62, 0.80, 1.0) * rib * (0.13 + 0.35 * sweep + 0.35 * near + 0.45 * hover);
    col += vec3(0.50, 0.70, 1.0) * spec * (0.02 + 0.13 * sweep + 0.10 * near);

    // room reflected in the polished surface: each rib is a small curved mirror
    float nx = u * 0.92;
    float fresnel = 0.05 + 0.95 * pow(1.0 - sqrt(1.0 - nx * nx), 2.0);
    float tall = smoothstep(1.0, 0.15, px.y / uRes.y);
    float side = uMouse.x * 0.10;
    // one glossy highlight per rib: a crisp core inside a wide soft glow
    float g = u - 0.58 - side;
    float core = exp(-pow(g / 0.045, 2.0)) * (0.30 + 0.70 * tall);
    float glow = exp(-pow(g / 0.24, 2.0)) * (0.35 + 0.65 * tall);
    float back = exp(-pow((u + 0.80 - side) / 0.05, 2.0)) * tall;
    col += vec3(0.66, 0.83, 1.0) * (core * 0.26 + glow * 0.13 + back * 0.09) * (1.0 + 1.0 * hover);
    // a slanted window reflection, broken into steps by the ribs
    float slant = (px.x + curve * uFlute * 0.9 + px.y * 0.55) / uRes.y - 0.12 * uMouse.x;
    float glare = smoothstep(0.34, 0.36, slant) * smoothstep(0.62, 0.60, slant) + 0.6 * smoothstep(0.67, 0.68, slant) * smoothstep(0.75, 0.74, slant);
    col += vec3(0.45, 0.66, 1.0) * glare * (0.035 + 0.10 * fresnel) * tall;
    col += vec3(0.25, 0.45, 0.80) * fresnel * 0.16;

    // light splits where two ribs meet
    col += vec3(0.10, 0.45, 0.75) * exp(-pow((x - 0.035) / 0.018, 2.0)) * 0.30;
    col += vec3(0.55, 0.42, 0.75) * exp(-pow((x - 0.955) / 0.014, 2.0)) * 0.22;

    // keep the copy readable
    col *= mix(0.72, 0.95, smoothstep(0.0, edge, px.x));
    col *= 1.0 - 0.42 * smoothstep(0.80, 1.0, px.y / uRes.y);
    col += (grain - 0.5) * 0.014;

    // polished edge of the pane
    float rim = edge - px.x;
    col += vec3(0.75, 0.88, 1.0) * (1.0 - smoothstep(0.4, 1.8, rim)) * 0.5;
  } else {
    col = scene(px, 0.0);
    col *= 1.0 - 0.42 * exp(-(px.x - edge) / 16.0) * step(1.0, edge); // shadow cast by the pane
    col += (grain - 0.5) * 0.008;
  }
  o = vec4(col, 1.0);
}`;

// Output is premultiplied, to be blended over the bird
const EYE = `#version 300 es
precision highp float;
uniform vec2 uRes, uAt;                  // the eye's place on screen
uniform float uDpr, uTime, uRadius;      // iris radius
uniform float uDetail, uReach, uLight;   // 0..1; screen's half diagonal; 0..1
uniform float uDissolve;                 // 0..1, as it clears into the next section
uniform float uTravel;                   // 0..1, how far the journey has gone, up to the reveal
out vec4 o;

float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
// fine threads running outwards; dir is a unit vector, so there is no seam
float threads(vec2 dir, float d, float n) {
  return noise(dir * n + d * vec2(1.7, -1.3)) * 0.6 + noise(dir * n * 2.3 - d * vec2(2.9, 2.1)) * 0.4;
}

void main() {
  vec2 px = vec2(gl_FragCoord.x, uRes.y * uDpr - gl_FragCoord.y) / uDpr - uAt;
  vec2 q = px / uRadius;
  float d = length(q);
  vec2 dir = q / max(d, 1e-4);

  // the pupil sits a little up and to the right, as in the artwork
  vec2 pq = q - vec2(0.10, -0.12) * (1.0 - smoothstep(0.0, 1.0, uLight * 2.0));
  float pd = length(pq);
  float far = pd * uRadius; // the light starts in the pupil
  float ragged = 0.35 + 0.018 * (threads(dir, 0.0, 9.0) - 0.5);
  float pupil = smoothstep(ragged + 0.05, ragged - 0.03, pd);

  // iris: a deep layer and a raised one in front of it
  float deep = threads(dir, d * 0.8, 10.0);
  float raised = smoothstep(0.50, 0.78, threads(dir, d * 1.6 + 4.0, 21.0));
  float t = clamp((d - 0.35) / 0.65, 0.0, 1.0);
  vec3 iris = mix(vec3(0.02, 0.13, 0.50), vec3(0.16, 0.50, 1.0), deep);
  iris += vec3(0.45, 0.72, 1.0) * raised * (1.0 - 0.6 * t) * 0.75;
  // glowing collar round the pupil, strongest at the lower left
  float side = 0.62 + 0.38 * dot(dir, normalize(vec2(-0.6, 0.8)));
  iris += vec3(0.62, 0.86, 1.0) * exp(-pow((d - 0.56) / 0.17, 2.0)) * side * (0.65 + 0.5 * deep);
  // the bowl of the iris: shaded above by the lid, lit below
  iris *= 0.72 + 0.42 * smoothstep(-0.9, 0.8, q.y);
  iris *= 1.0 - 0.82 * smoothstep(0.80, 1.02, d);

  vec3 col = mix(iris, vec3(0.012, 0.055, 0.22) + vec3(0.06, 0.26, 0.75) * exp(-pd * pd * 26.0), pupil);
  // cornea: soft window reflection
  vec2 w = (q - vec2(-0.34, -0.40)) * mat2(0.94, 0.34, -0.34, 0.94);
  col += vec3(0.75, 0.88, 1.0) * smoothstep(0.17, 0.09, length(w * vec2(1.0, 1.7))) * 0.55;
  // blue light in the socket around it
  vec3 socket = vec3(0.03, 0.16, 0.55) * exp(-(d - 1.0) * 3.2) + vec3(0.10, 0.36, 0.90) * exp(-pow((d - 1.42) / 0.07, 2.0)) * side * 0.5;
  col = mix(col, socket, smoothstep(0.97, 1.05, d));

  // the lid cuts across the top; the artwork shows from there on
  float lid = dot(q, normalize(vec2(0.50, -0.87)));
  float a = uDetail * (1.0 - smoothstep(1.02, 1.30, d)) * (1.0 - smoothstep(0.92, 1.12, lid) * smoothstep(0.9, 1.05, d));

  // the rest of the head falls into shadow, tinted by the eye
  float dark = uDetail * 0.30 * smoothstep(2.0, 9.0, d);
  float A = 1.0 - (1.0 - a) * (1.0 - dark);
  vec3 C = col * a + vec3(0.05, 0.20, 0.60) * exp(-d * 0.75) * uDetail * (1.0 - a) * 0.5;

  // darkness, from the centre outwards (white is how far it has covered).
  // Ink bloom: its edge ripples and flows like ink in water, calming as it fills the screen.
  float spreading = smoothstep(0.0, 0.3, uLight) * (1.0 - smoothstep(0.7, 1.0, uLight));
  float ink = threads(dir, uTime * 0.22, 6.0) * 0.65 + threads(dir, uTime * 0.37 + 9.0, 15.0) * 0.35;
  float inkFar = far * (1.0 + (ink - 0.5) * 0.7 * spreading);
  float grown = uLight * uLight * 1.9 * uReach + 1.0;
  float white = smoothstep(grown, grown * 0.30, inkFar) * smoothstep(0.0, 0.12, uLight);
  float halo = exp(-inkFar / (grown * 0.9)) * smoothstep(0.0, 0.25, uLight) * 0.55;
  white = max(clamp(white + halo * (1.0 - white), 0.0, 1.0), smoothstep(0.82, 1.0, uLight));
  // its thin edge glows blue; the core is the next section's black (#05080e), so the hand-over is seamless
  vec3 light = mix(vec3(0.10, 0.36, 0.90), vec3(0.0196, 0.0314, 0.0549), smoothstep(0.1, 0.85, white));
  light = mix(light, vec3(0.0196, 0.0314, 0.0549), uDissolve);
  o = vec4(mix(C, light, pow(white, 0.7)), mix(A, 1.0, white));

  // Warp streaks: thin rays of light rushing outwards past the camera while it travels in.
  // Scrolling pushes them faster; they stop as the next section arrives.
  float warp = smoothstep(0.12, 0.45, uTravel) * (1.0 - smoothstep(0.78, 0.98, uTravel));
  if (warp > 0.0) {
    float turn = atan(dir.y, dir.x) / 6.2831853 + 0.5;
    float lane = turn * 150.0;
    float pick = hash(vec2(floor(lane), 7.0));
    float thin = 1.0 - smoothstep(0.0, 0.16, abs(fract(lane) - 0.5));
    float run = fract(log(max(far, 1.0)) * 1.3 - uTime * (0.9 + pick) - uTravel * 5.0 - pick * 13.0);
    float dash = smoothstep(0.0, 0.04, run) * smoothstep(0.42, 0.06, run);
    float streak = thin * dash * step(0.55, pick) * smoothstep(24.0, 160.0, far) * warp;
    vec3 ray = mix(vec3(0.35, 0.65, 1.0), vec3(0.85, 0.94, 1.0), smoothstep(0.85, 1.0, pick));
    o.rgb += ray * streak * 0.85;
  }

  // Stardust: sparkles of the site's blue and gold, densest along the spreading edge, drifting
  // in the dark and settling as the next section arrives.
  float dusk = clamp(white * 0.7 + white * (1.0 - white) * 3.2, 0.0, 1.0) * (1.0 - uDissolve);
  if (dusk > 0.0) {
    vec2 sp = px + uAt + vec2(sin(uTime * 0.31) * 14.0, -uTime * 16.0);
    vec2 cell = floor(sp / 44.0);
    float h = hash(cell);
    if (h > 0.62) {
      vec2 at = (vec2(hash(cell + 3.1), hash(cell + 7.7)) - 0.5) * 30.0;
      vec2 k = sp - (cell + 0.5) * 44.0 - at;
      float twinkle = 0.35 + 0.65 * pow(0.5 + 0.5 * sin(uTime * (2.0 + h * 3.0) + h * 40.0), 3.0);
      float size = 0.9 + 1.4 * hash(cell + 1.3);
      float star = exp(-dot(k, k) / (size * size));
      // the brightest few wear a four-pointed glint
      float glint = step(0.9, h) * (exp(-abs(k.y) * 1.4) * exp(-abs(k.x) / 7.0) + exp(-abs(k.x) * 1.4) * exp(-abs(k.y) / 7.0)) * 0.6;
      vec3 tint = hash(cell + 5.5) < 0.25 ? vec3(1.0, 0.74, 0.36) : vec3(0.62, 0.84, 1.0);
      o.rgb += tint * (star + glint) * twinkle * dusk;
    }
  }
}`;

// Starts compiling; asking for the result before the driver is done would stall the page
function compile(gl, fragment, vertex = VERT) {
    const prog = gl.createProgram();
    [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]].forEach(([type, source]) => {
        const shader = gl.createShader(type);
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        gl.attachShader(prog, shader);
        gl.deleteShader(shader);
    });
    gl.bindAttribLocation(prog, 0, 'p');
    gl.linkProgram(prog);
    return prog;
}

function isWeak(gl) {
    const info = gl.getExtension('WEBGL_debug_renderer_info');
    return WEAK_CHIP.test(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
}

function program(gl, prog) {
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        const log = [gl.getProgramInfoLog(prog), ...gl.getAttachedShaders(prog).map((s) => gl.getShaderInfoLog(s))].join('\n');
        gl.deleteProgram(prog);
        throw new Error(`Hero shader failed: ${log}`);
    }
    const uniforms = {};
    const count = gl.getProgramParameter(prog, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < count; i++) {
        const { name } = gl.getActiveUniform(prog, i);
        uniforms[name] = gl.getUniformLocation(prog, name);
    }
    return { prog, u: uniforms };
}

const fract = (n) => n - Math.floor(n);
const rand = (i, salt) => fract(Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453);

const easeOut = (t) => 1 - Math.pow(1 - t, 4);
const smooth = (a, b, v) => {
    const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
    return t * t * (3 - 2 * t);
};

/**
 * @param canvas  canvas that fills the hero
 * @param stage   element whose box says what the light is centred on; its lower edge sets the floor
 * @param track   tall wrapper the hero is pinned in; its scroll moves the camera
 * @param art     the eagle's pictures: { layers, layersHd, head, eye }
 * @returns {{ leave(): boolean, destroy(): void }} leave() plays the journey, or returns false if it cannot
 * Throws when WebGL2 is unavailable.
 */
export function createGlassScene({ canvas, stage, track, art, reducedMotion, onReady, onFail }) {
    const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
    if (!gl) throw new Error('WebGL2 is not available');

    // All four compile at once, in the background where the browser allows it
    const parallel = gl.getExtension('KHR_parallel_shader_compile');
    const pending = [compile(gl, SCENE), compile(gl, GLASS), compile(gl, EYE), compile(gl, RIG_FRAG, RIG_VERT)];
    const compiled = (prog) => !parallel || gl.getProgramParameter(prog, parallel.COMPLETION_STATUS_KHR);
    let scenePass, glassPass, eyePass, rigPass;
    let started = false;
    let waiting = 0; // animation frame while the shaders compile
    let opening = 0; // timer: opens without the bird when its picture is slow
    const hero = canvas.parentElement;
    let eagle = null;
    let shadow = [0, 0, 1, 0];
    let progress = 0; // through the pinned scroll, 0..1
    let camera = { eye: { x: 0, y: 0, depth: 0, radius: 1 }, to: [0, 0], zoom: 1, reach: 1 };
    let playing = 0; // animation frame of leave()
    let arrived = 0; // 0..1 while the bird flies in, once its picture has loaded

    const screen = gl.createVertexArray();
    gl.bindVertexArray(screen);
    const quad = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quad);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    // The world map keeps texture unit 3 to itself
    const land = gl.createTexture();
    const world = readLand();
    gl.activeTexture(gl.TEXTURE3);
    gl.bindTexture(gl.TEXTURE_2D, land);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, world.width, world.height, 0, gl.RED, gl.UNSIGNED_BYTE, world.pixels);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.activeTexture(gl.TEXTURE0);

    const target = gl.createTexture();
    const fbo = gl.createFramebuffer();
    const pane = gl.createRenderbuffer(); // the finished backdrop, when below full resolution
    const paneFbo = gl.createFramebuffer();

    let dead = false;
    let destroyed = false;
    let visible = true;
    let raf = 0;
    let width = 1;
    let height = 1;
    let heroHeight = 1; // the canvas may reach below the hero, for when a phone's address bar goes away
    let dpr = 1; // of the canvas, and so of the bird
    let soft = 1; // of the backdrop
    let backdrop = [1, 1];
    let box = [0, 0, 1];
    let floor = 0;
    let roof = 0; // top of the space the bird has when it flies below the copy
    let copy = 0; // right edge of the headline, which the wing must not cross
    const weak = isWeak(gl);
    let quality = reducedMotion ? 1 : WEAK_SCALE; // starts low; raised once if the frames are steady
    let mayRaise = !weak && !reducedMotion;
    let steady = 0; // frames in a row at full speed
    let sampled = 0;
    let samples = 0;
    let tooSlow = false;
    let time = 0;
    let last = 0;
    let intro = reducedMotion ? 1 : 0;
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const hover = new Float32Array(MAX_FLUTES);
    let pointerX = null; // CSS px inside the hero, or null when outside

    const clampParams = () => {
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    };

    const wind = new Float32Array(7 * 4);
    const motes = new Float32Array(16 * 4);

    const moveParticles = () => {
        const [cx, cy, unit] = box;
        for (let i = 0; i < 7; i++) {
            const seed = rand(i, 3.3);
            const run = fract(time * (0.22 + 0.16 * seed) + rand(i, 7.1));
            wind.set([
                cx + unit * (0.95 - 1.8 * run),
                cy + unit * (0.11 * i - 0.38),
                unit * (0.16 + 0.16 * seed),
                Math.sin(run * Math.PI) * 0.34,
            ], i * 4);
        }
        for (let i = 0; i < 16; i++) {
            const sx = rand(i, 1.7);
            const sy = rand(i, 9.2);
            const life = fract(sy + time * (0.018 + 0.022 * sx));
            motes.set([
                cx + (sx - 0.42) * unit * 1.35 + Math.sin(time * 0.5 + i) * 16 + mouse.x * (6 + 18 * sy),
                floor + (cy - unit * 0.5 - floor) * life + mouse.y * (6 + 18 * sy),
                1 + 1.8 * rand(i, 4.4),
                Math.sin(life * Math.PI) * 0.8,
            ], i * 4);
        }
    };

    const fluteWidth = () => {
        const pane = GLASS_SPLIT * width;
        return pane / Math.min(MAX_FLUTES, Math.max(3, Math.round(pane / MIN_FLUTE)));
    };

    // Quick to rise, slow to settle: moving across leaves a wave behind
    const moveHover = (dt) => {
        const flute = fluteWidth();
        const edge = GLASS_SPLIT * width;
        for (let i = 0; i < MAX_FLUTES; i++) {
            const centre = edge - (i + 0.5) * flute;
            const d = pointerX === null || pointerX > edge ? Infinity : (pointerX - centre) / flute;
            const goal = Math.exp(-d * d * 0.55);
            hover[i] += (goal - hover[i]) * (1 - Math.exp(-dt * (goal > hover[i] ? 11 : 2.4)));
        }
    };

    // ── The journey into the eye ──
    const journey = parseFloat(getComputedStyle(track).getPropertyValue('--journey')) || 300;
    const scrolled = () => {
        const pinnedAt = Math.min(0, window.innerHeight - heroHeight);
        return Math.min(1, Math.max(0, (pinnedAt - track.getBoundingClientRect().top) / journey));
    };

    // The parts of the page that follow along; written only when they change
    const shown = {};
    const style = (name, value) => {
        if (shown[name] === value) return;
        shown[name] = value;
        hero.style.setProperty(name, value);
    };

    const moveCamera = (dt) => {
        if (reducedMotion) return;
        const goal = scrolled();
        // The scroll is short, so the camera keeps its own pace: smooth between
        // wheel clicks, and about a second for the whole way however hard the flick
        const step = (goal - progress) * (1 - Math.exp(-dt * 10));
        progress += Math.min(dt * PACE, Math.max(-dt * PACE, step));
        if (Math.abs(goal - progress) < (goal === 1 ? 0.015 : 0.002)) progress = goal;
        if (progress > 0) refineSoon(); // the journey has begun: the close-ups are needed now
        guardWheel(progress < 0.93); // the next section shows through from here

        const leave = smooth(0.01, 0.17, progress);
        style('--leave', leave.toFixed(3));
        style('pointer-events', leave > 0.5 ? 'none' : 'auto');
        style('opacity', (1 - smooth(REVEAL[0], REVEAL[1], progress)).toFixed(3));
        style('visibility', progress >= 1 ? 'hidden' : 'visible');

        // tells the header what is behind it: dark all the way, the journey now ends in black
        const tone = 'dark';
        if (hero.dataset.navTone !== tone) hero.dataset.navTone = tone;
    };

    const moveEagle = (dt) => {
        moveCamera(dt);
        const view = Math.min(height, window.innerHeight);
        const centre = [width / 2, Math.max(0, heroHeight - view) + view / 2];
        const reach = Math.hypot(width, view) / 2;
        if (!eagle) {
            camera = { ...camera, to: centre, reach, eye: { ...camera.eye, x: centre[0], y: centre[1] } };
            return;
        }
        arrived = reducedMotion ? 1 : Math.min(1, arrived + dt / ARRIVAL);
        const now = eagle.update({ calm: smooth(0, 0.3, progress), time, dt, width, height, box, floor, roof, clear: GLASS_SPLIT * width, copy, arrived, still: reducedMotion });
        shadow = now.shadow;
        // Equal scroll steps magnify by equal factors, which feels like steady travel
        const t = Math.min(progress / FILLED, 1.2);
        const travel = t < 1 ? t * (0.55 + 0.45 * t) : 1 + (t - 1) * 1.45;
        const zoom = Math.exp(Math.log((reach * 1.12) / now.eye.radius) * travel);
        const aim = smooth(0, 0.42, progress);
        camera = {
            eye: now.eye,
            to: [now.eye.x + (centre[0] - now.eye.x) * aim, now.eye.y + (centre[1] - now.eye.y) * aim],
            zoom,
            reach,
        };
    };

    const drawEye = (radius) => {
        const { u } = eyePass;
        gl.useProgram(eyePass.prog);
        gl.bindVertexArray(screen);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        gl.uniform2f(u.uRes, width, height);
        gl.uniform1f(u.uDpr, dpr);
        gl.uniform2f(u.uAt, ...camera.to);
        gl.uniform1f(u.uRadius, radius);
        gl.uniform1f(u.uDetail, eagle ? smooth(38, 130, radius) : 0);
        gl.uniform1f(u.uReach, camera.reach);
        gl.uniform1f(u.uLight, Math.min(1, Math.max(0, (progress - LIGHT[0]) / (LIGHT[1] - LIGHT[0]))));
        gl.uniform1f(u.uDissolve, smooth(REVEAL[0] + 0.03, REVEAL[1], progress));
        if (u.uTravel) gl.uniform1f(u.uTravel, Math.min(1, progress / REVEAL[0]));
        if (u.uTime) gl.uniform1f(u.uTime, time);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        gl.disable(gl.BLEND);
    };

    const draw = () => {
        if (progress >= 1) return; // hidden
        const radius = camera.eye.radius * camera.zoom;
        // Nothing but the eye, or the light, is left to see
        if (progress > LIGHT[1] || (eagle && radius > camera.reach * 1.02)) {
            gl.bindFramebuffer(gl.FRAMEBUFFER, null);
            gl.viewport(0, 0, canvas.width, canvas.height);
            drawEye(radius);
            return;
        }
        const early = 1 - smooth(0, 0.14, progress); // floor shadow and reflection stay behind
        const wide = Math.pow(camera.zoom, 0.28); // the studio is far away and grows less
        moveParticles();
        const [bw, bh] = backdrop;
        const scaled = bw !== canvas.width || bh !== canvas.height;
        gl.viewport(0, 0, bw, bh);

        gl.bindVertexArray(screen);
        gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
        gl.useProgram(scenePass.prog);
        let { u } = scenePass;
        gl.uniform2f(u.uRes, width, height);
        gl.uniform1f(u.uDpr, soft);
        gl.uniform1f(u.uTime, time);
        gl.uniform1f(u.uFloor, floor);
        gl.uniform3f(u.uStage, ...box);
        gl.uniform2f(u.uMouse, mouse.x, mouse.y);
        gl.uniform4f(u.uShadow, shadow[0], shadow[1], shadow[2], shadow[3] * early);
        gl.uniform4f(u.uView, camera.eye.x, camera.eye.y, 1 / wide, 1 - 0.6 * smooth(0.1, 0.45, progress));
        gl.uniform2f(u.uViewTo, ...camera.to);
        gl.uniform1i(u.uLand, 3);
        gl.uniform4fv(u['uWind[0]'], wind);
        gl.uniform4fv(u['uMotes[0]'], motes);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, null);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        if (eagle && early > 0) {
            eagle.draw(soft, { reflection: early });
            gl.bindVertexArray(screen);
        }

        gl.bindFramebuffer(gl.FRAMEBUFFER, scaled ? paneFbo : null);
        gl.bindTexture(gl.TEXTURE_2D, target);
        gl.generateMipmap(gl.TEXTURE_2D);
        gl.useProgram(glassPass.prog);
        ({ u } = glassPass);
        gl.uniform2f(u.uRes, width, height);
        gl.uniform1f(u.uDpr, soft);
        gl.uniform1f(u.uTime, time);
        gl.uniform2f(u.uMouse, mouse.x, mouse.y);
        gl.uniform1f(u.uSplit, GLASS_SPLIT * easeOut(intro) * (1 - smooth(0.02, 0.3, progress)));
        gl.uniform1f(u.uFlute, fluteWidth());
        gl.uniform1fv(u['uHover[0]'], hover);
        gl.uniform1i(u.uScene, 0);
        gl.drawArrays(gl.TRIANGLES, 0, 3);

        if (scaled) {
            gl.bindFramebuffer(gl.READ_FRAMEBUFFER, paneFbo);
            gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, null);
            gl.blitFramebuffer(0, 0, bw, bh, 0, 0, canvas.width, canvas.height, gl.COLOR_BUFFER_BIT, gl.LINEAR);
            gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        }
        gl.viewport(0, 0, canvas.width, canvas.height);
        eagle?.draw(dpr, { camera });
        if (radius > 22 || progress > LIGHT[0]) drawEye(radius);
    };

    const frame = (now) => {
        raf = 0;
        if (dead) return;
        if (now - last < MIN_FRAME) {
            raf = requestAnimationFrame(frame);
            return;
        }
        const elapsed = (now - last) / 1000;
        const dt = Math.min(elapsed, 0.05);
        last = now;
        // Weaker GPUs: trade a little resolution for smooth motion
        if (elapsed < (intro < 1 ? 0.06 : 0.2)) { // one long hiccup while the page loads says nothing about the GPU
            sampled += elapsed;
            samples += 1;
        }
        // judged sooner during the opening, where a stutter shows most
        if (samples >= (intro < 1 ? 15 : 40)) {
            const average = sampled / samples;
            const count = samples;
            sampled = 0;
            samples = 0;
            tooSlow = average > 0.0195 && quality > 0.5 && !reducedMotion;
            steady = average < 0.018 ? steady + count : 0;
        }
        if (tooSlow) {
            tooSlow = false;
            if (intro === 1) mayRaise = false; // no going back and forth; a stutter while the page loads does not count
            quality = quality > WEAK_SCALE ? WEAK_SCALE : Math.max(0.5, quality * 0.85);
            resize();
        } else if (mayRaise && steady >= STEADY_FRAMES) {
            mayRaise = false;
            quality = 1;
            resize();
            sharpen();
        }
        if (!reducedMotion) time += dt;
        intro = Math.min(1, intro + dt / GLASS_IN);
        const follow = 1 - Math.exp(-dt * 4);
        mouse.x += (mouse.tx - mouse.x) * follow;
        mouse.y += (mouse.ty - mouse.y) * follow;
        moveHover(dt);
        moveEagle(dt);
        draw();
        if (!reducedMotion) wake();
    };

    // Runs only while the hero is on screen (rAF itself stops in hidden tabs)
    const wake = () => {
        if (!raf && !dead && started && visible) raf = requestAnimationFrame(frame);
    };

    const resize = () => {
        const c = canvas.getBoundingClientRect();
        const s = stage.getBoundingClientRect();
        if (!c.width || !c.height) return;
        width = c.width;
        height = c.height;
        // all measuring before the first style change, or the page is laid out twice
        const words = document.createRange();
        words.selectNodeContents(hero.querySelector('h1') ?? hero);
        copy = words.getBoundingClientRect().right - c.left;
        heroHeight = hero.offsetHeight;
        track.style.setProperty('--hero-height', `${heroHeight}px`);
        dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(8.3e6 / (width * height)));
        // the bird on a weak chip too, but never below one pixel per CSS pixel, where it would blur
        if (weak) dpr = Math.max(Math.min(dpr, 1), dpr * WEAK_SCALE);
        // the backdrop is frosted and soft: retina and 4K screens draw it at a lower resolution
        soft = Math.min(dpr, BACKDROP_DPR, Math.sqrt(BACKDROP_PIXELS / (width * height))) * quality;
        roof = s.top - c.top;
        // below the copy the stage is wide and low: its height sets the size of the globe
        const wide = s.width > s.height * 1.01;
        box = [s.left - c.left + s.width / 2, roof + s.height / 2, wide ? Math.min(s.width * 0.92, s.height * 1.15) : s.width];
        floor = roof + s.height * (wide ? 0.96 : 0.9);
        const cw = Math.round(width * dpr);
        const ch = Math.round(height * dpr);
        const bw = Math.round(width * soft);
        const bh = Math.round(height * soft);
        if (canvas.width !== cw || canvas.height !== ch || backdrop[0] !== bw || backdrop[1] !== bh || !resize.done) {
            canvas.width = cw;
            canvas.height = ch;
            backdrop = [bw, bh];
            resize.done = true;
            gl.activeTexture(gl.TEXTURE0);
            gl.bindTexture(gl.TEXTURE_2D, target);
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, bw, bh, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
            clampParams();
            gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
            gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, target, 0);
            gl.bindRenderbuffer(gl.RENDERBUFFER, pane);
            gl.renderbufferStorage(gl.RENDERBUFFER, gl.RGBA8, bw, bh);
            gl.bindFramebuffer(gl.FRAMEBUFFER, paneFbo);
            gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, pane);
            // Resizing clears the canvas; repaint at once to avoid a flash
            if (started) {
                moveEagle(0);
                draw();
            }
        }
        wake();
    };

    const onPointer = (e) => {
        if (e.pointerType === 'touch') return;
        const c = canvas.getBoundingClientRect();
        const inside = e.clientY >= c.top && e.clientY <= c.bottom;
        pointerX = inside ? e.clientX - c.left : null;
        mouse.tx = Math.max(-1, Math.min(1, ((e.clientX - c.left) / c.width) * 2 - 1));
        mouse.ty = Math.max(-1, Math.min(1, ((e.clientY - c.top) / c.height) * 2 - 1));
    };

    const onLeave = () => {
        pointerX = null;
    };

    // Scrolls through the journey at an even pace; any input takes over
    const stopPlaying = () => {
        cancelAnimationFrame(playing);
        playing = 0;
    };
    const play = () => {
        const from = window.scrollY;
        const distance = Math.max(0, journey * (1 - scrolled()));
        const start = performance.now();
        const step = (now) => {
            const t = Math.min(1, Math.max(0, (now - start) / 900));
            window.scrollTo({ top: from + distance * (0.5 - 0.5 * Math.cos(Math.PI * t)), behavior: 'instant' });
            playing = t < 1 ? requestAnimationFrame(step) : 0;
        };
        stopPlaying();
        playing = requestAnimationFrame(step);
    };

    // A big flick of the wheel stops where the next section starts, instead of
    // running past its title while the camera is still on its way
    let aimed = 0; // where the wheel has asked to go so far
    let lastWheel = 0;
    let landing = false;
    const onWheel = (e) => {
        if (e.ctrlKey || e.deltaY <= 0) {
            landing = false;
            lastWheel = 0;
            return;
        }
        const line = e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? window.innerHeight : 1;
        const end = Math.round(window.scrollY + journey * (1 - scrolled()));
        const fresh = e.timeStamp - lastWheel > 250;
        aimed = (fresh ? window.scrollY : aimed) + e.deltaY * line;
        lastWheel = e.timeStamp;
        if (scrolled() < 1 && aimed < end) {
            landing = false;
            return;
        }
        e.preventDefault();
        if (scrolled() < 1 && (!landing || fresh)) window.scrollTo({ top: end, behavior: 'smooth' });
        landing = true;
    };

    // Listens only during the journey: a listener that may stop the scroll slows the rest of the page
    let guarding = false;
    const guardWheel = (on) => {
        if (on === guarding) return;
        guarding = on;
        if (on) window.addEventListener('wheel', onWheel, { passive: false });
        else window.removeEventListener('wheel', onWheel);
    };

    const onLost = (e) => {
        e.preventDefault();
        cancelAnimationFrame(raf);
        dead = true;
        guardWheel(false);
        onFail();
    };

    const sizes = new ResizeObserver(resize);
    document.fonts.ready.then(() => !dead && resize()); // the headline's width depends on its font
    sizes.observe(canvas);
    sizes.observe(stage);
    const views = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (!visible && started) {
            // scrolled right past: finish now, so nothing is left over on the way back
            progress = reducedMotion ? 0 : scrolled();
            moveCamera(0);
        }
        wake();
    });
    views.observe(canvas);
    if (!reducedMotion) {
        window.addEventListener('pointermove', onPointer, { passive: true });
        window.addEventListener('wheel', stopPlaying, { passive: true });
        window.addEventListener('touchstart', stopPlaying, { passive: true });
        window.addEventListener('keydown', stopPlaying);
        document.documentElement.addEventListener('pointerleave', onLeave);
    }
    canvas.addEventListener('webglcontextlost', onLost);

    resize();

    const upload = (picture) => {
        const texture = gl.createTexture();
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, picture);
        gl.generateMipmap(gl.TEXTURE_2D);
        clampParams();
        return texture;
    };

    // The same for the large pictures, a strip per frame: in one go they freeze the page.
    // Returns null when the scene is destroyed meanwhile
    const uploadInStrips = async (picture) => {
        const { width: w, height: h } = picture;
        const rows = Math.max(1, Math.floor(STRIP_PIXELS / w));
        const texture = gl.createTexture();
        const bind = () => {
            gl.activeTexture(gl.TEXTURE0);
            gl.bindTexture(gl.TEXTURE_2D, texture);
        };
        const nextFrame = () => new Promise(requestAnimationFrame);
        try {
            bind();
            gl.texStorage2D(gl.TEXTURE_2D, Math.floor(Math.log2(Math.max(w, h))) + 1, gl.RGBA8, w, h);
            clampParams();
            for (let y = 0; y < h; y += rows) {
                const strip = await createImageBitmap(picture, 0, y, w, Math.min(rows, h - y), { premultiplyAlpha: 'premultiply' });
                await nextFrame();
                if (!dead) {
                    bind(); // the frames in between use this unit too
                    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
                    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, y, gl.RGBA, gl.UNSIGNED_BYTE, strip);
                }
                strip.close();
                if (dead) break;
            }
            await nextFrame();
            if (!dead) {
                bind();
                gl.generateMipmap(gl.TEXTURE_2D);
                return texture;
            }
        } catch (error) {
            gl.deleteTexture(texture);
            throw error;
        }
        gl.deleteTexture(texture);
        return null;
    };

    // Fetched and decoded away from the main thread, so the bird keeps flying smoothly
    const fetchPicture = async (url) => {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`${response.status} for ${url}`);
        return createImageBitmap(await response.blob(), { premultiplyAlpha: 'premultiply' });
    };
    const fetchTexture = async (url, { loading = fetchPicture(url), send = uploadInStrips } = {}) => {
        const picture = await loading;
        try {
            const fits = Math.max(picture.width, picture.height) <= gl.getParameter(gl.MAX_TEXTURE_SIZE);
            return !dead && fits ? await send(picture) : null;
        } finally {
            picture.close();
        }
    };

    // The finest picture of the bird takes about 70 MB of graphics memory: only for machines that
    // run at full resolution with memory to spare. Browsers that do not tell their memory get it
    let closeUpsDone = false;
    let sharpened = false;
    const sharpen = async () => {
        if (sharpened || !closeUpsDone || dead || quality < 1) return;
        if (width * dpr <= 1000 || (navigator.deviceMemory ?? 8) <= 4) return;
        sharpened = true;
        try {
            const layers = await fetchTexture(art.layersHd);
            if (layers) eagle.setTexture(layers);
        } catch (error) {
            console.warn(error); // the first picture stays
        }
    };

    // Right after the first picture: the detail the journey into the eye needs
    const refine = async () => {
        if (reducedMotion) return;
        try {
            const eye = await fetchTexture(art.eye);
            const head = await fetchTexture(art.head);
            if (dead) return;
            if (head && eye) eagle.setCloseUps({ head, eye });
            closeUpsDone = true;
            sharpen();
        } catch (error) {
            console.warn(error); // the first picture stays
        }
    };

    // The close-ups (about 1 MB) wait until the page has loaded and is idle, or until the
    // journey into the eye begins, whichever is first
    let refining = false;
    const refineSoon = () => {
        if (refining || !eagle) return;
        refining = true;
        refine();
    };
    let idle = 0;
    let settling = 0;
    const whenIdle = () => {
        // uploading them takes a moment: not while the bird is still flying in
        if (arrived < 1 && visible) {
            settling = window.setTimeout(whenIdle, 300);
            return;
        }
        idle = window.requestIdleCallback
            ? window.requestIdleCallback(refineSoon, { timeout: 4000 })
            : window.setTimeout(refineSoon, 2000);
    };
    const refineWhenIdle = () => {
        if (document.readyState === 'complete') whenIdle();
        else window.addEventListener('load', whenIdle, { once: true });
    };

    // The bird's picture downloads while the shaders compile
    const firstPicture = fetchPicture(art.layers);
    firstPicture.catch(() => {}); // reported by loadEagle
    const loadEagle = async () => {
        let texture = null;
        try {
            texture = await fetchTexture(art.layers, { loading: firstPicture, send: upload });
            if (!texture || dead) return;
            eagle = createEagle(gl, rigPass, texture);
        } catch (error) {
            if (texture) gl.deleteTexture(texture);
            console.warn(error); // the hero still works without the bird
            return;
        }
        moveEagle(0);
        wake();
        refineWhenIdle();
    };

    const start = () => {
        waiting = 0;
        if (dead) return;
        if (!pending.every(compiled)) {
            waiting = requestAnimationFrame(start);
            return;
        }
        try {
            [scenePass, glassPass, eyePass, rigPass] = pending.map((prog) => program(gl, prog));
        } catch (error) {
            console.warn(error);
            dead = true;
            onFail();
            return;
        }
        // The studio and the bird open together; a slow or missing picture does not hold the studio back
        opening = window.setTimeout(open, EAGLE_WAIT);
        loadEagle().then(open);
    };
    const open = () => {
        window.clearTimeout(opening);
        if (dead || started) return;
        started = true;
        progress = reducedMotion ? 0 : scrolled(); // the page may open part-way down
        last = performance.now();
        moveEagle(0);
        draw();
        onReady(); // fades the canvas in with its first picture already drawn
        wake();
    };
    start();

    return {
        leave() {
            if (dead || reducedMotion) return false;
            play();
            return true;
        },
        destroy() {
            if (destroyed) return;
            destroyed = true;
            dead = true;
            cancelAnimationFrame(raf);
            cancelAnimationFrame(waiting);
            window.clearTimeout(opening);
            window.clearTimeout(settling);
            window.removeEventListener('load', whenIdle);
            if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
            else window.clearTimeout(idle);
            sizes.disconnect();
            views.disconnect();
            window.removeEventListener('pointermove', onPointer);
            window.removeEventListener('wheel', stopPlaying);
            guardWheel(false);
            window.removeEventListener('touchstart', stopPlaying);
            window.removeEventListener('keydown', stopPlaying);
            stopPlaying();
            Object.keys(shown).forEach((name) => hero.style.removeProperty(name));
            hero.dataset.navTone = 'dark';
            document.documentElement.removeEventListener('pointerleave', onLeave);
            canvas.removeEventListener('webglcontextlost', onLost);
            eagle?.destroy();
            gl.deleteTexture(target);
            gl.deleteTexture(land);
            gl.deleteFramebuffer(fbo);
            gl.deleteRenderbuffer(pane);
            gl.deleteFramebuffer(paneFbo);
            gl.deleteBuffer(quad);
            gl.deleteVertexArray(screen);
            pending.forEach((prog) => gl.deleteProgram(prog));
        },
    };
}
