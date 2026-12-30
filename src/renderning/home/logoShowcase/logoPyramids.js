// The FIFO logo built from small glass pyramids, lit from the upper left, standing over a glossy floor.
// Its shape is sampled from the logo image itself. The pointer scatters the pyramids near it; when it
// leaves they drift back. Raw WebGL2: the backdrop is drawn once per size, the pyramids are one
// instanced draw call, and nothing runs unless something is moving on screen.

const TAU = Math.PI * 2;
const SAMPLE_WIDTH = 640; // the logo is measured at this width, whatever its size on screen
const PAD = 0.25; // room for the glow around the logo in its light map, as a share of its width
const MAP_W = 288;

const BLUE = ['#1c62e0', '#2a78f0', '#3a8cf8', '#4f9dff', '#6bb2ff', '#1a55cc'];
const RIM = ['#3f94fb', '#5fabff', '#7cc0ff', '#93cdff'];
const GREEN = ['#12a35c', '#1cc574', '#35d98a'];
const RED = ['#d92f42', '#f0475a', '#ff6b7a'];

// How wide one pyramid is on screen, in pixels, for a logo drawn at this scale
const pyramidWidth = (unit) => 3 * Math.min(1.85, Math.max(0.7, unit)) + 1;
const WIDTH_PER_STEP = 1.31; // a pyramid's average width, as a share of the gap between two

const pick = (list) => list[(Math.random() * list.length) | 0];
const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
const spread = (n) => (Math.random() - 0.5) * n;

const loadImage = (src) =>
    new Promise((resolve, reject) => {
        const img = new Image();
        img.decoding = 'async';
        img.onload = () => resolve(img);
        img.onerror = () => reject(new Error(`Could not load ${src}`));
        img.src = src;
    });

function sample(img, parts, step) {
    const right = Math.max(...parts.map((p) => p.x + p.w));
    const bottom = Math.max(...parts.map((p) => p.y + p.h));
    const scale = SAMPLE_WIDTH / right;
    const w = SAMPLE_WIDTH;
    const h = Math.round(bottom * scale);
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    for (const { crop, x, y, w: pw, h: ph } of parts) {
        ctx.drawImage(img, crop.x, crop.y, crop.w, crop.h, x * scale, y * scale, pw * scale, ph * scale);
    }
    const { data } = ctx.getImageData(0, 0, w, h);
    const inside = (x, y) => x >= 0 && y >= 0 && x < w && y < h && data[((y | 0) * w + (x | 0)) * 4 + 3] > 120;
    const tone = (x, y) => {
        const i = ((y | 0) * w + (x | 0)) * 4;
        const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
        if (r > 160 && g < 110 && b < 110) return 'red';
        if (g > 120 && r < 120 && b < 140) return 'green';
        return 'navy';
    };

    // Rounds the letters off: brighter where a stroke's side faces the light, darker where it turns away
    const relief = (x, y) => {
        let light = 0;
        for (const reach of [3, 6, 9]) {
            for (let a = 0; a < 12; a++) {
                const c = Math.cos((a / 12) * TAU);
                const s = Math.sin((a / 12) * TAU);
                if (!inside(x + c * reach, y + s * reach)) light -= c * 0.5 + s * 0.85;
            }
        }
        return Math.min(1.5, Math.max(0.42, 1 + light * 0.075));
    };

    const points = [];
    for (const part of parts) {
        const [x0, y0, x1, y1] = [part.x, part.y, part.x + part.w, part.y + part.h].map((v) => v * scale);
        // a dark bed that closes the gaps, then the bright ones on top
        for (const [level, gap] of [[0, 1.15], [1, 1.22]]) {
            const s = step * gap;
            let row = 0;
            for (let gy = y0 + s * 0.3; gy < y1; gy += s * 0.88, row++) {
                for (let gx = x0 + (row % 2 ? s * 0.5 : 0); gx < x1 + s; gx += s) {
                    const x = gx + spread(s * 0.55);
                    const y = gy + spread(s * 0.55);
                    if (!inside(x, y)) continue;
                    const d = s * 0.75;
                    const edge = !inside(x + d, y) || !inside(x - d, y) || !inside(x, y + d) || !inside(x, y - d);
                    const t = tone(x, y);
                    const shade = level ? relief(x, y) : 1;
                    points.push({
                        x: x / w,
                        y: y / h,
                        level,
                        edge,
                        size: step * (level ? 0.86 + Math.random() * 0.42 : 1.15) * (edge ? 0.94 : 1),
                        colour: rgb(t === 'red' ? pick(RED) : t === 'green' ? pick(GREEN) : pick(edge && level ? RIM : BLUE)).map((v) => v * shade),
                    });
                }
            }
        }
    }

    // the logo as soft light, for the glow behind it and its reflection in the floor
    const k = MAP_W / (w * (1 + PAD * 2));
    const m = document.createElement('canvas');
    m.width = MAP_W;
    m.height = Math.round((h + w * PAD * 2) * k);
    const mctx = m.getContext('2d', { willReadFrequently: true });
    mctx.imageSmoothingQuality = 'high';
    mctx.drawImage(c, w * PAD * k, w * PAD * k, w * k, h * k);
    const map = mctx.getImageData(0, 0, m.width, m.height);
    const px = new Float32Array(m.width * m.height * 4);
    for (let i = 0; i < map.data.length; i += 4) {
        const a = map.data[i + 3] / 255;
        const [r, g, b] = [map.data[i], map.data[i + 1], map.data[i + 2]];
        const col = r > 160 && g < 110 ? [1, 0.2, 0.28] : g > 120 && r < 120 && b < 140 ? [0.1, 0.85, 0.5] : [0.16, 0.5, 1];
        for (let j = 0; j < 3; j++) px[i + j] = col[j] * a;
        px[i + 3] = a;
    }
    const near = blur(px, m.width, m.height, 1);
    const far = blur(near, m.width, m.height, 9);
    return { points, maps: [near, far].map((p) => ({ data: bytes(p), w: m.width, h: m.height })) };
}

