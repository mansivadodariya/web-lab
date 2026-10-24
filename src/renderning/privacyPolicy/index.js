'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import styles from './privacyPolicy.module.scss';
import Button from '@/components/button';

const TransparencyGraphic = '/assets/images/company/Transparency-transparent.png';

const PRIVACY_PILLARS = [
    {
        title: 'Zero Data Monetization',
        desc: 'We never sell, rent, or trade your personal information, trading logs, or contact records to advertisers or third-party brokers.',
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
            </svg>
        ),
    },
    {
        title: 'AES-256 Cryptography',
        desc: 'All databases, personal identifiers, and API keys are protected at rest and in transit using military-grade AES-256 encryption.',
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
        ),
    },
    {
        title: 'Non-Custodial Sovereignty',
        desc: 'We do not access, store, or transmit your Web3 private keys or decentralized wallet seed phrases.',
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="12 2 2 7 12 12 22 7 12 2" />
                <polyline points="2 17 12 22 22 17" />
                <polyline points="2 12 12 17 22 12" />
            </svg>
        ),
    },
    {
        title: 'GDPR & CCPA Rights',
        desc: 'Exercise your statutory rights to access, export, correct, or permanently purge your personal data at any time.',
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
                <polyline points="10 9 9 9 8 9" />
            </svg>
        ),
    },
];

const SECTIONS = [
    {
        id: 'scope',
        number: '01',
        title: 'Scope & Data Controller Information',
        content: [
            'This Privacy Policy outlines how FIFO Markets Financial Ltd ("FIFO Markets", "we", "us", or "our"), as the designated Data Controller under the General Data Protection Regulation (GDPR) and international privacy frameworks, collects, processes, stores, and protects your personal data.',
            'This policy applies to all visitors, registered clients, institutional trading partners, and algorithmic platform users interacting with our websites, client portals, trading interfaces, and Fifo Markets Chain network components.',
            'We are committed to operating with radical transparency and safeguarding the privacy rights of all global market participants.',
        ],
    },
    {
        id: 'collection',
        number: '02',
        title: 'Categories of Personal Data We Collect',
        content: [
            'We collect only the data necessary to provide secure execution, fulfill anti-money laundering (AML) mandates, and maintain platform integrity:',
            '• Identification & Verification Data: Full legal name, date of birth, nationality, passport or national ID number, tax identification number, and facial biometric verification imagery.',
            '• Contact & Residence Data: Physical residential address, utility billing statements, email address, telephone number, and communication preferences.',
            '• Financial & Trading Data: Bank account coordinates, source of wealth declarations, deposit/withdrawal histories, trading volumes, open positions, order book execution metrics, and Web3 public wallet addresses.',
            '• Technical & Telemetry Data: IP address, device fingerprints, operating system specifications, browser attributes, login session timestamps, and network latency indicators.',
        ],
    },
    {
        id: 'purposes',
        number: '03',
        title: 'Lawful Bases & Purposes of Data Processing',
        content: [
            'We process your personal data under the following recognized legal bases:',
            '• Performance of Contract: To create your trading account, execute order instructions, calculate margin requirements, and facilitate deposit/withdrawal disbursements.',
            '• Regulatory Compliance: To adhere to statutory Know-Your-Customer (KYC), Anti-Money Laundering (AML), and Counter-Terrorism Financing (CTF) mandates imposed by international regulatory bodies.',
            '• Legitimate Interests: To detect toxic arbitrage, prevent fraudulent logins, fortify server infrastructure, and continuously improve platform performance and algorithmic efficiency.',
            '• Consent: For optional marketing communications, market newsletters, and community updates, which you may revoke at any time with a single click.',
        ],
    },
    {
        id: 'cookies',
        number: '04',
        title: 'Cookies, Tracking & Analytical Telemetry',
        content: [
            'Our portal uses session and persistent cookies to authenticate user sessions, maintain dark-mode user preferences, and safeguard against Cross-Site Request Forgery (CSRF) attacks.',
            'Essential Cookies are strictly necessary for core trading dashboard functionality and cannot be disabled. Analytical Cookies assist in diagnosing execution latency and interface performance.',
            'You may manage or disable non-essential cookies via your browser configuration settings, though doing so may degrade dashboard responsiveness.',
        ],
    },
    {
        id: 'disclosures',
        number: '05',
        title: 'Third-Party Disclosures & Liquidity Partners',
        content: [
            'FIFO Markets never sells your data. We disclose specific subsets of information only to trusted third parties strictly necessary for operational execution:',
            '• Institutional Liquidity Providers: Anonymized order data is routed to Tier-1 liquidity bridges to execute market trades at optimal pricing.',
            '• Identity Verification & KYC Vendors: Certified international AML databases perform automated verification of identification credentials.',
            '• Payment Processors & Custodians: Tier-1 segregated partner banks and licensed crypto gateways process client funding and withdrawals.',
            '• Regulatory & Judicial Authorities: Disclosures mandated by lawful court orders, statutory subpoenas, or international regulatory compliance requests.',
        ],
    },
    {
        id: 'transfers',
        number: '06',
        title: 'Cross-Border Transfers & Storage Security',
        content: [
            'Given the international nature of global foreign exchange and algorithmic trading, your data may be processed on secure servers located outside your jurisdiction of residence.',
            'When transferring personal data across international borders, FIFO Markets enforces Standard Contractual Clauses (SCCs) approved by the European Commission, along with supplementary technical encryption safeguards, to ensure an equivalent standard of protection.',
        ],
    },
    {
        id: 'retention',
        number: '07',
        title: 'Data Retention & Erasure Protocols',
        content: [
            'We retain personal data only for as long as required to fulfill the purposes for which it was gathered, or as mandated by financial regulatory statutes.',
            'Under international AML regulations, brokerage client identity verification files and transaction logs must be retained for a mandatory minimum period of five (5) to seven (7) years following the closure of a trading account.',
            'Once statutory retention obligations expire, all associated files are permanently shredded or cryptographically pseudonymized beyond recovery.',
        ],
    },
    {
        id: 'rights',
        number: '08',
        title: 'Your Statutory Rights (GDPR, CCPA & Global)',
        content: [
            'Regardless of your geographic location, FIFO Markets grants you comprehensive control over your personal data:',
            '• Right to Access: Request a machine-readable export of all personal data held concerning you.',
            '• Right to Rectification: Correct any inaccurate, incomplete, or outdated personal records.',
            '• Right to Erasure ("Right to be Forgotten"): Request permanent deletion of non-statutory data records upon account closure.',
            '• Right to Restrict Processing: Suspend processing of your information under specific disputable circumstances.',
            '• Right to Data Portability: Transfer your transaction and personal data package directly to another provider.',
            'To exercise any of these rights, contact our Data Protection Office at dpo@fifomarkets.com.',
        ],
    },
    {
        id: 'security',
        number: '09',
        title: 'Technical & Cryptographic Safeguards',
        content: [
            'FIFO Markets employs defense-in-depth cybersecurity protocols, including:',
            '• Multi-factor authentication (2FA) enforced on all client withdrawals and sensitive security modifications.',
            '• Automated rate-limiting, IP anomaly detection, and cloud-native Web Application Firewalls (WAF).',
            '• Tier-1 cold-storage custody separation for digital asset reserves and isolated VPC networks for core databases.',
            '• Regular third-party penetration audits and smart contract verification on Fifo Markets Chain nodes.',
        ],
        securityAlert: 'We will never contact you via Telegram, WhatsApp, or email asking for your password, 2FA code, or Web3 private key. Always verify official domains.',
    },
    {
        id: 'contact-dpo',
        number: '10',
        title: 'Data Protection Officer (DPO) Contact',
        content: [
            'If you have questions, feedback, or requests regarding this Privacy Policy or wish to file a data inquiry, our Data Protection Officer is readily available:',
            '• Email: dpo@fifomarkets.com | privacy@fifomarkets.com',
            '• Response SLA: Written acknowledgment within 24 hours; comprehensive resolution within thirty (30) calendar days.',
            '• Regulatory Escalation: You retain the statutory right to lodge a formal complaint with your local data protection supervisory authority.',
        ],
    },
];

