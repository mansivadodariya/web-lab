'use client';

import React from 'react';
import { motion } from 'framer-motion';
import styles from '@/renderning/forex/whyTradeForex/whyTradeForex.module.scss';
import Button from '@/components/button';

const DEFAULT_ICONS = [
    <svg key="1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>,
    <svg key="2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="m16 12-4-4-4 4" /><path d="M12 16V8" /></svg>,
    <svg key="3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>,
    <svg key="4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" /></svg>,
    <svg key="5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>,
    <svg key="6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>,
];

export default function MarketWhyTrade({ marketName, cards = [] }) {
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
                        <span className={styles.highlight}>{marketName} with FIFO Markets.</span>
                    </h2>
                </motion.div>

                {/* 6 Cards Grid */}
                <div className={styles.grid}>
                    {cards.map((card, index) => (
                        <motion.div
                            key={card.title}
                            className={styles.cardItem}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                        >
                            <div className={styles.cardHeaderRow}>
                                <div className={styles.topIconWrap}>
                                    {card.icon || DEFAULT_ICONS[index % DEFAULT_ICONS.length]}
                                </div>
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

                {/* Bottom Call-to-Action */}
                <motion.div
                    className={styles.bottomContent}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >
                    <div className={styles.ctaBox}>
                        <p>Ready to trade {marketName} with transparent, institutional pricing?</p>
                        <div className={styles.btnAlign}>
                            <a href='https://client.fifomarkets.com/login' target='_blank'>
                                <Button text="Open Live Account" />
                            </a>
                            <a href='https://client.fifomarkets.com/login' target='_blank'>
                                <Button text="Login" dark />
                            </a>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
