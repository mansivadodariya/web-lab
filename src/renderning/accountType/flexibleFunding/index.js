'use client';

import React from 'react';
import { motion } from 'framer-motion';
import styles from './flexibleFunding.module.scss';

const FUNDING_METHODS = [
    {
        name: 'Bank Transfer / Wire',
        sub: 'Global Swift & SEPA wire rails',
        time: '1–2 business days',
        isInstant: false,
        fee: 'None (0%)',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="5" width="20" height="14" rx="2" />
                <line x1="2" y1="10" x2="22" y2="10" />
            </svg>
        ),
    },
    {
        name: 'Debit / Credit Card',
        sub: 'Visa, Mastercard & Maestro',
        time: 'Instant',
        isInstant: true,
        fee: 'None (0%)',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
                <line x1="1" y1="10" x2="23" y2="10" />
            </svg>
        ),
    },
    {
        name: 'E-Wallets',
        sub: 'Skrill, Neteller, Perfect Money',
        time: 'Instant',
        isInstant: true,
        fee: 'None (0%)',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 12V8H6a2 2 0 0 1-2-2c0-1.1.9-2 2-2h12v4" />
                <path d="M4 6v12c0 1.1.9 2 2 2h14v-4" />
                <path d="M18 12a2 2 0 0 0-2 2c0 1.1.9 2 2 2h4v-4h-4z" />
            </svg>
        ),
    },
    {
        name: 'Crypto & Local Payment Rails',
        sub: 'USDT (TRC20/BEP20), BTC, ETH & Local UPI',
        time: 'Instant (< 5 mins)',
        isInstant: true,
        fee: 'None (0%)',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" />
                <line x1="12" y1="6" x2="12" y2="8" />
                <line x1="12" y1="16" x2="12" y2="18" />
            </svg>
        ),
    },
];

export default function FlexibleFunding() {
    return (
        <section className={styles.flexibleFunding}>
            <div className={styles.container}>
                {/* Title */}
                <div className={styles.sectionTitle}>
                    <motion.div
                        className={styles.badge}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        Frictionless Capital
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
                        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.75, delay: 0.1 }}
                    >
                        Fast, flexible funding.
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.65, delay: 0.2 }}
                    >
                        Fund your trading account instantaneously with zero transaction fees and multi-currency support.
                    </motion.p>
                </div>

                {/* Table Card */}
                <motion.div
                    className={styles.tableCard}
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <div className={styles.tableWrapper}>
                        <table className={styles.table}>
                            <thead>
                                <tr>
                                    <th>Method</th>
                                    <th>Processing Time</th>
                                    <th>Fee</th>
                                </tr>
                            </thead>
                            <tbody>
                                {FUNDING_METHODS.map((method, index) => (
                                    <tr key={index}>
                                        <td>
                                            <div className={styles.methodCol}>
                                                <div className={styles.methodIcon}>{method.icon}</div>
                                                <div className={styles.methodInfo}>
                                                    <span className={styles.methodName}>{method.name}</span>
                                                    <span className={styles.methodSub}>{method.sub}</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            {method.isInstant ? (
                                                <span className={styles.instantBadge}>
                                                    <span className={styles.dot} />
                                                    {method.time}
                                                </span>
                                            ) : (
                                                <span>{method.time}</span>
                                            )}
                                        </td>
                                        <td>
                                            <span className={styles.noneBadge}>{method.fee}</span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Withdrawal Guarantee Note */}
                    <motion.div
                        className={styles.withdrawalNote}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                    >
                        <div className={styles.iconWrap}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="12" cy="12" r="10" />
                                <polyline points="12 6 12 12 16 14" />
                            </svg>
                        </div>
                        <p>
                            Withdrawals are processed within <strong>24 business hours</strong> back to the original funding source.
                        </p>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
