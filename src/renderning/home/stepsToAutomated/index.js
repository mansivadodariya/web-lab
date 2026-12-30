'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion';
import SectionHeader from '@/components/sectionHeader';
import styles from './stepsToAutomated.module.scss';

const LOGIN_URL = 'https://app.fifomarkets.com/login';
const EASE = [0.16, 1, 0.3, 1];

// Desktop pins the section and scrolling moves through the steps; smaller screens tap instead
const PIN_QUERY = '(min-width: 1025px) and (min-height: 700px)';

// What is on a screen comes in a little low and blurred, and leaves upward
const screenSwap = {
    initial: { opacity: 0, y: 18, filter: 'blur(6px)' },
    animate: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.55, ease: EASE } },
    exit: { opacity: 0, y: -12, filter: 'blur(6px)', transition: { duration: 0.25 } },
};

// Pop-out cards spring in after the screen has changed
const popIn = (delay = 0.25) => ({
    initial: { opacity: 0, scale: 0.86, y: 16 },
    animate: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', stiffness: 260, damping: 22, delay } },
    exit: { opacity: 0, scale: 0.92, transition: { duration: 0.2 } },
});

// The monitor and the phone swap places
const deviceSwap = {
    initial: { opacity: 0, scale: 0.9, y: 30 },
    animate: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
    exit: { opacity: 0, scale: 0.94, y: 20, transition: { duration: 0.3 } },
};

// ── Screen contents (the cards this section had before) ───────────
const PlansCard = () => (
    <div className={styles.glassCard}>
        <div className={styles.cardHeader}>
            <div className={styles.cardHeaderLeft}>
                <span className={styles.widgetTag}>ACCOUNT CLASS</span>
                <h4 className={styles.cardTitle}>Trading Accounts</h4>
            </div>
            <span className={styles.activePlanBadge}>
                <span className={styles.greenPulse} />
                Instant Setup
            </span>
        </div>

        <div className={styles.plansGrid}>
            <div className={styles.planCol}>
                <div className={styles.planTop}>
                    <span className={styles.planTag}>STANDARD</span>
                    <span className={styles.planPrice}>$50</span>
                </div>
                <ul className={styles.planFeatures}>
                    <li>Spread from 1.2 pips</li>
                    <li>Zero Commission</li>
                    <li>Leverage Up to 1:500</li>
                </ul>
            </div>

            <div className={`${styles.planCol} ${styles.activePlan}`}>
                <div className={styles.popularBadge}>POPULAR</div>
                <div className={styles.planTop}>
                    <span className={styles.planTag}>PLUS</span>
                    <span className={styles.planPrice}>$250</span>
                </div>
                <ul className={styles.planFeatures}>
                    <li>Spread from 0.6 pips</li>
                    <li>Low Commission</li>
                    <li>Leverage Up to 1:500</li>
                </ul>
            </div>

            <div className={styles.planCol}>
                <div className={styles.planTop}>
                    <span className={styles.planTag}> ECN</span>
                    <span className={styles.planPrice}>$500</span>
                </div>
                <ul className={styles.planFeatures}>
                    <li>Raw Spreads 0.0 pips</li>
                    <li>Institutional NY4</li>
                    <li>Leverage Up to 1:500</li>
                </ul>
            </div>
        </div>

        <div className={styles.cardFooter}>
            <span className={styles.footerNote}>✓ Tier-1 Segregated Accounts • Negative Balance Protection</span>
        </div>
    </div>
);

