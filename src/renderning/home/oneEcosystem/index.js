'use client';

import React from 'react';
import { motion } from 'framer-motion';
import styles from './oneEcosystem.module.scss';

// ── Image Assets ──────────────────────────────────────────────────
const AITradingImg = '/assets/images/oneEcosystem/ai-trading.jpg';
const AlphineChainImg = '/assets/images/oneEcosystem/alphine-chain.jpg';
const CryptoCardImg = '/assets/images/oneEcosystem/crypto-card.jpg';
const RWATokenizationImg = '/assets/images/oneEcosystem/rwa-tokenization.jpg';

// ── Motion Animation Variants ─────────────────────────────────────
const headerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
};

const cardEntranceVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: (index = 0) => ({
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.7,
            delay: index * 0.08,
            ease: [0.16, 1, 0.3, 1],
        },
    }),
};

export default function OneEcosystem() {
    return (
        <section className={styles.oneEcosystem}>
            {/* Ambient Background Glow */}
            <div className={styles.glowTop} />

            <div className="container-md">
                <div className={styles.wrapper}>
                    {/* ── Modern Section Header ── */}
                    <motion.div
                        className={styles.header}
                        variants={headerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }}
                    >
                        <h2 className={styles.title}>
                            One Ecosystem. Infinite
                            <span className={styles.breakLine}> Wealth Potential.</span>
                        </h2>

                        <p className={styles.subtitle}>
                            Fifo Markets unifies AI trading, blockchain infrastructure, centralized and decentralized
                            finance, digital payments, and passive income systems into one scalable ecosystem.
                        </p>
                    </motion.div>

                    {/* ── Bento Architecture Container ── */}
                    <div className={styles.bentoContainer}>
                        {/* ── Top Section (AI Trading + Right Column) ── */}
                        <div className={styles.topSection}>
                            {/* 1. AI Trading (Tall Left Card) */}
                            <motion.div
                                className={`${styles.card} ${styles.aiTradingCard}`}
                                variants={cardEntranceVariants}
                                custom={0}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, amount: 0.2 }}
                            >
                                <div className={styles.cardHeader}>
                                    <span className={styles.cardTag}>24/7 Automation</span>
                                    <h3>AI Trading</h3>
                                    <p>
                                        AI-powered forex and crypto trading automation operating 24/7 with real-time
                                        market intelligence.
                                    </p>
                                </div>
                                <div className={styles.aiVisualWrapper}>
                                    <img src={AITradingImg} alt="AI Trading Automation" />
                                    <div className={styles.floatingStatPill}>
                                        <span className={styles.statDot} />
                                        <span>Live Execution • 24/7 Smart Bot</span>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Right Column (Alphine Chain + Mid Row) */}
                            <div className={styles.rightColumn}>
                                {/* 2. Alphine Chain (Wide Top Card) */}
                                <motion.div
                                    className={`${styles.card} ${styles.alphineChainCard}`}
                                    variants={cardEntranceVariants}
                                    custom={1}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true, amount: 0.2 }}
                                >
                                    <div className={styles.alphineLayout}>
                                        <div className={styles.cardHeader}>
                                            <span className={styles.cardTag}>EVM Layer 1</span>
                                            <h3>Fifo Markets Chain</h3>
                                            <p>
                                                EVM-compatible blockchain infrastructure built for scalable Web3
                                                applications and financial ecosystems.
                                            </p>
                                        </div>
                                        <div className={styles.alphineVisualWrapper}>
                                            <img src={AlphineChainImg} alt="Fifo Markets Chain EVM Blockchain" />
                                            <div className={styles.visualFade} />
                                        </div>
                                    </div>
                                </motion.div>

                                {/* Mid Row (CEX Exchange + Super App) */}
                                <div className={styles.midRow}>
                                    {/* 3. CEX Exchange */}
                                    <motion.div
                                        className={`${styles.card} ${styles.cexExchangeCard}`}
                                        variants={cardEntranceVariants}
                                        custom={2}
                                        initial="hidden"
                                        whileInView="visible"
                                        viewport={{ once: true, amount: 0.2 }}
                                    >
                                        <div className={styles.cardHeader}>
                                            <span className={styles.cardTag}>Deep Liquidity</span>
                                            <h3>CEX Exchange</h3>
                                            <p>
                                                Institutional-grade centralized exchange with deep liquidity and
                                                advanced trading tools.
                                            </p>
                                        </div>
                                        <div className={styles.cexVisualWrapper}>
                                            <div className={styles.cryptoContainer}>
                                                {/* Bitcoin */}
                                                <div className={styles.cryptoRow}>
                                                    <div className={styles.coinLeft}>
                                                        <div className={styles.coinIcon}>
                                                            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                                                                <circle cx="18" cy="18" r="18" fill="#F7931A" />
                                                                <path
                                                                    d="M23.18 15.65c.34-2.28-1.4-3.5-3.78-4.32l.77-3.1-1.89-.47-.75 3.01c-.5-.12-1.01-.24-1.52-.36l.76-3.04-1.89-.47-.77 3.1c-.41-.09-.82-.19-1.21-.29l-2.61-.65-.5 2.03s1.4.32 1.37.34c.77.19.91.7.88 1.1l-.89 3.55c.05.01.12.03.2.06l-.2-.05-1.24 4.97c-.09.23-.33.58-.87.45.02.03-1.37-.34-1.37-.34l-.94 2.16 2.46.61c.46.12.91.23 1.36.35l-.78 3.14 1.88.47.77-3.1c.51.14 1.01.27 1.5.39l-.77 3.08 1.89.47.78-3.13c3.23.61 5.66.36 6.68-2.55.83-2.35-.04-3.7-1.74-4.58 1.24-.29 2.17-1.1 2.42-2.78zm-4.33 6.07c-.59 2.35-4.56 1.08-5.85.76l1.04-4.19c1.29.32 5.43.96 4.81 3.43zm.59-6.1c-.53 2.15-3.83.99-4.91.72l.95-3.8c1.08.27 4.5.78 3.96 3.08z"
                                                                    fill="#FFFFFF"
                                                                />
                                                            </svg>
                                                        </div>
                                                        <div className={styles.coinMeta}>
                                                            <div className={styles.coinName}>Bitcoin</div>
                                                            <div className={styles.coinSymbol}>BTC</div>
                                                        </div>
                                                    </div>
                                                    <div className={styles.priceRight}>
                                                        <div className={styles.priceValue}>$107,000.14</div>
                                                        <div className={styles.changePos}>+12.25%</div>
                                                    </div>
                                                </div>

                                                {/* Ethereum */}
                                                <div className={styles.cryptoRow}>
                                                    <div className={styles.coinLeft}>
                                                        <div className={styles.coinIcon}>
                                                            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                                                                <circle cx="18" cy="18" r="18" fill="#627EEA" />
                                                                <path d="M18 6.5l-.26.88v14.1l.26.26 6.54-3.87L18 6.5z" fill="#FFFFFF" fillOpacity=".6" />
                                                                <path d="M18 6.5L11.46 17.87 18 21.74V6.5z" fill="#FFFFFF" />
                                                                <path d="M18 23.36l-.15.18v5.68l.15.43 6.55-9.21L18 23.36z" fill="#FFFFFF" fillOpacity=".6" />
                                                                <path d="M18 29.65v-6.29l-6.54-2.92L18 29.65z" fill="#FFFFFF" />
                                                                <path d="M18 21.74l6.54-3.87-6.54-2.97v6.84z" fill="#FFFFFF" fillOpacity=".2" />
                                                                <path d="M11.46 17.87l6.54 3.87v-6.84l-6.54 2.97z" fill="#FFFFFF" fillOpacity=".6" />
                                                            </svg>
                                                        </div>
                                                        <div className={styles.coinMeta}>
                                                            <div className={styles.coinName}>Ethereum</div>
                                                            <div className={styles.coinSymbol}>ETH</div>
                                                        </div>
                                                    </div>
                                                    <div className={styles.priceRight}>
                                                        <div className={styles.priceValue}>$4,725.12</div>
                                                        <div className={styles.changeNeg}>-12.25%</div>
                                                    </div>
                                                </div>

                                                {/* Solana */}
                                                <div className={styles.cryptoRow}>
                                                    <div className={styles.coinLeft}>
                                                        <div className={styles.coinIcon}>
                                                            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                                                                <circle cx="18" cy="18" r="18" fill="#0D1117" />
                                                                <path
                                                                    d="M12.2 21.43c.12-.13.3-.2.48-.2h10.66c.3 0 .45.36.24.58l-2.02 2.02c-.13.13-.3.2-.48.2H10.42c-.3 0-.45-.36-.24-.58l2.02-2.02zm0-7.86c.12-.13.3-.2.48-.2h10.66c.3 0 .45.36.24.58l-2.02 2.02c-.13.13-.3.2-.48.2H10.42c-.3 0-.45-.36-.24-.58l2.02-2.02zm8.54 3.93c-.13.13-.3.2-.48.2H9.6c-.3 0-.45-.36-.24-.58l2.02-2.02c.13-.13.3-.2.48-.2h10.66c.3 0 .45.36.24.58l-2.02 2.02z"
                                                                    fill="url(#sol_grad_unique2)"
                                                                />
                                                                <defs>
                                                                    <linearGradient id="sol_grad_unique2" x1="9.4" y1="13.4" x2="23.6" y2="24" gradientUnits="userSpaceOnUse">
                                                                        <stop stopColor="#00FFA3" />
                                                                        <stop offset="1" stopColor="#DC1FFF" />
                                                                    </linearGradient>
                                                                </defs>
                                                            </svg>
                                                        </div>
                                                        <div className={styles.coinMeta}>
                                                            <div className={styles.coinName}>Solana</div>
                                                            <div className={styles.coinSymbol}>SOL</div>
                                                        </div>
                                                    </div>
                                                    <div className={styles.priceRight}>
                                                        <div className={styles.priceValue}>$96.62</div>
                                                        <div className={styles.changeNeg}>-12.25%</div>
                                                    </div>
                                                </div>

                                                {/* Binance Coin */}
                                                <div className={styles.cryptoRow}>
                                                    <div className={styles.coinLeft}>
                                                        <div className={styles.coinIcon}>
                                                            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                                                                <circle cx="18" cy="18" r="18" fill="#F3BA2F" />
                                                                <path
                                                                    d="M13.84 16.27L18 12.11l4.16 4.16 2.05-2.05L18 8l-6.21 6.22 2.05 2.05zm-4.16 4.16l2.05-2.05-2.05-2.05-2.05 2.05 2.05 2.05zm4.16 4.16L18 20.43l4.16 4.16-2.05 2.05L18 24.48l-2.11 2.11-2.05-2.05zm8.32-4.16l2.05-2.05-2.05-2.05-2.05 2.05 2.05 2.05zm-4.16-2.11l2.11-2.11-2.11-2.11-2.11 2.11 2.11 2.11z"
                                                                    fill="#FFFFFF"
                                                                />
                                                            </svg>
                                                        </div>
                                                        <div className={styles.coinMeta}>
                                                            <div className={styles.coinName}>Binance Coin</div>
                                                            <div className={styles.coinSymbol}>BNB</div>
                                                        </div>
                                                    </div>
                                                    <div className={styles.priceRight}>
                                                        <div className={styles.priceValue}>$666.19</div>
                                                        <div className={styles.changePos}>+3.15%</div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>

                                    {/* 4. Super App */}
                                    <motion.div
                                        className={`${styles.card} ${styles.superAppCard}`}
                                        variants={cardEntranceVariants}
                                        custom={3}
                                        initial="hidden"
                                        whileInView="visible"
                                        viewport={{ once: true, amount: 0.2 }}
                                    >
                                        <div className={styles.cardHeader}>
                                            <span className={styles.cardTag}>Non-Custodial</span>
                                            <h3>Super App</h3>
                                            <p>
                                                Non-custodial wallet with integrated staking, DeFi access, and
                                                decentralized financial tools.
                                            </p>
                                        </div>
                                        <div className={styles.phoneMockupContainer}>
                                            <div className={styles.phoneFrame}>
                                                {/* Phone Top Bar */}
                                                <div className={styles.phoneTopBar}>
                                                    <span className={styles.phoneTime}>9:41</span>
                                                    <div className={styles.dynamicIsland} />
                                                    <div className={styles.phoneStatusIcons}>
                                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                                                            <rect x="3" y="16" width="3" height="5" rx="1" />
                                                            <rect x="8" y="12" width="3" height="9" rx="1" />
                                                            <rect x="13" y="8" width="3" height="13" rx="1" />
                                                            <rect x="18" y="4" width="3" height="17" rx="1" />
                                                        </svg>
                                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                                                            <path d="M12 4C7.31 4 3.07 5.9 0 8.98L12 21 24 8.98C20.93 5.9 16.69 4 12 4zm0 3.5c3.67 0 7.03 1.34 9.61 3.56L12 18.2 2.39 11.06C4.97 8.84 8.33 7.5 12 7.5z" />
                                                        </svg>
                                                        <svg width="14" height="12" viewBox="0 0 24 24" fill="currentColor">
                                                            <rect x="2" y="6" width="18" height="12" rx="2" stroke="currentColor" strokeWidth="2" fill="none" />
                                                            <rect x="4" y="8" width="12" height="8" rx="1" />
                                                            <path d="M22 10v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                                        </svg>
                                                    </div>
                                                </div>

                                                {/* User Row */}
                                                <div className={styles.userRow}>
                                                    <div className={styles.userInfo}>
                                                        <div className={styles.avatar}>AM</div>
                                                        <div>
                                                            <span className={styles.welcome}>Welcome Back!</span>
                                                            <h4 className={styles.userName}>Alex Miller</h4>
                                                        </div>
                                                    </div>
                                                    <div className={styles.bellBadge}>
                                                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                                                            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                                                            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                                                        </svg>
                                                    </div>
                                                </div>

                                                {/* Address Pill */}
                                                <div className={styles.addressPill}>
                                                    <span className={styles.pillDot} />
                                                    <span>0x2489...A903</span>
                                                    <span className={styles.chevron}>›</span>
                                                </div>

                                                {/* Balance Row */}
                                                <div className={styles.balanceRow}>
                                                    <span className={styles.balance}>$75,640</span>
                                                    <span className={styles.percentBadge}>^ 5.76%</span>
                                                </div>

                                                {/* Action Buttons */}
                                                <div className={styles.actionGrid}>
                                                    <div className={styles.actionItem}>
                                                        <div className={styles.actionCircle}>
                                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                                                                <line x1="12" y1="5" x2="12" y2="19" />
                                                                <line x1="5" y1="12" x2="19" y2="12" />
                                                            </svg>
                                                        </div>
                                                        <span>Buy</span>
                                                    </div>
                                                    <div className={styles.actionItem}>
                                                        <div className={styles.actionCircle}>
                                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                                                                <path d="M7 16V4M7 4L3 8M7 4L11 8M17 8V20M17 20L21 16M17 20L13 16" />
                                                            </svg>
                                                        </div>
                                                        <span>Sell</span>
                                                    </div>
                                                    <div className={styles.actionItem}>
                                                        <div className={styles.actionCircle}>
                                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                                                                <line x1="12" y1="19" x2="12" y2="5" />
                                                                <polyline points="5 12 12 5 19 12" />
                                                            </svg>
                                                        </div>
                                                        <span>Send</span>
                                                    </div>
                                                    <div className={styles.actionItem}>
                                                        <div className={styles.actionCircle}>
                                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                                                                <line x1="12" y1="5" x2="12" y2="19" />
                                                                <polyline points="19 12 12 19 5 12" />
                                                            </svg>
                                                        </div>
                                                        <span>Receive</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                </div>
                            </div>
                        </div>

                        {/* ── Bottom Section (Crypto Card + RWA Tokenization) ── */}
                        <div className={styles.bottomSection}>
                            {/* 5. Crypto Card */}
                            <motion.div
                                className={`${styles.card} ${styles.cryptoCard}`}
                                variants={cardEntranceVariants}
                                custom={4}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, amount: 0.2 }}
                            >
                                <div className={styles.horizontalContent}>
                                    <div className={styles.cardHeader}>
                                        <span className={styles.cardTag}>Global Payments</span>
                                        <h3>Crypto Card</h3>
                                        <p>
                                            Spend crypto globally using Visa and Mastercard infrastructure
                                            integrated directly with your wallet.
                                        </p>
                                        <div className={styles.featuresList}>
                                            <div className={styles.featureItem}>
                                                <span className={styles.checkIcon}>✓</span>
                                                <span>Zero Foreign Exchange Fees</span>
                                            </div>
                                            <div className={styles.featureItem}>
                                                <span className={styles.checkIcon}>✓</span>
                                                <span>Apple Pay & Google Pay Supported</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className={styles.cardVisual}>
                                        <img src={CryptoCardImg} alt="Fifo Markets Crypto Card" />
                                    </div>
                                </div>
                            </motion.div>

                            {/* 6. RWA Tokenization */}
                            <motion.div
                                className={`${styles.card} ${styles.rwaCard}`}
                                variants={cardEntranceVariants}
                                custom={5}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, amount: 0.2 }}
                            >
                                <div className={styles.horizontalContent}>
                                    <div className={styles.cardHeader}>
                                        <span className={styles.cardTag}>Asset-Backed</span>
                                        <h3>RWA Tokenization</h3>
                                        <p>
                                            Access tokenized real-world assets including real estate,
                                            commodities, and businesses.
                                        </p>
                                        <div className={styles.featuresList}>
                                            <div className={styles.featureItem}>
                                                <span className={styles.checkIcon}>✓</span>
                                                <span>Fractional Ownership from $50</span>
                                            </div>
                                            <div className={styles.featureItem}>
                                                <span className={styles.checkIcon}>✓</span>
                                                <span>Institutional-Grade Security</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className={styles.cardVisual}>
                                        <img src={RWATokenizationImg} alt="Real World Asset Tokenization" />
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
