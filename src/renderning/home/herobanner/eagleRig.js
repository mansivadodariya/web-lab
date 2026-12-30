// The eagle: layers cut from one artwork, bent as 3D meshes on the GPU.
// Rig space is the artwork's own pixels, centred, y up, z towards the viewer.

const ATLAS = [1360, 1066]; // in artwork pixels; the files hold two and three times as many
const CENTRE = [672, 378]; // artwork pixel that sits at the rig's origin
const SPAN = 1250; // wing tip to wing tip
const FEET = -337; // height of the claws
const REACH = 1050; // from the floor to the tips of the raised wings
const EYE = [258.5, 11.3]; // the eye, in rig space
const IRIS = 7.3; // its radius
// Close-ups of the same artwork, many times finer: artwork x, y, width, height
const CLOSE_UPS = { head: [740, 288, 264, 196], eye: [898, 345, 64, 44] };
const CAMERA = 1900;
const GRID = [48, 32];
const FORWARD = [0.72, -0.05, 0.69]; // the way the bird faces, also the wings' hinge

// Artwork x, y, width, height, then position in the atlas
const LAYERS = {
    far: [753, 43, 547, 436, 750, 12],
    body: [161, 292, 840, 430, 12, 494],
    near: [51, 25, 726, 470, 12, 12],
    leg1: [612, 582, 98, 132, 1207, 494],
    leg2: [668, 584, 109, 114, 129, 936],
    ring1: [274, 439, 105, 118, 12, 936],
    ring2: [725, 97, 145, 137, 1050, 494],
    ring3: [811, 539, 174, 167, 864, 494],
    shard1: [602, 93, 56, 66, 308, 936],
    shard2: [942, 463, 54, 53, 376, 936],
    shard3: [564, 670, 46, 73, 250, 936],
};
// Rings and shards, and where each floats around the bird (rig space)
const PROPS = {
    ring1: [-493, -174], // lower left
    ring2: [-379, 495], // upper left
    shard1: [153, 560], // upper right
    shard2: [530, -95], // right
    shard3: [-230, -330], // below the tail
    ring3: [354, -255], // lower right
};
const KIND = { prop: 0, near: 1, far: 2, body: 3 };

