'use client';

import React from 'react';
import { motion } from 'framer-motion';
import styles from './howitWorks.module.scss';

const RewardsImg = '/assets/images/introducingBroker/rewards.png';

const STEPS_DATA = [
    {
        number: '01',
        title: 'Apply',
        desc: 'Submit your IB application through the partner portal. Approval is typically instant for verified applicants.',
        icon: (
            <svg width="44" height="44" viewBox="0 0 60 60" fill="none">
                <path d="M6.25 30C6.25 18.8041 6.25 13.2062 9.72811 9.72811C13.2062 6.25 18.8041 6.25 30 6.25C41.1959 6.25 46.7938 6.25 50.2719 9.72811C53.75 13.2062 53.75 18.8041 53.75 30C53.75 41.1959 53.75 46.7938 50.2719 50.2719C46.7938 53.75 41.1959 53.75 30 53.75C18.8041 53.75 13.2062 53.75 9.72811 50.2719C6.25 46.7938 6.25 41.1959 6.25 30Z" stroke="#0B1638" strokeWidth="1.6" />
                <path opacity="0.25" d="M45 45L25 45" stroke="#0B1638" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                <path opacity="0.25" d="M45 35L37.5 35M30 35H25" stroke="#0B1638" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        ),
    },
    {
        number: '02',
        title: 'Share Your Link',
        desc: 'Your unique referral link and IB dashboard are generated immediately.',
        icon: (
            <svg width="44" height="44" viewBox="0 0 60 60" fill="none">
                <path opacity="0.25" d="M23.75 36.25L36.25 23.75" stroke="#0B1638" strokeWidth="1.6" strokeLinecap="round" />
                <path d="M42.1157 36.5239L48.6396 30C53.7868 24.8528 53.7868 16.5076 48.6396 11.3604C43.4924 6.2132 35.1472 6.2132 30 11.3604L23.4761 17.8843M36.5239 42.1157L30 48.6396C24.8528 53.7868 16.5076 53.7868 11.3604 48.6396C6.2132 43.4924 6.2132 35.1472 11.3604 30L17.8843 23.4761" stroke="#0B1638" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
        ),
    },
    {
        number: '03',
        title: 'Clients Trade',
        desc: 'Every trade your referred clients place generates commission.',
        icon: (
            <svg width="44" height="44" viewBox="0 0 60 60" fill="none">
                <path opacity="0.25" d="M6.25 20C6.25 12.9289 6.25 9.3934 8.4467 7.1967C10.6434 5 14.1789 5 21.25 5L38.75 5C45.8211 5 49.3566 5 51.5533 7.1967C53.75 9.3934 53.75 12.9289 53.75 20V27.5C53.75 34.5711 53.75 38.1066 51.5533 40.3033C49.3566 42.5 45.8211 42.5 38.75 42.5H21.25C14.1789 42.5 10.6434 42.5 8.4467 40.3033C6.25 38.1066 6.25 34.5711 6.25 27.5L6.25 20Z" stroke="#0B1638" strokeWidth="1.6" />
                <path d="M20 24.3117L21.7414 22.0254C23.938 19.1414 27.8228 19.3712 29.7646 22.5001C31.6411 25.5237 35.3568 25.8594 37.6005 23.2082L40 20.3729" stroke="#0B1638" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M30 42.5L30 55M22 55L38 55" stroke="#0B1638" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        ),
    },
    {
        number: '04',
        title: 'Earn & Withdraw',
        desc: 'Your rebate share is calculated in real time and available for instant withdrawal.',
        icon: (
            <svg width="44" height="44" viewBox="0 0 60 60" fill="none">
                <rect x="6" y="14" width="48" height="34" rx="8" stroke="#0B1638" strokeWidth="1.6" />
                <path opacity="0.25" d="M6 24H54" stroke="#0B1638" strokeWidth="1.6" />
                <circle cx="42" cy="34" r="4" fill="#0B1638" />
                <path d="M14 34H26" stroke="#0B1638" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
        ),
    },
];

export default function HowItWorks() {
    return (
        <section className={styles.howitWorks}>
            <div className="container-xl">
                <div className={styles.grid}>
                    {/* Left Column: Title and 4 Step Cards */}
                    <div className={styles.leftCol}>
                        <div className={styles.title}>
                            <motion.span
                                className={styles.eyebrow}
                                initial={{ opacity: 0, y: 15 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5 }}
                            >
                                Simple 4-Step Flow
                            </motion.span>
                            <motion.h2
                                initial={{ opacity: 0, y: 25 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.65 }}
                            >
                                How it works
                            </motion.h2>
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.65, delay: 0.1 }}
                            >
                                Turn your network into rewards. Share, refer, and earn as your network trades.
                            </motion.p>
                        </div>

                        {/* 4-Step Subgrid */}
                        <div className={styles.subgrid}>
                            {STEPS_DATA.map((step, idx) => (
                                <motion.div
                                    key={step.number}
                                    className={styles.subgridItem}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6, delay: idx * 0.12 }}
                                >
                                    <div className={styles.header}>
                                        <h3>{step.number}</h3>
                                        {step.icon}
                                    </div>
                                    <h4>{step.title}</h4>
                                    <p>{step.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Right Column: 3D Rewards Podium Graphic */}
                    <div className={styles.rightCol}>
                        <div className={styles.visualBackdrop} />
                        <motion.div
                            className={styles.imgWrapper}
                            initial={{ opacity: 0, scale: 0.92, y: 30 }}
                            whileInView={{ opacity: 1, scale: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <motion.img
                                src={RewardsImg}
                                alt="FIFO Markets Multi-tier Rewards & Rebates 3D"
                                animate={{
                                    y: [0, -12, 0],
                                }}
                                transition={{
                                    duration: 5.5,
                                    repeat: Infinity,
                                    ease: 'easeInOut',
                                }}
                            />
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
