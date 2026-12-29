'use client';

import React, { useEffect, useRef } from 'react';
import styles from './introducingHero.module.scss';

const BASE = '/assets/images/introducingBroker/movement';
const POSTER = `${BASE}/poster.webp`;
// Photoreal layers, all rendered from the same camera:
// the bare plate, the lit gear metal (as solid discs), and the jewels and bridges on top.
const LAYERS = ['plate', 'metal', 'top'].map((name) => `${BASE}/${name}.webp`);

const WIDTH = 1600;
const HEIGHT = 912;
const RIM_SPEED = 0.62; // every rim moves at the same speed, so small wheels turn faster
const THICKNESS = 0.2;

// [x, y, z, radius, spokes, direction]. Side wheels are mirrored around the centre.
const SIDE = [
    [7.4, 1.6, 0.55, 3.0, 5, 1],
    [5.7, 5.9, 0.55, 1.75, 4, -1],
    [9.9, 6.4, 0.55, 2.45, 5, 1],
    [6.0, -2.45, 0.55, 1.45, 4, -1],
    [8.7, -3.6, 0.55, 1.6, 4, 1],
    [12.2, -0.4, 0.95, 2.1, 5, -1],
    [3.9, 9.6, 0.55, 2.3, 5, 1],
    [8.6, 11.2, 0.55, 2.6, 5, -1],
    [13.6, 10.4, 0.55, 2.6, 5, 1],
    [3.6, -5.0, 0.4, 1.9, 5, 1],
];
const CENTRE = [
    [0, 14.2, 0.55, 2.5, 5, 1],
    [0, 7.75, 0.4, 1.55, 4, 1],
    [0, 2.75, 0.4, 3.25, 5, -1],
    [0, -2.75, 0.4, 2.1, 5, 1],
];
const GEARS = [
    ...CENTRE,
    ...SIDE,
    ...SIDE.map(([x, y, z, r, spokes, dir]) => [-x, y, z, r, spokes, -dir]),
]
    .map(([x, y, z, r, spokes, dir], i) => ({
        x, y, z, r, spokes,
        teeth: Math.round((r * 22) / spokes) * spokes,
        speed: (dir * RIM_SPEED) / r,
        phase: i * 0.7,
    }))
    .sort((a, b) => a.z - b.z || b.y - a.y);

// Camera the layers were rendered with.
const VERTEX = `
attribute vec2 corner;
uniform vec4 bounds;
varying vec2 ndc;
void main() {
    ndc = mix(bounds.xy, bounds.zw, corner);
    gl_Position = vec4(ndc, 0.0, 1.0);
}`;

