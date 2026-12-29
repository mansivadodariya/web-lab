'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './contactHero.module.scss';
import Input from '@/components/input';
import DeskPlanet from './deskPlanet';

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
        <section className={styles.contactHero} data-nav-tone="dark">
            <div className={styles.glowLeft} />
            <div className={styles.glowRight} />

            <div className="container-md">
                <motion.div
                    className={styles.console}
                    initial={{ opacity: 0, y: 36 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                >
                    {/* Left: headline over the live desk planet */}
                    <div className={styles.stage}>
                        <motion.div
                            className={styles.text}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
                        >
                            <motion.h2 variants={fadeUpVariants}>
                                Talk to someone <br />
                                <span className={styles.highlight}>who trades too.</span>
                            </motion.h2>

                            <motion.p variants={fadeUpVariants}>
                                Our support team is trained on the platform and live financial markets, ready to help with anything from account verification and deposits to spreads and trading conditions.
                            </motion.p>
                        </motion.div>

                        <div className={styles.planetZone}>
                            <DeskPlanet />

                            <div className={styles.statsStrip}>
                                <div className={styles.statItem}>
                                    <strong>&lt; 3 min</strong>
                                    <span>response</span>
                                </div>
                                <div className={styles.statItem}>
                                    <strong>24/5</strong>
                                    <span>desk</span>
                                </div>
                                <div className={styles.statItem}>
                                    <strong>100%</strong>
                                    <span>human</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right: contact form */}
                    <div className={styles.form}>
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
                                <motion.form
                                    key="form"
                                    onSubmit={handleSubmit}
                                    noValidate
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                >
                                    <div className={styles.formHeader}>
                                        <div>
                                            <h3>Send a message</h3>
                                            <span>Routed to the nearest open desk</span>
                                        </div>
                                        <span className={styles.livePill}>
                                            <span className={styles.pulsingDot} />
                                            15 online
                                        </span>
                                    </div>

                                    <div className={styles.col}>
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
                                        <Input
                                            label="Account ID (optional)"
                                            name="accountId"
                                            type="text"
                                            placeholder="e.g. YP-000000"
                                            value={formData.accountId}
                                            onChange={handleChange}
                                            dark
                                        />
                                        <Input
                                            label="Subject"
                                            name="subject"
                                            type="text"
                                            placeholder="General inquiry"
                                            value={formData.subject}
                                            onChange={handleChange}
                                            dark
                                        />
                                    </div>

                                    <div className={styles.textarea}>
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
                                    </div>

                                    <div className={styles.submitBtn}>
                                        <button type="submit" disabled={isSubmitting} aria-label="Send a Message">
                                            <span>{isSubmitting ? 'Sending…' : 'Send message'}</span>
                                            {!isSubmitting && (
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                                    <line x1="5" y1="12" x2="19" y2="12" />
                                                    <polyline points="12 5 19 12 12 19" />
                                                </svg>
                                            )}
                                        </button>

                                        <div className={styles.securityNotice}>
                                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                                                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                            </svg>
                                            <span>256-bit SSL Encrypted &bull; Direct Platform Desk</span>
                                        </div>
                                    </div>
                                </motion.form>
                            )}
                        </AnimatePresence>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
