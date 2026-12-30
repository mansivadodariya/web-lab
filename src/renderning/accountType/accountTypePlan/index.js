'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import styles from './accountTypePlan.module.scss';
import ActionButton from '../actionButton';

const PLANS = [
    {
        id: 'standard',
        tag: 'Beginner friendly',
        title: 'Standard',
        desc: 'Built for traders starting out. Simple spread-only pricing with no separate commission — the easiest way to understand exactly what you’re paying.',
        deposit: '$50',
        spread: '2.5',
        spreadUnit: 'pips',
        commission: 'Up to 15$ Per lot',
        leverage: 'Up to 1:500',
        execution: 'Market execution',
        bestFor: 'New traders, swing traders, position traders',
        cta: 'Open Standard Account',
        tone: 'light',
    },
    {
        id: 'pro',
        title: 'PRO',
        desc: 'Our most-used account. Tighter spreads than Standard, with a modest transparent commission built for active traders who trade cost-efficiency alongside simplicity.',
        deposit: '$250',
        spread: '2.0',
        spreadUnit: 'pips',
        commission: 'Up to 8$ Per lot',
        leverage: 'Up to 1:500',
        execution: 'STP, no dealing-desk intervention',
        bestFor: 'Active day traders, intermediate strategies',
        cta: 'Open Pro Account',
        tone: 'blue',
    },
    {
        id: 'ecn',
        title: 'ECN',
        badge: 'Dedicated relationship manager included',
        desc: 'Raw, institutional-grade pricing for professionals and high-volume traders. The tightest spreads on the platform, with full order-book depth and priority execution.',
        deposit: '$500',
        spread: '0.0',
        spreadUnit: 'pips (raw)',
        commission: '$3.5 per lot per side',
        leverage: 'Up to 1:500',
        execution: 'ECN, direct market access',
        bestFor: 'Scalpers, algorithmic traders, high-volume professionals',
        cta: 'Open Ecn Account',
        tone: 'gold',
    },
];

const rise = (delay = 0, y = 26) => ({
    initial: { opacity: 0, y },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.75, delay, ease: [0.16, 1, 0.3, 1] },
});

export default function AccountTypePlan() {
    const handleSignup = () => {
        window.open('https://app.fifomarkets.com/login', '_blank');
    };

    return (
        <section id="account-plans" className={styles.accountTypePlan} data-nav-tone="light">
            <div className="container-md">
                <div className={styles.sectionHeader}>
                    <motion.div className={styles.eyebrow} {...rise(0, 16)}>Transparent Pricing</motion.div>
                    <motion.h2 {...rise(0.06)}>Choose your trading edge</motion.h2>
                    <motion.p {...rise(0.12)}>
                        Every account includes Equinix ultra-fast execution, negative balance protection, and zero deposit fees.
                    </motion.p>
                </div>

                {/* One shelf across all three columns; each card carries its own pillar once they stack */}
                <motion.div className={styles.shelf} aria-hidden="true" {...rise(0.1, 40)}>
                    <Image
                        src="/assets/images/accountTypes/pillars-row.webp"
                        alt=""
                        width={1800}
                        height={640}
                        sizes="(max-width: 1024px) 1px, 1260px"
                    />
                </motion.div>

                <div className={styles.grid}>
                    {PLANS.map((plan, index) => (
                        <motion.article
                            key={plan.id}
                            className={`${styles.card} ${styles[plan.id]}`}
                            {...rise(index * 0.1, 40)}
                        >
                            <Image
                                className={styles.pillar}
                                src={`/assets/images/accountTypes/pillar-${plan.id}.webp`}
                                alt=""
                                width={235}
                                height={490}
                                sizes="120px"
                            />

                            <div className={styles.cardTop}>
                                <h3>{plan.title}</h3>
                                {plan.tag && <span className={styles.tag}>{plan.tag}</span>}
                                {plan.badge && <span className={styles.badge}>{plan.badge}</span>}
                            </div>
                            <p className={styles.desc}>{plan.desc}</p>

                            <div className={styles.headline}>
                                <div>
                                    <span>Spreads from</span>
                                    <strong className={styles.spread}>
                                        {plan.spread}<small>{plan.spreadUnit}</small>
                                    </strong>
                                </div>
                                <div>
                                    <span>Minimum deposit</span>
                                    <strong className={styles.deposit}>{plan.deposit}</strong>
                                </div>
                            </div>

                            <dl className={styles.specs}>
                                <div><dt>Commission</dt><dd>{plan.commission}</dd></div>
                                <div><dt>Leverage</dt><dd>{plan.leverage}</dd></div>
                                <div><dt>Execution</dt><dd>{plan.execution}</dd></div>
                                <div className={styles.bestFor}><dt>Best for</dt><dd>{plan.bestFor}</dd></div>
                            </dl>

                            <div className={styles.cardAction}>
                                <ActionButton text={plan.cta} tone={plan.tone} arrow onClick={handleSignup} />
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
}
