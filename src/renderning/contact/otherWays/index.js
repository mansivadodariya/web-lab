'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '@/components/sectionHeader';
import styles from './otherWays.module.scss';

const EMAIL = 'support@fifomarkets.com';
const PHONE = '+44 7735 831152';
const PHONE_RAW = '+447735831152';
const WHATSAPP_URL = 'https://wa.me/447735831152';
const OFFICE = 'Unit 1, La Place Creole Building, Rodney Village, Rodney Bay, Gros-Islet, Saint Lucia';
const MAP_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(OFFICE)}`;

const EASE = [0.16, 1, 0.3, 1];

// ── Icons ────────────────────────────────────────────────────────
const Icon = ({ children, size = 20 }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
    >
        {children}
    </svg>
);

const MailIcon = (p) => (
    <Icon {...p}>
        <rect x="3" y="5" width="18" height="14" rx="3" />
        <path d="m4 7 8 6 8-6" />
    </Icon>
);
const HeadsetIcon = (p) => (
    <Icon {...p}>
        <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
        <rect x="3" y="13" width="4" height="6" rx="1.5" />
        <rect x="17" y="13" width="4" height="6" rx="1.5" />
        <path d="M19 19a3 3 0 0 1-3 3h-3" />
    </Icon>
);
const HandshakeIcon = (p) => (
    <Icon {...p}>
        <path d="m11 17 2 2a1 1 0 1 0 3-3" />
        <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
        <path d="m21 3 1 11h-2" />
        <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />
        <path d="M3 4h8" />
    </Icon>
);
const WhatsAppIcon = (p) => (
    <Icon {...p}>
        <path d="M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z" />
        <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1.2-1.4-2-1-1 .8a4 4 0 0 1-2.1-2.1l.8-1-1-2z" />
    </Icon>
);
const PhoneIcon = (p) => (
    <Icon {...p}>
        <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
    </Icon>
);
const PinIcon = (p) => (
    <Icon {...p}>
        <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z" />
        <circle cx="12" cy="10" r="3" />
    </Icon>
);
const ClockIcon = (p) => (
    <Icon {...p}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
    </Icon>
);
const ArrowIcon = () => (
    <Icon size={15}>
        <path d="M7 17 17 7M8 7h9v9" />
    </Icon>
);

// ── Motion ───────────────────────────────────────────────────────
const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: (order) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.75, delay: 0.1 + order * 0.1, ease: EASE },
    }),
};

// The light comes on once its card is in place
const beamVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 1.2, delay: 0.5, ease: 'easeOut' } },
};

// The panel under the light floats up a moment after the card
const panelVariants = {
    hidden: { opacity: 0, y: 18, scale: 0.96 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, delay: 0.35, ease: EASE } },
};

const bubbleVariants = {
    hidden: { opacity: 0, y: 10, scale: 0.85 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, delay: 0.95, ease: EASE } },
};

const dayVariants = {
    hidden: { opacity: 0.25, y: 6 },
    visible: (i) => ({ opacity: 1, y: 0, transition: { duration: 0.45, delay: 0.6 + i * 0.08, ease: EASE } }),
};

// ── Light ────────────────────────────────────────────────────────
const BEAMS = {
    left: {
        path: 'M95 -30 C150 10 200 34 262 62 L330 62 C290 30 240 0 205 -30 Z',
        core: 'M140 -30 C190 8 235 34 285 60 L312 60 C272 30 228 0 192 -30 Z',
    },
    center: {
        path: 'M205 -30 C235 15 262 38 282 66 L352 66 C350 34 336 4 322 -30 Z',
        core: 'M250 -30 C268 12 288 40 303 64 L336 64 C332 36 318 4 304 -30 Z',
    },
    right: {
        path: 'M380 -30 C360 15 335 40 318 66 L250 66 C262 34 276 4 290 -30 Z',
        core: 'M340 -30 C325 12 310 40 300 64 L268 64 C276 36 288 4 300 -30 Z',
    },
};

const Beam = ({ id, shape }) => {
    const { path, core } = BEAMS[shape];
    return (
        <motion.svg
            className={styles.beam}
            viewBox="0 0 600 320"
            preserveAspectRatio="xMidYMin slice"
            aria-hidden="true"
            variants={beamVariants}
        >
            <defs>
                <filter id={`${id}-wide`} x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="22" />
                </filter>
                <filter id={`${id}-near`} x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="7" />
                </filter>
                <radialGradient id={`${id}-halo`}>
                    <stop offset="0" stopColor="var(--light)" stopOpacity="0.55" />
                    <stop offset="0.5" stopColor="var(--light)" stopOpacity="0.16" />
                    <stop offset="1" stopColor="var(--light)" stopOpacity="0" />
                </radialGradient>
            </defs>
            <ellipse cx="300" cy="10" rx="270" ry="190" fill={`url(#${id}-halo)`} />
            <path d={path} fill="var(--light)" opacity="0.85" filter={`url(#${id}-wide)`} />
            <path d={core} fill="var(--core)" opacity="0.9" filter={`url(#${id}-near)`} />
        </motion.svg>
    );
};

