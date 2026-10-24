'use client';

import React from 'react';
import { motion } from 'framer-motion';
import styles from './contentSection.module.scss';

const STATS = [
    { value: '$9.6T+', label: 'Daily FX Trading Volume' },
    { value: '89%', label: 'Trades Involve USD' },
    { value: '$3T+', label: 'Daily Spot FX Volume' },
];

export default function ContentSection() {
    return (
        <section className={styles.contentSection}>
            <div className={styles.glowAmbient} />

            <div className={styles.container}>
                {/* Center Button */}
                <motion.div
                    className={styles.centerButton}
                    initial={{ opacity: 0, y: -10, scale: 0.8 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <button type="button">OVERVIEW</button>
                </motion.div>

                {/* Big Heading Statement */}
                <motion.h3
                    className={styles.overviewHeading}
                    initial={{ opacity: 0, y: 35, filter: 'blur(6px)' }}
                    whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                >
                    The forex market is the most liquid financial market, trading trillions daily across global
                    sessions. <span className={styles.highlightText}>FIFO Markets uses direct execution to deep liquidity</span>,
                    so you trade the real market price.
                </motion.h3>

                {/* 3 Column Stats */}
                <div className={styles.colGrid}>
                    {STATS.map((item, index) => (
                        <motion.div
                            key={item.label}
                            className={styles.statItem}
                            initial={{ opacity: 0, y: 35 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.12 }}
                        >
                            <div className={styles.statNumber}>{item.value}</div>
                            <p>{item.label}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
