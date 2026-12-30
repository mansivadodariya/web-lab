'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import styles from './closing.module.scss';
import Button from '@/components/button';
import { openApp, rise } from '../motion';

export default function Closing({ image }) {
    return (
        <section className={styles.closing} data-nav-tone="light">
            <div className="container-md">
                <motion.h2 {...rise()}>
                    Your vision. <br />
                    Our execution.
                </motion.h2>
                <motion.p {...rise(0.1)}>Your vision sets the course. We handle the rest with precision and care.</motion.p>
                <motion.div className={styles.buttons} {...rise(0.18)}>
                    <Button text="Open Live account" onClick={openApp('register')} />
                    <Button text="Register Now" className={styles.outline} onClick={openApp('login')} />
                </motion.div>
                <motion.div className={styles.object} aria-hidden="true" {...rise(0.1, 80)}>
                    <Image src={image} alt="" width={1500} height={1000} quality={90} sizes="(max-width: 940px) 110vw, 900px" />
                </motion.div>
            </div>
        </section>
    );
}
