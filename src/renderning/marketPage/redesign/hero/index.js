'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import styles from './hero.module.scss';
import Button from '@/components/button';
import { openApp } from '../motion';

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
};

export default function Hero({ data, image, alt }) {
    const { badge, title, highlight, description, stats, floatingCards } = data;

    return (
        <section className={styles.hero} data-nav-tone="dark">
            <motion.div
                className={styles.scene}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
            >
                <Image src={image} alt={alt} fill quality={90} sizes="(max-width: 1024px) 160vw, 100vw" loading="eager" fetchPriority="high" />
            </motion.div>

            <div className={`container-md ${styles.inner}`}>
                <motion.div
                    className={styles.content}
                    initial="hidden"
                    animate="visible"
                    variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
                >
                    <motion.div className={styles.eyebrow} variants={fadeUp}>{badge}</motion.div>
                    <motion.h1 variants={fadeUp}>
                        {title} <br />
                        {highlight}
                    </motion.h1>
                    <motion.p variants={fadeUp}>{description}</motion.p>
                    <motion.div className={styles.buttons} variants={fadeUp}>
                        <Button text="Start Trading" onClick={openApp('register')} />
                        <Button text="Login" white onClick={openApp('login')} />
                    </motion.div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
                >
                    <ul className={styles.facts}>
                        {floatingCards.map((card) => (
                            <li key={card.title || card.text}>
                                {card.title} <b>{card.value || card.text}</b> <em>{card.change || card.badge}</em>
                            </li>
                        ))}
                    </ul>
                    <dl className={styles.stats}>
                        {stats.map((stat) => (
                            <div key={stat.label}>
                                <dt>{stat.label}</dt>
                                <dd>{stat.value}{stat.unit && <span>{stat.unit}</span>}</dd>
                            </div>
                        ))}
                    </dl>
                </motion.div>
            </div>
        </section>
    );
}
