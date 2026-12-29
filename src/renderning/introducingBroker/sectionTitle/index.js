'use client';

import { motion } from 'framer-motion';
import styles from './sectionTitle.module.scss';

const reveal = (y, delay = 0) => ({
    initial: { opacity: 0, y },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6, delay },
});

// Eyebrow, heading and optional intro shared by the partner page sections.
export default function SectionTitle({ eyebrow, title, text, align = 'center' }) {
    return (
        <div className={`${styles.sectionTitle} ${align === 'left' ? styles.left : ''}`}>
            <motion.span className={styles.eyebrow} {...reveal(15)}>
                {eyebrow}
            </motion.span>
            <motion.h2 {...reveal(25, 0.05)}>{title}</motion.h2>
            {text && <motion.p {...reveal(20, 0.1)}>{text}</motion.p>}
        </div>
    );
}
