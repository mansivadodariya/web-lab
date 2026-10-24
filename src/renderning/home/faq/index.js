'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './faq.module.scss';

// ── Complete FAQ Questions List ───────────────────────────────────────
const FAQ_ITEMS = [
    {
        id: 'faq-1',
        question: 'What is FIFO Markets and how does the AI algorithmic engine work?',
        answer:
            'FIFO Markets is a next-generation automated fintech and algorithmic trading ecosystem. Our proprietary neural models continuously analyze global Forex pairs, major cryptocurrencies, and commodities 24/7. When high-probability patterns and liquidity inefficiencies are identified, trades are executed at microsecond speeds with pre-calculated risk parameters, automatic stop-losses, and multi-tier dynamic take-profits.',
        tags: ['Automated Trading', '24/7 Market Scanning', 'Risk Management'],
    },
    {
        id: 'faq-2',
        question: 'How do the Eight Powerful Earning Channels operate together?',
        answer:
            'Unlike traditional single-source trading platforms, FIFO Markets unifies eight distinct income streams within one ecosystem: Direct Income, Residual Income, Reward Income, Global Pool Income, Booster Income, Salary Income, License Pool, and Trade Fund Pool. This multi-stream architecture ensures continuous returns through both automated algorithm performance and platform ecosystem expansion.',
        tags: ['8 Streams', 'Passive Income', 'Ecosystem Pools'],
    },
    {
        id: 'faq-3',
        question: 'What is the minimum capital required to start automated trading?',
        answer:
            'You can begin automated trading with as little as $100 USDT. FIFO Markets offers scalable algorithmic license tiers designed to accommodate retail traders, passive portfolio builders, and high-net-worth investors alike. Every plan provides equal institutional-grade execution speeds and algorithmic efficiency.',
        tags: ['Low Barrier', '$100 USDT Minimum', 'Instant Activation'],
    },
    {
        id: 'faq-4',
        question: 'How are my capital and private account data secured?',
        answer:
            'Security is our foundational priority. Platform funds are held across institutional cold-storage reserves and audited multi-signature smart contract vaults. Our infrastructure is secured with 256-bit SSL encryption, decentralized EVM custody mechanisms, and rigorous automated risk buffers preventing drawdown beyond calibrated limits.',
        tags: ['Cold Storage', 'Smart Contract Audited', 'Multi-Sig Security'],
    },
    {
        id: 'faq-5',
        question: 'How do withdrawals work and what is the processing time?',
        answer:
            'Withdrawals on FIFO Markets are automated and accessible 24/7. You can withdraw your trading profits and affiliate pool rewards directly to your personal Web3 wallet or exchange via USDT (TRC-20, BEP-20, ERC-20). Payouts are verified automatically on-chain with minimal gas fees and no arbitrary holding periods.',
        tags: ['Instant 24/7', 'USDT Multi-Chain', 'Zero Hidden Fees'],
    },
    {
        id: 'faq-6',
        question: 'Do I need prior trading experience or technical knowledge?',
        answer:
            'No prior financial knowledge, technical analysis skills, or programming experience is required. FIFO Markets is engineered for complete ease of use: once you select a plan and connect your account, our autonomous AI algorithms handle market surveillance, trend analysis, order sizing, and portfolio optimization automatically.',
        tags: ['100% Hands-Free', 'Beginner Friendly', 'Autonomous Engine'],
    },
    {
        id: 'faq-7',
        question: 'What is Fifo Markets Chain and how does it power the FIFO Markets ecosystem?',
        answer:
            'Fifo Markets Chain is our dedicated high-throughput, EVM-compatible layer-1 blockchain. It powers ultra-fast trade settlement, verifiable on-chain profit distribution, low-fee smart contract execution, and seamless Real World Asset (RWA) tokenization directly integrated with the FIFO Markets trading platform.',
        tags: ['Fifo Markets Chain', 'EVM Compatible', 'RWA Tokenization'],
    },
    {
        id: 'faq-8',
        question: 'How can I contact customer support if I need assistance?',
        answer:
            'Our international support team is on standby 24/7. You can connect with us directly via our official Telegram support channel, open a high-priority ticket in your account dashboard, or email our support specialists at support@fifomarkets.com. We typically respond within minutes.',
        tags: ['24/7 Live Support', 'Telegram Community', 'Dedicated Desk'],
    },
];

