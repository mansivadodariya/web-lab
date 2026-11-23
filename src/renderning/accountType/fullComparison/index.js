'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './fullComparison.module.scss';

const COMPARISON_DATA = [
    {
        id: 'standard',
        name: 'Standard',
        deposit: '$50',
        desc: 'Built for traders starting out. Simple spread-only pricing with no separate commission — the easiest way to understand exactly what you’re paying.',
        highlighted: false,
        features: [
            'Min Deposit - $50',
            'Spread from - 2.5 pips',
            'Commission - Up to 15$ Per lot',
            'Leverage - Up to 1:500',
            'Execution - Market execution',
            'Best for - New traders, swing traders, position traders',
            'Trading Instruments - 80+ Pairs & CFDs',
            'Negative Balance Protection - Yes',
        ],
    },
    {
        id: 'pro',
        name: 'PRO',
        deposit: '$250',
        desc: 'Our most-used account. Tighter spreads than Standard, with a modest transparent commission built for active traders who trade cost-efficiency alongside simplicity.',
        highlighted: false,
        features: [
            'Min Deposit - $250',
            'Spread from - 2.0 pips',
            'Commission - Up to 8$ Per lot',
            'Leverage - Up to 1:500',
            'Execution - STP, no dealing-desk intervention',
            'Best for - Active day traders, intermediate strategies',
            'Trading Instruments - 80+ Pairs & CFDs',
            'Negative Balance Protection - Yes',
        ],
    },
    {
        id: 'ecn',
        name: 'ECN',
        deposit: '$500',
        depositSub: 'Deposit',
        badge: 'Dedicated relationship manager included',
        desc: 'Raw, institutional-grade pricing for professionals and high-volume traders. The tightest spreads on the platform, with full order-book depth and priority execution.',
        highlighted: true,
        features: [
            'Min Deposit - $500',
            'Spread from - 0.0 pips (raw)',
            'Commission - $3.5 per lot per side',
            'Leverage - Up to 1:500',
            'Execution - ECN, direct market access',
            'Best for - Scalpers, algorithmic traders, high-volume professionals',
            'Dedicated Relationship Manager - Included',
            'Negative Balance Protection - Yes',
        ],
    },
];

const MATRIX_ROWS = [
    { label: 'Minimum Deposit', standard: '$50', pro: '$250', ecn: '$500' },
    { label: 'Raw Spreads From', standard: '2.5 pips', pro: '2.0 pips', ecn: '0.0 pips (raw)' },
    { label: 'Commission Per Lot', standard: 'Up to 15$ Per lot', pro: 'Up to 8$ Per lot', ecn: '$3.5 per lot per side' },
    { label: 'Maximum Leverage', standard: 'Up to 1:500', pro: 'Up to 1:500', ecn: 'Up to 1:500' },
    { label: 'Execution Model', standard: 'Market execution', pro: 'STP, no dealing-desk intervention', ecn: 'ECN, direct market access' },
    { label: 'Best For', standard: 'New traders, swing traders, position traders', pro: 'Active day traders, intermediate strategies', ecn: 'Scalpers, algorithmic traders, high-volume professionals' },
    { label: 'Order Execution Speed', standard: '< 18ms', pro: '< 14ms', ecn: '< 9ms (Equinix NY4)' },
    { label: 'Order Book Depth (L2)', standard: 'Standard', pro: 'Enhanced', ecn: 'Full Institutional L2' },
    { label: 'Negative Balance Protection', standard: 'Included', pro: 'Included', ecn: 'Included' },
    { label: 'Dedicated Account Manager', standard: 'Ticket / Chat', pro: 'Priority Chat', ecn: 'Included (1-on-1)' },
];

