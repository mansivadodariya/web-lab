'use client';

import React from 'react';
import { motion } from 'framer-motion';
import styles from './companyHero.module.scss';
import Button from '@/components/button';
import PrecisionLoupe from './precisionLoupe';

const fadeUpVariants = {
    hidden: { opacity: 0, y: 32 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
    },
};

export default function CompanyHero() {
    return (
        <section className={styles.companyHero}>
            {/* One soft key light from the upper right, a cool fill below, and film grain */}
            <div className={styles.atmosphere} aria-hidden="true" />
            <div className={styles.keyLight} aria-hidden="true" />
            <div className={styles.grain} aria-hidden="true" />

            <div className="container-md">
                <div className={styles.contentAlignment}>
                    {/* Left Column: Text Content */}
                    <motion.div
                        className={styles.textContent}
                        initial="hidden"
                        animate="visible"
                        variants={{
                            visible: {
                                transition: {
                                    staggerChildren: 0.12,
                                },
                            },
                        }}
                    >
                        {/* Live Status Badge */}
                        <motion.div className={styles.badge} variants={fadeUpVariants}>
                            <span className={styles.badgeLine} />
                            <span>About FIFO Markets &bull; Institutional Brokerage</span>
                        </motion.div>

                        {/* Bold Headline */}
                        <motion.h1 variants={fadeUpVariants}>
                            Your Dream, <br />
                            Executed with <br />
                            <span className={styles.highlight}>Prime Precision.</span>
                        </motion.h1>

                        {/* Subtext */}
                        <motion.p variants={fadeUpVariants}>
                            FIFO Markets exists to close the distance between a trader’s vision and its flawless execution,
                            empowering users worldwide with razor-thin spreads, institutional liquidity, and lightning-fast execution.
                        </motion.p>

                        {/* CTA Buttons */}
                        <motion.div className={styles.buttonAlignment} variants={fadeUpVariants}>
                            <a href='https://app.fifomarkets.com/register' target='_blank'>
                                <Button text="Open Live Account" />
                            </a>
                            <a href='https://app.fifomarkets.com/login' target='_blank'>
                                <Button text="Login" white />
                            </a>
                        </motion.div>

                        {/* Live Stats Row with Vertical Dividers */}
                        <motion.div className={styles.statsRow} variants={fadeUpVariants}>
                            <div className={styles.statItem}>
                                <div className={styles.statValue}>
                                    6 <span className={styles.statUnit}>Markets</span>
                                </div>
                                <span className={styles.statLabel}>Multi-Asset Range</span>
                            </div>

                            <div className={styles.statDivider} />

                            <div className={styles.statItem}>
                                <div className={styles.statValue}>
                                    &lt; 20<span className={styles.statUnit}>ms</span>
                                </div>
                                <span className={styles.statLabel}>Execution Speed</span>
                            </div>

                            <div className={styles.statDivider} />

                            <div className={styles.statItem}>
                                <div className={styles.statValue}>
                                    0.0 <span className={styles.statUnit}>pips</span>
                                </div>
                                <span className={styles.statLabel}>Raw Spreads</span>
                            </div>

                            <div className={styles.statDivider} />

                            <div className={styles.statItem}>
                                <div className={styles.statValue}>
                                    100<span className={styles.statUnit}>%</span>
                                </div>
                                <span className={styles.statLabel}>Segregated Funds</span>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Right: the precision loupe over a live market */}
                    <div className={styles.imgCol}>
                        <PrecisionLoupe />
                    </div>
                </div>
            </div>
        </section>
    );
}
