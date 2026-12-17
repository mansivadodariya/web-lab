'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './howToStart.module.scss';
import Button from '@/components/button';

const STEPS = [
    {
        step: 1,
        title: 'Create Account',
        desc: 'Sign up online with your basic details and get quick access to our secure trading platform.',
        headline: 'Create Your Trading Account',
        subtext: 'Sign up online with your basic details and get quick access to our secure trading platform in minutes.',
        badges: ['Instant Verification', '256-bit Security', 'Zero Setup Fees'],
        mockupData: {
            title: 'Account Registration',
            field1: 'Status: Ready for Activation',
            field2: 'Platform: All Devices Supported',
            field3: 'Trading Portal: Client Dashboard',
        },
    },
    {
        step: 2,
        title: 'Fund Safely',
        desc: 'Deposit money through your preferred payment method with complete safety.',
        headline: 'Fund Your Account Safely',
        subtext: 'Deposit money through your preferred payment method with complete safety and 0% deposit fees.',
        badges: ['0% Deposit Fees', 'Multiple Payment Methods', 'Segregated Client Funds'],
        mockupData: {
            title: 'Account Funding Gateway',
            field1: 'Security: Bank-Grade Protection',
            field2: 'Deposit Fee: 0.00%',
            field3: 'Processing: Instant & Secure',
        },
    },
    {
        step: 3,
        title: 'Choose Pair',
        desc: 'Pick from major, minor, or exotic pairs based on your strategy and market movement.',
        headline: 'Choose Your Currency Pair',
        subtext: 'Pick from major, minor, or exotic pairs based on your strategy and global market movement.',
        badges: ['60+ FX Pairs', 'Majors, Minors & Exotics', 'Real-Time Market Quotes'],
        mockupData: {
            title: 'Forex Pair Selection',
            field1: 'Currency Pairs: 60+ Available',
            field2: 'Spreads: From 0.0 Pips',
            field3: 'Market: 24/5 Live Pricing',
        },
    },
    {
        step: 4,
        title: 'Start Trading',
        desc: 'Use our real-time data, analysis tools, and expert support to place trades confidently.',
        headline: 'Start Trading with Smart Tools',
        subtext: 'Use our real-time data, analysis tools, tight spreads, and expert support to place trades confidently.',
        badges: ['Smart Trading Tools', 'Real-Time Market Data', 'Dedicated Support'],
        mockupData: {
            title: 'Live Order Execution',
            field1: 'Order Type: Market Execution',
            field2: 'Raw Spread: 0.0 Pips',
            field3: 'Leverage: Up to 1:500',
        },
    },
];

export default function HowToStart({ steps = STEPS } = {}) {
    const stepList = steps && steps.length > 0 ? steps : STEPS;
    const [activeStepIndex, setActiveStepIndex] = useState(0);
    const activeStep = stepList[activeStepIndex] || stepList[0];

    return (
        <section className={styles.cardSection}>
            <div className={styles.glowAmbient} />

            <div className={styles.container} data-forex-container>
                {/* Header */}
                <div className={styles.sectionHeader}>
                    <motion.h2
                        initial={{ opacity: 0, y: 35 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        How to Start <br />
                        <span className={styles.highlight}>Trading with FIFO Markets</span>
                    </motion.h2>

                    <motion.div
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >
                        <Button href="https://client.fifomarkets.com/login" external text="Start Trading" />
                    </motion.div>
                </div>

                {/* Main Interactive Screen Box */}
                <motion.div
                    className={styles.mainBox} data-forex-card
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
                                <h3>
                                    Step 0{activeStep.step}: <span>{activeStep.headline}</span>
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
                    {stepList.map((s, index) => {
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
                                <button type="button" className={styles.stepBtn} data-forex-step aria-pressed={isActive}>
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
