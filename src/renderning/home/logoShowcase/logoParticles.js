// The FIFO logo drawn as thousands of small outlined triangles, sampled from the logo image itself,
// so the F mark (with its green and red corners) and the lettering keep their exact shapes.
// The pointer scatters the triangles near it into a mess; when it leaves they drift back into the logo.
// The logo itself stays still: only the triangles near the pointer move. Canvas 2D, one stroke per colour,
// and it only runs while on screen.

const TAU = Math.PI * 2;
const SAMPLE_WIDTH = 640; // the logo is measured at this width, whatever its size on screen
const TRI_MAX = 1.85; // largest triangle scale

// Navy parts of the logo become light on the dark section; the edges get the brightest colours
const FILL = ['#3b82f6', '#3b82f6', '#60a5fa', '#8fc0ff', '#8fc0ff', '#ffffff', '#38bdf8', '#6d7cff'];
const RIM = ['#ffffff', '#ffffff', '#cfe2ff', '#8fc0ff', '#38bdf8'];
const GREEN = ['#22c55e', '#4ade80', '#86efac'];
const RED = ['#ef4444', '#f87171', '#ff8a8a'];

const pick = (list) => list[(Math.random() * list.length) | 0];

const loadImage = (src) =>
    new Promise((resolve, reject) => {
        const img = new Image();
        img.decoding = 'async';
        img.onload = () => resolve(img);
        img.onerror = () => reject(new Error(`Could not load ${src}`));
        img.src = src;
    });

// Where the logo is, and what colour it is there, sampled on a jittered grid; edges sampled twice as densely.
// parts places pieces of the image ({ crop, x, y, w, h }, in layout units) to rearrange the logo.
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

    const alpha = (x, y) => (x < 0 || y < 0 || x >= w || y >= h ? 0 : data[(y * w + x) * 4 + 3]);
    const inside = (x, y) => alpha(x, y) > 120;
    const tone = (x, y) => {
        const i = (y * w + x) * 4;
        const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
        if (r > 160 && g < 110 && b < 110) return 'red';
        if (g > 120 && r < 120 && b < 140) return 'green';
        return 'navy';
    };
    const isEdge = (x, y, d) =>
        !inside(x + d, y) || !inside(x - d, y) || !inside(x, y + d) || !inside(x, y - d);

    const points = [];
    const add = (fine) => {
        const s = fine ? step / 2 : step;
        for (let gy = 0; gy < h; gy += s) {
            for (let gx = 0; gx < w; gx += s) {
                // a little jitter: even enough to read as a field, loose enough not to look like a grid
                // the rim gets less of it, for a crisp outline
                const loose = fine ? 0.2 : 0.6;
                const x = Math.min(w - 1, Math.round(gx + s * (0.5 + (Math.random() - 0.5) * loose)));
                const y = Math.min(h - 1, Math.round(gy + s * (0.5 + (Math.random() - 0.5) * loose)));
                if (!inside(x, y)) continue;
                const edge = isEdge(x, y, 3);
                if (fine !== edge) continue; // the coarse pass fills, the fine pass draws the rim
                const t = tone(x, y);
                const colour = t === 'red' ? pick(RED) : t === 'green' ? pick(GREEN) : pick(edge ? RIM : FILL);
                points.push({ x: x / w, y: y / h, colour, edge, brand: t !== 'navy' });
            }
        }
    };
    add(false);
    add(true);
    return { points, aspect: w / h };
}

/**
 * canvas        the canvas to draw on (sized by CSS)
 * src, parts    the logo image, and where each piece of it goes ({ crop, x, y, w, h }); the whole image if left out
 * above         an element over the lower part of the canvas; the logo stays above it
 * reducedMotion draw the logo once, still
 * Returns { destroy }.
 */
