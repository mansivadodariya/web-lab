'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import styles from './blogHero.module.scss';

const EASE = [0.16, 1, 0.3, 1];

const rise = (delay) => ({
    initial: { opacity: 0, y: 26 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.75, delay, ease: EASE },
});

export default function BlogHero() {
    return (
        <section className={styles.blogHero} data-nav-tone="dark">
            {/* Five volumes, one for each blog category */}
            <motion.div
                className={styles.artwork}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.6, ease: EASE }}
            >
                <Image
                    src="/assets/images/blog/glass-library-4k.webp"
                    alt="A stack of glass FIFO Markets volumes: Market Analysis, Forex Strategies, Risk Management, Platforms & Tools, Crypto & Metals"
                    fill
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    loading="eager"
                    fetchPriority="high"
                />
            </motion.div>

            <div className={`container-md ${styles.inner}`}>
                <div className={styles.content}>
                    <motion.div className={styles.eyebrow} {...rise(0)}>
                        Market Intelligence &amp; Analysis
                    </motion.div>

                    <motion.h1 {...rise(0.1)}>
                        FIFO Markets <br />
                        <em>Insights.</em>
                    </motion.h1>

                    <motion.p {...rise(0.2)}>
                        Markets move on information. Here’s ours: daily analysis, plain-language guides,
                        and the institutional trading strategies our team actually uses.
                    </motion.p>
                </div>
            </div>
        </section>
    );
}
