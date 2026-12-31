'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import styles from './termsOfService.module.scss';
import Button from '@/components/button';

const SecurityGraphic = '/assets/images/company/Security-transparent.png';

const SUMMARY_POINTS = [
    {
        title: 'Eligibility & KYC',
        desc: 'Traders must be 18+ and complete Tier-1 identity verification prior to live order execution.',
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
            </svg>
        ),
    },
    {
        title: 'Algorithmic Execution',
        desc: 'Sub-12ms execution latency routed directly into institutional Tier-1 liquidity providers.',
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
        ),
    },
    {
        title: 'Capital Segregation',
        desc: '100% of client deposits are held in segregated, ring-fenced accounts in Tier-1 global banks.',
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
        ),
    },
    {
        title: 'Risk & Leverage',
        desc: 'Leveraged trading carries high market risk. Negative balance protection applies to retail accounts.',
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
        ),
    },
];

const SECTIONS = [
    {
        id: 'acceptance',
        number: '01',
        title: 'Acceptance of Terms & Scope of Agreement',
        content: [
            'These Terms of Service ("Terms") constitute a legally binding agreement between you ("User", "Trader", or "Client") and FIFO Markets Financial Ltd ("FIFO Markets", "we", "us", or "our"), governing your access to and use of our trading platform, algorithmic execution engines, proprietary client portal, and related financial interfaces.',
            'By opening an account, funding a wallet, accessing algorithmic signals, or clicking "I Agree", you acknowledge that you have read, understood, and agreed to be bound by these Terms, as well as our Privacy Policy, Refund Policy, and Risk Disclosure Statement.',
            'If you do not agree to all provisions contained herein, you must refrain from registering an account or immediately cease using all FIFO Markets infrastructure.',
        ],
    },
    {
        id: 'eligibility',
        number: '02',
        title: 'Account Registration, Eligibility & KYC Protocols',
        content: [
            'To register and maintain an active account with FIFO Markets, you must be of legal age (at least 18 years old or the legal age of majority in your jurisdiction) and possess full civil and legal capacity to enter into binding financial contracts.',
            'Regulatory compliance mandates that all clients undergo identity verification ("Know Your Customer" or KYC) and Anti-Money Laundering (AML) screenings. You agree to provide true, accurate, current, and complete identification documents, including proof of identity (passport or national ID) and proof of address (utility bill or bank statement dated within 90 days).',
            'FIFO Markets does not provide services to residents or citizens of prohibited jurisdictions, including but not limited to the United States, Iran, North Korea, Cuba, Syria, and regions subjected to international sanctions. Attempting to circumvent jurisdictional geo-blocking using VPNs or proxy networks is strictly prohibited and warrants immediate account forfeiture.',
        ],
    },
    {
        id: 'trading-rules',
        number: '03',
        title: 'Trading Operations, Order Routing & Execution Rules',
        content: [
            'All trades executed through FIFO Markets platforms (including Forex currency pairs, Precious Metals, Global Indices, Commodities, Digital Assets, and Equity CFDs) are routed through our electronic order execution facilities and institutional liquidity bridges.',
            'Orders are executed based on market quotes received from our Tier-1 liquidity providers. While we strive to provide razor-thin raw spreads from 0.0 pips and ultra-low latency execution (<12ms), market volatility, macroeconomic data releases, and liquidity voids may cause slippage (positive or negative) or execution delays beyond our reasonable control.',
            'FIFO Markets reserves the right to reject, adjust, or cancel any transaction where manifest pricing error, technical outage, or off-market quotation ("bad tick") has occurred.',
        ],
    },
    {
        id: 'margin-leverage',
        number: '04',
        title: 'Leverage, Margin Requirements & Stop-Out Policy',
        content: [
            'Leverage allows clients to control larger positions with a fraction of the total notional trade value. FIFO Markets offers dynamic leverage up to 1:500 depending on account class, asset tier, and market volatility.',
            'You are solely responsible for maintaining sufficient free margin in your account to support all open positions. If your account equity falls below the Margin Call Level (typically 50%), you will receive a notification to deposit additional margin.',
            'If your account equity reaches or drops below the Stop-Out Level (typically 30%), our automated liquidation engine will immediately close your open positions starting from the largest losing trade until margin requirements are satisfied.',
        ],
        warning: 'High leverage magnifies both profits and losses. A rapid adverse market swing can liquidate your margin equity in seconds. Ensure you utilize disciplined stop-loss orders and sound position sizing.',
    },
    {
        id: 'deposits-withdrawals',
        number: '05',
        title: 'Deposits, Withdrawals & Crypto Settlements',
        content: [
            'Account funding is available via multiple channels, including institutional wire transfers, debit/credit cards, and multi-chain digital assets (USDT on TRC-20, BEP-20, ERC-20, and FIFO Markets Chain).',
            'All deposits must originate from accounts or Web3 wallets registered in the exact legal name of the verified FIFO Markets account holder. Third-party deposits are strictly prohibited and will be rejected or returned at the sender\'s expense.',
            'Withdrawal requests are processed within standard operational settlement windows (typically 1 to 24 hours for verified accounts). FIFO Markets applies zero deposit and withdrawal commissions, though intermediary bank charges and blockchain network gas fees remain the responsibility of the client.',
        ],
    },
    {
        id: 'prohibited-practices',
        number: '06',
        title: 'Prohibited Practices & Market Abuse',
        content: [
            'FIFO Markets maintains strict market surveillance algorithms to protect liquidity providers and ecosystem participants from manipulative or toxic order flows.',
            'The following practices are expressly prohibited and constitute a material breach of these Terms:',
            '• Latency arbitrage, software exploitation, or taking unfair advantage of delayed quote feeds.',
            '• Cross-account hedging across multiple related accounts or coordinating with external parties to game negative balance protection.',
            '• Spamming or flooding the execution gateway with excessive high-frequency cancel-replace packets intended to stress platform servers.',
            '• Use of unauthorized automated sniffing tools or reverse engineering proprietary execution bridges.',
            'Any client found engaging in prohibited trading practices will face immediate order cancellation, profit clawback, and permanent account termination.',
        ],
    },
    {
        id: 'intellectual-property',
        number: '07',
        title: 'Intellectual Property & Software Licenses',
        content: [
            'All trademarks, logos, UI designs, proprietary algorithms, charting engines, FIFO Markets Chain integrations, and analytical materials displayed on the FIFO Markets portal are the exclusive intellectual property of FIFO Markets Financial Ltd or its licensors.',
            'Clients are granted a revocable, non-exclusive, non-transferable, limited personal license to use the platform solely for lawful personal trading activities. No portion of the platform code, proprietary AI indicators, or analytical models may be copied, disassembled, decompiled, or redistributed without prior written consent.',
        ],
    },
    {
        id: 'liability',
        number: '08',
        title: 'Limitation of Liability & Market Risk Disclaimers',
        content: [
            'To the maximum extent permitted by applicable law, FIFO Markets, its directors, officers, employees, and affiliates shall not be liable for any indirect, incidental, punitive, or consequential damages resulting from:',
            '• Adverse market movements, gap openings, price slippage, or liquidity drying during economic announcements.',
            '• Temporary system interruptions, maintenance outages, ISP disruptions, or telecommunication failures.',
            '• Actions taken in accordance with regulatory directives or statutory anti-fraud compliance mandates.',
            'FIFO Markets provides software execution and trading infrastructure on an "as is" and "as available" basis without warranties of any kind.',
        ],
    },
    {
        id: 'termination',
        number: '09',
        title: 'Account Inactivity, Suspension & Termination',
        content: [
            'Either party may terminate the client agreement at any time by providing written notice. Upon termination, all open positions must be closed, and remaining net settled equity will be refunded to the client\'s verified source.',
            'FIFO Markets reserves the right to immediately suspend or restrict account access without prior notice if fraud, regulatory breach, unauthorized access, or material violation of these Terms is detected.',
            'Accounts showing zero trading activity and zero open positions for a consecutive period exceeding 180 days may be classified as dormant and subject to a modest monthly administrative maintenance fee until reactivated.',
        ],
    },
    {
        id: 'governing-law',
        number: '10',
        title: 'Governing Law, Arbitration & Dispute Resolution',
        content: [
            'These Terms and any disputes arising out of or in connection with your relationship with FIFO Markets shall be governed by and construed in accordance with international commercial law standards and applicable brokerage regulatory frameworks.',
            'In the event of any grievance or dispute, the client agrees to first contact FIFO Markets Customer Support via written notice at compliance@fifomarkets.com to attempt amicable resolution.',
            'If a dispute cannot be resolved informally within thirty (30) business days, it shall be submitted to binding international commercial arbitration under the rules of the International Chamber of Commerce (ICC).',
        ],
    },
];

