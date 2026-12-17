import Image from 'next/image';
import Link from 'next/link';
import Button from '../button';
import styles from './footer.module.scss';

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
        name: 'X',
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

const quickLinks = [
    { label: 'Markets', href: '/#markets' },
    { label: 'Account types', href: '/account-type' },
    { label: 'Partners', href: '/introducing-broker' },
    { label: 'Blog', href: '/blog' },
    { label: 'Company', href: '/company' },
    { label: 'Contact', href: '/contact' },
];

const legalLinks = [
    { label: 'Privacy policy', href: '/assets/pdf/FIFO-Privacy_Policy.pdf', external: true },
    { label: 'Terms & conditions', href: '/assets/pdf/FIFO-Client_Agreement_T&C.pdf', external: true },
    { label: 'Risk disclosure', href: '/assets/pdf/FIFO-Risk_Disclaimer.pdf', external: true },
    { label: 'Funding policy', href: '/assets/pdf/FIFO-Complaint_Policy.pdf', external: true },
    { label: 'AML/KYC policy', href: '/aml-kyc-policy' },
    { label: 'Restricted countries', href: '/restricted-countries' },
];

function FooterLinks({ label, links }) {
    return (
        <nav aria-label={label} className={styles.linkGroup}>
            <h2>{label}</h2>
            <ul>
                {links.map(({ label: text, href, external }) => (
                    <li key={href}>
                        {external ? (
                            <a href={href} target="_blank" rel="noopener noreferrer">{text}</a>
                        ) : (
                            <Link href={href}>{text}</Link>
                        )}
                    </li>
                ))}
            </ul>
        </nav>
    );
}

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <section className={styles.support} aria-labelledby="footer-support-title">
                    <div>
                        <h2 id="footer-support-title">Need a hand with your account?</h2>
                        <address className={styles.contactLinks}>
                            <a href="mailto:support@fifomarkets.com">support@fifomarkets.com</a>
                            <a href="tel:+447735831152">+44 7735 831152</a>
                        </address>
                    </div>
                    <Button href="/contact" unstyled className={styles.supportButton}>
                        Contact support <span aria-hidden="true">↗</span>
                    </Button>
                </section>

                <div className={styles.directory}>
                    <div className={styles.brand}>
                        <Link href="/" aria-label="FIFO Markets home" className={styles.logo}>
                            <Image src="/assets/logo/logo-white.png" width={768} height={135} alt="" />
                        </Link>
                        <p>Explore forex, indices, commodities, precious metals and stocks with FIFO Markets.</p>
                        <div className={styles.socials}>
                            {SOCIAL_LINKS.map(({ name, href, icon }) => (
                                <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={name}>
                                    <span aria-hidden="true">{icon}</span>
                                </a>
                            ))}
                        </div>
                    </div>

                    <FooterLinks label="Explore" links={quickLinks} />
                    <FooterLinks label="Legal" links={legalLinks} />

                    <section className={styles.insights} aria-labelledby="footer-insights-title">
                        <h2 id="footer-insights-title">Market insights</h2>
                        <p>Explore trading guides and market perspectives on the FIFO Markets blog.</p>
                        <Button href="/blog" unstyled className={styles.insightsLink}>
                            Read the blog <span aria-hidden="true">↗</span>
                        </Button>
                    </section>
                </div>

                <div className={styles.legal}>
                    <div className={styles.riskWarning}>
                        <h2>Risk Warning</h2>
                        <p>
                            CFDs are complex instruments and come with a high risk of losing money rapidly due to leverage. Ensure you understand the risks before trading.
                        </p>
                    </div>
                    <div className={styles.legalBlock}>
                        <h2>Company Registration</h2>
                        <p>
                            FIFO Markets Limited is incorporated under the laws of Saint Lucia as an International Business Company (IBC) 2026-00477.
                        </p>
                    </div>
                    <div className={styles.legalBlock}>
                        <h2>Registered Address</h2>
                        <p>
                            Unit 1, La Place Creole Building, Rodney Village, Rodney Bay, Gros-Islet, Saint Lucia
                        </p>
                    </div>
                    <div className={styles.legalBlock}>
                        <h2>Risk Statement</h2>
                        <p>
                            An investment in derivatives may mean investors may lose an amount even greater than their original investment. Anyone wishing to invest in any of the products mentioned in www.fifomarkets.com should seek their own financial or professional advice. Trading of securities, forex, stock market, commodities, options and futures may not be suitable for everyone and involves the risk of losing part or all of your money. Trading in the financial markets has large potential rewards, but also large potential risk. You must be aware of the risks and be willing to accept them in order to invest in the markets. Don&apos;t invest and trade with money which you can&apos;t afford to lose. Forex Trading are not allowed in some countries, before investing your money, make sure whether your country is allowing this or not.
                        </p>
                        <p>
                            You are strongly advised to obtain independent financial, legal and tax advice before proceeding with any currency or spot metals trade. Nothing in this site should be read or construed as constituting advice on the part of FIFO Markets Limited or any of its affiliates, directors, officers or employees.
                        </p>
                    </div>
                    <div className={styles.legalBlock}>
                        <h2>Restricted Regions</h2>
                        <p>
                            FIFO Markets Limited does not provide services for citizens/residents of the United States, UAE, Cuba, Iraq, Myanmar, North Korea, Sudan. The services of FIFO Markets Limited are not intended for distribution to, or use by, any person in any country or jurisdiction where such distribution or use would be contrary to local law or regulation.
                        </p>
                        <p>
                            Information on this site is not directed at residents in any country or jurisdiction where such distribution or use would be contrary to local law or regulation.
                        </p>
                    </div>
                </div>

                <div className={styles.bottom}>
                    <p>© 2026 FIFO Markets. All rights reserved.</p>
                    <Link href="/risk-disclosure">Read the full risk disclosure <span aria-hidden="true">↗</span></Link>
                </div>
            </div>
        </footer>
    );
}