export const RIG_VERT = `#version 300 es
precision highp float;
in vec2 p;
uniform vec4 uRect, uUv;
uniform int uKind;
uniform vec4 uWing;    // shoulder, elbow, wrist angles; feather spread
uniform vec3 uFlex;    // feather bend from air pressure, flutter phase, flutter size
uniform vec4 uPose;    // head turn, tail lift, tail fan, breath
uniform vec3 uPivot;
uniform mat3 uLocal, uModel;
uniform vec3 uPlace;   // screen x, y (CSS px) and scale
uniform vec2 uRes;
uniform float uMirror; // floor line for the reflection, or -1
uniform vec4 uCam;     // the eye on screen (x, y), its depth, and the zoom
uniform vec2 uCamTo;   // where the camera puts the eye
out vec2 vUv, vRest;
out vec3 vPos, vRestPos;

const vec3 F = normalize(vec3(${FORWARD.join(', ')}));

vec3 turn(vec3 v, vec3 axis, float a) {
  float c = cos(a), s = sin(a);
  return v * c + cross(axis, v) * s + axis * dot(axis, v) * (1.0 - c);
}
vec3 hinge(vec3 v, vec3 joint, float a) { return joint + turn(v - joint, F, a); }

// side: -1 for the near wing (screen left), 1 for the far one
vec3 wing(vec2 q, float side, vec2 shoulder, vec2 elbow, vec2 wrist, float size) {
  vec2 arm = normalize(vec2(side * 0.93, 0.37));
  float out1 = dot(q - shoulder, arm) / size;
  float out2 = dot(q - elbow, arm) / size;
  float out3 = dot(q - wrist, arm) / size;
  float below = max(0.0, dot(q - shoulder, vec2(side * 0.37, -0.93))) / size;
  // the artwork is flat: give the wing its depth back
  float depth = -side * 0.42 * max(out1, 0.0) * size - 0.30 * below * size;

  float w1 = smoothstep(5.0, 120.0, out1);
  float w2 = smoothstep(-40.0, 110.0, out2);
  float w3 = smoothstep(-50.0, 190.0, out3);

  // primaries fan around the wrist, each with a little life of its own
  vec2 r = q - wrist;
  float fan = atan(r.y, r.x * side);
  float a = side * w3 * (uWing.w * (fan - 0.1) + uFlex.z * sin(fan * 9.0 + uFlex.y));
  r = mat2(cos(a), sin(a), -sin(a), cos(a)) * r;
  vec3 v = vec3(wrist + r, depth);

  // thin trailing edges give way to the air
  float soft = smoothstep(40.0, 330.0, below) + 0.6 * smoothstep(120.0, 480.0, out3);
  v += vec3(-0.25 * side, 0.55, 0.65) * uFlex.x * soft * size;

  float dz = -side * 0.42;
  v = hinge(v, vec3(wrist, dz * dot(wrist - shoulder, arm)), side * uWing.z * w3);
  v = hinge(v, vec3(elbow, dz * dot(elbow - shoulder, arm)), side * uWing.y * w2);
  return hinge(v, vec3(shoulder, 0.0), side * uWing.x * w1);
}

void main() {
  vec2 art = uRect.xy + p * uRect.zw;
  vec2 q = vec2(art.x - ${CENTRE[0].toFixed(1)}, ${CENTRE[1].toFixed(1)} - art.y);
  vec3 v = vec3(q, 0.0);
  vRestPos = v;
  if (uKind == ${KIND.near}) {
    v = wing(q, -1.0, vec2(98.0, 2.0), vec2(-2.0, 62.0), vec2(-82.0, 172.0), 1.0);
    vRestPos.z = 0.42 * q.x;
  } else if (uKind == ${KIND.far}) {
    v = wing(q, 1.0, vec2(190.0, 25.0), vec2(212.0, 90.0), vec2(262.0, 168.0), 0.8);
    v.z -= 30.0;
    vRestPos.z = -0.42 * q.x;
  } else if (uKind == ${KIND.body}) {
    // barrel-shaped chest, so turning the body shows real depth
    v.z = 34.0 * exp(-dot(q - vec2(80.0, -60.0), q - vec2(80.0, -60.0)) / 26000.0);
    v.xy += (q - vec2(90.0, -70.0)) * uPose.w * exp(-dot(q - vec2(90.0, -70.0), q - vec2(90.0, -70.0)) / 16000.0);
    float neck = smoothstep(130.0, 235.0, q.x + 0.4 * q.y);
    vec2 h = v.xy - vec2(150.0, -30.0);
    float a = uPose.x * neck;
    v.xy = vec2(150.0, -30.0) + mat2(cos(a), sin(a), -sin(a), cos(a)) * h;
    v.z += neck * 22.0;
    // the tail bends more towards its tip and fans to steer
    vec2 t = q - vec2(-75.0, -140.0);
    float along = max(0.0, dot(t, vec2(-0.88, -0.47)));
    float tail = smoothstep(0.0, 380.0, along);
    float b = -uPose.y * tail - uPose.z * tail * dot(t, vec2(0.47, -0.88)) / 160.0;
    vec2 tv = v.xy - vec2(-75.0, -140.0);
    v.xy = vec2(-75.0, -140.0) + mat2(cos(b), sin(b), -sin(b), cos(b)) * tv;
    v.z -= along * 0.45;
  }
  v = uPivot + uLocal * (v - uPivot);
  vRest = art;
  v = uModel * v;
  vPos = v;
  float persp = ${CAMERA.toFixed(1)} / (${CAMERA.toFixed(1)} - v.z * min(1.0, uPlace.z * 1.4));
  vec2 s = uPlace.xy + vec2(v.x, -v.y) * persp * uPlace.z;
  if (uMirror >= 0.0) s.y = 2.0 * uMirror - s.y;
  // Closing in on the eye: what is nearer than the eye slides past faster
  float near = clamp((v.z - uCam.z) * 0.0011, -0.4, 0.4);
  s = uCamTo + (s - uCam.xy) * uCam.w * exp(near * 0.6 * log(uCam.w));
  vUv = (uUv.xy + p * uRect.zw) / uUv.zw;
  gl_Position = vec4(s.x / uRes.x * 2.0 - 1.0, 1.0 - s.y / uRes.y * 2.0, 0.0, 1.0);
}`;

