'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '@/components/sectionHeader';
import styles from './terminalSection.module.scss';

const SERVER = 'FIFOMarkets-Server';
const WEBTRADER_URL = 'https://app.fifomarkets.com/login';

// ── Icons ─────────────────────────────────────────────────────────
const WindowsIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-13.051-1.802" />
    </svg>
);

const AppleIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.64-.78 1.08-1.86.96-2.95-1 .04-2.16.66-2.84 1.45-.6.69-1.12 1.8-1 2.88 1.13.09 2.24-.59 2.88-1.38z" />
    </svg>
);

const AndroidIcon = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M17.523 15.341c-.551 0-.999-.449-.999-1s.448-.999.999-.999c.551 0 .999.448.999.999 0 .551-.448 1-.999 1m-11.046 0c-.551 0-.999-.449-.999-1s.448-.999.999-.999c.551 0 .999.448.999.999 0 .551-.448 1-.999 1m11.405-6.02l1.997-3.459a.416.416 0 00-.152-.568.416.416 0 00-.568.152l-2.022 3.503C15.59 8.412 13.853 8.084 12 8.084c-1.853 0-3.59.328-5.137.866L4.841 5.447a.416.416 0 00-.568-.152.416.416 0 00-.152.568l1.997 3.459C2.689 11.187.343 14.659 0 18.761h24c-.343-4.102-2.689-7.574-6.118-9.44" />
    </svg>
);

const PlayIcon = () => (
    <svg viewBox="0 0 24 24" aria-hidden="true">
        <path fill="#34A853" d="M3.6 1.8 13.8 12 3.6 22.2c-.4-.2-.6-.6-.6-1.1V2.9c0-.5.2-.9.6-1.1z" />
        <path fill="#FBBC04" d="m17.2 8.6-3.4 3.4 3.4 3.4 3.9-2.2c.9-.5.9-1.8 0-2.3z" />
        <path fill="#4285F4" d="M3.6 1.8c.3-.2.8-.2 1.2 0l12.4 6.8-3.4 3.4z" />
        <path fill="#EA4335" d="M13.8 12l3.4 3.4-12.4 6.8c-.4.2-.9.2-1.2 0z" />
    </svg>
);

const DownloadIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="7 10 12 15 17 10" />
        <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
);

const CheckIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="20 6 9 17 4 12" />
    </svg>
);

const ArrowIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
);

const GlobeIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
);

const DevicesIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="4" width="14" height="10" rx="2" />
        <path d="M6 18h6" />
        <rect x="17" y="8" width="5" height="12" rx="1.5" />
    </svg>
);

// ── Platforms ─────────────────────────────────────────────────────
const PLATFORMS = [
    {
        id: 'windows',
        badge: 'Desktop terminal',
        os: 'Windows 11 / 10 / 8 (64-bit)',
        title: 'MetaTrader 5 for Windows',
        description: 'The full institutional terminal for power traders, algorithmic Expert Advisors (EAs) and multi-asset charting.',
        icon: <WindowsIcon />,
        features: [
            '80+ built-in technical indicators & tools',
            'Full MQL5 Expert Advisor (EA) automation',
            'Level II market depth (DOM)',
            '21 timeframes & 6 pending order types',
            'Sub-12ms Equinix NY4 cross-connect',
        ],
        cta: { label: 'Windows Desktop', sub: 'Download for', icon: <WindowsIcon />, note: '64-bit installer (.exe) · Free' },
        href: 'https://download.terminal.free/cdn/web/fifo.markets.ltd/mt5/fifomarkets5setup.exe',
        featured: true,
    },
    {
        id: 'ios',
        badge: 'iPhone & iPad',
        os: 'Requires iOS 14.0 or later',
        title: 'MetaTrader 5 for iOS',
        description: 'Trade global markets from your iPhone or iPad with full portfolio sync and instant execution.',
        icon: <AppleIcon />,
        features: [
            'Interactive touch charts with zoom & scroll',
            '30 indicators & 24 drawing objects',
            'Complete trading history & live positions',
            'Face ID & Touch ID security',
            'Real-time push notifications & news',
        ],
        cta: { label: 'App Store', sub: 'Download on the', icon: <AppleIcon />, store: true, note: 'Pre-configured for FIFOMarkets-Server' },
        href: 'https://download.terminal.free/cdn/mobile/mt5/ios?server=FIFOMarkets-Server',
    },
    {
        id: 'android',
        badge: 'Android phone & tablet',
        os: 'Requires Android 8.0 or later',
        title: 'MetaTrader 5 for Android',
        description: 'A powerful mobile terminal built for full order management, fast charting and one-tap execution.',
        icon: <AndroidIcon />,
        features: [
            'Complete set of trading & pending orders',
            'High-performance mobile charting engine',
            'Real-time market depth with one-tap trading',
            'Offline quotes & low bandwidth mode',
            'Native dark & light themes',
        ],
        cta: { label: 'Google Play', sub: 'Get it on', icon: <PlayIcon />, store: true, note: 'Google Play & direct APK' },
        href: 'https://download.terminal.free/cdn/mobile/mt5/android?server=FIFOMarkets-Server',
    },
];

