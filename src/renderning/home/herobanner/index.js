'use client';
import React, { useEffect, useRef, useState } from 'react';
import { preload } from 'react-dom';
import { animate, motion } from 'framer-motion';
import styles from './herobanner.module.scss';
import { createGlassScene } from './glassScene';

const HERO = '/assets/images/hero';
const EAGLE = {
    layers: `${HERO}/eagle-layers.webp`, // shown first
    layersPhone: `${HERO}/eagle-layers-phone.webp`, // the same at half the size, all a phone can show
    layersHd: `${HERO}/eagle-layers-hd.webp`, // the same, finer, for large screens
    head: `${HERO}/eagle-head.webp`, // close-ups for the journey into the eye
    eye: `${HERO}/eagle-eye.webp`,
};

// Same phones as the phone mixin in _fit.scss
const PHONE = '(max-width: 700px), (orientation: landscape) and (max-height: 500px)';
const NOT_PHONE = '(min-width: 701px) and (min-height: 501px), (min-width: 701px) and (orientation: portrait)';

// The scene's own first frame, shown until the live one is ready. One per screen shape, and each
// visitor downloads one. The upright sizes are placed by the same queries in the .opening styles
const UPRIGHT = '(max-width: 1024px) and (orientation: portrait)';
const SIDEWAYS = '(orientation: landscape) and (max-height: 500px)'; // phones: larger dots on the globe
const OPENING = [
    ['p1', `${UPRIGHT} and (max-width: 500px) and (max-height: 650px)`],
    ['p2', `${UPRIGHT} and (max-width: 500px) and (max-height: 690px)`],
    ['p3', `${UPRIGHT} and (max-width: 500px) and (max-height: 760px)`],
    ['p4', `${UPRIGHT} and (max-width: 500px) and (max-height: 820px)`],
    ['p5', `${UPRIGHT} and (max-width: 500px)`],
    ['tablet', UPRIGHT],
    ['l250', `${SIDEWAYS} and (min-aspect-ratio: 232/100)`],
    ['l216', `${SIDEWAYS} and (min-aspect-ratio: 196/100)`],
    ['l178', SIDEWAYS],
    ['w285', '(min-aspect-ratio: 267/100)'],
    ['w250', '(min-aspect-ratio: 237/100)'],
    ['w225', '(min-aspect-ratio: 216/100)'],
    ['w208', '(min-aspect-ratio: 200/100)'],
    ['w192', '(min-aspect-ratio: 185/100)'],
    ['w178', '(min-aspect-ratio: 171/100)'],
    ['w165', '(min-aspect-ratio: 157/100)'],
    ['w150', '(min-aspect-ratio: 141/100)'],
];
const opening = (name) => `${HERO}/opening-${name}.webp`;

const LOGIN_URL = 'https://app.fifomarkets.com/login';
const REGISTER_URL = 'https://app.fifomarkets.com/register';

// Runs fn after the next paint, once the browser can make a WebGL context without a wait.
// On a first visit it is still preparing the page's own graphics, and asking for a context then
// freezes the page for about half a second. A worker does that waiting instead.
function whenGraphicsReady(fn) {
    let timer = 0;
    let worker = null;
    let url = '';
    const stop = () => {
        window.clearTimeout(timer);
        worker?.terminate();
        if (url) URL.revokeObjectURL(url);
        worker = null;
        url = '';
    };
    const go = () => {
        stop();
        fn();
    };
    const frame = window.requestAnimationFrame(() => {
        timer = window.setTimeout(go, 1500); // never wait longer than this
        try {
            url = URL.createObjectURL(new Blob(['try{new OffscreenCanvas(1,1).getContext("webgl2")}catch(e){}postMessage(0)'], { type: 'text/javascript' }));
            worker = new Worker(url);
            worker.onmessage = go;
            worker.onerror = go;
        } catch {
            go(); // no workers here
        }
    });
    return {
        cancel: () => {
            window.cancelAnimationFrame(frame);
            stop();
        },
    };
}

