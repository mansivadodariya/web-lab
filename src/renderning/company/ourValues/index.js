'use client';

import React from 'react';
import { motion } from 'framer-motion';
import styles from './ourValues.module.scss';

const VALUES_DATA = [
    {
        title: 'Precision',
        desc: 'Every published number is a commitment, not a marketing range',
        image: '/assets/images/company/Precision.png',
        tag: 'Absolute Accuracy',
    },
    {
        title: 'Security',
        desc: 'Segregated funds and strong account security as a baseline, not a premium feature',
        image: '/assets/images/company/Security.png',
        tag: 'Tier-1 Protection',
    },
    {
        title: 'Transparency',
        desc: 'No condition buried in fine print',
        image: '/assets/images/company/Transparency.png',
        tag: 'Zero Hidden Fees',
    },
    {
        title: 'Longevity',
        desc: 'We’d rather keep traders for years than chase quick sign-ups',
        image: '/assets/images/company/Longevity.png',
        tag: 'Sustainable Partnerships',
    },
];

const cardVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: (index) => ({
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
            duration: 0.75,
            delay: (index % 2) * 0.15,
            ease: [0.16, 1, 0.3, 1],
        },
    }),
};

export default function OurValues() {
    return (
        <section className={styles.ourValues}>
            <div className="container-xl">
                <div className={styles.titleWrap}>
                    <motion.div
                        className={styles.badge}
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <span>Foundational Pillars</span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                        Our Values
                    </motion.h2>
                </div>

                <div className={styles.grid}>
                    {VALUES_DATA.map((item, index) => (
                        <motion.div
                            key={item.title}
                            className={styles.cardBox}
                            custom={index}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.2 }}
                            variants={cardVariants}
                            whileHover={{
                                y: -6,
                                transition: { duration: 0.25 },
                            }}
                        >
                            <div className={styles.textWrap}>
                                <div className={styles.tag}>{item.tag}</div>
                                <h3>{item.title}</h3>
                                <p>{item.desc}</p>
                            </div>

                            <div className={styles.imgWrap}>
                                <motion.img
                                    src={item.image}
                                    alt={`${item.title} 3D Vector`}
                                    whileHover={{ scale: 1.04 }}
                                    transition={{ duration: 0.3 }}
                                />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
