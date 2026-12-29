'use client';

import React, { useEffect, useRef, useState } from 'react';
import styles from './contactHero.module.scss';

// Trading desks shown on the planet. `side` places the desk left (-1), centre (0) or right (1);
// `depth` is how far below the horizon it sits on the surface.
const DESKS = [
    { key: 'london', flag: 'GB', name: 'London', online: 6, side: -1, depth: 92, tz: 'Europe/London' },
    { key: 'dubai', flag: 'AE', name: 'Dubai', online: 4, side: 0, depth: 120, tz: 'Asia/Dubai' },
    { key: 'singapore', flag: 'SG', name: 'Singapore', online: 5, side: 1, depth: 92, tz: 'Asia/Singapore' },
];

// Room above the horizon for the atmosphere and the floating desk panels.
const SKY = 125;
// How high the glass nodes float above the surface.
const LIFT = 38;
const NODE_R = 12.5;

// Light comes from the upper left, slightly towards the viewer.
const LIGHT = (() => {
    const v = [-0.55, 0.62, 0.56];
    const n = Math.hypot(...v);
    return v.map((c) => c / n);
})();

// Small deterministic random so the pattern doesn't jump on resize.
function seeded(seed) {
    let s = seed;
    return () => {
        s = (s * 16807) % 2147483647;
        return (s - 1) / 2147483646;
    };
}

// ── Geometry ─────────────────────────────────────────────────────
function geometry(w, h) {
    const R = Math.max(w * 0.74, 320);
    const cx = w / 2;
    const cy = SKY + R;
    const spread = Math.min(w * 0.31, R * 0.62);
    const hubs = DESKS.map((d) => {
        const x = cx + spread * d.side;
        const limb = cy - Math.sqrt(R * R - (x - cx) * (x - cx));
        const ground = limb + d.depth;
        return { ...d, x, ground, y: ground - LIFT };
    });
    return { w, h, R, cx, cy, hubs };
}

function links(hubs) {
    const out = [];
    for (let i = 0; i < hubs.length; i++) {
        for (let j = i + 1; j < hubs.length; j++) {
            const a = hubs[i];
            const b = hubs[j];
            const lift = j - i > 1 ? 150 : 78;
            const from = { x: a.x, y: a.ground };
            const to = { x: b.x, y: b.ground };
            out.push({ a: from, b: to, c: { x: (a.x + b.x) / 2, y: Math.min(from.y, to.y) - lift } });
        }
    }
    return out;
}

function quad(p0, c, p1, t) {
    const u = 1 - t;
    return {
        x: u * u * p0.x + 2 * u * t * c.x + t * t * p1.x,
        y: u * u * p0.y + 2 * u * t * c.y + t * t * p1.y,
    };
}

// Points spread evenly over the sphere (Fibonacci lattice), each flagged as land or sea.
// Density follows the size, so the dots stay about 7px apart on screen.
function makeSphere(R) {
    const N = Math.round(Math.min(60000, Math.max(9000, (4 * Math.PI * R * R) / 52)));
    const golden = Math.PI * (3 - Math.sqrt(5));
    const rand = seeded(11);
    const jitter = Math.sqrt(4 / N);
    const pts = [];
    for (let i = 0; i < N; i++) {
        const y = 1 - (i / (N - 1)) * 2;
        const r = Math.sqrt(1 - y * y);
        // A little jitter hides the spiral the lattice would otherwise show
        const lon = golden * i + (rand() - 0.5) * jitter * 2;
        const lat = Math.asin(y) + (rand() - 0.5) * jitter;
        // Layered waves make continent-like patches
        const n =
            Math.sin(lon * 2.0 + lat * 3.1) +
            Math.sin(lat * 5.3 - lon * 1.4 + 1.2) * 0.8 +
            Math.cos(lon * 4.6 + lat * 1.7) * 0.5;
        pts.push({ lat, lon, r, y, land: n > 0.55 });
    }
    return pts;
}

function makeStars(w) {
    const rand = seeded(7);
    return Array.from({ length: 70 }, () => ({
        x: rand() * w,
        y: rand() * (SKY + 30),
        base: rand() * 0.4,
        speed: 0.5 + rand() * 1.6,
        phase: rand() * Math.PI * 2,
    }));
}

