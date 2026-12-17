import Image from 'next/image';
import { ButtonLink, portalUrl } from '../ui';
import styles from '../home.module.scss';
import Reveal from '../reveal';

export default function PoweredTrading() {
    return (
        <section className={styles.portal} aria-labelledby="portal-title">
            <div className={`${styles.wrap} ${styles.portalGrid}`}>
                <Reveal>
                    <p className={styles.eyebrow}>CLIENT PORTAL</p>
                    <h2 id="portal-title">Your account at a glance.</h2>
                    <p className={styles.lede}>
                        Manage your profile, review account activity and find funding options from the FIFO Markets client portal.
                    </p>
                    <ButtonLink href={portalUrl} external>Visit client portal</ButtonLink>
                </Reveal>
                <Reveal className={styles.portalArt} delay={0.12}>
                    <Image
                        src="/assets/images/laptop.png"
                        alt="FIFO Markets client portal dashboard displayed on a laptop"
                        fill
                        sizes="(max-width: 760px) 92vw, (max-width: 1260px) 51vw, 640px"
                    />
                </Reveal>
            </div>
        </section>
    );
}
