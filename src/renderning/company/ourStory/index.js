'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import styles from './ourStory.module.scss';

const ease = [0.16, 1, 0.3, 1];

const textVariants = {
    hidden: { opacity: 0, y: 28, filter: 'blur(6px)' },
    visible: (custom) => ({
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        transition: { duration: 0.85, delay: custom * 0.14, ease },
    }),
};

export default function OurStory() {
    const sceneRef = useRef(null);
    const [scene, setScene] = useState('loading'); // loading | ready | failed

    // Load the 3D city only when the section is getting close.
    useEffect(() => {
        const host = sceneRef.current;
        const abort = new AbortController();
        let unmount;
        const io = new IntersectionObserver(
            async (entries) => {
                if (!entries.some((entry) => entry.isIntersecting)) return;
                io.disconnect();
                try {
                    const { mountStoryCity } = await import('./storyCity');
                    if (abort.signal.aborted) return;
                    const stop = await mountStoryCity(host, {
                        signal: abort.signal,
                        onReady: () => setScene('ready'),
                    });
                    if (abort.signal.aborted) stop();
                    else unmount = stop;
                } catch {
                    if (!abort.signal.aborted) setScene('failed');
                }
            },
            { rootMargin: '600px 0px' }
        );
        io.observe(host);
        return () => {
            abort.abort();
            io.disconnect();
            unmount?.();
        };
    }, []);

    return (
        <section className={styles.ourStory} data-nav-tone="dark">
            {/* Real-time 3D city; the still image is only used when WebGL is unavailable */}
            {scene === 'failed' && <div className={styles.bgImage} aria-hidden="true" />}
            <div
                ref={sceneRef}
                className={`${styles.scene} ${scene === 'ready' ? styles.sceneReady : ''}`}
                aria-hidden="true"
            />
            <div className={styles.bgShade} aria-hidden="true" />

            <div className="container-xl">
                <div className={styles.layout}>
                    <motion.div
                        className={styles.card}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{ duration: 0.9, ease }}
                    >
                        <motion.div className={styles.storyBadge} custom={0} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={textVariants}>
                            <i />
                            <span>Origin &amp; Mission</span>
                        </motion.div>

                        <motion.h2 custom={1} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={textVariants}>
                            Our story
                        </motion.h2>

                        <motion.p className={styles.leadParagraph} custom={2} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={textVariants}>
                            FIFO Markets (<span className={styles.jp}>夢</span>) is Japanese for dream &mdash; not the kind you wake from, but the kind you work toward.
                            We named this brokerage after that idea because every trader who opens an account here is turning a view on the market into a position, and our job is to make that happen with as little friction, cost, and uncertainty as possible.
                        </motion.p>

                        <motion.p className={styles.secondaryParagraph} custom={3} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={textVariants}>
                            That’s why we publish our spreads and commissions in full rather than advertising a best-case number,
                            hold client funds separately from company capital, and build support and account management for traders who plan to stay &mdash; not just sign up.
                        </motion.p>

                        <motion.p className={styles.tertiaryParagraph} custom={4} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={textVariants}>
                            We’re a multi-asset broker offering forex, metals, indices, crypto CFDs, commodities, and stock CFDs through MT5, WebTrader, and our mobile app, serving traders across multiple countries.
                        </motion.p>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
