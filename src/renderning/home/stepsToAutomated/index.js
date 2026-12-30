'use client';

import React, { useCallback, useEffect, useRef } from 'react';
import { useMotionValueEvent, useScroll, useSpring } from 'framer-motion';
import SectionHeader from '@/components/sectionHeader';
import styles from './stepsToAutomated.module.scss';

const LOGIN_URL = 'https://app.fifomarkets.com/login';

const Check = () => (
    <span className={styles.check} aria-hidden="true">
        ✓
    </span>
);

// ── What each glass card shows ────────────────────────────────────
const PLANS = [
    { tag: 'STANDARD', price: '$50', features: ['Spread from 1.2 pips', 'Zero Commission', 'Leverage Up to 1:500'] },
    { tag: 'PLUS', price: '$250', popular: true, features: ['Spread from 0.6 pips', 'Low Commission', 'Leverage Up to 1:500'] },
    { tag: 'ECN', price: '$500', features: ['Raw Spreads 0.0 pips', 'Institutional NY4', 'Leverage Up to 1:500'] },
];

const PlansCard = () => (
    <>
        <div className={styles.cardHead}>
            <h4>Trading Accounts</h4>
            <span className={styles.chip}>Instant Setup</span>
        </div>
        <div className={styles.plans}>
            {PLANS.map((plan) => (
                <div key={plan.tag} className={`${styles.plan} ${plan.popular ? styles.planOn : ''}`}>
                    {plan.popular && <span className={styles.popular}>POPULAR</span>}
                    <div className={styles.planTop}>
                        <span className={styles.planTag}>{plan.tag}</span>
                        <span className={styles.planPrice}>{plan.price}</span>
                    </div>
                    <ul>
                        {plan.features.map((feature) => (
                            <li key={feature}>{feature}</li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
        <p className={styles.note}>
            <Check />
            Tier-1 Segregated Accounts • Negative Balance Protection
        </p>
    </>
);

const DepositCard = () => (
    <>
        <div className={styles.cardHead}>
            <h4>Deposit &amp; Fund</h4>
            <span className={styles.chip}>SSL 256-Bit</span>
        </div>
        <div className={styles.amount}>
            <span className={styles.amountLabel}>Deposit Amount</span>
            <span className={styles.amountValue}>
                $1,000.00 <small>USD</small>
            </span>
        </div>
        <div className={styles.pills}>
            <span className={`${styles.pill} ${styles.pillOn}`}>Bank Wire</span>
            <span className={styles.pill}>Visa / Master</span>
            <span className={styles.pill}>USDT</span>
        </div>
        <div className={styles.facts}>
            <span>
                Deposit Fee: <strong>$0.00 (Zero Fee)</strong>
            </span>
            <span>
                Processing: <strong>Instant / Same-Day</strong>
            </span>
        </div>
        <a href={LOGIN_URL} target="_blank" rel="noreferrer" className={styles.cardBtn}>
            Proceed to Deposit <span aria-hidden="true">→</span>
        </a>
    </>
);

const TelemetryCard = () => (
    <>
        <div className={styles.cardHead}>
            <h4>Execution</h4>
            <span className={styles.chip}>MT5</span>
        </div>
        <div className={styles.latency}>
            <span className={styles.latencyValue}>&lt; 12ms</span>
            <span className={styles.latencyLabel}>Order Latency</span>
        </div>
        <svg className={styles.chart} viewBox="0 0 320 80" preserveAspectRatio="none" aria-hidden="true">
            <defs>
                <linearGradient id="stepsChartArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#fff" stopOpacity="0.5" />
                    <stop offset="1" stopColor="#fff" stopOpacity="0" />
                </linearGradient>
            </defs>
            <path d="M0,62 C30,54 50,66 80,42 C110,20 140,50 170,34 C200,16 230,38 260,16 C290,8 305,20 320,10 L320,80 L0,80Z" fill="url(#stepsChartArea)" />
            <path
                d="M0,62 C30,54 50,66 80,42 C110,20 140,50 170,34 C200,16 230,38 260,16 C290,8 305,20 320,10"
                fill="none"
                stroke="#fff"
                strokeWidth="3"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
            />
        </svg>
        <div className={styles.telemetry}>
            {[
                ['Execution', 'STP Direct'],
                ['Liquidity', 'Tier-1 NY4'],
                ['Uptime', '99.9%'],
            ].map(([label, value]) => (
                <div key={label}>
                    <span>{label}</span>
                    <strong>{value}</strong>
                </div>
            ))}
        </div>
    </>
);

const STEPS = [
    {
        id: 'account',
        title: 'Choose Your Trading Account',
        description:
            'Pick the account built for your style and volume: Standard, Plus or Raw ECN. Registration takes under 3 minutes, and every account gets institutional execution.',
        card: <PlansCard />,
    },
    {
        id: 'funding',
        title: 'Fund Your Account Securely',
        description:
            'Deposit with zero fees by bank wire, card or USDT. Funds are credited instantly and held in Tier-1 segregated client accounts.',
        card: <DepositCard />,
    },
    {
        id: 'trade',
        title: 'Explore Algorithmic Trading Tools',
        description:
            'Run Expert Advisors and automated strategies on MetaTrader 5, on desktop or phone, with sub-12ms execution from LD4 and NY4 and built-in risk controls.',
        card: <TelemetryCard />,
    },
];

// ── Lens: the background bends near the rim of each glass card, like thick glass ──
// Chromium only (the one engine that takes an SVG filter in backdrop-filter);
// everywhere else the glass is simply clear, from the stylesheet.
const SVG_NS = 'http://www.w3.org/2000/svg';
const GLASS_LOOK = 'saturate(170%) brightness(1.12)';

// A picture whose red (x) or green (y) channel says how far to push each pixel: nothing in the middle, most at the rim
function displacementMap(axis, w, h, band, radius) {
    const stops =
        axis === 'x'
            ? [`rgb(255,128,128)`, band / w, `rgb(0,128,128)`]
            : [`rgb(128,255,128)`, band / h, `rgb(128,0,128)`];
    const direction = axis === 'x' ? '' : ' x2="0" y2="1"';
    const svg =
        `<svg xmlns="${SVG_NS}" width="${w}" height="${h}"><defs><linearGradient id="a"${direction}>` +
        `<stop offset="0" stop-color="${stops[0]}"/><stop offset="${stops[1]}" stop-color="rgb(128,128,128)"/>` +
        `<stop offset="${1 - stops[1]}" stop-color="rgb(128,128,128)"/><stop offset="1" stop-color="${stops[2]}"/>` +
        `</linearGradient></defs><rect width="${w}" height="${h}" fill="rgb(128,128,128)"/>` +
        `<rect width="${w}" height="${h}" rx="${radius}" fill="url(#a)"/></svg>`;
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function useGlassLens(ref) {
    useEffect(() => {
        const root = ref.current;
        if (!root) return;
        const isChromium = Boolean(window.chrome) || Boolean(navigator.userAgentData);
        if (!isChromium || window.matchMedia('(prefers-reduced-transparency: reduce)').matches) return;

        const panes = [...root.querySelectorAll('[data-glass]')];
        const svg = document.createElementNS(SVG_NS, 'svg');
        svg.setAttribute('width', '0');
        svg.setAttribute('height', '0');
        svg.setAttribute('aria-hidden', 'true');
        svg.style.position = 'absolute';
        root.appendChild(svg);

        let sizes = '';
        const build = () => {
            const next = panes.map((el) => `${el.offsetWidth}x${el.offsetHeight}`).join(',');
            if (next === sizes) return;
            sizes = next;

            svg.innerHTML = panes
                .map((el, i) => {
                    const w = el.offsetWidth;
                    const h = el.offsetHeight;
                    if (!w || !h) return '';
                    const band = Math.min(46, h * 0.24);
                    const radius = parseFloat(getComputedStyle(el).borderRadius) || 30;
                    const scale = 54;
                    const area = `x="0" y="0" width="${w}" height="${h}"`;
                    return (
                        `<filter id="stepsLens${i}" ${area} filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" color-interpolation-filters="sRGB">` +
                        `<feImage href="${displacementMap('x', w, h, band, radius)}" ${area} result="mx"/>` +
                        `<feImage href="${displacementMap('y', w, h, band, radius)}" ${area} result="my"/>` +
                        `<feDisplacementMap in="SourceGraphic" in2="mx" scale="${scale}" xChannelSelector="R" yChannelSelector="B" result="d1"/>` +
                        `<feDisplacementMap in="d1" in2="my" scale="${scale}" xChannelSelector="B" yChannelSelector="G" result="d2"/>` +
                        `<feGaussianBlur in="d2" stdDeviation="1.6"/></filter>`
                    );
                })
                .join('');

            panes.forEach((el, i) => {
                el.style.backdropFilter = `url(#stepsLens${i}) ${GLASS_LOOK}`;
            });
        };

        build();
        const observer = new ResizeObserver(build);
        panes.forEach((el) => observer.observe(el));

        return () => {
            observer.disconnect();
            panes.forEach((el) => {
                el.style.backdropFilter = '';
            });
            svg.remove();
        };
    }, [ref]);
}

// ── Pinned scroll ─────────────────────────────────────────────────
// The section is 350vh tall and its stage sticks to the screen, so the city and the heading stand still.
// Scrolling only moves the track: step 1, then 2, then 3 comes to the middle of the window under the heading.

// scroll progress (0..1) to "which step is in the middle" (0..2), resting on each step so it can be read
const STOPS = [
    [0, 0],
    [0.14, 0],
    [0.44, 1],
    [0.56, 1],
    [0.86, 2],
    [1, 2],
];

function stepAt(progress) {
    const p = Math.min(1, Math.max(0, progress));
    for (let i = 1; i < STOPS.length; i += 1) {
        const [p0, f0] = STOPS[i - 1];
        const [p1, f1] = STOPS[i];
        if (p <= p1) {
            const t = (p - p0) / (p1 - p0);
            return f0 + (f1 - f0) * t * t * (3 - 2 * t);
        }
    }
    return 2;
}

const lerp = (from, to, t) => from + (to - from) * t;

function usePinnedSteps(sectionRef, windowRef, trackRef, fillRef) {
    const layout = useRef(null); // measured positions, or null while the plain layout is shown
    const parts = useRef([]);

    const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
    const smooth = useSpring(scrollYProgress, { stiffness: 170, damping: 34, restDelta: 0.0004 });

    const paint = useCallback(
        (progress) => {
            const now = layout.current;
            if (!now) return;
            const at = stepAt(progress);
            const from = Math.min(Math.floor(at), now.steps.length - 2);
            const t = at - from;

            const middle = lerp(now.steps[from].middle, now.steps[from + 1].middle, t);
            trackRef.current.style.transform = `translate3d(0, ${(now.windowHeight / 2 - middle).toFixed(1)}px, 0)`;
            // where the window's top edge now sits on the track; the stylesheet fades everything out towards it
            trackRef.current.style.setProperty('--win-top', `${(middle - now.windowHeight / 2).toFixed(1)}px`);

            // the bright line reaches each bead as its step reaches the middle
            const reach = lerp(now.steps[from].bead, now.steps[from + 1].bead, t);
            fillRef.current.style.transform = `scaleY(${(reach / now.trackHeight).toFixed(4)})`;

            parts.current.forEach(({ text, bead, card }, index) => {
                const near = Math.max(0, 1 - Math.abs(at - index));
                const on = near * near * (3 - 2 * near);
                const cardSide = index % 2 ? -1 : 1; // cards 1 and 3 sit on the right, 2 on the left
                const away = now.shift * (1 - on);
                const look = `scale(${(0.96 + 0.04 * on).toFixed(4)})`;
                const opacity = (0.3 + 0.7 * on).toFixed(3);
                card.style.opacity = opacity;
                card.style.transform = `translate3d(${(cardSide * away).toFixed(1)}px, 0, 0) ${look}`;
                text.style.opacity = opacity;
                text.style.transform = `translate3d(${(-cardSide * now.textShift * (1 - on)).toFixed(1)}px, 0, 0) ${look}`;
                bead.dataset.lit = at >= index - 0.04 ? 'true' : 'false';
            });
        },
        [trackRef, fillRef],
    );

    useMotionValueEvent(smooth, 'change', paint);

    useEffect(() => {
        const section = sectionRef.current;
        const pane = windowRef.current;
        const track = trackRef.current;
        const fill = fillRef.current;
        if (!section || !pane || !track || !fill) return;

        const rows = [...track.querySelectorAll('[data-step]')];
        parts.current = rows.map((row) => ({
            text: row.querySelector('[data-part="text"]'),
            bead: row.querySelector('[data-part="bead"]'),
            card: row.querySelector('[data-part="card"]'),
        }));

        const showPlain = () => {
            layout.current = null;
            section.classList.remove(styles.pinned);
            track.style.transform = '';
            fill.style.transform = '';
            parts.current.forEach(({ text, bead, card }) => {
                text.style.opacity = '';
                text.style.transform = '';
                card.style.opacity = '';
                card.style.transform = '';
                bead.dataset.lit = 'true';
            });
        };

        const measure = () => {
            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return showPlain();

            section.classList.add(styles.pinned);
            track.style.transform = '';
            const windowHeight = pane.clientHeight;
            const top = track.getBoundingClientRect().top;
            const steps = rows.map((row, index) => {
                const box = row.getBoundingClientRect();
                const bead = parts.current[index].bead.getBoundingClientRect();
                return { height: box.height, middle: box.top - top + box.height / 2, bead: bead.top - top + bead.height / 2 };
            });

            // a whole step has to fit under the heading, or pinning would cut it off
            if (steps.some((step) => step.height > windowHeight - 4)) return showPlain();

            // each piece learns how far down the track it sits, so its fade lines up with the window's edges
            const offsetInTrack = (el) => {
                let y = 0;
                for (let node = el; node && node !== track; node = node.offsetParent) y += node.offsetTop;
                return y;
            };
            parts.current.forEach((part) => {
                Object.values(part).forEach((el) => el.style.setProperty('--own-top', `${offsetInTrack(el)}px`));
            });
            track.style.setProperty('--win-h', `${windowHeight}px`);

            const stacked = window.matchMedia('(max-width: 900px)').matches;
            layout.current = {
                windowHeight,
                trackHeight: track.offsetHeight,
                steps,
                shift: stacked ? 28 : 60,
                textShift: stacked ? 0 : 60,
            };
            paint(smooth.get());
        };

        let frame = 0;
        const remeasure = () => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(measure);
        };

        measure();
        window.addEventListener('resize', remeasure);
        document.fonts?.ready.then(remeasure);
        const late = setTimeout(remeasure, 1200);

        return () => {
            cancelAnimationFrame(frame);
            clearTimeout(late);
            window.removeEventListener('resize', remeasure);
        };
    }, [sectionRef, windowRef, trackRef, fillRef, paint, smooth]);
}

export default function StepsToAutomated() {
    const sectionRef = useRef(null);
    const windowRef = useRef(null);
    const trackRef = useRef(null);
    const fillRef = useRef(null);
    useGlassLens(sectionRef);
    usePinnedSteps(sectionRef, windowRef, trackRef, fillRef);

    return (
        <section ref={sectionRef} className={`${styles.stepsSection} ${styles.pinned}`} data-nav-tone="dark">
            <div className={styles.stage}>
                {/* The city in the logo's blue; it stands still, and the glass cards show it through */}
                <div className={styles.photo} aria-hidden="true">
                    <div className={styles.photoPin} />
                </div>

                <div className={`container-md ${styles.inner}`}>
                    <SectionHeader
                        tone="dark"
                        className={styles.header}
                        badge="Simple 3-Step Setup"
                        title="Start Trading in"
                        highlight="Three Simple Steps"
                        subtitle="Choose your account type, fund securely, and access institutional platforms and advanced trading tools."
                    >
                        <a href={LOGIN_URL} target="_blank" rel="noreferrer" className={styles.cta}>
                            Open Live Account <span aria-hidden="true">→</span>
                        </a>
                    </SectionHeader>

                    {/* the window under the heading; only the track inside it travels */}
                    <div className={styles.window} ref={windowRef}>
                        <div className={styles.track} ref={trackRef}>
                            <span className={styles.spineLit} aria-hidden="true">
                                <span className={styles.spineFill} ref={fillRef} />
                            </span>
                            <ol className={styles.steps}>
                                {STEPS.map((step, index) => (
                                    <li key={step.id} className={`${styles.step} ${index % 2 ? styles.flip : ''}`} data-step={index}>
                                        <div className={styles.text} data-part="text">
                                            <span className={styles.stepLabel}>Step {index + 1}</span>
                                            <h3>{step.title}</h3>
                                            <p>{step.description}</p>
                                        </div>
                                        <span className={styles.orb} data-part="bead" data-lit={index === 0 ? 'true' : 'false'} aria-hidden="true">
                                            {index + 1}
                                        </span>
                                        <div className={styles.glass} data-glass="card" data-part="card">
                                            <div className={styles.tile}>{step.card}</div>
                                        </div>
                                    </li>
                                ))}
                            </ol>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