export const RIG_FRAG = `#version 300 es
precision highp float;
precision highp int;
uniform sampler2D uAtlas;
uniform float uFade, uTime, uMirror, uDpr, uReach;
uniform vec2 uRes;
uniform vec4 uCam;
uniform int uKind;
uniform vec3 uVeil; // screen x where the glass has swallowed the feathers, x where it starts to, strength
in vec2 vUv, vRest;
in vec3 vPos, vRestPos;
out vec4 o;

uniform sampler2D uHead, uEye;
uniform float uCloseUp; // 0..1, once the close-ups have loaded

// Lays a close-up over the artwork it was made from, feathered at its border
vec4 closeUp(vec4 t, sampler2D map, vec4 box, float feather, float texel) {
  vec2 q = (vRest - box.xy) / box.zw;
  vec2 rim = min(q, 1.0 - q) * box.zw;
  float w = smoothstep(0.5, feather, min(rim.x, rim.y)) * uCloseUp;
  if (w <= 0.0) return t;
  float size = float(textureSize(map, 0).x);
  return mix(t, textureLod(map, q, max(0.0, log2(texel * size / box.z) - 0.35)), w);
}

void main() {
  vec4 t = texture(uAtlas, vUv, uMirror >= 0.0 ? 2.5 : -0.4);
  if (uMirror < 0.0) {
    // bring back the fine detail that scaling the picture down softens
    vec4 soft = texture(uAtlas, vUv, 1.0);
    t.rgb = clamp(t.rgb + (t.rgb - soft.rgb / max(soft.a, 0.01) * t.a) * 0.4, 0.0, t.a);
  }

  float texel = max(length(dFdx(vRest)), length(dFdy(vRest))); // artwork pixels per screen pixel
  if (uKind == ${KIND.body} && uMirror < 0.0) {
    t = closeUp(t, uHead, vec4(${CLOSE_UPS.head.map((v) => v.toFixed(1)).join(', ')}), 9.0, texel);
    t = closeUp(t, uEye, vec4(${CLOSE_UPS.eye.map((v) => v.toFixed(1)).join(', ')}), 7.0, texel);
  }
  if (t.a < 0.004) discard;

  // relight by how far the surface has turned from the way it was painted
  vec3 light = normalize(vec3(-0.25, 0.80, 0.55));
  vec3 n = normalize(cross(dFdx(vPos), dFdy(vPos)));
  vec3 n0 = normalize(cross(dFdx(vRestPos), dFdy(vRestPos)));
  n *= n.z < 0.0 ? -1.0 : 1.0;
  n0 *= n0.z < 0.0 ? -1.0 : 1.0;
  float shade = 1.0 + 0.75 * (dot(n, light) - dot(n0, light));
  shade = mix(shade, 1.0, smoothstep(1.3, 2.6, uCam.w)); // up close the mesh's own facets would show
  float glint = pow(max(dot(reflect(-light, n), vec3(0.0, 0.0, 1.0)), 0.0), 18.0);
  t.rgb *= clamp(shade, 0.45, 1.5);

  // energy running through the blue parts, out from the chest
  float blue = smoothstep(0.22, 0.6, t.b - t.r) * smoothstep(0.5, 1.0, t.b);
  float pulse = pow(0.5 + 0.5 * sin(distance(vRest, vec2(770.0, 420.0)) * 0.018 - uTime * 2.6), 6.0);
  t.rgb += t.rgb * blue * pulse * 0.45 + vec3(0.35, 0.55, 0.8) * blue * glint * 0.35 * t.a;
  if (uKind == ${KIND.body}) {
    float eye = distance(vRest, vec2(930.0, 367.0));
    t.rgb += vec3(0.15, 0.45, 1.0) * exp(-eye * eye / 170.0) * (0.45 + 0.25 * sin(uTime * 1.9)) * t.a;
  }

  float fade = uFade;
  // the wing melts into the glass before it reaches the copy
  fade *= 1.0 - uVeil.z * (1.0 - smoothstep(uVeil.x, uVeil.y, gl_FragCoord.x / uDpr));
  if (uMirror >= 0.0) {
    float y = uRes.y - gl_FragCoord.y / uDpr;
    fade *= 0.30 * smoothstep(uReach, 0.0, y - uMirror) * step(uMirror, y);
  }
  o = t * fade;
}`;

// ── Choreography ──────────────────────────────────────────

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => {
    const t = clamp((v - a) / (b - a));
    return t * t * (3 - 2 * t);
};
const lerp = (a, b, t) => a + (b - a) * t;
const DEG = Math.PI / 180;

