'use client';

import React, { useEffect, useRef } from 'react';
import classNames from 'classnames';
import styles from './glassEdge.module.scss';

/**
 * The thick edge of a sheet of glass: two fine lines with light caught at the corners.
 * Put it first inside any rounded, `position: relative` box; it follows the box's radius.
 *   --glass-band  width of the edge (default 7px)
 *   --glass-rim   colour of the light along it, as "r, g, b"
 *   thin          a slim edge with no corner glints, for small panels
 */
export default function GlassEdge({ thin, className }) {
    const ref = useRef(null);

    // The highlights sit exactly on the corners, wherever the box's shape puts them
    useEffect(() => {
        const edge = ref.current;
        const box = edge?.parentElement;
        if (!box || typeof ResizeObserver === 'undefined') return undefined;

        const place = () => {
            const angle = (Math.atan2(box.offsetWidth, box.offsetHeight) * 180) / Math.PI;
            edge.style.setProperty('--tr', `${angle}deg`);
            edge.style.setProperty('--br', `${180 - angle}deg`);
            edge.style.setProperty('--bl', `${180 + angle}deg`);
            edge.style.setProperty('--tl', `${360 - angle}deg`);
        };

        const observer = new ResizeObserver(place);
        observer.observe(box);
        place();
        return () => observer.disconnect();
    }, []);

    return (
        <span ref={ref} className={classNames(styles.edge, thin && styles.thin, className)} aria-hidden="true">
            <span className={styles.shade} />
            <span className={styles.outerLine} />
            <span className={styles.innerLine} />
            {!thin && (
                <>
                    <span className={styles.glintStart}><span /></span>
                    <span className={styles.glintEnd}><span /></span>
                </>
            )}
        </span>
    );
}
