'use client';

import React from 'react';
import { motion } from 'framer-motion';
import styles from './visionSection.module.scss';
import Button from '@/components/button';

const ExecutionGraphic = '/assets/images/forex.png';

export default function VisionSection() {
    return (
        <section className={styles.visionSection}>
            <div className={styles.container}>
                {/* Title */}
                <motion.h2
                    initial={{ opacity: 0, y: 35, filter: 'blur(8px)' }}
                    whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                >
                    Your vision. <br />
                    <span className={styles.highlight}>Our execution.</span>
                </motion.h2>

                {/* Subtitle */}
                <motion.p
                    initial={{ opacity: 0, y: 25, filter: 'blur(4px)' }}
                    whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.15 }}
                >
                    Your vision sets the course. We handle the rest with precision and care.
                </motion.p>

                {/* Buttons */}
                <motion.div
                    className={styles.btnAlignment}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.25 }}
                >
                    <a href='https://client.fifomarkets.com/login' target='_blank'>
                        <Button text="Open Live account" />
                    </a>
                    <a href='https://client.fifomarkets.com/login' target='_blank'>
                        <Button text="Register Now" dark />
                    </a>
                </motion.div>

            </div>
        </section>
    );
}
