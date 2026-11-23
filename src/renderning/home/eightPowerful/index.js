'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import styles from './eightPowerful.module.scss';

// ── Custom SVG Icons Matching Design Spec ────────────────────────────
const DirectIncomeIcon = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="5" width="20" height="11" rx="2" />
        <circle cx="12" cy="10.5" r="2.5" />
        <path d="M12 16v4" />
        <path d="M9.5 18l2.5 2.5 2.5-2.5" />
    </svg>
);

const ResidualIncomeIcon = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="5" />
        <path d="M12 9.5v5" />
        <path d="M10.5 10.5h2.5a1 1 0 0 1 0 1.5h-2a1 1 0 0 0 0 1.5h2.5" />
        <path d="M5 12a7 7 0 0 1 12.8-3.8" />
        <path d="M18 4.5v4h-4" />
        <path d="M19 12a7 7 0 0 1-12.8 3.8" />
        <path d="M6 19.5v-4h4" />
    </svg>
);

const RewardIncomeIcon = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="4" width="14" height="9" rx="2" />
        <circle cx="12" cy="8.5" r="1.5" />
        <path d="M2 14c2-1 4-1 6 0l4 2.5c2 1 4 0 5-1l4-3" />
        <path d="M2 18.5c2-1 4-1 6 0l4 2.5c2 1 4 0 5-1" />
    </svg>
);

const GlobalPoolIcon = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9.5" />
        <path d="M12 2.5a14 14 0 0 0 0 19 14 14 0 0 0 0-19" />
        <path d="M2.5 12h19" />
        <path d="M4.5 7h15" />
        <path d="M4.5 17h15" />
    </svg>
);

const BoosterIncomeIcon = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
        <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
        <circle cx="15.5" cy="8.5" r="1.5" />
    </svg>
);

const SalaryIncomeIcon = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="13" rx="2" />
        <path d="m22 8-10 6L2 8" />
        <path d="M6 10V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v5" />
        <circle cx="12" cy="14" r="1.5" />
    </svg>
);

const LicensePoolIcon = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2.5" y="4" width="19" height="16" rx="2.5" />
        <circle cx="7.5" cy="10" r="2" />
        <path d="M5.5 15.5c0-1.1 1-2 2-2s2 .9 2 2" />
        <path d="M13 8.5h5.5" />
        <path d="M13 12h5.5" />
        <path d="M13 15.5h3.5" />
    </svg>
);

const TradeFundPoolIcon = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 12c0 3.3-2.5 6-5.5 6H8.5c-3 0-5.5-2.7-5.5-6 0-3.3 2.5-6 5.5-6h5c3 0 5.5 2.7 5.5 6z" />
        <circle cx="7" cy="11" r="1" />
        <path d="M11 5V3h3v2" />
        <path d="M6.5 18v2.5" />
        <path d="M14.5 18v2.5" />
        <path d="M19 10.5h2a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1h-2" />
    </svg>
);

// ── Left 4 Earning Streams ───────────────────────────────────────────
const leftEarnings = [
    {
        id: 'direct',
        label: 'Direct Income',
        Icon: DirectIncomeIcon,
        path: 'M 100 150 L 40 150 L 40 30 L 0 30',
    },
    {
        id: 'residual',
        label: 'Residual Income',
        Icon: ResidualIncomeIcon,
        path: 'M 100 150 L 40 150 L 40 110 L 0 110',
    },
    {
        id: 'reward',
        label: 'Reward Income',
        Icon: RewardIncomeIcon,
        path: 'M 100 150 L 40 150 L 40 190 L 0 190',
    },
    {
        id: 'globalPool',
        label: 'Global Pool Income',
        Icon: GlobalPoolIcon,
        path: 'M 100 150 L 40 150 L 40 270 L 0 270',
    },
];