const DepositCard = () => (
    <div className={styles.glassCard}>
        <div className={styles.cardHeader}>
            <div className={styles.cardHeaderLeft}>
                <span className={styles.widgetTag}>SECURE GATEWAY</span>
                <h4 className={styles.cardTitle}>Deposit &amp; Fund</h4>
            </div>
            <span className={styles.secureBadge}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                SSL 256-Bit
            </span>
        </div>

        <div className={styles.depositContent}>
            <div className={styles.networkSelector}>
                <span className={styles.networkLabel}>Method:</span>
                <div className={styles.networkPills}>
                    <span className={`${styles.netPill} ${styles.activeNet}`}>Bank Wire</span>
                    <span className={styles.netPill}>Visa / Master</span>
                    <span className={styles.netPill}>USDT</span>
                </div>
            </div>

            <div className={styles.amountInputRow}>
                <div className={styles.inputLeft}>
                    <span className={styles.inputLabel}>Deposit Amount</span>
                    <span className={styles.amountVal}>1,000.00</span>
                </div>
                <div className={styles.currencyBadge}>
                    <span className={styles.usdtIcon}>$</span>
                    <span>USD</span>
                </div>
            </div>

            <div className={styles.depositDetailsRow}>
                <span>
                    Deposit Fee: <strong>$0.00 (Zero Fee)</strong>
                </span>
                <span>
                    Processing: <strong>Instant / Same-Day</strong>
                </span>
            </div>
            <a href={LOGIN_URL} target="_blank" rel="noreferrer" className={styles.confirmBtn}>
                <span>Proceed to Deposit</span>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                </svg>
            </a>
        </div>
    </div>
);

const TelemetryCard = () => (
    <div className={styles.glassCard}>
        <div className={styles.cardHeader}>
            <div className={styles.cardHeaderLeft}>
                <span className={styles.widgetTag}>PLATFORM SUITE</span>
                <h4 className={styles.cardTitle}>Execution</h4>
            </div>
            <span className={styles.liveTradeBadge}>
                <span className={styles.greenPulse} />
                MT5
            </span>
        </div>

        <div className={styles.earningsContent}>
            <div className={styles.statRow}>
                <div className={styles.amountBlock}>
                    <span className={styles.amountValue}>&lt; 12ms</span>
                    <span className={styles.periodLabel}>Order Latency</span>
                </div>
            </div>

            <div className={styles.chartContainer}>
                <svg viewBox="0 0 320 100" preserveAspectRatio="none">
                    <defs>
                        <linearGradient id="stepsEarningsGradArea" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.45" />
                            <stop offset="70%" stopColor="#2563eb" stopOpacity="0.1" />
                            <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
                        </linearGradient>
                    </defs>
                    <line x1="0" y1="25" x2="320" y2="25" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
                    <line x1="0" y1="55" x2="320" y2="55" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
                    <line x1="0" y1="85" x2="320" y2="85" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
                    <path
                        d="M 0,75 C 30,65 50,78 80,50 C 110,25 140,60 170,40 C 200,20 230,45 260,20 C 290,10 305,25 320,15 L 320,100 L 0,100 Z"
                        fill="url(#stepsEarningsGradArea)"
                    />
                    <path
                        d="M 0,75 C 30,65 50,78 80,50 C 110,25 140,60 170,40 C 200,20 230,45 260,20 C 290,10 305,25 320,15"
                        fill="none"
                        stroke="#60a5fa"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                    />
                    <circle cx="320" cy="15" r="4" fill="#60a5fa" />
                    <circle cx="320" cy="15" r="8" fill="rgba(96, 165, 250, 0.3)" />
                </svg>
            </div>

            <div className={styles.telemetryRow}>
                <div className={styles.telemetryItem}>
                    <span className={styles.telemetryLabel}>Execution</span>
                    <span className={styles.telemetryVal}>STP Direct</span>
                </div>
                <div className={styles.telemetryDivider} />
                <div className={styles.telemetryItem}>
                    <span className={styles.telemetryLabel}>Liquidity</span>
                    <span className={styles.telemetryVal}>Tier-1 NY4</span>
                </div>
                <div className={styles.telemetryDivider} />
                <div className={styles.telemetryItem}>
                    <span className={styles.telemetryLabel}>Uptime</span>
                    <span className={styles.telemetryVal}>99.9%</span>
                </div>
            </div>
        </div>
    </div>
);