export default function FullComparison() {
    const [viewMode, setViewMode] = useState('cards'); // 'cards' | 'matrix'

    const handleSignup = () => {
        window.open('https://client.fifomarkets.com/login', '_blank');
    };

    return (
        <section className={styles.fullComparison}>
            <div className={styles.ambientGlowTop} />

            <div className={styles.container}>
                {/* Title Section */}
                <div className={styles.titleSection}>
                    <motion.div
                        className={styles.titleLeft}
                        initial={{ opacity: 0, y: 35, filter: 'blur(8px)' }}
                        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className={styles.badge}>Side-by-side Overview</span>
                        <h2>Full comparison</h2>
                        <p>
                            Evaluate specifications, pricing structures, and order execution parameters across
                            our three tier accounts.
                        </p>
                    </motion.div>

                    {/* View Switcher */}
                    <div className={styles.viewToggle}>
                        <button
                            type="button"
                            className={viewMode === 'cards' ? styles.activeToggle : ''}
                            onClick={() => setViewMode('cards')}
                            aria-label="Card View"
                        >
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <rect x="3" y="3" width="7" height="7" />
                                <rect x="14" y="3" width="7" height="7" />
                                <rect x="14" y="14" width="7" height="7" />
                                <rect x="3" y="14" width="7" height="7" />
                            </svg>
                            <span>Cards</span>
                        </button>
                        <button
                            type="button"
                            className={viewMode === 'matrix' ? styles.activeToggle : ''}
                            onClick={() => setViewMode('matrix')}
                            aria-label="Table View"
                        >
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="3" y1="6" x2="21" y2="6" />
                                <line x1="3" y1="12" x2="21" y2="12" />
                                <line x1="3" y1="18" x2="21" y2="18" />
                            </svg>
                            <span>Matrix</span>
                        </button>
                    </div>
                </div>

                {/* Animated Views */}
                <AnimatePresence mode="wait">
                    {viewMode === 'cards' ? (
                        <motion.div
                            key="cards"
                            className={styles.grid}
                            initial={{ opacity: 0, y: 25 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.5 }}
                        >
                            {COMPARISON_DATA.map((item, index) => (
                                <motion.div
                                    key={item.id}
                                    className={`${styles.items} ${item.highlighted ? styles.highlightedCard : ''}`}
                                    initial={{ opacity: 0, y: 40, filter: 'blur(6px)' }}
                                    whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.7, delay: index * 0.15 }}
                                >
                                    {item.badge && (
                                        <div className={styles.btnAlignement}>
                                            <button type="button" tabIndex={0}>
                                                {item.badge}
                                            </button>
                                        </div>
                                    )}

                                    <div className={styles.header}>
                                        <h3>{item.name}</h3>
                                        <h4>
                                            {item.deposit}/ <span>Deposit</span>
                                        </h4>
                                        <p>{item.desc}</p>
                                        <button
                                            type="button"
                                            className={styles.getStartedBtn}
                                            onClick={handleSignup}
                                            aria-label={`Get started with ${item.name}`}
                                        >
                                            Get started
                                        </button>
                                    </div>

                                    <div className={styles.body}>
                                        <p className={styles.featureHeading}>Features</p>
                                        {item.features.map((feature, fIdx) => (
                                            <div key={fIdx} className={styles.icontext}>
                                                <div className={styles.checkIcon}>
                                                    <svg viewBox="0 0 12 11" fill="none">
                                                        <path
                                                            fillRule="evenodd"
                                                            clipRule="evenodd"
                                                            d="M10.4479 0.266813L3.48678 6.98487L1.63956 5.01126C1.29928 4.69042 0.764561 4.67098 0.375673 4.9432C-0.00349415 5.22515 -0.110439 5.72098 0.122894 6.11959L2.31039 9.67792C2.52428 10.0085 2.89373 10.2127 3.31178 10.2127C3.71039 10.2127 4.08956 10.0085 4.30345 9.67792C4.65345 9.221 11.3326 1.25848 11.3326 1.25848C12.2076 0.364036 11.1479 -0.423464 10.4479 0.257091V0.266813Z"
                                                            fill="#3b82f6"
                                                        />
                                                    </svg>
                                                </div>
                                                <span>{feature}</span>
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    ) : (
                        <motion.div
                            key="matrix"
                            className={styles.tableContainer}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.4 }}
                        >
                            <table className={styles.matrixTable}>
                                <thead>
                                    <tr>
                                        <th>Specification</th>
                                        <th>Standard</th>
                                        <th>PRO</th>
                                        <th className={styles.proCol}>ECN ★</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {MATRIX_ROWS.map((row, idx) => (
                                        <tr key={idx}>
                                            <td className={styles.labelCol}>{row.label}</td>
                                            <td>{row.standard}</td>
                                            <td>{row.pro}</td>
                                            <td className={styles.proCol}>{row.ecn}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
}
