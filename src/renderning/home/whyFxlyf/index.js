'use client';

import React from 'react';
import { motion } from 'framer-motion';
import styles from './whyFxlyf.module.scss';

// ── Custom Modern High-Tech SVG Icons ────────────────────────────
const SpreadsIcon = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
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
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" fill="rgba(59, 130, 246, 0.2)" stroke="#3b82f6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="18" cy="4" r="1.5" fill="#60a5fa" />
        <circle cx="21" cy="7" r="1" fill="#3b82f6" />
    </svg>
);

const GlobeIcon = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="9" stroke="#3b82f6" strokeWidth="1.8" fill="rgba(59, 130, 246, 0.12)" />
        <ellipse cx="12" cy="12" rx="4.5" ry="9" stroke="#60a5fa" strokeWidth="1.4" />
        <path d="M3.5 9H20.5" stroke="rgba(255, 255, 255, 0.35)" strokeWidth="1.2" />
        <path d="M3.5 15H20.5" stroke="rgba(255, 255, 255, 0.35)" strokeWidth="1.2" />
        <circle cx="12" cy="12" r="2" fill="#3b82f6" />
    </svg>
);

const SupportIcon = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12V17C21 18.6569 19.6569 20 18 20H17V15H20" stroke="#3b82f6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M3 17V12C3 12 3 15 4 15H7V20H6C4.34315 20 3 18.6569 3 17Z" fill="rgba(59, 130, 246, 0.2)" stroke="#3b82f6" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M17 15H19V20H17V15Z" fill="rgba(59, 130, 246, 0.2)" />
        <path d="M12 17C12 18.5 10.5 19.5 9 19.5" stroke="#60a5fa" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
);

// ── Animation Variants ───────────────────────────────────────────
const headerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
};

const cardVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: (column) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, delay: column * 0.12, ease: [0.16, 1, 0.3, 1] },
    }),
};

// The light comes on once its card is in place
const beamVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 1.1, delay: 0.45, ease: 'easeOut' } },
};

// ── Light ────────────────────────────────────────────────────────
// A shaft of light, drawn soft and wide with a bright core. Each card has its own.
const Beam = ({ id, tone, path, core, halo }) => (
    <motion.svg
        className={`${styles.beam} ${styles[tone]}`}
        viewBox="0 0 600 320"
        preserveAspectRatio="xMidYMin slice"
        aria-hidden="true"
        variants={beamVariants}
    >
        <defs>
            <filter id={`${id}-wide`} x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="22" />
            </filter>
            <filter id={`${id}-near`} x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="7" />
            </filter>
            <radialGradient id={`${id}-halo`}>
                <stop offset="0" stopColor="var(--light)" stopOpacity="0.55" />
                <stop offset="0.5" stopColor="var(--light)" stopOpacity="0.16" />
                <stop offset="1" stopColor="var(--light)" stopOpacity="0" />
            </radialGradient>
        </defs>
        <ellipse {...halo} fill={`url(#${id}-halo)`} />
        <path d={path} fill="var(--light)" opacity="0.85" filter={`url(#${id}-wide)`} />
        <path d={core} fill="var(--core)" opacity="0.9" filter={`url(#${id}-near)`} />
    </motion.svg>
);

const TICKER = [
    ['EUR/USD', '+0.42%'],
    ['XAU/USD', '+1.28%'],
    ['US500', '+0.95%'],
    ['BTC/USD', '+3.40%'],
    ['BRENT', '+1.85%'],
    ['NVDA', '+2.60%'],
];

// Two identical halves, so that the loop has no seam
const Ticker = ({ reverse }) => (
    <div className={`${styles.ticker} ${reverse ? styles.reverse : ''}`}>
        {[0, 1].map((half) => (
            <div key={half} className={styles.tickerHalf} aria-hidden={reverse || half === 1}>
                {(reverse ? [...TICKER].reverse() : TICKER).map(([symbol, change]) => (
                    <span key={symbol} className={styles.quote}>
                        {symbol} <em>{change}</em>
                    </span>
                ))}
            </div>
        ))}
    </div>
);

