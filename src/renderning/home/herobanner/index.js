'use client';
import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import styles from './herobanner.module.scss';
import { createGlassScene } from './glassScene';

const HERO = '/assets/images/hero';
const EAGLE = {
    layers: `${HERO}/eagle-layers.webp`, // shown first
    layersHd: `${HERO}/eagle-layers-hd.webp`, // the same, finer, for large screens
    head: `${HERO}/eagle-head.webp`, // close-ups for the journey into the eye
    eye: `${HERO}/eagle-eye.webp`,
};

const LOGIN_URL = 'https://client.fifomarkets.com/login';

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

const STATS = [
    { value: '0.0 pips', label: 'Raw Spreads' },
    { value: '< 12ms', label: 'Execution Speed' },
    { value: '1,000+', label: 'Tradeable Assets' },
    { value: '100%', label: 'Segregated Funds' },
];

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
    const licenseCardSlotRef = useRef(null);
    const trackRef = useRef(null);
    const canvasRef = useRef(null);
    const stageRef = useRef(null);
    const sceneRef = useRef(null);
    const [sceneState, setSceneState] = useState('loading'); // loading | ready | failed

    useEffect(() => {
        let scene;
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
        return () => {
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

        const script = document.createElement('script');
        script.async = true;
        script.src = 'https://fx-web-config.oss-accelerate.aliyuncs.com/wikilicense-v2.js';
        script.dataset.wlId = '66d4e3fd-8a32-4fb3-9f1d-43bcdc80d878';
        script.dataset.wlClass = 'wikilicense-card-style18';
        script.dataset.wlCode = '4016968854';
        script.dataset.wlScale = '150';
        licenseCardSlot.appendChild(script);

        return () => {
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
                        Your Dream,<br />
                        Executed with<br />
                        <span className={styles.highlight}>Prime Precision.</span>
                    </motion.h1>

                    <motion.p className={styles.subtext} variants={fadeUpVariants}>
                        Trade forex, stocks, commodities with{' '}<br />
                        industry-leading spreads and lightning-fast execution.
                    </motion.p>

                    <motion.div className={styles.actions} variants={fadeUpVariants}>
                        <a href={LOGIN_URL} target="_blank" rel="noopener noreferrer" className={styles.primary}>
                            Open Live Account
                            <svg width="34" height="14" viewBox="0 0 34 14" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                                <path d="M0 7h32M26 1l6 6-6 6" />
                            </svg>
                        </a>
                        <a href={LOGIN_URL} target="_blank" rel="noopener noreferrer" className={styles.secondary}>
                            Login
                            <svg width="10" height="16" viewBox="0 0 10 16" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                                <path d="M1 1l7 7-7 7" />
                            </svg>
                        </a>
                    </motion.div>

                    <div className={styles.licenseCardSlot} ref={licenseCardSlotRef} />
                </motion.div>

                {/* The scene centres its light on this box */}
                <div className={styles.stage} ref={stageRef} aria-hidden="true" />

                <div className={styles.bottomLeft}>
                    <div className={styles.socials}>
                        {SOCIALS.map(({ name, href, icon }) => (
                            <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={name}>
                                {icon}
                            </a>
                        ))}
                    </div>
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
                                <span className={styles.statValue}>{stat.value}</span>
                                <span className={styles.statLabel}>{stat.label}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>

                <button type="button" className={styles.scrollCue} onClick={scrollDown}>
                    Scroll Down For More
                    <svg width="9" height="62" viewBox="0 0 9 62" fill="none" stroke="currentColor" aria-hidden="true">
                        <path d="M4.5 0v60M1.5 56l3 4 3-4" />
                    </svg>
                </button>

            </section>
        </div>
    );
}
