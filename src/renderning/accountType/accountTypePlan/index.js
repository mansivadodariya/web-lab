'use client';

import React from 'react';
import { motion } from 'framer-motion';
import styles from './accountTypePlan.module.scss';

const PLANS = [
    {
        id: 'standard',
        tag: 'BEGINNER FRIENDLY',
        title: 'Standard',
        desc: 'Built for traders starting out. Simple spread-only pricing with no separate commission — the easiest way to understand exactly what you’re paying.',
        deposit: '$50',
        spread: '1.2 pips',
        commission: 'None',
        leverage: 'Up to 1:1000',
        execution: 'Market execution',
        bestFor: 'New traders, swing traders, position traders',
        cta: 'Open Standard Account',
        featured: false,
    },
    {
        id: 'plus',
        tag: 'MOST POPULAR',
        title: 'Plus',
        desc: 'Our most-used account. Tighter spreads than Standard, with a modest transparent commission built for active traders who trade cost-efficiency alongside simplicity.',
        deposit: '$250',
        spread: '0.6 pips',
        commission: '$3 per lot per side',
        leverage: 'Up to 1:500',
        execution: 'STP, no dealing-desk intervention',
        bestFor: 'Active day traders, intermediate strategies',
        cta: 'Open Plus Account',
        featured: false,
    },
    {
        id: 'pro',
        tag: 'INSTITUTIONAL GRADE',
        title: 'Pro Account',
        badge: 'Dedicated relationship manager included',
        desc: 'Raw, institutional-grade pricing for professionals and high-volume traders. The tightest spreads on the platform, with full order-book depth and priority execution.',
        deposit: '$1,000',
        spread: '0.0 pips (raw)',
        commission: '$3.5 per lot per side',
        leverage: 'Up to 1:200',
        execution: 'ECN, direct market access',
        bestFor: 'Scalpers, algorithmic traders, high-volume professionals',
        cta: 'Open Pro Account',
        featured: true,
    },
];

export default function AccountTypePlan() {
    const handleSignup = () => {
        window.open('https://portal.yumeprime.com/signup?wallet_id=YPF0051', '_blank');
    };

    return (
        <section id="account-plans" className={styles.accountTypePlan}>
            <div className={styles.container}>
                {/* Section Header */}
                <div className={styles.sectionHeader}>
                    <motion.div
                        className={styles.tagBadge}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        Transparent Pricing
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 30, filter: 'blur(6px)' }}
                        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.1 }}
                    >
                        Choose your trading edge
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        Every account includes Equinix ultra-fast execution, negative balance protection, and zero deposit fees.
                    </motion.p>
                </div>

                {/* 3 Account Cards Grid */}
                <div className={styles.grid}>
                    {PLANS.map((plan, index) => (
                        <motion.div
                            key={plan.id}
                            className={`${styles.items} ${plan.featured ? styles.featured : ''}`}
                            initial={{ opacity: 0, y: 45, filter: 'blur(6px)' }}
                            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
                        >
                            {plan.badge && (
                                <div className={styles.floatingBadge}>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                                    </svg>
                                    <span>{plan.badge}</span>
                                </div>
                            )}

                            <div className={styles.header}>
                                <div className={styles.planTag}>{plan.tag}</div>
                                <h2>{plan.title}</h2>
                                <p>{plan.desc}</p>
                            </div>

                            <div className={styles.body}>
                                <div className={styles.text}>
                                    <span>Minimum deposit</span>
                                    <p>[{plan.deposit}]</p>
                                </div>
                                <div className={styles.text}>
                                    <span>Spreads from</span>
                                    <p>[{plan.spread}]</p>
                                </div>
                                <div className={styles.text}>
                                    <span>Commission</span>
                                    <p>[{plan.commission}]</p>
                                </div>
                                <div className={styles.text}>
                                    <span>Leverage</span>
                                    <p>[{plan.leverage}]</p>
                                </div>
                                <div className={styles.text}>
                                    <span>Execution</span>
                                    <p>{plan.execution}</p>
                                </div>

                                <div className={styles.line} />

                                <div className={`${styles.text} ${styles.bestFor}`}>
                                    <span>BEST FOR</span>
                                    <p>{plan.bestFor}</p>
                                </div>
                            </div>

                            <div className={styles.cardAction}>
                                <button type="button" onClick={handleSignup} aria-label={plan.cta}>
                                    <span>{plan.cta}</span>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                        <line x1="5" y1="12" x2="19" y2="12" />
                                        <polyline points="12 5 19 12 12 19" />
                                    </svg>
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