// Runs fn when the browser is idle, or after `timeout` ms at the latest
function whenIdle(fn, timeout) {
    if (window.requestIdleCallback) {
        const id = window.requestIdleCallback(fn, { timeout });
        return { cancel: () => window.cancelIdleCallback(id) };
    }
    const id = window.setTimeout(fn, Math.min(timeout, 200));
    return { cancel: () => window.clearTimeout(id) };
}

// Each number counts to its value on load; spreads count down, to show them tightening
const STATS = [
    { from: 2.4, to: 0, decimals: 1, suffix: ' pips', label: 'Raw Spreads' },
    { from: 90, to: 12, prefix: '< ', suffix: 'ms', label: 'Execution Speed', live: true },
    { from: 0, to: 1000, suffix: '+', label: 'Tradeable Assets' },
    { from: 0, to: 100, suffix: '%', label: 'Segregated Funds' },
];

const formatStat = ({ prefix = '', suffix = '', decimals = 0 }, n) =>
    `${prefix}${n.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`;

function CountUp({ stat, delay }) {
    const ref = useRef(null);
    useEffect(() => {
        const el = ref.current;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        el.textContent = formatStat(stat, stat.from);
        const controls = animate(stat.from, stat.to, {
            duration: 1.4,
            delay,
            ease: [0.16, 1, 0.3, 1],
            onUpdate: (n) => {
                el.textContent = formatStat(stat, n);
            },
        });
        return () => controls.stop();
    }, [stat, delay]);

    const final = formatStat(stat, stat.to);
    return (
        // the final value, hidden, holds the width so the row does not shift while counting
        <span className={styles.statValue}>
            <span className={styles.statGhost} aria-hidden="true">{final}</span>
            <span ref={ref}>{final}</span>
        </span>
    );
}

// ── Variants ──────────────────────────────────────────────
const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.14,
            delayChildren: 0.3,
        },
    },
};

const fadeUpVariants = {
    hidden: { opacity: 0, y: 32 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
    },
};

const statItemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.55,
            delay: i * 0.1,
            ease: [0.25, 0.46, 0.45, 0.94],
        },
    }),
};

