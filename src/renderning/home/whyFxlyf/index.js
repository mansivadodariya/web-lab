'use client';

import React from 'react';
import { motion } from 'framer-motion';
import styles from './whyFxlyf.module.scss';

// ── Custom Modern High-Tech SVG Icons ────────────────────────────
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

const SpeedIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" fill="rgba(59, 130, 246, 0.2)" stroke="#3b82f6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="18" cy="4" r="1.5" fill="#60a5fa" />
        <circle cx="21" cy="7" r="1" fill="#3b82f6" />
    </svg>
);

const GlobeIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="9" stroke="#3b82f6" strokeWidth="1.8" fill="rgba(59, 130, 246, 0.12)" />
        <ellipse cx="12" cy="12" rx="4.5" ry="9" stroke="#60a5fa" strokeWidth="1.4" />
        <path d="M3.5 9H20.5" stroke="rgba(255, 255, 255, 0.35)" strokeWidth="1.2" />
        <path d="M3.5 15H20.5" stroke="rgba(255, 255, 255, 0.35)" strokeWidth="1.2" />
        <circle cx="12" cy="12" r="2" fill="#3b82f6" />
    </svg>
);

const SupportIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12V17C21 18.6569 19.6569 20 18 20H17V15H20" stroke="#3b82f6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M3 17V12C3 12 3 15 4 15H7V20H6C4.34315 20 3 18.6569 3 17Z" fill="rgba(59, 130, 246, 0.2)" stroke="#3b82f6" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M17 15H19V20H17V15Z" fill="rgba(59, 130, 246, 0.2)" />
        <path d="M12 17C12 18.5 10.5 19.5 9 19.5" stroke="#60a5fa" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
);