export default function Faq() {
    const [openId, setOpenId] = useState('faq-1'); // First question open by default

    const toggleFaq = (id) => {
        setOpenId((prev) => (prev === id ? null : id));
    };

    return (
        <section className={styles.faqSection} id="faq">
            {/* Ambient Background Accents */}
            <div className={styles.ambientGlowTop} />
            <div className={styles.ambientGlowBottom} />

            <div className={styles.container}>
                {/* ── Section Header ────────────────────────────────────── */}
                <motion.div
                    className={styles.header}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                >
                    <div className={styles.badgePill}>
                        <span className={styles.beaconDot} />
                        <span>FAQ &amp; Knowledge Base</span>
                    </div>
                    <h2 className={styles.title}>
                        Frequently Asked <span className={styles.highlight}>Questions</span>
                    </h2>
                    <p className={styles.subtitle}>
                        Everything you need to know about FIFO Markets, AI-driven algorithmic trading,
                        synchronized earning streams, and platform security.
                    </p>
                </motion.div>

                {/* ── Accordion List (Without Tabs) ─────────────────────── */}
                <div className={styles.accordionList}>
                    {FAQ_ITEMS.map((faq, idx) => {
                        const isOpen = openId === faq.id;
                        const indexStr = String(idx + 1).padStart(2, '0');

                        return (
                            <motion.div
                                key={faq.id}
                                className={`${styles.accordionItem} ${isOpen ? styles.itemOpen : ''
                                    }`}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{
                                    duration: 0.5,
                                    delay: idx * 0.05,
                                    ease: [0.16, 1, 0.3, 1],
                                }}
                            >
                                <span className={styles.indicatorBar} />

                                <div
                                    className={styles.questionRow}
                                    onClick={() => toggleFaq(faq.id)}
                                    role="button"
                                    tabIndex={0}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' || e.key === ' ') {
                                            e.preventDefault();
                                            toggleFaq(faq.id);
                                        }
                                    }}
                                    aria-expanded={isOpen}
                                >
                                    <div className={styles.questionLeft}>
                                        <span className={styles.indexBadge}>{indexStr}</span>
                                        <h3 className={styles.questionText}>{faq.question}</h3>
                                    </div>

                                    <div className={styles.iconButton} aria-hidden="true">
                                        <svg
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2.5"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <line x1="12" y1="5" x2="12" y2="19" />
                                            <line x1="5" y1="12" x2="19" y2="12" />
                                        </svg>
                                    </div>
                                </div>

                                <AnimatePresence initial={false}>
                                    {isOpen && (
                                        <motion.div
                                            className={styles.answerWrap}
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{
                                                height: 'auto',
                                                opacity: 1,
                                                transition: {
                                                    height: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
                                                    opacity: { duration: 0.25, delay: 0.05 },
                                                },
                                            }}
                                            exit={{
                                                height: 0,
                                                opacity: 0,
                                                transition: {
                                                    height: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
                                                    opacity: { duration: 0.2 },
                                                },
                                            }}
                                        >
                                            <div className={styles.answerContent}>
                                                <p>{faq.answer}</p>
                                                {faq.tags && faq.tags.length > 0 && (
                                                    <div className={styles.tagPills}>
                                                        {faq.tags.map((tag) => (
                                                            <span
                                                                key={tag}
                                                                className={styles.tagPill}
                                                            >
                                                                #{tag}
                                                            </span>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        );
                    })}
                </div>

                {/* ── Support & Helpdesk CTA Banner ─────────────────────── */}
                <motion.div
                    className={styles.supportCard}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                >
                    <div className={styles.supportGlow} />

                    <div className={styles.supportLeft}>
                        <h3 className={styles.supportTitle}>Still have questions about FIFO Markets?</h3>
                        <p className={styles.supportDesc}>
                            Can&apos;t find the answer you&apos;re looking for? Our dedicated 24/7 technical
                            desk and active global community of traders are here to help.
                        </p>
                    </div>

                    <div className={styles.supportActions}>
                        <a
                            href="https://t.me"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.btnPrimary}
                        >
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <line x1="22" y1="2" x2="11" y2="13" />
                                <polygon points="22 2 15 22 11 13 2 9 22 2" />
                            </svg>
                            <span>Telegram Community</span>
                        </a>

                        <a href="mailto:support@fifomarkets.com" className={styles.btnSecondary}>
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <rect x="2" y="4" width="20" height="16" rx="2" />
                                <path d="m22 7-10 7L2 7" />
                            </svg>
                            <span>Contact Support</span>
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