export function createLogoParticles({ canvas, src, parts, above, reducedMotion = false }) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    let aspect = 3;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let box = { x: 0, y: 0, w: 0, h: 0 }; // where the logo sits in the canvas, CSS pixels
    let unit = 1; // the logo's size on screen, relative to SAMPLE_WIDTH
    let tri = 1; // triangle size: grows with the logo, up to TRI_MAX, so a big logo gets more triangles, not bigger ones
    let raf = 0;
    let last = 0;
    let visible = false;
    let ready = false;
    let dead = false;
    let assembled = false;
    // px, py: where the pointer was last frame, for its speed
    const pointer = { x: 0, y: 0, px: 0, py: 0, active: false };

    const resize = () => {
        const r = canvas.getBoundingClientRect();
        if (!r.width || !r.height) return;
        width = r.width;
        height = r.height;
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        // as big as the screen allows, the whole logo always in view: clear of the header at the top
        const top = height < 500 ? 66 : width < 640 ? 72 : Math.min(120, Math.max(100, height * 0.14));
        const gap = Math.max(24, height * 0.05);
        const bottom = gap + (above ? r.bottom - above.getBoundingClientRect().top : 0);
        const side = Math.max(16, width * 0.03);
        const room = height - top - bottom;
        let w = Math.min(width - side * 2, 1200);
        let h = w / aspect;
        if (h > room) {
            h = room;
            w = h * aspect;
        }
        box = { x: (width - w) / 2, y: top + (room - h) / 2, w, h };
        unit = Math.max(0.7, w / SAMPLE_WIDTH);
        tri = Math.min(unit, TRI_MAX);
        if (ready) draw();
        wake();
    };

    const build = (points) => {
        particles = points.map((p) => {
            const spin = -Math.PI / 2 + (Math.random() - 0.5) * (p.edge ? 0.15 : 0.5);
            return {
                ...p,
                size: p.edge ? 1.35 + Math.random() * 0.3 : 1.35 + Math.random() * 0.8,
                home: spin, // the angle it settles back to
                spin,
                turn: 0, // how fast it is tumbling
                // each one is thrown a little differently, so a scatter looks messy, not like a clean ring
                swirl: (Math.random() - 0.5) * 2.2,
                kick: 0.55 + Math.random() * 0.9,
                // they start scattered and fly into place when the section first comes into view
                ox: reducedMotion ? 0 : (Math.random() - 0.5) * 900,
                oy: reducedMotion ? 0 : (Math.random() - 0.5) * 500,
                vx: 0,
                vy: 0,
            };
        });
    };

    // Each triangle is on a soft spring to its place in the logo. The pointer shoves the ones near it,
    // harder the faster it moves; after it leaves, the springs slowly pull the logo back together.
    const SPRING = 4.2; // lower: slower to come back together
    const DAMPING = 3.1;
    // Returns whether anything is still moving; when nothing is, the loop stops until the pointer comes back
    const step = (dt) => {
        if (reducedMotion || !assembled) return false;
        let moving = pointer.active;

        const radius = 90 * unit;
        const speedX = pointer.active ? (pointer.x - pointer.px) / dt : 0;
        const speedY = pointer.active ? (pointer.y - pointer.py) / dt : 0;
        const speed = Math.min(2600, Math.hypot(speedX, speedY));
        pointer.px = pointer.x;
        pointer.py = pointer.y;

        for (const p of particles) {
            let ax = -p.ox * SPRING - p.vx * DAMPING;
            let ay = -p.oy * SPRING - p.vy * DAMPING;

            if (pointer.active) {
                const dx = box.x + p.x * box.w + p.ox - pointer.x;
                const dy = box.y + p.y * box.h + p.oy - pointer.y;
                const d = Math.hypot(dx, dy) || 1;
                if (d < radius) {
                    const f = (1 - d / radius) ** 2 * p.kick;
                    // away from the pointer, turned a little each its own way
                    const c = Math.cos(p.swirl);
                    const s = Math.sin(p.swirl);
                    const ux = dx / d;
                    const uy = dy / d;
                    const awayX = ux * c - uy * s;
                    const awayY = ux * s + uy * c;
                    // a steady push keeps the area under the pointer stirred up...
                    ax += awayX * f * 3800 * unit;
                    ay += awayY * f * 3800 * unit;
                    // ...and moving the pointer throws them along with it
                    p.vx += (awayX * speed * 0.18 + speedX * 0.22) * f * dt * 9;
                    p.vy += (awayY * speed * 0.18 + speedY * 0.22) * f * dt * 9;
                    p.turn += p.swirl * f * (6 + speed * 0.01) * dt * 9;
                }
            }

            p.vx += ax * dt;
            p.vy += ay * dt;
            p.ox += p.vx * dt;
            p.oy += p.vy * dt;
            // tumbling slows, and the triangle turns back upright
            p.turn += (-(p.spin - p.home) * 6 - p.turn * 3.5) * dt;
            p.spin += p.turn * dt;
            if (Math.abs(p.ox) + Math.abs(p.oy) > 0.15 || Math.abs(p.vx) + Math.abs(p.vy) > 1 || Math.abs(p.turn) > 0.01) {
                moving = true;
            }
        }
        return moving;
    };

    // Glossy glass: each triangle is a see-through tinted pane with a glowing outline and a bright
    // highlight along its upper-left edge, where the light catches it.
    const draw = () => {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, width, height);
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';

        const groups = new Map();
        const gloss = new Path2D();
        const fast = (220 * unit) ** 2;
        // small logos (phones): solid specks read as letters; panes and highlights that small are only noise
        const small = tri < 1;
        for (const p of particles) {
            // in place, unless the pointer has moved it: nothing else moves the logo
            const x = box.x + p.x * box.w + p.ox;
            const y = box.y + p.y * box.h + p.oy;
            // flying ones flash white; the brand's green and red stay themselves
            const colour = !p.brand && p.vx * p.vx + p.vy * p.vy > fast ? '#ffffff' : p.colour;
            let path = groups.get(colour);
            if (!path) groups.set(colour, (path = new Path2D()));
            const s = p.size * tri;
            const a = p.spin;
            const ax = x + Math.cos(a) * s; // the top corner
            const ay = y + Math.sin(a) * s;
            const cx = x + Math.cos(a + (2 * TAU) / 3) * s; // the lower-left corner
            const cy = y + Math.sin(a + (2 * TAU) / 3) * s;
            path.moveTo(ax, ay);
            path.lineTo(x + Math.cos(a + TAU / 3) * s, y + Math.sin(a + TAU / 3) * s);
            path.lineTo(cx, cy);
            path.closePath();
            gloss.moveTo(ax, ay);
            gloss.lineTo(ax + (cx - ax) * 0.7, ay + (cy - ay) * 0.7);
        }
        for (const [colour, path] of groups) {
            ctx.fillStyle = colour;
            ctx.strokeStyle = colour;
            ctx.globalAlpha = small ? 0.9 : 0.34; // the tinted pane
            ctx.fill(path);
            ctx.globalAlpha = 1; // crisp outline
            ctx.lineWidth = small ? 0.6 : 1;
            ctx.stroke(path);
        }
        if (!small) {
            ctx.strokeStyle = '#ffffff'; // the highlight
            ctx.globalAlpha = 0.8;
            ctx.lineWidth = 1.1;
            ctx.stroke(gloss);
        }
        ctx.globalAlpha = 1;
    };

    const frame = (now) => {
        raf = 0;
        if (dead || !visible) return;
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        const moving = step(dt);
        draw();
        // nothing moving: stop until the pointer comes back
        if (moving) raf = requestAnimationFrame(frame);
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
            // just arrived: no speed yet, or the first frame would throw everything
            pointer.px = pointer.x;
            pointer.py = pointer.y;
        }
        pointer.active = true;
        wake();
    };
    const onLeave = () => {
        pointer.active = false;
    };

    // runs while any of it shows; the triangles fly in once most of it is on screen
    const views = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (ready && !assembled && entry.intersectionRatio >= 0.7) assembled = true;
        wake();
    }, { threshold: [0, 0.7] });
    const sizes = new ResizeObserver(resize);

    if (above) document.fonts.ready.then(() => !dead && ready && resize()); // its height depends on its font
    canvas.addEventListener('pointermove', onMove, { passive: true });
    canvas.addEventListener('pointerdown', onMove, { passive: true });
    canvas.addEventListener('pointerleave', onLeave);
    canvas.addEventListener('pointercancel', onLeave);

    loadImage(src)
        .then((img) => {
            if (dead) return;
            // phones get them closer together: the letters are small, and need the density to read
            // the bigger the logo, the closer together the triangles, so they keep their size and spacing
            const across = canvas.getBoundingClientRect().width;
            const narrow = across < 640;
            const dense = Math.min(1, Math.max(0.85, TRI_MAX / (Math.min(across * 0.94, 1760) / SAMPLE_WIDTH)));
            const { points, aspect: a } = sample(
                img,
                parts ?? [{ crop: { x: 0, y: 0, w: img.width, h: img.height }, x: 0, y: 0, w: img.width, h: img.height }],
                narrow ? 4.2 : 4.6 * dense,
            );
            aspect = a;
            build(points);
            ready = true;
            sizes.observe(canvas);
            views.observe(canvas);
            resize();
            if (reducedMotion) draw();
        })
        .catch((error) => console.warn(error));

    return {
        destroy() {
            dead = true;
            cancelAnimationFrame(raf);
            views.disconnect();
            sizes.disconnect();
            canvas.removeEventListener('pointermove', onMove);
            canvas.removeEventListener('pointerdown', onMove);
            canvas.removeEventListener('pointerleave', onLeave);
            canvas.removeEventListener('pointercancel', onLeave);
        },
    };
}
