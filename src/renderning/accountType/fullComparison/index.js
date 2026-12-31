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

// The figures people compare first are split up, to set the number large: { before, number, unit }.
// kind 'price' highlights it; bar is its share of the largest value in the row
const MATRIX_ROWS = [
    { label: 'Minimum Deposit', kind: 'price', standard: { number: '$50' }, pro: { number: '$250' }, ecn: { number: '$500' } },
    {
        label: 'Raw Spreads From',
        kind: 'metric',
        standard: { number: '2.5', unit: 'pips', bar: 100 },
        pro: { number: '2.0', unit: 'pips', bar: 80 },
        ecn: { number: '0.0', unit: 'pips (raw)', bar: 0 },
    },
    {
        label: 'Commission Per Lot',
        kind: 'price',
        standard: { before: 'Up to', number: '15$', unit: 'Per lot' },
        pro: { before: 'Up to', number: '8$', unit: 'Per lot' },
        ecn: { number: '$3.5', unit: 'per lot per side' },
    },
    {
        label: 'Order Execution Speed',
        kind: 'metric',
        standard: { number: '< 18', unit: 'ms', bar: 100 },
        pro: { number: '< 14', unit: 'ms', bar: 78 },
        ecn: { number: '< 9', unit: 'ms (Equinix NY4)', bar: 50 },
    },
    { label: 'Execution Model', standard: 'Market execution', pro: 'STP, no dealing-desk intervention', ecn: 'ECN, direct market access' },
    { label: 'Order Book Depth (L2)', standard: 'Standard', pro: 'Enhanced', ecn: 'Full Institutional L2' },
    { label: 'Maximum Leverage', standard: 'Up to 1:500', pro: 'Up to 1:500', ecn: 'Up to 1:500' },
    { label: 'Best For', standard: 'New traders, swing traders, position traders', pro: 'Active day traders, intermediate strategies', ecn: 'Scalpers, algorithmic traders, high-volume professionals' },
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
        sizes="110px"
    />
);

const Check = () => (
    <svg className={styles.check} viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3.5 9.6 7.4 13.4 14.6 5.2" />
    </svg>
);

const Value = ({ value }) => {
    if (typeof value === 'string') {
        return value === 'Included' ? <span className={styles.included}><Check />{value}</span> : value;
    }
    const { before, number, unit, bar } = value;
    return (
        <>
            <span className={styles.figure}>
                {before && <small>{before} </small>}
                <strong>{number}</strong>
                {unit && <small> {unit}</small>}
            </span>
            {bar !== undefined && (
                <span className={styles.bar} aria-hidden="true">
                    <span style={{ width: `${bar}%` }} />
                </span>
            )}
        </>
    );
};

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
            tone={item.id === 'ecn' ? 'ink' : item.id === 'pro' ? 'blue' : 'ghost'}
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
                        <motion.div key="matrix" className={styles.matrix} {...viewMotion}>
                            <table className={styles.matrixTable}>
                            <thead>
                                <tr>
                                    <th scope="col"><span className={styles.srOnly}>Specification</span></th>
                                    {COMPARISON_DATA.map((item) => (
                                        <th key={item.id} scope="col" className={styles[item.id]}>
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
                                    <tr key={row.label} className={row.kind ? styles[row.kind] : ''}>
                                        <th scope="row">{row.label}</th>
                                        {COMPARISON_DATA.map(({ id }) => (
                                            <td key={id} className={styles[id]}><Value value={row[id]} /></td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                            <tfoot>
                                <tr>
                                    <td className={styles.blank} />
                                    {COMPARISON_DATA.map((item) => (
                                        <td key={item.id} className={styles[item.id]}>{cta(item)}</td>
                                    ))}
                                </tr>
                            </tfoot>
                        </table>
                        </motion.div>
                    ) : (
                        <motion.div key="cards" className={styles.grid} {...viewMotion}>
                            {COMPARISON_DATA.map((item) => (
                                <article key={item.id} className={`${styles.card} ${styles[item.id]}`}>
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
                                                <Check />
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
