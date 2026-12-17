'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import styles from './forexBanner.module.scss';

const restingArtwork = { x: 0, y: 0, scale: 1.025 };
const drift = { x: [0, -16, 0], y: [0, 10, 0], scale: [1.025, 1.075, 1.025] };
const restingOrbit = { rotateX: 58, rotateY: -15, rotateZ: 0 };
const orbit = { rotateX: [58, 48, 58], rotateY: [-15, 14, -15], rotateZ: [0, 360] };
const orbitLoop = {
    default: { duration: 19, ease: 'easeInOut', repeat: Infinity },
    rotateZ: { duration: 26, ease: 'linear', repeat: Infinity },
};

export default function HeroBackdrop() {
    const backdrop = useRef(null);
    const inView = useInView(backdrop);
    const reduceMotion = useReducedMotion();
    const playing = inView && !reduceMotion;

    return (
        <div ref={backdrop} className={styles.backdrop} aria-hidden="true">
            <motion.div
                className={styles.artwork}
                initial={restingArtwork}
                animate={playing ? drift : restingArtwork}
                transition={playing ? { duration: 15, ease: 'easeInOut', repeat: Infinity } : { duration: 0 }}
            >
                <Image
                    src="/assets/images/forex-hero-3d.webp"
                    alt=""
                    fill
                    preload
                    sizes="100vw"
                />
            </motion.div>
            <motion.div
                className={styles.orbit}
                initial={restingOrbit}
                animate={playing ? orbit : restingOrbit}
                transition={playing ? orbitLoop : { duration: 0 }}
            >
                <span className={styles.ring} />
                <span className={styles.ring} />
                <span className={styles.orbitLight} />
            </motion.div>
            <div className={styles.scrim} />
        </div>
    );
}
