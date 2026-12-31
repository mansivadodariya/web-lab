'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import styles from './refundPolicy.module.scss';
import Button from '@/components/button';

const RegulatoryCoins = '/assets/images/company/regulatory-coins.png';

const REFUND_PILLARS = [
    {
        title: '7-Day License Guarantee',
        desc: 'Unactivated algorithmic license subscriptions are eligible for a 100% full refund within 7 days of purchase.',
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
            </svg>
        ),
    },
    {
        title: '100% Capital Ownership',
        desc: 'Client trading deposits remain your personal property held in segregated Tier-1 vaults and can be withdrawn anytime.',
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
            </svg>
        ),
    },
    {
        title: 'Zero Hidden Penalties',
        desc: 'We never charge arbitrary cancellation penalties or hidden account exit fees on standard eligible settlements.',
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
        ),
    },
    {
        title: 'Rapid Settlement SLA',
        desc: 'Approved refunds are disbursed to your original funding source or designated USDT address within 1 to 3 business days.',
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
        ),
    },
];

const REFUND_STEPS = [
    {
        step: 'Step 01',
        title: 'Gather Details',
        desc: 'Locate your FIFO Markets Account ID, transaction invoice number, and blockchain TXID or wire reference.',
    },
    {
        step: 'Step 02',
        title: 'Submit Request',
        desc: 'Email support@fifomarkets.com with subject "Refund Request: [Account ID]" explaining your claim reason.',
    },
    {
        step: 'Step 03',
        title: 'Compliance Review',
        desc: 'Our finance and compliance desk verifies account eligibility within 24 business hours.',
    },
    {
        step: 'Step 04',
        title: 'Funds Disbursed',
        desc: 'Funds are returned to your original payment channel or verified Web3 wallet within 1-3 business days.',
    },
];

