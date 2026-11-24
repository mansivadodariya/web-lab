'use client';

import React from 'react';
import { motion } from 'framer-motion';
import styles from './rebateStructure.module.scss';

const TIERS_DATA = [
    {
        name: 'Standard',
        badge: 'Zero Markup',
        accountType: 'Standard',
        commission: 'Up to 15$ Per lot',
        rebateShare: 'Up to 70%',
        isFeatured: false,
    },
    {
        name: 'PRO',
        badge: 'Popular',
        accountType: 'Plus',
        commission: 'Up to 8$ Per lot',
        rebateShare: 'Up to 70%',
        isFeatured: false,
    },
    {
        name: 'ECN',
        badge: 'Top Tier 💎',
        accountType: 'Pro',
        commission: '$3.5 per lot per side',
        rebateShare: 'Up to 80%',
        isFeatured: true,
    },
];

export default function RebateStructure() {
    return (
        <section className={styles.rebateStructure} id="rebate-structure">
            <div className="container-xl">
                {/* Section Title */}
                <div className={styles.title}>
                    <motion.span
                        className={styles.eyebrow}
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        Tiered Earnings
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.65 }}
                    >
                        Rebate structure
                    </motion.h2>
                </div>

                {/* 3 Tier Cards Grid */}
                <div className={styles.grid}>
                    {TIERS_DATA.map((tier, idx) => (
                        <motion.div
                            key={tier.name}
                            className={`${styles.item} ${tier.isFeatured ? styles.featured : ''}`}
                            initial={{ opacity: 0, y: 35 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.65, delay: idx * 0.15 }}
                        >
                            <div className={styles.box}>
                                <div className={styles.header}>
                                    <h3>{tier.name}</h3>
                                    <span className={styles.tierBadge}>{tier.badge}</span>
                                </div>

                                <div className={styles.allContent}>
                                    <div className={styles.content}>
                                        <p>Client Account Type</p>
                                        <span>{tier.accountType}</span>
                                    </div>

                                    <div className={styles.content}>
                                        <p>Commission Generated</p>
                                        <span>{tier.commission}</span>
                                    </div>

                                    <div className={styles.line} />

                                    <div className={styles.content}>
                                        <p>Your Rebate Share (up to)</p>
                                        <span className={styles.rebatePercent}>{tier.rebateShare}</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom Real-time Payout Notification Bar */}
                <motion.div
                    className={styles.lastBox}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <svg viewBox="0 0 45 45" fill="none">
                        <path opacity="0.2" d="M5.625 18.75L39.375 18.75" stroke="#0B1638" strokeWidth="1.6" strokeLinejoin="round" />
                        <path d="M28.125 11.25L31.875 11.25" stroke="#0B1638" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                        <path opacity="0.2" d="M39.375 24.375V20.625C39.375 12.67 39.375 8.69257 36.9037 6.22129C34.4324 3.75 30.455 3.75 22.5 3.75C14.545 3.75 10.5676 3.75 8.09629 6.22129C5.625 8.69257 5.625 12.67 5.625 20.625L5.625 24.375C5.625 32.33 5.625 36.3074 8.09629 38.7787C10.5676 41.25 14.545 41.25 22.5 41.25C30.455 41.25 34.4324 41.25 36.9037 38.7787C39.375 36.3074 39.375 32.33 39.375 24.375Z" stroke="#0B1638" strokeWidth="1.6" />
                        <path d="M13.125 26.25H14.1118M22.0066 26.25H22.9934M30.8882 26.25H31.875" stroke="#0B1638" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M13.125 33.75H14.1118M22.0066 33.75H22.9934M30.8882 33.75H31.875" stroke="#0B1638" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <p>Rebates are calculated per closed lot and credited to your IB wallet in real time, visible on your partner dashboard at all times.</p>
                </motion.div>
            </div>
        </section>
    );
}
