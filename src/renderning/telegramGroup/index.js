'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './telegramGroup.module.scss';
import Button from '@/components/button';

const ForexGraphic = '/assets/images/forex_3d_transparent.png';

const STATS = [
    { value: '45,200', accent: '+', label: 'Active Community Members' },
    { value: '87.4', accent: '%', label: 'Algorithmic Signal Accuracy' },
    { value: '< 0.2', accent: 's', label: 'Push Alert Latency' },
    { value: '24/7', accent: 'Desk', label: 'Market & Platform Support' },
];

const MOCK_SIGNALS = {
    forex: {
        channel: 'FIFO Markets VIP Signals Desk',
        avatar: 'FM',
        time: 'Today at 08:42 UTC',
        pair: 'XAU/USD (Gold / US Dollar)',
        type: 'BUY LIMIT',
        typeClass: 'buy',
        entry: '$2,644.20',
        sl: '$2,636.50',
        tp1: '$2,654.00',
        tp2: '$2,668.50',
        tp3: '$2,682.00',
        status: '🚀 TARGET 2 HIT (+243 PIPS)',
        profit: '+243 Pips',
        commentary: 'London session liquidity sweep below Asian lows confirmed by 15m order block. Algorithmic volume spike triggered clean upward expansion.',
    },
    macro: {
        channel: 'FIFO Markets Macro Intelligence',
        avatar: 'MI',
        time: 'Today at 07:15 UTC',
        pair: 'DXY & Global Yields Overview',
        type: 'MARKET BIAS',
        typeClass: 'buy',
        entry: 'Neutral Bullish',
        sl: 'Key Support 103.20',
        tp1: 'Target 104.50',
        tp2: 'Target 105.10',
        tp3: 'Next CPI Pivot',
        status: '📊 MACRO STRATEGY NOTE',
        profit: 'High Impact',
        commentary: 'US Treasury yields stabilize prior to upcoming FOMC minutes. EUR/USD and GBP/USD testing significant weekly institutional order blocks.',
    },
    crypto: {
        channel: 'FIFO Markets Crypto & FIFO Markets Chain Desk',
        avatar: 'AL',
        time: 'Today at 09:18 UTC',
        pair: 'BTC/USDT (Bitcoin)',
        type: 'ALGO BREAKOUT',
        typeClass: 'buy',
        entry: '$67,450.00',
        sl: '$66,100.00',
        tp1: '$69,200.00',
        tp2: '$71,500.00',
        tp3: '$74,000.00',
        status: '🔥 MOMENTUM SURGE (+5.8%)',
        profit: '+5.8% Gain',
        commentary: 'FIFO Markets Chain layer-1 bridge registers $14.2M in net on-chain inflows. Automated spot & perpetual bots active on dynamic trailing stop.',
    },
};

const OFFICIAL_CHANNELS = [
    {
        title: 'FIFO Markets Official Announcements',
        members: '45,200+ Members',
        desc: 'The official platform broadcast channel. Receive system updates, liquidity schedules, new asset listings, and corporate news.',
        features: [
            'Immediate platform service status updates',
            'Weekly economic calendar highlights',
            'New asset class & spread reduction notices',
            'Exclusive community deposit incentives',
        ],
        href: 'https://t.me',
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
        ),
    },
    {
        title: 'VIP Signals & Scalping Hub',
        members: '28,600+ Members',
        desc: 'Institutional-grade Forex, Gold, and Index signals delivered in real time with precision entry, invalidation levels, and multiple profit tiers.',
        features: [
            '5 to 10 high-probability setups daily',
            'Forex majors, XAU/USD, and US Indices',
            'Exact Stop-Loss and multi-tier Take-Profits',
            'Dynamic trade management updates (Break-even alerts)',
        ],
        href: 'https://t.me',
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                <polyline points="16 7 22 7 22 13" />
            </svg>
        ),
    },
    {
        title: 'Crypto & FIFO Markets Chain Desk',
        members: '19,400+ Members',
        desc: 'Dedicated to Bitcoin, Ethereum, layer-1 digital assets, automated bot trade signals, and FIFO Markets Chain on-chain ecosystem developments.',
        features: [
            'Spot and leveraged perpetual crypto setups',
            'On-chain whale movement & bridge liquidity tracking',
            'Automated algorithmic trading telemetry',
            'DeFi yield and token staking alpha',
        ],
        href: 'https://t.me',
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="9" />
                <path d="M9 8h4.5a2.5 2.5 0 0 1 0 5H9m0 0h5a2.5 2.5 0 0 1 0 5H9m0-10v10" />
            </svg>
        ),
    },
    {
        title: 'Traders Community Lounge',
        members: '34,800+ Members',
        desc: 'Connect with thousands of fellow active traders worldwide. Share chart setups, discuss live market action, and collaborate.',
        features: [
            'Interactive 24/7 global peer-to-peer discussion',
            'Weekly live voice AMAs with senior technical analysts',
            'Trader setup reviews and chart breakdown feedback',
            'Strictly moderated, scam-free community environment',
        ],
        href: 'https://t.me',
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
        ),
    },
];

