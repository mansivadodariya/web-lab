'use client';

import React, { useEffect, useRef } from 'react';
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

// The logo drawn in small triangles that the pointer scatters, with one line below it
export default function LogoShowcase() {
    const canvasRef = useRef(null);
    const copyRef = useRef(null);

    useEffect(() => {
        const logo = createLogoParticles({
            canvas: canvasRef.current,
            above: copyRef.current,
            src: LOGO.src,
            parts: LOGO.parts,
            reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
        });
        return () => logo.destroy();
    }, []);

    return (
        <section className={styles.logoShowcase} data-nav-tone="dark" aria-labelledby="logo-showcase-title">
            <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
            <div ref={copyRef} className={styles.copy}>
                <h2 id="logo-showcase-title" className={styles.title}>
                    One broker. <span>Every major market.</span>
                </h2>
            </div>
        </section>
    );
}