// ── Steps ─────────────────────────────────────────────────────────
const STEPS = [
    {
        id: 'account',
        title: 'Choose Your Trading Account',
        description:
            'Pick the account built for your style and volume: Standard, Plus or Raw ECN. Registration takes under 3 minutes, and every account gets institutional execution.',
        device: 'monitor',
        screen: <PlansCard />,
        popout: (
            <motion.div key="approved" className={`${styles.popout} ${styles.popApproved}`} {...popIn()}>
                <span className={styles.popoutTitle}>ACCOUNT STATUS</span>
                {['Identity verified', 'Account approved', 'MT5 login issued'].map((text) => (
                    <div key={text} className={styles.checkRow}>
                        <b>✓</b>
                        {text}
                    </div>
                ))}
            </motion.div>
        ),
    },
    {
        id: 'funding',
        title: 'Fund Your Account Securely',
        description:
            'Deposit with zero fees by bank wire, card or USDT. Funds are credited instantly and held in Tier-1 segregated client accounts.',
        device: 'monitor',
        screen: <DepositCard />,
        popout: (
            <motion.div key="methods" className={`${styles.popout} ${styles.popMethods}`} {...popIn()}>
                {[
                    ['Bank Wire', '⇄', true],
                    ['Visa / MC', 'V'],
                    ['USDT', '₮'],
                ].map(([name, mark, on]) => (
                    <span key={name} className={`${styles.method} ${on ? styles.on : ''}`}>
                        <span className={styles.methodIcon}>{mark}</span>
                        {name}
                    </span>
                ))}
            </motion.div>
        ),
    },
    {
        id: 'trade',
        title: 'Explore Algorithmic Trading Tools',
        description:
            'Run Expert Advisors and automated strategies on MetaTrader 5, on desktop or phone, with sub-12ms execution from LD4 and NY4 and built-in risk controls.',
        device: 'phone',
        screen: <TelemetryCard />,
        popout: (
            <>
                <motion.div key="ticket-left" className={`${styles.popout} ${styles.popTicket} ${styles.ticketLeft}`} {...popIn(0.35)}>
                    <span className={styles.popoutTitle}>ORDER FILLED</span>
                    <strong>EUR/USD · Buy</strong>
                    <small>1.00 lot · 11.8ms</small>
                    <span className={styles.ticketValue}>
                        1.08420 <em>0.0 pips</em>
                    </span>
                </motion.div>
                <motion.div key="ticket-right" className={`${styles.popout} ${styles.popTicket} ${styles.ticketRight}`} {...popIn(0.5)}>
                    <span className={styles.popoutTitle}>XAU/USD</span>
                    <strong>Gold Spot</strong>
                    <small>Metals · 1:500</small>
                    <span className={styles.ticketValue}>
                        2,384.60 <em>+1.28%</em>
                    </span>
                </motion.div>
            </>
        ),
    },
];

// The bar under the open step fills as the scroll moves through it
function StepProgress({ progress, index }) {
    const scaleX = useTransform(progress, (p) => Math.min(1, Math.max(0, p * STEPS.length - index)));
    return (
        <span className={styles.stepProgress} aria-hidden="true">
            <motion.span style={{ scaleX }} />
        </span>
    );
}

function Monitor({ step }) {
    return (
        <div className={styles.monitor}>
            <div className={styles.monitorFrame}>
                <div className={styles.screen}>
                    <div className={styles.browserBar} aria-hidden="true">
                        <i />
                        <i />
                        <i />
                        <span>app.fifomarkets.com</span>
                    </div>
                    <div className={styles.screenBody}>
                        <AnimatePresence mode="wait" initial={false}>
                            <motion.div key={step.id} className={styles.screenCard} {...screenSwap}>
                                {step.screen}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
            <div className={styles.monitorNeck} />
            <div className={styles.monitorBase} />
            <AnimatePresence mode="wait">{step.popout}</AnimatePresence>
        </div>
    );
}

