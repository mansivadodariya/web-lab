'use client';

import React from 'react';
import { motion } from 'framer-motion';
import styles from './forexBanner.module.scss';
import Button from '@/components/button';

const Forex3D = '/assets/images/forex_3d_transparent.png';

const fadeUpVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
};

const imageEntranceVariants = {
    hidden: { opacity: 0, scale: 0.88, y: 30 },
    visible: {
        opacity: 1,
        scale: 1,
        y: 0,
        transition: { duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] },
    },
};

export default function ForexBanner() {
    return (
        <section className={styles.forexsection}>
            {/* Ambient Background Glows */}
            <div className={styles.glowCenter} />
            <div className={styles.glowRight} />

            <div className={styles.contentAlignment}>
                {/* Left Text Content */}
                <motion.div
                    className={styles.textContent}
                    initial="hidden"
                    animate="visible"
                    variants={{
                        visible: {
                            transition: {
                                staggerChildren: 0.12,
                            },
                        },
                    }}
                >
                    {/* Live Badge */}
                    <motion.div className={styles.badge} variants={fadeUpVariants}>
                        <span className={styles.badgeDot} />
                        <span>FX &amp; CFD LIQUIDITY HUB</span>
                    </motion.div>

                    {/* Headline */}
                    <motion.h1 variants={fadeUpVariants}>
                        Your Trusted Partner <br />
                        <span className={styles.highlight}>in Forex Trading.</span>
                    </motion.h1>

                    {/* Subtext */}
                    <motion.p variants={fadeUpVariants}>
                        Open a forex trading account with us to trade global currencies easily and safely.
                        Enjoy tight spreads, smart trading tools, and full security, all in one place.
                    </motion.p>

                    {/* Action Buttons */}
                    <motion.div className={styles.buttonAlignment} variants={fadeUpVariants}>
                        <a href='https://client.fifomarkets.com/login' target='_blank'>

                            <Button text="Start Trading" />
                        </a>
                        <a href='https://client.fifomarkets.com/login' target='_blank'>

                            <Button text="Login" white />
                        </a>
                    </motion.div>

                    {/* Live Stats Row */}
                    <motion.div className={styles.statsRow} variants={fadeUpVariants}>
                        <div className={styles.statItem}>
                            <div className={styles.statValue}>
                                0.0 <span className={styles.statUnit}>pips</span>
                            </div>
                            <span className={styles.statLabel}>Raw Spreads</span>
                        </div>

                        <div className={styles.statDivider} />

                        <div className={styles.statItem}>
                            <div className={styles.statValue}>1:500</div>
                            <span className={styles.statLabel}>Max Leverage</span>
                        </div>

                        <div className={styles.statDivider} />

                        <div className={styles.statItem}>
                            <div className={styles.statValue}>
                                &lt; 15<span className={styles.statUnit}>ms</span>
                            </div>
                            <span className={styles.statLabel}>Execution Speed</span>
                        </div>
                    </motion.div>
                </motion.div>

                {/* Right 3D Visual with Framer Motion Infinite Float */}
                <motion.div
                    className={styles.imgCol}
                    variants={imageEntranceVariants}
                    initial="hidden"
                    animate="visible"
                >
                    {/* Radial Ambient Backdrop Glow */}
                    <div className={styles.ambientBackdrop} />

                    {/* Floating 3D Main Image with Framer Motion Infinite Physics */}
                    <motion.div
                        className={styles.imgWrapper}
                        animate={{
                            y: [0, -18, 0],
                            rotate: [0, 1.2, -1.2, 0],
                        }}
                        transition={{
                            duration: 6,
                            repeat: Infinity,
                            ease: 'easeInOut',
                        }}
                    >
                        <img
                            src={Forex3D}
                            alt="Forex 3D Modern Trading"
                            className={styles.forex3dImg}
                        />
                    </motion.div>

                    {/* Card 1: EUR/USD Live Rate (Infinite Floating Badge) */}
                    <motion.div
                        className={`${styles.floatingCard} ${styles.cardTopLeft}`}
                        animate={{
                            y: [0, -14, 0],
                            x: [0, 5, 0],
                            rotate: [-1, 1.5, -1],
                        }}
                        transition={{
                            duration: 5.2,
                            repeat: Infinity,
                            ease: 'easeInOut',
                        }}
                    >
                        <div className={styles.flagIcon}>📈</div>
                        <div className={styles.cardContent}>
                            <span className={styles.cardTitle}>EUR / USD</span>
                            <div className={styles.cardValue}>
                                1.0942 <span className={styles.up}>+0.84%</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Card 2: Ultra Low Spread (Infinite Floating Badge) */}
                    <motion.div
                        className={`${styles.floatingCard} ${styles.cardBottomRight}`}
                        animate={{
                            y: [0, 15, 0],
                            x: [0, -6, 0],
                            rotate: [1, -1.5, 1],
                        }}
                        transition={{
                            duration: 6.2,
                            repeat: Infinity,
                            ease: 'easeInOut',
                            delay: 0.3,
                        }}
                    >
                        <div className={styles.speedIcon}>⚡</div>
                        <div className={styles.cardContent}>
                            <span className={styles.cardTitle}>Instant Execution</span>
                            <div className={styles.cardValue}>
                                0.0 Pips <span className={styles.liveTag}>LIVE</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Card 3: 50+ Pairs Active (Infinite Floating Badge) */}
                    <motion.div
                        className={`${styles.floatingCard} ${styles.cardBottomLeft}`}
                        animate={{
                            y: [0, -10, 0],
                            scale: [1, 1.03, 1],
                        }}
                        transition={{
                            duration: 4.8,
                            repeat: Infinity,
                            ease: 'easeInOut',
                            delay: 0.6,
                        }}
                    >
                        <span className={styles.livePulse} />
                        <span className={styles.activityText}>60+ FX Pairs Active</span>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
