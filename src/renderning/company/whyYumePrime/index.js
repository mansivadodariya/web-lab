'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import styles from './whyYumePrime.module.scss';

const WHY_ITEMS = [
    {
        num: '01',
        title: 'Execution first infrastructure',
        desc: 'Built around speed and reliability, not marketing claims',
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
                <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
                <line x1="6" y1="6" x2="6.01" y2="6" />
                <line x1="6" y1="18" x2="6.01" y2="18" />
                <path d="M10 6h8M10 18h8" />
            </svg>
        ),
    },
    {
        num: '02',
        title: 'Full pricing transparency',
        desc: 'Published spreads and commissions across all three account types, no fine print that never applies in practice',
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
                <path d="M12 2a10 10 0 0 1 10 10" strokeDasharray="3 3" />
            </svg>
        ),
    },
    {
        num: '03',
        title: 'Client fund security',
        desc: 'Funds held in accounts segregated from company operating capital',
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="m9 12 2 2 4-4" />
            </svg>
        ),
    },
    {
        num: '04',
        title: 'One account, six markets',
        desc: 'Forex, metals, indices, crypto CFDs, commodities, and stock CFDs from a single login',
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="7" height="7" rx="1.5" />
                <rect x="14" y="3" width="7" height="7" rx="1.5" />
                <rect x="14" y="14" width="7" height="7" rx="1.5" />
                <rect x="3" y="14" width="7" height="7" rx="1.5" />
            </svg>
        ),
    },
    {
        num: '05',
        title: 'Trade anywhere, same conditions',
        desc: 'MT5, WebTrader, and mobile app, all synced to one account',
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
                <line x1="12" y1="18" x2="12.01" y2="18" />
                <path d="M9 6h6" />
            </svg>
        ),
    },
    {
        num: '06',
        title: 'Global reach, regional understanding',
        desc: 'Headquartered in St. Lucia, serving traders across multiple regions with support that understands local hours and needs',
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
        ),
    },
    {
        num: '07',
        title: 'Built for the long trade',
        desc: 'Support and partnerships structured for traders who stay, not just convert',
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
        ),
    },
];

const TOTAL = WHY_ITEMS.length;
const AUTOPLAY_MS = 3000;

export default function WhyYumePrime() {
    const trackRef = useRef(null);
    const touchingRef = useRef(false);
    const [active, setActive] = useState(0);
    const inView = useInView(trackRef, { amount: 0.4 });

    // Distance between the left edges of two neighbouring cards.
    const getStep = useCallback(() => {
        const track = trackRef.current;
        if (!track) return 1;
        const cards = track.querySelectorAll('[data-card]');
        if (cards.length < 2) return track.clientWidth || 1;
        return cards[1].offsetLeft - cards[0].offsetLeft;
    }, []);

    const goTo = useCallback(
        (index) => {
            const track = trackRef.current;
            if (!track) return;
            const next = Math.max(0, Math.min(TOTAL - 1, index));
            track.scrollTo({ left: next * getStep(), behavior: 'smooth' });
            setActive(next);
        },
        [getStep]
    );

    useEffect(() => {
        const track = trackRef.current;
        if (!track) return undefined;
        let frame = 0;
        const onScroll = () => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => {
                const index = Math.round(track.scrollLeft / getStep());
                setActive(Math.max(0, Math.min(TOTAL - 1, index)));
            });
        };
        track.addEventListener('scroll', onScroll, { passive: true });
        return () => {
            cancelAnimationFrame(frame);
            track.removeEventListener('scroll', onScroll);
        };
    }, [getStep]);

    // Auto-advance one card at a time, looping back to the first. The timer
    // restarts whenever the active card changes, so manual moves get a full pause.
    useEffect(() => {
        if (!inView || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
        const canHover = window.matchMedia('(hover: hover)').matches;
        const timer = setInterval(() => {
            const track = trackRef.current;
            if (!track || document.hidden || touchingRef.current) return;
            // Hold while someone is reading a card or navigating by keyboard.
            if (canHover && track.querySelector('[data-card]:hover')) return;
            if (track.closest('section').querySelector(':focus-visible')) return;
            goTo((active + 1) % TOTAL);
        }, AUTOPLAY_MS);
        return () => clearInterval(timer);
    }, [active, goTo, inView]);

    const progress = (active / (TOTAL - 1)) * 100;

    return (
        <section className={styles.whyYumePrime} data-nav-tone="dark">
            <div className="container-xl">
                <div className={styles.top}>
                    <div className={styles.heading}>
                        <motion.span
                            className={styles.tag}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            Why FIFO Markets
                        </motion.span>

                        <motion.h2
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                        >
                            Built for precision and control.
                        </motion.h2>

                        <motion.h3
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        >
                            FIFO Markets connects you <br />
                            to global markets.
                        </motion.h3>
                    </div>

                    <div className={styles.nav}>
                        <button
                            type="button"
                            aria-label="Previous step"
                            onClick={() => goTo(active - 1)}
                            disabled={active === 0}
                        >
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
                        </button>
                        <button
                            type="button"
                            aria-label="Next step"
                            className={styles.navNext}
                            onClick={() => goTo(active + 1)}
                            disabled={active === TOTAL - 1}
                        >
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                        </button>
                    </div>
                </div>

                <div className={styles.progress}>
                    <div className={styles.rail}>
                        <span className={styles.fill} style={{ width: `${progress}%` }} />
                    </div>
                    {WHY_ITEMS.map((item, index) => (
                        <button
                            key={item.num}
                            type="button"
                            aria-label={`Step ${index + 1}: ${item.title}`}
                            aria-current={index === active ? 'step' : undefined}
                            className={`${styles.dot} ${index < active ? styles.done : ''} ${index === active ? styles.current : ''}`}
                            onClick={() => goTo(index)}
                        >
                            {index + 1}
                        </button>
                    ))}
                </div>

                <div className={styles.viewport}>
                    <div
                        className={styles.track}
                        ref={trackRef}
                        onTouchStart={() => { touchingRef.current = true; }}
                        onTouchEnd={() => { touchingRef.current = false; }}
                        onTouchCancel={() => { touchingRef.current = false; }}
                    >
                        {WHY_ITEMS.map((item, index) => (
                            <motion.article
                                key={item.num}
                                data-card
                                className={`${styles.card} ${index === active ? styles.cardActive : ''} ${index < active ? styles.cardPast : ''}`}
                                initial={{ opacity: 0, y: 36 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.01 }}
                                transition={{ duration: 0.65, delay: Math.min(index, 4) * 0.08, ease: [0.16, 1, 0.3, 1] }}
                                onClick={() => goTo(index)}
                            >
                                <span className={styles.bigNum} aria-hidden="true">{index + 1}</span>
                                <div className={styles.iconWrap}>{item.icon}</div>
                                <div className={styles.body}>
                                    <span className={styles.step}>Step {index + 1}</span>
                                    <h4>{item.title}</h4>
                                    <p>{item.desc}</p>
                                </div>
                            </motion.article>
                        ))}
                        <span className={styles.spacer} aria-hidden="true" />
                    </div>
                    <span className={styles.fade} aria-hidden="true" />
                </div>
            </div>
        </section>
    );
}
