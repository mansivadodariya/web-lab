'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './header.module.scss';
import Button from '../button';

const LogoWhite = '/assets/logo/logo-white.png';
const LogoBlue = '/assets/logo/blue-logo.png';

const MARKETS_ITEMS = [
    {
        title: 'Forex',
        desc: 'Trade 60+ Major, Minor & Exotic Currency Pairs',
        href: '/forex',
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="2" x2="12" y2="22" />
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
        ),
    },
    {
        title: 'Metals',
        desc: 'Gold, Silver & Platinum with Competitive Spreads',
        href: '/metals',
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 3h12l4 6-10 12L2 9l4-6z" />
                <path d="M2 9h20" />
                <path d="M10 3l-2 6 4 12 4-12-2-6" />
            </svg>
        ),
    },
    {
        title: 'Indices',
        desc: 'US500, NASDAQ, GER40 & Global Benchmarks',
        href: '/indices',
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                <polyline points="16 7 22 7 22 13" />
            </svg>
        ),
    },
    // {
    //     title: 'Crypto',
    //     desc: 'Bitcoin, Ethereum & Leading Cryptocurrencies',
    //     href: '/crypto',
    //     icon: (
    //         <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    //             <circle cx="12" cy="12" r="9" />
    //             <path d="M9 8h4.5a2.5 2.5 0 0 1 0 5H9m0 0h5a2.5 2.5 0 0 1 0 5H9m0-10v10" />
    //         </svg>
    //     ),
    // },
    {
        title: 'Commodities',
        desc: 'Crude Oil, Brent, Natural Gas & Energy',
        href: '/commodities',
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
            </svg>
        ),
    },
    {
        title: 'Stock',
        desc: 'CFDs on Top Global US, EU & Asian Shares',
        href: '/stock',
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="21" x2="21" y2="21" />
                <line x1="3" y1="3" x2="3" y2="21" />
                <polyline points="6 15 11 10 15 14 20 8" />
            </svg>
        ),
    },
];

const OTHER_NAV_ITEMS = [
    { label: 'Account Types', href: '/account-type' },
    { label: 'Partners', href: '/introducing-broker' },
    { label: 'Blog', href: '/blog' },
    { label: 'Company', href: '/company' },
    { label: 'Contact', href: '/contact' },
];

// Is the page behind the bar light or dark? Looks at what is painted there.
// A section can answer for itself with data-nav-tone, e.g. when it is a canvas.
const isLight = (color) => {
    const [r, g, b, a = 1] = (color.match(/[\d.]+/g) || []).map(Number);
    return a < 0.5 || b === undefined ? null : 0.299 * r + 0.587 * g + 0.114 * b > 140;
};

const lightAt = (x, y, header) => {
    for (const el of document.elementsFromPoint(x, y)) {
        if (header.contains(el)) continue;
        const style = getComputedStyle(el);
        const fill = isLight(style.backgroundColor);
        const stops = (style.backgroundImage.match(/rgba?\([^)]+\)/g) || []).map(isLight).filter((s) => s !== null);
        if (stops.length) return stops.filter(Boolean).length * 2 > stops.length;
        if (fill !== null) return fill;
    }
    return true; // the bare page is white
};

const isLightBehind = (header) => {
    const y = header.offsetTop + header.offsetHeight / 2; // where it rests, also while it is hidden
    // the last match wins: when two overlap (a black curtain over a light section), the later one is on top
    let tone = null;
    for (const el of document.querySelectorAll('[data-nav-tone]')) {
        const box = el.getBoundingClientRect();
        if (box.top <= y && box.bottom > y && getComputedStyle(el).visibility !== 'hidden') {
            tone = el.dataset.navTone;
        }
    }
    if (tone) return tone === 'light';
    const spots = [0.12, 0.3, 0.5, 0.7, 0.88].map((part) => lightAt(window.innerWidth * part, y, header));
    return spots.filter(Boolean).length > 2;
};

