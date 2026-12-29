// Real-time 3D scene for "Our story": a night trading city where six market towers
// (forex, metals, indices, crypto, commodities, stocks) feed roads of light into one FIFO tower.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

const BLOCK = 5; // distance between city blocks; streets run halfway between them
const BG = new THREE.Color('#04060b');
const BLUE = new THREE.Color('#3f8cff');
const GOLD = new THREE.Color('#ffb938');

// `cell` is the city block, `path` the road (x, z) from the tower's block to the FIFO tower.
const MARKETS = [
    { name: 'FOREX', cell: [-2, 1], h: 7.5, y: 2.6, color: BLUE, path: [[-10, 5], [-0.9, 5], [-0.9, 0]] },
    { name: 'METALS', cell: [1, -2], h: 9, y: 3.8, color: GOLD, path: [[5, -10], [5, -1], [0, -1]] },
    { name: 'INDICES', cell: [-1, -2], h: 11, y: 3.8, color: BLUE, path: [[-5, -10], [-5, 0], [0, 0]] },
    { name: 'CRYPTO', cell: [2, -1], h: 7.2, y: 2.4, color: BLUE, path: [[10, -5], [10, 0.2], [0, 0.2]] },
    { name: 'COMMODITIES', cell: [2, 1], h: 4.2, y: 1.2, color: GOLD, path: [[10, 5], [5, 5], [5, 1.2], [0, 1.2]] },
    { name: 'STOCKS', cell: [1, 2], h: 3.6, y: 1.5, color: BLUE, path: [[5, 10], [0.7, 10], [0.7, 0]] },
];

// Blocks kept free so the roads and the FIFO tower stay visible.
const EMPTY = new Set(['0,0', '1,0', '-1,0', '0,1', '0,-1', '2,0', '1,1', '0,2', '-1,1', '1,-1']);

// Deterministic random, so the city is the same on every visit.
function seeded(seed) {
    let s = seed;
    return () => {
        s = (s * 16807) % 2147483647;
        return (s - 1) / 2147483646;
    };
}

const FOG = /* glsl */ `
    vec3 fog(vec3 c, vec3 world) {
        float d = length(world.xz);
        return mix(c, uBg, smoothstep(13.0, 40.0, d));
    }
`;

// ── Buildings ────────────────────────────────────────────────────
function collectBoxes() {
    const rand = seeded(4711);
    const boxes = [];
    // glow: share of lit windows, trim: brightness of the metal edges
    const add = (x, z, y, w, h, d, glow = 0.3, trim = 0.35) =>
        boxes.push({ x, y, z, w, h, d, glow, trim, seed: rand() * 100 });

    // FIFO tower: podium, stepped shaft, crown and mast
    add(0, 0, 0, 4.2, 0.9, 4.2, 0.75, 0.9);
    add(0, 0, 0.9, 3.7, 4.1, 3.7, 0.2, 0.8);
    add(0, 0, 5, 3.95, 0.95, 3.95, 0, 0.9); // ticker storey
    add(0, 0, 5.95, 3.4, 6.35, 3.4, 0.2, 0.8);
    add(0, 0, 10.4, 3.46, 1.4, 3.46, 0, 0.9); // logo storey
    add(0, 0, 12.3, 2.5, 1.1, 2.5, 0.7, 0.9);
    add(0, 0, 13.4, 1.5, 0.7, 1.5, 0, 0.9);
    add(0, 0, 14.1, 0.1, 2.4, 0.1, 0, 1.2);
    for (const s of [-1, 1]) {
        for (const t of [-1, 1]) add(1.72 * s, 1.72 * t, 0.9, 0.24, 11.8, 0.24, 0, 1);
    }

    MARKETS.forEach(({ cell, h }) => {
        const x = cell[0] * BLOCK;
        const z = cell[1] * BLOCK;
        add(x, z, 0, 3.8, 0.7, 3.8, 0.8, 0.7);
        add(x, z, 0.7, 3.1, h - 0.7, 3.1, 0.24, 0.5);
        add(x, z, h, 3.35, 0.75, 3.35, 0, 0.8); // sign storey
        add(x, z, h + 0.75, 2, 0.5, 2, 0.5, 0.5);
    });

    // The rest of the city: low in front of the camera, taller towards the back
    const taken = new Set(MARKETS.map((m) => m.cell.join()));
    for (let i = -8; i <= 6; i++) {
        for (let j = -8; j <= 6; j++) {
            const key = `${i},${j}`;
            if (EMPTY.has(key) || taken.has(key) || i + j > 5) continue;
            const x = i * BLOCK;
            const z = j * BLOCK;
            const front = i + j > 0;
            const near = Math.abs(i) < 2 && Math.abs(j) < 2;
            const h = front || near ? 0.7 + rand() * 1.5 : 2.2 + rand() ** 2 * 9;
            const w = 2.6 + rand() * 1.1;
            const d = 2.6 + rand() * 1.1;
            const glow = 0.04 + rand() * 0.17;
            if (h > 4 && rand() > 0.35) {
                add(x, z, 0, w, h * 0.65, d, glow, 0.2);
                add(x, z, h * 0.65, w * 0.72, h * 0.35, d * 0.72, glow, 0.25);
            } else {
                add(x, z, 0, w, h, d, glow, 0.2);
            }
            add(x + (rand() - 0.5), z + (rand() - 0.5), h, 0.6, 0.25, 0.8, 0, 0.12);
        }
    }
    // Nearest to the camera first, so the GPU can skip whatever they hide
    return boxes.sort((a, b) => b.x + b.z - (a.x + a.z));
}

