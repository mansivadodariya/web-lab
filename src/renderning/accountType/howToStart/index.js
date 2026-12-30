'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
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
        subtext: 'Connect to deep institutional liquidity with true raw spreads from 0.0 pips and leverage up to 1:500.',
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
    const panelRef = useRef(null);

    // Below 1025px the panel sits under the list, so bring it into view when a step is tapped
    const selectStep = (index) => {
        setActiveStepIndex(index);
        if (window.matchMedia('(max-width: 1024px)').matches) {
            panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    };

    const handleSignup = () => {
        window.open('https://app.fifomarkets.com/login', '_blank');
    };

    return (
        <section className={styles.howToStart} data-nav-tone="light">
            <div className="container-md">
                <div className={styles.sectionHeader}>
                    <motion.h2
                        initial={{ opacity: 0, y: 28 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                    >
                        How to <br />
                        get started
                    </motion.h2>
                    <Button text="Open a Live Account" onClick={handleSignup} />
                </div>

                <div className={styles.layout}>
                    <ol className={styles.steps}>
                        {STEPS.map((s, index) => (
                            <motion.li
                                key={s.step}
                                initial={{ opacity: 0, y: 22 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                            >
                                <button
                                    type="button"
                                    className={index === activeStepIndex ? styles.active : ''}
                                    aria-pressed={index === activeStepIndex}
                                    aria-controls="start-step-panel"
                                    onClick={() => selectStep(index)}
                                >
                                    <span className={styles.number}>{s.step}</span>
                                    <span className={styles.stepText}>
                                        <strong>{s.title}</strong>
                                        <span>{s.desc}</span>
                                    </span>
                                </button>
                            </motion.li>
                        ))}
                    </ol>

                    <motion.div
                        id="start-step-panel"
                        ref={panelRef}
                        className={styles.stage}
                        aria-live="polite"
                        initial={{ opacity: 0, y: 34 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <Image
                            className={styles.pillar}
                            src="/assets/images/accountTypes/pillar-close.webp"
                            alt=""
                            width={540}
                            height={760}
                            sizes="330px"
                        />

                        <AnimatePresence mode="wait" initial={false}>
                            <motion.div
                                key={activeStep.step}
                                className={styles.stageContent}
                                initial={{ opacity: 0, y: 14 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.3 }}
                            >
                                <div>
                                    <h3>{activeStep.headline}</h3>
                                    <p>{activeStep.subtext}</p>
                                </div>

                                <div className={styles.lower}>
                                    <div className={styles.window}>
                                        <div className={styles.windowTitle}>FIFO Markets Terminal • {activeStep.mockupData.title}</div>
                                        {[
                                            [activeStep.mockupData.field1, 'Active'],
                                            [activeStep.mockupData.field2, 'Verified'],
                                            [activeStep.mockupData.field3, 'Live'],
                                        ].map(([field, status]) => (
                                            <div key={field} className={styles.windowRow}>
                                                <span>{field}</span>
                                                <b>{status}</b>
                                            </div>
                                        ))}
                                    </div>
                                    <ul className={styles.badges}>
                                        {activeStep.badges.map((badge) => (
                                            <li key={badge}>{badge}</li>
                                        ))}
                                    </ul>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