// ─────────────────────────────────────────────────────────
export default function HeroBanner() {
    // The bird's picture starts downloading with the page, before the scripts run
    preload(EAGLE.layersPhone, { as: 'fetch', crossOrigin: 'anonymous', media: PHONE });
    preload(EAGLE.layers, { as: 'fetch', crossOrigin: 'anonymous', media: NOT_PHONE });

    const licenseCardSlotRef = useRef(null);
    const trackRef = useRef(null);
    const canvasRef = useRef(null);
    const stageRef = useRef(null);
    const [sceneState, setSceneState] = useState('loading'); // loading | ready | failed
    const [opened, setOpened] = useState(false); // the live scene covers the still

    // The still must be gone before the journey: the end of it is see-through
    useEffect(() => {
        if (sceneState === 'loading') return;
        const timer = window.setTimeout(() => setOpened(true), 1000); // the canvas fades in over 0.9s
        return () => window.clearTimeout(timer);
    }, [sceneState]);

    // Starts right after the first paint. Waiting for an idle moment only costs time: the copy's
    // animations keep the page busy, while shaders compile and pictures decode in the background
    useEffect(() => {
        let scene;
        const begin = () => {
            try {
                scene = createGlassScene({
                    canvas: canvasRef.current,
                    stage: stageRef.current,
                    track: trackRef.current,
                    art: window.matchMedia(PHONE).matches ? { ...EAGLE, layers: EAGLE.layersPhone } : EAGLE,
                    reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
                    onReady: () => setSceneState('ready'),
                    onFail: () => setSceneState('failed'),
                });
            } catch (error) {
                console.warn(error);
                setSceneState('failed');
            }
        };
        const starting = whenGraphicsReady(begin);
        return () => {
            starting.cancel();
            scene?.destroy();
        };
    }, []);

    useEffect(() => {
        const licenseCardSlot = licenseCardSlotRef.current;
        if (!licenseCardSlot) return;

        // A third-party script: kept until the page has loaded, so it never competes with the hero
        const add = () => {
            const script = document.createElement('script');
            script.async = true;
            script.src = 'https://fx-web-config.oss-accelerate.aliyuncs.com/wikilicense-v2.js';
            script.dataset.wlId = '66d4e3fd-8a32-4fb3-9f1d-43bcdc80d878';
            script.dataset.wlClass = 'wikilicense-card-style18';
            script.dataset.wlCode = '4016968854';
            script.dataset.wlScale = '150';
            licenseCardSlot.appendChild(script);
        };
        let idle = null;
        const afterLoad = () => {
            idle = whenIdle(add, 2000);
        };
        if (document.readyState === 'complete') afterLoad();
        else window.addEventListener('load', afterLoad, { once: true });

        return () => {
            window.removeEventListener('load', afterLoad);
            idle?.cancel();
            licenseCardSlot.replaceChildren();
        };
    }, []);

    return (
        // Taller than the hero: the extra length pins it while scrolling travels into the eagle's eye
        <div className={`${styles.track} ${sceneState === 'failed' ? styles.still : ''}`} ref={trackRef}>
            <section className={styles.herobanner} data-nav-tone="dark">
                {sceneState === 'failed' && <div className={styles.fallback} />}
                <canvas
                    ref={canvasRef}
                    className={`${styles.canvas} ${sceneState === 'ready' ? styles.ready : ''}`}
                    aria-hidden="true"
                />

                {/* Calms the bright streaks in the glass behind the copy */}
                <div className={styles.shade} aria-hidden="true" />

                <motion.div
                    className={styles.content}
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    <motion.p className={styles.eyebrow} variants={fadeUpVariants}>
                        Forex, stocks and commodities in one account
                    </motion.p>

                    <motion.h1 className={styles.headline} variants={fadeUpVariants}>
                        Your Dream, <br className={styles.wideBreak} />
                        Executed with<br />
                        <span className={styles.highlight}>Prime Precision.</span>
                    </motion.h1>

                    <motion.p className={styles.subtext} variants={fadeUpVariants}>
                        Trade forex, stocks, commodities with{' '}<br />
                        industry-leading spreads and lightning-fast execution.
                    </motion.p>

                    <motion.div className={styles.actions} variants={fadeUpVariants}>
                        <a href={REGISTER_URL} target="_blank" rel="noopener noreferrer" className={styles.primary}>
                            Open Live Account
                            <span className={styles.primaryArrow} aria-hidden="true">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M5 12h14M13 6l6 6-6 6" />
                                </svg>
                            </span>
                        </a>
                        <a href={LOGIN_URL} target="_blank" rel="noopener noreferrer" className={styles.secondary}>
                            Login
                            <svg width="8" height="13" viewBox="0 0 10 16" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                                <path d="M1 1l7 7-7 7" />
                            </svg>
                        </a>
                    </motion.div>

                    <div className={styles.trustRow}>
                        <div className={styles.licenseCardSlot} ref={licenseCardSlotRef} />
                    </div>
                </motion.div>

                {/* The scene centres its light on this box */}
                <div className={styles.stage} ref={stageRef} aria-hidden="true">
                    {!opened && sceneState !== 'failed' && (
                        <picture>
                            {OPENING.map(([name, media]) => (
                                <source key={name} media={media} srcSet={opening(name)} />
                            ))}
                            <img className={styles.opening} src={opening('w130')} alt="" fetchPriority="high" />
                        </picture>
                    )}
                </div>

                <div className={styles.bottomLeft}>
                    <div className={styles.statsRow}>
                        {STATS.map((stat, i) => (
                            <motion.div
                                key={stat.label}
                                className={styles.statItem}
                                variants={statItemVariants}
                                custom={i}
                                initial="hidden"
                                animate="visible"
                            >
                                <CountUp stat={stat} delay={0.7 + i * 0.12} />
                                <span className={styles.statLabel}>
                                    {stat.live && <span className={styles.liveDot} aria-hidden="true" />}
                                    {stat.label}
                                </span>
                            </motion.div>
                        ))}
                    </div>
                    <p className={styles.risk}>
                        Risk warning: trading leveraged products carries a high level of risk, and you may lose the money you invest.
                    </p>
                </div>

            </section>
        </div>
    );
}
