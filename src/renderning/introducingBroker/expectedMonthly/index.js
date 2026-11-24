'use client';

import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import styles from './expectedMonthly.module.scss';
import Button from '@/components/button';

const STEPS = [10, 100, 200, 300, 400];
const MIN_CLIENTS = 10;
const MAX_CLIENTS = 400;

export default function ExpectedMonthly() {
    const [tier, setTier] = useState('above50k'); // 'above50k' | 'below50k'
    const [clients, setClients] = useState(10);

    // MultiBank formula: $132/client for Above $50,000, $106/client for Below $50,000
    const ratePerClient = useMemo(() => (tier === 'below50k' ? 106 : 132), [tier]);
    const monthlyIncome = useMemo(() => clients * ratePerClient, [clients, ratePerClient]);

    // Percentage for custom slider progress track
    const progressPercent = useMemo(() => {
        return Math.min(100, Math.max(0, ((clients - MIN_CLIENTS) / (MAX_CLIENTS - MIN_CLIENTS)) * 100));
    }, [clients]);

    const handleSliderChange = (e) => {
        setClients(Number(e.target.value));
    };

    const handleSignup = () => {
        window.open('https://client.fifomarkets.com/login', '_blank');
    };

    return (
        <section className={styles.expectedMonthly}>
            <div className="container-xl">
                <div className={styles.calculatorCard}>
                    {/* Header Section */}
                    <div className={styles.header}>
                        <motion.div
                            className={styles.eyebrow}
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <span>CALCULATE YOUR EARNINGS</span>
                        </motion.div>

                        <motion.h2
                            className={styles.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                        >
                            Expected Monthly Deposits
                        </motion.h2>

                        <motion.p
                            className={styles.subtitle}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.15 }}
                        >
                            Select your projected monthly client deposit volume to estimate your monthly commission rebate.
                        </motion.p>

                        {/* Tier Toggle Switcher */}
                        <motion.div
                            className={styles.toggleGroup}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            <button
                                type="button"
                                className={`${styles.toggleBtn} ${tier === 'above50k' ? styles.active : ''}`}
                                onClick={() => setTier('above50k')}
                                aria-pressed={tier === 'above50k'}
                            >
                                Above $50,000
                            </button>
                            <button
                                type="button"
                                className={`${styles.toggleBtn} ${tier === 'below50k' ? styles.active : ''}`}
                                onClick={() => setTier('below50k')}
                                aria-pressed={tier === 'below50k'}
                            >
                                Below $50,000
                            </button>
                        </motion.div>
                    </div>

                    {/* Calculator Main Interactive Row */}
                    <motion.div
                        className={styles.calculatorRow}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.25 }}
                    >
                        {/* 1. Left: Total Accumulated Clients */}
                        <div className={styles.clientsCard}>
                            <div className={styles.statNumber}>{clients}</div>
                            <div className={styles.statLabel}>total accumulated clients</div>
                        </div>

                        {/* 2. Center: Slider & Marks */}
                        <div className={styles.sliderSection}>
                            <div className={styles.sliderTrackWrapper}>
                                <div
                                    className={styles.progressFill}
                                    style={{ width: `${progressPercent}%` }}
                                />
                                <input
                                    type="range"
                                    min={MIN_CLIENTS}
                                    max={MAX_CLIENTS}
                                    step={1}
                                    value={clients}
                                    onChange={handleSliderChange}
                                    className={styles.rangeInput}
                                    aria-label="Total accumulated clients slider"
                                />
                            </div>

                            {/* Step Marks (10, 100, 200, 300, 400) */}
                            <div className={styles.stepsRow}>
                                {STEPS.map((step) => (
                                    <button
                                        key={step}
                                        type="button"
                                        className={`${styles.stepMark} ${clients === step ? styles.activeStep : ''}`}
                                        onClick={() => setClients(step)}
                                        aria-label={`Set clients to ${step}`}
                                    >
                                        {step}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* 3. Divider: Double Chevron */}
                        <div className={styles.arrowWrapper} aria-hidden="true">
                            <svg
                                width="32"
                                height="32"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <polyline points="7 18 13 12 7 6" />
                                <polyline points="13 18 19 12 13 6" />
                            </svg>
                        </div>

                        {/* 4. Right: Your Income Per Month */}
                        <div className={styles.incomeCard}>
                            <div className={styles.incomeNumber}>
                                ${monthlyIncome.toLocaleString()}
                            </div>
                            <div className={styles.statLabel}>your income per month</div>
                            <div className={styles.rateBadge}>
                                <span>Rate: ${ratePerClient} / client</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Bottom CTA Banner */}
                    <div className={styles.bottomCta}>
                        <div className={styles.ctaText}>
                            <h4>Ready to start earning daily commission rebates?</h4>
                            <p>Register as an Introducing Broker in under 3 minutes with zero lock-in contracts.</p>
                        </div>
                        <div className={styles.ctaAction}>
                            <Button text="Become an IB" onClick={handleSignup} />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
