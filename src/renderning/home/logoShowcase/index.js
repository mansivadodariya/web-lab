'use client';

import React, { useEffect, useRef } from 'react';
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

// Phones: the mark beside FIFO, and MARKETS across the full width below, so its thin letters are larger
const MARK_H = FIFO.h;
const MARK_NARROW_W = (MARK.w * MARK_H) / MARK.h;
const NARROW_W = MARK_NARROW_W + COLUMN_GAP + FIFO.w;
const NARROW_PARTS = [
    { crop: MARK, x: 0, y: 0, w: MARK_NARROW_W, h: MARK_H },
    { crop: FIFO, x: MARK_NARROW_W + COLUMN_GAP, y: 0, w: FIFO.w, h: FIFO.h },
    { crop: MARKETS, x: 0, y: FIFO.h + ROW_GAP + 6, w: NARROW_W, h: (MARKETS.h * NARROW_W) / MARKETS.w },
];

const LOGO = {
    src: '/assets/logo/blue-logo.png',
    parts: [
        { crop: MARK, x: 0, y: 0, w: MARK_W, h: HEIGHT },
        { crop: FIFO, x: MARK_W + COLUMN_GAP, y: 0, w: FIFO.w, h: FIFO.h },
        { crop: MARKETS, x: MARK_W + COLUMN_GAP, y: FIFO.h + ROW_GAP, w: FIFO.w, h: HEIGHT - FIFO.h - ROW_GAP },
    ],
};

// Built from small solid pyramids; browsers without WebGL2 get the flat triangles instead
async function createLogo(options) {
    const { createLogoPyramids } = await import('./logoPyramids');
    const logo = createLogoPyramids(options);
    if (logo) return logo;
    const { createLogoParticles } = await import('./logoParticles');
    return createLogoParticles(options);
}

// The logo in small pyramids that the pointer scatters, standing over a glossy floor, with one line below it
export default function LogoShowcase() {
    const canvasRef = useRef(null);
    const copyRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        let logo = null;
        let gone = false;
        // only once the visitor is a screen away, so it never competes with the hero for the graphics chip
        const near = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            near.disconnect();
            createLogo({
                canvas,
                above: copyRef.current,
                src: LOGO.src,
                parts: window.matchMedia('(max-width: 640px)').matches ? NARROW_PARTS : LOGO.parts,
                reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
            })
                .then((made) => {
                    if (gone) made.destroy();
                    else logo = made;
                })
                .catch((error) => console.warn(error));
        }, { rootMargin: '100% 0px' });
        near.observe(canvas);
        return () => {
            gone = true;
            near.disconnect();
            logo?.destroy();
        };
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
