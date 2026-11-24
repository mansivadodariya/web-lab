'use client';
import React from 'react';
import { motion } from 'framer-motion';
import styles from './herobanner.module.scss';
import Button from '@/components/button';

const VideoHero = '/assets/video/hero.mp4';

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

const overlayVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { duration: 1.2, ease: 'easeOut' },
    },
};

const videoVariants = {
    hidden: { opacity: 0, scale: 1.06 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: { duration: 1.4, ease: 'easeOut' },
    },
};

// ─────────────────────────────────────────────────────────
export default function HeroBanner() {
    return (
        <div className={styles.herobanner}>

            {/* Video — zoom-in reveal */}
            <motion.video
                src={VideoHero}
                autoPlay
                loop
                muted
                playsInline
                variants={videoVariants}
                initial="hidden"
                animate="visible"
            />

            {/* Overlay — fade in */}
            <motion.div
                className={styles.overlay}
                variants={overlayVariants}
                initial="hidden"
                animate="visible"
            />

            {/* Content — staggered children */}
            <div className={styles.contentAlignment}>
                <motion.div
                    className={styles.content}
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    {/* Headline */}
                    <motion.h1
                        className={styles.headline}
                        variants={fadeUpVariants}
                    >
                        Your dream,<br />
                        executed with<br />
                        <span className={styles.highlight}>prime precision.</span>
                    </motion.h1>

                    {/* Subtext */}
                    <motion.p
                        className={styles.subtext}
                        variants={fadeUpVariants}
                    >
                        Trade forex, stocks, commodities with<br />
                        industry-leading spreads and lightning-fast execution.
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        className={styles.btnAlignment}
                        variants={fadeUpVariants}
                    >
                        <a href='https://client.fifomarkets.com/login' target='_blank'>

                            <Button text="Open Live Account" />
                        </a>
                        <a href='https://client.fifomarkets.com/login' target='_blank'>
                            <Button text="Login" white />
                        </a>
                    </motion.div>

                    {/* Stats Row — each stat animates individually */}
                    <motion.div
                        className={styles.statsRow}
                        variants={fadeUpVariants}
                    >
                        {STATS.map((stat, i) => (
                            <React.Fragment key={stat.label}>
                                <motion.div
                                    className={styles.statItem}
                                    variants={statItemVariants}
                                    custom={i}
                                    initial="hidden"
                                    animate="visible"
                                >
                                    <span className={styles.statValue}>{stat.value}</span>
                                    <span className={styles.statLabel}>{stat.label}</span>
                                </motion.div>
                                {i < STATS.length - 1 && <div className={styles.statDivider} />}
                            </React.Fragment>
                        ))}
                    </motion.div>

                </motion.div>
            </div>
        </div>
    );
}
