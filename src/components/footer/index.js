'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import styles from './footer.module.scss';

const Logo = '/assets/logo/logo-white.png';

const SOCIAL_LINKS = [
    {
        name: 'Telegram',
        href: 'https://t.me',
        icon: (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
        ),
    },
    {
        name: 'YouTube',
        href: 'https://youtube.com',
        icon: (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
                <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="currentColor" />
            </svg>
        ),
    },
    {
        name: 'Facebook',
        href: 'https://facebook.com',
        icon: (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
        ),
    },
    {
        name: 'Twitter',
        href: 'https://x.com',
        icon: (
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
        ),
    },
    {
        name: 'Instagram',
        href: 'https://instagram.com',
        icon: (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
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
    { label: 'Terms of Service', href: '/terms-of-service' },
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Telegram Group', href: '/telegram-group' },
    { label: 'Refund Policy', href: '/refund-policy' },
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
                            FIFO Markets – Delivering advanced trading solutions across Forex, Commodities, Indices, and Digital Assets, supported by secure infrastructure and transparent trading conditions.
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
                                <span className={styles.infoLabel}>Registered Address:</span>
                                <span className={styles.infoValue}>[Insert Registered Address],<br />[City, Country]</span>
                            </div>
                            <div className={styles.infoBlock}>
                                <span className={styles.infoLabel}>Physical Address:</span>
                                <span className={styles.infoValue}>[Insert Office Address],<br />[City, Country]</span>
                            </div>
                            <div className={styles.infoBlock}>
                                <span className={styles.infoLabel}>Registration Number:</span>
                                <span className={styles.infoValue}>[Insert Registration Number]</span>
                            </div>
                            <div className={styles.infoBlock}>
                                <span className={styles.infoLabel}>Email:</span>
                                <a href="mailto:support@fifomarkets.com" className={styles.infoLink}>support@fifomarkets.com</a>
                            </div>
                            <div className={styles.infoBlock}>
                                <span className={styles.infoLabel}>Phone:</span>
                                <span className={styles.infoValue}>[Insert Contact Number]</span>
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
                            <h4 className={styles.colTitle}>Support</h4>
                            <span className={styles.accentBar} />
                        </div>
                        <ul className={styles.linkList}>
                            {SUPPORT_LINKS.map((link) => (
                                <li key={link.label}>
                                    <Link href={link.href} className={styles.linkItem}>
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 5: Subscribe */}
                    <div className={styles.subscribeCol}>
                        <h4 className={styles.colTitle}>Subscribe to Newsletter</h4>
                        <p className={styles.subscribeDesc}>
                            Get Monthly insights from founders around the globe. No spam promise.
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
                                    I agree to the <Link href="/privacy-policy" style={{ color: '#3b82f6', textDecoration: 'underline' }}>Privacy Policy</Link>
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
                        <span className={styles.legalHeading}>Legal Notice:</span>
                        <p className={styles.legalText}>
                            FIFO Markets is incorporated under the laws of [Jurisdiction] with the registration number listed above. Company details and legal documentation are available upon request.
                        </p>
                    </div>

                    <div className={styles.legalBlock}>
                        <span className={styles.legalHeading}>Risk Warning:</span>
                        <p className={styles.legalText}>
                            Trading Forex, CFDs, and other leveraged financial instruments involves a high level of risk and may not be suitable for all investors. You may lose more than your initial investment. Before engaging in trading activities, ensure you fully understand the risks involved and consider your financial situation and risk tolerance.
                        </p>
                    </div>

                    <div className={styles.legalBlock}>
                        <span className={styles.legalHeading}>Legal Disclaimer:</span>
                        <p className={styles.legalText}>
                            The information provided on this website is for general informational purposes only and does not constitute financial, investment, or legal advice. FIFO Markets does not guarantee the accuracy, completeness, or timeliness of the information provided and shall not be held liable for any losses arising from reliance on this content. Please review our Terms &amp; Conditions and Risk Disclosure before using our services.
                        </p>
                    </div>

                    <div className={styles.legalBlock}>
                        <span className={styles.legalHeading}>Restricted Jurisdictions:</span>
                        <p className={styles.legalText}>
                            FIFO Markets does not offer services to residents or citizens of certain jurisdictions due to local laws and regulatory restrictions. These may include, but are not limited to, the United States, sanctioned countries, and other restricted regions. Users are responsible for ensuring compliance with local regulations before opening an account.
                        </p>
                    </div>
                </div>
            </div>

            {/* ── Bottom Banner (Copyright Bar) ──────────────────── */}
            <div className={styles.bottomBar}>
                <p>&copy; {new Date().getFullYear()} FIFO Markets. All rights reserved.</p>
            </div>
        </footer>
    );
}
