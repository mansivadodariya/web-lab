'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import styles from './newsletter.module.scss';
import Button from '@/components/button';

export default function Newsletter() {
    const [email, setEmail] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!email || !email.includes('@')) return;
        setIsSubmitted(true);
        setTimeout(() => {
            setEmail('');
        }, 3000);
    };

    return (
        <section className={styles.newsletter}>
            <div className="container-xl">
                <motion.div
                    className={styles.inner}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className={styles.badge}>
                        <span className={styles.badgeDot} />
                        <span>FIFO Markets Dispatch</span>
                    </div>

                    <h2 className={styles.headline}>
                        Newsletter <span className={styles.accentSpan}>signup</span>
                    </h2>

                    <p className={styles.subText}>
                        No spam — just the latest market movers, institutional insights, and fresh platform updates from FIFO Markets, delivered straight to your inbox.
                    </p>

                    {isSubmitted ? (
                        <motion.div
                            className={styles.successMessage}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                        >
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="20 6 9 17 4 12" />
                            </svg>
                            <span>Thank you for subscribing! Check your inbox soon for market briefings.</span>
                        </motion.div>
                    ) : (
                        <form className={styles.inputGrid} onSubmit={handleSubmit}>
                            <div className={styles.inputWrapper}>
                                <input
                                    type="email"
                                    placeholder="Enter your email address"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className={styles.emailInput}
                                    aria-label="Email Address"
                                />
                            </div>
                            <div className={styles.btnWrapper}>
                                <Button text="Subscribe" />
                            </div>
                        </form>
                    )}

                    <div className={styles.legalText}>
                        <p>
                            When you sign up for FIFO Markets, you accept our{' '}
                            <Link href="/privacy-policy" className={styles.policyLink}>
                                Privacy Policy.
                            </Link>
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
