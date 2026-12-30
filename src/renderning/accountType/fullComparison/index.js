'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './fullComparison.module.scss';
import ActionButton from '../actionButton';

const COMPARISON_DATA = [
    {
        id: 'standard',
        name: 'Standard',
        deposit: '$50',
        desc: 'Built for traders starting out. Simple spread-only pricing with no separate commission — the easiest way to understand exactly what you’re paying.',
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
        badge: 'Dedicated relationship manager included',
        desc: 'Raw, institutional-grade pricing for professionals and high-volume traders. The tightest spreads on the platform, with full order-book depth and priority execution.',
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

const VIEWS = [
    { id: 'matrix', label: 'Matrix' },
    { id: 'cards', label: 'Cards' },
];

const Pillar = ({ id }) => (
    <Image
        className={styles.pillar}
        src={`/assets/images/accountTypes/podium-${id}.webp`}
        alt=""
        width={420}
        height={520}
        sizes="80px"
    />
);

const viewMotion = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -14 },
    transition: { duration: 0.35 },
};

export default function FullComparison() {
    const [viewMode, setViewMode] = useState('matrix'); // 'matrix' | 'cards'

    const handleSignup = () => {
        window.open('https://app.fifomarkets.com/login', '_blank');
    };

    const cta = (item) => (
        <ActionButton
            text="Get started"
            tone={item.id === 'ecn' ? 'gold' : 'ghost'}
            label={`Get started with ${item.name}`}
            onClick={handleSignup}
        />
    );

    return (
        <section className={styles.fullComparison} data-nav-tone="dark">
            <div className="container-md">
                <div className={styles.titleSection}>
                    <motion.div
                        initial={{ opacity: 0, y: 28 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <div className={styles.eyebrow}>Side-by-side Overview</div>
                        <h2>Full comparison</h2>
                        <p>
                            Evaluate specifications, pricing structures, and order execution parameters across
                            our three tier accounts.
                        </p>
                    </motion.div>

                    <div className={styles.viewToggle} role="group" aria-label="Comparison view">
                        {VIEWS.map((view) => (
                            <button
                                key={view.id}
                                type="button"
                                className={viewMode === view.id ? styles.activeToggle : ''}
                                aria-pressed={viewMode === view.id}
                                onClick={() => setViewMode(view.id)}
                            >
                                {view.label}
                            </button>
                        ))}
                    </div>
                </div>

                <AnimatePresence mode="wait" initial={false}>
                    {viewMode === 'matrix' ? (
                        <motion.table key="matrix" className={styles.matrixTable} {...viewMotion}>
                            <thead>
                                <tr>
                                    <th scope="col"><span className={styles.srOnly}>Specification</span></th>
                                    {COMPARISON_DATA.map((item) => (
                                        <th key={item.id} scope="col" className={item.id === 'ecn' ? styles.ecnCol : ''}>
                                            <div className={styles.plan}>
                                                <Pillar id={item.id} />
                                                <div>
                                                    {item.name}
                                                    <small>{item.deposit} deposit</small>
                                                </div>
                                            </div>
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {MATRIX_ROWS.map((row) => (
                                    <tr key={row.label}>
                                        <th scope="row">{row.label}</th>
                                        {[row.standard, row.pro, row.ecn].map((value, idx) => (
                                            <td key={idx} className={idx === 2 ? styles.ecnCol : ''}>
                                                {value === 'Included' && <span className={styles.check} aria-hidden="true">✓</span>}
                                                {value}
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                            <tfoot>
                                <tr>
                                    <td className={styles.blank} />
                                    {COMPARISON_DATA.map((item) => (
                                        <td key={item.id} className={item.id === 'ecn' ? styles.ecnCol : ''}>{cta(item)}</td>
                                    ))}
                                </tr>
                            </tfoot>
                        </motion.table>
                    ) : (
                        <motion.div key="cards" className={styles.grid} {...viewMotion}>
                            {COMPARISON_DATA.map((item) => (
                                <article key={item.id} className={`${styles.card} ${item.id === 'ecn' ? styles.ecnCard : ''}`}>
                                    <div className={styles.plan}>
                                        <Pillar id={item.id} />
                                        <div>
                                            <h3>{item.name}</h3>
                                            <strong>{item.deposit}<small> / Deposit</small></strong>
                                        </div>
                                    </div>
                                    {item.badge && <div className={styles.cardBadge}>{item.badge}</div>}
                                    <p className={styles.desc}>{item.desc}</p>
                                    {cta(item)}
                                    <h4>Features</h4>
                                    <ul>
                                        {item.features.map((feature) => (
                                            <li key={feature}>
                                                <span className={styles.check} aria-hidden="true">✓</span>
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                </article>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
}
