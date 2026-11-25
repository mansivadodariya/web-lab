'use client';

import { motion } from 'framer-motion';
import styles from './threePillars.module.scss';

const SharingImg = '/assets/images/introducingBroker/Sharing.png';
const InstantImg = '/assets/images/introducingBroker/Instant.png';
const MachineImg = '/assets/images/introducingBroker/machine.png';

const PILLARS_DATA = [
    {
        title: <>15$ <sub>Per Lot</sub> <br /> Rebate Sharing</>,
        desc: 'Earn up to 80% of the commission FIFO Markets generates from your referred clients’ trading activity, across all account types.',
        image: SharingImg,
        alt: 'FIFO Markets 80% Rebate Sharing 3D Conveyor',
    },
    {
        title: <>Instant IB Account <br /> Generation</>,
        desc: 'Your IB account and unique referral link are generated immediately upon approval no waiting period to start referring.',
        image: InstantImg,
        alt: 'FIFO Markets Instant IB Account 3D Trading Platform',
    },
    {
        title: <>Instant <br /> Withdrawal</>,
        desc: 'Withdraw your rebate earnings the moment they’re credited, with no minimum holding period and no lock-in.',
        image: MachineImg,
        alt: 'FIFO Markets Instant Withdrawal 3D Golden Safe Vault',
    },
];

export default function ThreePillars() {
    return (
        <section className={styles.threePillars}>
            <div className="container-xl">
                {/* Section Title */}
                <div className={styles.title}>
                    <motion.span
                        className={styles.eyebrow}
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        Core Advantages
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.65 }}
                    >
                        Three pillars
                    </motion.h2>
                </div>

                {/* 3 Interactive Cards Grid */}
                <div className={styles.grid}>
                    {PILLARS_DATA.map((item, index) => (
                        <motion.div
                            key={index}
                            className={styles.item}
                            initial={{ opacity: 0, y: 35 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.65, delay: index * 0.15 }}
                        >
                            <div className={styles.content}>
                                <h3>{item.title}</h3>
                                <p>{item.desc}</p>
                            </div>
                            <div className={styles.img}>
                                <img src={item.image} alt={item.alt} />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
