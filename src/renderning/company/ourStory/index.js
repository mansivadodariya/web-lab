'use client';

import React from 'react';
import { motion } from 'framer-motion';
import styles from './ourStory.module.scss';

const StoryImage = '/assets/images/company/story-vec.png';

const textVariants = {
    hidden: { opacity: 0, y: 32, filter: 'blur(6px)' },
    visible: (custom) => ({
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        transition: {
            duration: 0.85,
            delay: custom * 0.18,
            ease: [0.16, 1, 0.3, 1],
        },
    }),
};

export default function OurStory() {
    return (
        <section className={styles.ourStory}>
            {/* Ambient Lighting Accents */}
            <div className={styles.ambientGlow} />

            <div className="container-xl">
                <div className={styles.storyHeader}>
                    <motion.div
                        className={styles.storyBadge}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <span>Origin &amp; Mission</span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 32 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                        Our story
                    </motion.h2>

                    <motion.p
                        className={styles.leadParagraph}
                        custom={1}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={textVariants}
                    >
                        FIFO Markets (夢) is Japanese for dream &mdash; not the kind you wake from, but the kind you work toward.
                        We named this brokerage after that idea because every trader who opens an account here is turning a view on the market into a position, and our job is to make that happen with as little friction, cost, and uncertainty as possible.
                    </motion.p>

                    <motion.p
                        className={styles.secondaryParagraph}
                        custom={2}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={textVariants}
                    >
                        That’s why we publish our spreads and commissions in full rather than advertising a best-case number,
                        hold client funds separately from company capital, and build support and account management for traders who plan to stay &mdash; not just sign up.
                    </motion.p>

                    <motion.p
                        className={styles.tertiaryParagraph}
                        custom={3}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={textVariants}
                    >
                        We’re a multi-asset broker offering forex, metals, indices, crypto CFDs, commodities, and stock CFDs through MT5, WebTrader, and our mobile app, serving traders across multiple countries.
                    </motion.p>
                </div>

                {/* 3D Vector Isometric Illustration */}
                <motion.div
                    className={styles.imgWrap}
                    initial={{ opacity: 0, y: 50, scale: 0.96 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.95, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                >
                    <div className={styles.imgFrame}>
                        <img src={StoryImage} alt="FIFO Markets 3D Fintech Architecture Story" />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
