'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import styles from './blogHero.module.scss';

export default function BlogHero() {
    return (
        <section className={styles.blogBanner}>
            <div className="container-xl">
                <div className={styles.grid}>
                    <div className={styles.contentCol}>
                        <motion.div
                            className={styles.pillBadge}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, ease: 'easeOut' }}
                        >
                            <span className={styles.pillDot} />
                            <span>Market Intelligence & Analysis</span>
                        </motion.div>

                        <motion.h1
                            className={styles.title}
                            initial={{ opacity: 0, y: 25 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                        >
                            FIFO Markets <span className={styles.accentText}>Insights.</span>
                        </motion.h1>

                        <motion.p
                            className={styles.description}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
                        >
                            Markets move on information. Here’s ours: daily analysis, plain-language guides,
                            and the institutional trading strategies our team actually uses.
                        </motion.p>
                    </div>

                    <div className={styles.imageCol}>
                        <motion.div
                            className={styles.imageWrapper}
                            initial={{ opacity: 0, scale: 0.92, y: 30 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <div className={styles.floatingGraphic}>
                                <Image
                                    src="/assets/images/blog-img.png"
                                    alt="FIFO Markets Insights Knowledge Base"
                                    width={780}
                                    height={520}
                                    priority
                                    className={styles.heroImg}
                                />
                            </div>
                            <div className={styles.ambientGlow} />
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
