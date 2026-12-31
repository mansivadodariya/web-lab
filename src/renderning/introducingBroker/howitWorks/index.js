'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import styles from './howitWorks.module.scss';
import SectionTitle from '../sectionTitle';

const STEPS_DATA = [
    {
        number: '01',
        title: 'Apply',
        desc: 'Submit your IB application through the partner portal. Approval is typically instant for verified applicants.',
    },
    {
        number: '02',
        title: 'Share Your Link',
        desc: 'Your unique referral link and IB dashboard are generated immediately.',
    },
    {
        number: '03',
        title: 'Clients Trade',
        desc: 'Every trade your referred clients place generates commission.',
    },
    {
        number: '04',
        title: 'Earn & Withdraw',
        desc: 'Your rebate share is calculated in real time and available for instant withdrawal.',
    },
];

function Steps({ from }) {
    return (
        <div className={styles.steps}>
            {STEPS_DATA.slice(from, from + 2).map((step, idx) => (
                <motion.div
                    key={step.number}
                    className={styles.step}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: (from + idx) * 0.12 }}
                >
                    <h3>{step.number}</h3>
                    <h4>{step.title}</h4>
                    <p>{step.desc}</p>
                </motion.div>
            ))}
        </div>
    );
}

export default function HowItWorks() {
    return (
        <section className={styles.howitWorks} data-nav-tone="dark">
            <div className="container-md">
                <SectionTitle
                    eyebrow="Simple 4-Step Flow"
                    title="How it works"
                    text="Turn your network into rewards. Share, refer, and earn as your network trades."
                />

                <div className={styles.grid}>
                    <Steps from={0} />

                    <motion.div
                        className={styles.podium}
                        initial={{ opacity: 0, scale: 0.92, y: 30 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <motion.div
                            animate={{ y: [0, -12, 0] }}
                            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                        >
                            <Image
                                src="/assets/images/introducingBroker/rewards.webp"
                                alt="FIFO Markets Multi-tier Rewards & Rebates 3D"
                                width={962}
                                height={906}
                                sizes="(max-width: 1024px) 560px, 600px"
                            />
                        </motion.div>
                    </motion.div>

                    <Steps from={2} />
                </div>
            </div>
        </section>
    );
}
