'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import styles from '@/renderning/forex/bestPlatforms/bestPlatforms.module.scss';

const CHECKLIST = [
    'Advanced charting tools and built-in technical indicators',
    'One-click execution and multiple order types (Market, Limit, Stop)',
    'Automated trading via Expert Advisors and trading bots',
    'Browser-based WebTrader with no download required',
    'Full mobile trading apps on iOS and Android with live alerts',
];

const PLATFORMS = ['MetaTrader 5', 'WebTrader', 'Mobile App', 'cTrader'];

export default function MarketBestPlatforms({ marketName = 'Markets' }) {
    const [activePlatform, setActivePlatform] = useState('MetaTrader 5');

    return (
        <section className={styles.bestPlatforms}>
            <div className={styles.glowAmbient} />

            <div className={styles.container}>
                <div className={styles.platformsGrid}>
                    {/* Left Title Column */}
                    <motion.div
                        className={styles.titleCol}
                        initial={{ opacity: 0, x: -35 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2>
                            Best Platforms <br />
                            <span className={styles.highlight}>to Trade {marketName}</span>
                        </h2>

                        <p>
                            Trade {marketName} on MT5, WebTrader, and the FIFO Markets mobile app with the same pricing and
                            ultra-low latency execution standard across every device.
                        </p>

                        <div className={styles.platformTabs}>
                            {PLATFORMS.map((platform) => (
                                <button
                                    key={platform}
                                    type="button"
                                    className={`${styles.tab} ${activePlatform === platform ? styles.activeTab : ''}`}
                                    onClick={() => setActivePlatform(platform)}
                                >
                                    {platform}
                                </button>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right Checklist Column */}
                    <div className={styles.checklistCol}>
                        {CHECKLIST.map((item, index) => (
                            <motion.div
                                key={item}
                                className={styles.checkItem}
                                initial={{ opacity: 0, x: 35 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                <div className={styles.iconWrapper}>
                                    <svg viewBox="0 0 12 11" fill="currentColor">
                                        <path
                                            fillRule="evenodd"
                                            clipRule="evenodd"
                                            d="M10.4479 0.266813L3.48678 6.98487L1.63956 5.01126C1.29928 4.69042 0.764561 4.67098 0.375673 4.9432C-0.00349415 5.22515 -0.110439 5.72098 0.122894 6.11959L2.31039 9.67792C2.52428 10.0085 2.89373 10.2127 3.31178 10.2127C3.71039 10.2127 4.08956 10.0085 4.30345 9.67792C4.65345 9.221 11.3326 1.25848 11.3326 1.25848C12.2076 0.364036 11.1479 -0.423464 10.4479 0.257091V0.266813Z"
                                        />
                                    </svg>
                                </div>
                                <span>{item}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