// ── Copy button ──────────────────────────────────────────────────
function CopyButton({ text }) {
    const [copied, setCopied] = useState(false);

    const copy = async (event) => {
        event.preventDefault();
        event.stopPropagation();
        try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
        } catch {
            // Clipboard blocked: the email link still works
        }
    };

    return (
        <button type="button" className={`${styles.ghostPill} ${copied ? styles.copied : ''}`} onClick={copy}>
            {copied ? 'Copied ✓' : 'Copy'}
        </button>
    );
}

// ── Card visuals ─────────────────────────────────────────────────
const SupportVisual = () => (
    <>
        <Beam id="ow-support" shape="center" />
        <motion.div className={`${styles.panel} ${styles.row}`} variants={panelVariants}>
            <span className={styles.flag}>
                <MailIcon size={17} />
            </span>
            <span className={styles.rowText}>
                <strong>{EMAIL}</strong>
                <small>Email support</small>
            </span>
            <CopyButton text={EMAIL} />
        </motion.div>
    </>
);

const PartnerVisual = () => (
    <>
        <Beam id="ow-partner" shape="left" />
        <motion.div className={`${styles.panel} ${styles.row}`} variants={panelVariants}>
            <span className={styles.flag}>
                <HandshakeIcon size={17} />
            </span>
            <span className={styles.rowText}>
                <strong>IB &amp; Affiliates</strong>
                <small>{EMAIL}</small>
            </span>
            <span className={styles.goldPill}>Partner</span>
        </motion.div>
    </>
);

const WhatsAppVisual = () => (
    <>
        <Beam id="ow-whatsapp" shape="right" />
        <div className={styles.chat}>
            <motion.div className={`${styles.panel} ${styles.row}`} variants={panelVariants}>
                <span className={`${styles.flag} ${styles.flagGreen}`}>
                    <WhatsAppIcon size={17} />
                </span>
                <span className={styles.rowText}>
                    <strong>FIFO Support</strong>
                    <small>
                        <span className={styles.online} />
                        Online now
                    </small>
                </span>
                <span className={styles.greenPill}>Chat</span>
            </motion.div>
            <motion.div className={styles.bubble} variants={bubbleVariants}>
                How do I open a live account?
            </motion.div>
            <motion.div className={styles.typing} variants={bubbleVariants} aria-hidden="true">
                <i />
                <i />
                <i />
            </motion.div>
        </div>
    </>
);

const PhoneVisual = () => (
    <>
        <Beam id="ow-phone" shape="left" />
        <motion.div className={styles.callWrap} variants={panelVariants}>
            <span className={styles.wave} aria-hidden="true" />
            <span className={styles.wave} aria-hidden="true" />
            <span className={`${styles.panel} ${styles.call}`}>
                <PhoneIcon size={28} />
            </span>
        </motion.div>
    </>
);

const OfficeVisual = () => (
    <>
        <motion.div className={styles.dots} variants={beamVariants} aria-hidden="true" />
        <motion.div className={styles.pin} variants={panelVariants}>
            <span className={`${styles.panel} ${styles.pinLabel}`}>Rodney Bay, Saint Lucia</span>
            <span className={styles.pinDot} />
        </motion.div>
    </>
);

const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

