'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import styles from './footer.module.scss';

const Logo = '/assets/logo/logo-white.png';

const SOCIAL_LINKS = [


    {
        name: 'Facebook',
        href: 'https://www.facebook.com/fifomarkets',
        icon: (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
        ),
    },
    {
        name: 'Twitter',
        href: 'https://x.com/fifomarkets',
        icon: (
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
        ),
    },
    {
        name: 'Instagram',
        href: 'https://www.instagram.com/fifomarkets/',
        icon: (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
        ),
    },
    {
        name: 'YouTube',
        href: 'https://www.youtube.com/@Fifomarkets',
        icon: (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
                <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="currentColor" />
            </svg>
        ),
    },

];

const QUICK_LINKS = [
    { label: 'Markets', href: '/forex' },
    { label: 'Account Types', href: '/account-type' },
    { label: 'Partners', href: '/introducing-broker' },
    { label: 'Blog', href: '/blog' },
    { label: 'Company', href: '/company' },
    { label: 'Contact Us', href: '/contact' },
];

const SUPPORT_LINKS = [
    { label: 'Risk Disclosure', href: '/risk-disclosure' },
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Client Agreement', href: '/client-agreement' },
    { label: 'AML/KYC Policy', href: '/kyc-policy' },
    { label: 'Restricted Countries', href: '/restricted-countries' },
];