const HIDE_AFTER = 8; // px of scrolling one way before the bar reacts, so a small wobble does nothing
const PAGE_TOP = 10; // px from the top within which the bar always shows

// Scrolling down hides the bar, scrolling up brings it back. A keyboard user who tabs into it gets it back too.
const useTuckedAway = (headerRef, pathname) => {
    const [tucked, setTucked] = useState(false);

    useEffect(() => {
        const header = headerRef.current;
        let turn = window.scrollY; // where the bar last reacted

        const keyboardInside = () => header.contains(document.activeElement) && document.activeElement.matches(':focus-visible');

        const onScroll = () => {
            // Safari bounces past both ends of the page
            const y = Math.min(Math.max(0, window.scrollY), document.documentElement.scrollHeight - window.innerHeight);
            if (y <= PAGE_TOP) {
                turn = y;
                setTucked(false);
                return;
            }
            if (Math.abs(y - turn) < HIDE_AFTER) return;
            setTucked(y > turn && !keyboardInside());
            turn = y;
        };
        const onFocus = () => {
            if (keyboardInside()) setTucked(false);
        };

        setTucked(false);
        window.addEventListener('scroll', onScroll, { passive: true });
        header.addEventListener('focusin', onFocus);
        return () => {
            window.removeEventListener('scroll', onScroll);
            header.removeEventListener('focusin', onFocus);
        };
    }, [headerRef, pathname]);

    return tucked;
};

