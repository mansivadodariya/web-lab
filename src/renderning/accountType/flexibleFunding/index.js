'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import styles from './flexibleFunding.module.scss';

const FUNDING_METHODS = [
    {
        name: 'Bank Transfer / Wire',
        sub: 'Global Swift & SEPA wire rails',
        time: '1–2 business days',
        isInstant: false,
        fee: 'None (0%)',
        art: 'bank',
    },
    {
        name: 'Debit / Credit Card',
        sub: 'Visa, Mastercard & Maestro',
        time: 'Instant',
        isInstant: true,
        fee: 'None (0%)',
        art: 'card',
    },
    {
        name: 'E-Wallets',
        sub: 'Skrill, Neteller, Perfect Money',
        time: 'Instant',
        isInstant: true,
        fee: 'None (0%)',
        art: 'wallet',
    },
    {
        name: 'Local Payment Rails',
        sub: 'USDT (TRC20/BEP20), BTC, ETH & Local UPI',
        time: 'Instant (< 5 mins)',
        isInstant: true,
        fee: 'None (0%)',
        art: 'coin',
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
            <div className="container-md">
                <motion.div className={styles.sectionHeader} {...rise()}>
                    <div>
                        <div className={styles.eyebrow}>Frictionless Capital</div>
                        <h2>Fast, flexible funding.</h2>
                    </div>
                    <p className={styles.intro}>
                        Fund your trading account instantaneously with zero transaction fees and multi-currency support.
                    </p>
                </motion.div>

                <div className={styles.tiles}>
                    <motion.div className={styles.withdrawal} {...rise()}>
                        <div className={styles.dial} aria-hidden="true">
                            {/* pathLength counts the marks: one dash for each */}
                            <svg viewBox="0 0 300 300" fill="none" stroke="#ffffff">
                                <circle cx="150" cy="150" r="133" pathLength="72" strokeWidth="10" strokeDasharray="0.18 0.82" strokeOpacity="0.4" />
                                <circle cx="150" cy="150" r="130" pathLength="24" strokeWidth="16" strokeDasharray="0.09 0.91" />
                            </svg>
                            <span>24</span>
                        </div>
                        <p>
                            Withdrawals are processed within <strong>24 business hours</strong> back to the original funding source.
                        </p>
                    </motion.div>

                    <ul className={styles.methods}>
                        {FUNDING_METHODS.map((method, index) => (
                            <motion.li key={method.name} className={styles.method} {...rise((index % 2) * 0.08)}>
                                <Image
                                    className={styles.art}
                                    src={`/assets/images/accountTypes/crystal-${method.art}.webp`}
                                    alt=""
                                    width={400}
                                    height={400}
                                    sizes="166px"
                                    quality={90}
                                />
                                <h3>{method.name}</h3>
                                <p>{method.sub}</p>
                                <dl>
                                    <div>
                                        <dt className={styles.hiddenLabel}>Processing time</dt>
                                        <dd className={method.isInstant ? styles.instant : ''}>{method.time}</dd>
                                    </div>
                                    <div className={styles.fee}>
                                        <dt>Fee:</dt>
                                        <dd>{method.fee}</dd>
                                    </div>
                                </dl>
                            </motion.li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