const bytes = (px) => Uint8Array.from(px, (v) => Math.min(255, v * 255));

// three box blurs each way: close to a round, soft blur
function blur(src, w, h, r) {
    let a = src;
    for (let pass = 0; pass < 6; pass++) {
        const across = pass % 2 === 0;
        const [n, lines, stride, jump] = across ? [w, h, 4, w * 4] : [h, w, w * 4, 4];
        const b = new Float32Array(a.length);
        for (let l = 0; l < lines; l++) {
            for (let ch = 0; ch < 4; ch++) {
                const o = l * jump + ch;
                let sum = 0;
                for (let i = 0; i < r; i++) sum += a[o + i * stride];
                for (let i = 0; i < n; i++) {
                    if (i + r < n) sum += a[o + (i + r) * stride];
                    if (i - r - 1 >= 0) sum -= a[o + (i - r - 1) * stride];
                    b[o + i * stride] = sum / (r * 2 + 1);
                }
            }
        }
        a = b;
    }
    return a;
}

const BACK_VS = `#version 300 es
in vec2 a; uniform vec2 res; out vec2 p;
void main(){ p = vec2(a.x*.5+.5, .5-a.y*.5)*res; gl_Position = vec4(a,0.,1.); }`;

const BACK_FS = `#version 300 es
precision highp float;
in vec2 p; out vec4 o;
uniform vec2 res; uniform vec4 box; uniform float floorY, pad;
uniform sampler2D near, far;
vec4 lit(sampler2D t, vec2 q){
  vec2 full = vec2(box.z*(1.+2.*pad), box.w+box.z*2.*pad);
  return texture(t, (q-box.xy+box.z*pad)/full);
}
float hash(float n){ return fract(sin(n*127.1)*43758.5); }
float noise(float x){ float i=floor(x), f=fract(x); f=f*f*(3.-2.*f); return mix(hash(i),hash(i+1.),f); }
// a sheet of light, twisting: thin where it turns
float ribbon(float x, float y, float mid, float amp, float freq, float ph, float thick){
  float c = mid + amp*sin(x*freq+ph) + amp*.35*sin(x*freq*2.1+ph*1.7);
  float t = thick*(.12+abs(sin(x*freq*.8+ph*.6)));
  float s = (y-c)/t;
  float in_ = smoothstep(1.,.96,abs(s));
  float lines = pow(.5+.5*sin(s*26.+x*5.), 6.)*.35 + pow(.5+.5*sin(s*11.-x*7.), 4.)*.25;
  float rim = exp(-abs(s-1.)*t*260.)*.9 + exp(-abs(s+1.)*t*260.)*.5;
  return in_*(.10+.22*smoothstep(-1.,1.,s)+lines*.35) + rim + .10*exp(-abs(y-c)*9.);
}
void main(){
  float u = p.x/res.x, side = (p.x-res.x*.5)/(res.x*.5), H = floorY;
  float v = p.y/H; // 0 at the top, 1 at the floor
  vec3 col = mix(vec3(.004,.012,.035), vec3(.004,.028,.08), smoothstep(0.,1.,v));
  col += vec3(.0,.03,.085)*exp(-pow(side*1.25,2.)-pow((v-.5)*1.9,2.));
  if(p.y < floorY){
    float edge = smoothstep(.38,.95,abs(side));
    float l = step(side,0.);
    float x = abs(side)*1.6;
    float g = ribbon(x,v,mix(.52,.50,l),mix(.12,.09,l),mix(3.1,2.7,l),mix(5.2,1.1,l),.13);
    float b = ribbon(x,v,mix(.80,.78,l),.07,mix(2.4,3.3,l),mix(2.,4.4,l),.11);
    col += edge*(g*vec3(.03,.62,.46)*1.0 + b*vec3(.04,.27,.68)*.8);
    vec4 f = lit(far,p), n = lit(near,p);
    col += f.rgb*.30 + n.rgb*.10;
  } else {
    float d = (p.y-floorY)/(res.y-floorY);
    float dy = p.y-floorY;
    col = mix(vec3(.004,.03,.085), vec3(.0,.006,.02), smoothstep(0.,.75,d));
    vec3 r = vec3(0.);
    float base = box.y+box.w;
    for(int i=0;i<12;i++){ // smeared downwards, as wet stone does
      float k = float(i)/11.;
      vec2 q = vec2(p.x + (noise(dy*.35+float(i))-.5)*5., base - dy*.55 - k*box.w*.38 + 4.);
      r += lit(near,q).rgb*(1.-k*.6);
    }
    float streak = .55+.75*noise(p.x*.11)*noise(p.x*.031+9.);
    col += r/12.*2.1*streak*exp(-d*2.6);
    col += lit(far,vec2(p.x,base-dy*.4)).rgb*.28*exp(-d*2.);
  }
  float a = abs(p.y-floorY);
  float hot = exp(-pow((u-.18)*7.,2.)) + .9*exp(-pow((u-.38)*8.,2.)) + exp(-pow((u-.80)*6.,2.)) + .35;
  float fade = 1.-smoothstep(.75,1.,abs(side))*.55;
  col += fade*hot*(vec3(.35,.72,1.)*exp(-a*.9)*.85 + vec3(.05,.32,.85)*exp(-a*.11)*.42 + vec3(.02,.14,.42)*exp(-a*.03)*.28);
  col *= 1.-smoothstep(.72,1.,p.y/res.y); // black at the foot, like the next section
  col += (hash(dot(p,vec2(1.,57.3)))-.5)/255.; // no banding
  o = vec4(col,1.);
}`;

