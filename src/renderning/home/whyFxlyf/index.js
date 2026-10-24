'use client';
import React from 'react';
import { motion } from 'framer-motion';
import styles from './whyFxlyf.module.scss';

const FEATURES = [
    {
        id: 'low-spreads',
        title: 'Low Spreads',
        description:
            'Trade with tight, competitive spreads across major Forex pairs, indices, commodities, and crypto—designed to reduce trading costs and improve efficiency.',
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="3" y="7" width="13" height="13" rx="3" fill="rgba(255, 255, 255, 0.12)" stroke="rgba(255, 255, 255, 0.3)" strokeWidth="1.2" />
                <rect x="7" y="3" width="13" height="13" rx="3" fill="rgba(59, 130, 246, 0.18)" stroke="#3b82f6" strokeWidth="1.2" />
                <path d="M14 10L19 15M19 15V11M19 15H15" stroke="#3b82f6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        ),
        stat: 'From 0.0 Pips',
    },
    {
        id: 'fast-execution',
        title: 'Fast Execution',
        description:
            'Experience low-latency order execution powered by institutional-grade infrastructure, helping minimize slippage in fast-moving markets.',
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="3" y="7" width="13" height="13" rx="3" fill="rgba(255, 255, 255, 0.12)" stroke="rgba(255, 255, 255, 0.3)" strokeWidth="1.2" />
                <rect x="7" y="3" width="13" height="13" rx="3" fill="rgba(59, 130, 246, 0.18)" stroke="#3b82f6" strokeWidth="1.2" />
                <path d="M13 8L10 13H15L12 18" stroke="#3b82f6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        ),
        stat: '< 20ms Execution',
    },
    {
        id: 'global-access',
        title: 'Global Access',
        description:
            'Access a wide range of global financial markets from a single platform, with deep liquidity and reliable pricing.',
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="3" y="7" width="13" height="13" rx="3" fill="rgba(255, 255, 255, 0.12)" stroke="rgba(255, 255, 255, 0.3)" strokeWidth="1.2" />
                <rect x="7" y="3" width="13" height="13" rx="3" fill="rgba(59, 130, 246, 0.18)" stroke="#3b82f6" strokeWidth="1.2" />
                <circle cx="13.5" cy="9.5" r="3.5" stroke="#3b82f6" strokeWidth="1.3" />
                <path d="M10 9.5C10 11.5 13.5 13 13.5 13C13.5 13 17 11.5 17 9.5" stroke="#3b82f6" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
        ),
        stat: '1,000+ Assets',
    },
    {
        id: 'support-24-7',
        title: '24/7 Support',
        description:
            'Our dedicated support team is available 24 hours a day, 7 days a week, ensuring help is always within reach when you need it.',
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="3" y="7" width="13" height="13" rx="3" fill="rgba(255, 255, 255, 0.12)" stroke="rgba(255, 255, 255, 0.3)" strokeWidth="1.2" />
                <rect x="7" y="3" width="13" height="13" rx="3" fill="rgba(59, 130, 246, 0.18)" stroke="#3b82f6" strokeWidth="1.2" />
                <path d="M11 10.5C11 9.5 12 8.5 13.5 8.5C15 8.5 16 9.5 16 10.5C16 11.8 13.5 12.2 13.5 13.2" stroke="#3b82f6" strokeWidth="1.4" strokeLinecap="round" />
                <circle cx="13.5" cy="15" r="0.8" fill="#3b82f6" />
            </svg>
        ),
        stat: '24/7 Dedicated',
    },
];

// ── 3D Header Animations ─────────────────────────────────
const headerContainerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.14,
        },
    },
};

const badgeVariants = {
    hidden: {
        opacity: 0,
        y: 25,
        rotateX: 35,
        scale: 0.88,
        transition: { duration: 0.3 },
    },
    visible: {
        opacity: 1,
        y: 0,
        rotateX: 0,
        scale: 1,
        transition: {
            duration: 0.7,
            ease: [0.16, 1, 0.3, 1],
        },
    },
};

const titleVariants = {
    hidden: {
        opacity: 0,
        y: 40,
        rotateX: 45,
        transition: { duration: 0.3 },
    },
    visible: {
        opacity: 1,
        y: 0,
        rotateX: 0,
        transition: {
            duration: 0.8,
            ease: [0.16, 1, 0.3, 1],
        },
    },
};

const subtitleVariants = {
    hidden: {
        opacity: 0,
        y: 30,
        rotateX: 30,
        transition: { duration: 0.3 },
    },
    visible: {
        opacity: 1,
        y: 0,
        rotateX: 0,
        transition: {
            duration: 0.75,
            ease: [0.16, 1, 0.3, 1],
        },
    },
};

// ── 3D Card Scroll Entrance Variants ─────────────────────
const cardVariants = {
    hidden: {
        opacity: 0,
        y: 65,
        rotateX: 24,
        scale: 0.94,
        transition: {
            duration: 0.35,
            ease: 'easeIn',
        },
    },
    visible: (index) => ({
        opacity: 1,
        y: 0,
        rotateX: 0,
        scale: 1,
        transition: {
            duration: 0.75,
            delay: (index % 2) * 0.12,
            ease: [0.16, 1, 0.3, 1],
        },
    }),
};

export default function WhyFifoMarkets() {
    return (
        <section className={styles.whyFifoMarkets || styles.whyFxlyf}>
            {/* Ambient Background Glows */}
            <div className={styles.glowLeft} />
            <div className={styles.glowRight} />

            <div className="container-md">
                <div className={styles.wrapper}>
                    {/* Header: 3D Flip & Unfold (margin prevents exit flashing) */}
                    <motion.div
                        className={styles.header}
                        variants={headerContainerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{
                            once: false,
                            amount: 0.3,
                            margin: '800px 0px -60px 0px',
                        }}
                    >
                        <motion.div className={styles.badge} variants={badgeVariants}>
                            <span className={styles.badgeDot} />
                            <span>Why Choose Us</span>
                        </motion.div>

                        <motion.h2 className={styles.title} variants={titleVariants}>
                            Built For High-Performance <span className={styles.highlight}>Trading</span>
                        </motion.h2>

                        <motion.p className={styles.subtitle} variants={subtitleVariants}>
                            Discover the cutting-edge infrastructure and trader-first benefits designed to give you an unfair market advantage.
                        </motion.p>
                    </motion.div>

                    {/* Features Grid: margin: 800px on top guarantees cards NEVER flash when scrolled partially past */}
                    <div className={styles.grid}>
                        {FEATURES.map((item, index) => (
                            <motion.div
                                key={item.id}
                                className={styles.card}
                                variants={cardVariants}
                                custom={index}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{
                                    once: false,
                                    amount: 0.2,
                                    margin: '800px 0px -60px 0px',
                                }}
                                whileHover={{
                                    y: -6,
                                    transition: { duration: 0.22, ease: 'easeOut' },
                                }}
                            >
                                <div className={styles.cardHeader}>
                                    <div className={styles.iconWrap}>
                                        {item.icon}
                                    </div>
                                    <span className={styles.tag}>{item.stat}</span>
                                </div>

                                <div className={styles.cardBody}>
                                    <h3 className={styles.cardTitle}>{item.title}</h3>
                                    <p className={styles.cardDesc}>{item.description}</p>
                                </div>

                                <div className={styles.cardFooter}>
                                    <span className={styles.learnMore}>
                                        Explore feature
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <line x1="5" y1="12" x2="19" y2="12" />
                                            <polyline points="12 5 19 12 12 19" />
                                        </svg>
                                    </span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
