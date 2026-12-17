import { ButtonLink, SectionHeading } from '../ui';
import styles from '../home.module.scss';
import Reveal from '../reveal';

const platforms = [
    { name: 'Windows', icon: '▦', description: 'The desktop workspace for charting, order management and Expert Advisors.', action: 'Download for Windows', href: 'https://download.terminal.free/cdn/web/fifo.markets.ltd/mt5/fifomarkets5setup.exe' },
    { name: 'iOS', icon: '▯', description: 'Follow markets and manage positions from your iPhone or iPad.', action: 'Get MT5 for iOS', href: 'https://download.terminal.free/cdn/mobile/mt5/ios?server=FIFOMarkets-Server' },
    { name: 'Android', icon: '▣', description: 'Access charts, quotes and orders from your Android phone or tablet.', action: 'Get MT5 for Android', href: 'https://download.terminal.free/cdn/mobile/mt5/android?server=FIFOMarkets-Server' },
];

export default function TerminalSection() {
    return (
        <section className={styles.section} id="terminals" aria-labelledby="terminals-title">
            <div className={styles.wrap}>
                <SectionHeading id="terminals-title" label="METATRADER 5" title="Trade from your device.">
                    Download MetaTrader 5 for desktop or mobile and connect to the FIFO Markets server.
                </SectionHeading>
                <div className={styles.featureGrid}>
                    {platforms.map(({ name, icon, description, action, href }, index) => (
                        <Reveal as="article" className={`${styles.feature} ${styles.download}`} key={name} delay={index * 0.07}>
                            <span className={styles.featureIcon} aria-hidden="true">{icon}</span>
                            <h3>{name}</h3>
                            <p>{description}</p>
                            <ButtonLink href={href} variant="textLink" external>{action}</ButtonLink>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
