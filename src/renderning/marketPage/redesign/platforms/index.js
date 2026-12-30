'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import styles from './platforms.module.scss';
import { rise } from '../motion';

const CHECKLIST = [
    'Advanced charting tools and built-in technical indicators',
    'One-click execution and multiple order types (Market, Limit, Stop)',
    'Automated trading via Expert Advisors and trading bots',
    'Browser-based WebTrader with no download required',
    'Full mobile trading apps on iOS and Android with live alerts',
];

const PLATFORMS = ['MetaTrader 5', 'WebTrader', 'Mobile App', 'cTrader'];

export default function Platforms({ name, text, checklist = CHECKLIST }) {
    const [active, setActive] = useState(PLATFORMS[0]);

    return (
        <section className={styles.platforms} data-nav-tone="dark">
            <div className={`container-md ${styles.grid}`}>
                <motion.div {...rise()}>
                    <h2>
                        Best Platforms <br />
                        to Trade {name}
                    </h2>
                    <p>
                        {text || `Trade ${name} on MT5, WebTrader, and the FIFO Markets mobile app with the same pricing and ultra-low latency execution standard across every device.`}
                    </p>
                    <div className={styles.tabs}>
                        {PLATFORMS.map((platform) => (
                            <button key={platform} type="button" aria-pressed={active === platform} onClick={() => setActive(platform)}>
                                {platform}
                            </button>
                        ))}
                    </div>
                </motion.div>

                <motion.ul {...rise(0.1)}>
                    {checklist.map((item) => (
                        <li key={item}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="m5 12.5 4.5 4.5L19 7.5" />
                            </svg>
                            {item}
                        </li>
                    ))}
                </motion.ul>
            </div>
        </section>
    );
}