const HoursVisual = () => (
    <>
        <Beam id="ow-hours" shape="center" />
        <motion.div className={`${styles.panel} ${styles.desk}`} variants={panelVariants}>
            <div className={styles.deskHead}>
                <span>
                    <span className={styles.online} />
                    Desk: ONLINE
                </span>
                <span className={styles.deskTag}>24h</span>
            </div>
            <div className={styles.week}>
                {DAYS.map((day, i) => (
                    <motion.i
                        key={`${day}-${i}`}
                        className={i < 5 ? styles.open : undefined}
                        variants={dayVariants}
                        custom={i}
                    >
                        {day}
                    </motion.i>
                ))}
            </div>
        </motion.div>
    </>
);

// ── Content ──────────────────────────────────────────────────────
const METHODS = [
    {
        id: 'support',
        tone: 'blue',
        title: 'Support',
        icon: <HeadsetIcon />,
        text: 'Account, funding and platform help from our trading specialists.',
        action: 'Email support',
        href: `mailto:${EMAIL}`,
        visual: <SupportVisual />,
    },
    {
        id: 'partners',
        tone: 'gold',
        title: 'Partnerships / IB',
        icon: <HandshakeIcon />,
        text: 'Grow with FIFO Markets as an Introducing Broker or affiliate.',
        action: 'Become a partner',
        href: `mailto:${EMAIL}?subject=${encodeURIComponent('Partnership / IB enquiry')}`,
        visual: <PartnerVisual />,
    },
    {
        id: 'whatsapp',
        tone: 'green',
        title: 'WhatsApp',
        icon: <WhatsAppIcon />,
        text: `${PHONE} · the fastest way to reach our desk.`,
        action: 'Start chat',
        href: WHATSAPP_URL,
        external: true,
        visual: <WhatsAppVisual />,
    },
    {
        id: 'phone',
        tone: 'blue',
        title: 'Phone',
        icon: <PhoneIcon />,
        text: `${PHONE} · speak directly with a specialist.`,
        action: 'Call now',
        href: `tel:${PHONE_RAW}`,
        visual: <PhoneVisual />,
    },
    {
        id: 'office',
        tone: 'gold',
        title: 'Registered Office',
        icon: <PinIcon />,
        text: OFFICE,
        action: 'Get directions',
        href: MAP_URL,
        external: true,
        visual: <OfficeVisual />,
    },
    {
        id: 'hours',
        tone: 'blue',
        title: 'Support Hours',
        icon: <ClockIcon />,
        text: 'Monday – Friday · 24-Hour Multi-Language Desk',
        action: 'Contact support',
        href: `mailto:${EMAIL}`,
        visual: <HoursVisual />,
    },
];

const TRUST = ['Email, WhatsApp & phone', 'Multi-language desk', '24-hour desk, Mon – Fri', 'Registered in Saint Lucia'];

export default function OtherWays() {
    return (
        <section className={styles.otherWays} data-nav-tone="dark">
            <div className={styles.ambient} aria-hidden="true" />
            <div className={styles.stars} aria-hidden="true" />

            <div className="container-md">
                <div className={styles.wrapper}>
                    <SectionHeader
                        tone="dark"
                        badge="We're here 24/5"
                        title="Other ways to"
                        highlight="reach us"
                        subtitle="Talk to a real specialist by email, WhatsApp or phone, in your language."
                    />

                    <motion.div
                        className={styles.tray}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.9, ease: EASE }}
                    >
                        <div className={styles.grid}>
                            {METHODS.map((item, index) => (
                                <motion.article
                                    key={item.id}
                                    className={`${styles.card} ${styles[item.tone]}`}
                                    variants={cardVariants}
                                    custom={(index % 3) + Math.floor(index / 3) * 0.5}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true, amount: 0.3 }}
                                >
                                    <div className={styles.visual}>{item.visual}</div>

                                    <div className={styles.cardBody}>
                                        <h3 className={styles.cardTitle}>
                                            {item.icon}
                                            {item.title}
                                        </h3>
                                        <p className={styles.cardText}>{item.text}</p>
                                        <a
                                            className={styles.action}
                                            href={item.href}
                                            target={item.external ? '_blank' : undefined}
                                            rel={item.external ? 'noopener noreferrer' : undefined}
                                        >
                                            {item.action}
                                            <ArrowIcon />
                                        </a>
                                    </div>
                                </motion.article>
                            ))}
                        </div>

                        <ul className={styles.trust}>
                            {TRUST.map((text, i) => (
                                <motion.li
                                    key={text}
                                    initial={{ opacity: 0, y: 12 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6, delay: 0.3 + i * 0.1, ease: EASE }}
                                >
                                    {text}
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
