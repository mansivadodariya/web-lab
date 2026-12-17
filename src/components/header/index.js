'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Button from '../button';
import styles from './header.module.scss';

const portalUrl = 'https://client.fifomarkets.com/login';

const MARKETS_ITEMS = [
    {
        title: 'Forex',
        desc: 'Major, minor and exotic currency pairs',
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
        desc: 'Gold, silver and other precious metals',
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
        desc: 'Major global benchmarks',
        href: '/indices',
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                <polyline points="16 7 22 7 22 13" />
            </svg>
        ),
    },
    {
        title: 'Commodities',
        desc: 'Oil, natural gas and more',
        href: '/commodities',
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
            </svg>
        ),
    },
    {
        title: 'Stocks',
        desc: 'CFDs on shares across global exchanges',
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

const navItems = [
    { label: 'Account types', href: '/account-type' },
    { label: 'Partners', href: '/introducing-broker' },
    { label: 'Blog', href: '/blog' },
    { label: 'Company', href: '/company' },
    { label: 'Contact', href: '/contact' },
];

export default function Header() {
    const pathname = usePathname();
    const [mobileOpen, setMobileOpen] = useState(false);
    const [marketsOpen, setMarketsOpen] = useState(false);
    const shell = useRef(null);
    const markets = useRef(null);
    const marketTrigger = useRef(null);
    const mobileTrigger = useRef(null);

    const closeAll = useCallback(() => {
        setMobileOpen(false);
        setMarketsOpen(false);
    }, []);

    useEffect(() => closeAll(), [pathname, closeAll]);

    useEffect(() => {
        const desktop = window.matchMedia('(min-width: 1101px)');
        desktop.addEventListener('change', closeAll);
        return () => desktop.removeEventListener('change', closeAll);
    }, [closeAll]);

    useEffect(() => {
        if (mobileOpen) marketTrigger.current?.focus();
    }, [mobileOpen]);

    useEffect(() => {
        if (!marketsOpen && !mobileOpen) return;

        function dismissOutside(event) {
            if (!shell.current?.contains(event.target)) {
                closeAll();
            } else if (marketsOpen && !markets.current?.contains(event.target)) {
                setMarketsOpen(false);
            }
        }

        function dismissWithEscape(event) {
            if (event.key !== 'Escape') return;
            if (marketsOpen) {
                setMarketsOpen(false);
                marketTrigger.current?.focus();
            } else {
                closeAll();
                mobileTrigger.current?.focus();
            }
        }

        document.addEventListener('pointerdown', dismissOutside);
        document.addEventListener('keydown', dismissWithEscape);
        return () => {
            document.removeEventListener('pointerdown', dismissOutside);
            document.removeEventListener('keydown', dismissWithEscape);
        };
    }, [closeAll, marketsOpen, mobileOpen]);

    const isCurrent = (href) => pathname === href || pathname?.startsWith(href + '/');
    const currentMarket = MARKETS_ITEMS.find(({ href }) => isCurrent(href));

    function toggleMobile() {
        if (mobileOpen) closeAll();
        else setMobileOpen(true);
    }

    return (
        <header className={styles.header}>
            {mobileOpen && <div className={styles.scrim} aria-hidden="true" />}
            <div className={styles.shell} ref={shell}>
                <Link href="/" className={styles.brand} aria-label="FIFO Markets home" onClick={closeAll}>
                    <Image src="/assets/logo/blue-logo.png" width={768} height={135} alt="" preload />
                </Link>

                <nav
                    id="site-navigation"
                    aria-label="Main navigation"
                    className={`${styles.navigation} ${mobileOpen ? styles.mobileOpen : ''}`}
                    onBlur={(event) => {
                        if (!event.currentTarget.contains(event.relatedTarget)) {
                            setMarketsOpen(false);
                        }
                    }}
                >
                    <div className={styles.markets} ref={markets}>
                        <Button
                            unstyled
                            className={styles.navItem}
                            ref={marketTrigger}
                            aria-expanded={marketsOpen}
                            aria-controls="site-markets"
                            data-current={Boolean(currentMarket)}
                            onClick={() => setMarketsOpen((open) => !open)}
                        >
                            Markets <span className={styles.chevron} aria-hidden="true" />
                        </Button>
                        <div id="site-markets" className={styles.marketsPanel} hidden={!marketsOpen}>
                            <div className={styles.panelHeading}>
                                <span>Trading markets</span>
                                <Link href="/#markets" onClick={closeAll}>Explore markets <span aria-hidden="true">↗</span></Link>
                            </div>
                            <ul className={styles.marketList}>
                                {MARKETS_ITEMS.map(({ title, href, desc, icon }) => (
                                    <li key={href}>
                                        <Link href={href} aria-current={isCurrent(href) ? 'page' : undefined} onClick={closeAll}>
                                            <span className={styles.marketIcon} aria-hidden="true">{icon}</span>
                                            <span>
                                                <strong>{title}</strong>
                                                <small>{desc}</small>
                                            </span>
                                            <span className={styles.marketArrow} aria-hidden="true">↗</span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {navItems.map(({ href, label }) => (
                        <Link
                            key={href}
                            href={href}
                            className={styles.navItem}
                            aria-current={isCurrent(href) ? 'page' : undefined}
                            onClick={closeAll}
                        >
                            {label}
                        </Link>
                    ))}

                    <Button href={portalUrl} external unstyled className={`${styles.account} ${styles.mobileAccount}`} onClick={closeAll}>
                        Open live account <span aria-hidden="true">↗</span>
                    </Button>
                </nav>

                <div className={styles.actions}>
                    <Button href={portalUrl} external unstyled className={styles.login} onClick={closeAll}>Login</Button>
                    <Button href={portalUrl} external unstyled className={`${styles.account} ${styles.desktopAccount}`} onClick={closeAll}>
                        Open live account <span aria-hidden="true">↗</span>
                    </Button>
                    <Button
                        unstyled
                        className={styles.menuToggle}
                        ref={mobileTrigger}
                        aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
                        aria-expanded={mobileOpen}
                        aria-controls="site-navigation"
                        onClick={toggleMobile}
                    >
                        <span aria-hidden="true" />
                        <span aria-hidden="true" />
                    </Button>
                </div>
            </div>
        </header>
    );
}