export default function Header() {
    const pathname = usePathname();
    const [isMarketsOpen, setIsMarketsOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isMobileMarketsOpen, setIsMobileMarketsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    const [isOverLight, setIsOverLight] = useState(false);

    const headerRef = useRef(null);
    const timeoutRef = useRef(null);
    const isTucked = useTuckedAway(headerRef, pathname) && !isMobileMenuOpen && !isMarketsOpen;

    // ── Persistent Fixed Header on Scroll ────
    useEffect(() => {
        let timer = null;
        let settled = null;

        const checkTone = () => {
            timer = null;
            if (headerRef.current) setIsOverLight(isLightBehind(headerRef.current));
        };

        const handleScroll = () => {
            setIsScrolled(window.scrollY > 30);
            if (!timer) timer = setTimeout(checkTone, 90);
            clearTimeout(settled);
            settled = setTimeout(checkTone, 450); // once animations behind the bar have caught up
        };

        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        window.addEventListener('resize', handleScroll);
        return () => {
            clearTimeout(timer);
            clearTimeout(settled);
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', handleScroll);
        };
    }, [pathname]);

    // ── Close mobile menu on desktop resize ─────────────────────
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth > 1024) {
                setIsMobileMenuOpen(false);
            }
        };

        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                closeAll();
            }
        };

        window.addEventListener('resize', handleResize);
        window.addEventListener('keydown', handleKeyDown);
        return () => {
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, []);

    // ── The page behind the open mobile menu stays where it is ──
    useEffect(() => {
        if (!isMobileMenuOpen) return;
        const root = document.documentElement;
        const before = root.style.overflow;
        root.style.overflow = 'hidden';
        // the hero scrolls the page itself on a wheel turn; that must not reach it either
        const keep = (e) => e.stopPropagation();
        document.addEventListener('wheel', keep, { capture: true, passive: true });
        return () => {
            root.style.overflow = before;
            document.removeEventListener('wheel', keep, { capture: true });
        };
    }, [isMobileMenuOpen]);

    const handleMouseEnter = () => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        setIsMarketsOpen(true);
    };

    const handleMouseLeave = () => {
        timeoutRef.current = setTimeout(() => {
            setIsMarketsOpen(false);
        }, 180);
    };

    const closeAll = () => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        setIsMarketsOpen(false);
        setIsMobileMenuOpen(false);
    };

    const isLightPage = [
        '/risk-disclosure',
        '/privacy-policy',
        '/client-agreement',
        '/kyc-policy',
        '/aml-kyc-policy',
        '/restricted-countries',
    ].includes(pathname);
    const onLight = isScrolled && isOverLight && !isLightPage;

    return (
        <motion.header
            ref={headerRef}
            className={`${styles.header} ${onLight ? styles.onLight : ''} ${isLightPage ? styles.darkCapsule : ''} ${pathname === '/' && !isScrolled ? styles.bare : ''} ${isTucked ? styles.tucked : ''}`}
            initial={{ y: -20, opacity: 0 }}
            animate={{
                y: 0,
                opacity: 1,
            }}
            transition={{
                duration: 0.45,
                ease: [0.16, 1, 0.3, 1],
            }}
        >
            <div className="container-md">
                <div className={styles.headerAlignment}>
                    {/* Logo with smooth animation swap */}
                    <div className={styles.logo}>
                        <Link href="/" onClick={closeAll} className={styles.logoLink}>
                            <img
                                src={LogoWhite}
                                alt="FIFO Markets Logo"
                                className={`${styles.logoImg} ${styles.whiteLogo} ${onLight ? styles.hiddenLogo : ''}`}
                            />
                            <img
                                src={LogoBlue}
                                alt=""
                                fetchPriority="low" // hidden until the bar is over a light section
                                className={`${styles.logoImg} ${styles.blueLogo} ${onLight ? '' : styles.hiddenLogo}`}
                            />
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className={styles.nav} aria-label="Main navigation">
                        {/* Markets Dropdown Trigger */}
                        <div
                            className={styles.navItem}
                            onMouseEnter={handleMouseEnter}
                            onMouseLeave={handleMouseLeave}
                        >
                            <button
                                type="button"
                                className={`${styles.navLink} ${isMarketsOpen ? styles.active : ''}`}
                                onClick={() => setIsMarketsOpen((prev) => !prev)}
                                aria-expanded={isMarketsOpen}
                            >
                                <span>Markets</span>
                                <svg
                                    className={`${styles.chevron} ${isMarketsOpen ? styles.open : ''}`}
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <polyline points="6 9 12 15 18 9" />
                                </svg>
                            </button>

                            {/* Bridge to prevent mouse leaving during pointer travel */}
                            {isMarketsOpen && <div className={styles.dropdownBridge} />}

                            {/* Dropdown Menu Modal with Framer Motion */}
                            <AnimatePresence>
                                {isMarketsOpen && (
                                    <motion.div
                                        className={styles.dropdownWrapper}
                                        initial={{ opacity: 0, y: 12, scale: 0.98 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 8, scale: 0.98 }}
                                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                                    >
                                        <div className={styles.dropdownCard}>
                                            {/* Trading Markets Header */}
                                            <div className={styles.dropdownHeader}>
                                                <span>TRADING MARKETS</span>
                                            </div>

                                            {/* 6 Markets 2-Column Grid */}
                                            <div className={styles.marketsGrid}>
                                                {MARKETS_ITEMS.map((item) => (
                                                    <Link
                                                        key={item.title}
                                                        href={item.href}
                                                        className={styles.marketItem}
                                                        onClick={closeAll}
                                                    >
                                                        <div className={styles.iconSquircle}>
                                                            {item.icon}
                                                        </div>
                                                        <div className={styles.itemContent}>
                                                            <div className={styles.marketTitle}>{item.title}</div>
                                                            <div className={styles.marketDesc}>{item.desc}</div>
                                                        </div>
                                                    </Link>
                                                ))}
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Other Nav Links */}
                        {OTHER_NAV_ITEMS.map((item) => (
                            <div key={item.label} className={styles.navItem}>
                                <Link href={item.href} className={styles.navLink} onClick={closeAll}>
                                    {item.label}
                                </Link>
                            </div>
                        ))}
                    </nav>

                    {/* Actions: Desktop CTA + Mobile Login + Hamburger */}
                    <div className={styles.headerActions}>
                        <div className={styles.desktopCta}>
                            <a href='https://app.fifomarkets.com/login' target='_blank' rel='noopener noreferrer' className={styles.loginLink}>
                                <Button
                                    text="Login"
                                    white
                                    className={styles.loginBtn}
                                />
                            </a>
                            <a href='https://app.fifomarkets.com/register' target='_blank' rel='noopener noreferrer'>
                                <Button text="Open Live Account" />
                            </a>
                        </div>

                        {/* Mobile & Tablet Header Login Button */}
                        <a
                            href='https://app.fifomarkets.com/login'
                            target='_blank'
                            rel='noopener noreferrer'
                            className={styles.mobileLoginBtn}
                        >
                            Login
                        </a>

                        {/* Mobile & Tablet Hamburger Toggle */}
                        <button
                            type="button"
                            className={`${styles.hamburgerBtn} ${isMobileMenuOpen ? styles.active : ''}`}
                            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                            aria-label="Toggle navigation menu"
                            aria-expanded={isMobileMenuOpen}
                        >
                            {isMobileMenuOpen ? (
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <line x1="18" y1="6" x2="6" y2="18" />
                                    <line x1="6" y1="6" x2="18" y2="18" />
                                </svg>
                            ) : (
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <line x1="4" y1="7" x2="20" y2="7" />
                                    <line x1="4" y1="12" x2="20" y2="12" />
                                    <line x1="4" y1="17" x2="20" y2="17" />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Backdrop Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        className={styles.mobileBackdrop}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        onClick={closeAll}
                    />
                )}
            </AnimatePresence>

            {/* Mobile Slide-down Drawer */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        className={styles.mobileDrawer}
                        initial={{ opacity: 0, y: -20, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -16, scale: 0.98 }}
                        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <div className={styles.mobileNavList}>
                            {/* Mobile Markets Accordion */}
                            <div className={styles.mobileMarketsBox}>
                                <button
                                    type="button"
                                    className={`${styles.mobileMarketsBtn} ${isMobileMarketsOpen ? styles.active : ''}`}
                                    onClick={() => setIsMobileMarketsOpen((prev) => !prev)}
                                >
                                    <span>Markets</span>
                                    <svg
                                        className={`${styles.chevron} ${isMobileMarketsOpen ? styles.open : ''}`}
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <polyline points="6 9 12 15 18 9" />
                                    </svg>
                                </button>

                                <AnimatePresence>
                                    {isMobileMarketsOpen && (
                                        <motion.div
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                            exit={{ opacity: 0, height: 0 }}
                                            transition={{ duration: 0.2 }}
                                        >
                                            <div className={styles.mobileMarketsGrid}>
                                                {MARKETS_ITEMS.map((item) => (
                                                    <Link
                                                        key={item.title}
                                                        href={item.href}
                                                        className={styles.mobileMarketItem}
                                                        onClick={closeAll}
                                                    >
                                                        <div className={styles.mobileMarketIcon}>{item.icon}</div>
                                                        <div className={styles.mobileMarketMeta}>
                                                            <span className={styles.mobileMarketTitle}>{item.title}</span>
                                                            <span className={styles.mobileMarketDesc}>{item.desc}</span>
                                                        </div>
                                                    </Link>
                                                ))}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>

                            {/* Other Nav Items */}
                            {OTHER_NAV_ITEMS.map((item) => (
                                <Link
                                    key={item.label}
                                    href={item.href}
                                    className={styles.mobileNavLink}
                                    onClick={closeAll}
                                >
                                    <span>{item.label}</span>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                        <polyline points="9 18 15 12 9 6" />
                                    </svg>
                                </Link>
                            ))}
                        </div>

                        {/* Mobile CTA */}
                        <div className={styles.mobileCtaBox}>
                            <div className={styles.mobileCtaGrid}>
                                <a href='https://app.fifomarkets.com/login' target='_blank' rel='noopener noreferrer'>
                                    <Button text="Login" white onClick={closeAll} />
                                </a>
                                <a href='https://app.fifomarkets.com/register' target='_blank' rel='noopener noreferrer'>
                                    <Button text="Open Live Account" onClick={closeAll} />
                                </a>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
}
