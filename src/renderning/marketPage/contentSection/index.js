'use client';

import React from 'react';
import { motion } from 'framer-motion';
import styles from '@/renderning/forex/contentSection/contentSection.module.scss';

export default function MarketContentSection({ overview }) {
    if (!overview) return null;

    return (
        <section className={styles.contentSection}>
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
                    {overview.statement}
                </motion.h3>

                {/* 3 Column Stats */}
                <div className={styles.colGrid}>
                    {overview.stats?.map((item, index) => (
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