const BLIT_FS = `#version 300 es
precision highp float; in vec2 p; out vec4 o; uniform vec2 res; uniform sampler2D near;
void main(){ o = texture(near, vec2(p.x/res.x, 1.-p.y/res.y)); }`;

const VS = `#version 300 es
in vec3 v, n, e;           // one pyramid: corner, face direction, distance to each edge
in vec4 pos;               // where it is: x, y, depth, spin
in vec4 look;              // turn, tilt, size, level
in vec4 tint;              // colour, flash
uniform vec2 res;
out vec3 nrm; out vec3 ed; out vec4 hue; out float up; out float lvl;
mat3 rx(float a){ float c=cos(a),s=sin(a); return mat3(1.,0.,0., 0.,c,s, 0.,-s,c); }
mat3 ry(float a){ float c=cos(a),s=sin(a); return mat3(c,0.,-s, 0.,1.,0., s,0.,c); }
mat3 rz(float a){ float c=cos(a),s=sin(a); return mat3(c,s,0., -s,c,0., 0.,0.,1.); }
void main(){
  mat3 m = rz(pos.w)*rx(look.y)*ry(look.x);
  vec3 q = m*v*look.z;
  nrm = m*n;
  hue = tint;
  lvl = look.w;
  up = v.y < -.2 ? 1. : 0.;
  ed = e;
  vec2 xy = pos.xy+q.xy;
  gl_Position = vec4(xy.x/res.x*2.-1., 1.-xy.y/res.y*2., -(pos.z+q.z)/2000., 1.);
}`;

