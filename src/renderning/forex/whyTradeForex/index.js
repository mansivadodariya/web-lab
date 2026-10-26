'use client';

import React from 'react';
import { motion } from 'framer-motion';
import styles from './whyTradeForex.module.scss';
import Button from '@/components/button';

const CARDS = [
    {
        id: 'currency-pairs',
        title: 'Wide Range of Currency Pairs',
        desc: 'Choose from popular and rare currency pairs to match your trading strategy and goals.',
        stat: '60+ Pairs Available',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
            </svg>
        ),
    },
    {
        id: 'low-spreads',
        title: 'Low Spreads and Trading Costs',
        desc: 'Keep more of your profits with tight spreads and no hidden charges on your trades.',
        stat: 'From 0.0 Raw Pips',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="m16 12-4-4-4 4" />
                <path d="M12 16V8" />
            </svg>
        ),
    },
    {
        id: 'market-access',
        title: '24/5 Market Access',
        desc: 'Trade anytime from Monday to Friday, day or night, based on your schedule and comfort.',
        stat: '24/5 Continuous Market',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
            </svg>
        ),
    },
    {
        id: 'user-friendly',
        title: 'User-Friendly Platforms',
        desc: 'Our platform is simple to use, even for beginners, with all tools easily available in one place.',
        stat: 'Intuitive & Powerful',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                <line x1="8" y1="21" x2="16" y2="21" />
                <line x1="12" y1="17" x2="12" y2="21" />
            </svg>
        ),
    },
    {
        id: 'unmatched-liquidity',
        title: 'Unmatched Market Liquidity',
        desc: 'Forex offers deep liquidity and the opportunity to profit in both rising and falling markets.',
        stat: 'Deep Global Liquidity',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
        ),
    },
    {
        id: 'leverage',
        title: 'Flexible High Leverage',
        desc: 'Trade major, minor, and exotic currency pairs with high leverage up to 1:500 and smart tools.',
        stat: 'Up to 1:500 Leverage',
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
                        Why Choose <br />
                        <span className={styles.highlight}>Forex Trading with FIFO Markets.</span>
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
                    <p>Ready to trade Forex with transparent, low trading costs?</p>
                    <div className={styles.btnAlign}>
                        <Button text="Start Trading" />
                        <Button text="Try Demo Free" dark />
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