const FRAGMENT = `
precision highp float;
varying vec2 ndc;
uniform sampler2D layer;
uniform int mode;          // 0 copy a layer, 1 gear shadow on the plate, 2 gear
uniform vec3 centre;
uniform vec4 gear;         // radius, spokes, teeth, angle
const float TAU = 6.2831853;
const vec3 EYE = vec3(0.0, -10.5, 10.5);
const vec3 FORWARD = vec3(0.0, 0.78031, -0.62540);
const vec3 UP = vec3(0.0, 0.62540, 0.78031);
const vec2 LENS = vec2(0.529412, 0.301765);

vec2 onPlane(vec3 ray, float z) { return EYE.xy + ray.xy * ((z - EYE.z) / ray.z); }

// Signed distance to the wheel outline: negative inside the metal
float wheel(vec2 p) {
    p -= centre.xy;
    float d = length(p);
    float a = atan(p.y, p.x) - gear.w;
    float k = fract(a / TAU * gear.z);
    float tooth = smoothstep(0.10, 0.34, k) * (1.0 - smoothstep(0.50, 0.74, k));
    float rim = (d - (gear.x - 0.14 + 0.16 * tooth)) * 0.6;
    float s = TAU / gear.y;
    float spoke = d * abs(sin(mod(a + s * 0.5, s) - s * 0.5)) - 0.12;
    float hole = min(min(gear.x - 0.42 - d, d - (0.44 + gear.x * 0.08)), spoke);
    return max(rim, hole);
}

float shade(vec2 p, vec3 light, float soft) {
    vec2 q = p + (light.xy - p) * (centre.z / light.z);
    return 1.0 - smoothstep(-soft, soft, wheel(q));
}

void main() {
    vec2 uv = ndc * 0.5 + 0.5;
    if (mode == 0) { gl_FragColor = texture2D(layer, uv); return; }

    vec3 ray = FORWARD + vec3(1.0, 0.0, 0.0) * ndc.x * LENS.x + UP * ndc.y * LENS.y;
    if (mode == 1) {
        vec2 p = onPlane(ray, 0.0);
        float dark = 0.40 * shade(p, vec3(-9.0, 8.0, 11.0), 0.13) + 0.40 * shade(p, vec3(10.0, 9.0, 10.0), 0.11);
        gl_FragColor = vec4(vec3(1.0 - dark), 1.0);
        return;
    }

    float top = centre.z + ${(THICKNESS / 2).toFixed(2)};
    vec2 p = onPlane(ray, top);
    float depth = dot(vec3(p, top) - EYE, FORWARD);
    // Lens blur away from the focus distance, plus about a pixel of antialiasing
    float soft = 0.0011 * depth + 0.035 * abs(depth - 13.6) / 13.6 * depth * 0.32;
    float d = wheel(p);
    float face = 1.0 - smoothstep(-soft, soft, d);

    // Side walls: walk down through the thickness, then close in on where the ray meets the outline
    float wall = 0.0;
    vec2 hit = p;
    vec2 before = p;
    bool found = false;
    vec2 bottom = onPlane(ray, top - ${THICKNESS.toFixed(2)});
    for (int i = 1; i <= 7; i++) {
        vec2 q = mix(p, bottom, float(i) / 7.0);
        float w = wheel(q);
        if (!found) {
            wall = max(wall, 1.0 - smoothstep(-soft, soft, w));
            hit = q;
            if (w < 0.0) {
                found = true;
                wall = 1.0;
                vec2 inside = q;
                for (int j = 0; j < 4; j++) {
                    vec2 m = (before + inside) * 0.5;
                    if (wheel(m) < 0.0) inside = m; else before = m;
                }
                hit = inside;
            }
            before = q;
        }
    }
    float alpha = max(face, wall);
    if (alpha < 0.004) discard;

    vec3 metal = texture2D(layer, uv).rgb;
    float e = 0.02;
    vec2 at = face > 0.5 ? p : hit;
    float c = wheel(at);
    vec2 n = vec2(wheel(at + vec2(e, 0.0)) - c, wheel(at + vec2(0.0, e)) - c);
    n /= max(length(n), 0.0001);
    float left = max(dot(n, normalize(vec2(-9.0, 8.0) - at)), 0.0);
    float right = max(dot(n, normalize(vec2(10.0, 9.0) - at)), 0.0);

    vec3 side = metal * (0.16 + 0.42 * left + 0.36 * right);
    // Polished chamfer that catches the two lamps along the edge
    float edge = smoothstep(-0.055 - soft, -0.012, d);
    vec3 lit = metal * mix(1.0, 0.52 + 0.75 * left + 0.65 * right, edge) + edge * (left * vec3(0.16, 0.19, 0.24) + right * vec3(0.20, 0.16, 0.11));
    gl_FragColor = vec4(mix(side, lit, face) * alpha, alpha);
}`;

const F = [0, 0.78031, -0.6254];
const U = [0, 0.6254, 0.78031];

function project(x, y, z) {
    const v = [x, y + 10.5, z - 10.5];
    const depth = v[1] * F[1] + v[2] * F[2];
    return [v[0] / depth / 0.529412, (v[1] * U[1] + v[2] * U[2]) / depth / 0.301765];
}

// Screen rectangle holding a wheel, so each one only shades its own pixels.
function boundsOf({ x, y, z, r }, pad, low, high) {
    const box = [1, 1, -1, -1];
    const R = r + pad;
    for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        for (const h of [low, high]) {
            const [px, py] = project(x + Math.cos(a) * R * 1.02, y + Math.sin(a) * R * 1.02, h);
            box[0] = Math.min(box[0], px);
            box[1] = Math.min(box[1], py);
            box[2] = Math.max(box[2], px);
            box[3] = Math.max(box[3], py);
        }
    }
    return box.map((v) => Math.max(-1, Math.min(1, v)));
}

