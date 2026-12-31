'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import styles from './marketHeroBanner.module.scss';
import Button from '@/components/button';

const fadeUpVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
};

const imageEntranceVariants = {
    hidden: { opacity: 0, scale: 0.88, y: 30 },
    visible: {
        opacity: 1,
        scale: 1,
        y: 0,
        transition: { duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] },
    },
};

export default function MarketHeroBanner({
    badge,
    title,
    highlight,
    description,
    image3d,
    imageAlt,
    stats = [],
    floatingCards = [],
}) {
    const cardTopLeft = floatingCards.find((c) => c.position === 'topLeft') || floatingCards[0];
    const cardBottomRight = floatingCards.find((c) => c.position === 'bottomRight') || floatingCards[1];
    const cardBottomLeft = floatingCards.find((c) => c.position === 'bottomLeft') || floatingCards[2];

    return (
        <section className={styles.marketHeroSection}>
            {/* Ambient Background Glows */}
            <div className={styles.glowCenter} />
            <div className={styles.glowRight} />

            <div className={styles.contentAlignment}>
                {/* Left Text Content */}
                <motion.div
                    className={styles.textContent}
                    initial="hidden"
                    animate="visible"
                    variants={{
                        visible: {
                            transition: {
                                staggerChildren: 0.12,
                            },
                        },
                    }}
                >
                    {/* Live Badge */}
                    <motion.div className={styles.badge} variants={fadeUpVariants}>
                        <span className={styles.badgeDot} />
                        <span>{badge}</span>
                    </motion.div>

                    {/* Headline */}
                    <motion.h1 variants={fadeUpVariants}>
                        {title} <br />
                        <span className={styles.highlight}>{highlight}</span>
                    </motion.h1>

                    {/* Subtext */}
                    <motion.p variants={fadeUpVariants}>
                        {description}
                    </motion.p>

                    {/* Action Buttons */}
                    <motion.div className={styles.buttonAlignment} variants={fadeUpVariants}>
                        <a href='https://app.fifomarkets.com/register' target='_blank'>

                            <Button text="Start Trading" />
                        </a>
                        <a href='https://app.fifomarkets.com/login' target='_blank'>
                            <Button text="Login" white />
                        </a>
                    </motion.div>

                    {/* Live Stats Row */}
                    {stats && stats.length > 0 && (
                        <motion.div className={styles.statsRow} variants={fadeUpVariants}>
                            {stats.map((stat, idx) => (
                                <React.Fragment key={stat.label}>
                                    <div className={styles.statItem}>
                                        <div className={styles.statValue}>
                                            {stat.value}
                                            {stat.unit && <span className={styles.statUnit}>{stat.unit}</span>}
                                        </div>
                                        <span className={styles.statLabel}>{stat.label}</span>
                                    </div>
                                    {idx < stats.length - 1 && <div className={styles.statDivider} />}
                                </React.Fragment>
                            ))}
                        </motion.div>
                    )}
                </motion.div>

                {/* Right 3D Visual with Framer Motion Infinite Float */}
                <motion.div
                    className={styles.imgCol}
                    variants={imageEntranceVariants}
                    initial="hidden"
                    animate="visible"
                >
                    {/* Radial Ambient Backdrop Glow */}
                    <div className={styles.ambientBackdrop} />

                    {/* Floating 3D Main Image with Framer Motion Infinite Physics */}
                    <motion.div
                        className={styles.imgWrapper}
                        animate={{
                            y: [0, -18, 0],
                            rotate: [0, 1.2, -1.2, 0],
                        }}
                        transition={{
                            duration: 6,
                            repeat: Infinity,
                            ease: 'easeInOut',
                        }}
                    >
                        {/* every market render is 1024 x 1024 */}
                        <Image
                            src={image3d}
                            alt={imageAlt || title}
                            className={styles.asset3dImg}
                            width={1024}
                            height={1024}
                            sizes="(max-width: 640px) 90vw, 600px"
                            loading="eager"
                            fetchPriority="high"
                        />
                    </motion.div>

                    {/* Card 1: Top Left Live Badge */}
                    {cardTopLeft && (
                        <motion.div
                            className={`${styles.floatingCard} ${styles.cardTopLeft}`}
                            animate={{
                                y: [0, -14, 0],
                                x: [0, 5, 0],
                                rotate: [-1, 1.5, -1],
                            }}
                            transition={{
                                duration: 5.2,
                                repeat: Infinity,
                                ease: 'easeInOut',
                            }}
                        >
                            <div className={styles.flagIcon}>{cardTopLeft.icon}</div>
                            <div className={styles.cardContent}>
                                <span className={styles.cardTitle}>{cardTopLeft.title}</span>
                                <div className={styles.cardValue}>
                                    {cardTopLeft.value}
                                    {cardTopLeft.change && (
                                        <span className={styles.up}>{cardTopLeft.change}</span>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {/* Card 2: Bottom Right Execution Badge */}
                    {cardBottomRight && (
                        <motion.div
                            className={`${styles.floatingCard} ${styles.cardBottomRight}`}
                            animate={{
                                y: [0, 15, 0],
                                x: [0, -6, 0],
                                rotate: [1, -1.5, 1],
                            }}
                            transition={{
                                duration: 6.2,
                                repeat: Infinity,
                                ease: 'easeInOut',
                                delay: 0.3,
                            }}
                        >
                            <div className={styles.speedIcon}>{cardBottomRight.icon}</div>
                            <div className={styles.cardContent}>
                                <span className={styles.cardTitle}>{cardBottomRight.title}</span>
                                <div className={styles.cardValue}>
                                    {cardBottomRight.value}
                                    {cardBottomRight.badge && (
                                        <span className={styles.liveTag}>{cardBottomRight.badge}</span>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {/* Card 3: Bottom Left Active Badge */}
                    {cardBottomLeft && (
                        <motion.div
                            className={`${styles.floatingCard} ${styles.cardBottomLeft}`}
                            animate={{
                                y: [0, -10, 0],
                                scale: [1, 1.03, 1],
                            }}
                            transition={{
                                duration: 4.8,
                                repeat: Infinity,
                                ease: 'easeInOut',
                                delay: 0.6,
                            }}
                        >
                            {cardBottomLeft.pulse && <span className={styles.livePulse} />}
                            <span className={styles.activityText}>{cardBottomLeft.text}</span>
                        </motion.div>
                    )}
                </motion.div>
            </div>
        </section>
    );
}