// Rotate a point on the unit sphere by the planet's spin and tilt, then project it.
const TILT = 0.62;
function project(lat, lon, spin, g) {
    const l = lon + spin;
    const x = Math.cos(lat) * Math.sin(l);
    const y0 = Math.sin(lat);
    const z0 = Math.cos(lat) * Math.cos(l);
    const y = y0 * Math.cos(TILT) - z0 * Math.sin(TILT);
    const z = y0 * Math.sin(TILT) + z0 * Math.cos(TILT);
    return { sx: g.cx + x * g.R, sy: g.cy - y * g.R, x, y, z };
}

// ── Static layers ────────────────────────────────────────────────
function drawBack(ctx, g) {
    const { w, h, R, cx, cy } = g;
    ctx.clearRect(0, 0, w, h);

    // Wide atmospheric scatter above the horizon
    const haze = ctx.createRadialGradient(cx, cy, R * 0.98, cx, cy, R + 190);
    haze.addColorStop(0, 'rgba(96, 165, 250, 0.42)');
    haze.addColorStop(0.1, 'rgba(59, 130, 246, 0.2)');
    haze.addColorStop(0.45, 'rgba(37, 99, 235, 0.06)');
    haze.addColorStop(1, 'rgba(37, 99, 235, 0)');
    ctx.fillStyle = haze;
    ctx.beginPath();
    ctx.arc(cx, cy, R + 190, 0, Math.PI * 2);
    ctx.fill();

    // Planet body, lit from the upper left
    const lx = cx - R * 0.42;
    const ly = cy - R * 0.92;
    const body = ctx.createRadialGradient(lx, ly, 0, cx, cy, R * 1.05);
    body.addColorStop(0, '#1a3d8f');
    body.addColorStop(0.28, '#0c2363');
    body.addColorStop(0.6, '#06123a');
    body.addColorStop(1, '#02050f');
    ctx.fillStyle = body;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.fill();
}

function drawFront(ctx, g) {
    const { w, h, R, cx, cy } = g;
    ctx.clearRect(0, 0, w, h);

    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.clip();

    // Night side: the far side of the terminator falls into shadow
    const night = ctx.createLinearGradient(cx - R * 0.6, cy - R, cx + R * 0.7, cy - R * 0.55);
    night.addColorStop(0, 'rgba(2, 5, 15, 0)');
    night.addColorStop(0.55, 'rgba(2, 5, 15, 0.12)');
    night.addColorStop(1, 'rgba(2, 5, 15, 0.55)');
    ctx.fillStyle = night;
    ctx.fillRect(0, 0, w, h);

    // Fresnel: the atmosphere thickens towards the edge of the disc
    const fres = ctx.createRadialGradient(cx, cy, R * 0.82, cx, cy, R);
    fres.addColorStop(0, 'rgba(59, 130, 246, 0)');
    fres.addColorStop(0.7, 'rgba(59, 130, 246, 0.12)');
    fres.addColorStop(0.93, 'rgba(96, 165, 250, 0.35)');
    fres.addColorStop(1, 'rgba(191, 219, 254, 0.6)');
    ctx.fillStyle = fres;
    ctx.fillRect(0, 0, w, h);

    // Soft sheen where the light grazes the surface
    const sx = cx - R * 0.34;
    const sy = cy - R * 0.9;
    const sheen = ctx.createRadialGradient(sx, sy, 0, sx, sy, R * 0.38);
    sheen.addColorStop(0, 'rgba(219, 234, 254, 0.16)');
    sheen.addColorStop(1, 'rgba(219, 234, 254, 0)');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();

    // A crisp limb: bright on the lit side, fading into the night side
    const limb = ctx.createLinearGradient(cx - R, 0, cx + R, 0);
    limb.addColorStop(0, 'rgba(191, 219, 254, 0.25)');
    limb.addColorStop(0.32, 'rgba(219, 234, 254, 0.95)');
    limb.addColorStop(0.62, 'rgba(147, 197, 253, 0.55)');
    limb.addColorStop(1, 'rgba(96, 165, 250, 0.12)');
    ctx.strokeStyle = limb;
    ctx.lineWidth = 1.6;
    ctx.shadowColor = 'rgba(96, 165, 250, 0.9)';
    ctx.shadowBlur = 18;
    ctx.beginPath();
    ctx.arc(cx, cy, R, Math.PI, Math.PI * 2);
    ctx.stroke();
    ctx.shadowBlur = 0;
}