function loadImage(src) {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = src;
    });
}

function createRenderer(canvas, images) {
    const gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' });
    if (!gl) return null;

    const program = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) {
        const shader = gl.createShader(type);
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
    gl.useProgram(program);

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
    const corner = gl.getAttribLocation(program, 'corner');
    gl.enableVertexAttribArray(corner);
    gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);

    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    const [plate, metal, top] = images.map((img) => {
        const texture = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        return texture;
    });

    const at = Object.fromEntries(
        ['bounds', 'mode', 'centre', 'gear'].map((name) => [name, gl.getUniformLocation(program, name)])
    );
    const wheels = GEARS.map((g) => ({
        ...g,
        shadowBounds: boundsOf(g, 1.3, 0, 0),
        gearBounds: boundsOf(g, 0.2, g.z - THICKNESS, g.z + THICKNESS),
    }));
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.enable(gl.BLEND);

    const quad = (mode, bounds) => {
        gl.uniform1i(at.mode, mode);
        gl.uniform4fv(at.bounds, bounds);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
    const wheel = (mode, g, bounds, time) => {
        gl.uniform3f(at.centre, g.x, g.y, g.z);
        gl.uniform4f(at.gear, g.r, g.spokes, g.teeth, (g.phase + g.speed * time) % (Math.PI * 2));
        quad(mode, bounds);
    };
    const full = [-1, -1, 1, 1];

    return {
        draw(time) {
            gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
            gl.bindTexture(gl.TEXTURE_2D, plate);
            quad(0, full);

            gl.blendFunc(gl.ZERO, gl.SRC_COLOR);
            for (const g of wheels) wheel(1, g, g.shadowBounds, time);

            gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
            gl.bindTexture(gl.TEXTURE_2D, metal);
            for (const g of wheels) wheel(2, g, g.gearBounds, time);

            gl.bindTexture(gl.TEXTURE_2D, top);
            quad(0, full);
        },
        dispose() {
            gl.getExtension('WEBGL_lose_context')?.loseContext();
        },
    };
}

// Turning watch wheels. The poster shows first, and stays if WebGL or motion is unavailable.
export default function GearMovement() {
    const holderRef = useRef(null);

    useEffect(() => {
        const holder = holderRef.current;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

        let renderer = null;
        let canvas = null;
        let raf = 0;
        let visible = false;
        let cancelled = false;
        let time = 0;
        let last = 0;

        const frame = (now) => {
            raf = requestAnimationFrame(frame);
            time += Math.min(now - last, 60) / 1000; // no jump after a pause
            last = now;
            renderer.draw(time);
        };
        const sync = () => {
            const run = Boolean(renderer) && visible;
            if (run && !raf) {
                last = performance.now();
                raf = requestAnimationFrame(frame);
            } else if (!run && raf) {
                cancelAnimationFrame(raf);
                raf = 0;
            }
        };

        const observer = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            sync();
        });
        observer.observe(holder);

        const onLost = () => {
            renderer = null;
            sync();
            canvas.remove();
        };

        Promise.all(LAYERS.map(loadImage))
            .then((images) => {
                if (cancelled) return;
                canvas = document.createElement('canvas');
                canvas.width = WIDTH;
                canvas.height = HEIGHT;
                renderer = createRenderer(canvas, images);
                if (!renderer) return;
                canvas.addEventListener('webglcontextlost', onLost);
                renderer.draw(0);
                holder.appendChild(canvas);
                sync();
            })
            .catch(() => {}); // the poster is already showing

        return () => {
            cancelled = true;
            observer.disconnect();
            cancelAnimationFrame(raf);
            if (canvas) {
                canvas.removeEventListener('webglcontextlost', onLost);
                canvas.remove();
            }
            renderer?.dispose();
        };
    }, []);

    return (
        <div className={styles.movement} ref={holderRef}>
            <img src={POSTER} alt="" fetchPriority="high" />
        </div>
    );
}
