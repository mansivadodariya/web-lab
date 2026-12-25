'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion } from 'framer-motion';
import styles from './marketOverview.module.scss';

const LOGIN_URL = 'https://client.fifomarkets.com/login';
const ART = '/assets/images/markets';

const icon = (children) => (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {children}
    </svg>
);

const MARKETS = [
    {
        id: 'forex',
        title: 'FOREX',
        description: 'Access major, minor, and selected exotic currency pairs with deep liquidity and competitive spreads.',
        href: '/forex',
        icon: icon(
            <>
                <circle cx="9" cy="9" r="6.5" />
                <path d="M18.6 9.6a6.5 6.5 0 1 1-9 9" />
                <path d="M10.9 7.3c-.4-.6-1-.8-1.8-.8-1 0-1.8.5-1.8 1.3 0 1.8 3.6.9 3.6 2.7 0 .8-.8 1.3-1.9 1.3-.9 0-1.6-.3-1.9-.9M9 5.5v1M9 11.8v1" strokeWidth="1.4" />
            </>
        ),
    },
    {
        id: 'indices',
        title: 'Indices',
        description: 'Trade leading global indices representing major economies, with broader market exposure.',
        href: '/indices',
        icon: icon(<path d="M5.5 19v-5M12 19V5M18.5 19V9.5" strokeWidth="4" />),
    },
    {
        id: 'commodities',
        title: 'Commodities',
        description: 'Speculate on key commodities, enabling portfolio diversification and inflation-hedging strategies.',
        href: '/commodities',
        icon: icon(<path d="M12 3s6.5 7 6.5 11.500a6.5 6.5 0 0 1-13 0C5.5 10 12 3 12 3z" fill="currentColor" />),
    },
    {
        id: 'stocks',
        title: 'Stocks',
        description: 'Trade shares of well-known global companies, gaining exposure to equity markets across sectors.',
        href: '/stock',
        icon: icon(<path d="M2.5 17.500l6-6 4 4 8.5-9M15.5 6H21v5.5" />),
    },
    {
        id: 'etfs',
        title: 'ETFs',
        description: 'Gain diversified exposure through Exchange-Traded Funds, combining multiple assets.',
        href: '/stock',
        icon: icon(
            <>
                <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" fill="currentColor" />
                <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
                <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
                <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
            </>
        ),
    },
];

// ── Background ───────────────────────────────────────────────────
// Candles climbing to the right:
// [centre, body height, wick above, wick below], top left origin, 19 apart
const CANDLES = [
    [346, 14, 8, 6], [338, 18, 10, 8], [341, 12, 6, 8], [322, 26, 14, 8], [318, 16, 8, 14], [304, 24, 12, 8], [292, 30, 16, 10],
    [296, 18, 8, 12], [272, 34, 18, 10], [262, 24, 10, 16], [250, 44, 16, 8], [240, 22, 12, 20], [236, 32, 18, 12], [226, 18, 10, 10],
    [195, 52, 42, 20], [206, 26, 14, 14], [212, 34, 10, 18], [192, 40, 22, 12], [184, 24, 12, 18], [170, 42, 14, 10], [160, 28, 20, 14],
    [148, 40, 16, 16], [152, 22, 12, 10], [130, 38, 22, 14], [122, 30, 18, 20], [134, 36, 12, 14], [152, 32, 16, 12], [164, 26, 14, 22],
    [150, 34, 18, 10], [132, 26, 12, 16], [106, 44, 22, 12], [98, 20, 14, 14], [90, 30, 20, 12], [56, 50, 24, 16], [50, 26, 14, 16],
    [62, 24, 12, 18], [40, 34, 22, 10], [22, 36, 18, 14], [28, 20, 12, 16], [4, 40, 20, 16],
];

