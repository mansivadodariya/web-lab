'use client';

import React from 'react';
import { motion } from 'framer-motion';
import styles from './visionSection.module.scss';
import Button from '@/components/button';

const ExecutionGraphic = '/assets/images/company/execution-coin.png';

export default function VisionSection() {
    return (
        <section className={styles.visionSection}>
            <div className="container-xl">
                <div className={styles.containerInner}>
                    {/* Eyebrow */}
                    <motion.div
                        className={styles.badge}
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <span>Start Trading</span>
                    </motion.div>

                    {/* Headline */}
                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                        Your vision. <br />
                        <span className={styles.highlight}>Our execution.</span>
                    </motion.h2>

                    {/* Subtitle */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.75, delay: 0.12 }}
                    >
                        Your vision sets the course. We handle the rest with precision and care.
                    </motion.p>

                    {/* Action Buttons */}
                    <motion.div
                        className={styles.btnAlignment}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                    >
                        <a href="https://portal.yumeprime.com/signup?wallet_id=YPF0051" target="_blank" rel="noopener noreferrer">
                            <Button text="Open Live account" />
                        </a>
                        <a href="https://portal.yumeprime.com/signup?wallet_id=YPF0051" target="_blank" rel="noopener noreferrer">
                            <Button text="Register Now" dark />
                        </a>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
