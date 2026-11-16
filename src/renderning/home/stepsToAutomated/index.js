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
                        Three Steps To Automated{' '}
                        <span className={styles.highlight}>Wealth Creation</span>
                    </h2>

                    <p className={styles.subtitle}>
                        Start automated trading in under 3 minutes. Choose your plan, connect your funding,
                        and let our institutional AI algorithm work for you 24/7.
                    </p>
                </motion.div>

                {/* ── Crosshair Divider Line ── */}
                <div className={styles.crosshairLine}>
                    <span className={styles.plusMarkerLeft}>+</span>
                    <span className={styles.plusMarkerRight}>+</span>
                </div>

                {/* ── Steps Timeline ── */}
                <div className={styles.timeline}>
                    {/* ════════ STEP 1: Choose Your License ════════ */}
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
                                                <span className={styles.widgetTag}>TIER SELECTION</span>
                                                <h4 className={styles.cardTitle}>Trading Licenses</h4>
                                            </div>
                                            <span className={styles.activePlanBadge}>
                                                <span className={styles.greenPulse} />
                                                Instant Setup
                                            </span>
                                        </div>

                                        <div className={styles.plansGrid}>
                                            {/* Starter */}
                                            <div className={styles.planCol}>
                                                <div className={styles.planTop}>
                                                    <span className={styles.planTag}>STARTER</span>
                                                    <span className={styles.planPrice}>$250</span>
                                                </div>
                                                <ul className={styles.planFeatures}>
                                                    <li>1 Neural Bot</li>
                                                    <li>Major FX Pairs</li>
                                                    <li>Standard Speed</li>
                                                </ul>
                                            </div>

                                            {/* Pro (Active Hero) */}
                                            <div className={`${styles.planCol} ${styles.activePlan}`}>
                                                <div className={styles.popularBadge}>POPULAR</div>
                                                <div className={styles.planTop}>
                                                    <span className={styles.planTag}>PRO ALGO</span>
                                                    <span className={styles.planPrice}>$1,000</span>
                                                </div>
                                                <ul className={styles.planFeatures}>
                                                    <li>3 Neural Bots</li>
                                                    <li>FX + Gold + Indices</li>
                                                    <li>&lt; 20ms High Speed</li>
                                                </ul>
                                            </div>

                                            {/* Elite */}
                                            <div className={styles.planCol}>
                                                <div className={styles.planTop}>
                                                    <span className={styles.planTag}>ELITE VIP</span>
                                                    <span className={styles.planPrice}>$5,000</span>
                                                </div>
                                                <ul className={styles.planFeatures}>
                                                    <li>Unlimited Bots</li>
                                                    <li>All 1,000+ Assets</li>
                                                    <li>Dedicated LD4 Fiber</li>
                                                </ul>
                                            </div>
                                        </div>

                                        <div className={styles.cardFooter}>
                                            <span className={styles.footerNote}>
                                                ✓ Zero hidden subscription fees • One-time activation
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Step 1 Text */}
                        <div className={styles.rightCol}>
                            <div className={styles.stepText}>
                                <div className={styles.stepTagPill}>STEP 01 // SELECTION</div>
                                <h3>Choose Your Trading License</h3>
                                <p>
                                    Select the ideal automated trading plan engineered for your investment capital
                                    and financial targets. Every license includes 24/7 algorithmic execution.
                                </p>
                                <ul className={styles.stepBulletList}>
                                    <li>
                                        <span className={styles.checkIcon}>✓</span>
                                        <span>Instant cloud bot activation with zero manual setup</span>
                                    </li>
                                    <li>
                                        <span className={styles.checkIcon}>✓</span>
                                        <span>Institutional multi-pair coverage (Forex, Metals &amp; Indices)</span>
                                    </li>
                                    <li>
                                        <span className={styles.checkIcon}>✓</span>
                                        <span>Customizable risk controls with automated stop-loss protection</span>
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
                                <div className={styles.stepTagPill}>STEP 02 // FUNDING</div>
                                <h3>Fund Your Account Securely</h3>
                                <p>
                                    Deposit USDT or your preferred crypto instantly via zero-fee blockchain gateways.
                                    Your funds remain 100% in your custody and fully accessible.
                                </p>
                                <ul className={styles.stepBulletList}>
                                    <li>
                                        <span className={styles.checkIcon}>✓</span>
                                        <span>Multi-network blockchain support: TRC20, ERC20 &amp; BEP20</span>
                                    </li>
                                    <li>
                                        <span className={styles.checkIcon}>✓</span>
                                        <span>Tier-1 segregated client accounts with instant balance credit</span>
                                    </li>
                                    <li>
                                        <span className={styles.checkIcon}>✓</span>
                                        <span>Zero lock-in periods — withdraw your deposit &amp; profits anytime</span>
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
                                                <span className={styles.widgetTag}>ENCRYPTED GATEWAY</span>
                                                <h4 className={styles.cardTitle}>Deposit &amp; Activate</h4>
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
                                                <span className={styles.networkLabel}>Network:</span>
                                                <div className={styles.networkPills}>
                                                    <span className={`${styles.netPill} ${styles.activeNet}`}>USDT (TRC20)</span>
                                                    <span className={styles.netPill}>USDT (ERC20)</span>
                                                    <span className={styles.netPill}>BTC / ETH</span>
                                                </div>
                                            </div>

                                            <div className={styles.amountInputRow}>
                                                <div className={styles.inputLeft}>
                                                    <span className={styles.inputLabel}>Deposit Amount</span>
                                                    <span className={styles.amountVal}>2,500.00</span>
                                                </div>
                                                <div className={styles.currencyBadge}>
                                                    <span className={styles.usdtIcon}>₮</span>
                                                    <span>USDT</span>
                                                </div>
                                            </div>

                                            <div className={styles.depositDetailsRow}>
                                                <span>Network Fee: <strong>$0.00 (Zero Fee)</strong></span>
                                                <span>Speed: <strong>Instant (~15 sec)</strong></span>
                                            </div>

                                            <button type="button" className={styles.confirmBtn}>
                                                <span>Confirm &amp; Launch AI Bot</span>
                                                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                                    <line x1="5" y1="12" x2="19" y2="12" />
                                                    <polyline points="12 5 19 12 12 19" />
                                                </svg>
                                            </button>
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

                    {/* ════════ STEP 3: Earn On Autopilot ════════ */}
                    <motion.div
                        className={styles.stepRow}
                        variants={rowVariants}
                        custom={2}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                    >
                        {/* Left Column: Number 03 + Earnings Glass Card */}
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
                                                <span className={styles.widgetTag}>LIVE PERFORMANCE</span>
                                                <h4 className={styles.cardTitle}>Automated Yield</h4>
                                            </div>
                                            <span className={styles.liveTradeBadge}>
                                                <span className={styles.greenPulse} />
                                                Trading Active
                                            </span>
                                        </div>

                                        <div className={styles.earningsContent}>
                                            <div className={styles.statRow}>
                                                <div className={styles.amountBlock}>
                                                    <span className={styles.amountValue}>$14,820.65</span>
                                                    <span className={styles.periodLabel}>Total Net Profit</span>
                                                </div>
                                                <div className={styles.growthBadge}>
                                                    <span>+28.4% APY</span>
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
                                                    <span className={styles.telemetryLabel}>Win Rate</span>
                                                    <span className={styles.telemetryVal}>84.6%</span>
                                                </div>
                                                <div className={styles.telemetryDivider} />
                                                <div className={styles.telemetryItem}>
                                                    <span className={styles.telemetryLabel}>Trades</span>
                                                    <span className={styles.telemetryVal}>1,420+</span>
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
                                <div className={styles.stepTagPill}>STEP 03 // AUTOMATION</div>
                                <h3>Automate &amp; Harvest Profits</h3>
                                <p>
                                    Activate your AI bot with a single tap. Our neural algorithms scan global markets
                                    24/7, executing precision trades and compounding returns directly to your wallet.
                                </p>
                                <ul className={styles.stepBulletList}>
                                    <li>
                                        <span className={styles.checkIcon}>✓</span>
                                        <span>Autonomous round-the-clock trading with sub-20ms execution</span>
                                    </li>
                                    <li>
                                        <span className={styles.checkIcon}>✓</span>
                                        <span>Instant telemetry, Telegram notifications &amp; trade logs</span>
                                    </li>
                                    <li>
                                        <span className={styles.checkIcon}>✓</span>
                                        <span>Automated profit distribution with zero lock-in periods</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
