'use client';

import React from 'react';
import { motion } from 'framer-motion';
import styles from './whatIsTrading.module.scss';
import Button from '@/components/button';

export default function WhatIsTrading() {
    return (
        <section className={styles.whatIsTrading}>
            <div className={styles.glowLeft} />

            <div className={styles.container}>
                <div className={styles.grid}>
                    {/* Left Text Items */}
                    <motion.div
                        className={styles.textCol}
                        initial={{ opacity: 0, x: -35 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <h2>
                            What is <br />
                            <span className={styles.highlight}>Forex trading?</span>
                        </h2>

                        <p>
                            Forex trading is the price speculation of one currency against another. Short for foreign exchange
                            trading, trading the forex markets is conducted through currency pairs <span>(e.g. EUR/USD)</span> where
                            traders buy or sell one currency in terms of another. FIFO Markets facilitates forex trading through a
                            user-friendly platform, offering advanced tools, tight spreads, and deep liquidity for a seamless experience.
                        </p>

                        <div className={styles.buttonAlignment}>
                            <Button text="Learn More" />
                            <button type="button" className={styles.videoBtn}>
                                <svg viewBox="0 0 24 24" fill="currentColor">
                                    <polygon points="5 3 19 12 5 21 5 3" />
                                </svg>
                                <span>Watch Video</span>
                            </button>
                        </div>
                    </motion.div>

                    {/* Right Interactive Vector Visual */}
                    <motion.div
                        className={styles.visualCol}
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <div className={styles.visualCard}>
                            <div className={styles.cardTopBar}>
                                <div className={styles.currencyPairBadge}>
                                    <span className={styles.flagPill}>🇪🇺 🇺🇸</span>
                                    <span className={styles.pairName}>EUR / USD</span>
                                </div>
                                <span className={styles.spreadTag}>Spread: 0.1 Pip</span>
                            </div>

                            {/* Dual Currency Exchange Blocks */}
                            <div className={styles.exchangeGraphic}>
                                <div className={styles.currencyBox}>
                                    <div className={styles.currSymbol}>EUR €</div>
                                    <div className={styles.currLabel}>Base Currency</div>
                                </div>

                                <div className={styles.swapIconWrapper}>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                                        <polyline points="17 1 21 5 17 9" />
                                        <path d="M3 11V9a4 4 0 0 1 4-4h14" />
                                        <polyline points="7 23 3 19 7 15" />
                                        <path d="M21 13v2a4 4 0 0 1-4 4H3" />
                                    </svg>
                                </div>

                                <div className={styles.currencyBox}>
                                    <div className={styles.currSymbol}>USD $</div>
                                    <div className={styles.currLabel}>Quote Currency</div>
                                </div>
                            </div>

                            {/* Live Wave Chart Visual */}
                            <div className={styles.waveChartWrapper}>
                                <div className={styles.waveHeader}>
                                    <span>Live Continuous Market Depth</span>
                                    <span className={styles.livePulse}>● Real-time Rates</span>
                                </div>
                                <svg viewBox="0 0 400 60" preserveAspectRatio="none">
                                    <defs>
                                        <linearGradient id="waveGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                                            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.35" />
                                            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.0" />
                                        </linearGradient>
                                    </defs>
                                    <path
                                        d="M0,45 Q50,15 100,35 T200,10 T300,28 T400,8 L400,60 L0,60 Z"
                                        fill="url(#waveGrad)"
                                    />
                                    <path
                                        d="M0,45 Q50,15 100,35 T200,10 T300,28 T400,8"
                                        fill="none"
                                        stroke="#3b82f6"
                                        strokeWidth="2.5"
                                        strokeLinecap="round"
                                    />
                                </svg>
                            </div>

                            <div className={styles.bottomSpecs}>
                                <div>Market: <span>24 Hours / 5 Days</span></div>
                                <div>Settlement: <span>T+0 Microsecond</span></div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
