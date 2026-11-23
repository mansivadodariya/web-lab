'use client';

import React, { useRef, useEffect } from 'react';
import Link from 'next/link';
import { motion, useMotionValue, useTransform, animate, useReducedMotion } from 'framer-motion';
import styles from './marketOverview.module.scss';

const ForexImage = '/assets/images/forex.png';
const Commodities = '/assets/images/Commodities.png';
const Indices = '/assets/images/Indices.png';
const Stocks = '/assets/images/Stocks.png';
const Crypto = '/assets/images/Crypto.png';
const ETFs = '/assets/images/ETFs.png';

const MARKETS = [
    {
        id: 'forex',
        title: 'FOREX',
        description: 'Access major, minor, and selected exotic currency pairs with deep liquidity and competitive spreads.',
        image: ForexImage,
        href: '/forex',
    },
    {
        id: 'indices',
        title: 'Indices',
        description: 'Trade leading global indices representing major economies, with broader market exposure.',
        image: Indices,
        href: '/indices',
    },
    {
        id: 'commodities',
        title: 'Commodities',
        description: 'Speculate on key commodities, enabling portfolio diversification and inflation-hedging strategies.',
        image: Commodities,
        href: '/commodities',
    },
    {
        id: 'stocks',
        title: 'Stocks',
        description: 'Trade shares of well-known global companies, gaining exposure to equity markets across sectors.',
        image: Stocks,
        href: '/stock',
    },

    {
        id: 'etfs',
        title: 'ETFs',
        description: 'Gain diversified exposure through Exchange-Traded Funds, combining multiple assets.',
        image: ETFs,
        href: '/stock',
    },
];

const titleVariants = {
    hidden: { opacity: 0, y: 35, rotateX: 20 },
    visible: {
        opacity: 1,
        y: 0,
        rotateX: 0,
        transition: {
            duration: 0.8,
            ease: [0.16, 1, 0.3, 1],
        },
    },
};

const subtitleVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.8,
            delay: 0.15,
            ease: [0.16, 1, 0.3, 1],
        },
    },
};

export default function MarketOverview() {
    const xPercent = useMotionValue(0);
    const x = useTransform(xPercent, (value) => `${value}%`);
    const controlsRef = useRef(null);
    const shouldReduceMotion = useReducedMotion();

    useEffect(() => {
        if (shouldReduceMotion) return;

        // With 4 identical groups rendered in series, animating from 0% to -25%
        // shifts exactly 1 group width. When it loops back to 0%, the visual
        // transition is completely seamless with zero gap or stutter.
        const controls = animate(xPercent, [0, -25], {
            ease: 'linear',
            duration: 28,
            repeat: Infinity,
            repeatType: 'loop',
            repeatDelay: 0,
        });

        controlsRef.current = controls;

        return () => {
            controls.stop();
        };
    }, [xPercent, shouldReduceMotion]);

    const handlePause = () => {
        controlsRef.current?.pause();
    };

    const handleResume = () => {
        controlsRef.current?.play();
    };

    return (
        <section className={styles.marketOverview}>
            <div className={styles.titleContainer}>
                <motion.div
                    className={styles.title}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                >
                    <motion.h2 variants={titleVariants}>
                        Markets <span> Overview </span>
                    </motion.h2>
                    <motion.p variants={subtitleVariants}>
                        Explore global financial markets from a single trading platform. Trade Forex, ETFs, Stocks, Commodities, and Indices with
                        fast execution, deep liquidity, and real-time market access
                    </motion.p>
                </motion.div>
            </div>

            <div
                className={styles.marqueeContainer}
                onMouseEnter={handlePause}
                onMouseLeave={handleResume}
                onTouchStart={handlePause}
                onTouchEnd={handleResume}
            >
                <motion.div
                    className={styles.marqueeTrack}
                    style={{ x }}
                >
                    {[0, 1, 2, 3].map((groupIndex) => (
                        <div
                            key={groupIndex}
                            className={styles.marqueeGroup}
                            aria-hidden={groupIndex > 0 ? 'true' : undefined}
                        >
                            {MARKETS.map((item) => (
                                <Link
                                    key={`${groupIndex}-${item.id}`}
                                    href={item.href}
                                    className={styles.cardLink}
                                    tabIndex={groupIndex > 0 ? -1 : 0}
                                    aria-hidden={groupIndex > 0 ? 'true' : undefined}
                                >
                                    <motion.div
                                        className={styles.card}
                                        whileHover={{
                                            y: -8,
                                            scale: 1.02,
                                            transition: { duration: 0.25, ease: 'easeOut' },
                                        }}
                                    >
                                        <div className={styles.cardImageWrapper}>
                                            <img src={item.image} alt={item.title} />
                                            <div className={styles.cardOverlay} />
                                        </div>
                                        <div className={styles.content}>
                                            <div className={styles.spacing}>
                                                <h3>{item.title}</h3>
                                                <p>{item.description}</p>
                                            </div>
                                        </div>
                                    </motion.div>
                                </Link>
                            ))}
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
