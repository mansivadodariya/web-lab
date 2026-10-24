'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'framer-motion';
import styles from './poweredTrading.module.scss';

const LaptopAnimation = '/assets/images/laptop.png';

// ── Header Motion Variants ────────────────────────────────────────
const headerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
};

const featuresVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] },
    },
};

export default function PoweredTrading() {
    const sectionRef = useRef(null);
    const shouldReduceMotion = useReducedMotion();

    // ── 3D Scroll-driven Laptop Flip Open Physics ────────────────
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ['start 85%', 'center center'],
    });

    // RotateX: Starts tilted backward (48deg) and unfolds forward to flat (0deg) around bottom hinge
    const rawRotateX = useTransform(scrollYProgress, [0, 1], [48, 0]);
    const rotateX = useSpring(rawRotateX, { stiffness: 90, damping: 22 });

    // Scale: Smoothly zooms into focus as lid unfolds
    const rawScale = useTransform(scrollYProgress, [0, 1], [0.86, 1]);
    const scale = useSpring(rawScale, { stiffness: 90, damping: 22 });

    // Y Translation: Glides upward naturally
    const rawY = useTransform(scrollYProgress, [0, 1], [50, 0]);
    const y = useSpring(rawY, { stiffness: 90, damping: 22 });

    // Screen Glare: Fades away as laptop opens up to reveal crystal-clear dashboard
    const rawGlare = useTransform(scrollYProgress, [0, 0.7, 1], [0.55, 0.2, 0]);
    const glareOpacity = useSpring(rawGlare, { stiffness: 90, damping: 22 });

    // Ground Shadow Dynamics
    const shadowScale = useTransform(scrollYProgress, [0, 1], [0.75, 1]);
    const shadowOpacity = useTransform(scrollYProgress, [0, 1], [0.2, 0.55]);

    return (
        <section ref={sectionRef} className={styles.poweredTrading}>
            {/* Ambient Lighting */}
            <div className={styles.glowCenter} />

            <div className="container-md">
                <div className={styles.wrapper}>
                    {/* ── Section Header ── */}
                    <motion.div
                        className={styles.header}
                        variants={headerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }}
                    >
                        <h2 className={styles.title}>
                            24/7 AI-Powered Trading Across
                            <span className={styles.breakLine}>Global Markets</span>
                        </h2>
                        <p className={styles.subtitle}>
                            FIFO Markets AI engine continuously analyzes forex and crypto markets using machine
                            learning, predictive analytics, and real-time market intelligence.
                        </p>
                    </motion.div>

                    {/* ── 3D Scroll-driven Laptop Flip Open Stage ── */}
                    <div className={styles.laptopStage}>
                        <motion.div
                            className={styles.laptopContainer}
                            style={
                                shouldReduceMotion
                                    ? {}
                                    : {
                                          rotateX,
                                          scale,
                                          y,
                                      }
                            }
                        >
                            <div className={styles.laptopImageWrapper}>
                                <img
                                    src={LaptopAnimation}
                                    alt="FIFO Markets AI-Powered Trading Dashboard"
                                    loading="eager"
                                />
                                {/* Dynamic Glass Glare Overlay */}
                                {!shouldReduceMotion && (
                                    <motion.div
                                        className={styles.screenGlareOverlay}
                                        style={{ opacity: glareOpacity }}
                                    />
                                )}
                            </div>

                            {/* 3D Ground Drop Shadow */}
                            <motion.div
                                className={styles.laptopShadow}
                                style={
                                    shouldReduceMotion
                                        ? {}
                                        : {
                                              scaleX: shadowScale,
                                              opacity: shadowOpacity,
                                          }
                                }
                            />
                        </motion.div>
                    </div>

                    {/* ── Bottom Features Bar ── */}
                    <motion.div
                        className={styles.featuresBar}
                        variants={featuresVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                    >
                        {/* Title Column */}
                        <div className={styles.featuresTitleCol}>
                            <h4>Features</h4>
                        </div>

                        <div className={styles.divider} />

                        {/* Column 1 */}
                        <div className={styles.featuresCol}>
                            <div className={styles.featureItem}>
                                <div className={styles.featureIcon}>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                        <rect x="3" y="11" width="18" height="10" rx="3" />
                                        <circle cx="9" cy="16" r="1.5" />
                                        <circle cx="15" cy="16" r="1.5" />
                                        <path d="M12 2v4" />
                                        <path d="M8 2h8" />
                                    </svg>
                                </div>
                                <span>AI-powered trade execution</span>
                            </div>
                            <div className={styles.featureItem}>
                                <div className={styles.featureIcon}>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" />
                                    </svg>
                                </div>
                                <span>Multi-market automation</span>
                            </div>
                        </div>

                        <div className={styles.divider} />

                        {/* Column 2 */}
                        <div className={styles.featuresCol}>
                            <div className={styles.featureItem}>
                                <div className={styles.featureIcon}>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M3 3v18h18" />
                                        <path d="M7 16l5-5 4 4 6-7" />
                                        <circle cx="12" cy="11" r="1" />
                                        <circle cx="22" cy="8" r="1" />
                                    </svg>
                                </div>
                                <span>Predictive analytics</span>
                            </div>
                            <div className={styles.featureItem}>
                                <div className={styles.featureIcon}>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                        <path d="M9 12l2 2 4-4" />
                                    </svg>
                                </div>
                                <span>Risk management systems</span>
                            </div>
                        </div>

                        <div className={styles.divider} />

                        {/* Column 3 */}
                        <div className={styles.featuresCol}>
                            <div className={styles.featureItem}>
                                <div className={styles.featureIcon}>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                        <circle cx="12" cy="12" r="10" />
                                        <polyline points="12 6 12 12 16 14" />
                                    </svg>
                                </div>
                                <span>Real-time AI monitoring</span>
                            </div>
                            <div className={styles.featureItem}>
                                <div className={styles.featureIcon}>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                        <rect x="2" y="3" width="20" height="14" rx="2" />
                                        <line x1="8" y1="21" x2="16" y2="21" />
                                        <line x1="12" y1="17" x2="12" y2="21" />
                                        <polyline points="7 9 12 13 17 9" />
                                    </svg>
                                </div>
                                <span>Institutional-grade infrastructure</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
