'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'framer-motion';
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

const MARKETS = ['Forex', 'Metals', 'Indices', 'Crypto'];

// Fixed candle data (open, close, high, low) so server and client render the same chart
const CANDLES = [
    [38, 46, 50, 34], [46, 42, 49, 38], [42, 52, 55, 40], [52, 49, 57, 45], [49, 58, 61, 47],
    [58, 54, 60, 50], [54, 63, 66, 52], [63, 60, 68, 57], [60, 70, 74, 58], [70, 66, 72, 62],
    [66, 74, 79, 64], [74, 71, 77, 67], [71, 80, 84, 69], [80, 76, 83, 72], [76, 86, 90, 74],
];

function CandleChart() {
    const w = 180;
    const h = 96;
    const step = w / CANDLES.length;
    const y = (v) => h - (v / 100) * h;

    return (
        <svg className={styles.candles} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" aria-hidden="true">
            {[0.25, 0.5, 0.75].map((g) => (
                <line key={g} x1="0" x2={w} y1={h * g} y2={h * g} className={styles.gridLine} />
            ))}
            {CANDLES.map(([o, c, hi, lo], i) => {
                const x = i * step + step / 2;
                const up = c >= o;
                return (
                    <g key={i} className={up ? styles.up : styles.down}>
                        <line x1={x} x2={x} y1={y(hi)} y2={y(lo)} />
                        <rect x={x - step * 0.28} width={step * 0.56} y={y(Math.max(o, c))} height={Math.max(2, Math.abs(y(o) - y(c)))} rx="1.2" />
                    </g>
                );
            })}
        </svg>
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
    const reduce = useReducedMotion();

    const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
    const spring = { stiffness: 80, damping: 24 };
    const yA = useSpring(useTransform(scrollYProgress, [0, 1], [60, -60]), spring);
    const yB = useSpring(useTransform(scrollYProgress, [0, 1], [90, -40]), spring);
    const yC = useSpring(useTransform(scrollYProgress, [0, 1], [40, -80]), spring);
    const ghostX = useTransform(scrollYProgress, [0, 1], ['4%', '-14%']);

    const motionStyle = (v) => (reduce ? undefined : { y: v });

    return (
        <section ref={sectionRef} className={styles.poweredTrading} aria-labelledby="powered-trading-title">
            {/* ── Gradient backdrop with oversized ghost type ── */}
            <div className={styles.backdrop} aria-hidden="true">
                <span className={styles.ring} />
                <span className={`${styles.ring} ${styles.ringTwo}`} />
                <motion.div className={styles.ghostText} style={reduce ? undefined : { x: ghostX }}>
                    <span>FIFO Markets runs institutional-level</span>
                    <span>AI trading algorithms around the clock</span>
                    <span>across forex, metals, indices &amp; crypto</span>
                </motion.div>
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
                        {/* Top-right status pill */}
                        <div className={styles.statusPill}>
                            <span className={styles.liveDot} aria-hidden="true" />
                            AI engine live · 24/7
                        </div>

                        <div className={styles.grid}>
                            {/* ── Left: copy ── */}
                            <div className={styles.copy}>
                                <SectionHeader
                                    id="powered-trading-title"
                                    align="left"
                                    className={styles.header}
                                    badge="AI Trading Algorithms"
                                    icon={
                                        <svg viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8z" />
                                            <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" />
                                        </svg>
                                    }
                                    title="24/7 AI-Powered Trading Across"
                                    highlight="Global Markets"
                                    subtitle="FIFO Markets AI engine continuously analyzes forex markets using machine learning, predictive analytics, and real-time market intelligence."
                                />

                                <Link href="/account-type" className={styles.cta}>
                                    Start AI trading
                                    <span className={styles.ctaArrow} aria-hidden="true">
                                        <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                                    </span>
                                </Link>

                                <div className={styles.markets}>
                                    <div className={styles.marketDots} aria-hidden="true">
                                        {MARKETS.map((m) => (
                                            <span key={m}>{m.slice(0, 2)}</span>
                                        ))}
                                    </div>
                                    <p>
                                        One engine trading
                                        <br />
                                        {MARKETS.join(', ')}
                                    </p>
                                </div>
                            </div>

                            {/* ── Right: floating glass cards ── */}
                            <div className={styles.stage}>
                                {/* Card A: performance */}
                                <motion.div className={`${styles.card} ${styles.cardStats}`} style={motionStyle(yA)}>
                                    <span className={styles.cardLabel}>AI portfolio profit</span>
                                    <div className={styles.statRow}>
                                        <strong>$12,856</strong>
                                        <div className={styles.statMeta}>
                                            <span className={styles.badgeUp}>+28%</span>
                                            <small>This month</small>
                                        </div>
                                    </div>
                                    <p className={styles.cardText}>
                                        Net return generated by automated strategies across every connected market.
                                    </p>
                                    <div className={styles.chartArea}>
                                        <div className={styles.chartBox}>
                                            <div className={styles.chartHead}>
                                                <span>EUR/USD</span>
                                                <em>1H</em>
                                            </div>
                                            <CandleChart />
                                        </div>
                                        <span className={`${styles.bar} ${styles.barBlue}`} />
                                        <span className={`${styles.bar} ${styles.barGold}`} />
                                    </div>
                                    <ul className={styles.legend}>
                                        <li><i className={styles.dotWhite} />Forex</li>
                                        <li><i className={styles.dotBlue} />Indices</li>
                                        <li><i className={styles.dotGold} />Metals</li>
                                    </ul>
                                </motion.div>

                                {/* Card B: live executions */}
                                <motion.div className={`${styles.card} ${styles.cardTrades}`} style={motionStyle(yB)}>
                                    <div className={styles.tradeStack}>
                                        <div className={styles.tradeRow}>
                                            <span className={`${styles.tradeIcon} ${styles.iconBlue}`}>€</span>
                                            <div>
                                                <b>EUR/USD · Buy</b>
                                                <small>Executed by AI</small>
                                            </div>
                                            <div className={styles.tradeValue}>
                                                <b>+$214.50</b>
                                                <small>+0.82%</small>
                                            </div>
                                        </div>
                                        <div className={`${styles.tradeRow} ${styles.tradeRowBack}`}>
                                            <span className={`${styles.tradeIcon} ${styles.iconGold}`}>Au</span>
                                            <div>
                                                <b>XAU/USD · Sell</b>
                                                <small>Executed by AI</small>
                                            </div>
                                            <div className={styles.tradeValue}>
                                                <b>+$561.25</b>
                                                <small>+1.14%</small>
                                            </div>
                                        </div>
                                        <span className={styles.tradeRowGhost} />
                                    </div>
                                    <div className={styles.tradesHead}>
                                        <h3>Multi-market automation</h3>
                                        <span className={styles.chip}>
                                            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2L4 14h7l-1 8 9-12h-7z" /></svg>
                                            live
                                        </span>
                                    </div>
                                    <p className={styles.cardTextMuted}>
                                        Trades are opened, managed and closed automatically across forex,
                                        metals, indices and crypto, with no manual input.
                                    </p>
                                </motion.div>

                                {/* Card C: AI signal */}
                                <motion.div className={`${styles.card} ${styles.cardSignal}`} style={motionStyle(yC)}>
                                    <span className={styles.signalMark} aria-hidden="true">
                                        <svg viewBox="0 0 24 24"><path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8z" /></svg>
                                    </span>
                                    <p className={styles.signalText}>
                                        Bullish momentum on EUR/USD. Entry placed with a risk-adjusted stop loss and
                                        take profit, monitored in real time.
                                    </p>
                                    <div className={styles.confidence}>
                                        <div className={styles.confidenceHead}>
                                            <span>AI confidence</span>
                                            <b>92%</b>
                                        </div>
                                        <div className={styles.meter}><span style={{ width: '92%' }} /></div>
                                    </div>
                                    <div className={styles.signalFoot}>
                                        <span className={styles.signalAvatar} aria-hidden="true">AI</span>
                                        <div>
                                            <b>Predictive signal</b>
                                            <small>Risk management on</small>
                                        </div>
                                    </div>
                                </motion.div>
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
