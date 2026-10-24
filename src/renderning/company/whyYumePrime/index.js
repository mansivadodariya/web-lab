'use client';

import React from 'react';
import { motion } from 'framer-motion';
import styles from './whyYumePrime.module.scss';

const WHY_ITEMS = [
    {
        num: '01',
        title: 'Execution first infrastructure',
        desc: 'Built around speed and reliability, not marketing claims',
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
                <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
                <line x1="6" y1="6" x2="6.01" y2="6" />
                <line x1="6" y1="18" x2="6.01" y2="18" />
                <path d="M10 6h8M10 18h8" />
            </svg>
        ),
    },
    {
        num: '02',
        title: 'Full pricing transparency',
        desc: 'Published spreads and commissions across all three account types, no fine print that never applies in practice',
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
                <path d="M12 2a10 10 0 0 1 10 10" strokeDasharray="3 3" />
            </svg>
        ),
    },
    {
        num: '03',
        title: 'Client fund security',
        desc: 'Funds held in accounts segregated from company operating capital',
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="m9 12 2 2 4-4" />
            </svg>
        ),
    },
    {
        num: '04',
        title: 'One account, six markets',
        desc: 'Forex, metals, indices, crypto CFDs, commodities, and stock CFDs from a single login',
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="7" height="7" rx="1.5" />
                <rect x="14" y="3" width="7" height="7" rx="1.5" />
                <rect x="14" y="14" width="7" height="7" rx="1.5" />
                <rect x="3" y="14" width="7" height="7" rx="1.5" />
            </svg>
        ),
    },
    {
        num: '05',
        title: 'Trade anywhere, same conditions',
        desc: 'MT5, WebTrader, and mobile app, all synced to one account',
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
                <line x1="12" y1="18" x2="12.01" y2="18" />
                <path d="M9 6h6" />
            </svg>
        ),
    },
    {
        num: '06',
        title: 'Global reach, regional understanding',
        desc: 'Headquartered in St. Lucia, serving traders across multiple regions with support that understands local hours and needs',
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
        ),
    },
    {
        num: '07',
        title: 'Built for the long trade',
        desc: 'Support and partnerships structured for traders who stay, not just convert',
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
        ),
    },
];

const cardVariants = {
    hidden: { opacity: 0, y: 36, scale: 0.97 },
    visible: (custom) => ({
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
            duration: 0.65,
            delay: (custom % 3) * 0.1,
            ease: [0.16, 1, 0.3, 1],
        },
    }),
};

export default function WhyYumePrime() {
    return (
        <section className={styles.whyYumePrime}>
            <div className="container-xl">
                <div className={styles.grid}>
                    {/* Sticky Left Column */}
                    <div className={styles.leftCol}>
                        <div className={styles.stickyWrap}>
                            <motion.button
                                type="button"
                                className={styles.tagBtn}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                            >
                                Why FIFO Markets
                            </motion.button>

                            <motion.h2
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                            >
                                Built for precision <br />
                                and control.
                            </motion.h2>

                            <motion.h3
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                            >
                                FIFO Markets <br />
                                connects you to <br />
                                global markets.
                            </motion.h3>
                        </div>
                    </div>

                    {/* Right Timeline Column */}
                    <div className={styles.rightCol}>
                        {WHY_ITEMS.map((item, index) => (
                            <motion.div
                                key={item.num}
                                className={styles.mainGrid}
                                custom={index}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, amount: 0.2 }}
                                variants={cardVariants}
                            >
                                <div className={styles.counter}>{item.num}</div>
                                <motion.div
                                    className={styles.box}
                                    whileHover={{
                                        y: -4,
                                        boxShadow: '0 16px 36px rgba(11, 22, 56, 0.08)',
                                    }}
                                    transition={{ duration: 0.25 }}
                                >
                                    <div className={styles.iconWrap}>{item.icon}</div>
                                    <h3>{item.title}</h3>
                                    <p>{item.desc}</p>
                                </motion.div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