export default function PrivacyPolicy() {
    const [activeSection, setActiveSection] = useState('scope');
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
            navigator.clipboard.writeText('dpo@fifomarkets.com');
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
        <main className={styles.privacyWrapper}>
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
                                <span>Data Protection &amp; GDPR Compliance</span>
                            </motion.div>

                            <motion.h1
                                className={styles.title}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.1 }}
                            >
                                Your Privacy. Our <span className={styles.highlight}>Commitment</span>.
                            </motion.h1>

                            <motion.p
                                className={styles.description}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                            >
                                We believe in total financial transparency and uncompromising cryptographic data security.
                                Learn how FIFO Markets safeguards your identity, account assets, and trading telemetry.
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
                                    Last Revised: October 2026
                                </span>
                                <span className={styles.metaPill}>
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                    </svg>
                                    Framework: GDPR / ISO 27001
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
                                <img
                                    src={TransparencyGraphic}
                                    alt="FIFO Markets Data Transparency and Privacy 3D Vector"
                                />
                            </div>

                            <motion.div
                                className={`${styles.floatingCard} ${styles.topCard}`}
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
                            >
                                <div className={styles.cardIcon}>🔒</div>
                                <div>
                                    <div className={styles.cardLabel}>Encryption Standard</div>
                                    <div className={styles.cardValue}>AES-256 at Rest &amp; Transit</div>
                                </div>
                            </motion.div>

                            <motion.div
                                className={`${styles.floatingCard} ${styles.bottomCard}`}
                                animate={{ y: [0, 10, 0] }}
                                transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
                            >
                                <div className={styles.cardIcon}>🛡️</div>
                                <div>
                                    <div className={styles.cardLabel}>Data Sale Policy</div>
                                    <div className={styles.cardValue}>Strict Zero-Monetization</div>
                                </div>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ── White Content Area (Light Theme) ─────────────── */}
            <div className={styles.whiteContentArea}>
                {/* ── 2. Privacy Pillars ─────────────────────────── */}
                <section className={styles.summarySection}>
                    <div className="container-xl">
                        <div className={styles.summaryGrid}>
                            {PRIVACY_PILLARS.map((item, idx) => (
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
                                <div className={styles.tocTitle}>Privacy Sections</div>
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

                            {/* Privacy Text Content */}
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

                                            {sec.securityAlert && (
                                                <div className={styles.calloutSecurity}>
                                                    <span className={styles.calloutIcon}>🛡️</span>
                                                    <div className={styles.calloutText}>
                                                        <strong>Security Protocol Alert</strong>
                                                        {sec.securityAlert}
                                                    </div>
                                                </div>
                                            )}

                                            {sec.id === 'contact-dpo' && (
                                                <div className={styles.dpoBox}>
                                                    <div className={styles.dpoInfo}>
                                                        <h4>Data Protection Officer Direct Line</h4>
                                                        <p>Official designated mailbox for privacy requests, data exports &amp; GDPR inquiries.</p>
                                                    </div>
                                                    <div className={styles.dpoAction}>
                                                        <button className={styles.copyEmailBtn} onClick={handleCopyEmail}>
                                                            {copiedEmail ? '✓ Copied: dpo@fifomarkets.com' : 'Copy dpo@fifomarkets.com'}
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
