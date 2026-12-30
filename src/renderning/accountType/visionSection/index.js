'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import styles from './visionSection.module.scss';
import Button from '@/components/button';

const rise = (delay = 0, y = 28) => ({
    initial: { opacity: 0, y },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] },
});

const open = (path) => () => window.open(`https://app.fifomarkets.com/${path}`, '_blank');

export default function VisionSection() {
    return (
        <section className={styles.visionSection} data-nav-tone="light">
            <div className="container-md">
                <motion.h2 {...rise()}>
                    Your vision. <br />
                    Our execution.
                </motion.h2>
                <motion.p {...rise(0.1)}>
                    Your vision sets the course. We handle the rest with precision and care.
                </motion.p>
                <motion.div className={styles.btnAlignment} {...rise(0.18)}>
                    <Button text="Open Live account" onClick={open('register')} />
                    <Button text="Register Now" className={styles.outline} onClick={open('login')} />
                </motion.div>

                {/* Pillars standing on the footer */}
                <motion.div className={styles.pillars} aria-hidden="true" {...rise(0.1, 90)}>
                    <Image
                        src="/assets/images/accountTypes/pillars-close.webp"
                        alt=""
                        width={1800}
                        height={760}
                        sizes="(max-width: 768px) 150vw, 1180px"
                    />
                </motion.div>
            </div>
        </section>
    );
}