// Each face is a pane of glass: clear and dark where you look into it, light gathering along its
// edges, and a hard glint off the panes that face the light
const FS = `#version 300 es
precision highp float;
in vec3 nrm, ed; in vec4 hue; in float up, lvl; out vec4 o;
void main(){
  vec3 N = normalize(nrm);
  vec3 key = normalize(vec3(-.55,-.62,.56)), side = normalize(vec3(.85,.1,.35));
  float d = max(dot(N,key),0.), s = max(dot(N,side),0.);
  float glance = pow(1.-abs(N.z), 3.);                                  // panes seen edge-on mirror the light
  float glint = pow(max(dot(N,normalize(key+vec3(0.,0.,1.))),0.), 22.);
  vec3 ice = mix(hue.rgb*1.25, vec3(.80,.93,1.), .34);

  vec3 w = fwidth(ed)*1.1;
  float room = clamp(.3/max(w.x,max(w.y,w.z)), .25, 1.); // small ones have no room for bright ridges
  vec3 l = 1.-smoothstep(vec3(0.), w, ed);
  float line = max(l.x,max(l.y,l.z));
  float rim = 1.-smoothstep(0., .30, min(ed.x,min(ed.y,ed.z)));          // 1 along the edges, 0 in the middle

  vec3 c = hue.rgb*(.18+.78*d+.18*s)*(.50+.62*up)*(.62+.55*rim);        // the glass itself, clear in the middle
  c += ice*(glint*1.15 + glance*.30 + d*rim*.22);                       // light on and inside the pane
  c += ice*line*room*(.55+.5*d);                                        // its cut edges
  c = mix(c, vec3(.8,.92,1.), hue.a*.5);
  o = vec4(c*mix(.2,1.12,lvl),1.);
}`;

// a pyramid on a square foot, its point upwards (y runs down the screen)
function pyramid() {
    const top = [0, -0.62, 0];
    const foot = [[-0.52, 0.36, -0.52], [0.52, 0.36, -0.52], [0.52, 0.36, 0.52], [-0.52, 0.36, 0.52]];
    const out = [];
    const face = (a, b, c, inner) => {
        const u = b.map((q, i) => q - a[i]);
        const w = c.map((q, i) => q - a[i]);
        let n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
        const l = Math.hypot(...n) * (n[0] * a[0] + n[1] * a[1] + n[2] * a[2] < 0 ? -1 : 1);
        n = n.map((q) => q / l);
        [a, b, c].forEach((q, i) => out.push(...q, ...n, i === 0 ? 1 : inner, i === 1 ? 1 : 0, i === 2 ? 1 : 0));
    };
    for (let i = 0; i < 4; i++) face(top, foot[i], foot[(i + 1) % 4], 0);
    face(foot[0], foot[1], foot[2], 0);
    face(foot[0], foot[2], foot[3], 0);
    return new Float32Array(out);
}

function program(gl, vs, fs) {
    const p = gl.createProgram();
    for (const [type, text] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
        const s = gl.createShader(type);
        gl.shaderSource(s, text);
        gl.compileShader(s);
        gl.attachShader(p, s);
    }
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
        const why = gl.getAttachedShaders(p).map((s) => gl.getShaderInfoLog(s)).concat(gl.getProgramInfoLog(p)).join('\n');
        throw new Error(`Logo shader: ${why}`);
    }
    const at = (name) => gl.getUniformLocation(p, name);
    return { p, at };
}

/**
 * canvas        the canvas to draw on (sized by CSS)
 * src, parts    the logo image, and where each piece of it goes ({ crop, x, y, w, h })
 * above         an element over the lower part of the canvas; the logo stays above it
 * reducedMotion draw the logo once, still
 * Returns { destroy }, or null where WebGL2 is missing.
 */