// ── Right 4 Earning Streams ──────────────────────────────────────────
const rightEarnings = [
    {
        id: 'booster',
        label: 'Booster Income',
        Icon: BoosterIncomeIcon,
        path: 'M 0 150 L 60 150 L 60 30 L 100 30',
    },
    {
        id: 'salary',
        label: 'Salary Income',
        Icon: SalaryIncomeIcon,
        path: 'M 0 150 L 60 150 L 60 110 L 100 110',
    },
    {
        id: 'license',
        label: 'License Pool',
        Icon: LicensePoolIcon,
        path: 'M 0 150 L 60 150 L 60 190 L 100 190',
    },
    {
        id: 'tradeFund',
        label: 'Trade Fund Pool',
        Icon: TradeFundPoolIcon,
        path: 'M 0 150 L 60 150 L 60 270 L 100 270',
    },
];

export default function EightPowerful() {
    const [hoveredCard, setHoveredCard] = useState(null);

    // Active path search
    const activeLeft = leftEarnings.find((item) => item.id === hoveredCard);
    const activeRight = rightEarnings.find((item) => item.id === hoveredCard);

    return (
        <section className={styles.eightPowerful}>
            {/* Ambient Lighting */}
            <div className={styles.ambientGlowCenter} />
            <div className={styles.ambientGlowSideLeft} />
            <div className={styles.ambientGlowSideRight} />

            <div className={styles.container}>
                {/* Section Header */}
                <motion.div
                    className={styles.header}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                >
                    <h2 className={styles.title}>Eight Powerful Ways To Earn</h2>
                    <p className={styles.subtitle}>
                        Unlike traditional platforms, FIFO Markets creates multiple earning channels
                        operating simultaneously within one ecosystem.
                    </p>
                </motion.div>

                {/* Desktop Hub-and-Spoke Tree Diagram */}
                <div className={styles.diagramWrapper}>
                    {/* Left Column (4 Cards) */}
                    <div className={styles.cardsColumn}>
                        {leftEarnings.map((item, idx) => {
                            const { Icon, id, label } = item;
                            const isHovered = hoveredCard === id;
                            return (
                                <motion.div
                                    key={id}
                                    className={`${styles.card} ${isHovered ? styles.cardActive : ''}`}
                                    initial={{ opacity: 0, x: -35 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    transition={{
                                        duration: 0.55,
                                        delay: idx * 0.09,
                                        ease: [0.16, 1, 0.3, 1],
                                    }}
                                    onMouseEnter={() => setHoveredCard(id)}
                                    onMouseLeave={() => setHoveredCard(null)}
                                >
                                    <div className={styles.iconBox}>
                                        <Icon />
                                    </div>
                                    <span className={styles.cardLabel}>{label}</span>
                                </motion.div>
                            );
                        })}
                    </div>

                    {/* Center Hub & SVG Orthogonal Connectors */}
                    <div className={styles.centerHub}>
                        {/* Left Connector SVG */}
                        <svg
                            className={styles.connectorSvg}
                            viewBox="0 0 100 300"
                            preserveAspectRatio="none"
                        >
                            {/* Base Circuit Lines */}
                            <motion.path
                                d="M 100 150 L 40 150 M 40 30 L 40 270 M 0 30 L 40 30 M 0 110 L 40 110 M 0 190 L 40 190 M 0 270 L 40 270"
                                stroke="rgba(255, 255, 255, 0.42)"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="miter"
                                vectorEffect="non-scaling-stroke"
                                fill="none"
                                initial={{ pathLength: 0, opacity: 0 }}
                                whileInView={{ pathLength: 1, opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 1.1, ease: 'easeInOut' }}
                            />

                            {/* Active Hover Highlight Path */}
                            {activeLeft && (
                                <path
                                    d={activeLeft.path}
                                    stroke="#3b82f6"
                                    strokeWidth="2.2"
                                    strokeLinecap="round"
                                    strokeLinejoin="miter"
                                    vectorEffect="non-scaling-stroke"
                                    fill="none"
                                    filter="drop-shadow(0 0 6px #3b82f6)"
                                />
                            )}

                            {/* Continuous Subtle Energy Pulse */}
                            <motion.path
                                d="M 100 150 L 40 150 M 40 30 L 40 270 M 0 30 L 40 30 M 0 110 L 40 110 M 0 190 L 40 190 M 0 270 L 40 270"
                                stroke="#3b82f6"
                                strokeWidth="1.6"
                                strokeLinecap="round"
                                strokeLinejoin="miter"
                                strokeDasharray="18 160"
                                animate={{ strokeDashoffset: [178, 0] }}
                                transition={{ repeat: Infinity, duration: 4, ease: 'linear' }}
                                vectorEffect="non-scaling-stroke"
                                fill="none"
                                opacity={0.65}
                            />
                        </svg>

                        {/* Central Hub Core */}
                        <motion.div
                            className={styles.hubCore}
                            initial={{ opacity: 0, scale: 0.85 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <span className={styles.hubTitle}>FIFO Markets</span>
                        </motion.div>

                        {/* Right Connector SVG */}
                        <svg
                            className={styles.connectorSvg}
                            viewBox="0 0 100 300"
                            preserveAspectRatio="none"
                        >
                            {/* Base Circuit Lines */}
                            <motion.path
                                d="M 0 150 L 60 150 M 60 30 L 60 270 M 60 30 L 100 30 M 60 110 L 100 110 M 60 190 L 100 190 M 60 270 L 100 270"
                                stroke="rgba(255, 255, 255, 0.42)"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="miter"
                                vectorEffect="non-scaling-stroke"
                                fill="none"
                                initial={{ pathLength: 0, opacity: 0 }}
                                whileInView={{ pathLength: 1, opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 1.1, ease: 'easeInOut' }}
                            />

                            {/* Active Hover Highlight Path */}
                            {activeRight && (
                                <path
                                    d={activeRight.path}
                                    stroke="#3b82f6"
                                    strokeWidth="2.2"
                                    strokeLinecap="round"
                                    strokeLinejoin="miter"
                                    vectorEffect="non-scaling-stroke"
                                    fill="none"
                                    filter="drop-shadow(0 0 6px #3b82f6)"
                                />
                            )}

                            {/* Continuous Subtle Energy Pulse */}
                            <motion.path
                                d="M 0 150 L 60 150 M 60 30 L 60 270 M 60 30 L 100 30 M 60 110 L 100 110 M 60 190 L 100 190 M 60 270 L 100 270"
                                stroke="#3b82f6"
                                strokeWidth="1.6"
                                strokeLinecap="round"
                                strokeLinejoin="miter"
                                strokeDasharray="18 160"
                                animate={{ strokeDashoffset: [0, 178] }}
                                transition={{ repeat: Infinity, duration: 4, ease: 'linear' }}
                                vectorEffect="non-scaling-stroke"
                                fill="none"
                                opacity={0.65}
                            />
                        </svg>
                    </div>

                    {/* Right Column (4 Cards) */}
                    <div className={styles.cardsColumn}>
                        {rightEarnings.map((item, idx) => {
                            const { Icon, id, label } = item;
                            const isHovered = hoveredCard === id;
                            return (
                                <motion.div
                                    key={id}
                                    className={`${styles.card} ${isHovered ? styles.cardActive : ''}`}
                                    initial={{ opacity: 0, x: 35 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    transition={{
                                        duration: 0.55,
                                        delay: idx * 0.09,
                                        ease: [0.16, 1, 0.3, 1],
                                    }}
                                    onMouseEnter={() => setHoveredCard(id)}
                                    onMouseLeave={() => setHoveredCard(null)}
                                >
                                    <div className={styles.iconBox}>
                                        <Icon />
                                    </div>
                                    <span className={styles.cardLabel}>{label}</span>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>

                {/* Responsive Mobile Layout (<= 768px) */}
                <div className={styles.mobileView}>
                    <motion.div
                        className={styles.mobileHubBadge}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <span className={styles.hubDot} />
                        <span className={styles.mobileHubTitle}>FIFO Markets Ecosystem</span>
                    </motion.div>

                    <div className={styles.mobileCardsGrid}>
                        {[...leftEarnings, ...rightEarnings].map((item, idx) => {
                            const { Icon, id, label } = item;
                            return (
                                <motion.div
                                    key={`mobile-${id}`}
                                    className={styles.card}
                                    initial={{ opacity: 0, y: 16 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.45, delay: idx * 0.06 }}
                                >
                                    <div className={styles.iconBox}>
                                        <Icon />
                                    </div>
                                    <span className={styles.cardLabel}>{label}</span>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
