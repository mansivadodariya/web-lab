'use client';

import React from 'react';
import { motion } from 'framer-motion';
import styles from './accountTypeBanner.module.scss';
import Button from '@/components/button';

const ExecutionVector = '/assets/images/execution-coin.png';

const fadeUpVariants = {
    hidden: { opacity: 0, y: 35, filter: 'blur(8px)' },
    visible: {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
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

const STATS = [
    { value: '0.0', accent: 'PIPS', label: 'Razor-thin raw spreads' },
    { value: '1:1000', accent: 'MAX', label: 'Flexible leverage options' },
    { value: '< 12', accent: 'MS', label: 'Ultra-low execution latency' },
    { value: '0.00', accent: '%', label: 'Deposit & withdrawal fee' },
];

export default function AccountTypeBanner() {
    const scrollToPlans = () => {
        const el = document.getElementById('account-plans');
        if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section className={styles.accountTypeBanner}>
            <div className={styles.ambientGlowLeft} />
            <div className={styles.ambientGlowRight} />

            <div className={styles.container}>
                <div className={styles.contentAlignment}>
                    {/* Left Text Column */}
                    <motion.div
                        className={styles.leftrightAlignment}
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
                            <span>Institutional Pricing • Universal Liquidity</span>
                        </motion.div>

                        {/* Main Headline */}
                        <motion.h1 variants={fadeUpVariants}>
                            One standard of <br />
                            execution, <span className={styles.highlight}>three</span> <br />
                            ways to trade it.
                        </motion.h1>

                        {/* Subtitle */}
                        <motion.p variants={fadeUpVariants}>
                            Every FIFO Markets account runs on the same institutional-grade infrastructure and gives access to 
                            all six global asset markets. The difference is in the pricing model — choose the one that 
                            perfectly matches your strategy and trading volume.
                        </motion.p>

                        {/* CTA Buttons */}
                        <motion.div className={styles.btnRow} variants={fadeUpVariants}>
                            <Button text="Explore Account Plans" onClick={scrollToPlans} />
                            <Button
                                text="Open Live Account"
                                white
                                onClick={() => window.open('https://portal.yumeprime.com/signup?wallet_id=YPF0051', '_blank')}
                            />
                        </motion.div>
                    </motion.div>

                    {/* Right 3D Vector Column with Framer Motion Infinite Float */}
                    <motion.div
                        className={styles.imgCol}
                        variants={imageEntranceVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        {/* Radial Ambient Backdrop Glow */}
                        <div className={styles.ambientBackdrop} />

                        {/* Floating 3D Main Vector */}
                        <motion.div
                            className={styles.imgWrapper}
                            animate={{
                                y: [0, -18, 0],
                                rotate: [0, 1.4, -1.4, 0],
                            }}
                            transition={{
                                duration: 6,
                                repeat: Infinity,
                                ease: 'easeInOut',
                            }}
                        >
                            <img
                                src={ExecutionVector}
                                alt="FIFO Markets 3D Execution Vector"
                                className={styles.vector3dImg}
                            />
                        </motion.div>

                        {/* Floating Badge 1: Top Left (Pro ECN Raw Spread) */}
                        <motion.div
                            className={`${styles.floatingCard} ${styles.cardTopLeft}`}
                            animate={{
                                y: [0, -12, 0],
                                x: [0, 6, 0],
                                rotate: [-1, 1.5, -1],
                            }}
                            transition={{
                                duration: 5.4,
                                repeat: Infinity,
                                ease: 'easeInOut',
                            }}
                        >
                            <div className={styles.cardIcon}>💎</div>
                            <div className={styles.cardContent}>
                                <span className={styles.cardTitle}>ECN Pricing</span>
                                <div className={styles.cardValue}>
                                    0.0 Pips <span className={styles.liveTag}>RAW</span>
                                </div>
                            </div>
                        </motion.div>

                        {/* Floating Badge 2: Bottom Right (Ultra-low Latency) */}
                        <motion.div
                            className={`${styles.floatingCard} ${styles.cardBottomRight}`}
                            animate={{
                                y: [0, 14, 0],
                                x: [0, -5, 0],
                                rotate: [1, -1.5, 1],
                            }}
                            transition={{
                                duration: 6.2,
                                repeat: Infinity,
                                ease: 'easeInOut',
                                delay: 0.3,
                            }}
                        >
                            <div className={`${styles.cardIcon} ${styles.speed}`}>⚡</div>
                            <div className={styles.cardContent}>
                                <span className={styles.cardTitle}>Execution Speed</span>
                                <div className={styles.cardValue}>
                                    &lt; 9.4ms <span className={styles.up}>NY4</span>
                                </div>
                            </div>
                        </motion.div>

                        {/* Floating Badge 3: Bottom Left (Liquidity Hub) */}
                        <motion.div
                            className={`${styles.floatingCard} ${styles.cardBottomLeft}`}
                            animate={{
                                y: [0, -10, 0],
                                rotate: [0.8, -0.8, 0.8],
                            }}
                            transition={{
                                duration: 5.8,
                                repeat: Infinity,
                                ease: 'easeInOut',
                                delay: 0.6,
                            }}
                        >
                            <span className={styles.livePulse} />
                            <span className={styles.activityText}>Tier-1 Multi-Asset Liquidity</span>
                        </motion.div>
                    </motion.div>
                </div>

                {/* Bottom Stats Strip */}
                <motion.div
                    className={styles.statsStrip}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.3 }}
                >
                    {STATS.map((stat, idx) => (
                        <div key={idx} className={styles.statItem}>
                            <div className={styles.statValue}>
                                {stat.value}
                                <span className={styles.statAccent}>{stat.accent}</span>
                            </div>
                            <div className={styles.statLabel}>{stat.label}</div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