const WHY_JOIN_PILLARS = [
    {
        title: 'Zero Latency Delivery',
        desc: 'Our direct Telegram bridge broadcasts order fills, signal entries, and macro alerts in sub-200ms.',
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
        ),
    },
    {
        title: 'Institutional Edge',
        desc: 'Gain access to order flow analysis, liquidity pool maps, and Tier-1 market intelligence typically reserved for prop desks.',
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
            </svg>
        ),
    },
    {
        title: 'Live Voice Sessions',
        desc: 'Join senior analysts every week for London and New York session open breakdowns with real-time Q&A.',
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                <line x1="12" y1="19" x2="12" y2="23" />
                <line x1="8" y1="23" x2="16" y2="23" />
            </svg>
        ),
    },
    {
        title: 'Community Competitions',
        desc: 'Participate in monthly trading challenges, deposit bonus raffles, and algorithmic license giveaways.',
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="8" r="7" />
                <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
            </svg>
        ),
    },
];

export default function TelegramGroup() {
    const [activeTab, setActiveTab] = useState('forex');

    const activeSignal = MOCK_SIGNALS[activeTab];

    return (
        <main className={styles.telegramWrapper}>
            {/* Ambient Background Glows */}
            <div className={styles.glowTop} />
            <div className={styles.glowLeft} />
            <div className={styles.glowRight} />

            {/* ── 1. Hero Section ────────────────────────────── */}
            <section className={styles.heroSection}>
                <div className="container-xl">
                    <div className={styles.heroGrid}>
                        <div className={styles.heroContent}>
                            <motion.div
                                className={styles.badge}
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5 }}
                            >
                                <span className={styles.badgeDot} />
                                <span>Official Community • 45,000+ Active Members</span>
                            </motion.div>

                            <motion.h1
                                className={styles.title}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.1 }}
                            >
                                Join The <span className={styles.highlight}>FIFO Markets Telegram</span> Inner Circle
                            </motion.h1>

                            <motion.p
                                className={styles.description}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                            >
                                Tap into real-time institutional trade alerts, VIP forex &amp; gold signals, live macro commentary,
                                and 24/7 discussion with elite traders worldwide.
                            </motion.p>

                            <motion.div
                                className={styles.heroCtaRow}
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.3 }}
                            >
                                <a
                                    href="https://t.me"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={styles.telegramPrimaryBtn}
                                >
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <line x1="22" y1="2" x2="11" y2="13" />
                                        <polygon points="22 2 15 22 11 13 2 9 22 2" />
                                    </svg>
                                    Join Main Telegram Channel
                                </a>

                                <a href="#channels">
                                    <Button text="Explore All Channels" white />
                                </a>
                            </motion.div>

                            {/* Meta Stats Strip */}
                            <motion.div
                                className={styles.metaStatsStrip}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.4 }}
                            >
                                {STATS.map((stat, idx) => (
                                    <div key={idx} className={styles.statUnit}>
                                        <div className={styles.statVal}>
                                            {stat.value}
                                            <span className={styles.accent}>{stat.accent}</span>
                                        </div>
                                        <div className={styles.statLbl}>{stat.label}</div>
                                    </div>
                                ))}
                            </motion.div>
                        </div>

                        {/* Hero 3D Graphic */}
                        <motion.div
                            className={styles.heroVisual}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            <div className={styles.imgContainer}>
                                <Image
                                    src={ForexGraphic}
                                    alt="FIFO Markets Forex and Telegram Signals 3D Vector"
                                    width={1024}
                                    height={1024}
                                    sizes="(max-width: 480px) 90vw, 440px"
                                    loading="eager"
                                    fetchPriority="high"
                                />
                            </div>

                            <motion.div
                                className={`${styles.floatingCard} ${styles.topCard}`}
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
                            >
                                <div className={styles.cardIcon}>🟢</div>
                                <div>
                                    <div className={styles.cardLabel}>Live Community</div>
                                    <div className={styles.cardValue}>
                                        4,820 Active <span className={styles.liveTag}>ONLINE NOW</span>
                                    </div>
                                </div>
                            </motion.div>

                            <motion.div
                                className={`${styles.floatingCard} ${styles.bottomCard}`}
                                animate={{ y: [0, 10, 0] }}
                                transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
                            >
                                <div className={styles.cardIcon}>⚡</div>
                                <div>
                                    <div className={styles.cardLabel}>Latency Speed</div>
                                    <div className={styles.cardValue}>Sub-200ms Direct Push</div>
                                </div>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ── White Content Area (Light Theme) ─────────────── */}
            <div className={styles.whiteContentArea}>
                {/* ── 2. Interactive Telegram Signal Feed Preview ── */}
                <section className={styles.feedSection}>
                    <div className="container-xl">
                        <div className={styles.feedHeader}>
                            <div className={styles.feedBadge}>Live Signal &amp; Intelligence Preview</div>
                            <h2>How FIFO Markets Telegram Alerts Look</h2>
                            <p>Real-time, actionable alerts with exact entries, invalidation stop-losses, and multi-tier take-profits.</p>
                        </div>

                        <div className={styles.feedContainer}>
                            {/* Feed Tabs */}
                            <div className={styles.feedTabs}>
                                <button
                                    className={activeTab === 'forex' ? styles.active : ''}
                                    onClick={() => setActiveTab('forex')}
                                >
                                    <span>📈 VIP Forex &amp; Gold</span>
                                </button>
                                <button
                                    className={activeTab === 'macro' ? styles.active : ''}
                                    onClick={() => setActiveTab('macro')}
                                >
                                    <span>🌐 Macro Intelligence</span>
                                </button>
                                <button
                                    className={activeTab === 'crypto' ? styles.active : ''}
                                    onClick={() => setActiveTab('crypto')}
                                >
                                    <span>⚡ Crypto &amp; FIFO Markets</span>
                                </button>
                            </div>

                            {/* Telegram Mockup Body */}
                            <div className={styles.telegramMessageMockup}>
                                <div className={styles.msgHeader}>
                                    <div className={styles.avatar}>{activeSignal.avatar}</div>
                                    <div className={styles.senderInfo}>
                                        <span className={styles.senderName}>
                                            {activeSignal.channel}
                                            <span className={styles.verifiedBadge}>✓</span>
                                        </span>
                                        <span className={styles.msgTimestamp}>{activeSignal.time}</span>
                                    </div>
                                </div>

                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={activeTab}
                                        className={styles.msgContentCard}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        transition={{ duration: 0.25 }}
                                    >
                                        <div className={styles.signalTitleRow}>
                                            <div className={styles.pairBadge}>{activeSignal.pair}</div>
                                            <span className={`${styles.actionTag} ${styles[activeSignal.typeClass]}`}>
                                                ● {activeSignal.type}
                                            </span>
                                        </div>

                                        <div className={styles.signalParamsGrid}>
                                            <div className={styles.paramBox}>
                                                <div className={styles.paramKey}>Optimal Entry</div>
                                                <div className={styles.paramVal}>{activeSignal.entry}</div>
                                            </div>
                                            <div className={styles.paramBox}>
                                                <div className={styles.paramKey}>Stop Loss (SL)</div>
                                                <div className={styles.paramVal} style={{ color: '#DC2626' }}>
                                                    {activeSignal.sl}
                                                </div>
                                            </div>
                                            <div className={styles.paramBox}>
                                                <div className={styles.paramKey}>Take Profit 1</div>
                                                <div className={styles.paramVal} style={{ color: '#16A34A' }}>
                                                    {activeSignal.tp1}
                                                </div>
                                            </div>
                                        </div>

                                        <div className={styles.signalStatusBanner}>
                                            <span className={styles.statusNote}>{activeSignal.status}</span>
                                            <span className={styles.profitPill}>{activeSignal.profit}</span>
                                        </div>

                                        <p className={styles.commentaryText}>{activeSignal.commentary}</p>
                                    </motion.div>
                                </AnimatePresence>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── 3. Four Official Channels Grid ─────────────── */}
                <section id="channels" className={styles.channelsSection}>
                    <div className="container-xl">
                        <div className={styles.channelsHeader}>
                            <h2>Explore Official FIFO Markets Channels</h2>
                            <p>Choose the specialized channel tailored to your trading style and portfolio strategy.</p>
                        </div>

                        <div className={styles.channelsGrid}>
                            {OFFICIAL_CHANNELS.map((ch, idx) => (
                                <motion.div
                                    key={ch.title}
                                    className={styles.channelCard}
                                    initial={{ opacity: 0, y: 25 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                                >
                                    <div className={styles.cardTop}>
                                        <div className={styles.cardHeaderRow}>
                                            <div className={styles.channelIconWrap}>{ch.icon}</div>
                                            <span className={styles.memberPill}>
                                                <span className={styles.dot} />
                                                {ch.members}
                                            </span>
                                        </div>

                                        <h3>{ch.title}</h3>
                                        <p>{ch.desc}</p>

                                        <ul className={styles.featureList}>
                                            {ch.features.map((feat, fIdx) => (
                                                <li key={fIdx}>
                                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                                        <polyline points="20 6 9 17 4 12" />
                                                    </svg>
                                                    <span>{feat}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <a
                                        href={ch.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={styles.joinCardBtn}
                                    >
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <line x1="22" y1="2" x2="11" y2="13" />
                                            <polygon points="22 2 15 22 11 13 2 9 22 2" />
                                        </svg>
                                        Join This Channel
                                    </a>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── 4. Why Join Pillars ─────────────────────────── */}
                <section className={styles.whyJoinSection}>
                    <div className="container-xl">
                        <div className={styles.whyJoinGrid}>
                            {WHY_JOIN_PILLARS.map((item, idx) => (
                                <motion.div
                                    key={item.title}
                                    className={styles.whyCard}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                                >
                                    <div className={styles.whyIcon}>{item.icon}</div>
                                    <h4>{item.title}</h4>
                                    <p>{item.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── 5. Anti-Scam Verification Notice ───────────── */}
                <section className={styles.antiScamSection}>
                    <div className="container-xl">
                        <div className={styles.antiScamBox}>
                            <div className={styles.shieldIcon}>🛡️</div>
                            <div className={styles.antiScamContent}>
                                <h3>Anti-Scam &amp; Trader Security Verification</h3>
                                <p>
                                    FIFO Markets administrators, analysts, and support staff will NEVER send you unsolicited direct messages (DMs),
                                    request your account password, ask for your Web3 private key, or solicit direct cryptocurrency investments.
                                </p>
                                <div className={styles.scamRules}>
                                    <span>Official Handle: @fifomarkets_official</span>
                                    <span>Verified Support: @fifomarkets_support_desk</span>
                                    <span>Never send funds to external Telegram addresses</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}