function buildBuildings(uniforms) {
    const boxes = collectBoxes();
    const geo = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0);
    const size = new Float32Array(boxes.length * 3);
    const info = new Float32Array(boxes.length * 3);
    const mat = new THREE.ShaderMaterial({
        uniforms,
        vertexShader: /* glsl */ `
            attribute vec3 aSize, aInfo;
            varying vec3 vLocal, vN, vWorld, vSize, vInfo;
            void main() {
                vLocal = position * aSize;
                vN = normal; vSize = aSize; vInfo = aInfo;
                vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0);
                vWorld = w.xyz;
                gl_Position = projectionMatrix * viewMatrix * w;
            }`,
        fragmentShader: /* glsl */ `
            uniform vec3 uBg; uniform float uTime;
            varying vec3 vLocal, vN, vWorld, vSize, vInfo;
            float hash(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
            ${FOG}
            void main() {
                bool roof = vN.y > 0.5;
                bool sideX = abs(vN.x) > 0.5;
                // face coordinates and distance to the nearest edge, in world units
                vec2 p = roof ? vLocal.xz + vSize.xz * 0.5
                              : vec2(sideX ? vLocal.z + vSize.z * 0.5 : vLocal.x + vSize.x * 0.5, vLocal.y);
                vec2 s = roof ? vSize.xz : vec2(sideX ? vSize.z : vSize.x, vSize.y);
                vec2 e2 = min(p, s - p);
                float edge = min(e2.x, e2.y);

                vec3 view = normalize(cameraPosition - vec3(vWorld.x, abs(vWorld.y), vWorld.z));
                float key = roof ? 0.75 : (sideX ? 0.32 : 0.85);
                vec3 col = vec3(0.018, 0.026, 0.05) * key;

                if (!roof) {
                    // night sky mirrored in the glass, stronger towards the top
                    float fres = pow(1.0 - abs(dot(view, vN)), 2.0);
                    float h01 = clamp(abs(vWorld.y) / 13.0, 0.0, 1.0);
                    col += vec3(0.05, 0.10, 0.22) * (0.06 + fres) * (0.2 + h01) * key * 0.6;

                    // three facade types: small windows, wide office bands, tall glass fins
                    float kind = fract(vInfo.x * 3.77);
                    vec2 cell = kind < 0.4 ? vec2(0.2, 0.27) : (kind < 0.72 ? vec2(0.62, 0.24) : vec2(0.17, 0.52));
                    vec2 count = max(floor(s / cell), 1.0);
                    vec2 g = p / s * count;
                    vec2 id = floor(g), f = fract(g);
                    vec2 aa = fwidth(g);
                    vec2 m = smoothstep(vec2(0.16, 0.2) - aa, vec2(0.16, 0.2) + aa, f)
                           * (1.0 - smoothstep(vec2(0.84, 0.76) - aa, vec2(0.84, 0.76) + aa, f));
                    // far away the pattern is finer than a pixel: fall back to its average
                    float pane = mix(m.x * m.y, 0.38, smoothstep(0.35, 0.9, max(aa.x, aa.y)));
                    float r = hash(vec3(id, vInfo.x + vN.x * 3.0 + vN.z * 7.0));
                    float floorLit = step(0.86, hash(vec3(id.y, vInfo.x, 5.0)));
                    float lit = step(1.0 - vInfo.y, r + floorLit * 0.4 * step(0.01, vInfo.y));
                    float flick = 0.75 + 0.25 * sin(uTime * 0.6 + r * 60.0);
                    vec3 warm = mix(vec3(1.0, 0.66, 0.3), vec3(0.5, 0.72, 1.0), step(0.42, fract(r * 17.3)));
                    if (vInfo.y > 0.0) {
                        col += pane * vec3(0.008, 0.014, 0.03);
                        col += pane * lit * warm * flick * (0.1 + 0.75 * pow(fract(r * 41.0), 2.0));
                    }
                    // street light spilling up the lowest floors
                    col += vec3(0.10, 0.13, 0.2) * exp(-abs(vWorld.y) * 1.4) * 0.5;
                } else {
                    // recessed roof with a parapet
                    col *= mix(0.55, 1.0, step(edge, 0.12));
                }
                float w = max(fwidth(edge), 0.0001);
                float trim = 1.0 - smoothstep(0.028, 0.028 + w * 1.5, edge);
                col += trim * vInfo.z * vec3(0.09, 0.14, 0.26) * (roof ? 1.1 : key + 0.25);
                gl_FragColor = vec4(fog(col, vWorld), 1.0);
            }`,
    });
    const mesh = new THREE.InstancedMesh(geo, mat, boxes.length);
    const m = new THREE.Matrix4();
    boxes.forEach((b, i) => {
        m.makeScale(b.w, b.h, b.d).setPosition(b.x, b.y, b.z);
        mesh.setMatrixAt(i, m);
        size.set([b.w, b.h, b.d], i * 3);
        info.set([b.seed, b.glow, b.trim], i * 3);
    });
    geo.setAttribute('aSize', new THREE.InstancedBufferAttribute(size, 3));
    geo.setAttribute('aInfo', new THREE.InstancedBufferAttribute(info, 3));
    mesh.frustumCulled = false;
    return mesh;
}

