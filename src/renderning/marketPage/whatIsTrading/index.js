'use client';

import React from 'react';
import { motion } from 'framer-motion';
import styles from '@/renderning/forex/whatIsTrading/whatIsTrading.module.scss';
import Button from '@/components/button';

export default function MarketWhatIsTrading({ data }) {
    if (!data) return null;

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
                            {data.title} <br />
                            <span className={styles.highlight}>{data.highlight}</span>
                        </h2>

                        <p>{data.description}</p>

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
                                    <span className={styles.flagPill}>⚡</span>
                                    <span className={styles.pairName}>
                                        {data.baseAsset?.symbol} / {data.quoteAsset?.symbol}
                                    </span>
                                </div>
                                <span className={styles.spreadTag}>Institutional Spread</span>
                            </div>

                            {/* Dual Asset Exchange Blocks */}
                            <div className={styles.exchangeGraphic}>
                                <div className={styles.currencyBox}>
                                    <div className={styles.currSymbol}>{data.baseAsset?.symbol}</div>
                                    <div className={styles.currLabel}>{data.baseAsset?.label}</div>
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
                                    <div className={styles.currSymbol}>{data.quoteAsset?.symbol}</div>
                                    <div className={styles.currLabel}>{data.quoteAsset?.label}</div>
                                </div>
                            </div>

                            {/* Live Wave Chart Visual */}
                            <div className={styles.waveChartWrapper}>
                                <div className={styles.waveHeader}>
                                    <span>Live Continuous Market Depth</span>
                                    <span className={styles.livePulse}>● Real-time Quotes</span>
                                </div>
                                <svg viewBox="0 0 400 60" preserveAspectRatio="none">
                                    <defs>
                                        <linearGradient id="waveGradMarket" x1="0%" y1="0%" x2="0%" y2="100%">
                                            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.35" />
                                            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.0" />
                                        </linearGradient>
                                    </defs>
                                    <path
                                        d="M0,45 Q50,15 100,35 T200,10 T300,28 T400,8 L400,60 L0,60 Z"
                                        fill="url(#waveGradMarket)"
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
                                <div>Market: <span>{data.specs?.hours}</span></div>
                                <div>Settlement: <span>{data.specs?.settlement}</span></div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
