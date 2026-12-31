'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import styles from './howToStart.module.scss';
import Button from '@/components/button';

const STEPS = [
    {
        id: 'register',
        title: 'Register',
        desc: 'Create your FIFO Markets account in minutes with your email and basic details.',
        details: [
            ['Status', 'Ready for Activation'],
            ['Platform', 'MT5 / WebTrader / Mobile'],
            ['Trading Portal', 'Client Dashboard'],
        ],
        art: { name: 'pillar', width: 960, height: 960, sizes: '452px' },
    },
    {
        id: 'verify',
        title: 'Verify',
        desc: 'Complete quick identity verification (KYC) by uploading a valid ID and proof of address.',
        details: [
            ['ID Check', 'Passed in 90 Secs'],
            ['Compliance', 'Institutional Grade'],
            ['Account Tier', 'Fully Unlocked'],
        ],
        art: { name: 'shield', width: 480, height: 480, sizes: '218px' },
    },
    {
        id: 'fund',
        title: 'Fund',
        desc: 'Deposit instantly via bank transfer, card, or e-wallet, starting from as little as $50.',
        details: [
            ['Method', 'USDT / Visa / Wire'],
            ['Deposit Fee', '0.00%'],
            ['Processing', 'Instant On-Chain'],
        ],
        art: { name: 'coins', width: 560, height: 560, sizes: '262px' },
    },
    {
        id: 'trade',
        title: 'Trade',
        desc: 'Launch MT5, WebTrader, or the mobile app and place your first trade.',
        details: [
            ['Order Type', 'Market Execution (NDD)'],
            ['Raw Spread', '0.0 Pips'],
            ['Latency', '9.4ms (Equinix NY4)'],
        ],
        art: { name: 'candles', width: 900, height: 720, sizes: '440px' },
    },
];

export default function HowToStart() {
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

                <ol className={styles.steps}>
                    {STEPS.map(({ id, title, desc, details, art }, index) => (
                        <motion.li
                            key={id}
                            className={`${styles.step} ${styles[id]}`}
                            initial={{ opacity: 0, y: 26 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, delay: (index % 2) * 0.08, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <Image
                                className={styles.art}
                                src={`/assets/images/accountTypes/crystal-${art.name}.webp`}
                                alt=""
                                width={art.width}
                                height={art.height}
                                sizes={art.sizes}
                                quality={90}
                            />
                            <span className={styles.number} aria-hidden="true">{index + 1}</span>
                            <h3>{title}</h3>
                            <p>{desc}</p>
                            <dl>
                                {details.map(([label, value]) => (
                                    <div key={label}>
                                        <dt>{label}</dt>
                                        <dd>{value}</dd>
                                    </div>
                                ))}
                            </dl>
                        </motion.li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
