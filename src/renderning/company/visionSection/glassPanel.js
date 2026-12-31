'use client';

import { useEffect, useRef } from 'react';

// Draws the section's blue light and the clear glass card over it: the light really bends
// through the card's bevel. The waves drift slowly, only while the section is on screen.
// Another section can draw its own glass with the same engine: `fragment` is its shader, and
// `measure(gl, uniform, section)` sets what that shader needs whenever the size changes. Both must
// be constants outside the component. The footer does this.
const FRAME_MS = 1000 / 30;

const VERTEX = `#version 300 es
void main() {
    vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
    gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

const FRAGMENT = `#version 300 es
precision highp float;
uniform vec2 uSize;   // section size, css px
uniform float uDpr;
uniform vec4 uCard;   // card centre + half size, css px
uniform float uRadius;
uniform float uStacked;
uniform float uTime;  // seconds
out vec4 outColor;

float box(vec2 p, vec2 c, vec2 h, float r) {
    vec2 q = abs(p - c) - h + r;
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.98, 78.23))) * 43758.5); }

// Dark navy waves over near-black
const vec3 NIGHT = vec3(1.0, 2.0, 5.0) / 255.0;
const vec3 WAVE = vec3(8.0, 15.0, 34.0) / 255.0; // #080F22

// Silky folds of blue light, brighter on the coin's side
vec3 scene(vec2 p) {
    vec2 q = (p + vec2(800.0 - uSize.x * 0.5, 0.0)) / 620.0;
    q += 0.32 * vec2(sin(q.y * 2.1 + 1.2 + uTime * 0.23), sin(q.x * 1.7 + 0.4 - uTime * 0.19));
    q += 0.16 * vec2(sin(q.y * 3.7 + 2.0 - uTime * 0.31), cos(q.x * 3.1 + 1.0 + uTime * 0.27));
    float f = 0.5 + 0.5 * sin((q.x * 0.75 + q.y * 1.35) * 5.2 - uTime * 0.42 + sin(q.x * 2.3 - q.y) * 1.1);
    vec3 c = mix(NIGHT, WAVE, f * f);
    float side = mix(smoothstep(0.12, 0.78, p.x / uSize.x), smoothstep(0.2, 0.8, p.y / uSize.y), uStacked);
    return mix(NIGHT, c, mix(0.4, 1.0, side)); // never brighter than the wave colour
}