// ── Roads of light ───────────────────────────────────────────────
// Polyline with rounded corners, sampled evenly.
function roundedPath(points, y, radius = 1.9) {
    const v = points.map(([x, z]) => new THREE.Vector3(x, y, z));
    const path = new THREE.CurvePath();
    let from = v[0];
    for (let i = 1; i < v.length - 1; i++) {
        const back = v[i - 1].clone().sub(v[i]);
        const ahead = v[i + 1].clone().sub(v[i]);
        const r = Math.min(radius, back.length() / 2, ahead.length() / 2);
        const a = v[i].clone().add(back.setLength(r));
        const b = v[i].clone().add(ahead.setLength(r));
        path.add(new THREE.LineCurve3(from, a));
        path.add(new THREE.QuadraticBezierCurve3(a, v[i], b));
        from = b;
    }
    path.add(new THREE.LineCurve3(from, v[v.length - 1]));
    return path;
}

function buildRoad({ path, y, color }, index, shared) {
    const curve = roundedPath(path, y);
    const length = curve.getLength();
    const n = Math.ceil(length * 6);
    const half = 0.52;
    const pos = [];
    const uv = [];
    const idx = [];
    for (let i = 0; i <= n; i++) {
        const p = curve.getPointAt(i / n);
        const t = curve.getTangentAt(i / n);
        const along = (i / n) * length;
        pos.push(p.x - t.z * half, y, p.z + t.x * half, p.x + t.z * half, y, p.z - t.x * half);
        uv.push(along, 0, along, 1);
        if (i < n) {
            const k = i * 2;
            idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
        }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    geo.setIndex(idx);
    const mat = new THREE.ShaderMaterial({
        uniforms: { ...shared, uColor: { value: color }, uSeed: { value: index * 7.3 } },
        side: THREE.DoubleSide,
        vertexShader: /* glsl */ `
            varying vec2 vUv; varying vec3 vWorld;
            void main() {
                vUv = uv;
                vec4 w = modelMatrix * vec4(position, 1.0);
                vWorld = w.xyz;
                gl_Position = projectionMatrix * viewMatrix * w;
            }`,
        fragmentShader: /* glsl */ `
            uniform vec3 uBg, uColor; uniform float uTime, uSeed;
            varying vec2 vUv; varying vec3 vWorld;
            float h1(float x) { return fract(sin(x * 91.7) * 4375.5); }
            ${FOG}
            void main() {
                float lanes = vUv.y * 5.0;
                float id = floor(lanes);
                float d = abs(fract(lanes) - 0.5);
                float aa = fwidth(lanes);
                float line = 1.0 - smoothstep(0.09, 0.09 + max(aa, 0.05), d);
                float halo = exp(-d * 7.0);
                // comets running towards the FIFO tower, each lane at its own pace
                float speed = 1.5 + h1(id + uSeed) * 1.6;
                float x = (vUv.x - uTime * speed) / 5.5 + h1(id * 3.1 + uSeed);
                float comet = pow(fract(x), 9.0);
                vec3 deck = vec3(0.008, 0.012, 0.024);
                vec3 c = deck + uColor * (line * 0.75 + halo * 0.12);
                c += (uColor * 1.6 + vec3(0.35)) * line * comet * 2.6;
                c += uColor * halo * comet * 1.1;
                float rail = smoothstep(0.47, 0.49, abs(vUv.y - 0.5));
                c = mix(c, vec3(0.1, 0.14, 0.24), rail);
                gl_FragColor = vec4(fog(c, vWorld), 1.0);
            }`,
    });
    return new THREE.Mesh(geo, mat);
}

function buildPillars() {
    const spots = [];
    MARKETS.forEach(({ path, y }) => {
        const curve = roundedPath(path, y);
        const n = Math.floor(curve.getLength() / 2.6);
        for (let i = 1; i < n; i++) {
            const p = curve.getPointAt(i / n);
            if (Math.max(Math.abs(p.x), Math.abs(p.z)) > 2.3) spots.push(p);
        }
    });
    const mesh = new THREE.InstancedMesh(
        new THREE.CylinderGeometry(0.06, 0.09, 1, 10).translate(0, 0.5, 0),
        new THREE.MeshBasicMaterial({ color: '#141c30' }),
        spots.length
    );
    const m = new THREE.Matrix4();
    spots.forEach((p, i) => mesh.setMatrixAt(i, m.makeScale(1, p.y, 1).setPosition(p.x, 0, p.z)));
    mesh.frustumCulled = false;
    return mesh;
}

// ── Signs ────────────────────────────────────────────────────────
function textTexture(text, { color, width, height, size, spacing = '6px' }) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    ctx.font = `700 ${size}px Inter, "Helvetica Neue", Arial, sans-serif`;
    ctx.letterSpacing = spacing;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = color;
    ctx.fillText(text, width / 2, height / 2 + size * 0.04, width * 0.94);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
}

