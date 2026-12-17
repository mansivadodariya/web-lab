'use client';

import React from 'react';
import { motion } from 'framer-motion';
import styles from './instrumentsPricing.module.scss';

const PRICING_DATA = [
    {
        category: 'Majors',
        examples: 'EUR/USD, GBP/USD, USD/JPY',
        spread: '0.0 Pips*',
        leverage: 'Up to 1:500',
    },
    {
        category: 'Minors',
        examples: 'EUR/GBP, AUD/NZD, GBP/JPY',
        spread: '0.6 Pips',
        leverage: 'Up to 1:500',
    },
    {
        category: 'Exotics',
        examples: 'USD/TRY, USD/ZAR, USD/MXN',
        spread: '1.8 Pips',
        leverage: 'Up to 1:500',
    },
];

export default function InstrumentsPricing() {
    return (
        <section className={styles.instrumentsPricing} id="pricing">
            <div className={styles.glowAmbient} />

            <div className={styles.container} data-forex-container>
                {/* Title */}
                <motion.div
                    className={styles.title}
                    initial={{ opacity: 0, y: 35, filter: 'blur(6px)' }}
                    whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2>
                        Instruments &amp; <span className={styles.highlight}>Pricing</span>
                    </h2>
                </motion.div>

                {/* Table */}
                <motion.div
                    className={styles.tableUi} data-forex-card
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th>Category</th>
                                <th>Examples</th>
                                <th>Spread From</th>
                                <th>Typical Leverage</th>
                            </tr>
                        </thead>
                        <tbody>
                            {PRICING_DATA.map((row) => (
                                <tr key={row.category}>
                                    <td className={styles.categoryCell}>{row.category}</td>
                                    <td className={styles.examplesCell}>{row.examples}</td>
                                    <td>
                                        <span className={styles.spreadPill}>{row.spread}</span>
                                    </td>
                                    <td className={styles.leverageCell}>{row.leverage}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </motion.div>

                {/* Note Container */}
                <motion.div
                    className={styles.noteContainer}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                >
                    <div className={styles.iconCircle}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="10" />
                            <polyline points="12 6 12 12 16 14" />
                        </svg>
                    </div>
                    <div className={styles.noteText}>
                        <span>Trading hours:</span> 24 hours a day, Monday–Friday (server time GMT+3 / GMT+2 DST).
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