// ── Animated layers ──────────────────────────────────────────────
function drawSurface(ctx, g, sphere, stars, time, spin) {
    const { w, h } = g;
    ctx.clearRect(0, 0, w, h);

    stars.forEach((st) => {
        const tw = 0.55 + 0.45 * Math.sin(time * 0.001 * st.speed + st.phase);
        ctx.fillStyle = `rgba(200, 220, 255, ${st.base * tw + 0.04})`;
        ctx.fillRect(st.x, st.y, 1.2, 1.2);
    });

    // Graticule: meridians and parallels bend with the curvature
    ctx.lineWidth = 0.8;
    const line = (pts) => {
        let open = false;
        ctx.beginPath();
        pts.forEach(([lat, lon]) => {
            const p = project(lat, lon, spin, g);
            if (p.z < 0.02 || p.sy > h + 10) {
                open = false;
                return;
            }
            if (!open) ctx.moveTo(p.sx, p.sy);
            else ctx.lineTo(p.sx, p.sy);
            open = true;
        });
        ctx.stroke();
    };
    ctx.strokeStyle = 'rgba(147, 197, 253, 0.07)';
    for (let m = 0; m < 18; m++) {
        const lon = (m / 18) * Math.PI * 2;
        line(Array.from({ length: 60 }, (_, i) => [-Math.PI / 2 + (i / 59) * Math.PI, lon]));
    }
    for (let p = -4; p <= 4; p++) {
        const lat = (p / 5) * (Math.PI / 2);
        line(Array.from({ length: 120 }, (_, i) => [lat, (i / 119) * Math.PI * 2]));
    }

    // Surface dots: limb-darkened and lit by the key light
    for (let i = 0; i < sphere.length; i++) {
        const s = sphere[i];
        const p = project(s.lat, s.lon, spin, g);
        if (p.z <= 0 || p.sy > h + 2 || p.sy < 0) continue;
        const lit = Math.max(0, p.x * LIGHT[0] + p.y * LIGHT[1] + p.z * LIGHT[2]);
        const shade = 0.25 + 0.75 * lit;
        const fore = Math.pow(p.z, 0.6);
        if (s.land) {
            ctx.fillStyle = `rgba(175, 212, 255, ${(0.3 + 0.7 * shade) * fore})`;
            const r = 1 + 1 * fore;
            ctx.fillRect(p.sx - r / 2, p.sy - r / 2, r, r);
        } else if (i % 3 === 0) {
            ctx.fillStyle = `rgba(96, 165, 250, ${(0.07 + 0.2 * shade) * fore})`;
            ctx.fillRect(p.sx - 0.5, p.sy - 0.5, 1, 1);
        }
    }
}

// A glass sphere: deep body, offset highlight, bright rim and a tiny specular point
function drawGlassNode(ctx, x, y, r) {
    ctx.save();
    ctx.shadowColor = 'rgba(59, 130, 246, 0.85)';
    ctx.shadowBlur = 22;
    const body = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r);
    body.addColorStop(0, '#eaf3ff');
    body.addColorStop(0.28, '#7db4ff');
    body.addColorStop(0.62, '#2563eb');
    body.addColorStop(1, '#0a1f5c');
    ctx.fillStyle = body;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Light bounced up from the planet, caught on the lower rim
    const rim = ctx.createLinearGradient(x, y - r, x, y + r);
    rim.addColorStop(0, 'rgba(255, 255, 255, 0.55)');
    rim.addColorStop(0.5, 'rgba(255, 255, 255, 0.05)');
    rim.addColorStop(1, 'rgba(147, 197, 253, 0.85)');
    ctx.strokeStyle = rim;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(x, y, r - 0.6, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
    ctx.beginPath();
    ctx.ellipse(x - r * 0.38, y - r * 0.45, r * 0.26, r * 0.15, -0.6, 0, Math.PI * 2);
    ctx.fill();
}

