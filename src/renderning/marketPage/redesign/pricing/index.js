'use client';

import React from 'react';
import { motion } from 'framer-motion';
import styles from './pricing.module.scss';
import { rise } from '../motion';

const LAYOUTS = { cards: Cards, bars: Bars, columns: Columns, tiles: Tiles, board: Board };

// Forex: one card per pair group
function Cards({ rows }) {
    return (
        <div className={styles.cards}>
            {rows.map((row, index) => (
                <motion.article key={row.category} {...rise(index * 0.08)}>
                    <h3>{row.category}</h3>
                    <ul>
                        {row.examples.split(', ').map((pair) => <li key={pair}>{pair}</li>)}
                    </ul>
                    <span className={styles.label}>Spread From</span>
                    <strong>{row.spread}</strong>
                    <div className={styles.leverage}>
                        <span>Typical Leverage</span>
                        <b>{row.leverage}</b>
                    </div>
                </motion.article>
            ))}
        </div>
    );
}

// Metals: a cast bar in each metal leads its row
function Bars({ rows, columns }) {
    return (
        <motion.table className={styles.bars} {...rise()}>
            <thead>
                <tr>
                    <th aria-label="Symbol" />
                    <th>{columns[0]}</th>
                    <th>{columns[1]}</th>
                    <th>Spread From</th>
                    <th>Typical Leverage</th>
                </tr>
            </thead>
            <tbody>
                {rows.map((row) => (
                    <tr key={row.category}>
                        <td className={styles.barCell}>
                            <span className={`${styles.bar} ${styles[row.category.toLowerCase()] || ''}`}>{row.examples.slice(0, 3)}</span>
                        </td>
                        <td className={styles.name}>{row.category}</td>
                        <td className={styles.example}>{row.examples}</td>
                        <td className={styles.spread} data-label="Spread From">{row.spread}</td>
                        <td className={styles.lev} data-label="Typical Leverage">{row.leverage}</td>
                    </tr>
                ))}
            </tbody>
        </motion.table>
    );
}

// Indices: columns; the taller ones carry the higher leverage
function Columns({ rows }) {
    return (
        <div className={styles.columns}>
            {rows.map((row, index) => (
                <motion.article key={row.category} {...rise(index * 0.06, 50)}>
                    <div className={styles.columnTop}>
                        <strong>{row.spread}</strong>
                        <span className={styles.label}>Spread From</span>
                    </div>
                    <div className={`${styles.column} ${row.leverage.endsWith('1:500') ? styles.tall : ''} ${index === 0 ? styles.lead : ''}`}>
                        <h3>{row.category}</h3>
                        <span>{row.examples}</span>
                    </div>
                    <b>{row.leverage}</b>
                </motion.article>
            ))}
        </div>
    );
}

// Commodities: each tile takes the colour of its material
function Tiles({ rows }) {
    return (
        <div className={styles.tiles}>
            {rows.map((row, index) => (
                <motion.article key={row.category} className={styles[row.category.toLowerCase().replace(/\s/g, '')]} {...rise((index % 3) * 0.08)}>
                    <h3>{row.category}</h3>
                    <span>{row.examples}</span>
                    <div className={styles.tileFoot}>
                        <div>
                            <span className={styles.label}>Spread From</span>
                            <strong>{row.spread}</strong>
                        </div>
                        <div>
                            <span className={styles.label}>Typical Leverage</span>
                            <b>{row.leverage}</b>
                        </div>
                    </div>
                </motion.article>
            ))}
        </div>
    );
}

// Stock: a split-flap exchange board
function Board({ rows, columns }) {
    return (
        <motion.div className={styles.board} {...rise()}>
            <table>
                <thead>
                    <tr>
                        <th>{columns[1]}</th>
                        <th>{columns[0]}</th>
                        <th>Spread From</th>
                        <th>Typical Leverage</th>
                    </tr>
                </thead>
                <tbody>
                    {rows.map((row) => {
                        const [ticker, exchange = ''] = row.examples.split(' ');
                        return (
                            <tr key={row.category}>
                                <td className={styles.ticker} aria-label={ticker}>
                                    <div aria-hidden="true">
                                        {[...ticker.padEnd(5)].map((letter, index) => <span key={index}>{letter}</span>)}
                                    </div>
                                </td>
                                <td className={styles.company}>
                                    {row.category}
                                    <small>{exchange.replace(/[()]/g, '')}</small>
                                </td>
                                <td className={styles.spread} data-label="Spread From">{row.spread}</td>
                                <td className={styles.lev} data-label="Typical Leverage">{row.leverage}</td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </motion.div>
    );
}

export default function Pricing({ layout, rows, tradingHours, columns = ['Category / Asset', 'Examples / Symbol'] }) {
    const Layout = LAYOUTS[layout];

    return (
        <section className={styles.pricing} id="pricing" data-nav-tone="light">
            <div className="container-md">
                <motion.h2 {...rise()}>Instruments &amp; Pricing</motion.h2>
                <Layout rows={rows} columns={columns} />
                <motion.p className={styles.hours} {...rise(0.1)}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="9.5" />
                        <path d="M12 6.5V12l3.5 2" />
                    </svg>
                    <span><b>Trading hours:</b> {tradingHours}</span>
                </motion.p>
            </div>
        </section>
    );
}
