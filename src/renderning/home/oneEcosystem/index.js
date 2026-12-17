import Image from 'next/image';
import Link from 'next/link';
import { Arrow, SectionHeading } from '../ui';
import styles from '../home.module.scss';
import Reveal from '../reveal';

export default function OneEcosystem() {
    return (
        <section className={styles.section} aria-labelledby="ecosystem-title">
            <div className={styles.wrap}>
                <SectionHeading id="ecosystem-title" label="THE FIFO ECOSYSTEM" title="Beyond the trading screen.">
                    Follow market perspectives, connect with the community or explore becoming a FIFO Markets partner.
                </SectionHeading>
                <Reveal className={styles.ecosystemGrid} delay={0.08}>
                    <Link className={styles.editorialCard} href="/blog">
                        <Image src="/assets/images/oneEcosystem/alphine-chain.jpg" alt="" fill sizes="(max-width: 760px) 95vw, 690px" />
                        <div>
                            <h3>Market insights</h3>
                            <p>Read the FIFO Markets blog.</p>
                        </div>
                        <span className={styles.roundArrow}><Arrow diagonal /></span>
                    </Link>
                    <div className={styles.ecosystemLinks}>
                        <Link href="/telegram-group">
                            <div><h3>Trader community</h3><p>Find the FIFO Markets Telegram group.</p></div>
                            <span className={styles.roundArrow}><Arrow diagonal /></span>
                        </Link>
                        <Link href="/introducing-broker">
                            <div><h3>Introducing Broker program</h3><p>Explore the partnership and how to apply.</p></div>
                            <span className={styles.roundArrow}><Arrow diagonal /></span>
                        </Link>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
