'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import styles from './accountTypeBanner.module.scss';
import Button from '@/components/button';

const fadeUpVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
};

const STATS = [
    { value: '0.0', accent: 'PIPS', label: 'Razor-thin raw spreads' },
    { value: '1:500', accent: 'MAX', label: 'Flexible leverage options' },
    { value: '< 12', accent: 'MS', label: 'Ultra-low execution latency' },
    { value: '0.00', accent: '%', label: 'Deposit & withdrawal fee' },
];

export default function AccountTypeBanner() {
    const scrollToPlans = () => {
        document.getElementById('account-plans')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className={styles.accountTypeBanner} data-nav-tone="dark">
            {/* The three accounts as metal pillars. Only the image for the current layout is downloaded. */}
            <motion.div
                className={styles.scene}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
            >
                <Image
                    className={styles.sceneWide}
                    src="/assets/images/accountTypes/hero-pillars.webp"
                    alt="Three metal pillars engraved Standard, PRO and ECN on one shared base"
                    fill
                    sizes="100vw"
                    fetchPriority="high"
                />
                <Image
                    className={styles.sceneCompact}
                    src="/assets/images/accountTypes/hero-pillars-compact.webp"
                    alt="Three metal pillars engraved Standard, PRO and ECN on one shared base"
                    fill
                    sizes="100vw"
                    fetchPriority="high"
                />
            </motion.div>

            <div className={`container-md ${styles.inner}`}>
                <motion.div
                    className={styles.content}
                    initial="hidden"
                    animate="visible"
                    variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
                >
                    <motion.div className={styles.eyebrow} variants={fadeUpVariants}>
                        Institutional Pricing • Universal Liquidity
                    </motion.div>

                    <motion.h1 variants={fadeUpVariants}>
                        One Standard of <br />
                        Execution, Three <br />
                        Ways to Trade it.
                    </motion.h1>

                    <motion.p variants={fadeUpVariants}>
                        Every FIFO Markets account runs on the same institutional-grade infrastructure and gives access to
                        all six global asset markets. The difference is in the pricing model — choose the one that
                        perfectly matches your strategy and trading volume.
                    </motion.p>

                    <motion.div className={styles.btnRow} variants={fadeUpVariants}>
                        <Button text="Explore Account Plans" onClick={scrollToPlans} />
                        <Button
                            text="Open Live Account"
                            white
                            onClick={() => window.open('https://app.fifomarkets.com/register', '_blank')}
                        />
                    </motion.div>
                </motion.div>

                <motion.div
                    className={styles.numbers}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
                >
                    <ul className={styles.facts}>
                        <li>ECN Pricing <b>0.0 Pips</b> <em>RAW</em></li>
                        <li>Execution Speed <b>&lt; 9.4ms</b> <em>NY4</em></li>
                        <li><b>Tier-1 Multi-Asset Liquidity</b></li>
                    </ul>

                    <div className={styles.statsStrip}>
                        {STATS.map((stat) => (
                            <div key={stat.label} className={styles.statItem}>
                                <div className={styles.statValue}>
                                    {stat.value}
                                    <span className={styles.statAccent}>{stat.accent}</span>
                                </div>
                                <div className={styles.statLabel}>{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
