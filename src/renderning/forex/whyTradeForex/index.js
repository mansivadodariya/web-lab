'use client';

import React from 'react';
import { motion } from 'framer-motion';
import styles from './whyTradeForex.module.scss';
import Button from '@/components/button';

// ── Custom Modern High-Tech SVG Icons ────────────────────────────
const PairsIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="9" cy="9" r="6" stroke="#3b82f6" strokeWidth="1.8" fill="rgba(59, 130, 246, 0.15)" />
        <circle cx="15" cy="15" r="6" stroke="#60a5fa" strokeWidth="1.8" fill="rgba(96, 165, 250, 0.12)" />
        <path d="M12 7L14 9L12 11" stroke="#3b82f6" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 17L10 15L12 13" stroke="#60a5fa" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const SpreadsIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 19V5" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" />
        <path d="M20 19V5" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" />
        <rect x="7" y="7" width="4" height="7" rx="1.5" fill="rgba(59, 130, 246, 0.2)" stroke="#60a5fa" strokeWidth="1.5" />
        <path d="M9 4V7M9 14V18" stroke="#60a5fa" strokeWidth="1.5" strokeLinecap="round" />
        <rect x="13" y="10" width="4" height="7" rx="1.5" fill="rgba(59, 130, 246, 0.35)" stroke="#3b82f6" strokeWidth="1.5" />
        <path d="M15 7V10M15 17V20" stroke="#3b82f6" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M11 12H13" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" />
    </svg>
);

const MarketAccessIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="9" stroke="#3b82f6" strokeWidth="1.8" fill="rgba(59, 130, 246, 0.12)" />
        <polyline points="12 6 12 12 16 14" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="12" cy="12" r="2" fill="#3b82f6" />
    </svg>
);

const PlatformsIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="3" width="20" height="14" rx="2.5" stroke="#3b82f6" strokeWidth="1.8" fill="rgba(59, 130, 246, 0.12)" />
        <line x1="8" y1="21" x2="16" y2="21" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" />
        <line x1="12" y1="17" x2="12" y2="21" stroke="#60a5fa" strokeWidth="2" />
        <path d="M7 8L10 11L13 9L17 13" stroke="#22c55e" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const LiquidityIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" fill="rgba(59, 130, 246, 0.2)" stroke="#3b82f6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="18" cy="4" r="1.5" fill="#60a5fa" />
        <circle cx="21" cy="7" r="1" fill="#3b82f6" />
    </svg>
);

const LeverageIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 19L20 5" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" />
        <path d="M13 5H20V12" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M4 11V19H12" stroke="rgba(255, 255, 255, 0.35)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="12" cy="12" r="3" fill="rgba(59, 130, 246, 0.25)" stroke="#3b82f6" strokeWidth="1.5" />
    </svg>
);

