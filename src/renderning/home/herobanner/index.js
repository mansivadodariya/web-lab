import Link from 'next/link';
import { Arrow, ButtonLink, portalUrl } from '../ui';
import MarketPreview from './marketPreview';
import styles from '../home.module.scss';
import Reveal from '../reveal';
import HeroAmbience from './heroAmbience';

export default function HeroBanner() {
    return (
        <section className={styles.hero} aria-labelledby="home-title">
            <HeroAmbience />
            <div className={`${styles.wrap} ${styles.heroFrame}`}>
                <div className={styles.heroGrid}>
                    <div className={styles.heroCopy}>
                        <Reveal onLoad>
                            <p className={styles.eyebrow}>FIFO MARKETS / MULTI-ASSET TRADING</p>
                        </Reveal>
                        <Reveal delay={0.08} onLoad>
                            <h1 id="home-title">Global markets.<br /><span>One account.</span></h1>
                        </Reveal>
                        <Reveal delay={0.16} onLoad>
                            <p className={styles.lede}>
                                Explore global markets, choose your account and trade on MetaTrader 5.
                            </p>
                        </Reveal>
                        <Reveal className={styles.actions} delay={0.24} onLoad>
                            <ButtonLink href={portalUrl} external>Get started</ButtonLink>
                            <ButtonLink href="#markets" variant="secondary">Explore markets</ButtonLink>
                        </Reveal>
                    </div>
                    <Reveal delay={0.18} onLoad>
                        <MarketPreview />
                    </Reveal>
                </div>
                <nav className={styles.heroNav} aria-label="Trading shortcuts">
                    <Reveal delay={0.25} onLoad><Link href="#markets"><span>Markets</span><Arrow diagonal /></Link></Reveal>
                    <Reveal delay={0.30} onLoad><Link href="/account-type"><span>Account types</span><Arrow diagonal /></Link></Reveal>
                    <Reveal delay={0.35} onLoad><Link href="#terminals"><span>MetaTrader 5</span><Arrow diagonal /></Link></Reveal>
                </nav>
            </div>
        </section>
    );
}
