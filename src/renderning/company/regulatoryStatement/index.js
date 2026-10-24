'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import styles from './regulatoryStatement.module.scss';
import Button from '@/components/button';

const RegulatoryGraphic = '/assets/images/company/regulatory-coins.png';

export default function RegulatoryStatement() {
    return (
        <section className={styles.regulatoryStatement}>
            <div className={styles.ambientGlow} />

            <div className="container-xl">
                <div className={styles.contentWrap}>
                    <motion.div
                        className={styles.badge}
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <span>Compliance &amp; Governance</span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                        Regulatory Statement
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.75, delay: 0.15 }}
                    >
                        FIFO Markets Financial Ltd is a registered and authorised international financial brokerage.
                        We operate under strict regulatory standards designed to ensure operational integrity, market fairness, and robust risk management.
                    </motion.p>

                    <motion.p
                        className={styles.subParagraph}
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.75, delay: 0.25 }}
                    >
                        Client funds are held in segregated tier-1 accounts, completely isolated from company operating capital.
                        Our financial reporting adheres to high-governance transparency standards for maximum client peace of mind.
                    </motion.p>

                    {/* Button Center */}
                    <motion.div
                        className={styles.buttonCenter}
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.35 }}
                    >
                        <Button text="Open an Account" />
                    </motion.div>

                    {/* Links Row */}
                    <motion.div
                        className={styles.linksRow}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.65, delay: 0.45 }}
                    >
                        <Link href="/forex" className={styles.linkText}>
                            Compare Account Types
                        </Link>
                        <span className={styles.dividerLine} />
                        <Link href="/contact" className={styles.linkText}>
                            Talk to Us
                        </Link>
                    </motion.div>
                </div>

                {/* 3D Regulatory Floating Coins Illustration */}
                <motion.div
                    className={styles.videoWrap}
                    initial={{ opacity: 0, y: 40, scale: 0.97 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                >
                    <div className={styles.graphicFrame}>
                        <img
                            src={RegulatoryGraphic}
                            alt="FIFO Markets Regulatory Tier-1 Security 3D Vector"
                        />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
