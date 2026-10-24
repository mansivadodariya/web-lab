'use client';

import React from 'react';
import { motion } from 'framer-motion';
import styles from './whyTradeForex.module.scss';
import Button from '@/components/button';

const CARDS = [
    {
        id: 'multi-asset',
        title: 'Forex, Metals, Indices, Commodities and stock CFD',
        desc: 'Majors, minors, and exotics, all from a single unified trading account.',
        stat: 'Multi-Asset Trading',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
            </svg>
        ),
    },
    {
        id: 'spreads',
        title: 'Spreads From 0.0 Pips',
        desc: 'Raw institutional pricing available on our Pro account, with zero hidden markups.',
        stat: 'True 0.0 Raw Pips',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="m16 12-4-4-4 4" />
                <path d="M12 16V8" />
            </svg>
        ),
    },
    {
        id: 'stp-ecn',
        title: 'STP / ECN Execution',
        desc: 'Orders routed directly to deep liquidity pools, with no dealing-desk conflict of interest.',
        stat: '100% Unconflicted Routing',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
        ),
    },
    {
        id: 'long-short',
        title: 'Long & Short Trading',
        desc: 'Average order execution in single-digit ms across deep liquidity pools on Plus and Pro accounts.',
        stat: 'Single-Digit Latency',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                <polyline points="17 6 23 6 23 12" />
            </svg>
        ),
    },
    {
        id: 'precision',
        title: 'Execution Built for Precision',
        desc: 'Trade continuously 24 hours a day from the Sydney open through to the New York close.',
        stat: '24/5 Non-Stop Market',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
            </svg>
        ),
    },
    {
        id: 'leverage',
        title: 'Flexible Leverage',
        desc: 'Up to 1:1000 on major currency pairs, depending on account tier and risk profile.',
        stat: 'Up to 1:1000 Leverage',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="1" x2="12" y2="23" />
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
        ),
    },
];

export default function WhyTradeForex() {
    return (
        <div className={styles.commonCardSection}>
            <div className={styles.container}>
                {/* Title */}
                <motion.div
                    className={styles.title}
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2>
                        Why Trade <br />
                        <span className={styles.highlight}>Forex with FIFO Markets.</span>
                    </h2>
                </motion.div>

                {/* 6 Cards Grid */}
                <div className={styles.grid}>
                    {CARDS.map((card, index) => (
                        <motion.div
                            key={card.id}
                            className={styles.cardItem}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                        >
                            <div className={styles.cardHeaderRow}>
                                <div className={styles.topIconWrap}>{card.icon}</div>
                                <span className={styles.stepIndexBadge}>0{index + 1}</span>
                            </div>

                            <div className={styles.cardText}>
                                <h3>{card.title}</h3>
                                <p>{card.desc}</p>
                            </div>

                            <div className={styles.cardVisualPill}>
                                <span className={styles.statHighlight}>{card.stat}</span>
                                <div className={styles.checkBadge}>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                        <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                    <span>Verified Condition</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom Content Call-to-Action */}
                <motion.div
                    className={styles.bottomContent}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >
                    <p>Ready to trade Forex with transparent, raw pricing?</p>
                    <div className={styles.btnAlign}>
                        <Button text="Open Live Account" />
                        <Button text="Try Demo Free" dark />
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
