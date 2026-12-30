'use client';

import React from 'react';
import { motion } from 'framer-motion';
import styles from './overview.module.scss';
import { rise } from '../motion';

export default function Overview({ overview }) {
    return (
        <section className={styles.overview} data-nav-tone="light">
            <div className="container-md">
                <motion.div className={styles.eyebrow} {...rise()}>Overview</motion.div>
                <motion.h2 {...rise(0.06)}>{overview.statement}</motion.h2>
                <dl className={styles.stats}>
                    {overview.stats.map((item, index) => (
                        <motion.div key={item.label} {...rise(index * 0.1)}>
                            <dt>{item.label}</dt>
                            <dd>{item.value}</dd>
                        </motion.div>
                    ))}
                </dl>
            </div>
        </section>
    );
}
