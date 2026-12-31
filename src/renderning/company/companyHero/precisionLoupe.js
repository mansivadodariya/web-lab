'use client';

import React, { useEffect, useMemo, useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import styles from './precisionLoupe.module.scss';

const EASE = [0.16, 1, 0.3, 1];

// ── Chart data ───────────────────────────────────────────────────
function seeded(seed) {
    let s = seed;
    return () => {
        s = (s * 16807) % 2147483647;
        return (s - 1) / 2147483646;
    };
}

// A candle series that ends where it starts, so two copies side by side loop without a seam.
function loopSeries(count, seed, drift) {
    const rand = seeded(seed);
    const closes = [];
    let p = 0;
    for (let i = 0; i < count; i++) {
        // Steady climbs broken by short, sharp pullbacks: mostly green, with honest red
        const phase = (i / count) * 3 % 1;
        p += (rand() - 0.45) * 1.6 + (phase < 0.68 ? drift * 0.8 : -drift * 1.6);
        closes.push(p);
    }
    const slope = closes[count - 1] / count;
    const c = closes.map((v, i) => v - slope * (i + 1));
    return c.map((close, i) => {
        const open = i === 0 ? c[count - 1] : c[i - 1];
        const wick = 0.25 + rand() * 0.6;
        return { open, close, high: Math.max(open, close) + wick, low: Math.min(open, close) - wick };
    });
}

// Lays a series out as SVG shapes; `copies` repeats it for the endless scroll.
function layout(series, { step, height, pad, copies = 2 }) {
    const lo = Math.min(...series.map((k) => k.low));
    const hi = Math.max(...series.map((k) => k.high));
    const y = (v) => +(height - pad - ((v - lo) / (hi - lo)) * (height - pad * 2)).toFixed(1);
    const body = Math.max(4, step * 0.56);
    const candles = [];
    const line = [];
    for (let k = 0; k < copies; k++) {
        series.forEach((c, i) => {
            const x = +((k * series.length + i) * step + step / 2).toFixed(1);
            const up = c.close >= c.open;
            candles.push({
                key: `${k}-${i}`,
                x,
                up,
                wickTop: y(c.high),
                wickBottom: y(c.low),
                top: y(Math.max(c.open, c.close)),
                h: Math.max(2, Math.abs(y(c.open) - y(c.close))),
                body,
            });
            // Moving average, wrapping round the series so it loops too
            const n = series.length;
            let sum = 0;
            for (let j = 0; j < 5; j++) sum += series[(i - j + n) % n].close;
            line.push(`${line.length ? 'L' : 'M'}${x} ${y(sum / 5)}`);
        });
    }
    return { candles, line: line.join(' '), width: series.length * step * copies, height };
}

const Chart = ({ data, gradientId, lineWidth = 2.4 }) => (
    <svg width={data.width} height={data.height} viewBox={`0 0 ${data.width} ${data.height}`} aria-hidden="true">
        <defs>
            <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#3b82f6" stopOpacity="0.3" />
                <stop offset="1" stopColor="#3b82f6" stopOpacity="0" />
            </linearGradient>
        </defs>
        <path d={`${data.line} L${data.width} ${data.height} L0 ${data.height} Z`} fill={`url(#${gradientId})`} />
        <path d={data.line} fill="none" stroke="#86b6ff" strokeWidth={lineWidth} />
        {data.candles.map((c) => (
            <g key={c.key} fill={c.up ? '#22c55e' : '#ef4444'} stroke={c.up ? '#22c55e' : '#ef4444'}>
                <line x1={c.x} x2={c.x} y1={c.wickTop} y2={c.wickBottom} strokeWidth="1.4" />
                <rect x={c.x - c.body / 2} y={c.top} width={c.body} height={c.h} rx="1.5" stroke="none" />
            </g>
        ))}
    </svg>
);

const TICKS = Array.from({ length: 120 }, (_, i) => i);

export default function PrecisionLoupe() {
    const reduce = useReducedMotion();
    const wrapRef = useRef(null);

    const floor = useMemo(() => layout(loopSeries(48, 21, 1.4), { step: 20, height: 520, pad: 140 }), []);
    const zoom = useMemo(() => layout(loopSeries(16, 9, 1.2), { step: 46, height: 420, pad: 60 }), []);

    // The loupe leans a little towards the pointer
    const mx = useMotionValue(0);
    const my = useMotionValue(0);
    const sx = useSpring(mx, { stiffness: 60, damping: 18 });
    const sy = useSpring(my, { stiffness: 60, damping: 18 });
    const rotateY = useTransform(sx, [-1, 1], [-24, -8]);
    const rotateX = useTransform(sy, [-1, 1], [20, 8]);

    useEffect(() => {
        if (reduce) return undefined;
        const section = wrapRef.current?.closest('section');
        if (!section) return undefined;
        const move = (e) => {
            const r = section.getBoundingClientRect();
            mx.set(((e.clientX - r.left) / r.width) * 2 - 1);
            my.set(((e.clientY - r.top) / r.height) * 2 - 1);
        };
        const leave = () => {
            mx.set(0);
            my.set(0);
        };
        section.addEventListener('pointermove', move);
        section.addEventListener('pointerleave', leave);
        return () => {
            section.removeEventListener('pointermove', move);
            section.removeEventListener('pointerleave', leave);
        };
    }, [reduce, mx, my]);

    return (
        <div className={styles.frame} ref={wrapRef}>
            <div className={`${styles.stage} ${reduce ? styles.still : ''}`}>
                {/* The market, receding into the distance */}
                <motion.div
                    className={styles.floorFade}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.4, delay: 0.2, ease: EASE }}
                    aria-hidden="true"
                >
                    <div className={styles.floor}>
                        <div className={styles.floorStrip}>
                            <Chart data={floor} gradientId="loupe-floor" />
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    className={styles.groundShadow}
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.2, delay: 0.5, ease: EASE }}
                    aria-hidden="true"
                />
                <motion.div
                    className={styles.caustic}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1.4, delay: 0.9 }}
                    aria-hidden="true"
                />

                {/* The loupe */}
                <motion.div
                    className={styles.loupeFloat}
                    initial={{ opacity: 0, y: 60, scale: 0.86, filter: 'blur(10px)' }}
                    animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                    transition={{ duration: 1.3, delay: 0.3, ease: EASE }}
                    aria-hidden="true"
                >
                    <div className={styles.loupeBob}>
                    <motion.div className={styles.loupe} style={{ rotateX, rotateY, rotateZ: -4 }}>
                        <div className={styles.edge} />
                        <div className={styles.bezel}>
                            <div className={styles.ticks}>
                                {TICKS.map((i) => (
                                    <i
                                        key={i}
                                        className={i % 10 === 0 ? styles.long : i % 5 === 0 ? styles.mid : undefined}
                                        style={{ transform: `rotate(${i * 3}deg)` }}
                                    />
                                ))}
                            </div>
                        </div>
                        <div className={styles.glass}>
                            <div className={styles.zoomStrip}>
                                <Chart data={zoom} gradientId="loupe-zoom" lineWidth={3} />
                            </div>
                            <span className={styles.priceLine} />
                            <span className={styles.timeLine} />
                            <span className={styles.reticle} />
                        </div>
                        {/* Light caught on the polished rim */}
                        <span className={`${styles.glint} ${styles.glintA}`} />
                        <span className={`${styles.glint} ${styles.glintB}`} />
                        <span className={`${styles.glint} ${styles.glintC}`} />
                    </motion.div>
                    </div>
                </motion.div>

                {/* Annotation */}
                <motion.span
                    className={styles.leader}
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ duration: 0.7, delay: 1.2, ease: EASE }}
                    aria-hidden="true"
                />
                <motion.span
                    className={styles.leaderDot}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.4, delay: 1.75 }}
                    aria-hidden="true"
                />
                <motion.div
                    className={styles.note}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 1.6, ease: EASE }}
                >
                    <svg className={styles.check} viewBox="0 0 44 44" fill="none" aria-hidden="true">
                        <motion.circle
                            cx="22"
                            cy="22"
                            r="20"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 0.8, delay: 1.8, ease: EASE }}
                        />
                        <motion.path
                            d="M14 22.5l5.6 5.6L30.5 17"
                            initial={{ pathLength: 0, opacity: 0 }}
                            animate={{ pathLength: 1, opacity: 1 }}
                            transition={{ duration: 0.45, delay: 2.4, ease: EASE }}
                        />
                    </svg>
                    <div>
                        <strong>Entry locked</strong>
                        <span>EUR/USD · On target</span>
                    </div>
                </motion.div>

                <motion.div
                    className={styles.footnote}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1.9, ease: EASE }}
                >
                    <span>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                        </svg>
                        Tier-1 segregated funds
                    </span>
                    <span>
                        <i className={styles.live} />
                        MT5 &amp; WebTrader synced
                    </span>
                </motion.div>
            </div>
        </div>
    );
}