function drawFx(ctx, g, paths, time, animate) {
    const { w, h, hubs } = g;
    ctx.clearRect(0, 0, w, h);

    // Each node bobs gently; the arcs follow it
    const bob = hubs.map((hub, i) => (animate ? Math.sin(time / 1300 + i * 1.7) * 3.5 : 0));
    const at = (hub) => ({ x: hub.x, y: hub.y + bob[hubs.indexOf(hub)] });

    // Ground: contact shadow, a pool of light and ripples spreading over the surface
    hubs.forEach((hub, i) => {
        const gx = hub.x;
        const gy = hub.ground;
        const pool = ctx.createRadialGradient(gx, gy, 0, gx, gy, 34);
        pool.addColorStop(0, 'rgba(147, 197, 253, 0.45)');
        pool.addColorStop(1, 'rgba(59, 130, 246, 0)');
        ctx.fillStyle = pool;
        ctx.beginPath();
        ctx.ellipse(gx, gy, 34, 9, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = 'rgba(1, 4, 14, 0.55)';
        ctx.beginPath();
        ctx.ellipse(gx, gy + 1, 9 - bob[i] * 0.4, 2.6, 0, 0, Math.PI * 2);
        ctx.fill();

        if (animate) {
            for (let k = 0; k < 2; k++) {
                const t = ((time / 2600 + i * 0.31 + k * 0.5) % 1 + 1) % 1;
                ctx.strokeStyle = `rgba(147, 197, 253, ${0.55 * (1 - t)})`;
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.ellipse(gx, gy, 12 + t * 44, (12 + t * 44) * 0.26, 0, 0, Math.PI * 2);
                ctx.stroke();
            }
        }

        // The stem of light that holds the node above the ground
        const p = at(hub);
        const stem = ctx.createLinearGradient(gx, gy, gx, p.y);
        stem.addColorStop(0, 'rgba(147, 197, 253, 0.7)');
        stem.addColorStop(1, 'rgba(147, 197, 253, 0)');
        ctx.strokeStyle = stem;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(gx, gy);
        ctx.lineTo(gx, p.y + NODE_R);
        ctx.stroke();
    });

    // Routes: a quiet base line with a light trail travelling along it
    paths.forEach((l, i) => {
        const { a, b, c } = l;

        const base = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
        base.addColorStop(0, 'rgba(147, 197, 253, 0.08)');
        base.addColorStop(0.5, 'rgba(147, 197, 253, 0.42)');
        base.addColorStop(1, 'rgba(147, 197, 253, 0.08)');
        ctx.strokeStyle = base;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.quadraticCurveTo(c.x, c.y, b.x, b.y);
        ctx.stroke();

        if (!animate) return;
        const head = ((time / 3200 + i * 0.37) % 1.25) - 0.1;
        const tail = 0.24;
        const steps = 26;
        ctx.lineCap = 'round';
        for (let s = 0; s < steps; s++) {
            const t0 = head - tail + (tail * s) / steps;
            const t1 = head - tail + (tail * (s + 1)) / steps;
            if (t1 < 0 || t0 > 1) continue;
            const p0 = quad(a, c, b, Math.max(0, t0));
            const p1 = quad(a, c, b, Math.min(1, t1));
            const k = (s + 1) / steps;
            ctx.strokeStyle = `rgba(${Math.round(147 + 80 * k)}, ${Math.round(197 + 45 * k)}, 255, ${0.9 * k * k})`;
            ctx.lineWidth = 0.6 + 2 * k;
            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y);
            ctx.lineTo(p1.x, p1.y);
            ctx.stroke();
        }
        if (head > 0 && head < 1) {
            const p = quad(a, c, b, head);
            const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, 9);
            glow.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
            glow.addColorStop(1, 'rgba(96, 165, 250, 0)');
            ctx.fillStyle = glow;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 9, 0, Math.PI * 2);
            ctx.fill();
        }
    });

    hubs.forEach((hub) => {
        const p = at(hub);
        drawGlassNode(ctx, p.x, p.y, NODE_R);
    });
}

