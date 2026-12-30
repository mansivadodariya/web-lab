'use client';

import React, { useEffect, useId, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeader from '@/components/sectionHeader';
import SwipeDeck from '@/components/swipeDeck';
import styles from './faq.module.scss';
import Link from 'next/link';

// ── Ways to reach support ─────────────────────────────────────────────
const SUPPORT_OPTIONS = [
    {
        title: 'Join Telegram Community',
        detail: 'Live chat with traders & our team',
        href: '/telegram',
        primary: true,
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
        ),
    },
    {
        title: 'Email Support',
        detail: 'support@fifomarkets.com',
        href: 'mailto:support@fifomarkets.com',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="4" width="20" height="16" rx="3" />
                <path d="M22 7l-10 6L2 7" />
            </svg>
        ),
    },
    {
        title: 'Contact Support',
        detail: 'Open a ticket or request a call',
        href: '/contact',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
                <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
            </svg>
        ),
    },
];

// ── Topics ────────────────────────────────────────────────────────────
const TOPICS = [
    { id: 'all', label: 'All questions' },
    { id: 'general', label: 'General' },
    { id: 'funding', label: 'Account & funding' },
    { id: 'security', label: 'Security' },
    { id: 'partners', label: 'Partners' },
    { id: 'support', label: 'Support' },
];

// ── Complete FAQ Questions List ───────────────────────────────────────
const FAQ_ITEMS = [
    {
        id: 'faq-1',
        topic: 'general',
        question: 'What is FIFO Markets?',
        answer:
            'FIFO Markets is a next-generation multi-asset trading and fintech ecosystem designed for retail and institutional traders worldwide. We provide seamless access to global financial markets—including Forex, commodities, indices, and digital assets—with institutional-grade liquidity, ultra-tight spreads starting from 0.0 pips, and lightning-fast execution (<12ms). Built on high transparency, segregated fund security, and advanced trading infrastructure, FIFO Markets empowers you to trade with prime precision and confidence.',
        tags: ['Multi-Asset Broker', 'Ultra-Low Spreads', 'Prime Execution'],
    },
    {
        id: 'faq-2',
        topic: 'partners',
        question: 'Does FIFO Markets offer an Introducing Broker (IB) or partner program?',
        answer:
            'Yes. FIFO Markets offers a transparent Introducing Broker (IB) and partner program. Qualified partners receive competitive, volume-based rebate commissions tied strictly to client trading activity and execution turnover, with full reporting transparency and no multi-level recruitment schemes.',
        tags: ['Partner Program', 'Volume Rebates', 'IB Commissions'],
    },
    {
        id: 'faq-3',
        topic: 'funding',
        question: 'What is the minimum deposit required to start trading?',
        answer:
            'You can begin trading with as little as $50 on our Standard account. FIFO Markets offers flexible account tiers designed to accommodate retail traders, algorithmic strategy developers, and high-volume professional traders alike. Every tier provides institutional-grade execution speeds and transparent pricing.',
        tags: ['Low Barrier', '$50 Minimum', 'Instant Activation'],
    },
    {
        id: 'faq-4',
        topic: 'security',
        question: 'How are my capital and private account data secured?',
        answer:
            'Security is our foundational priority. Platform funds are held across institutional cold-storage reserves and audited multi-signature smart contract vaults. Our infrastructure is secured with 256-bit SSL encryption, decentralized EVM custody mechanisms, and rigorous automated risk buffers preventing drawdown beyond calibrated limits.',
        tags: ['Cold Storage', 'Smart Contract Audited', 'Multi-Sig Security'],
    },
    {
        id: 'faq-5',
        topic: 'funding',
        question: 'How do withdrawals work and what is the processing time?',
        answer:
            'Withdrawals on FIFO Markets are automated and accessible 24/7. You can withdraw your trading capital, profits, and partner commissions securely via bank transfer, cards, or supported payment options. Requests are processed with high efficiency and zero arbitrary holding periods.',
        tags: ['Instant 24/7', 'Multi-Method', 'Zero Hidden Fees'],
    },
    {
        id: 'faq-6',
        topic: 'general',
        question: 'Do I need prior trading experience or technical knowledge?',
        answer:
            'No prior financial knowledge, technical analysis skills, or programming experience is required. FIFO Markets is engineered for complete ease of use: once you select a plan and connect your account, our autonomous AI algorithms handle market surveillance, trend analysis, order sizing, and portfolio optimization automatically.',
        tags: ['100% Hands-Free', 'Beginner Friendly', 'Autonomous Engine'],
    },

    {
        id: 'faq-7',
        topic: 'support',
        question: 'How can I contact customer support if I need assistance?',
        answer:
            'Our international support team is on standby 24/7. You can connect with us directly via our official Telegram support channel, open a high-priority ticket in your account dashboard, or email our support specialists at support@fifomarkets.com. We typically respond within minutes.',
        tags: ['24/7 Live Support', 'Telegram Community', 'Dedicated Desk'],
    },
];

function SearchIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" />
        </svg>
    );
}

function FaqItem({ faq, index, isOpen, onToggle }) {
    const uid = useId();
    const buttonId = `${uid}-q`;
    const panelId = `${uid}-a`;

    return (
        <motion.div
            layout="position"
            className={`${styles.item} ${isOpen ? styles.itemOpen : ''}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8, transition: { duration: 0.15 } }}
            transition={{ duration: 0.45, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
        >
            <h3 className={styles.questionHeading}>
                <button
                    type="button"
                    id={buttonId}
                    className={styles.question}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={onToggle}
                >
                    <span className={styles.number}>{String(index + 1).padStart(2, '0')}</span>
                    <span className={styles.questionText}>{faq.question}</span>
                    <span className={styles.toggle} aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M6 9l6 6 6-6" />
                        </svg>
                    </span>
                </button>
            </h3>

            <AnimatePresence initial={false}>
                {isOpen && (
                    <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className={styles.answerWrap}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{
                            height: 'auto',
                            opacity: 1,
                            transition: {
                                height: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
                                opacity: { duration: 0.25, delay: 0.08 },
                            },
                        }}
                        exit={{
                            height: 0,
                            opacity: 0,
                            transition: {
                                height: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
                                opacity: { duration: 0.15 },
                            },
                        }}
                    >
                        <div className={styles.answer}>
                            <p>{faq.answer}</p>
                            {faq.tags?.length > 0 && (
                                <ul className={styles.tags}>
                                    {faq.tags.map((tag) => (
                                        <li key={tag}>{tag}</li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}

// How many questions to show at once
const LAYOUTS = [
    { query: '(orientation: landscape) and (max-height: 500px)', perPage: 3 },
    { query: '(max-width: 700px) and (max-height: 700px)', perPage: 3 },
    { query: '(max-width: 700px)', perPage: 5 },
    { query: '(max-width: 1024px)', perPage: 5 },
    { query: '(max-height: 819px)', perPage: 4 },
    { query: '(max-height: 999px)', perPage: Infinity },
];
const FULL = { perPage: Infinity, firstOpen: true };

const useLayout = () => {
    const [layout, setLayout] = useState(FULL);
    useEffect(() => {
        const queries = LAYOUTS.map(({ query }) => window.matchMedia(query));
        const read = () => setLayout(LAYOUTS[queries.findIndex((query) => query.matches)] ?? FULL);
        read();
        queries.forEach((query) => query.addEventListener('change', read));
        return () => queries.forEach((query) => query.removeEventListener('change', read));
    }, []);
    return layout;
};

export default function Faq() {
    const { perPage, firstOpen } = useLayout();
    const [picked, setPicked] = useState(undefined); // undefined until a question is opened or closed
    const openId = picked === undefined ? (firstOpen ? 'faq-1' : null) : picked;
    const [topic, setTopic] = useState('all');
    const [query, setQuery] = useState('');

    const counts = useMemo(() => {
        const c = { all: FAQ_ITEMS.length };
        FAQ_ITEMS.forEach((f) => { c[f.topic] = (c[f.topic] || 0) + 1; });
        return c;
    }, []);

    const visible = useMemo(() => {
        const q = query.trim().toLowerCase();
        return FAQ_ITEMS.filter((f) =>
            (topic === 'all' || f.topic === topic) &&
            (!q || `${f.question} ${f.answer} ${f.tags.join(' ')}`.toLowerCase().includes(q)),
        );
    }, [topic, query]);

    const toggleFaq = (id) => setPicked(openId === id ? null : id);

    const pages = [];
    for (let i = 0; i < visible.length; i += perPage) pages.push(visible.slice(i, i + perPage));

    const list = (faqs, start) => (
        <div className={styles.list} aria-live="polite">
            <AnimatePresence mode="popLayout" initial={false}>
                {faqs.map((faq, index) => (
                    <FaqItem
                        key={faq.id}
                        faq={faq}
                        index={start + index}
                        isOpen={openId === faq.id}
                        onToggle={() => toggleFaq(faq.id)}
                    />
                ))}
            </AnimatePresence>

            {visible.length === 0 && (
                <div className={styles.empty}>
                    <b>No questions match &ldquo;{query}&rdquo;</b>
                    <p>Try another word, or <Link href="/contact">ask our support team</Link> directly.</p>
                </div>
            )}
        </div>
    );

    // ── Support & Helpdesk CTA ──
    const support = (
            <motion.div
                className={styles.supportCard}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
                <div className={styles.supportGlow} aria-hidden="true" />
                <div className={styles.supportGrid} aria-hidden="true" />

                <div className={styles.supportLeft}>
                    <span className={styles.supportBadge}>
                        <span className={styles.supportDot} aria-hidden="true" />
                        Support online · 24/7
                    </span>
                    <h3 className={styles.supportTitle}>
                        Still have questions?
                        <span> We&apos;re here to help.</span>
                    </h3>
                    <p className={styles.supportDesc}>
                        Can&apos;t find the answer you&apos;re looking for? Our 24/7 support desk and global
                        community of traders usually reply within minutes.
                    </p>
                </div>

                <div className={styles.supportOptions}>
                    {SUPPORT_OPTIONS.map((option) => {
                        const inner = (
                            <>
                                <span className={styles.optionIcon}>{option.icon}</span>
                                <span className={styles.optionText}>
                                    <b>{option.title}</b>
                                    <small>{option.detail}</small>
                                </span>
                                <span className={styles.optionArrow} aria-hidden="true">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M5 12h14M13 6l6 6-6 6" />
                                    </svg>
                                </span>
                            </>
                        );
                        const className = `${styles.option} ${option.primary ? styles.optionPrimary : ''}`;
                        return option.href.startsWith('/') ? (
                            <Link key={option.title} href={option.href} className={className}>{inner}</Link>
                        ) : (
                            <a key={option.title} href={option.href} className={className}>{inner}</a>
                        );
                    })}
                </div>
            </motion.div>
    );

    return (
        <section className={styles.faqSection} data-nav-tone="light" id="faq">
            {/* Ambient Background Accents */}
            <div className={styles.ambientGlowTop} aria-hidden="true" />
            <div className={styles.ambientGlowBottom} aria-hidden="true" />

            <div className={styles.container}>
                <div className={styles.layout}>
                    {/* ── Left: header, topics, quick help ── */}
                    <aside className={styles.side}>
                        <SectionHeader
                            align="left"
                            className={styles.header}
                            badge="FAQ & Knowledge Base"
                            title="Frequently Asked"
                            highlight="Questions"
                            breakTitle
                            subtitle="Everything you need to know about FIFO Markets, multi-asset trading, algorithmic execution tools, and platform security."
                        />

                        <nav className={styles.topics} aria-label="FAQ topics">
                            {TOPICS.map((t) => (
                                <button
                                    key={t.id}
                                    type="button"
                                    className={`${styles.topic} ${topic === t.id ? styles.topicActive : ''}`}
                                    aria-pressed={topic === t.id}
                                    onClick={() => setTopic(t.id)}
                                >
                                    <span>{t.label}</span>
                                    <em>{counts[t.id] || 0}</em>
                                </button>
                            ))}
                        </nav>

                        <Link href="/contact" className={styles.quickHelp}>
                            <span className={styles.quickIcon} aria-hidden="true">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                                    <path d="M8 9h8M8 13h5" />
                                </svg>
                            </span>
                            <span className={styles.quickText}>
                                <b>Can&apos;t find your answer?</b>
                                <small>Ask our team, we reply 24/7</small>
                            </span>
                            <span className={styles.quickArrow} aria-hidden="true">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M5 12h14M13 6l6 6-6 6" />
                                </svg>
                            </span>
                        </Link>
                    </aside>

                    {/* ── Right: search and questions ── */}
                    <div className={styles.main}>
                        <label className={styles.search}>
                            <SearchIcon />
                            <span className={styles.srOnly}>Search questions</span>
                            <input
                                type="search"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Search questions, e.g. withdrawals"
                            />
                            {query && (
                                <button type="button" className={styles.clear} onClick={() => setQuery('')} aria-label="Clear search">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
                                </button>
                            )}
                        </label>

                        {pages.length > 1 ? (
                            <SwipeDeck
                                key={`${topic} ${query}`} // a new search starts on the first page
                                name="Questions"
                                until="always"
                                labels={pages.map((_, i) => `questions, page ${i + 1}`)}
                            >
                                {pages.map((page, i) => (
                                    <div key={i}>{list(page, i * perPage)}</div>
                                ))}
                            </SwipeDeck>
                        ) : (
                            list(visible, 0)
                        )}
                    </div>
                </div>

                {support}
            </div>
        </section>
    );
}
