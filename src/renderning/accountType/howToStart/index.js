'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './howToStart.module.scss';
import Button from '@/components/button';

const STEPS = [
    {
        step: 1,
        title: 'Register',
        desc: 'Create your FIFO Markets account in minutes with your email and basic details.',
        headline: 'Create your account in minutes',
        subtext: 'Get immediate access to institutional markets with our swift, 256-bit SSL encrypted onboarding process.',
        badges: ['Instant Verification', '256-bit Security', 'Zero Setup Fees'],
        mockupData: {
            title: 'Account Registration',
            field1: 'Status: Ready for Activation',
            field2: 'Platform: MT5 / WebTrader / Mobile',
            field3: 'Trading Portal: Client Dashboard',
        },
    },
    {
        step: 2,
        title: 'Verify',
        desc: 'Complete quick identity verification (KYC) by uploading a valid ID and proof of address.',
        headline: 'Automated 2-Minute KYC',
        subtext: 'Comply with tier-1 international regulatory standards with automated AI biometric verification.',
        badges: ['AI Document Scanning', 'Tier-1 Compliance', 'Encrypted Vault'],
        mockupData: {
            title: 'Identity Verification',
            field1: 'ID Check: Passed in 90 Secs',
            field2: 'Compliance: Institutional Grade',
            field3: 'Account Tier: Fully Unlocked',
        },
    },
    {
        step: 3,
        title: 'Fund',
        desc: 'Deposit instantly via bank transfer, card, or e-wallet, starting from as little as $50.',
        headline: 'Instant Multi-Rail Funding',
        subtext: 'Deposit effortlessly via USDT (TRC-20, BEP-20, ERC-20), bank wire, or Visa/Mastercard with 0% fees.',
        badges: ['0% Deposit Fees', 'Instant Crypto Rails', 'Segregated Bank Vaults'],
        mockupData: {
            title: 'Deposit Gateway',
            field1: 'Method: USDT / Visa / Wire',
            field2: 'Deposit Fee: 0.00%',
            field3: 'Processing: Instant On-Chain',
        },
    },
    {
        step: 4,
        title: 'Trade',
        desc: 'Launch MT5, WebTrader, or the mobile app and place your first trade.',
        headline: 'Execute With Microsecond Speed',
        subtext: 'Connect to deep institutional liquidity with true raw spreads from 0.0 pips and leverage up to 1:1000.',
        badges: ['< 12ms Execution', 'Zero Requotes', '80+ FX Currency Pairs'],
        mockupData: {
            title: 'Live Order Execution',
            field1: 'Order Type: Market Execution (NDD)',
            field2: 'Raw Spread: 0.0 Pips',
            field3: 'Latency: 9.4ms (Equinix NY4)',
        },
    },
];

export default function HowToStart() {
    const [activeStepIndex, setActiveStepIndex] = useState(0);
    const activeStep = STEPS[activeStepIndex];

    const handleSignup = () => {
        window.open('https://portal.yumeprime.com/signup?wallet_id=YPF0051', '_blank');
    };

    return (
        <section className={styles.cardSection}>
            <div className={styles.container}>
                {/* Header */}
                <div className={styles.sectionHeader}>
                    <motion.h2
                        initial={{ opacity: 0, y: 35 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        How to <br />
                        <span className={styles.highlight}>get started</span>
                    </motion.h2>

                    <motion.div
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >
                        <Button text="Open a Live Account" onClick={handleSignup} />
                    </motion.div>
                </div>

                {/* Main Interactive Screen Box */}
                <motion.div
                    className={styles.mainBox}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.85 }}
                >
                    <div className={styles.ambientBackdrop} />

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeStep.step}
                            className={styles.screenContent}
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -15 }}
                            transition={{ duration: 0.4 }}
                        >
                            <div className={styles.screenText}>
                                <span className={styles.stepCounter}>STEP 0{activeStep.step}</span>
                                <h3>
                                    {activeStep.title}: <span>{activeStep.headline}</span>
                                </h3>
                                <p>{activeStep.subtext}</p>
                                <div className={styles.stepBadges}>
                                    {activeStep.badges.map((badge) => (
                                        <div key={badge} className={styles.badgeItem}>
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                                <polyline points="20 6 9 17 4 12" />
                                            </svg>
                                            <span>{badge}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className={styles.screenVisual}>
                                <div className={styles.mockupWindow}>
                                    <div className={styles.windowTop}>
                                        <span className={`${styles.dot} ${styles.red}`} />
                                        <span className={`${styles.dot} ${styles.yellow}`} />
                                        <span className={`${styles.dot} ${styles.green}`} />
                                        <span className={styles.windowTitle}>FIFO Markets Terminal • {activeStep.mockupData.title}</span>
                                    </div>
                                    <div className={styles.mockupCard}>
                                        <div className={styles.mockupRow}>
                                            <span>{activeStep.mockupData.field1}</span>
                                            <span className={styles.mockupHighlight}>Active</span>
                                        </div>
                                        <div className={styles.mockupRow}>
                                            <span>{activeStep.mockupData.field2}</span>
                                            <span className={styles.mockupHighlight}>Verified</span>
                                        </div>
                                        <div className={styles.mockupRow}>
                                            <span>{activeStep.mockupData.field3}</span>
                                            <span className={styles.mockupHighlight}>Live</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </motion.div>

                {/* 4 Step Selector Buttons */}
                <div className={styles.stepGrid}>
                    {STEPS.map((s, index) => {
                        const isActive = index === activeStepIndex;

                        return (
                            <motion.div
                                key={s.step}
                                className={`${styles.stepItem} ${isActive ? styles.activeStep : ''}`}
                                onClick={() => setActiveStepIndex(index)}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                <button type="button" className={styles.stepBtn}>
                                    STEP {s.step}
                                </button>
                                <h3>{s.title}</h3>
                                <p>{s.desc}</p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