// ── Feature Definitions with Modern Visual Widgets ───────────────
const FEATURES = [
    {
        id: 'low-spreads',
        category: 'RAW PRICING',
        title: 'Ultra-Tight Spreads',
        stat: 'From 0.0 Pips',
        description:
            'Trade with institutional raw spreads starting from 0.0 pips on major pairs. Enjoy zero markups, maximum transparency, and lower transaction costs on every trade.',
        icon: <SpreadsIcon />,
        actionText: 'Explore Spreads',
        widget: (
            <div className={styles.widgetSpread}>
                <div className={styles.spreadTicker}>
                    <div className={styles.pairInfo}>
                        <span className={styles.pairName}>EUR / USD</span>
                        <span className={styles.pairType}>Major FX</span>
                    </div>
                    <div className={styles.pipPill}>
                        <span className={styles.pipDot} />
                        <span>0.0 RAW PIP</span>
                    </div>
                </div>
                <div className={styles.ratesRow}>
                    <div className={styles.rateBox}>
                        <span className={styles.rateLabel}>BID</span>
                        <span className={styles.rateVal}>
                            1.084<span className={styles.pipHighlight}>20</span>
                        </span>
                    </div>
                    <div className={styles.spreadDelta}>
                        <span className={styles.deltaLine} />
                        <span className={styles.deltaText}>0.0 Spread</span>
                        <span className={styles.deltaLine} />
                    </div>
                    <div className={styles.rateBox}>
                        <span className={styles.rateLabel}>ASK</span>
                        <span className={styles.rateVal}>
                            1.084<span className={styles.pipHighlight}>20</span>
                        </span>
                    </div>
                </div>
                <div className={styles.comparisonBar}>
                    <div className={styles.barHeader}>
                        <span>FIFO Markets: 0.0 Pips</span>
                        <span className={styles.savingText}>Save up to 85% Fees</span>
                    </div>
                    <div className={styles.barTrack}>
                        <div className={styles.barFillFifo} />
                    </div>
                </div>
            </div>
        ),
    },
    {
        id: 'fast-execution',
        category: 'EQUINIX NY4 / LD4',
        title: 'Sub-Millisecond Execution',
        stat: '< 20ms Execution',
        description:
            'Institutional-grade fiber cross-connects located directly inside Equinix NY4 and LD4 financial datacenters provide ultra-low latency execution with zero requotes.',
        icon: <SpeedIcon />,
        actionText: 'View Infrastructure',
        widget: (
            <div className={styles.widgetSpeed}>
                <div className={styles.telemetryHeader}>
                    <div className={styles.serverNode}>
                        <span className={styles.serverIcon}>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <rect x="2" y="2" width="20" height="8" rx="2" />
                                <rect x="2" y="14" width="20" height="8" rx="2" />
                                <line x1="6" y1="6" x2="6.01" y2="6" />
                                <line x1="6" y1="18" x2="6.01" y2="18" />
                            </svg>
                        </span>
                        <span>London Equinix LD4</span>
                    </div>
                    <span className={styles.livePingBadge}>
                        <span className={styles.pingDot} />
                        12ms Ping
                    </span>
                </div>
                <div className={styles.speedMetricsGrid}>
                    <div className={styles.speedMetricCard}>
                        <span className={styles.speedMetricVal}>&lt; 20ms</span>
                        <span className={styles.speedMetricLabel}>Avg. Execution</span>
                    </div>
                    <div className={styles.speedMetricCard}>
                        <span className={styles.speedMetricVal}>99.98%</span>
                        <span className={styles.speedMetricLabel}>Order Fill Rate</span>
                    </div>
                    <div className={styles.speedMetricCard}>
                        <span className={styles.speedMetricVal}>0.0%</span>
                        <span className={styles.speedMetricLabel}>Negative Slippage</span>
                    </div>
                </div>
                <div className={styles.speedPulseBar}>
                    <div className={styles.pulseTrack}>
                        <div className={styles.pulseBeam} />
                    </div>
                    <span className={styles.pulseStatus}>Fiber Direct Cross-Connect Active</span>
                </div>
            </div>
        ),
    },
    {
        id: 'global-access',
        category: 'GLOBAL LIQUIDITY',
        title: '1,000+ Global Markets',
        stat: '1,000+ Assets',
        description:
            'Diversify your portfolio across Forex, Indices, Commodities, Metals, Energies, and Shares from one universal multi-asset account with institutional liquidity.',
        icon: <GlobeIcon />,
        actionText: 'Explore Markets',
        widget: (
            <div className={styles.widgetAssets}>
                <div className={styles.assetChipsGrid}>
                    <div className={styles.assetChip}>
                        <span className={styles.assetSymbol}>EUR/USD</span>
                        <span className={styles.assetBadgePositive}>+0.42%</span>
                    </div>
                    <div className={styles.assetChip}>
                        <span className={styles.assetSymbol}>XAU/USD</span>
                        <span className={styles.assetBadgePositive}>+1.28%</span>
                    </div>
                    <div className={styles.assetChip}>
                        <span className={styles.assetSymbol}>US500</span>
                        <span className={styles.assetBadgePositive}>+0.95%</span>
                    </div>
                    <div className={styles.assetChip}>
                        <span className={styles.assetSymbol}>BTC/USD</span>
                        <span className={styles.assetBadgePositive}>+3.40%</span>
                    </div>
                    <div className={styles.assetChip}>
                        <span className={styles.assetSymbol}>BRENT</span>
                        <span className={styles.assetBadgePositive}>+1.85%</span>
                    </div>
                    <div className={styles.assetChip}>
                        <span className={styles.assetSymbol}>NVDA</span>
                        <span className={styles.assetBadgePositive}>+2.60%</span>
                    </div>
                </div>
                <div className={styles.assetSummaryStrip}>
                    <div className={styles.assetSummaryItem}>
                        <strong>6</strong>
                        <span>Asset Classes</span>
                    </div>
                    <div className={styles.assetSummaryDivider} />
                    <div className={styles.assetSummaryItem}>
                        <strong>1,000+</strong>
                        <span>CFD Instruments</span>
                    </div>
                    <div className={styles.assetSummaryDivider} />
                    <div className={styles.assetSummaryItem}>
                        <strong>1:500</strong>
                        <span>Max Leverage</span>
                    </div>
                </div>
            </div>
        ),
    },
    {
        id: 'support-24-7',
        category: 'CLIENT FIRST',
        title: '24/7 Dedicated Support',
        stat: '24/7 Dedicated',
        description:
            'Receive round-the-clock assistance from licensed trading specialists. Whether by live chat, phone, or email, priority support is always at your fingertips.',
        icon: <SupportIcon />,
        actionText: 'Contact Support',
        widget: (
            <div className={styles.widgetSupport}>
                <div className={styles.supportStatusHeader}>
                    <div className={styles.agentLiveBadge}>
                        <span className={styles.liveBeacon}>
                            <span className={styles.beaconDot} />
                            <span className={styles.beaconRing} />
                        </span>
                        <span>Support Desk: ONLINE</span>
                    </div>
                    <span className={styles.responseSpeed}>&lt; 30s Avg Reply</span>
                </div>
                <div className={styles.supportChannelsRow}>
                    <div className={styles.channelPill}>
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                        </svg>
                        <span>Live Chat</span>
                    </div>
                    <div className={styles.channelPill}>
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                        </svg>
                        <span>Direct Phone</span>
                    </div>
                    <div className={styles.channelPill}>
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                            <polyline points="22,6 12,13 2,6" />
                        </svg>
                        <span>VIP Desk</span>
                    </div>
                </div>
                <div className={styles.supportMetaBar}>
                    <div className={styles.languagesPills}>
                        <span className={styles.langTag}>EN</span>
                        <span className={styles.langTag}>AR</span>
                        <span className={styles.langTag}>ES</span>
                        <span className={styles.langTag}>HI</span>
                        <span className={styles.langTag}>+8 More</span>
                    </div>
                    <div className={styles.ratingStars}>
                        <span className={styles.stars}>★★★★★</span>
                        <span className={styles.ratingScore}>4.9/5</span>
                    </div>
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
        transition: {
            duration: 0.8,
            ease: [0.16, 1, 0.3, 1],
        },
    },
};

const cardVariants = {
    hidden: {
        opacity: 0,
        y: 35,
    },
    visible: (index) => ({
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.7,
            delay: index * 0.1,
            ease: [0.16, 1, 0.3, 1],
        },
    }),
};

