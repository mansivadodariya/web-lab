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
    hidden: { opacity: 0, y: 35 },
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
                    <h2 className={styles.title}>
                        Three Steps To Automated<br />
                        <span>
                            Wealth Creation
                        </span>
                    </h2>
                    <p className={styles.subtitle}>
                        Fifo Markets unifies AI trading, blockchain infrastructure, centralized and decentralized
                        finance, digital payments, and passive income systems into one scalable ecosystem.
                    </p>
                </motion.div>

                {/* ── Crosshair Divider Line ── */}
                <div className={styles.crosshairLine}>
                    <span className={styles.plusMarkerLeft}>+</span>
                    <span className={styles.plusMarkerRight}>+</span>
                </div>

                {/* ── Steps Timeline ── */}
                <div className={styles.timeline}>
                    {/* ── STEP 1: Choose Your License ── */}
                    <motion.div
                        className={styles.stepRow}
                        variants={rowVariants}
                        custom={0}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                    >
                        {/* Left Column: Number 01 + Plans Card + Semi-Circle */}
                        <div className={styles.leftCol}>
                            <div className={styles.cardComposite}>
                                <div className={styles.stepNumber}>01</div>
                                <div className={styles.cardWrapper}>
                                    <div className={styles.whiteCard}>
                                        <h4 className={styles.cardTitle}>Plans</h4>
                                        <div className={styles.plansGrid}>
                                            {/* Basic */}
                                            <div className={styles.planCol}>
                                                <div className={styles.planTag}>BASIC</div>
                                                <div className={styles.skeletonLines}>
                                                    <div className={styles.line} />
                                                    <div className={styles.line} />
                                                    <div className={styles.line} />
                                                    <div className={styles.line} />
                                                    <div className={styles.line} />
                                                </div>
                                            </div>

                                            {/* Pro (Active Hero) */}
                                            <div className={`${styles.planCol} ${styles.activePlan}`}>
                                                <div className={styles.planTag}>PRO</div>
                                                <div className={styles.skeletonLines}>
                                                    <div className={styles.line} />
                                                    <div className={styles.line} />
                                                    <div className={styles.line} />
                                                    <div className={styles.line} />
                                                    <div className={styles.line} />
                                                </div>
                                            </div>

                                            {/* Elite */}
                                            <div className={styles.planCol}>
                                                <div className={styles.planTag}>ELITE</div>
                                                <div className={styles.skeletonLines}>
                                                    <div className={styles.line} />
                                                    <div className={styles.line} />
                                                    <div className={styles.line} />
                                                    <div className={styles.line} />
                                                    <div className={styles.line} />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className={styles.semiCircle} />
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Step 1 Text */}
                        <div className={styles.rightCol}>
                            <div className={styles.stepText}>
                                <h3>Choose Your License</h3>
                                <p>
                                    Select the ideal Fifo Markets AI trading plan based on your investment goals
                                    and capital size.
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    {/* ── Connector Row 1 (Curved Dotted Arrow 1) ── */}
                    <div className={styles.connectorRow}>
                        <div className={styles.arrowBox1}>
                            <svg viewBox="0 0 130 80" fill="none">
                                <path
                                    d="M 18,8 C 38,48 78,35 108,68"
                                    stroke="rgba(255, 255, 255, 0.85)"
                                    strokeWidth="2"
                                    strokeDasharray="5 5"
                                    strokeLinecap="round"
                                />
                                <polygon points="103,76 114,70 110,60" fill="#FFFFFF" />
                            </svg>
                        </div>
                    </div>

                    {/* ── STEP 2: Fund Your Account ── */}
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
                                <h3>Fund Your Account</h3>
                                <p>
                                    Deposit USDT securely into the Fifo Markets ecosystem and activate AI-powered
                                    automation.
                                </p>
                            </div>
                        </div>

                        {/* Right Column: Number 02 + Deposit Card + Semi-Circle */}
                        <div className={styles.cardColRight}>
                            <div className={styles.cardComposite}>
                                <div className={styles.stepNumber}>02</div>
                                <div className={styles.cardWrapper}>
                                    <div className={styles.whiteCard}>
                                        <h4 className={styles.cardTitle}>Deposit</h4>
                                        <div className={styles.depositContent}>
                                            <div className={styles.amountInputRow}>
                                                <span className={styles.inputPlaceholder}>AMOUNT</span>
                                                <span className={styles.currencyBadge}>USDT</span>
                                            </div>
                                            <button type="button" className={styles.confirmBtn}>
                                                Confirm Deposit
                                            </button>
                                            <div className={styles.depositSkeleton}>
                                                <div className={styles.line} />
                                                <div className={styles.line} />
                                                <div className={styles.line} />
                                                <div className={styles.line} />
                                            </div>
                                        </div>
                                    </div>
                                    <div className={styles.semiCircle} />
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* ── Connector Row 2 (Curved Dotted Arrow 2) ── */}
                    <div className={styles.connectorRow}>
                        <div className={styles.arrowBox2}>
                            <svg viewBox="0 0 130 80" fill="none">
                                <path
                                    d="M 112,8 C 92,48 52,35 22,68"
                                    stroke="rgba(255, 255, 255, 0.85)"
                                    strokeWidth="2"
                                    strokeDasharray="5 5"
                                    strokeLinecap="round"
                                />
                                <polygon points="20,60 16,70 27,76" fill="#FFFFFF" />
                            </svg>
                        </div>
                    </div>

                    {/* ── STEP 3: Earn On Autopilot ── */}
                    <motion.div
                        className={styles.stepRow}
                        variants={rowVariants}
                        custom={2}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                    >
                        {/* Left Column: Number 03 + Earnings Card + Semi-Circle */}
                        <div className={styles.leftCol}>
                            <div className={styles.cardComposite}>
                                <div className={styles.stepNumber}>03</div>
                                <div className={styles.cardWrapper}>
                                    <div className={styles.whiteCard}>
                                        <h4 className={styles.cardTitle}>Earnings</h4>
                                        <div className={styles.earningsContent}>
                                            <div className={styles.statRow}>
                                                <span className={styles.amountValue}>$12,587.47</span>
                                                <span className={styles.periodLabel}>Last 30 Days</span>
                                            </div>
                                            <div className={styles.chartContainer}>
                                                <svg viewBox="0 0 260 90" preserveAspectRatio="none">
                                                    <defs>
                                                        <linearGradient id="earningsGreenGradArea" x1="0" y1="0" x2="0" y2="1">
                                                            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.75" />
                                                            <stop offset="65%" stopColor="#3b82f6" stopOpacity="0.2" />
                                                            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.02" />
                                                        </linearGradient>
                                                    </defs>
                                                    {/* Background Grid Lines */}
                                                    <line x1="0" y1="20" x2="260" y2="20" stroke="#F0F1F3" strokeDasharray="3 3" />
                                                    <line x1="0" y1="50" x2="260" y2="50" stroke="#F0F1F3" strokeDasharray="3 3" />
                                                    <line x1="0" y1="75" x2="260" y2="75" stroke="#F0F1F3" strokeDasharray="3 3" />
                                                    <line x1="65" y1="0" x2="65" y2="90" stroke="#F0F1F3" strokeDasharray="3 3" />
                                                    <line x1="130" y1="0" x2="130" y2="90" stroke="#F0F1F3" strokeDasharray="3 3" />
                                                    <line x1="195" y1="0" x2="195" y2="90" stroke="#F0F1F3" strokeDasharray="3 3" />

                                                    {/* Area Fill */}
                                                    <path
                                                        d="M 0,55 C 20,50 30,75 45,75 C 60,75 75,20 105,20 C 135,20 150,55 175,55 C 200,55 215,25 240,25 L 260,30 L 260,90 L 0,90 Z"
                                                        fill="url(#earningsGreenGradArea)"
                                                    />

                                                    {/* Glowing Stroke */}
                                                    <path
                                                        d="M 0,55 C 20,50 30,75 45,75 C 60,75 75,20 105,20 C 135,20 150,55 175,55 C 200,55 215,25 240,25 L 260,30"
                                                        fill="none"
                                                        stroke="#3b82f6"
                                                        strokeWidth="2.5"
                                                        strokeLinecap="round"
                                                    />
                                                </svg>
                                            </div>
                                        </div>
                                    </div>
                                    <div className={styles.semiCircle} />
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Step 3 Text */}
                        <div className={styles.rightCol}>
                            <div className={styles.stepText}>
                                <h3>Earn On Autopilot</h3>
                                <p>
                                    Generate trading profits, referral rewards, residual income, and ecosystem
                                    incentives automatically.
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