// Column-major rotation about a unit axis, as GLSL expects
const rotation = ([x, y, z], a) => {
    const c = Math.cos(a);
    const s = Math.sin(a);
    const k = 1 - c;
    return [
        x * x * k + c, y * x * k + z * s, z * x * k - y * s,
        x * y * k - z * s, y * y * k + c, z * y * k + x * s,
        x * z * k + y * s, y * z * k - x * s, z * z * k + c,
    ];
};
const multiply = (a, b) => {
    const m = new Array(9);
    for (let c = 0; c < 3; c++) {
        for (let r = 0; r < 3; r++) m[c * 3 + r] = a[r] * b[c * 3] + a[3 + r] * b[c * 3 + 1] + a[6 + r] * b[c * 3 + 2];
    }
    return m;
};
const IDENTITY = [1, 0, 0, 0, 1, 0, 0, 0, 1];
const F_LENGTH = Math.hypot(...FORWARD);
const ROLL_AXIS = FORWARD.map((v) => v / F_LENGTH);

const HOVER = 0.62; // strength of the wingbeats

/**
 * Where the bird is and how it is bent, for one moment.
 * t: seconds. wingClock: phase of the wingbeat. entry: 1 before it has flown
 * in, 0 once in place. hover: wingbeat strength, 0 for a still bird.
 */
function pose(t, wingClock, width, height, home, entry, hover) {
    // Down is quick and strong, the recovery slower
    const beat = (lag) => {
        const a = wingClock - lag;
        return Math.sin(a + 0.42 * Math.sin(a));
    };
    const speed = Math.cos(wingClock + 0.42 * Math.sin(wingClock)); // + wings rising, - pressing down
    const effort = lerp(hover, 1, entry * 0.8);
    const idle = Math.sin(t * 1.25);
    const idleLag = Math.sin(t * 1.25 - 0.7);

    const shoulder = 3.2 * idle + effort * (38 * beat(0) - 13);
    const elbow = 1.8 * idleLag + effort * (13 * beat(0.55) - 3);
    const wrist = 2.6 * idleLag + effort * (20 * beat(1.05) + 2);

    const scale = 1 - 0.3 * entry;
    const heave = effort * -beat(1.35) * 24 * home.k * scale;
    const bank = -12 * entry + 1.2 * Math.sin(t * 0.7);
    const pitch = 0.7 * Math.sin(t * 0.9 + 1) + effort * 2.2 * speed;
    const yaw = 1.6 * Math.sin(t * 0.55);

    return {
        // swoops in from the left, across the glass
        x: home.x - width * 0.62 * entry,
        y: home.y + height * (0.10 * Math.sin(entry * Math.PI) - 0.10 * entry) + 7 * Math.sin(t * 1.25 - 0.9) * home.k + heave,
        k: home.k * scale,
        model: multiply(rotation([0, 1, 0], yaw * DEG), multiply(rotation([0, 0, 1], pitch * DEG), rotation(ROLL_AXIS, bank * DEG))),
        wing: [shoulder * DEG, elbow * DEG, wrist * DEG, effort * (-0.10 * speed - 0.02) + 0.012 * idleLag],
        flex: [effort * -20 * speed + 2.5 * idleLag, t * 2.3 + wingClock * 1.5, 0.005 + 0.012 * effort],
        body: [
            (1.6 * Math.sin(t * 0.8) + 0.8 * Math.sin(t * 2.1) - effort * 2.4 * speed) * DEG,
            (1.6 * Math.sin(t - 0.8) + effort * 7 * beat(1.8)) * DEG,
            0.5 * idle * DEG,
            0.012 * Math.sin(t * 1.5) + 0.012 * effort * beat(0.4),
        ],
        legs: Math.max(0.75 * entry, 0.22 * hover),
    };
}

/** Follows the eye through the same bends as RIG_VERT, so the camera can aim at it. */
function findEye(s) {
    const breath = s.body[3] * 0.112;
    const hx = EYE[0] + (EYE[0] - 90) * breath - 150;
    const hy = EYE[1] + (EYE[1] + 70) * breath + 30;
    const c = Math.cos(s.body[0]);
    const d = Math.sin(s.body[0]);
    const x = 150 + c * hx - d * hy;
    const y = -30 + d * hx + c * hy;
    const z = 30.2;
    const m = s.model;
    const depth = m[2] * x + m[5] * y + m[8] * z;
    const persp = CAMERA / (CAMERA - depth * Math.min(1, s.k * 1.4));
    return {
        x: s.x + (m[0] * x + m[3] * y + m[6] * z) * persp * s.k,
        y: s.y - (m[1] * x + m[4] * y + m[7] * z) * persp * s.k,
        depth,
        radius: IRIS * persp * s.k,
    };
}

