'use client';

import React from 'react';
import { motion } from 'framer-motion';
import styles from './companyHero.module.scss';
import Button from '@/components/button';

const HeroPhoenix3D = '/assets/images/company/hero-phoenix-3d-transparent.png';

const fadeUpVariants = {
    hidden: { opacity: 0, y: 32 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
    },
};

const imageEntranceVariants = {
    hidden: { opacity: 0, scale: 0.88, y: 30 },
    visible: {
        opacity: 1,
        scale: 1,
        y: 0,
        transition: { duration: 0.95, delay: 0.2, ease: [0.16, 1, 0.3, 1] },
    },
};

export default function CompanyHero() {
    return (
        <section className={styles.companyHero}>
            {/* Ambient Background Glows */}
            <div className={styles.glowCenter} />
            <div className={styles.glowRight} />
            <div className={styles.gridOverlay} />

            <div className="container-xl">
                <div className={styles.contentAlignment}>
                    {/* Left Column: Text Content */}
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
                        {/* Live Status Badge */}
                        <motion.div className={styles.badge} variants={fadeUpVariants}>
                            <span className={styles.badgeDot} />
                            <span>About FIFO Markets &bull; Institutional Brokerage</span>
                        </motion.div>

                        {/* Bold Headline */}
                        <motion.h1 variants={fadeUpVariants}>
                            Your dream, <br />
                            executed with <br />
                            <span className={styles.highlight}>prime precision.</span>
                        </motion.h1>

                        {/* Subtext */}
                        <motion.p variants={fadeUpVariants}>
                            FIFO Markets exists to close the distance between a trader’s vision and its flawless execution,
                            empowering users worldwide with razor-thin spreads, institutional liquidity, and lightning-fast execution.
                        </motion.p>

                        {/* CTA Buttons */}
                        <motion.div className={styles.buttonAlignment} variants={fadeUpVariants}>
                            <a href='https://client.fifomarkets.com/login' target='_blank'>
                                <Button text="Open Live Account" />
                            </a>
                            <a href='https://client.fifomarkets.com/login' target='_blank'>
                                <Button text="Login" white />
                            </a>
                        </motion.div>

                        {/* Live Stats Row with Vertical Dividers */}
                        <motion.div className={styles.statsRow} variants={fadeUpVariants}>
                            <div className={styles.statItem}>
                                <div className={styles.statValue}>
                                    6 <span className={styles.statUnit}>Markets</span>
                                </div>
                                <span className={styles.statLabel}>Multi-Asset Range</span>
                            </div>

                            <div className={styles.statDivider} />

                            <div className={styles.statItem}>
                                <div className={styles.statValue}>
                                    &lt; 20<span className={styles.statUnit}>ms</span>
                                </div>
                                <span className={styles.statLabel}>Execution Speed</span>
                            </div>

                            <div className={styles.statDivider} />

                            <div className={styles.statItem}>
                                <div className={styles.statValue}>
                                    0.0 <span className={styles.statUnit}>pips</span>
                                </div>
                                <span className={styles.statLabel}>Raw Spreads</span>
                            </div>

                            <div className={styles.statDivider} />

                            <div className={styles.statItem}>
                                <div className={styles.statValue}>
                                    100<span className={styles.statUnit}>%</span>
                                </div>
                                <span className={styles.statLabel}>Segregated Funds</span>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Right Column: 3D Vector Visual & Floating Badges */}
                    <motion.div
                        className={styles.imgCol}
                        variants={imageEntranceVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        {/* Radial Ambient Backdrop Glow */}
                        <div className={styles.ambientBackdrop} />

                        {/* Floating 3D Vector Phoenix Asset */}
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
                                src={HeroPhoenix3D}
                                alt="FIFO Markets 3D Cyber Origami Phoenix Vector"
                                className={styles.hero3dImg}
                            />
                        </motion.div>

                        {/* Floating Micro-Card 1: Client Fund Protection */}
                        <motion.div
                            className={`${styles.floatingCard} ${styles.cardTopLeft}`}
                            animate={{
                                y: [0, -12, 0],
                                x: [0, 4, 0],
                                rotate: [-1, 1.2, -1],
                            }}
                            transition={{
                                duration: 5.4,
                                repeat: Infinity,
                                ease: 'easeInOut',
                            }}
                        >
                            <div className={styles.shieldIcon}>
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                    <path d="m9 12 2 2 4-4" />
                                </svg>
                            </div>
                            <div className={styles.cardContent}>
                                <span className={styles.cardTitle}>Tier-1 Security</span>
                                <div className={styles.cardValue}>Segregated Funds</div>
                            </div>
                        </motion.div>

                        {/* Floating Micro-Card 2: Instant Execution */}
                        <motion.div
                            className={`${styles.floatingCard} ${styles.cardBottomRight}`}
                            animate={{
                                y: [0, 14, 0],
                                x: [0, -5, 0],
                                rotate: [1, -1.2, 1],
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

                        {/* Floating Micro-Card 3: Multi-Platform Sync */}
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
                            <span className={styles.activityText}>MT5 &amp; WebTrader Synced</span>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
