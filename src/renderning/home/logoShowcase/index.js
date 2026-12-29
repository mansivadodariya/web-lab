'use client';

import React, { useEffect, useRef } from 'react';
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion';
import { createLogoParticles } from './logoParticles';
import styles from './logoShowcase.module.scss';

// The logo stacked: the F mark on the left, as tall as two rows, "FIFO" above "MARKETS" beside it.
// crop is where each piece is in the image (pixels); x, y, w, h where it goes in the stacked layout.
const MARK = { x: 9, y: 11, w: 82, h: 115 };
const FIFO = { x: 107, y: 25, w: 272, h: 87 };
const MARKETS = { x: 399, y: 42, w: 361, h: 45 };
const ROW_GAP = 14;
const COLUMN_GAP = 20;
const HEIGHT = FIFO.h + ROW_GAP + (MARKETS.h * FIFO.w) / MARKETS.w; // MARKETS as wide as FIFO
const MARK_W = (MARK.w * HEIGHT) / MARK.h;

const LOGO = {
    src: '/assets/logo/blue-logo.png',
    parts: [
        { crop: MARK, x: 0, y: 0, w: MARK_W, h: HEIGHT },
        { crop: FIFO, x: MARK_W + COLUMN_GAP, y: 0, w: FIFO.w, h: FIFO.h },
        { crop: MARKETS, x: MARK_W + COLUMN_GAP, y: FIFO.h + ROW_GAP, w: FIFO.w, h: HEIGHT - FIFO.h - ROW_GAP },
    ],
};

// The logo drawn in small triangles that the pointer scatters. As the section comes up the whole
// screen fades to black, then the logo holds the full screen for a while before the next section.
export default function LogoShowcase() {
    const trackRef = useRef(null);
    const canvasRef = useRef(null);
    const curtainRef = useRef(null);

    useEffect(() => {
        const logo = createLogoParticles({
            canvas: canvasRef.current,
            src: LOGO.src,
            parts: LOGO.parts,
            reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
        });
        return () => logo.destroy();
    }, []);

    // While the section rises into view, a black curtain covers the section above it,
    // so no half-white screen is ever left showing
    const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start end', 'start start'] });
    const curtain = useTransform(scrollYProgress, [0, 0.35], [0, 1]);
    useMotionValueEvent(scrollYProgress, 'change', (p) => {
        // only while rising: once the section fills the screen the curtain must not cover what follows
        if (curtainRef.current) curtainRef.current.style.visibility = p > 0 && p < 1 ? 'visible' : 'hidden';
    });

    return (
        <section ref={trackRef} className={styles.logoShowcase} data-nav-tone="dark" aria-labelledby="logo-showcase-title">
            <motion.div ref={curtainRef} className={styles.curtain} style={{ opacity: curtain }} data-nav-tone="dark" aria-hidden="true" />
            <h2 id="logo-showcase-title" className={styles.srOnly}>
                FIFO Markets
            </h2>
            <div className={styles.pin}>
                <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
            </div>
        </section>
    );
}
