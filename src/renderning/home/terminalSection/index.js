'use client';

import React from 'react';
import { motion } from 'framer-motion';
import styles from './terminalSection.module.scss';

// ── Custom Platform Icons ──────────────────────────────────────────
const WindowsIcon = () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
        <path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-13.051-1.802" />
    </svg>
);

const AppleIcon = () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.64-.78 1.08-1.86.96-2.95-1 .04-2.16.66-2.84 1.45-.6.69-1.12 1.8-1 2.88 1.13.09 2.24-.59 2.88-1.38z" />
    </svg>
);

const AndroidIcon = () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.523 15.3414c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.551 0 .9993.4482.9993.9993.0001.5511-.4483.9997-.9993.9997m-11.046 0c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.5511 0 .9993.4482.9993.9993 0 .5511-.4482.9997-.9993.9997m11.4045-6.02l1.9973-3.4592a.416.416 0 00-.1521-.5676.416.416 0 00-.5676.1521l-2.0223 3.503C15.5902 8.4116 13.8533 8.0838 12 8.0838c-1.8533 0-3.5902.3278-5.1368.8659L4.8409 5.4467a.4161.4161 0 00-.5677-.1521.4157.4157 0 00-.1521.5676l1.9973 3.4592C2.6889 11.1867.3432 14.6589 0 18.761h24c-.3432-4.1021-2.6889-7.5743-6.1185-9.4396" />
    </svg>
);

const DownloadIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="7 10 12 15 17 10" />
        <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
);

const CheckIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12" />
    </svg>
);

// ── Platforms Definition with Verified Download Links ─────────────
const PLATFORMS_DATA = [
    {
        id: 'windows',
        badge: 'DESKTOP TERMINAL',
        os: 'Windows 11 / 10 / 8 (64-bit)',
        title: 'MetaTrader 5 for Windows',
        description: 'The premier institutional trading terminal for power traders, algorithmic Expert Advisors (EAs), and multi-asset charting.',
        icon: <WindowsIcon />,
        features: [
            '80+ Built-in Technical Indicators & Tools',
            'Full MQL5 Expert Advisor (EA) Automation',
            'Level II Market Depth (Depth of Market)',
            '21 Timeframes & 6 Pending Order Types',
            'Sub-20ms Equinix NY4 Direct Cross-Connect',
        ],
        btnText: 'Download for Windows (.exe)',
        btnLink: 'https://download.terminal.free/cdn/web/fifo.markets.ltd/mt5/fifomarkets5setup.exe',
        subnote: 'Installer (.exe) • 64-bit Version',
        featured: true,
    },
    {
        id: 'ios',
        badge: 'IPHONE & IPAD',
        os: 'Requires iOS 14.0 or later',
        title: 'MetaTrader 5 for iOS',
        description: 'Trade institutional markets seamlessly from your iPhone or iPad with zero latency and full portfolio synchronization.',
        icon: <AppleIcon />,
        features: [
            'Interactive Touch Charts with Zoom & Scroll',
            '30 Technical Indicators & 24 Drawing Objects',
            'Complete Trading History & Live Positions',
            'Biometric Face ID & Touch ID Security',
            'Real-Time Push Notifications & Financial News',
        ],
        btnText: 'Download on App Store',
        btnLink: 'https://download.terminal.free/cdn/mobile/mt5/ios?server=FIFOMarkets-Server',
        subnote: 'Pre-configured for FIFOMarkets-Server',
        featured: false,
    },
    {
        id: 'android',
        badge: 'ANDROID MOBILE & TABLET',
        os: 'Requires Android 8.0 or later',
        title: 'MetaTrader 5 for Android',
        description: 'A powerful mobile trading terminal built for full order management, high-performance charting, and instant execution.',
        icon: <AndroidIcon />,
        features: [
            'Complete Set of Trading & Pending Orders',
            'High-Performance Mobile Charting Engine',
            'Real-Time Depth of Market with One-Tap Trading',
            'Offline Quotes Mode & Low Bandwidth Usage',
            'Native Dark & Light Mode Theme Support',
        ],
        btnText: 'Get it on Google Play',
        btnLink: 'https://download.terminal.free/cdn/mobile/mt5/android?server=FIFOMarkets-Server',
        subnote: 'Google Play & Direct APK Sync',
        featured: false,
    },
];

