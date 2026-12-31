// The footer's glass, drawn by GlassPanel: one sheet behind the logo and links, another behind the
// copyright bar, and a dark band between them for the legal text.
export const FOOTER_GLASS = `#version 300 es
precision highp float;
uniform vec2 uSize;   // footer size, css px
uniform float uDpr;
uniform vec2 uBand;   // top and bottom of the dark band, css px
uniform float uTime;  // seconds
out vec4 outColor;

const float BEVEL = 30.0;

float hash(vec2 p) { return fract(sin(dot(p, vec2(12.98, 78.23))) * 43758.5); }
float glow(vec2 p, vec2 c, vec2 r) { vec2 q = (p - c) / r; return exp(-dot(q, q)); }

// The CTA section's silky waves, in a deeper blue, lit by a few soft lamps
vec3 scene(vec2 p) {
    vec2 q = (p + vec2(800.0 - uSize.x * 0.5, 0.0)) / 620.0;
    q += 0.32 * vec2(sin(q.y * 2.1 + 1.2 + uTime * 0.23), sin(q.x * 1.7 + 0.4 - uTime * 0.19));
    q += 0.16 * vec2(sin(q.y * 3.7 + 2.0 - uTime * 0.31), cos(q.x * 3.1 + 1.0 + uTime * 0.27));
    float f = 0.5 + 0.5 * sin((q.x * 0.75 + q.y * 1.35) * 5.2 - uTime * 0.42 + sin(q.x * 2.3 - q.y) * 1.1);
    f *= f;
    float lamps = 0.75 * glow(p, vec2(uSize.x * 0.36, uBand.x - 30.0), vec2(uSize.x * 0.34, 190.0))
        + 0.45 * glow(p, vec2(uSize.x * 0.9, 40.0), vec2(uSize.x * 0.25, 230.0))
        + 0.95 * glow(p, vec2(uSize.x * 0.5, uSize.y), vec2(uSize.x * 0.36, 90.0));
    return mix(vec3(0.004, 0.008, 0.022), vec3(0.03, 0.075, 0.2), f) + vec3(0.035, 0.115, 0.36) * lamps * (0.42 + 0.58 * f);
}

void main() {
    vec2 p = vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y) / uDpr;

    // Distance to the nearest glass edge, below zero inside the glass, and the way that edge faces
    float top = 3.0 - p.y, upper = p.y - uBand.x, lower = uBand.y - p.y;
    float band = min(upper, lower);
    float d = max(top, band);
    float n = band > top && upper < lower ? 1.0 : -1.0;

    // The band: deep, with a little of the glass's light spilling in
    float e = max(d, 0.0);
    vec3 col = vec3(0.006, 0.011, 0.026) * (1.0 - 0.55 * exp(-e / 16.0)) + vec3(0.013, 0.038, 0.126) * exp(-e / 85.0);

    if (d < 1.0) {
        float k = 1.0 - clamp(-d / BEVEL, 0.0, 1.0);
        vec3 g;
        if (k > 0.0) {
            // the edge bends what is behind it, each colour a little differently, like real glass
            vec2 off = vec2(0.0, -n * k * k * k * 96.0);
            g = vec3(scene(p + off * 0.92).r, scene(p + off).g, scene(p + off * 1.1).b);
        } else {
            g = scene(p);
        }
        float lit = n < 0.0 ? 0.86 : 0.0, far = n > 0.0 ? 0.86 : 0.0;
        g *= 1.0 - k * k * 0.3;
        g += vec3(0.022, 0.042, 0.095);
        g += vec3(0.0275, 0.037, 0.055) * (1.0 - smoothstep(0.0, 260.0, p.y));
        g += vec3(0.55, 0.75, 1.0) * k * k * (0.24 * lit + 0.19 * far + 0.04);
        float rim = exp(-pow((d + 1.2) / 0.95, 2.0));
        float inner = exp(-pow((d + BEVEL * 0.62) / 2.4, 2.0));
        float run = 0.5 + 0.5 * glow(p, vec2(uSize.x * 0.42, p.y), vec2(uSize.x * 0.42, 1.0)); // fades along the edge
        g += vec3(0.78, 0.88, 1.0) * rim * 0.75 * run;
        g += vec3(0.6, 0.78, 1.0) * inner * 0.26 * (0.15 + 0.6 * far + 0.4 * lit) * run;
        // one broad reflection across the upper sheet
        float s = p.x + p.y * 0.62 - uSize.x * 0.74;
        float shine = smoothstep(0.0, 3.0, s) * (1.0 - smoothstep(150.0, 310.0, s));
        g += vec3(0.03, 0.038, 0.05) * shine * (1.0 - smoothstep(uBand.x * 0.45, uBand.x, p.y));
        col = mix(col, g, smoothstep(0.6, -0.6, d));
    }
    col += (hash(gl_FragCoord.xy) - 0.5) / 128.0; // hides banding in the dark blues
    outColor = vec4(col, 1.0);
}`;

export const measureFooter = (gl, uniform, footer) => {
    const top = footer.getBoundingClientRect().top;
    const band = footer.querySelector('[data-legal-band]').getBoundingClientRect();
    gl.uniform2f(uniform('uBand'), band.top - top, band.bottom - top);
};
