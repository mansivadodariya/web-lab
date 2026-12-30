'use client';

import React from 'react';
import { motion } from 'framer-motion';
import styles from './whyTrade.module.scss';
import Button from '@/components/button';
import { openApp, rise } from '../motion';

// layout: bento (Forex), list (Metals), steps (Indices), split (Commodities) or ledger (Stock)
export default function WhyTrade({ name, layout, header, cards, cta }) {
    const heading = header || { title: 'Why Trade', highlight: `${name} with FIFO Markets.` };
    const action = cta || { title: `Ready to trade ${name} with transparent, institutional pricing?`, button: 'Open Live Account', path: 'register' };

    return (
        <section className={`${styles.whyTrade} ${styles[layout]}`} data-nav-tone="dark">
            <div className="container-md">
                <div className={styles.body}>
                    <motion.div className={styles.heading} {...rise()}>
                        {heading.eyebrow && <div className={styles.eyebrow}>{heading.eyebrow}</div>}
                        <h2>
                            {heading.title} <br />
                            {heading.highlight}
                        </h2>
                        {heading.text && <p>{heading.text}</p>}
                    </motion.div>

                    <div className={styles.cards}>
                        {cards.map((card, index) => (
                            <motion.article key={card.title} {...rise((index % 3) * 0.08)}>
                                <div className={styles.cardTitle}>
                                    <h3>{card.title}</h3>
                                    {card.category && <span>{card.category}</span>}
                                </div>
                                <p>{card.desc}</p>
                                {card.chips && (
                                    <ul>
                                        {card.chips.map((chip) => <li key={chip}>{chip}</li>)}
                                    </ul>
                                )}
                                <div className={styles.cardFoot}>
                                    <b>{card.stat}</b>
                                    <span>
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                            <path d="m5 12.5 4.5 4.5L19 7.5" />
                                        </svg>
                                        Verified Condition
                                    </span>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </div>

                <motion.div className={styles.cta} {...rise()}>
                    <div>
                        <strong>{action.title}</strong>
                        {action.text && <p>{action.text}</p>}
                    </div>
                    <div className={styles.buttons}>
                        <Button text={action.button} onClick={openApp(action.path)} />
                        <Button text="Login" white onClick={openApp('login')} />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