export default function Footer() {
    const [email, setEmail] = useState('');
    const [agree, setAgree] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!email) return;
        // submit action
    };

    return (
        <footer className={styles.footer}>
            <div className={styles.footerContainer}>
                {/* ── Top Grid Section ───────────────────────────── */}
                <div className={styles.topGrid}>
                    {/* Column 1: Brand & Socials */}
                    <div className={styles.brandCol}>
                        <div className={styles.logoWrap}>
                            <img src={Logo} alt="FIFO Markets" className={styles.logo} />
                        </div>
                        <p className={styles.brandDesc}>
                            A premium global forex and CFD broker. Trade
                            1,000+ instruments across forex, indices, commodities, metals, energy, stocks.
                        </p>
                        <div className={styles.socialIcons}>
                            {SOCIAL_LINKS.map((item) => (
                                <a
                                    key={item.name}
                                    href={item.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={item.name}
                                    className={styles.socialBtn}
                                >
                                    {item.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Column 2: Company Information */}
                    <div className={styles.col}>
                        <h4 className={styles.colTitle}>Company Information</h4>
                        <div className={styles.companyInfo}>
                            <div className={styles.infoBlock}>
                                <span className={styles.infoLabel}>Legal Entity:</span>
                                <span className={styles.infoValue}>FIFO Markets Limited</span>
                            </div>
                            <div className={styles.infoBlock}>
                                <span className={styles.infoLabel}>Phone:</span>
                                <a href='tel:+447735831152' className={styles.infoValue}>
                                    +447735831152</a>
                            </div>
                            <div className={styles.infoBlock}>
                                <span className={styles.infoLabel}>Email:</span>
                                <a href="mailto:support@fifomarkets.com" className={styles.infoLink}>support@fifomarkets.com</a>
                            </div>

                        </div>
                    </div>

                    {/* Column 3: Quick Links */}
                    <div className={styles.col}>
                        <div className={styles.titleWrap}>
                            <h4 className={styles.colTitle}>Quick Links</h4>
                            <span className={styles.accentBar} />
                        </div>
                        <ul className={styles.linkList}>
                            {QUICK_LINKS.map((link) => (
                                <li key={link.label}>
                                    <Link href={link.href} className={styles.linkItem}>
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 4: Support */}
                    <div className={styles.col}>
                        <div className={styles.titleWrap}>
                            <h4 className={styles.colTitle}>Legal</h4>
                            <span className={styles.accentBar} />
                        </div>
                        <ul className={styles.linkList}>
                            <li className={styles.linkItem}><a className={styles.linkItem} href="/assets/pdf/FIFO-Privacy_Policy.pdf" target="_blank" rel="noopener noreferrer">Privacy Policy</a></li>
                            <li className={styles.linkItem}><a className={styles.linkItem} href="/assets/pdf/FIFO-Client_Agreement_T&C.pdf" target="_blank" rel="noopener noreferrer">Terms & Conditions</a></li>
                            <li className={styles.linkItem}><a className={styles.linkItem} href="/assets/pdf/FIFO-Risk_Disclaimer.pdf" target="_blank" rel="noopener noreferrer">Risk Disclosure</a></li>
                            <li className={styles.linkItem}><a className={styles.linkItem} href="/assets/pdf/FIFO-Complaint_Policy.pdf" target="_blank" rel="noopener noreferrer">Funding Policy</a></li>
                        </ul>
                    </div>

                    {/* Column 5: Subscribe */}
                    <div className={styles.subscribeCol}>
                        <h4 className={styles.colTitle}>Subscribe to Newsletter</h4>
                        <p className={styles.subscribeDesc}>
                            Get market insights and platform updates,
                            monthly. No spam.
                        </p>
                        <form onSubmit={handleSubmit} className={styles.subscribeForm}>
                            <div className={styles.inputWrap}>
                                <input
                                    type="email"
                                    placeholder="Enter your Email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className={styles.emailInput}
                                    required
                                />
                                <button type="submit" className={styles.submitBtn}>
                                    Submit
                                </button>
                            </div>
                            <label className={styles.checkboxLabel}>
                                <input
                                    type="checkbox"
                                    checked={agree}
                                    onChange={(e) => setAgree(e.target.checked)}
                                    className={styles.checkbox}
                                />
                                <span className={styles.checkboxCustom} />
                                <span className={styles.checkboxText}>
                                    I agree to the <a href="/assets/pdf/FIFO-Privacy_Policy.pdf" target="_blank" rel="noopener noreferrer" style={{ color: '#3b82f6', textDecoration: 'underline' }}>Privacy Policy</a>
                                </span>
                            </label>
                        </form>
                    </div>
                </div>

                {/* ── Divider ────────────────────────────────────── */}
                <div className={styles.divider} />

                {/* ── Legal & Compliance Section ──────────────────── */}
                <div className={styles.legalSection}>
                    <div className={styles.legalBlock}>
                        <span className={styles.legalHeading}>Risk Warning:</span>
                        <p className={styles.legalText}>
                            CFDs are complex instruments and come with a high risk of losing money rapidly due to leverage. Ensure you understand the risks before trading.
                        </p>
                    </div>
                    <div className={styles.legalBlock}>
                        <span className={styles.legalHeading}>Company Registration:</span>
                        <p className={styles.legalText}>
                            FIFO Markets Limited is incorporated under the laws of Saint Lucia as an International Business Company (IBC) 2026-00477.
                        </p>
                    </div>
                    <div className={styles.legalBlock}>
                        <span className={styles.legalHeading}>Registered Address:</span>
                        <p className={styles.legalText}>
                            Unit 1, La Place Creole Building, Rodney Village, Rodney Bay, Gros-Islet, Saint Lucia
                        </p>
                    </div>

                    <div className={styles.legalBlock}>
                        <span className={styles.legalHeading}>Risk Statement:</span>
                        <p className={styles.legalText}>
                            An investment in derivatives may mean investors may lose an amount even greater than their original investment. Anyone wishing to invest in any of the products mentioned in www.fifomarkets.com should seek their own financial or professional advice. Trading of securities, forex, stock market, commodities, options and futures may not be suitable for everyone and involves the risk of losing part or all of your money. Trading in the financial markets has large potential rewards, but also large potential risk. You must be aware of the risks and be willing to accept them in order to invest in the markets. Don&apos;t invest and trade with money which you can&apos;t afford to lose. Forex Trading are not allowed in some countries, before investing your money, make sure whether your country is allowing this or not.
                        </p>
                        <p className={styles.legalText}>
                            You are strongly advised to obtain independent financial, legal and tax advice before proceeding with any currency or spot metals trade. Nothing in this site should be read or construed as constituting advice on the part of FIFO Markets Limited or any of its affiliates, directors, officers or employees.
                        </p>
                    </div>

                    <div className={styles.legalBlock}>
                        <span className={styles.legalHeading}>Restricted Regions:</span>
                        <p className={styles.legalText}>
                            FIFO Markets Limited does not provide services for citizens/residents of the United States, UAE, Cuba, Iraq, Myanmar, North Korea, Sudan. The services of FIFO Markets Limited are not intended for distribution to, or use by, any person in any country or jurisdiction where such distribution or use would be contrary to local law or regulation.
                        </p>
                        <p className={styles.legalText}>
                            Information on this site is not directed at residents in any country or jurisdiction where such distribution or use would be contrary to local law or regulation.
                        </p>
                    </div>
                </div>
            </div>

            {/* ── Bottom Banner (Copyright Bar) ──────────────────── */}
            <div className={styles.bottomBar}>
                <p>© 2026 FIFO Markets. All rights reserved.</p>
            </div>
        </footer>
    );
}
