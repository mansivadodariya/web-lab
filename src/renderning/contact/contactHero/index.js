'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './contactHero.module.scss';
import Input from '@/components/input';

const fadeUpVariants = {
    hidden: { opacity: 0, y: 32 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
    },
};

export default function ContactHero() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        accountId: '',
        subject: '',
        message: '',
    });

    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: '' }));
        }
    };

    const validate = () => {
        const newErrors = {};
        if (!formData.name.trim()) {
            newErrors.name = 'Please enter your name';
        }
        if (!formData.email.trim()) {
            newErrors.email = 'Please enter your email address';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
            newErrors.email = 'Please enter a valid email address';
        }
        if (!formData.message.trim()) {
            newErrors.message = 'Please enter your message';
        } else if (formData.message.trim().length < 10) {
            newErrors.message = 'Message must be at least 10 characters';
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;

        setIsSubmitting(true);
        // Simulate network submission
        await new Promise((resolve) => setTimeout(resolve, 800));
        setIsSubmitting(false);
        setIsSubmitted(true);
    };

    const handleReset = () => {
        setFormData({
            name: '',
            email: '',
            accountId: '',
            subject: '',
            message: '',
        });
        setErrors({});
        setIsSubmitted(false);
    };

    return (
        <section className={styles.contactHero}>
            {/* Ambient Lighting */}
            <div className={styles.glowLeft} />
            <div className={styles.glowRight} />

            <div className="container-xl">
                <div className={styles.grid}>
                    {/* Left Column: Heading, Subtext, Live Stats */}
                    <div>
                        <motion.div
                            className={styles.text}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={{
                                visible: {
                                    transition: {
                                        staggerChildren: 0.12,
                                    },
                                },
                            }}
                        >
                            {/* Live Desk Badge */}
                            <motion.div className={styles.badge} variants={fadeUpVariants}>
                                <span className={styles.badgeDot} />
                                <span>Direct Trader Support &bull; 24/5 Live Desk</span>
                            </motion.div>

                            {/* Hero Headline */}
                            <motion.h2 variants={fadeUpVariants}>
                                Talk to <br />
                                Someone <br />
                                <span className={styles.highlight}>Who Trades too.</span>
                            </motion.h2>

                            {/* Subtitle */}
                            <motion.p variants={fadeUpVariants}>
                                Our support team is trained on the platform and live financial markets, ready to help with anything from account verification and deposits to spreads and trading conditions.
                            </motion.p>

                            {/* Live Stats Strip with Dividers */}
                            <motion.div className={styles.statsStrip} variants={fadeUpVariants}>
                                <div className={styles.statItem}>
                                    <div className={styles.statValue}>&lt; 3 mins</div>
                                    <span className={styles.statLabel}>Avg Response Time</span>
                                </div>

                                <div className={styles.statDivider} />

                                <div className={styles.statItem}>
                                    <div className={styles.statValue}>24 / 5</div>
                                    <span className={styles.statLabel}>Multi-Language Desk</span>
                                </div>

                                <div className={styles.statDivider} />

                                <div className={styles.statItem}>
                                    <div className={styles.statValue}>100%</div>
                                    <span className={styles.statLabel}>Direct Human Support</span>
                                </div>
                            </motion.div>
                        </motion.div>
                    </div>

                    {/* Right Column: Dark Glassmorphic Contact Form */}
                    <div>
                        <motion.div
                            className={styles.form}
                            initial={{ opacity: 0, y: 35, scale: 0.98 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
                        >
                            <AnimatePresence mode="wait">
                                {isSubmitted ? (
                                    <motion.div
                                        key="success"
                                        className={styles.successBox}
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        transition={{ duration: 0.4 }}
                                    >
                                        <div className={styles.successIcon}>
                                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                                <polyline points="20 6 9 17 4 12" />
                                            </svg>
                                        </div>
                                        <h3>Message Sent!</h3>
                                        <p>
                                            Thank you, <strong>{formData.name}</strong>. Our senior trader desk has received your ticket and will respond via <strong>{formData.email}</strong> shortly.
                                        </p>
                                        <button type="button" className={styles.resetBtn} onClick={handleReset}>
                                            Send another inquiry
                                        </button>
                                    </motion.div>
                                ) : (
                                    <form onSubmit={handleSubmit} noValidate>
                                        {/* Form Header */}
                                        <div className={styles.formHeader}>
                                            <h3>Send a Direct Message</h3>
                                            <div className={styles.livePill}>
                                                <span className={styles.pulsingDot} />
                                                <span>Online</span>
                                            </div>
                                        </div>

                                        {/* 2x2 Input Grid */}
                                        <div className={styles.col}>
                                            <motion.div
                                                initial={{ opacity: 0, y: 16 }}
                                                whileInView={{ opacity: 1, y: 0 }}
                                                viewport={{ once: true }}
                                                transition={{ duration: 0.5, delay: 0.15 }}
                                            >
                                                <Input
                                                    label="Name"
                                                    name="name"
                                                    type="text"
                                                    placeholder="Enter your name"
                                                    value={formData.name}
                                                    onChange={handleChange}
                                                    error={errors.name}
                                                    required
                                                    dark
                                                />
                                            </motion.div>

                                            <motion.div
                                                initial={{ opacity: 0, y: 16 }}
                                                whileInView={{ opacity: 1, y: 0 }}
                                                viewport={{ once: true }}
                                                transition={{ duration: 0.5, delay: 0.2 }}
                                            >
                                                <Input
                                                    label="Email"
                                                    name="email"
                                                    type="email"
                                                    placeholder="you@email.com"
                                                    value={formData.email}
                                                    onChange={handleChange}
                                                    error={errors.email}
                                                    required
                                                    dark
                                                />
                                            </motion.div>

                                            <motion.div
                                                initial={{ opacity: 0, y: 16 }}
                                                whileInView={{ opacity: 1, y: 0 }}
                                                viewport={{ once: true }}
                                                transition={{ duration: 0.5, delay: 0.25 }}
                                            >
                                                <Input
                                                    label="Account ID (optional)"
                                                    name="accountId"
                                                    type="text"
                                                    placeholder="e.g. yp-000000"
                                                    value={formData.accountId}
                                                    onChange={handleChange}
                                                    dark
                                                />
                                            </motion.div>

                                            <motion.div
                                                initial={{ opacity: 0, y: 16 }}
                                                whileInView={{ opacity: 1, y: 0 }}
                                                viewport={{ once: true }}
                                                transition={{ duration: 0.5, delay: 0.3 }}
                                            >
                                                <Input
                                                    label="Subject"
                                                    name="subject"
                                                    type="text"
                                                    placeholder="General inquiry"
                                                    value={formData.subject}
                                                    onChange={handleChange}
                                                    dark
                                                />
                                            </motion.div>
                                        </div>

                                        {/* Full Width Message Textarea */}
                                        <motion.div
                                            className={styles.textarea}
                                            initial={{ opacity: 0, y: 16 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.5, delay: 0.35 }}
                                        >
                                            <label htmlFor="contact-message">
                                                Message
                                                <span className={styles.req}>*</span>
                                            </label>
                                            <textarea
                                                id="contact-message"
                                                name="message"
                                                placeholder="How can we help you?"
                                                value={formData.message}
                                                onChange={handleChange}
                                                className={errors.message ? styles.textareaError : ''}
                                            />
                                            {errors.message && (
                                                <span className={styles.errorText}>{errors.message}</span>
                                            )}
                                        </motion.div>

                                        {/* Submit Button & Security Note */}
                                        <motion.div
                                            className={styles.submitBtn}
                                            initial={{ opacity: 0, y: 16 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.5, delay: 0.4 }}
                                        >
                                            <button type="submit" disabled={isSubmitting} aria-label="Send a Message">
                                                {isSubmitting ? (
                                                    <span>Transmitting...</span>
                                                ) : (
                                                    <span>Send a Message</span>
                                                )}
                                            </button>

                                            <div className={styles.securityNotice}>
                                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                                                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                                </svg>
                                                <span>256-bit SSL Encrypted &bull; Direct Platform Desk</span>
                                            </div>
                                        </motion.div>
                                    </form>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