function Phone({ step }) {
    return (
        <>
            <div className={styles.phone}>
                <div className={styles.phoneScreen}>
                    <div className={styles.statusBar} aria-hidden="true">
                        <span>9:41</span>
                        <i />
                        <span>5G</span>
                    </div>
                    <div className={styles.appHead}>
                        <strong>FIFO Markets</strong>
                        <span className={styles.appLive}>
                            <i />
                            Live
                        </span>
                    </div>
                    <div className={styles.phoneBody}>
                        {step.screen}
                        <div className={styles.tradeBar} aria-hidden="true">
                            <span className={styles.sell}>Sell</span>
                            <span className={styles.buy}>Buy</span>
                        </div>
                    </div>
                </div>
            </div>
            {step.popout}
        </>
    );
}

// Eases --mx / --my (-1..1, the pointer's place in the box) towards the pointer,
// slowly, so the background glides after it instead of jumping.
// Only for a mouse, and not with reduced motion; it sleeps when the values settle.
function useSoftPointer(ref) {
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

        const target = { x: 0, y: 0 };
        const now = { x: 0, y: 0 };
        let raf = 0;

        const step = () => {
            now.x += (target.x - now.x) * 0.035;
            now.y += (target.y - now.y) * 0.035;
            el.style.setProperty('--mx', now.x.toFixed(4));
            el.style.setProperty('--my', now.y.toFixed(4));
            const settled = Math.abs(target.x - now.x) < 0.001 && Math.abs(target.y - now.y) < 0.001;
            raf = settled ? 0 : requestAnimationFrame(step);
        };
        const wake = () => {
            if (!raf) raf = requestAnimationFrame(step);
        };
        const move = (e) => {
            const r = el.getBoundingClientRect();
            target.x = ((e.clientX - r.left) / r.width) * 2 - 1;
            target.y = ((e.clientY - r.top) / r.height) * 2 - 1;
            wake();
        };
        const leave = () => {
            target.x = 0;
            target.y = 0;
            wake();
        };

        el.addEventListener('pointermove', move, { passive: true });
        el.addEventListener('pointerleave', leave);
        return () => {
            el.removeEventListener('pointermove', move);
            el.removeEventListener('pointerleave', leave);
            cancelAnimationFrame(raf);
        };
    }, [ref]);
}

