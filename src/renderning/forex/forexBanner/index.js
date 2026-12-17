import Button from '@/components/button';
import Reveal from '@/renderning/home/reveal';
import { portalUrl } from '@/renderning/home/ui';
import HeroBackdrop from './heroBackdrop';
import styles from './forexBanner.module.scss';

const stats = [
    { value: '0.0 pips', label: 'Raw spreads' },
    { value: '1:500', label: 'Max leverage' },
    { value: '< 15 ms', label: 'Execution speed' },
];

export default function ForexBanner() {
    return (
        <section className={styles.hero} aria-labelledby="forex-title">
            <HeroBackdrop />
            <div className={styles.frame}>
                <div className={styles.copy}>
                    <Reveal onLoad>
                        <p className={styles.eyebrow}>FIFO Markets / Forex</p>
                        <h1 id="forex-title">Trade the world’s <span>currencies.</span></h1>
                    </Reveal>
                    <Reveal delay={0.09} onLoad>
                        <p className={styles.description}>
                            Explore major, minor and exotic currency pairs and compare pricing before you trade.
                        </p>
                    </Reveal>
                    <Reveal className={styles.actions} delay={0.17} onLoad>
                        <Button href={portalUrl} external unstyled className={styles.primary}>
                            Start trading <span aria-hidden="true">↗</span>
                        </Button>
                        <Button href="#pricing" unstyled className={styles.secondary}>
                            View instruments <span aria-hidden="true">↓</span>
                        </Button>
                    </Reveal>
                </div>

                <Reveal delay={0.23} onLoad>
                    <dl className={styles.stats}>
                        {stats.map(({ label, value }) => (
                            <div key={label}>
                                <dt>{label}</dt>
                                <dd>{value}</dd>
                            </div>
                        ))}
                    </dl>
                </Reveal>
            </div>
        </section>
    );
}
