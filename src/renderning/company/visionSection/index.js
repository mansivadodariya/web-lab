'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import styles from './visionSection.module.scss';
import Button from '@/components/button';
import GlassPanel from './glassPanel';

const TRUST = ['Fast execution', 'Secure funds', '24/7 support'];

// The object shown in the glass. Pages can pass their own picture; everything else stays the same.
//   src, width, height   the picture and its real size
//   zoom                 how much bigger than the coin's box it is drawn (wide pictures need more)
const GOLD_COIN = { src: '/assets/images/company/vision-gold-coin.webp', width: 900, height: 900 };

export default function VisionSection({ image = GOLD_COIN }) {
    const isCoin = image.src === GOLD_COIN.src;
    const cardRef = useRef(null);

    return (
        <section className={styles.visionSection} data-nav-tone="dark">
            <GlassPanel cardRef={cardRef} className={styles.canvas} />
            <div className="container-xl">
                <div ref={cardRef} className={styles.card}>
                    <div className={styles.content}>
                        {/* Eyebrow */}
                        <motion.div
                            className={styles.badge}
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <span>Start Trading</span>
                        </motion.div>

                        {/* Headline */}
                        <motion.h2
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        >
                            Your vision. <br />
                            <span className={styles.highlight}>Our execution.</span>
                        </motion.h2>

                        {/* Subtitle */}
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.75, delay: 0.12 }}
                        >
                            Your vision sets the course. We handle the rest with precision and care.
                        </motion.p>

                        {/* Action Buttons */}
                        <motion.div
                            className={styles.btnAlignment}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, delay: 0.2 }}
                        >
                            <a href="https://app.fifomarkets.com/register" target="_blank" rel="noopener noreferrer" className={styles.primaryBtn}>
                                <Button text="Open Live account" />
                            </a>
                            <a href="https://app.fifomarkets.com/login" target="_blank" rel="noopener noreferrer">
                                <Button text="Register Now" white />
                            </a>
                        </motion.div>

                        <motion.ul
                            className={styles.trust}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, delay: 0.3 }}
                        >
                            {TRUST.map((item) => (
                                <li key={item}>{item}</li>
                            ))}
                        </motion.ul>
                    </div>

                    {/* The gold FIFO coin, or the page's own object, set inside the glass */}
                    <motion.div
                        className={styles.stage}
                        aria-hidden="true"
                        initial={{ opacity: 0, scale: 0.92 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                    >
                        {isCoin && <span className={styles.shadow} />}
                        <Image
                            className={`${styles.coin} ${isCoin ? '' : styles.object}`}
                            style={isCoin ? undefined : { '--zoom': image.zoom ?? 1, '--ratio': image.width / image.height }}
                            src={image.src}
                            alt=""
                            width={image.width}
                            height={image.height}
                            sizes={isCoin ? '(max-width: 568px) 320px, 480px' : '(max-width: 568px) 420px, 680px'}
                        />
                    </motion.div>

                    {/* Reflections on the front of the glass, over the coin */}
                    <span className={styles.glare} aria-hidden="true" />
                </div>
            </div>
        </section>
    );
}
