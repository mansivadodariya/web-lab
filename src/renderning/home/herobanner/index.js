'use client';
import React, { useEffect, useRef, useState } from 'react';
import { preload } from 'react-dom';
import { animate, motion } from 'framer-motion';
import styles from './herobanner.module.scss';
import { createGlassScene } from './glassScene';

const HERO = '/assets/images/hero';
const EAGLE = {
    layers: `${HERO}/eagle-layers.webp`, // shown first
    layersHd: `${HERO}/eagle-layers-hd.webp`, // the same, finer, for large screens
    head: `${HERO}/eagle-head.webp`, // close-ups for the journey into the eye
    eye: `${HERO}/eagle-eye.webp`,
};

const LOGIN_URL = 'https://app.fifomarkets.com/login';
const REGISTER_URL = 'https://app.fifomarkets.com/register';

// Runs fn when the browser is idle, or after `timeout` ms at the latest
function whenIdle(fn, timeout) {
    if (window.requestIdleCallback) {
        const id = window.requestIdleCallback(fn, { timeout });
        return { cancel: () => window.cancelIdleCallback(id) };
    }
    const id = window.setTimeout(fn, Math.min(timeout, 200));
    return { cancel: () => window.clearTimeout(id) };
}

const SOCIALS = [
    {
        name: 'Instagram',
        href: 'https://www.instagram.com/fifomarkets/',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="2" width="20" height="20" rx="6" />
                <circle cx="12" cy="12" r="4.6" />
                <circle cx="17.6" cy="6.4" r="0.6" />
            </svg>
        ),
    },
    {
        name: 'Facebook',
        href: 'https://www.facebook.com/fifomarkets',
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M14 8.5V6.8c0-.8.4-1.3 1.4-1.3H17V2h-2.7C11.3 2 10 3.7 10 6.3v2.2H7.5V12H10v10h4V12h2.7l.5-3.5z" />
            </svg>
        ),
    },
    {
        name: 'X',
        href: 'https://x.com/fifomarkets',
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.2 2h3.4l-7.4 8.5L23 22h-6.8l-5.3-7-6.1 7H1.3l7.9-9.1L1 2h7l4.8 6.4zm-1.2 18h1.9L7 3.9H5z" />
            </svg>
        ),
    },
];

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

const Socials = ({ className }) => (
    <div className={className}>
        {SOCIALS.map(({ name, href, icon }) => (
            <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={name}>
                {icon}
            </a>
        ))}
    </div>
);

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
    preload(EAGLE.layers, { as: 'fetch', crossOrigin: 'anonymous' });

    const licenseCardSlotRef = useRef(null);
    const trackRef = useRef(null);
    const canvasRef = useRef(null);
    const stageRef = useRef(null);
    const sceneRef = useRef(null);
    const [sceneState, setSceneState] = useState('loading'); // loading | ready | failed

    // The copy paints and the page hydrates first; the scene starts in the next idle moment
    useEffect(() => {
        let scene;
        let cancelled = false;
        const begin = () => {
            if (cancelled) return;
            try {
                scene = createGlassScene({
                    canvas: canvasRef.current,
                    stage: stageRef.current,
                    track: trackRef.current,
                    art: EAGLE,
                    reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
                    onReady: () => setSceneState('ready'),
                    onFail: () => setSceneState('failed'),
                });
                sceneRef.current = scene;
            } catch (error) {
                console.warn(error);
                setSceneState('failed');
            }
        };
        const idle = whenIdle(begin, 400);
        return () => {
            cancelled = true;
            idle.cancel();
            sceneRef.current = null;
            scene?.destroy();
        };
    }, []);

    const scrollDown = () => {
        if (sceneRef.current?.leave()) return;
        // no journey (reduced motion, or no WebGL): straight to the next section
        const bottom = trackRef.current.getBoundingClientRect().bottom + window.scrollY;
        window.scrollTo({ top: bottom, behavior: 'smooth' });
    };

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

                <motion.div
                    className={styles.content}
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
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
                            <svg width="26" height="11" viewBox="0 0 34 14" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                                <path d="M0 7h32M26 1l6 6-6 6" />
                            </svg>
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
                        {/* on upright screens the right rail is hidden, so the socials sit here */}
                        <Socials className={`${styles.socials} ${styles.socialsInline}`} />
                    </div>
                </motion.div>

                {/* The scene centres its light on this box */}
                <div className={styles.stage} ref={stageRef} aria-hidden="true" />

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
                </div>

                <div className={styles.rightRail}>
                    <Socials className={styles.socials} />
                    <span className={styles.railLine} aria-hidden="true" />
                    <button type="button" className={styles.scrollCue} onClick={scrollDown}>
                        Scroll Down For More
                        <svg width="9" height="62" viewBox="0 0 9 62" fill="none" stroke="currentColor" aria-hidden="true">
                            <path d="M4.5 0v60M1.5 56l3 4 3-4" />
                        </svg>
                    </button>
                </div>

            </section>
        </div>
    );
}
