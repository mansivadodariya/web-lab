'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import SectionHeader from '@/components/sectionHeader';
import styles from './poweredTrading.module.scss';

const EASE = [0.16, 1, 0.3, 1];

const fadeUp = (delay = 0) => ({
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.9, delay, ease: EASE } },
});

const FEATURES = [
    'AI-powered trade execution',
    'Multi-market automation',
    'Predictive analytics',
    'Risk management systems',
    'Real-time AI monitoring',
    'Institutional-grade infrastructure',
];

// Oversized backdrop type; each row loops sideways forever
const GHOST_ROWS = [
    'Track every income stream in one place',
    'Invite friends and earn together',
    'across forex, metals, indices & crypto',
];

const MARKETS = ['Forex', 'Metals', 'Indices', 'Crypto'];

// Bar heights (%) for a decorative growth chart; no figures are shown
const BARS = [42, 55, 50, 72, 64, 88, 100];

function BusinessChart() {
    return (
        <div className={styles.bizBars} aria-hidden="true">
            {BARS.map((h, i) => (
                <span
                    key={i}
                    className={`${styles.bizBar} ${i === BARS.length - 1 ? styles.bizBarActive : ''}`}
                    style={{ height: `${h}%` }}
                />
            ))}
        </div>
    );
}

function LiveClock() {
    const [time, setTime] = useState(null);

    useEffect(() => {
        const fmt = new Intl.DateTimeFormat('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            timeZone: 'Europe/London',
        });
        const tick = () => setTime(fmt.format(new Date()));
        tick();
        const id = setInterval(tick, 15000);
        return () => clearInterval(id);
    }, []);

    return (
        <div className={styles.clock}>
            <span className={styles.clockZone}>
                <span className={styles.liveDot} aria-hidden="true" />
                London (UTC +0)
            </span>
            <span className={styles.clockTime} suppressHydrationWarning>{time ?? '--:--'}</span>
            <span className={styles.clockNote}>Markets monitored 24/7</span>
        </div>
    );
}

export default function PoweredTrading() {
    const sectionRef = useRef(null);

    return (
        <section ref={sectionRef} className={styles.poweredTrading} data-nav-tone="light" aria-labelledby="powered-trading-title">
            {/* ── Gradient backdrop with oversized ghost type ── */}
            <div className={styles.backdrop} aria-hidden="true">
                <span className={styles.ring} />
                <span className={`${styles.ring} ${styles.ringTwo}`} />
                <div className={styles.ghostText}>
                    {GHOST_ROWS.map((text, row) => (
                        <div key={text} className={`${styles.ghostRow} ${row % 2 ? styles.ghostRowReverse : ''}`}>
                            {/* four copies: the track slides by half its width, so the loop has no seam */}
                            {[0, 1, 2, 3].map((copy) => (
                                <span key={copy}>{text}</span>
                            ))}
                        </div>
                    ))}
                </div>
            </div>

            <div className="container-md">
                <motion.div
                    className={styles.frame}
                    variants={fadeUp()}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.15 }}
                >
                    <div className={styles.panel}>
                        <div className={styles.grid}>
                            {/* ── Left: copy ── */}
                            <div className={styles.copy}>
                                <SectionHeader
                                    id="powered-trading-title"
                                    align="left"
                                    className={styles.header}
                                    badge="Your Client Dashboard"
                                    icon={
                                        <svg viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8z" />
                                            <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" />
                                        </svg>
                                    }
                                    title="Track Every Income Stream, Invite &"
                                    highlight="Earn Together"
                                    subtitle="One dashboard for your income, deposits and business volume, updated live, with a personal link to invite friends and grow your team."
                                />

                                <div className={styles.ctaRow}>
                                    <Link href="/account-type" className={styles.cta}>
                                        Open your dashboard
                                        <span className={styles.ctaArrow} aria-hidden="true">
                                            <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                                        </span>
                                    </Link>
                                    <span className={styles.statusPill}>
                                        <span className={styles.liveDot} aria-hidden="true" />
                                        Updated live · 24/7
                                    </span>
                                </div>

                                <div className={styles.markets}>
                                    <div className={styles.marketDots} aria-hidden="true">
                                        {MARKETS.map((m) => (
                                            <span key={m}>{m.slice(0, 2)}</span>
                                        ))}
                                    </div>
                                    <p>
                                        One account for
                                        <br />
                                        {MARKETS.join(', ')}
                                    </p>
                                </div>
                            </div>

                            {/* ── Right: the dashboard, with two cards of equal height below it ── */}
                            <div className={styles.stage}>
                                {/* The real member dashboard, landscape, full width */}
                                <div className={`${styles.card} ${styles.cardDashboard}`}>
                                    <div className={styles.dashboardShot}>
                                        <img
                                            src="/assets/images/laptop.png"
                                            alt="FIFO Markets member dashboard showing income, team size, referral link and wallet distribution"
                                            loading="lazy"
                                            decoding="async"
                                        />
                                    </div>
                                </div>

                                {/* Card A: earnings, no figures */}
                                <div className={`${styles.card} ${styles.cardStats}`}>
                                    <span className={styles.cardLabel}>Earnings</span>
                                    <p className={styles.cardTitle}>Track every income stream</p>
                                    <p className={styles.cardSub}>Income, deposits and business volume, updated live.</p>
                                    <BusinessChart />
                                </div>

                                {/* Card C: referral link */}
                                <div className={`${styles.card} ${styles.cardSignal}`}>
                                    <span className={styles.signalMark} aria-hidden="true">
                                        <svg viewBox="0 0 24 24"><path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1" /></svg>
                                    </span>
                                    <p className={styles.cardTitle}>Invite &amp; earn together</p>
                                    <p className={styles.cardSub}>One personal link to invite friends and grow your team.</p>
                                    <div className={styles.linkField} aria-hidden="true">
                                        <span>fifomarkets.com/referral/your-id</span>
                                        <em>Copy</em>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* ── Bottom strip ── */}
                    <div className={styles.bottomBar}>
                        <LiveClock />
                        <span className={styles.bottomDivider} aria-hidden="true" />
                        <ul className={styles.featureList}>
                            {FEATURES.map((f) => (
                                <li key={f}>
                                    <span className={styles.featureCheck} aria-hidden="true">
                                        <svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                                    </span>
                                    {f}
                                </li>
                            ))}
                        </ul>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
