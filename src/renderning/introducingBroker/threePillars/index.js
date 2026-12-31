'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import styles from './threePillars.module.scss';
import SectionTitle from '../sectionTitle';

const PILLARS_DATA = [
    {
        title: <>15$ <sub>Per Lot</sub> <br /> Rebate Sharing</>,
        desc: 'Earn up to 80% of the commission FIFO Markets generates from your referred clients’ trading activity, across all account types.',
        image: { src: '/assets/images/introducingBroker/Sharing.webp', width: 437, height: 376 },
        alt: 'FIFO Markets 80% Rebate Sharing 3D Conveyor',
        softBase: true, // the artwork is cut off at its lower edge
    },
    {
        title: <>Instant IB Account <br /> Generation</>,
        desc: 'Your IB account and unique referral link are generated immediately upon approval no waiting period to start referring.',
        image: { src: '/assets/images/introducingBroker/Instant.webp', width: 420, height: 374 },
        alt: 'FIFO Markets Instant IB Account 3D Trading Platform',
    },
    {
        title: <>Instant <br /> Withdrawal</>,
        desc: 'Withdraw your rebate earnings the moment they’re credited, with no minimum holding period and no lock-in.',
        image: { src: '/assets/images/introducingBroker/machine.webp', width: 452, height: 421 },
        alt: 'FIFO Markets Instant Withdrawal 3D Golden Safe Vault',
    },
];

export default function ThreePillars() {
    return (
        <section className={styles.threePillars} data-nav-tone="dark">
            <div className="container-md">
                <SectionTitle eyebrow="Core Advantages" title="Three pillars" />

                <div className={styles.grid}>
                    {PILLARS_DATA.map((item, index) => (
                        <motion.div
                            key={item.alt}
                            className={`${styles.item} ${item.softBase ? styles.softBase : ''}`}
                            initial={{ opacity: 0, y: 35 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.65, delay: index * 0.15 }}
                        >
                            <div className={styles.content}>
                                <h3>{item.title}</h3>
                                <p>{item.desc}</p>
                            </div>
                            <div className={styles.object}>
                                <Image {...item.image} alt={item.alt} />
                            </div>
                            <Image {...item.image} alt="" aria-hidden="true" className={styles.reflection} />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
