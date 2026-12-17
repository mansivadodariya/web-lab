import { ButtonLink, SectionHeading } from '../ui';
import styles from '../home.module.scss';
import Reveal from '../reveal';

const benefits = [
    { icon: '≈', title: 'Compare trading costs', description: 'Review spreads, commissions and account requirements before deciding how you want to trade.', href: '/account-type', action: 'Compare accounts' },
    { icon: '↗', title: 'Use familiar trading tools', description: 'Analyze price movements, set orders and manage positions in MetaTrader 5.', href: '#terminals', action: 'Explore MT5' },
    { icon: '◎', title: 'Find help when you need it', description: 'Contact the FIFO Markets team for help with your account, platform setup or questions about getting started.', href: '/contact', action: 'Contact support' },
];

export default function WhyFifoMarkets() {
    return (
        <section className={`${styles.section} ${styles.tint}`} aria-labelledby="why-title">
            <div className={styles.wrap}>
                <SectionHeading id="why-title" label="WHY FIFO MARKETS" title="Set up around your strategy." />
                <div className={styles.featureGrid}>
                    {benefits.map(({ icon, title, description, href, action }, index) => (
                        <Reveal as="article" className={styles.feature} key={title} delay={index * 0.07}>
                            <span className={styles.featureIcon} aria-hidden="true">{icon}</span>
                            <h3>{title}</h3>
                            <p>{description}</p>
                            <ButtonLink href={href} variant="textLink">{action}</ButtonLink>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