// The same plane on the two faces the camera sees (+z and +x).
function addSign(group, material, [x, y, z], half, w, h) {
    const geo = new THREE.PlaneGeometry(w, h);
    const front = new THREE.Mesh(geo, material);
    front.position.set(x, y, z + half);
    const side = new THREE.Mesh(geo, material);
    side.position.set(x + half, y, z);
    side.rotation.y = Math.PI / 2;
    group.add(front, side);
}

function buildSigns(logo) {
    const group = new THREE.Group();
    const material = (map, boost = 1) => {
        const m = new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false });
        m.color.setScalar(boost);
        return m;
    };
    MARKETS.forEach(({ name, cell, h, color }) => {
        const tex = textTexture(name, {
            color: color === GOLD ? '#ffd591' : '#d3e5ff', width: 1024, height: 224, size: 142,
        });
        addSign(group, material(tex, 1.15), [cell[0] * BLOCK, h + 0.375, cell[1] * BLOCK], 1.69, 3.2, 0.7);
    });

    // The left half of the wordmark image: the F mark and "FIFO"
    logo.colorSpace = THREE.SRGBColorSpace;
    logo.anisotropy = 8;
    const share = 0.5;
    logo.repeat.set(share, 1);
    const w = 2.75;
    addSign(group, material(logo, 1.5), [0, 11.1, 0], 1.76, w, w * (135 / (768 * share)));

    // LED ticker running around the tower
    const ticker = textTexture('FOREX  •  METALS  •  INDICES  •  CRYPTO  •  COMMODITIES  •  STOCKS  •', {
        color: '#ffc65c', width: 4096, height: 256, size: 122, spacing: '10px',
    });
    ticker.wrapS = THREE.RepeatWrapping;
    ticker.repeat.x = 0.25;
    const sideTicker = ticker.clone();
    sideTicker.offset.x = 0.25;
    const band = new THREE.PlaneGeometry(3.95, 0.95);
    const front = new THREE.Mesh(band, material(ticker, 1.25));
    front.position.set(0, 5.475, 1.99);
    const side = new THREE.Mesh(band, material(sideTicker, 1.25));
    side.position.set(1.99, 5.475, 0);
    side.rotation.y = Math.PI / 2;
    group.add(front, side);

    const tick = (t) => {
        ticker.offset.x = (t * 0.018) % 1;
        sideTicker.offset.x = ticker.offset.x + 0.25;
    };
    return { group, tick, textures: [ticker, sideTicker, logo] };
}