export default function TermsOfService() {
    const [activeSection, setActiveSection] = useState('acceptance');
    const [copied, setCopied] = useState(false);

    // Track active section on scroll
    useEffect(() => {
        const handleScroll = () => {
            const scrollPos = window.scrollY + 200;
            for (let i = SECTIONS.length - 1; i >= 0; i--) {
                const el = document.getElementById(SECTIONS[i].id);
                if (el && el.offsetTop <= scrollPos) {
                    setActiveSection(SECTIONS[i].id);
                    break;
                }
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (id) => {
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
            setActiveSection(id);
        }
    };

    const handleCopyLink = () => {
        if (typeof window !== 'undefined') {
            navigator.clipboard.writeText(window.location.href);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    const handlePrint = () => {
        if (typeof window !== 'undefined') {
            window.print();
        }
    };

    return (
        <main className={styles.termsWrapper}>
            {/* Ambient Backdrops */}
            <div className={styles.glowTop} />
            <div className={styles.glowLeft} />
            <div className={styles.glowRight} />

            {/* ── 1. Hero Section ────────────────────────────── */}
            <section className={styles.heroSection}>
                <div className="container-xl">
                    <div className={styles.heroGrid}>
                        <div className={styles.heroContent}>
                            <motion.div
                                className={styles.badge}
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5 }}
                            >
                                <span className={styles.badgeDot} />
                                <span>Legal Agreement • Version 3.4</span>
                            </motion.div>

                            <motion.h1
                                className={styles.title}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.1 }}
                            >
                                Terms of <span className={styles.highlight}>Service</span> &amp; Agreement
                            </motion.h1>

                            <motion.p
                                className={styles.description}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                            >
                                Clear, institutional standards governing your access to FIFO Markets automated trading infrastructure,
                                multi-asset order execution, tier-1 segregated accounts, and fintech platform services.
                            </motion.p>

                            <motion.div
                                className={styles.metaToolbar}
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.3 }}
                            >
                                <span className={styles.metaPill}>
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <circle cx="12" cy="12" r="10" />
                                        <polyline points="12 6 12 12 16 14" />
                                    </svg>
                                    Last Updated: October 2026
                                </span>
                                <span className={styles.metaPill}>
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                                        <polyline points="22 4 12 14.01 9 11.01" />
                                    </svg>
                                    Status: Active &amp; Enforceable
                                </span>
                                <button className={styles.toolBtn} onClick={handleCopyLink}>
                                    {copied ? '✓ Link Copied' : '🔗 Share Terms'}
                                </button>
                                <button className={styles.toolBtn} onClick={handlePrint}>
                                    🖨️ Print Agreement
                                </button>
                            </motion.div>
                        </div>

                        {/* Hero 3D Graphic */}
                        <motion.div
                            className={styles.heroVisual}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            <div className={styles.imgContainer}>
                                <Image
                                    src={SecurityGraphic}
                                    alt="FIFO Markets Security and Legal Terms 3D Vector"
                                    width={1200}
                                    height={896}
                                    sizes="(max-width: 560px) 90vw, 510px"
                                    loading="eager"
                                    fetchPriority="high"
                                />
                            </div>

                            <motion.div
                                className={`${styles.floatingCard} ${styles.topCard}`}
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                            >
                                <div className={styles.cardIcon}>🛡️</div>
                                <div>
                                    <div className={styles.cardLabel}>Custody Standard</div>
                                    <div className={styles.cardValue}>Tier-1 Segregated</div>
                                </div>
                            </motion.div>

                            <motion.div
                                className={`${styles.floatingCard} ${styles.bottomCard}`}
                                animate={{ y: [0, 10, 0] }}
                                transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
                            >
                                <div className={styles.cardIcon}>⚖️</div>
                                <div>
                                    <div className={styles.cardLabel}>Governance</div>
                                    <div className={styles.cardValue}>Full KYC / AML Compliant</div>
                                </div>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ── White Content Area (Light Theme) ─────────────── */}
            <div className={styles.whiteContentArea}>
                {/* ── 2. Summary Pillars ─────────────────────────── */}
                <section className={styles.summarySection}>
                    <div className="container-xl">
                        <div className={styles.summaryGrid}>
                            {SUMMARY_POINTS.map((item, idx) => (
                                <motion.div
                                    key={item.title}
                                    className={styles.summaryCard}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                                >
                                    <div className={styles.summaryHeader}>
                                        <div className={styles.summaryIcon}>{item.icon}</div>
                                        <h3>{item.title}</h3>
                                    </div>
                                    <p>{item.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── 3. Main Document Body with Sticky TOC ──────── */}
                <section className={styles.mainLayoutSection}>
                    <div className="container-xl">
                        <div className={styles.mainLayout}>
                            {/* Sticky TOC Sidebar */}
                            <aside className={styles.sidebarSticky}>
                                <div className={styles.tocTitle}>Table of Contents</div>
                                <ul className={styles.tocList}>
                                    {SECTIONS.map((sec) => (
                                        <li key={sec.id}>
                                            <button
                                                className={activeSection === sec.id ? styles.active : ''}
                                                onClick={() => scrollToSection(sec.id)}
                                            >
                                                <span className={styles.num}>{sec.number}</span>
                                                <span>{sec.title}</span>
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </aside>

                            {/* Terms Text Content */}
                            <div className={styles.documentBody}>
                                {SECTIONS.map((sec) => (
                                    <article key={sec.id} id={sec.id} className={styles.sectionBlock}>
                                        <div className={styles.sectionHeader}>
                                            <span className={styles.sectionIndex}>{sec.number}</span>
                                            <h2>{sec.title}</h2>
                                        </div>
                                        <div className={styles.sectionContent}>
                                            {sec.content.map((p, pIdx) => (
                                                <p key={pIdx}>{p}</p>
                                            ))}

                                            {sec.warning && (
                                                <div className={styles.calloutWarning}>
                                                    <span className={styles.calloutIcon}>⚠️</span>
                                                    <div className={styles.calloutText}>
                                                        <strong>Important Risk Disclosure</strong>
                                                        {sec.warning}
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </article>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}
