'use client';

import React from 'react';
import classNames from 'classnames';
import { motion } from 'framer-motion';
import styles from './sectionHeader.module.scss';

const rise = {
    hidden: { opacity: 0, y: 26 },
    visible: (order = 0) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.75, delay: order * 0.08, ease: [0.16, 1, 0.3, 1] },
    }),
};

/**
 * The one header every landing-page section uses: badge, title, subtitle, and optional extras.
 *
 * badge      text of the small pill above the title
 * icon       optional icon for the pill (a pulsing dot otherwise)
 * title      first part of the title
 * highlight  the part shown in the brand gradient
 * breakTitle put the highlight on its own line
 * subtitle   supporting paragraph
 * tone       'light' (dark text on light sections) or 'dark' (white text on dark sections)
 * align      'center' or 'left'
 * as         heading tag, h2 by default
 * id         id for the heading, for aria-labelledby
 * children   extras under the subtitle, such as a call to action
 */
export default function SectionHeader({
    badge,
    icon,
    title,
    highlight,
    breakTitle = false,
    subtitle,
    tone = 'light',
    align = 'center',
    as: Heading = 'h2',
    id,
    className,
    titleClassName,
    children,
}) {
    const MotionHeading = motion[Heading] ?? motion.h2;

    return (
        <motion.header
            className={classNames(styles.sectionHeader, styles[tone], styles[align], className)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
        >
            {badge && (
                <motion.span className={styles.badge} variants={rise}>
                    {icon ? (
                        <span className={styles.badgeIcon} aria-hidden="true">{icon}</span>
                    ) : (
                        <span className={styles.badgeDot} aria-hidden="true" />
                    )}
                    {badge}
                </motion.span>
            )}

            <MotionHeading id={id} className={classNames(styles.title, titleClassName)} variants={rise} custom={1}>
                {title}
                {highlight && (
                    <>
                        {' '}
                        {breakTitle && <br />}
                        <span className={styles.highlight}>{highlight}</span>
                    </>
                )}
            </MotionHeading>

            {subtitle && (
                <motion.p className={styles.subtitle} variants={rise} custom={2}>
                    {subtitle}
                </motion.p>
            )}

            {children && (
                <motion.div className={styles.extra} variants={rise} custom={3}>
                    {children}
                </motion.div>
            )}
        </motion.header>
    );
}
