'use client';

import React from 'react';
import { motion } from 'framer-motion';
import styles from './stepsToAutomated.module.scss';

// ── Motion Animation Variants ─────────────────────────────────────
const headerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
};

const rowVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: (index = 0) => ({
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.75,
            delay: index * 0.12,
            ease: [0.16, 1, 0.3, 1],
        },
    }),
};

export default function StepsToAutomated() {
    return (
        <section className={styles.stepsSection}>
            {/* Ambient Background Glows */}
            <div className={styles.glowTop} />
            <div className={styles.glowRight} />
            <div className={styles.glowLeft} />

            <div className="container-md">
                {/* ── Section Header ── */}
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
                        </span>
                        <span>Simple 3-Step Setup</span>
                    </div>

                    <h2 className={styles.title}>
                        Start Trading in{' '}
                        <span className={styles.highlight}>Three Simple Steps</span>
                    </h2>

                    <p className={styles.subtitle}>
                        Start trading global financial markets in three simple steps. Choose your account type,
                        fund securely, and access institutional platforms and advanced trading tools.
                    </p>
                </motion.div>

                {/* ── Crosshair Divider Line ── */}
                <div className={styles.crosshairLine}>
                    <span className={styles.plusMarkerLeft}>+</span>
                    <span className={styles.plusMarkerRight}>+</span>
                </div>

                {/* ── Steps Timeline ── */}
                <div className={styles.timeline}>
                    {/* ════════ STEP 1: Choose Your Trading Account ════════ */}
                    <motion.div
                        className={styles.stepRow}
                        variants={rowVariants}
                        custom={0}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                    >
                        {/* Left Column: Number 01 + Plans Glass Card */}
                        <div className={styles.leftCol}>
                            <div className={styles.cardComposite}>
                                <div className={styles.stepNumberBadge}>
                                    <span className={styles.stepNumber}>01</span>
                                    <span className={styles.stepGlowRing} />
                                </div>

                                <div className={styles.cardWrapper}>
                                    <div className={styles.glassCard}>
                                        <div className={styles.cardHeader}>
                                            <div className={styles.cardHeaderLeft}>
                                                <span className={styles.widgetTag}>ACCOUNT CLASS</span>
                                                <h4 className={styles.cardTitle}>Trading Accounts</h4>
                                            </div>
                                            <span className={styles.activePlanBadge}>
                                                <span className={styles.greenPulse} />
                                                Instant Setup
                                            </span>
                                        </div>

                                        <div className={styles.plansGrid}>
                                            {/* Standard */}
                                            <div className={styles.planCol}>
                                                <div className={styles.planTop}>
                                                    <span className={styles.planTag}>STANDARD</span>
                                                    <span className={styles.planPrice}>$50</span>
                                                </div>
                                                <ul className={styles.planFeatures}>
                                                    <li>Spread from 1.2 pips</li>
                                                    <li>Zero Commission</li>
                                                    <li>Leverage Up to 1:500</li>
                                                </ul>
                                            </div>

                                            {/* Plus (Active Hero) */}
                                            <div className={`${styles.planCol} ${styles.activePlan}`}>
                                                <div className={styles.popularBadge}>POPULAR</div>
                                                <div className={styles.planTop}>
                                                    <span className={styles.planTag}>PLUS</span>
                                                    <span className={styles.planPrice}>$250</span>
                                                </div>
                                                <ul className={styles.planFeatures}>
                                                    <li>Spread from 0.6 pips</li>
                                                    <li>Low Commission</li>
                                                    <li>Leverage Up to 1:500</li>
                                                </ul>
                                            </div>

                                            {/* Pro ECN */}
                                            <div className={styles.planCol}>
                                                <div className={styles.planTop}>
                                                    <span className={styles.planTag}> ECN</span>
                                                    <span className={styles.planPrice}>$500</span>
                                                </div>
                                                <ul className={styles.planFeatures}>
                                                    <li>Raw Spreads 0.0 pips</li>
                                                    <li>Institutional NY4</li>
                                                    <li>Leverage Up to 1:500</li>
                                                </ul>
                                            </div>
                                        </div>

                                        <div className={styles.cardFooter}>
                                            <span className={styles.footerNote}>
                                                ✓ Tier-1 Segregated Accounts • Negative Balance Protection
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Step 1 Text */}
                        <div className={styles.rightCol}>
                            <div className={styles.stepText}>
                                <div className={styles.stepTagPill}>STEP 01 // ACCOUNT SETUP</div>
                                <h3>Choose Your Trading Account</h3>
                                <p>
                                    Select the account class engineered for your trading style and volume requirements.
                                    Every account includes institutional execution speeds, transparent pricing, and robust risk safeguards.
                                </p>
                                <ul className={styles.stepBulletList}>
                                    <li>
                                        <span className={styles.checkIcon}>✓</span>
                                        <span>Instant online registration completed in under 3 minutes</span>
                                    </li>
                                    <li>
                                        <span className={styles.checkIcon}>✓</span>
                                        <span>Multi-asset market access (Forex, Metals, Indices &amp; Commodities)</span>
                                    </li>
                                    <li>
                                        <span className={styles.checkIcon}>✓</span>
                                        <span>Client capital held securely in segregated tier-1 bank accounts</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </motion.div>

                    {/* ── Connector Flow 1 ── */}
                    <div className={styles.connectorRow}>
                        <div className={styles.connectorTrack}>
                            <div className={styles.connectorLine} />
                            <div className={styles.connectorPulse} />
                        </div>
                    </div>

                    {/* ════════ STEP 2: Fund Your Account ════════ */}
                    <motion.div
                        className={`${styles.stepRow} ${styles.rowReverse}`}
                        variants={rowVariants}
                        custom={1}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                    >
                        {/* Left Column: Step 2 Text */}
                        <div className={styles.textColLeft}>
                            <div className={styles.stepText}>
                                <div className={styles.stepTagPill}>STEP 02 // SECURE FUNDING</div>
                                <h3>Fund Your Account Securely</h3>
                                <p>
                                    Fund your brokerage account with zero deposit fees via verified banking rails,
                                    credit/debit cards, or instant digital payment options. Client capital is held securely in segregated accounts.
                                </p>
                                <ul className={styles.stepBulletList}>
                                    <li>
                                        <span className={styles.checkIcon}>✓</span>
                                        <span>Multiple funding rails: Bank Wire, Cards, and Digital Assets</span>
                                    </li>
                                    <li>
                                        <span className={styles.checkIcon}>✓</span>
                                        <span>Tier-1 segregated client accounts with instant balance credit</span>
                                    </li>
                                    <li>
                                        <span className={styles.checkIcon}>✓</span>
                                        <span>Fast and transparent withdrawals with zero hidden platform charges</span>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        {/* Right Column: Number 02 + Deposit Glass Card */}
                        <div className={styles.cardColRight}>
                            <div className={styles.cardComposite}>
                                <div className={styles.stepNumberBadge}>
                                    <span className={styles.stepNumber}>02</span>
                                    <span className={styles.stepGlowRing} />
                                </div>

                                <div className={styles.cardWrapper}>
                                    <div className={styles.glassCard}>
                                        <div className={styles.cardHeader}>
                                            <div className={styles.cardHeaderLeft}>
                                                <span className={styles.widgetTag}>SECURE GATEWAY</span>
                                                <h4 className={styles.cardTitle}>Deposit &amp; Fund</h4>
                                            </div>
                                            <span className={styles.secureBadge}>
                                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                                                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                                </svg>
                                                SSL 256-Bit
                                            </span>
                                        </div>

                                        <div className={styles.depositContent}>
                                            <div className={styles.networkSelector}>
                                                <span className={styles.networkLabel}>Method:</span>
                                                <div className={styles.networkPills}>
                                                    <span className={`${styles.netPill} ${styles.activeNet}`}>Bank Wire</span>
                                                    <span className={styles.netPill}>Visa / Master</span>
                                                    <span className={styles.netPill}>USDT</span>
                                                </div>
                                            </div>

                                            <div className={styles.amountInputRow}>
                                                <div className={styles.inputLeft}>
                                                    <span className={styles.inputLabel}>Deposit Amount</span>
                                                    <span className={styles.amountVal}>1,000.00</span>
                                                </div>
                                                <div className={styles.currencyBadge}>
                                                    <span className={styles.usdtIcon}>$</span>
                                                    <span>USD</span>
                                                </div>
                                            </div>

                                            <div className={styles.depositDetailsRow}>
                                                <span>Deposit Fee: <strong>$0.00 (Zero Fee)</strong></span>
                                                <span>Processing: <strong>Instant / Same-Day</strong></span>
                                            </div>
                                            <a href='https://client.fifomarkets.com/login' target='_blank'>
                                                <button type="button" className={styles.confirmBtn}>
                                                    <span>Proceed to Deposit</span>
                                                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                                        <line x1="5" y1="12" x2="19" y2="12" />
                                                        <polyline points="12 5 19 12 12 19" />
                                                    </svg>
                                                </button>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* ── Connector Flow 2 ── */}
                    <div className={styles.connectorRow}>
                        <div className={styles.connectorTrack}>
                            <div className={styles.connectorLine} />
                            <div className={styles.connectorPulse} />
                        </div>
                    </div>

                    {/* ════════ STEP 3: Explore Algorithmic Trading Tools ════════ */}
                    <motion.div
                        className={styles.stepRow}
                        variants={rowVariants}
                        custom={2}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                    >
                        {/* Left Column: Number 03 + Execution Telemetry Glass Card */}
                        <div className={styles.leftCol}>
                            <div className={styles.cardComposite}>
                                <div className={styles.stepNumberBadge}>
                                    <span className={styles.stepNumber}>03</span>
                                    <span className={styles.stepGlowRing} />
                                </div>

                                <div className={styles.cardWrapper}>
                                    <div className={styles.glassCard}>
                                        <div className={styles.cardHeader}>
                                            <div className={styles.cardHeaderLeft}>
                                                <span className={styles.widgetTag}>PLATFORM SUITE</span>
                                                <h4 className={styles.cardTitle}>Execution &amp; Telemetry</h4>
                                            </div>
                                            <span className={styles.liveTradeBadge}>
                                                <span className={styles.greenPulse} />
                                                MT5 Active
                                            </span>
                                        </div>

                                        <div className={styles.earningsContent}>
                                            <div className={styles.statRow}>
                                                <div className={styles.amountBlock}>
                                                    <span className={styles.amountValue}>&lt; 12ms</span>
                                                    <span className={styles.periodLabel}>Order Latency</span>
                                                </div>
                                                <div className={styles.growthBadge}>
                                                    <span>1,000+ Assets</span>
                                                </div>
                                            </div>

                                            <div className={styles.chartContainer}>
                                                <svg viewBox="0 0 320 100" preserveAspectRatio="none">
                                                    <defs>
                                                        <linearGradient id="stepsEarningsGradArea" x1="0" y1="0" x2="0" y2="1">
                                                            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.45" />
                                                            <stop offset="70%" stopColor="#2563eb" stopOpacity="0.1" />
                                                            <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
                                                        </linearGradient>
                                                    </defs>
                                                    {/* Background Grid Lines */}
                                                    <line x1="0" y1="25" x2="320" y2="25" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
                                                    <line x1="0" y1="55" x2="320" y2="55" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
                                                    <line x1="0" y1="85" x2="320" y2="85" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />

                                                    {/* Luminous Area Fill */}
                                                    <path
                                                        d="M 0,75 C 30,65 50,78 80,50 C 110,25 140,60 170,40 C 200,20 230,45 260,20 C 290,10 305,25 320,15 L 320,100 L 0,100 Z"
                                                        fill="url(#stepsEarningsGradArea)"
                                                    />

                                                    {/* Glowing Stroke */}
                                                    <path
                                                        d="M 0,75 C 30,65 50,78 80,50 C 110,25 140,60 170,40 C 200,20 230,45 260,20 C 290,10 305,25 320,15"
                                                        fill="none"
                                                        stroke="#60a5fa"
                                                        strokeWidth="2.5"
                                                        strokeLinecap="round"
                                                    />

                                                    {/* Peak Point Dot */}
                                                    <circle cx="320" cy="15" r="4" fill="#60a5fa" />
                                                    <circle cx="320" cy="15" r="8" fill="rgba(96, 165, 250, 0.3)" />
                                                </svg>
                                            </div>

                                            <div className={styles.telemetryRow}>
                                                <div className={styles.telemetryItem}>
                                                    <span className={styles.telemetryLabel}>Execution</span>
                                                    <span className={styles.telemetryVal}>STP Direct</span>
                                                </div>
                                                <div className={styles.telemetryDivider} />
                                                <div className={styles.telemetryItem}>
                                                    <span className={styles.telemetryLabel}>Liquidity</span>
                                                    <span className={styles.telemetryVal}>Tier-1 NY4</span>
                                                </div>
                                                <div className={styles.telemetryDivider} />
                                                <div className={styles.telemetryItem}>
                                                    <span className={styles.telemetryLabel}>Uptime</span>
                                                    <span className={styles.telemetryVal}>99.9%</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Step 3 Text */}
                        <div className={styles.rightCol}>
                            <div className={styles.stepText}>
                                <div className={styles.stepTagPill}>STEP 03 // EXECUTION</div>
                                <h3>Explore Algorithmic Trading Tools</h3>
                                <p>
                                    Access institutional trading infrastructure and advanced algorithmic tools. Deploy automated Expert Advisors (EAs),
                                    utilize deep liquidity routing, and manage risk with real-time analytics across global markets.
                                </p>
                                <ul className={styles.stepBulletList}>
                                    <li>
                                        <span className={styles.checkIcon}>✓</span>
                                        <span>Full compatibility with MetaTrader 5 Expert Advisors (EAs) and automated bots</span>
                                    </li>
                                    <li>
                                        <span className={styles.checkIcon}>✓</span>
                                        <span>Ultra-low latency fiber cross-connects to LD4 London &amp; NY4 New York servers</span>
                                    </li>
                                    <li>
                                        <span className={styles.checkIcon}>✓</span>
                                        <span>Professional risk controls with automated stop-loss and limit protections</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div >
        </section >
    );
}