// ── 6 Modern Cards Definition ─────────────────────────────────────
const CARDS = [
    {
        id: 'currency-pairs',
        category: 'MARKET BREADTH',
        title: 'Wide Range of Currency Pairs',
        desc: 'Trade major, minor, and rare exotic currency pairs with deep liquidity and tight institutional pricing across global sessions.',
        stat: '60+ Pairs Available',
        icon: <PairsIcon />,
        widget: (
            <div className={styles.widgetPairs}>
                <div className={styles.pairRow}>
                    <div className={styles.pairItem}>
                        <span className={styles.pairSymbol}>EUR/USD</span>
                        <span className={styles.pairChange}>+0.42%</span>
                    </div>
                    <div className={styles.pairItem}>
                        <span className={styles.pairSymbol}>GBP/USD</span>
                        <span className={styles.pairChange}>+0.68%</span>
                    </div>
                </div>
                <div className={styles.pairRow}>
                    <div className={styles.pairItem}>
                        <span className={styles.pairSymbol}>USD/JPY</span>
                        <span className={styles.pairChange}>+0.31%</span>
                    </div>
                    <div className={styles.pairItem}>
                        <span className={styles.pairSymbol}>AUD/CAD</span>
                        <span className={styles.pairChange}>+0.55%</span>
                    </div>
                </div>
            </div>
        ),
    },
    {
        id: 'low-spreads',
        category: 'COST EFFICIENCY',
        title: 'Raw Spreads From 0.0 Pips',
        desc: 'Maximize profitability with true institutional raw spreads and zero hidden markups. Keep more of your gains on every position.',
        stat: 'From 0.0 Raw Pips',
        icon: <SpreadsIcon />,
        widget: (
            <div className={styles.widgetSpread}>
                <div className={styles.spreadRateRow}>
                    <div className={styles.spreadTag}>
                        <span className={styles.livePulse} />
                        RAW SPREAD
                    </div>
                    <span className={styles.pipVal}>0.0 PIPS</span>
                </div>
                <div className={styles.spreadBarTrack}>
                    <div className={styles.spreadBarFill} />
                </div>
                <div className={styles.spreadLegend}>
                    <span>FIFO: 0.0 Pips</span>
                    <span className={styles.saveBadge}>Save 85% Fees</span>
                </div>
            </div>
        ),
    },
    {
        id: 'market-access',
        category: 'ROUND THE CLOCK',
        title: '24/5 Continuous Market Access',
        desc: 'Trade seamlessly from Monday morning to Friday close through overlapping London, New York, Tokyo, and Sydney financial sessions.',
        stat: '24/5 Non-Stop Market',
        icon: <MarketAccessIcon />,
        widget: (
            <div className={styles.widgetSessions}>
                <div className={styles.sessionGrid}>
                    <div className={`${styles.sessionPill} ${styles.activeSession}`}>
                        <span className={styles.sessionDot} />
                        <span>London</span>
                    </div>
                    <div className={`${styles.sessionPill} ${styles.activeSession}`}>
                        <span className={styles.sessionDot} />
                        <span>New York</span>
                    </div>
                    <div className={styles.sessionPill}>
                        <span>Tokyo</span>
                    </div>
                    <div className={styles.sessionPill}>
                        <span>Sydney</span>
                    </div>
                </div>
            </div>
        ),
    },
    {
        id: 'user-friendly',
        category: 'TRADING PLATFORMS',
        title: 'Institutional Trading Terminals',
        desc: 'Execute trades effortlessly across industry-standard MT4, MT5, WebTrader, and mobile apps with full synchronization and low latency.',
        stat: 'Multi-Device Ecosystem',
        icon: <PlatformsIcon />,
        widget: (
            <div className={styles.widgetPlatforms}>
                <div className={styles.platformPillsRow}>
                    <span className={styles.platPill}>MetaTrader 5</span>
                    <span className={styles.platPill}>MetaTrader 4</span>
                    <span className={styles.platPill}>WebTrader</span>
                    <span className={styles.platPill}>iOS / Android</span>
                </div>
            </div>
        ),
    },
    {
        id: 'unmatched-liquidity',
        category: 'EXECUTION SPEED',
        title: 'Tier-1 Deep Market Liquidity',
        desc: 'Direct STP/ECN market execution with fiber cross-connects to Equinix LD4 and NY4 centers ensures sub-20ms speed with zero requotes.',
        stat: '< 20ms Execution Speed',
        icon: <LiquidityIcon />,
        widget: (
            <div className={styles.widgetLiquidity}>
                <div className={styles.liqMetricsRow}>
                    <div className={styles.liqMetric}>
                        <span className={styles.liqVal}>&lt; 20ms</span>
                        <span className={styles.liqLabel}>Latency</span>
                    </div>
                    <div className={styles.liqDivider} />
                    <div className={styles.liqMetric}>
                        <span className={styles.liqVal}>99.98%</span>
                        <span className={styles.liqLabel}>Fill Rate</span>
                    </div>
                    <div className={styles.liqDivider} />
                    <div className={styles.liqMetric}>
                        <span className={styles.liqVal}>0.0%</span>
                        <span className={styles.liqLabel}>Requotes</span>
                    </div>
                </div>
            </div>
        ),
    },
    {
        id: 'leverage',
        category: 'CAPITAL EFFICIENCY',
        title: 'Flexible High Leverage up to 1:500',
        desc: 'Amplify your market exposure with customizable leverage up to 1:500, dynamic margin parameters, and negative balance protection.',
        stat: 'Up to 1:500 Leverage',
        icon: <LeverageIcon />,
        widget: (
            <div className={styles.widgetLeverage}>
                <div className={styles.leveragePillsRow}>
                    <span className={styles.levPill}>1:100</span>
                    <span className={styles.levPill}>1:200</span>
                    <span className={`${styles.levPill} ${styles.activeLev}`}>1:500 MAX</span>
                </div>
                <div className={styles.protectionTag}>
                    <span>✓ Negative Balance Protection Guaranteed</span>
                </div>
            </div>
        ),
    },
];