void main() {
    vec2 p = vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y) / uDpr;
    vec2 c = uCard.xy, h = uCard.zw;
    float d = box(p, c, h, uRadius);

    vec3 col = scene(p);
    col *= 1.0 - 0.5 * exp(-max(box(p, c + vec2(0.0, 30.0), h - 10.0, uRadius), 0.0) / 30.0);

    if (d < 1.0) {
        vec2 e = vec2(0.7, 0.0);
        vec2 n = normalize(vec2(
            box(p + e.xy, c, h, uRadius) - box(p - e.xy, c, h, uRadius),
            box(p + e.yx, c, h, uRadius) - box(p - e.yx, c, h, uRadius)) + 1e-6);
        float bevel = uRadius;
        float k = 1.0 - clamp(-d / bevel, 0.0, 1.0);
        vec2 off = -n * k * k * k * bevel * 2.2;
        // Slightly different bend per channel, like real glass
        vec3 g = scene(p + off);
        if (k > 0.0) {
            g.r = scene(p + off * 0.93).r;
            g.b = scene(p + off * 1.09).b;
        }

        float l = dot(n, normalize(vec2(-0.55, -0.83)));
        float lit = max(l, 0.0), far = max(-l, 0.0);
        float rim = exp(-pow((d + 1.4) / 1.1, 2.0));
        float inner = exp(-pow((d + bevel * 0.62) / 2.2, 2.0));
        g *= 1.0 - k * k * 0.28;
        g += vec3(0.80, 0.90, 1.0) * k * k * (0.42 * pow(lit, 1.5) + 0.30 * far * far);
        g += vec3(rim * (0.22 + 0.95 * l * l));
        g += vec3(0.75, 0.88, 1.0) * inner * 0.6 * (0.05 + 0.5 * pow(far, 3.0) + 0.32 * pow(lit, 3.0));

        // Calm the light behind the text so it stays readable
        float calm = mix(smoothstep(0.1, -0.7, (p.x - c.x) / h.x), smoothstep(0.35, -0.1, (p.y - c.y) / h.y), uStacked);
        g = mix(g, g * 0.62 + vec3(0.015, 0.035, 0.10), calm * 0.8);
        g += vec3(0.05, 0.08, 0.14);
        g += vec3(0.7, 0.85, 1.0) * 0.07 * (1.0 - smoothstep(0.0, 220.0, p.y - (c.y - h.y)));
        col = mix(col, g, smoothstep(0.6, -0.6, d));
    }
    col += (hash(gl_FragCoord.xy) - 0.5) / 128.0; // hides banding in the dark blues
    outColor = vec4(col, 1.0);
}`;

export default function GlassPanel({ cardRef, className, fragment = FRAGMENT, measure, maxDpr = 1.5 }) {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const card = cardRef?.current;
        const section = canvas?.parentElement;
        const gl = canvas?.getContext('webgl2', { antialias: false, alpha: false });
        if (!gl || (!card && !measure)) return undefined; // the CSS background and card styles stay visible

        const stillMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        let program;
        let timeUniform;
        let frame = 0;
        let onScreen = false;
        let last = 0;
        let time = 0;

        const build = () => {
            program = gl.createProgram();
            for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, fragment]]) {
                const shader = gl.createShader(type);
                gl.shaderSource(shader, source);
                gl.compileShader(shader);
                gl.attachShader(program, shader);
                gl.deleteShader(shader);
            }
            gl.linkProgram(program);
            if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return false;
            gl.useProgram(program);
            timeUniform = gl.getUniformLocation(program, 'uTime');
            return true;
        };

        const draw = () => {
            gl.uniform1f(timeUniform, time);
            gl.drawArrays(gl.TRIANGLES, 0, 3);
        };

        const resize = () => {
            const width = section.clientWidth;
            const height = section.clientHeight;
            if (!width || !height || gl.isContextLost()) return;
            const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
            const uniform = (name) => gl.getUniformLocation(program, name);
            canvas.width = Math.round(width * dpr);
            canvas.height = Math.round(height * dpr);
            gl.viewport(0, 0, canvas.width, canvas.height);
            gl.uniform2f(uniform('uSize'), width, height);
            gl.uniform1f(uniform('uDpr'), dpr);
            if (measure) {
                measure(gl, uniform, section);
            } else {
                const a = section.getBoundingClientRect();
                const b = card.getBoundingClientRect();
                gl.uniform4f(uniform('uCard'), b.left - a.left + b.width / 2, b.top - a.top + b.height / 2, b.width / 2, b.height / 2);
                gl.uniform1f(uniform('uRadius'), parseFloat(getComputedStyle(card).borderTopLeftRadius) || 36);
                gl.uniform1f(uniform('uStacked'), window.matchMedia('(max-width: 1024px)').matches ? 1 : 0);
            }
            draw();
            section.dataset.glass = 'on';
        };

        const tick = (now) => {
            frame = requestAnimationFrame(tick);
            const elapsed = now - last;
            if (elapsed < FRAME_MS - 2) return;
            last = now;
            time += Math.min(elapsed, 100) / 1000; // no jump after a pause
            draw();
        };
        const update = () => {
            cancelAnimationFrame(frame);
            if (onScreen && !stillMotion.matches && !gl.isContextLost()) frame = requestAnimationFrame(tick);
        };

        if (!build()) return undefined;
        const onLost = (event) => {
            event.preventDefault();
            cancelAnimationFrame(frame);
            delete section.dataset.glass;
        };
        const onRestored = () => {
            if (!build()) return;
            resize();
            update();
        };
        canvas.addEventListener('webglcontextlost', onLost);
        canvas.addEventListener('webglcontextrestored', onRestored);
        stillMotion.addEventListener('change', update);
        const sizeObserver = new ResizeObserver(resize);
        sizeObserver.observe(section);
        if (card) sizeObserver.observe(card);
        const viewObserver = new IntersectionObserver(([entry]) => {
            onScreen = entry.isIntersecting;
            update();
        });
        viewObserver.observe(section);

        return () => {
            cancelAnimationFrame(frame);
            sizeObserver.disconnect();
            viewObserver.disconnect();
            stillMotion.removeEventListener('change', update);
            canvas.removeEventListener('webglcontextlost', onLost);
            canvas.removeEventListener('webglcontextrestored', onRestored);
            gl.deleteProgram(program);
            delete section.dataset.glass;
        };
    }, [cardRef, fragment, measure, maxDpr]);

    return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
