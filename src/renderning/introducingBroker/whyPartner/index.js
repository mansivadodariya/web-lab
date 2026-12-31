'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import styles from './whyPartner.module.scss';
import SectionTitle from '../sectionTitle';

const WHY_PARTNER_DATA = [
    {
        name: 'dashboard',
        title: 'Real-time tracking dashboard clicks, registrations, funded accounts, and earnings, all in one view',
        image: { src: '/assets/images/introducingBroker/dashboard.png', width: 2644, height: 1616, sizes: '620px' },
        alt: 'FIFO Markets Real-Time IB Analytics Dashboard',
    },
    {
        name: 'dedicated',
        title: 'Dedicated partnerships support',
        image: { src: '/assets/images/introducingBroker/Dedicated.webp', width: 457, height: 447 },
        alt: 'FIFO Markets Dedicated IB Account Manager & Security Shield',
    },
    {
        name: 'materials',
        title: 'Marketing materials and banners provided',
        image: { src: '/assets/images/introducingBroker/materials.webp', width: 641, height: 339 },
        alt: 'FIFO Markets High-Conversion Marketing Banners & 3D Materials',
    },
    {
        name: 'referred',
        title: 'No cap on referred clients or on total earnings',
        image: { src: '/assets/images/introducingBroker/referred.webp', width: 430, height: 341 },
        alt: 'FIFO Markets Unlimited Referrals & Earnings 3D Coins',
    },
];

export default function WhyPartner() {
    return (
        <section className={styles.whyPartner} data-nav-tone="dark">
            <div className="container-md">
                <SectionTitle
                    eyebrow="Brokerage Superiority"
                    title={<>Why partner with <br /> FIFO Markets</>}
                />

                <div className={styles.grid}>
                    {WHY_PARTNER_DATA.map((item, idx) => (
                        <motion.div
                            key={item.name}
                            className={`${styles.item} ${styles[item.name]}`}
                            initial={{ opacity: 0, y: 35 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.65, delay: idx * 0.12 }}
                        >
                            <h3>{item.title}</h3>
                            <Image {...item.image} alt={item.alt} />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