// ── Features ─────────────────────────────────────────────────────
const FEATURES = [
    {
        id: 'low-spreads',
        title: 'Ultra-Tight Spreads',
        description:
            'Trade with institutional raw spreads starting from 0.0 pips on major pairs. Enjoy zero markups, maximum transparency, and lower transaction costs on every trade.',
        icon: <SpreadsIcon />,
        actionText: 'Explore Spreads',
        visual: (
            <>
                <Beam
                    id="why-spreads"
                    tone="gold"
                    halo={{ cx: 300, cy: 10, rx: 270, ry: 190 }}
                    path="M205 -30 C235 15 262 38 282 66 L352 66 C350 34 336 4 322 -30 Z"
                    core="M250 -30 C268 12 288 40 303 64 L336 64 C332 36 318 4 304 -30 Z"
                />
                <div className={`${styles.spreads} ${styles.gold}`}>
                    <div className={`${styles.panel} ${styles.lit} ${styles.row}`}>
                        <span className={styles.flag}>€$</span>
                        <span className={styles.rowText}>
                            <strong>EUR / USD</strong>
                            <small>Major FX</small>
                        </span>
                        <span className={styles.goldPill}>0.0 Raw Pip</span>
                    </div>
                    <div className={`${styles.row} ${styles.fade1}`}>
                        <span className={styles.flag}>B</span>
                        <span className={styles.rowText}>
                            <strong>Bid</strong>
                            <small>0.0 Spread</small>
                        </span>
                        <span className={styles.price}>1.08420</span>
                    </div>
                    <div className={`${styles.row} ${styles.fade2}`}>
                        <span className={styles.flag}>A</span>
                        <span className={styles.rowText}>
                            <strong>Ask</strong>
                            <small>0.0 Spread</small>
                        </span>
                        <span className={styles.price}>1.08420</span>
                    </div>
                    <div className={`${styles.row} ${styles.fade3}`}>
                        <span className={styles.flag}>%</span>
                        <span className={styles.rowText}>
                            <strong>Save up to 85% Fees</strong>
                            <small>FIFO Markets: 0.0 Pips</small>
                        </span>
                    </div>
                </div>
            </>
        ),
    },
    {
        id: 'fast-execution',
        title: 'Sub-Millisecond Execution',
        description:
            'Institutional-grade fiber cross-connects located directly inside Equinix NY4 and LD4 financial datacenters provide ultra-low latency execution with zero requotes.',
        icon: <SpeedIcon />,
        actionText: 'View Infrastructure',
        visual: (
            <>
                <Beam
                    id="why-speed"
                    tone="blue"
                    halo={{ cx: 330, cy: 0, rx: 330, ry: 210 }}
                    path="M95 -30 C150 10 200 34 262 62 L330 62 C290 30 240 0 205 -30 Z"
                    core="M140 -30 C190 8 235 34 285 60 L312 60 C272 30 228 0 192 -30 Z"
                />
                <div className={`${styles.speed} ${styles.blue}`}>
                    <div className={`${styles.panel} ${styles.lit} ${styles.server}`}>
                        <div className={styles.serverHead}>
                            <span>London Equinix LD4</span>
                            <span className={styles.ghostPill}>&lt; 20ms Execution</span>
                        </div>
                        <dl className={styles.metrics}>
                            <div>
                                <dt>Avg. Execution</dt>
                                <dd>&lt; 20ms</dd>
                            </div>
                            <div>
                                <dt>Order Fill Rate</dt>
                                <dd>99.98%</dd>
                            </div>
                            <div>
                                <dt>Negative Slippage</dt>
                                <dd>0.0%</dd>
                            </div>
                        </dl>
                    </div>
                    <div className={styles.ping}>
                        <span className={styles.pingValue}>
                            12<small>ms Ping</small>
                        </span>
                        <span className={styles.fiber}>
                            <i />
                        </span>
                        <span className={styles.pingNote}>
                            <span className={styles.online} />
                            Fiber Direct Cross-Connect Active
                        </span>
                    </div>
                </div>
            </>
        ),
    },
    {
        id: 'global-access',
        title: '1,000+ Global Markets',
        description:
            'Diversify your portfolio across Forex, Indices, Commodities, Metals, Energies, and Shares from one universal multi-asset account with institutional liquidity.',
        icon: <GlobeIcon />,
        actionText: 'Explore Markets',
        visual: (
            <>
                <Beam
                    id="why-markets"
                    tone="blue"
                    halo={{ cx: 310, cy: 140, rx: 340, ry: 230 }}
                    path="M392 -40 L476 -40 C446 40 402 100 346 156 L470 156 C426 226 366 292 262 366 L206 366 C286 292 338 226 362 172 L206 172 C292 110 356 44 392 -40 Z"
                    core="M418 -40 L450 -40 C420 40 372 100 300 160 L428 160 C390 226 330 292 246 360 L226 360 C302 292 356 226 384 172 L246 172 C326 108 384 44 418 -40 Z"
                />
                <div className={`${styles.markets} ${styles.blue}`}>
                    <Ticker />
                    <div className={`${styles.panel} ${styles.lit} ${styles.summary}`}>
                        <span>
                            <strong>1,000+</strong> CFD Instruments
                        </span>
                        <span>
                            <strong>6</strong> Asset Classes
                        </span>
                        <span>
                            <strong>1:500</strong> Max Leverage
                        </span>
                    </div>
                    <Ticker reverse />
                </div>
            </>
        ),
    },
    {
        id: 'support-24-7',
        title: '24/7 Dedicated Support',
        description:
            'Receive round-the-clock assistance from licensed trading specialists. Whether by live chat, phone, or email, priority support is always at your fingertips.',
        icon: <SupportIcon />,
        actionText: 'Contact Support',
        visual: (
            <>
                <motion.div className={styles.dots} variants={beamVariants} aria-hidden="true" />
                <div className={styles.support}>
                    <div className={styles.desk}>
                        <motion.span className={styles.deskGlow} variants={beamVariants} aria-hidden="true" />
                        <div className={styles.deskBody}>
                            <div className={styles.deskHead}>
                                <span className={styles.status}>
                                    <span className={styles.online} />
                                    Support Desk: ONLINE
                                </span>
                                <span className={styles.reply}>&lt; 30s Avg Reply</span>
                            </div>
                            <div className={styles.channels}>
                                <span className={styles.channel}>
                                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                                    </svg>
                                    Live Chat
                                </span>
                                <span className={styles.channel}>
                                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                                    </svg>
                                    Direct Phone
                                </span>
                                <span className={styles.channel}>
                                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                        <polyline points="22,6 12,13 2,6" />
                                    </svg>
                                    VIP Desk
                                </span>
                                <span className={styles.send} aria-hidden="true">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M21.5 2.5 2.8 9.6c-.9.3-.9 1.6 0 1.9l7 2.7 2.7 7c.3.9 1.6.9 1.9 0z" />
                                    </svg>
                                </span>
                            </div>
                        </div>
                    </div>
                    <div className={styles.rating}>
                        <span className={styles.ratingTop}>
                            <span className={styles.stars} aria-hidden="true">★★★★★</span>
                            <strong>4.9/5</strong>
                        </span>
                        <span className={styles.languages}>
                            {['EN', 'AR', 'ES', 'HI', '+8 More'].map((language) => (
                                <span key={language}>{language}</span>
                            ))}
                        </span>
                    </div>
                </div>
            </>
        ),
    },
];

