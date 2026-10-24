'use client';

import React from 'react';
import { motion } from 'framer-motion';
import styles from './whyPartner.module.scss';

const DashboardImg = '/assets/images/introducingBroker/dashboard.png';
const MaterialsImg = '/assets/images/introducingBroker/materials.png';
const ReferredImg = '/assets/images/introducingBroker/referred.png';
const DedicatedImg = '/assets/images/introducingBroker/Dedicated.png';

const WHY_PARTNER_DATA = [
    {
        title: 'Real-time tracking dashboard clicks, registrations, funded accounts, and earnings, all in one view',
        image: DashboardImg,
        alt: 'FIFO Markets Real-Time IB Analytics Dashboard',
    },
    {
        title: 'Marketing materials and banners provided',
        image: MaterialsImg,
        alt: 'FIFO Markets High-Conversion Marketing Banners & 3D Materials',
    },
    {
        title: 'No cap on referred clients or on total earnings',
        image: ReferredImg,
        alt: 'FIFO Markets Unlimited Referrals & Earnings 3D Coins',
    },
    {
        title: 'Dedicated partnerships support',
        image: DedicatedImg,
        alt: 'FIFO Markets Dedicated IB Account Manager & Security Shield',
    },
];

function OrbitIcon() {
    return (
        <svg viewBox="0 0 70 70" fill="none">
            <path
                opacity="0.25"
                d="M63.0734 24.7918C64.9828 18.1814 64.4468 12.4431 61.0013 8.99761C53.712 1.70835 36.1611 7.44097 21.8003 21.8018C20.2662 23.3359 18.8305 24.9064 17.4987 26.497M52.4987 43.5034C51.1669 45.0939 49.7312 46.6644 48.1971 48.1985C33.8363 62.5594 16.2854 68.292 8.99615 61.0027C5.29956 57.3061 4.95192 50.9705 7.38019 43.7502"
                stroke="#0B1638"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M37.1875 26.25L31.5127 32.9595C30.8199 33.8577 30.4736 34.3068 30.6882 34.6534C30.9027 35 31.5271 35 32.776 35H37.224C38.4729 35 39.0973 35 39.3118 35.3466C39.5264 35.6932 39.1801 36.1423 38.4873 37.0405L32.776 43.75"
                stroke="#5B8DEF"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                opacity="0.25"
                d="M27.7096 53.4916C25.7051 51.8889 23.7254 50.121 21.8029 48.1985C7.4421 33.8377 1.70948 16.2869 8.99875 8.99761C12.6953 5.30102 19.031 4.95338 26.2513 7.38166M42.293 62.095C50.1134 65.0784 57.0603 64.9462 61.0039 61.0027C68.2931 53.7134 62.5605 36.1626 48.1997 21.8018C46.2772 19.8793 44.2975 18.1114 42.293 16.5087"
                stroke="#0B1638"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

export default function WhyPartner() {
    return (
        <section className={styles.whyPartner}>
            <div className="container-xl">
                {/* Title */}
                <div className={styles.title}>
                    <motion.span
                        className={styles.eyebrow}
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        Brokerage Superiority
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.65 }}
                    >
                        Why partner with <br />
                        FIFO Markets
                    </motion.h2>
                </div>

                {/* 2x2 Feature Grid */}
                <div className={styles.grid}>
                    {WHY_PARTNER_DATA.map((item, idx) => (
                        <motion.div
                            key={idx}
                            className={styles.item}
                            initial={{ opacity: 0, y: 35 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.65, delay: idx * 0.12 }}
                        >
                            <div className={styles.contentWrapper}>
                                <div className={styles.iconCenter}>
                                    <OrbitIcon />
                                </div>
                                <p>{item.title}</p>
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