const SECTIONS = [
    {
        id: 'scope',
        number: '01',
        title: 'Scope & Core Principles',
        content: [
            'This Refund Policy governs the conditions under which FIFO Markets Financial Ltd ("FIFO Markets", "we", "us", or "our") issues refunds, subscription cancellations, and billing reversals across our algorithmic fintech software, evaluation programs, and brokerage services.',
            'Our policy is designed to strike an equitable balance between consumer protection, transparent business ethics, and the high-speed settlement realities of international financial markets.',
            'By purchasing an algorithmic license, subscribing to premium services, or depositing funds into a live trading wallet, you confirm your acceptance of the terms outlined in this document.',
        ],
    },
    {
        id: 'license-fees',
        number: '02',
        title: 'Algorithmic Software Licenses & Evaluation Programs',
        content: [
            'FIFO Markets offers proprietary algorithmic licenses and automated trading toolkits for retail and institutional traders.',
            '• 7-Day Cooling-Off Guarantee: You are entitled to a 100% full refund on any algorithmic software license within seven (7) calendar days of purchase, provided the software has not been deployed to execute live capital orders.',
            '• Activated Licenses: Once an algorithmic license has been activated on live liquidity servers and active market trades have commenced, the software service is deemed fully rendered and non-refundable.',
            '• Evaluation Challenge Accounts: Fees paid for funded evaluation challenges are non-refundable once the first evaluation order is opened on the platform.',
        ],
    },
    {
        id: 'trading-capital',
        number: '03',
        title: 'Trading Account Deposits & Capital Withdrawals',
        content: [
            'Capital deposited into your FIFO Markets live trading account is NOT a purchase of goods or services. Deposits remain your personal client property at all times.',
            'All unencumbered free margin held in segregated Tier-1 banking accounts may be withdrawn by the client at any time through our automated client portal.',
            'Withdrawals are processed under our standard payout procedures (typically within 1 to 24 hours). Capital withdrawals are subject to standard network gas fees or bank intermediary wire charges, but carry zero broker exit commissions.',
        ],
    },
    {
        id: 'subscriptions',
        number: '04',
        title: 'Recurring Subscriptions & Auto-Renewal Cancellations',
        content: [
            'If you have enrolled in a recurring monthly or annual platform subscription (such as VIP Signals or Server Hosting), you may cancel your auto-renewal at any time with a single click inside your client dashboard settings.',
            'Upon cancellation, your subscription will remain active until the end of the current paid billing cycle, after which no further charges will occur.',
            'If an accidental auto-renewal occurs, you may request a refund within forty-eight (48) hours of the renewal timestamp, provided zero premium alerts or features were utilized during that interval.',
        ],
    },
    {
        id: 'non-refundable',
        number: '05',
        title: 'Non-Refundable Scenarios & Trading Losses',
        content: [
            'To maintain compliance with international financial brokerage laws, the following items are strictly non-refundable under all circumstances:',
            '• Live Trading Market Outcomes: Financial losses incurred as a result of live market execution, currency volatility, price slippage, or stop-loss hits are real-world market outcomes and cannot be refunded by FIFO Markets.',
            '• Consumed VPS Server Resources: Dedicated virtual private server (VPS) hosting allocations already provisioned by third-party data centers.',
            '• Crypto Network Gas Fees: On-chain transaction fees paid to blockchain miners or validators (e.g. TRON, Ethereum, Binance Smart Chain, FIFO Markets Chain).',
            '• Accounts Terminated for Fraud: Any account terminated due to latency arbitrage exploitation, market manipulation, or fraudulent chargebacks forfeits refund eligibility.',
        ],
        warning: 'Trading financial instruments carries substantial capital risk. Never risk capital you cannot afford to lose. Brokerage accounts cannot insure against adverse market price fluctuations.',
    },
    {
        id: 'request-procedure',
        number: '06',
        title: 'Refund Request Procedure & Required Documentation',
        content: [
            'To submit an official refund or billing dispute, clients must submit a formal written claim to our finance department:',
            '• Official Email: support@fifomarkets.com | billing@fifomarkets.com',
            '• Required Details: (1) Full legal name and verified Account ID; (2) Original transaction invoice number or blockchain TXID; (3) Purchase date and currency amount; (4) Detailed justification for the refund request.',
            'Our compliance team will acknowledge receipt of your ticket within 24 hours and issue a formal resolution decision within three (3) business days.',
        ],
    },
    {
        id: 'settlement-methods',
        number: '07',
        title: 'Disbursement Methods & Settlement Timelines',
        content: [
            'Approved refunds are always disbursed back to the original funding source utilized during payment:',
            '• Cryptocurrency (USDT / FIFO Markets Chain): Disbursed to your verified wallet address within 24 business hours.',
            '• Credit / Debit Cards: Refund credited within 3 to 7 business days, depending on your card issuer\'s clearing cycle.',
            '• International Bank Wire: Processed within 2 to 5 business days.',
            'To satisfy anti-money laundering regulations, FIFO Markets cannot disburse refund proceeds to alternative third-party payees.',
        ],
    },
    {
        id: 'chargebacks',
        number: '08',
        title: 'Chargeback Safeguards & Anti-Fraud Measures',
        content: [
            'FIFO Markets encourages clients to contact our billing support desk directly prior to initiating any bank chargeback or payment processor dispute.',
            'Initiating an unauthorized or fraudulent chargeback without first contacting FIFO Markets constitutes a material breach of our Terms of Service. In such cases, the client\'s trading account will be immediately frozen, and detailed transaction logs, IP access records, and KYC contracts will be submitted to the dispute arbiter.',
        ],
    },
    {
        id: 'amendments',
        number: '09',
        title: 'Policy Amendments & Governance',
        content: [
            'FIFO Markets reserves the right to amend this Refund Policy at any time to reflect updates in regulatory mandates, banking relationships, or platform offerings.',
            'Any revisions will be posted on this page with an updated "Last Revised" date. Continued use of FIFO Markets platforms following any updates signifies your agreement to the revised terms.',
        ],
    },
];