const TRUST = [
    '100% STP / ECN Direct Market Access',
    'Tier-1 Segregated Client Accounts',
    'Negative Balance Protection',
    'Zero Requotes Guarantee',
];

export default function WhyFifoMarkets() {
    return (
        <section className={styles.whyFifoMarkets}>
            <div className={styles.ambient} aria-hidden="true" />

            <div className="container-md">
                <div className={styles.wrapper}>
                    <motion.div
                        className={styles.header}
                        variants={headerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }}
                    >
                        <div className={styles.badge}>
                            <span className={styles.badgeDot} />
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

                    <div className={styles.tray}>
                        <div className={styles.grid}>
                            {FEATURES.map((item, index) => (
                                <motion.article
                                    key={item.id}
                                    className={styles.card}
                                    variants={cardVariants}
                                    custom={index % 2}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true, amount: 0.25 }}
                                >
                                    <div className={styles.visual}>{item.visual}</div>

                                    <div className={styles.cardBody}>
                                        <h3 className={styles.cardTitle}>
                                            {item.icon}
                                            {item.title}
                                        </h3>
                                        <p className={styles.cardDesc}>{item.description}</p>
                                        <span className={styles.learnMore}>
                                            {item.actionText}
                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                                <line x1="5" y1="12" x2="19" y2="12" />
                                                <polyline points="12 5 19 12 12 19" />
                                            </svg>
                                        </span>
                                    </div>
                                </motion.article>
                            ))}
                        </div>

                        <ul className={styles.trust}>
                            {TRUST.map((text) => (
                                <li key={text}>{text}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