const reveal = (delay = 0) => ({
    initial: { opacity: 0, y: 36 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] },
});

function PlatformCard({ platform, index }) {
    const { cta } = platform;
    return (
        <motion.article
            className={`${styles.card} ${platform.featured ? styles.featured : ''}`}
            {...reveal(index * 0.1)}
        >
            {platform.featured && <span className={styles.ribbon}>Most popular</span>}

            <div className={styles.cardTop}>
                <span className={styles.watermark} aria-hidden="true">{platform.icon}</span>
                <span className={styles.iconWrap}>{platform.icon}</span>
                <div className={styles.meta}>
                    <span className={styles.platformBadge}>{platform.badge}</span>
                    <span className={styles.os}>{platform.os}</span>
                </div>
            </div>

            <div className={styles.cardBody}>
                <h3>{platform.title}</h3>
                <p>{platform.description}</p>

                <ul className={styles.features}>
                    {platform.features.map((feature) => (
                        <li key={feature}>
                            <span className={styles.check}><CheckIcon /></span>
                            {feature}
                        </li>
                    ))}
                </ul>
            </div>

            <div className={styles.cardFooter}>
                <a
                    href={platform.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cta.store ? styles.storeBtn : styles.primaryBtn}
                    aria-label={`${cta.sub} ${cta.label}`.trim()}
                >
                    <span className={styles.btnIcon}>{cta.icon}</span>
                    <span className={styles.btnText}>
                        <small>{cta.sub}</small>
                        <b>{cta.label}</b>
                    </span>
                    <span className={styles.btnArrow} aria-hidden="true">
                        {cta.store ? <ArrowIcon /> : <DownloadIcon />}
                    </span>
                </a>
                <span className={styles.btnNote}>{cta.note}</span>
            </div>
        </motion.article>
    );
}

function ServerCopy() {
    const [copied, setCopied] = useState(false);
    const copy = async () => {
        try {
            await navigator.clipboard.writeText(SERVER);
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
        } catch {
            // clipboard blocked: the name is still visible to copy by hand
        }
    };
    return (
        <button type="button" className={styles.copyBtn} onClick={copy} aria-label={`Copy server name ${SERVER}`}>
            {copied ? 'Copied' : 'Copy'}
        </button>
    );
}

export default function TerminalSection() {
    return (
        <section className={styles.terminalSection} data-nav-tone="light" id="terminals" aria-labelledby="terminals-title">
            <div className={styles.ambient} aria-hidden="true" />

            <div className="container-md">
                <SectionHeader
                    id="terminals-title"
                    badge="Trading platforms"
                    title="Trade Anywhere with"
                    highlight="MetaTrader 5."
                    breakTitle
                    subtitle="Access institutional liquidity, spreads from 0.0 pips and sub-12ms execution across 1,000+ instruments. Download FIFO Markets MetaTrader 5 on PC, iPhone and Android."
                />

                <div className={styles.grid}>
                    {PLATFORMS.map((platform, index) => (
                        <PlatformCard key={platform.id} platform={platform} index={index} />
                    ))}
                </div>

                {/* ── WebTrader banner ── */}
                <motion.div className={styles.webTrader} {...reveal(0.15)}>
                    <span className={styles.webGlow} aria-hidden="true" />
                    <div className={styles.webLeft}>
                        <span className={styles.webIcon}><GlobeIcon /></span>
                        <div>
                            <h4>Prefer trading without installing software?</h4>
                            <p>Launch MetaTrader 5 WebTrader in Chrome, Safari or Edge, with full institutional execution.</p>
                            <ul className={styles.webChips}>
                                <li>No download</li>
                                <li>Any browser</li>
                                <li>Same account</li>
                            </ul>
                        </div>
                    </div>
                    <a href={WEBTRADER_URL} target="_blank" rel="noopener noreferrer" className={styles.webBtn}>
                        Launch WebTrader
                        <span><ArrowIcon /></span>
                    </a>
                </motion.div>

                {/* ── Connection details ── */}
                <motion.div className={styles.infoBar} {...reveal(0.2)}>
                    <div className={styles.infoItem}>
                        <span className={styles.infoIcon}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <rect x="3" y="4" width="18" height="7" rx="2" /><rect x="3" y="13" width="18" height="7" rx="2" /><path d="M7 7.5h.01M7 16.5h.01" />
                            </svg>
                        </span>
                        <div>
                            <small>Server name</small>
                            <b>{SERVER}</b>
                        </div>
                        <ServerCopy />
                    </div>
                    <div className={styles.infoItem}>
                        <span className={styles.infoIcon}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M13 2L4 14h7l-1 8 9-12h-7z" />
                            </svg>
                        </span>
                        <div>
                            <small>Latency</small>
                            <b>&lt; 12ms · Equinix NY4 / LD4</b>
                        </div>
                    </div>
                    <div className={styles.infoItem}>
                        <span className={styles.infoIcon}><DevicesIcon /></span>
                        <div>
                            <small>Platforms</small>
                            <b>Windows · iOS · Android · Web</b>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