// ── Desk panel ───────────────────────────────────────────────────
function useLocalTime(tz) {
    const [time, setTime] = useState('');
    useEffect(() => {
        const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: tz });
        const update = () => setTime(fmt.format(new Date()));
        update();
        const id = setInterval(update, 30000);
        return () => clearInterval(id);
    }, [tz]);
    return time;
}

function DeskPanel({ hub, index }) {
    const time = useLocalTime(hub.tz);
    return (
        <div
            className={styles.deskPanel}
            style={{ left: hub.x, top: hub.y - NODE_R, animationDelay: `${-index * 1.3}s` }}
        >
            <div className={styles.deskCard}>
                <span className={styles.deskFlag}>{hub.flag}</span>
                <span className={styles.deskText}>
                    <strong>{hub.name}</strong>
                    <small>
                        <span className={styles.deskLive} />
                        {hub.online} online
                        {time && <em>{time}</em>}
                    </small>
                </span>
            </div>
            <span className={styles.deskLeader} />
        </div>
    );
}

export default function DeskPlanet() {
    const wrapRef = useRef(null);
    const baseRef = useRef(null);
    const surfaceRef = useRef(null);
    const frontRef = useRef(null);
    const fxRef = useRef(null);
    const [hubs, setHubs] = useState([]);

    useEffect(() => {
        const wrap = wrapRef.current;
        const base = baseRef.current;
        const surface = surfaceRef.current;
        const front = frontRef.current;
        const fx = fxRef.current;
        if (!wrap || !base || !surface || !front || !fx) return undefined;

        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let sphere = [];
        let lastSurface = -1e9;
        let g = null;
        let paths = [];
        let stars = [];
        let raf = 0;
        let visible = true;

        const setup = () => {
            const { width, height } = wrap.getBoundingClientRect();
            if (!width || !height) return;
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            [base, surface, front, fx].forEach((c) => {
                c.width = Math.round(width * dpr);
                c.height = Math.round(height * dpr);
                c.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0);
            });
            g = geometry(width, height);
            paths = links(g.hubs);
            stars = makeStars(width);
            sphere = makeSphere(g.R);
            drawBack(base.getContext('2d'), g);
            drawFront(front.getContext('2d'), g);
            drawSurface(surface.getContext('2d'), g, sphere, stars, 0, 0);
            drawFx(fx.getContext('2d'), g, paths, 0, false);
            setHubs(g.hubs.map(({ key, flag, name, online, tz, x, y }) => ({ key, flag, name, online, tz, x, y })));
        };

        // Each frame: the planet turns, stars twinkle, nodes bob and light runs along the routes.
        const tick = (time) => {
            raf = 0;
            if (!g || !visible) return;
            // The surface turns slowly, so ~30fps is plenty for it
            if (time - lastSurface > 32) {
                drawSurface(surface.getContext('2d'), g, sphere, stars, time, time * 0.00003);
                lastSurface = time;
            }
            drawFx(fx.getContext('2d'), g, paths, time, true);
            raf = requestAnimationFrame(tick);
        };

        setup();
        const ro = new ResizeObserver(setup);
        ro.observe(wrap);

        let io = null;
        if (!reduce) {
            io = new IntersectionObserver(([entry]) => {
                visible = entry.isIntersecting;
                if (visible && !raf) raf = requestAnimationFrame(tick);
            });
            io.observe(wrap);
        }

        return () => {
            ro.disconnect();
            if (io) io.disconnect();
            if (raf) cancelAnimationFrame(raf);
        };
    }, []);

    return (
        <div className={styles.planet} ref={wrapRef}>
            <canvas ref={baseRef} className={`${styles.planetCanvas} ${styles.planetGlow}`} aria-hidden="true" />
            <canvas ref={surfaceRef} className={styles.planetCanvas} aria-hidden="true" />
            <canvas ref={frontRef} className={styles.planetCanvas} aria-hidden="true" />
            <canvas ref={fxRef} className={styles.planetCanvas} aria-hidden="true" />
            {hubs.map((h, i) => (
                <DeskPanel key={h.key} hub={h} index={i} />
            ))}
        </div>
    );
}
