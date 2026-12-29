'use client';

import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import styles from './expectedMonthly.module.scss';
import Button from '@/components/button';
import SectionTitle from '../sectionTitle';

const STEPS = [10, 100, 200, 300, 400];
const MIN_CLIENTS = 10;
const MAX_CLIENTS = 400;

// Dial scale: 270 degrees, starting at the lower left
const DIAL_START = -225;
const DIAL_SWEEP = 270;
const TICK_COUNT = 109;

const round = (value) => Math.round(value * 100) / 100;

const TICKS = Array.from({ length: TICK_COUNT }, (_, index) => {
    const position = index / (TICK_COUNT - 1);
    const angle = ((DIAL_START + DIAL_SWEEP * position) * Math.PI) / 180;
    const isMajor = index % 9 === 0;
    const inner = isMajor ? 186 : 196;
    const outer = 212;

    return {
        percent: position * 100,
        isMajor,
        x1: round(270 + inner * Math.cos(angle)),
        y1: round(270 + inner * Math.sin(angle)),
        x2: round(270 + outer * Math.cos(angle)),
        y2: round(270 + outer * Math.sin(angle)),
    };
});

const toPercent = (clients) => ((clients - MIN_CLIENTS) / (MAX_CLIENTS - MIN_CLIENTS)) * 100;

export default function ExpectedMonthly() {
    const [tier, setTier] = useState('above50k'); // 'above50k' | 'below50k'
    const [clients, setClients] = useState(10);

    // MultiBank formula: $132/client for Above $50,000, $106/client for Below $50,000
    const ratePerClient = useMemo(() => (tier === 'below50k' ? 106 : 132), [tier]);
    const monthlyIncome = useMemo(() => clients * ratePerClient, [clients, ratePerClient]);

    const progressPercent = toPercent(clients);
    const needleAngle = DIAL_START + (DIAL_SWEEP * progressPercent) / 100;

    const handleSliderChange = (e) => {
        setClients(Number(e.target.value));
    };

    const handleSignup = () => {
        window.open('https://app.fifomarkets.com/login', '_blank');
    };

    return (
        <section className={styles.expectedMonthly} data-nav-tone="dark">
            <div className={`container-md ${styles.inner}`}>
                <div className={styles.calculator}>
                    <div className={styles.controls}>
                        <SectionTitle
                            align="left"
                            eyebrow="CALCULATE YOUR EARNINGS"
                            title="Expected Monthly Deposits"
                            text="Select your projected monthly client deposit volume to estimate your monthly commission rebate."
                        />

                        <div className={styles.toggleGroup}>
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
                        </div>

                        <div className={styles.clients}>
                            <strong>{clients}</strong>
                            <span>total accumulated clients</span>
                        </div>

                        <div className={styles.slider} style={{ '--progress': progressPercent / 100 }}>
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
                            <div className={styles.stepsRow}>
                                {STEPS.map((step) => (
                                    <button
                                        key={step}
                                        type="button"
                                        className={`${styles.stepMark} ${clients === step ? styles.activeStep : ''}`}
                                        style={{ '--mark': toPercent(step) / 100 }}
                                        onClick={() => setClients(step)}
                                        aria-label={`Set clients to ${step}`}
                                    >
                                        {step}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <motion.div
                        className={styles.dial}
                        initial={{ opacity: 0, scale: 0.94 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <svg viewBox="0 0 540 540" aria-hidden="true">
                            {TICKS.map((tick, index) => (
                                <line
                                    key={index}
                                    x1={tick.x1}
                                    y1={tick.y1}
                                    x2={tick.x2}
                                    y2={tick.y2}
                                    strokeWidth={tick.isMajor ? 4 : 2}
                                    strokeLinecap="round"
                                    className={tick.percent <= progressPercent ? styles.tickOn : styles.tick}
                                />
                            ))}
                            <g className={styles.needle} style={{ transform: `rotate(${needleAngle}deg)` }}>
                                <path d="M434 270l44-9v18z" />
                            </g>
                        </svg>
                        <div className={styles.reading}>
                            <strong>${monthlyIncome.toLocaleString('en-US')}</strong>
                            <span>your income per month</span>
                            <em>Rate: ${ratePerClient} / client</em>
                        </div>
                    </motion.div>
                </div>

                <div className={styles.bottomCta}>
                    <div>
                        <h4>Ready to start earning daily commission rebates?</h4>
                        <p>Register as an Introducing Broker in under 3 minutes with zero lock-in contracts.</p>
                    </div>
                    <Button text="Become an IB" onClick={handleSignup} />
                </div>
            </div>
        </section>
    );
}