export default function StepsToAutomated() {
    const trackRef = useRef(null);
    const pinRef = useRef(null);
    useSoftPointer(pinRef);
    const [active, setActive] = useState(0);
    const [pinned, setPinned] = useState(true);

    useEffect(() => {
        const query = window.matchMedia(PIN_QUERY);
        const update = () => setPinned(query.matches);
        update();
        query.addEventListener('change', update);
        return () => query.removeEventListener('change', update);
    }, []);

    const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] });

    useMotionValueEvent(scrollYProgress, 'change', (p) => {
        if (!pinned) return;
        setActive(Math.min(STEPS.length - 1, Math.floor(p * STEPS.length)));
    });

    // Pinned: scroll to the middle of that step's stretch. Otherwise: just show it.
    const goTo = (index) => {
        if (!pinned) {
            setActive(index);
            return;
        }
        const track = trackRef.current;
        const top = track.getBoundingClientRect().top + window.scrollY;
        const travel = track.offsetHeight - window.innerHeight;
        window.scrollTo({ top: top + ((index + 0.5) / STEPS.length) * travel, behavior: 'smooth' });
    };

    const step = STEPS[active];

    return (
        <section ref={trackRef} className={`${styles.stepsSection} ${pinned ? '' : styles.static}`} data-nav-tone="dark">
            <div className={styles.pin} ref={pinRef}>
                {/* Cinematic midnight-blue atmosphere: layered light, aurora waves, fine particles.
                    Layers at different depths drift with the pointer. */}
                <div className={styles.scenery} aria-hidden="true">
                    <i className={styles.haze} />
                    <i className={styles.aurora} />
                    <i className={`${styles.glow} ${styles.glowA}`} />
                    <i className={`${styles.glow} ${styles.glowB}`} />
                    <i className={`${styles.glow} ${styles.glowC}`} />
                    <i className={styles.shaft} />
                    <i className={`${styles.dust} ${styles.dustFar}`} />
                    <i className={`${styles.dust} ${styles.dustNear}`} />
                    <i className={styles.vignette} />
                    <i className={styles.grain} />
                </div>

                <div className={`container-md ${styles.inner}`}>
                    <SectionHeader
                        tone="dark"
                        className={styles.header}
                        titleClassName={styles.headerTitle}
                        badge="Simple 3-Step Setup"
                        title="Start Trading in"
                        highlight="Three Simple Steps"
                        subtitle="Choose your account type, fund securely, and access institutional platforms and advanced trading tools."
                    />

                    <motion.div
                        className={styles.stage}
                        onPanEnd={(event, { offset }) => {
                            // swipe to the next or the previous step
                            if (pinned || event.pointerType === 'mouse' || Math.abs(offset.x) < 50 || Math.abs(offset.x) < Math.abs(offset.y)) return;
                            setActive((now) => Math.min(STEPS.length - 1, Math.max(0, now + (offset.x < 0 ? 1 : -1))));
                        }}
                    >
                        {!pinned && (
                            <div className={styles.stepPanel}>
                                <div className={styles.stepTabs}>
                                    {STEPS.map((item, index) => (
                                        <button
                                            key={item.id}
                                            type="button"
                                            className={index === active ? styles.current : undefined}
                                            aria-current={index === active ? 'step' : undefined}
                                            aria-label={`Step ${index + 1}: ${item.title}`}
                                            onClick={() => goTo(index)}
                                        >
                                            Step {index + 1}
                                        </button>
                                    ))}
                                </div>
                                {/* all three share one cell, so the height does not change with the step */}
                                <div className={styles.stepTexts}>
                                    {STEPS.map((item, index) => (
                                        <div key={item.id} className={index === active ? styles.current : undefined} aria-hidden={index !== active || undefined}>
                                            <h3>{item.title}</h3>
                                            <p>{item.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                        {pinned && <ol className={styles.stepList}>
                            {STEPS.map((item, index) => {
                                const isActive = index === active;
                                return (
                                    <li key={item.id} className={index < active ? styles.done : undefined}>
                                        <button
                                            type="button"
                                            className={`${styles.stepItem} ${isActive ? styles.active : ''}`}
                                            aria-current={isActive ? 'step' : undefined}
                                            onClick={() => goTo(index)}
                                        >
                                            {isActive && (
                                                <motion.span
                                                    layoutId="stepsHighlight"
                                                    className={styles.highlightBg}
                                                    transition={{ type: 'spring', stiffness: 320, damping: 32 }}
                                                />
                                            )}
                                            <span className={styles.stepHead}>
                                                <span className={styles.stepIndex}>0{index + 1}</span>
                                                {item.title}
                                            </span>
                                            <AnimatePresence initial={false}>
                                                {isActive && (
                                                    <motion.span
                                                        className={styles.stepBody}
                                                        style={{ display: 'block' }}
                                                        initial={{ height: 0, opacity: 0 }}
                                                        animate={{ height: 'auto', opacity: 1 }}
                                                        exit={{ height: 0, opacity: 0 }}
                                                        transition={{ duration: 0.45, ease: EASE }}
                                                    >
                                                        <span className={styles.stepDesc}>{item.description}</span>
                                                        {pinned && <StepProgress progress={scrollYProgress} index={index} />}
                                                    </motion.span>
                                                )}
                                            </AnimatePresence>
                                        </button>
                                    </li>
                                );
                            })}
                        </ol>}

                        <div className={styles.deviceArea}>
                            <AnimatePresence mode="wait" initial={false}>
                                <motion.div key={step.device} className={styles.deviceSlot} {...deviceSwap}>
                                    {step.device === 'monitor' ? <Monitor step={step} /> : <Phone step={step} />}
                                </motion.div>
                            </AnimatePresence>
                            <span className={styles.floorGlow} aria-hidden="true" />
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