export default function RefundPolicy() {
    const [activeSection, setActiveSection] = useState('sco pe');
    const [copiedEmail, setCopiedEmail] = useState(false);
    const [copiedLink, setCopiedLink] = useState(false);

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

    const handleCopyEmail = () => {
        if (typeof window !== 'undefined') {
            navigator.clipboard.writeText('support@fifomarkets.com');
            setCopiedEmail(true);
            setTimeout(() => setCopiedEmail(false), 2200);
        }
    };

    const handleCopyLink = () => {
        if (typeof window !== 'undefined') {
            navigator.clipboard.writeText(window.location.href);
            setCopiedLink(true);
            setTimeout(() => setCopiedLink(false), 2000);
        }
    };

    const handlePrint = () => {
        if (typeof window !== 'undefined') {
            window.print();
        }
    };

    return (
        <main className={styles.refundWrapper}>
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
                                <span>Financial Fairness &amp; Customer Protection</span>
                            </motion.div>

                            <motion.h1
                                className={styles.title}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.1 }}
                            >
                                Fair, Transparent <span className={styles.highlight}>Refund Policy</span>
                            </motion.h1>

                            <motion.p
                                className={styles.description}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                            >
                                Clear, equitable guidelines regarding algorithmic software license cancellations,
                                deposit custody withdrawals, recurring subscriptions, and transaction settlements.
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
                                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                    </svg>
                                    100% Client Capital Segregation
                                </span>
                                <button className={styles.toolBtn} onClick={handleCopyLink}>
                                    {copiedLink ? '✓ Link Copied' : '🔗 Share Policy'}
                                </button>
                                <button className={styles.toolBtn} onClick={handlePrint}>
                                    🖨️ Print Policy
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
                                    src={RegulatoryCoins}
                                    alt="FIFO Markets Refund Policy and Security 3D Vector"
                                    width={1376}
                                    height={768}
                                    sizes="(max-width: 720px) 90vw, 680px"
                                    loading="eager"
                                    fetchPriority="high"
                                />
                            </div>

                            <motion.div
                                className={`${styles.floatingCard} ${styles.topCard}`}
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
                            >
                                <div className={styles.cardIcon}>⏱️</div>
                                <div>
                                    <div className={styles.cardLabel}>Processing SLA</div>
                                    <div className={styles.cardValue}>1 - 3 Business Days</div>
                                </div>
                            </motion.div>

                            <motion.div
                                className={`${styles.floatingCard} ${styles.bottomCard}`}
                                animate={{ y: [0, 10, 0] }}
                                transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
                            >
                                <div className={styles.cardIcon}>🛡️</div>
                                <div>
                                    <div className={styles.cardLabel}>Evaluation Period</div>
                                    <div className={styles.cardValue}>7-Day Cooling Guarantee</div>
                                </div>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ── White Content Area (Light Theme) ─────────────── */}
            <div className={styles.whiteContentArea}>
                {/* ── 2. Refund Pillars ─────────────────────────── */}
                <section className={styles.summarySection}>
                    <div className="container-xl">
                        <div className={styles.summaryGrid}>
                            {REFUND_PILLARS.map((item, idx) => (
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

                {/* ── 3. Step-by-Step Claim Flow ────────────────── */}
                <section className={styles.stepSection}>
                    <div className="container-xl">
                        <div className={styles.stepContainer}>
                            <div className={styles.stepHeader}>
                                <h3>How to Submit a Refund Request</h3>
                                <p>Follow our streamlined 4-step process for rapid verification and settlement.</p>
                            </div>

                            <div className={styles.stepGrid}>
                                {REFUND_STEPS.map((st, sIdx) => (
                                    <div key={sIdx} className={styles.stepItem}>
                                        <span className={styles.stepNumber}>{st.step}</span>
                                        <h4>{st.title}</h4>
                                        <p>{st.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── 4. Main Document Body with Sticky TOC ──────── */}
                <section className={styles.mainLayoutSection}>
                    <div className="container-xl">
                        <div className={styles.mainLayout}>
                            {/* Sticky TOC Sidebar */}
                            <aside className={styles.sidebarSticky}>
                                <div className={styles.tocTitle}>Refund Sections</div>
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

                            {/* Refund Text Content */}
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
                                                        <strong>Market Risk Exemption</strong>
                                                        {sec.warning}
                                                    </div>
                                                </div>
                                            )}

                                            {sec.id === 'request-procedure' && (
                                                <div className={styles.billingBox}>
                                                    <div className={styles.billingInfo}>
                                                        <h4>Billing &amp; Refunds Support Desk</h4>
                                                        <p>Send your claim details directly to our finance desk for 24-hour review.</p>
                                                    </div>
                                                    <div className={styles.billingAction}>
                                                        <button className={styles.copyEmailBtn} onClick={handleCopyEmail}>
                                                            {copiedEmail ? '✓ Copied: support@fifomarkets.com' : 'Copy support@fifomarkets.com'}
                                                        </button>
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
