'use client';

import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import styles from '../home.module.scss';

const restingGlow = { x: '0%', y: '0%', scale: 1, opacity: 0.65 };
const movingGlow = {
    x: ['0%', '23%', '-14%', '0%'],
    y: ['0%', '-12%', '15%', '0%'],
    scale: [1, 1.16, 0.95, 1],
    opacity: [0.65, 0.95, 0.75, 0.65],
};

export default function HeroAmbience() {
    const backdrop = useRef(null);
    const inView = useInView(backdrop);
    const reduceMotion = useReducedMotion();
    const active = inView && !reduceMotion;

    return (
        <div ref={backdrop} className={styles.heroAmbience} aria-hidden="true">
            <motion.div
                className={styles.heroGlow}
                initial={restingGlow}
                animate={active ? movingGlow : restingGlow}
                transition={active
                    ? { duration: 16, repeat: Infinity, ease: 'easeInOut' }
                    : { duration: 0 }}
            />
        </div>
    );
}