export default function TerminalSection() {
    return (
        <section className={styles.terminalSection} id="terminals">


            <div className={styles.container}>
                {/* ── Section Header ────────────────────────────────────────── */}
                <motion.div
                    className={styles.header}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                >
                    <h2>
                        Trade Anywhere with <br />
                        <span className={styles.highlight}>MetaTrader 5.</span>
                    </h2>

                    <p className={styles.subtitle}>
                        Access institutional liquidity, razor-sharp spreads from 0.0 pips, and sub-20ms execution speeds
                        across 1,000+ instruments. Download FIFO Markets MetaTrader 5 on PC, iPhone, and Android.
                    </p>
                </motion.div>

                {/* ── 3 Download Cards Grid ─────────────────────────────────── */}
                <div className={styles.grid}>
                    {PLATFORMS_DATA.map((platform, index) => (
                        <motion.div
                            key={platform.id}
                            className={`${styles.card} ${platform.featured ? styles.featuredCard : ''}`}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                duration: 0.65,
                                delay: index * 0.12,
                                ease: [0.16, 1, 0.3, 1],
                            }}
                            whileHover={{ y: -6, transition: { duration: 0.25 } }}
                        >
                            {/* Card Top Pill & OS Info */}
                            <div className={styles.cardHeader}>
                                <div className={styles.iconWrap}>{platform.icon}</div>
                                <div className={styles.headerMeta}>
                                    <span className={styles.platformBadge}>{platform.badge}</span>
                                    <span className={styles.osText}>{platform.os}</span>
                                </div>
                            </div>

                            {/* Card Title & Desc */}
                            <div className={styles.cardBody}>
                                <h3>{platform.title}</h3>
                                <p>{platform.description}</p>
                            </div>

                            {/* Features Checklist */}
                            <div className={styles.featuresList}>
                                {platform.features.map((feature, fIdx) => (
                                    <div key={fIdx} className={styles.featureItem}>
                                        <div className={styles.checkBadge}>
                                            <CheckIcon />
                                        </div>
                                        <span>{feature}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Download Action Button */}
                            <div className={styles.cardFooter}>
                                <a
                                    href={platform.btnLink}
                                    className={styles.downloadBtn}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <DownloadIcon />
                                    <span>{platform.btnText}</span>
                                </a>
                                <span className={styles.subnote}>{platform.subnote}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* ── WebTrader / No Download Strip ─────────────────────────── */}
                <motion.div
                    className={styles.webTraderStrip}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                >
                    <div className={styles.stripLeft}>
                        <div className={styles.browserIconWrap}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="12" cy="12" r="10" />
                                <line x1="2" y1="12" x2="22" y2="12" />
                                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                            </svg>
                        </div>
                        <div className={styles.stripText}>
                            <h4>Prefer trading without installing software?</h4>
                            <p>Launch MetaTrader 5 WebTrader directly in Chrome, Safari, or Edge with full institutional execution.</p>
                        </div>
                    </div>
                    <div className={styles.stripRight}>
                        <a
                            href="https://client.fifomarkets.com/login"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.webTraderBtn}
                        >
                            <span>Launch WebTrader</span>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="5" y1="12" x2="19" y2="12" />
                                <polyline points="12 5 19 12 12 19" />
                            </svg>
                        </a>
                    </div>
                </motion.div>

                {/* ── Server & Security Verification Bar ────────────────────── */}
                <div className={styles.serverInfoBar}>
                    <div className={styles.infoBadge}>
                        <span className={styles.infoLabel}>Server Name:</span>
                        <span className={styles.infoValue}>FIFOMarkets-Server</span>
                    </div>
                    <div className={styles.infoDivider} />
                    <div className={styles.infoBadge}>
                        <span className={styles.infoLabel}>Latency:</span>
                        <span className={styles.infoValue}>&lt; 20ms (Equinix NY4 / LD4)</span>
                    </div>
                    <div className={styles.infoDivider} />
                    <div className={styles.infoBadge}>
                        <span className={styles.infoLabel}>Platforms:</span>
                        <span className={styles.infoValue}>Windows • iOS • Android • Web</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