const Backdrop = () => (
    <svg className={styles.backdrop} viewBox="0 0 1918 820" preserveAspectRatio="xMaxYMin slice" aria-hidden="true">
        <defs>
            <linearGradient id="mo-line" x1="0" x2="1">
                <stop offset="0" stopColor="#fff" stopOpacity="0" />
                <stop offset="0.55" stopColor="#fff" stopOpacity="0.95" />
                <stop offset="1" stopColor="#fff" stopOpacity="0.5" />
            </linearGradient>
            <linearGradient id="mo-ribbon" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0" stopColor="#fff" stopOpacity="0" />
                <stop offset="0.6" stopColor="#fff" stopOpacity="0.42" />
                <stop offset="1" stopColor="#dce9ff" stopOpacity="0.12" />
            </linearGradient>
            <filter id="mo-glow" x="-10%" y="-30%" width="120%" height="160%">
                <feGaussianBlur stdDeviation="7" />
            </filter>
        </defs>

        <path d="M1040 350C1220 280 1300 262 1460 214S1740 120 1918 -40V130C1760 190 1640 232 1500 250S1220 300 1040 350Z" fill="url(#mo-ribbon)" />
        <path d="M1260 344C1420 262 1520 236 1640 176S1780 40 1830 -40H1918V200C1800 250 1500 250 1260 344Z" fill="url(#mo-ribbon)" />

        <g fill="none" stroke="url(#mo-line)">
            <g strokeWidth="9" opacity="0.65" filter="url(#mo-glow)">
                <path d="M1000 366C1220 268 1330 262 1500 200S1780 110 1930 -20" />
                <path d="M1040 340C1240 250 1390 200 1540 222S1780 340 1930 312" />
            </g>
            <path d="M1000 366C1220 268 1330 262 1500 200S1780 110 1930 -20" strokeWidth="3" />
            <path d="M1040 340C1240 250 1390 200 1540 222S1780 340 1930 312" strokeWidth="2.4" />
            <path d="M1060 330C1250 270 1360 300 1500 346" strokeWidth="1.6" opacity="0.7" />
            <path d="M780 150C960 40 1130 -30 1270 20S1370 90 1410 120" strokeWidth="2" opacity="0.55" />
            <path d="M1270 340C1500 236 1700 190 1930 120" strokeWidth="1.2" opacity="0.6" />
        </g>
    </svg>
);

const Candles = () => (
    <svg className={styles.candles} viewBox="860 0 780 370" aria-hidden="true">
        <defs>
            <linearGradient id="mo-up" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#fff" />
                <stop offset="1" stopColor="#dfeaff" />
            </linearGradient>
            <linearGradient id="mo-down" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#8db9ff" />
                <stop offset="1" stopColor="#bcd6ff" />
            </linearGradient>
            <linearGradient id="mo-fade" x1="0" x2="1">
                <stop offset="0" stopColor="#fff" stopOpacity="0.15" />
                <stop offset="0.4" stopColor="#fff" stopOpacity="0.9" />
            </linearGradient>
            <mask id="mo-candles">
                <rect x="860" y="-40" width="800" height="440" fill="url(#mo-fade)" />
            </mask>
        </defs>
        <g mask="url(#mo-candles)">
            {CANDLES.map(([y, body, above, below], i) => {
                const x = 872 + i * 19;
                const fill = i % 3 === 1 || i % 7 === 4 ? 'url(#mo-down)' : 'url(#mo-up)';
                return (
                    <g key={x} fill={fill}>
                        <rect x={x - 0.9} y={y - body / 2 - above} width="1.8" height={body + above + below} />
                        <rect x={x - 5.5} y={y - body / 2} width="11" height={body} rx="1.5" />
                    </g>
                );
            })}
        </g>
    </svg>
);

const rise = {
    hidden: { opacity: 0, y: 30 },
    visible: (order = 0) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.75, delay: order * 0.08, ease: [0.16, 1, 0.3, 1] },
    }),
};

// The card leans towards the pointer and its light follows it
const followPointer = (event) => {
    if (event.pointerType !== 'mouse') return;
    const card = event.currentTarget;
    const box = card.getBoundingClientRect();
    card.style.setProperty('--px', ((event.clientX - box.left) / box.width).toFixed(3));
    card.style.setProperty('--py', ((event.clientY - box.top) / box.height).toFixed(3));
};

const releasePointer = (event) => {
    event.currentTarget.style.removeProperty('--px');
    event.currentTarget.style.removeProperty('--py');
};

const Arrow = () => (
    <svg width="18" height="14" viewBox="0 0 18 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M1 7h15M11 2l5 5-5 5" />
    </svg>
);

const Card = ({ market, copy, lit }) => (
    <li>
        <Link
            href={market.href}
            className={`${styles.card} ${lit ? styles.lit : ''}`}
            draggable={false}
            tabIndex={copy ? -1 : undefined}
            onPointerMove={followPointer}
            onPointerLeave={releasePointer}
        >
            <span className={styles.icon}>{market.icon}</span>
            <h3>{market.title}</h3>
            <p>{market.description}</p>
            <img src={`${ART}/${market.id}.webp`} alt="" width="860" height="582" loading="lazy" draggable={false} className={styles.art} />
            <span className={styles.explore}>
                Explore <Arrow />
            </span>
        </Link>
    </li>
);

const COUNT = MARKETS.length;
const HOLD = 2.6; // seconds a card stays in the centre
const mod = (value, length) => ((value % length) + length) % length;

