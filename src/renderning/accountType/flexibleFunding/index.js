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
                <path d="M3 10 12 4l9 6M5 10v8M10 10v8M14 10v8M19 10v8M3 20h18" />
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
        name: 'Local Payment Rails',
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

const rise = (delay = 0) => ({
    initial: { opacity: 0, y: 26 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] },
});

export default function FlexibleFunding() {
    return (
        <section className={styles.flexibleFunding} data-nav-tone="light">
            <div className={`container-md ${styles.layout}`}>
                <motion.div {...rise()}>
                    <div className={styles.eyebrow}>Frictionless Capital</div>
                    <h2>Fast, flexible funding.</h2>
                    <p className={styles.intro}>
                        Fund your trading account instantaneously with zero transaction fees and multi-currency support.
                    </p>
                    <div className={styles.withdrawal}>
                        <span aria-hidden="true">24</span>
                        <p>
                            Withdrawals are processed within <strong>24 business hours</strong> back to the original funding source.
                        </p>
                    </div>
                </motion.div>

                <motion.table className={styles.table} {...rise(0.1)}>
                    <thead>
                        <tr>
                            <th scope="col">Method</th>
                            <th scope="col">Processing time</th>
                            <th scope="col">Fee</th>
                        </tr>
                    </thead>
                    <tbody>
                        {FUNDING_METHODS.map((method) => (
                            <tr key={method.name}>
                                <th scope="row">
                                    <div className={styles.method}>
                                        <span className={styles.icon} aria-hidden="true">{method.icon}</span>
                                        <span>
                                            {method.name}
                                            <small>{method.sub}</small>
                                        </span>
                                    </div>
                                </th>
                                <td data-label="Processing time" className={method.isInstant ? styles.instant : ''}>{method.time}</td>
                                <td data-label="Fee">{method.fee}</td>
                            </tr>
                        ))}
                    </tbody>
                </motion.table>
            </div>
        </section>
    );
}