// ── Animation Variants ───────────────────────────────────────────
const headerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: (index = 0) => ({
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.65,
            delay: index * 0.08,
            ease: [0.16, 1, 0.3, 1],
        },
    }),
};

export default function WhyTradeForex() {
    return (
        <section className={styles.commonCardSection}>
            {/* Ambient Lighting Backgrounds */}
            <div className={styles.glowTop} />
            <div className={styles.glowLeft} />
            <div className={styles.glowRight} />

            <div className={styles.container}>
                {/* Modern Section Header */}
                <motion.div
                    className={styles.title}
                    variants={headerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                >
                    <div className={styles.badge}>
                        <span className={styles.badgePulse}>
                            <span className={styles.badgeDot} />
                        </span>
                        <span>Why Choose FIFO Markets</span>
                    </div>

                    <h2>
                        Engineered For Superior <br />
                        <span className={styles.highlight}>Forex Trading.</span>
                    </h2>

                    <p className={styles.subtitle}>
                        Access deep institutional liquidity, ultra-tight spreads from 0.0 pips, and lightning-fast
                        execution across 60+ global currency pairs with negative balance protection.
                    </p>
                </motion.div>

                {/* 6 Modern Cards Bento Grid */}
                <div className={styles.grid}>
                    {CARDS.map((card, index) => (
                        <motion.div
                            key={card.id}
                            className={styles.cardItem}
                            variants={cardVariants}
                            custom={index}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.15 }}
                        >
                            {/* Card Top Row */}
                            <div className={styles.cardHeaderRow}>
                                <div className={styles.topIconWrap}>{card.icon}</div>
                                <div className={styles.headerRight}>
                                    <span className={styles.categoryBadge}>{card.category}</span>
                                    <span className={styles.stepIndexBadge}>0{index + 1}</span>
                                </div>
                            </div>

                            {/* Card Text */}
                            <div className={styles.cardText}>
                                <h3>{card.title}</h3>
                                <p>{card.desc}</p>
                            </div>

                            {/* Interactive Micro-Visual Widget */}
                            <div className={styles.widgetContainer}>{card.widget}</div>

                            {/* Card Visual Pill Footer */}
                            <div className={styles.cardVisualPill}>
                                <span className={styles.statHighlight}>{card.stat}</span>
                                <div className={styles.checkBadge}>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                        <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                    <span>Verified Condition</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom Call-to-Action Strip */}
                <motion.div
                    className={styles.bottomContent}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >
                    <div className={styles.ctaBox}>
                        <div className={styles.ctaText}>
                            <h3>Ready to trade Forex with institutional raw spreads?</h3>
                            <p>Open a live account in under 3 minutes or practice risk-free on a demo account.</p>
                        </div>
                        <div className={styles.btnAlign}>
                            <a href='https://client.fifomarkets.com/login' target='_blank'>
                                <Button text="Start Trading" />
                            </a>
                            <a href='https://client.fifomarkets.com/login' target='_blank'>
                                <Button text="Login" white />
                            </a>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