// An endless row that brings one card after another to the centre and lights it up.
// The real group has a copy on either side; positions are wrapped by one group's
// length, so it never runs out. Waits under the mouse, and can be dragged or swiped.
const CardLoop = () => {
    const viewRef = useRef(null);
    const groupRef = useRef(null);
    // step counts on for ever; step % COUNT is the card in the centre
    const row = useRef({ step: 0, at: null, speed: 0, held: 0, hovered: false, focused: false, dragging: false, dragged: 0 });
    const x = useMotionValue(0);
    const [active, setActive] = useState(-1);
    const [hovered, setHovered] = useState(false);
    const inView = useInView(viewRef);
    const reducedMotion = useReducedMotion();

    const measure = () => {
        const length = groupRef.current.offsetWidth;
        const card = groupRef.current.firstElementChild.offsetWidth;
        return { length, pitch: length / COUNT, start: (viewRef.current.clientWidth - card) / 2 };
    };

    useAnimationFrame((_, delta) => {
        if (!inView || !groupRef.current) return;
        const state = row.current;
        const { length, pitch, start } = measure();
        const goal = start - state.step * pitch;
        const dt = Math.min(delta, 50) / 1000;

        if (state.at === null || (reducedMotion && !state.dragging)) {
            state.at = goal;
        } else if (!state.dragging) {
            // a spring without overshoot
            state.speed += ((goal - state.at) * 34 - state.speed * 11.6) * dt;
            state.at += state.speed * dt;
        }

        const offCentre = Math.abs(state.at - goal);
        if (offCentre < 2 && !state.hovered && !state.focused && !state.dragging && !reducedMotion) {
            state.held += dt;
            if (state.held > HOLD) {
                state.held = 0;
                state.step += 1;
            }
        }

        // wrapped so that the centred card is always one of the middle, real group
        const lowest = start + pitch / 2 - length;
        x.set(lowest + mod(state.at - lowest, length) - length);
        setActive(offCentre < pitch * 0.3 ? mod(state.step, COUNT) : -1);
    });

    const hover = (value) => {
        row.current.hovered = value;
        row.current.held = 0;
        setHovered(value);
    };

    const onFocus = (event) => {
        if (!event.target.matches(':focus-visible')) return;
        const state = row.current;
        const index = [...groupRef.current.children].indexOf(event.target.closest('li'));
        viewRef.current.scrollLeft = 0; // the browser scrolls to the focused card by itself
        if (index < 0) return;
        const ahead = mod(index - state.step, COUNT);
        state.step += ahead > COUNT / 2 ? ahead - COUNT : ahead; // the shorter way round
        state.focused = true;
    };

    return (
        <motion.div
            ref={viewRef}
            className={styles.view}
            onPointerEnter={(event) => event.pointerType === 'mouse' && hover(true)}
            onPointerLeave={(event) => event.pointerType === 'mouse' && hover(false)}
            onPointerDownCapture={() => {
                row.current.dragged = 0;
            }}
            onPanStart={() => {
                row.current.dragging = true;
            }}
            onPan={(_, info) => {
                row.current.dragged += Math.abs(info.delta.x);
                row.current.at += info.delta.x;
            }}
            onPanEnd={(_, info) => {
                const state = row.current;
                const { pitch, start } = measure();
                state.dragging = false;
                state.held = 0;
                state.speed = info.velocity.x;
                state.step = Math.round((start - state.at - info.velocity.x * 0.18) / pitch);
            }}
            onClickCapture={(event) => {
                if (row.current.dragged > 6) event.preventDefault(); // that was a drag, not a click
            }}
            onFocus={onFocus}
            onBlur={() => {
                row.current.focused = false;
            }}
        >
            <motion.div className={styles.track} style={{ x }}>
                {['before', 'real', 'after'].map((group) => (
                    <ul key={group} ref={group === 'real' ? groupRef : undefined} className={styles.cards} aria-hidden={group !== 'real' || undefined}>
                        {MARKETS.map((market, index) => (
                            <Card key={market.id} market={market} copy={group !== 'real'} lit={!hovered && index === active} />
                        ))}
                    </ul>
                ))}
            </motion.div>
        </motion.div>
    );
};

export default function MarketOverview() {
    return (
        <section className={styles.marketOverview}>
            <Backdrop />
            <Candles />

            <motion.div
                className={styles.intro}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
            >
                <motion.span className={styles.badge} variants={rise}>
                    <svg width="24" height="16" viewBox="0 0 24 16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M1.5 14l6.5-7 5 5L22 2M16 1.800h6v6" />
                    </svg>
                    Explore Global Markets
                </motion.span>
                <motion.h2 variants={rise} custom={1}>
                    Markets <span>Overview</span>
                </motion.h2>
                <motion.p variants={rise} custom={2}>
                    Explore global financial markets from a single trading platform. Trade Forex, ETFs, Stocks, Commodities, and Indices with
                    fast execution, deep liquidity, and real-time market access.
                </motion.p>
                <motion.a
                    href={LOGIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.start}
                    variants={rise}
                    custom={3}
                >
                    Start Trading
                    <span>
                        <Arrow />
                    </span>
                </motion.a>
            </motion.div>

            <motion.div
                className={styles.loop}
                variants={rise}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
            >
                <CardLoop />
            </motion.div>
        </section>
    );
}