/** @param program compiled from RIG_VERT and RIG_FRAG, as { prog, u } */
export function createEagle(gl, program, texture) {
    const { prog, u } = program;
    const [nx, ny] = GRID;
    const points = [];
    for (let y = 0; y <= ny; y++) for (let x = 0; x <= nx; x++) points.push(x / nx, y / ny);
    const index = [];
    for (let y = 0; y < ny; y++) {
        for (let x = 0; x < nx; x++) {
            const i = y * (nx + 1) + x;
            index.push(i, i + 1, i + nx + 1, i + 1, i + nx + 2, i + nx + 1);
        }
    }
    const vao = gl.createVertexArray();
    const vertices = gl.createBuffer();
    const indices = gl.createBuffer();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, vertices);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(points), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indices);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(index), gl.STATIC_DRAW);
    gl.bindVertexArray(null);

    let closeUps = null; // { head, eye } textures
    let closeUp = 0;
    let wingClock = 0;
    let now = null;

    const layer = (name, kind, pivot = [0, 0, 0], local = IDENTITY) => {
        const [x, y, w, h, au, av] = LAYERS[name];
        gl.uniform4f(u.uRect, x, y, w, h);
        gl.uniform4f(u.uUv, au, av, ...ATLAS);
        gl.uniform1i(u.uKind, kind);
        gl.uniform3f(u.uPivot, ...pivot);
        gl.uniformMatrix3fv(u.uLocal, false, local);
        gl.drawElements(gl.TRIANGLES, index.length, gl.UNSIGNED_SHORT, 0);
    };

    // close: only the head is in view, with the far wing behind it
    const bird = (s, close) => {
        gl.uniformMatrix3fv(u.uModel, false, s.model);
        gl.uniform3f(u.uPlace, s.x, s.y, s.k);
        gl.uniform4f(u.uWing, ...s.wing);
        gl.uniform3f(u.uFlex, ...s.flex);
        gl.uniform4f(u.uPose, ...s.body);
        layer('far', KIND.far);
        if (close) {
            layer('body', KIND.body);
            return;
        }
        // the legs swing back and tuck under the tail
        const tuck = (extra) => {
            const m = rotation([0, 0, 1], -s.legs * (74 + extra) * DEG);
            const squeeze = 1 - 0.28 * s.legs;
            return m.map((v) => v * squeeze);
        };
        layer('leg2', KIND.prop, [688 - CENTRE[0], CENTRE[1] - 594, 0], tuck(8));
        layer('leg1', KIND.prop, [633 - CENTRE[0], CENTRE[1] - 594, 0], tuck(0));
        layer('body', KIND.body);
        layer('near', KIND.near);
    };

    // Rings and shards hover around the bird
    const props = (home, t) => {
        gl.uniformMatrix3fv(u.uModel, false, IDENTITY);
        Object.entries(PROPS).forEach(([name, spot], i) => {
            const [x, y, w, h] = LAYERS[name];
            const pivot = [x + w / 2 - CENTRE[0], CENTRE[1] - y - h / 2, 0];
            const cx = spot[0] + 5 * Math.sin(t * 0.6 + i * 2.1);
            const cy = spot[1] + 9 * Math.sin(t * 0.8 + i * 1.7);
            const spin = multiply(
                rotation([0, 1, 0], 0.38 * Math.sin(t * 0.5 + i * 1.3)),
                rotation([0, 0, 1], 0.10 * Math.sin(t * 0.45 + i)),
            );
            gl.uniform3f(u.uPlace, home.x + (cx - pivot[0]) * home.k, home.y - (cy - pivot[1]) * home.k, home.k);
            layer(name, KIND.prop, pivot, spin);
        });
    };

    return {
        /** Works out this frame; call before draw. calm: 0..1, stills the wings. Returns the shadow for the floor and the eye. */
        update({ calm, time, dt, width, height, box, floor, roof, clear, copy, arrived, still }) {
            // Next to the copy the bird fills the clear side and its wing reaches over the glass;
            // small screens have no space for that, and it never crosses the headline (copy). Below the copy it gets the full width, or as
            // much as lets its raised wings stay under the copy
            const beside = box[0] > width * 0.51;
            const room = beside ? (width - clear) * (width < 1000 ? 0.85 : 1.02) : width * 0.9;
            const k = Math.min((beside ? Math.min(room, width - 70 - copy) : room) / SPAN, beside ? (floor * 0.86) / 700 : (floor - roof) / REACH);
            const x = beside ? width - 628 * k - 70 : width * 0.5;
            const fade = smooth(0, 0.35, arrived);
            const entry = Math.pow(1 - arrived, 3);
            // in the air rather than standing
            const altitude = still ? 34 : 62;
            // gone while it swoops in across the glass
            const veil = beside ? [clear * 0.80, clear * 0.97, 1 - smooth(0, 0.12, entry)] : [0, 1, 0];
            const home = { x, y: floor + (FEET - altitude) * k, k, fade, veil };
            // The wings never stop, and beat faster on the way in
            if (!still) wingClock += dt * lerp(4.3, 6.4, entry);
            now = { s: pose(time, wingClock, width, height, home, entry, still ? 0 : HOVER * (1 - 0.85 * calm)), home, time, width, height, floor };
            if (closeUps) closeUp = Math.min(1, closeUp + dt / 0.6);
            const { s } = now;
            return { shadow: [s.x + 60 * s.k, floor + 10, 330 * s.k, 0.62 * fade], eye: findEye(s) };
        },
        /**
         * reflection: strength of the bird's image in the floor, to draw only that;
         * otherwise camera: { eye, to: [x, y], zoom }.
         */
        draw(dpr, { reflection = 0, camera }) {
            const { s, home, time, width, height, floor } = now;
            gl.useProgram(prog);
            gl.bindVertexArray(vao);
            gl.enable(gl.BLEND);
            gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
            gl.activeTexture(gl.TEXTURE0);
            gl.bindTexture(gl.TEXTURE_2D, texture);
            gl.uniform1i(u.uAtlas, 0);
            gl.uniform1i(u.uHead, 1);
            gl.uniform1i(u.uEye, 2);
            gl.uniform1f(u.uCloseUp, closeUp);
            if (closeUps) {
                gl.activeTexture(gl.TEXTURE1);
                gl.bindTexture(gl.TEXTURE_2D, closeUps.head);
                gl.activeTexture(gl.TEXTURE2);
                gl.bindTexture(gl.TEXTURE_2D, closeUps.eye);
                gl.activeTexture(gl.TEXTURE0);
            }
            gl.uniform2f(u.uRes, width, height);
            gl.uniform1f(u.uDpr, dpr);
            gl.uniform1f(u.uTime, time);
            gl.uniform1f(u.uReach, 260 * home.k);
            const [from, until, veil] = home.veil;
            gl.uniform3f(u.uVeil, from, until, veil * (1 - smooth(1, 1.3, camera ? camera.zoom : 1)));
            if (!camera) {
                gl.uniform4f(u.uCam, 0, 0, 0, 1);
                gl.uniform2f(u.uCamTo, 0, 0);
                gl.uniform1f(u.uMirror, floor);
                gl.uniform1f(u.uFade, home.fade * reflection);
                bird(s);
            } else {
                const { eye, to, zoom } = camera;
                gl.uniform4f(u.uCam, eye.x, eye.y, eye.depth, zoom);
                gl.uniform2f(u.uCamTo, ...to);
                gl.uniform1f(u.uMirror, -1);
                gl.uniform1f(u.uFade, home.fade);
                const close = zoom > 11;
                if (!close) props(home, time);
                bird(s, close);
            }
            gl.disable(gl.BLEND);
            gl.bindVertexArray(null);
        },
        /** Swaps in the same layers at another resolution. */
        setTexture(next) {
            gl.deleteTexture(texture);
            texture = next;
        },
        setCloseUps(next) {
            closeUps = next;
        },
        destroy() {
            if (closeUps) Object.values(closeUps).forEach((t) => gl.deleteTexture(t));
            gl.deleteVertexArray(vao);
            gl.deleteBuffer(vertices);
            gl.deleteBuffer(indices);
            gl.deleteTexture(texture);
            gl.deleteProgram(prog);
        },
    };
}