export function createLogoPyramids({ canvas, src, parts, above, reducedMotion = false }) {
    const gl = canvas.getContext('webgl2', { alpha: false, antialias: true, powerPreference: 'low-power' });
    if (!gl) return null;

    let back, blit, solid, quad, vao, moving, textures, backdrop;
    let bits = [];
    let dynamic = new Float32Array(0);
    let fixed = null;
    let logo = null;
    let aspect = 3;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let box = { x: 0, y: 0, w: 0, h: 0 };
    let unit = 1; // the logo's size on screen, relative to SAMPLE_WIDTH
    let grain = 5; // the gap between two pyramids, in the same units as the sampled logo
    let raf = 0;
    let last = 0;
    let visible = false;
    let ready = false;
    let dead = false;
    let assembled = false;
    const pointer = { x: 0, y: 0, px: 0, py: 0, active: false };

    const setup = () => {
        back = program(gl, BACK_VS, BACK_FS);
        blit = program(gl, BACK_VS, BLIT_FS);
        solid = program(gl, VS, FS);

        quad = gl.createVertexArray();
        gl.bindVertexArray(quad);
        gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
        for (const { p } of [back, blit]) {
            const a = gl.getAttribLocation(p, 'a');
            gl.enableVertexAttribArray(a);
            gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
        }

        vao = gl.createVertexArray();
        gl.bindVertexArray(vao);
        const attribute = (name, size, stride, offset, each) => {
            const a = gl.getAttribLocation(solid.p, name);
            gl.enableVertexAttribArray(a);
            gl.vertexAttribPointer(a, size, gl.FLOAT, false, stride * 4, offset * 4);
            gl.vertexAttribDivisor(a, each);
        };
        gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
        gl.bufferData(gl.ARRAY_BUFFER, pyramid(), gl.STATIC_DRAW);
        attribute('v', 3, 9, 0, 0);
        attribute('n', 3, 9, 3, 0);
        attribute('e', 3, 9, 6, 0);
        moving = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, moving);
        gl.bufferData(gl.ARRAY_BUFFER, dynamic.byteLength, gl.DYNAMIC_DRAW);
        attribute('pos', 4, 4, 0, 1);
        fixed = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, fixed);
        attribute('look', 4, 8, 0, 1);
        attribute('tint', 4, 8, 4, 1);

        const texture = () => {
            const t = gl.createTexture();
            gl.bindTexture(gl.TEXTURE_2D, t);
            for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
            for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR);
            return t;
        };
        textures = logo.maps.map(({ data, w, h }) => {
            const t = texture();
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, data);
            return t;
        });
        backdrop = { t: texture(), f: gl.createFramebuffer() };
    };

    const build = () => {
        bits = logo.points.map((p) => ({
            ...p,
            z: (p.level ? spread(0.9) : -1.6) * grain,
            yaw: Math.random() * TAU,
            // the bright ones lean their points towards the viewer, each its own way
            tilt: p.level ? -(0.25 + Math.random() * 0.6) : -0.9,
            home: p.level ? spread(0.75) : spread(2),
            spin: 0,
            turn: 0,
            swirl: spread(2.2),
            kick: 0.55 + Math.random() * 0.9,
            ox: reducedMotion ? 0 : spread(1100),
            oy: reducedMotion ? 0 : spread(620),
            vx: 0,
            vy: 0,
        }));
        // a few that came loose, left floating around it
        for (let i = 0; i < 22; i++) {
            const left = i % 2;
            bits.push({
                x: left ? -0.16 + Math.random() * 0.2 : 0.96 + Math.random() * 0.2,
                y: -0.05 + Math.random() * 0.98,
                level: 1,
                size: grain * (0.7 + Math.random() * 1.1),
                colour: rgb(pick(BLUE)),
                z: grain * 3,
                yaw: Math.random() * TAU,
                tilt: -Math.random() * 0.9,
                home: spread(1.4),
                spin: 0,
                turn: 0,
                swirl: spread(2.2),
                kick: 1.2,
                ox: 0,
                oy: 0,
                vx: 0,
                vy: 0,
            });
        }
        for (const b of bits) b.spin = b.home;
        dynamic = new Float32Array(bits.length * 4);
    };

    const paintBackdrop = () => {
        gl.bindTexture(gl.TEXTURE_2D, backdrop.t);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, canvas.width, canvas.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
        gl.bindFramebuffer(gl.FRAMEBUFFER, backdrop.f);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, backdrop.t, 0);
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.disable(gl.DEPTH_TEST);
        gl.useProgram(back.p);
        gl.uniform2f(back.at('res'), width, height);
        gl.uniform4f(back.at('box'), box.x, box.y, box.w, box.h);
        gl.uniform1f(back.at('floorY'), box.floor);
        gl.uniform1f(back.at('pad'), PAD);
        ['near', 'far'].forEach((name, i) => {
            gl.activeTexture(gl.TEXTURE0 + i);
            gl.bindTexture(gl.TEXTURE_2D, textures[i]);
            gl.uniform1i(back.at(name), i);
        });
        gl.activeTexture(gl.TEXTURE0);
        gl.bindVertexArray(quad);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    };

    // the whole logo in view, clear of the header above and the words below; false while hidden
    const measure = () => {
        const r = canvas.getBoundingClientRect();
        if (!r.width || !r.height) return false;
        width = r.width;
        height = r.height;
        const top = height < 500 ? 66 : width < 640 ? 76 : Math.min(120, Math.max(92, height * 0.13));
        const gap = Math.max(26, height * 0.075); // the floor shows between the logo and the words
        const bottom = gap + (above ? r.bottom - above.getBoundingClientRect().top : 0);
        const side = Math.max(18, width * 0.04);
        const room = height - top - bottom;
        let w = Math.min(width - side * 2, width * (width < 1025 ? 0.92 : 0.8), 1280);
        let h = w / aspect;
        if (h > room) {
            h = room;
            w = h * aspect;
        }
        box = { x: (width - w) / 2, y: top + (room - h) / 2, w, h };
        box.floor = box.y + h + Math.max(8, h * 0.055);
        unit = w / SAMPLE_WIDTH;
        return true;
    };

    const resize = () => {
        if (gl.isContextLost() || !measure()) return;
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);

        const looks = new Float32Array(bits.length * 8);
        bits.forEach((b, i) => looks.set([b.yaw, b.tilt, b.size * unit * 1.18, b.level, ...b.colour, 0], i * 8));
        gl.bindBuffer(gl.ARRAY_BUFFER, fixed);
        gl.bufferData(gl.ARRAY_BUFFER, looks, gl.STATIC_DRAW);
        paintBackdrop();
        draw();
        wake();
    };

    const SPRING = 4.2; // lower: slower to come back together
    const DAMPING = 3.1;
    const step = (dt) => {
        if (reducedMotion || !assembled) return false;
        let busy = pointer.active;
        const reach = Math.max(60, 90 * unit);
        const speedX = pointer.active ? (pointer.x - pointer.px) / dt : 0;
        const speedY = pointer.active ? (pointer.y - pointer.py) / dt : 0;
        const speed = Math.min(2600, Math.hypot(speedX, speedY));
        pointer.px = pointer.x;
        pointer.py = pointer.y;

        for (const p of bits) {
            let ax = -p.ox * SPRING - p.vx * DAMPING;
            let ay = -p.oy * SPRING - p.vy * DAMPING;
            if (pointer.active) {
                const dx = box.x + p.x * box.w + p.ox - pointer.x;
                const dy = box.y + p.y * box.h + p.oy - pointer.y;
                const d = Math.hypot(dx, dy) || 1;
                if (d < reach) {
                    const f = (1 - d / reach) ** 2 * p.kick;
                    const c = Math.cos(p.swirl);
                    const s = Math.sin(p.swirl);
                    const awayX = (dx * c - dy * s) / d;
                    const awayY = (dx * s + dy * c) / d;
                    ax += awayX * f * 3800 * unit;
                    ay += awayY * f * 3800 * unit;
                    p.vx += (awayX * speed * 0.18 + speedX * 0.22) * f * dt * 9;
                    p.vy += (awayY * speed * 0.18 + speedY * 0.22) * f * dt * 9;
                    p.turn += p.swirl * f * (6 + speed * 0.01) * dt * 9;
                }
            }
            p.vx += ax * dt;
            p.vy += ay * dt;
            p.ox += p.vx * dt;
            p.oy += p.vy * dt;
            p.turn += (-(p.spin - p.home) * 6 - p.turn * 3.5) * dt;
            p.spin += p.turn * dt;
            if (Math.abs(p.ox) + Math.abs(p.oy) > 0.15 || Math.abs(p.vx) + Math.abs(p.vy) > 1 || Math.abs(p.turn) > 0.01) busy = true;
        }
        return busy;
    };

    const draw = () => {
        if (gl.isContextLost()) return;
        bits.forEach((p, i) => {
            const off = Math.min(160, Math.hypot(p.ox, p.oy)); // thrown ones come forward, over the rest
            dynamic[i * 4] = box.x + p.x * box.w + p.ox;
            dynamic[i * 4 + 1] = box.y + p.y * box.h + p.oy;
            dynamic[i * 4 + 2] = p.z * unit + off;
            dynamic[i * 4 + 3] = p.spin + p.ox * 0.012; // tumbles as it travels
        });
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.disable(gl.DEPTH_TEST);
        gl.useProgram(blit.p);
        gl.uniform2f(blit.at('res'), width, height);
        gl.bindTexture(gl.TEXTURE_2D, backdrop.t);
        gl.bindVertexArray(quad);
        gl.drawArrays(gl.TRIANGLES, 0, 3);

        gl.enable(gl.DEPTH_TEST);
        gl.clear(gl.DEPTH_BUFFER_BIT);
        gl.useProgram(solid.p);
        gl.uniform2f(solid.at('res'), width, height);
        gl.bindBuffer(gl.ARRAY_BUFFER, moving);
        gl.bufferData(gl.ARRAY_BUFFER, dynamic, gl.DYNAMIC_DRAW);
        gl.bindVertexArray(vao);
        gl.drawArraysInstanced(gl.TRIANGLES, 0, 18, bits.length);
    };

    const frame = (now) => {
        raf = 0;
        if (dead || !visible) return;
        const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
        last = now;
        const busy = step(dt);
        draw();
        if (busy) raf = requestAnimationFrame(frame);
    };
    const wake = () => {
        if (raf || dead || !ready || !visible) return;
        last = performance.now();
        raf = requestAnimationFrame(frame);
    };

    const onMove = (e) => {
        const r = canvas.getBoundingClientRect();
        pointer.x = e.clientX - r.left;
        pointer.y = e.clientY - r.top;
        if (!pointer.active) {
            pointer.px = pointer.x;
            pointer.py = pointer.y;
        }
        pointer.active = true;
        wake();
    };
    const onLeave = () => {
        pointer.active = false;
    };
    const onLost = (e) => e.preventDefault();
    const onRestored = () => {
        if (dead || !ready) return;
        setup();
        resize();
    };

    const views = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (ready && !assembled && entry.intersectionRatio >= 0.7) assembled = true;
        wake();
    }, { threshold: [0, 0.7] });
    const sizes = new ResizeObserver(resize);

    if (above) document.fonts.ready.then(() => !dead && ready && resize());
    const events = [['pointermove', onMove], ['pointerdown', onMove], ['pointerleave', onLeave], ['pointercancel', onLeave], ['webglcontextlost', onLost], ['webglcontextrestored', onRestored]];
    for (const [name, fn] of events) canvas.addEventListener(name, fn, { passive: name.startsWith('pointer') });

    loadImage(src)
        .then((img) => {
            if (dead) return;
            aspect = Math.max(...parts.map((p) => p.x + p.w)) / Math.max(...parts.map((p) => p.y + p.h));
            measure();
            grain = Math.max(2.4, pyramidWidth(unit) / WIDTH_PER_STEP / unit);
            logo = sample(img, parts, grain);
            build();
            setup();
            ready = true;
            sizes.observe(canvas);
            views.observe(canvas);
            resize();
        })
        .catch((error) => console.warn(error));

    return {
        destroy() {
            dead = true;
            cancelAnimationFrame(raf);
            views.disconnect();
            sizes.disconnect();
            for (const [name, fn] of events) canvas.removeEventListener(name, fn);
        },
    };
}