export default function WhyFifoMarkets() {
    return (
        <section className={styles.whyFifoMarkets || styles.whyFxlyf}>
            {/* Ambient Lighting & Glows */}
            <div className={styles.glowTop} />
            <div className={styles.glowLeft} />
            <div className={styles.glowRight} />

            <div className="container-md">
                <div className={styles.wrapper}>
                    {/* Section Header */}
                    <motion.div
                        className={styles.header}
                        variants={headerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }}
                    >
                        <div className={styles.badge}>
                            <span className={styles.badgePulse}>
                                <span className={styles.badgeDot} />
                                <span className={styles.badgeRing} />
                            </span>
                            <span>Why Choose FIFO Markets</span>
                        </div>

                        <h2 className={styles.title}>
                            Built For High-Performance <span className={styles.highlight}>Trading</span>
                        </h2>

                        <p className={styles.subtitle}>
                            Discover the cutting-edge infrastructure and trader-first benefits designed to give you
                            an unfair market advantage.
                        </p>
                    </motion.div>

                    {/* Bento Grid */}
                    <div className={styles.grid}>
                        {FEATURES.map((item, index) => (
                            <motion.div
                                key={item.id}
                                className={styles.card}
                                variants={cardVariants}
                                custom={index}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, amount: 0.15 }}
                            >
                                {/* Card Top Row */}
                                <div className={styles.cardHeader}>
                                    <div className={styles.iconCategoryGroup}>
                                        <div className={styles.iconWrap}>{item.icon}</div>
                                        <div className={styles.metaInfo}>
                                            <span className={styles.categoryLabel}>{item.category}</span>
                                            <h3 className={styles.cardTitle}>{item.title}</h3>
                                        </div>
                                    </div>
                                    <span className={styles.tag}>{item.stat}</span>
                                </div>

                                {/* Interactive Visual Widget */}
                                <div className={styles.widgetWrapper}>{item.widget}</div>

                                {/* Card Description */}
                                <div className={styles.cardBody}>
                                    <p className={styles.cardDesc}>{item.description}</p>
                                </div>

                                {/* Card Footer */}
                                <div className={styles.cardFooter}>
                                    <span className={styles.learnMore}>
                                        {item.actionText}
                                        <svg
                                            width="14"
                                            height="14"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <line x1="5" y1="12" x2="19" y2="12" />
                                            <polyline points="12 5 19 12 12 19" />
                                        </svg>
                                    </span>
                                    <span className={styles.cardIndex}>0{index + 1}</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Bottom Institutional Trust Banner */}
                    <div className={styles.bottomTrustBanner}>
                        <div className={styles.trustItem}>
                            <span className={styles.trustDot} />
                            <span>100% STP / ECN Direct Market Access</span>
                        </div>
                        <div className={styles.trustDivider} />
                        <div className={styles.trustItem}>
                            <span className={styles.trustDot} />
                            <span>Tier-1 Segregated Client Accounts</span>
                        </div>
                        <div className={styles.trustDivider} />
                        <div className={styles.trustItem}>
                            <span className={styles.trustDot} />
                            <span>Negative Balance Protection</span>
                        </div>
                        <div className={styles.trustDivider} />
                        <div className={styles.trustItem}>
                            <span className={styles.trustDot} />
                            <span>Zero Requotes Guarantee</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