// ── Wet streets ──────────────────────────────────────────────────
// Slightly see-through, so the mirrored city below shows as a reflection.
function buildGround(shared) {
    const mat = new THREE.ShaderMaterial({
        uniforms: shared,
        transparent: true,
        vertexShader: /* glsl */ `
            varying vec3 vWorld;
            void main() {
                vec4 w = modelMatrix * vec4(position, 1.0);
                vWorld = w.xyz;
                gl_Position = projectionMatrix * viewMatrix * w;
            }`,
        fragmentShader: /* glsl */ `
            uniform vec3 uBg; uniform float uTime;
            varying vec3 vWorld;
            float h1(float x) { return fract(sin(x * 91.7) * 4375.5); }
            ${FOG}
            // cars on the street running along a, at distance b from the street's centre
            vec3 cars(float a, float b, float id) {
                float dir = b > 0.0 ? 1.0 : -1.0;
                float x = a * dir / 7.0 - uTime * (0.10 + 0.08 * h1(id + dir)) + h1(id * 2.3 + dir);
                float car = pow(fract(x), 22.0) * step(0.35, h1(floor(x) + id * 5.0));
                float lane = exp(-pow((abs(b) - 0.22) * 16.0, 2.0));
                return car * lane * (dir > 0.0 ? vec3(1.0, 0.9, 0.75) : vec3(1.0, 0.16, 0.1));
            }
            void main() {
                vec2 st = vWorld.xz / ${BLOCK.toFixed(1)} + 0.5;
                vec2 id = floor(st + 0.5);
                vec2 d = (st - id) * ${BLOCK.toFixed(1)};       // distance to the nearest street
                float street = max(step(abs(d.x), 0.55), step(abs(d.y), 0.55));
                vec3 c = mix(vec3(0.012, 0.017, 0.032), vec3(0.005, 0.008, 0.016), street);
                vec2 k = 1.0 - smoothstep(vec2(0.02), vec2(0.02) + fwidth(vWorld.xz) * 1.4, abs(abs(d) - 0.58));
                c += max(k.x * step(0.58, abs(d.y)), k.y * step(0.58, abs(d.x))) * vec3(0.05, 0.075, 0.13);
                c += cars(vWorld.z, d.x, id.x) + cars(vWorld.x, d.y, id.y + 40.0);
                // light of the FIFO tower on the plaza
                c += vec3(0.05, 0.09, 0.18) * exp(-length(vWorld.xz) * 0.28);
                float far = smoothstep(10.0, 34.0, length(vWorld.xz));
                gl_FragColor = vec4(fog(c, vWorld), mix(0.8, 1.0, far));
            }`,
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(220, 220).rotateX(-Math.PI / 2), mat);
    mesh.renderOrder = 1;
    return mesh;
}

// ── Scene ────────────────────────────────────────────────────────
/**
 * Starts the scene in `host` and returns a function that removes it.
 * Throws or rejects when WebGL is not available, so the caller can show the still image.
 */
export async function mountStoryCity(host, { onReady, signal } = {}) {
    const logo = await new THREE.TextureLoader().loadAsync('/assets/logo/logo-white.png');
    if (signal?.aborted) return () => {};

    const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = BG;
    const shared = { uTime: { value: 0 }, uBg: { value: BG } };

    const signs = buildSigns(logo);
    const city = new THREE.Group();
    city.add(buildBuildings(shared), buildPillars(), signs.group);
    MARKETS.forEach((m, i) => city.add(buildRoad(m, i, shared)));
    const mirror = city.clone(); // shares geometry and materials
    mirror.scale.y = -1;
    const ground = buildGround(shared);
    // transparent order: mirrored signs, ground, real signs
    signs.group.traverse((o) => { o.renderOrder = 2; });
    scene.add(city, mirror, ground); // the city hides most of the mirror, so it goes first

    const camera = new THREE.PerspectiveCamera(28, 1, 1, 160);
    const target = new THREE.Vector3(0, 7, 0);
    const composer = new EffectComposer(
        renderer,
        new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 2 })
    );
    const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.45, 0.4, 0.5);
    // Bloom is soft anyway: quarter resolution looks the same and is far cheaper
    const setBloomSize = bloom.setSize.bind(bloom);
    bloom.setSize = (w, h) => setBloomSize(w / 4, h / 4);
    composer.addPass(new RenderPass(scene, camera));
    composer.addPass(bloom);
    composer.addPass(new OutputPass());

    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mouse = { x: 0, y: 0, sx: 0, sy: 0 };
    let ratio = Math.min(window.devicePixelRatio || 1, 1.75);
    let time = 6;
    let last = 0;
    let raf = 0;
    let visible = false;
    let slow = 0;
    let minFrame = 12; // ms; about 60 fps is enough on fast screens

    const draw = () => {
        shared.uTime.value = time;
        signs.tick(time);
        const az = Math.PI / 4 + Math.sin(time * 0.09) * 0.13 + mouse.sx * 0.09;
        const el = 0.5 + Math.sin(time * 0.07) * 0.025 - mouse.sy * 0.04;
        const dist = camera.userData.dist;
        camera.position.set(
            Math.sin(az) * Math.cos(el) * dist, target.y + Math.sin(el) * dist, Math.cos(az) * Math.cos(el) * dist
        );
        camera.lookAt(target);
        composer.render();
    };

    const resize = () => {
        const w = host.clientWidth;
        const h = host.clientHeight;
        if (!w || !h) return;
        const wide = window.innerWidth > 1024;
        camera.aspect = w / h;
        camera.userData.dist = wide ? 43 : 46;
        // On wide screens the tower stands right of the text.
        if (wide) camera.setViewOffset(w, h, -w * 0.2, 0, w, h);
        else camera.clearViewOffset();
        camera.updateProjectionMatrix();
        renderer.setPixelRatio(ratio);
        renderer.setSize(w, h);
        composer.setPixelRatio(ratio);
        composer.setSize(w, h);
        draw();
    };

    const frame = (now) => {
        raf = requestAnimationFrame(frame);
        if (now - last < minFrame) return;
        const dt = Math.min((now - last) / 1000, 0.05);
        // Weak GPU: drop extra pixels, then settle at a steady 30 fps, then soften the image
        // a little, and give up the glow last.
        slow = now - last > (minFrame > 12 ? 48 : 21) ? slow + 1 : Math.max(0, slow - 1);
        last = now;
        if (slow > 20) {
            slow = 0;
            if (ratio > 1) {
                ratio = 1;
                resize();
            } else if (minFrame === 12) {
                minFrame = 30;
            } else if (ratio > 0.8) {
                ratio = 0.8;
                resize();
            } else {
                bloom.enabled = false;
            }
        }
        time += dt;
        mouse.sx += (mouse.x - mouse.sx) * 0.04;
        mouse.sy += (mouse.y - mouse.sy) * 0.04;
        draw();
    };

    const update = () => {
        cancelAnimationFrame(raf);
        if (visible && !document.hidden && !still.matches) {
            last = performance.now();
            raf = requestAnimationFrame(frame);
        }
    };
    const onMove = (e) => {
        if (e.pointerType !== 'mouse') return;
        mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
        mouse.y = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const ro = new ResizeObserver(resize);
    const io = new IntersectionObserver((entries) => {
        visible = entries.at(-1).isIntersecting; // several changes can arrive at once; the last is current
        update();
    });
    resize();
    ro.observe(host);
    io.observe(host);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('visibilitychange', update);
    still.addEventListener('change', update);
    onReady?.();

    return () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        window.removeEventListener('pointermove', onMove);
        document.removeEventListener('visibilitychange', update);
        still.removeEventListener('change', update);
        scene.traverse((o) => {
            o.geometry?.dispose();
            o.material?.map?.dispose();
            o.material?.dispose();
        });
        signs.textures.forEach((t) => t.dispose());
        bloom.dispose();
        composer.dispose();
        renderer.dispose();
        renderer.forceContextLoss();
        renderer.domElement.remove();
    };
}
