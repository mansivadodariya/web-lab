'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import styles from './regulatoryStatement.module.scss';
import Button from '@/components/button';

const GRAPHIC = '/assets/images/company/regulatory-scales';

const EASE = [0.16, 1, 0.3, 1];

const rise = {
    hidden: { opacity: 0, y: 30 },
    visible: (order = 0) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.85, delay: order * 0.1, ease: EASE },
    }),
};

export default function RegulatoryStatement() {
    return (
        <section
            className={styles.regulatoryStatement}
            data-nav-tone="dark"
            aria-labelledby="regulatory-statement-title"
        >
            {/* Decorative: the scales run edge to edge and fade into the section */}
            <div className={styles.visual} aria-hidden="true">
                <img
                    src={`${GRAPHIC}-1920.webp`}
                    srcSet={`${GRAPHIC}-1920.webp 1920w, ${GRAPHIC}-3840.webp 3840w`}
                    sizes="(max-width: 1024px) 830px, 100vw"
                    alt=""
                    width={3840}
                    height={2944}
                    loading="lazy"
                    decoding="async"
                />
                {/* light colour of the section above; "light" keeps the header readable over it */}
                <span className={styles.fadeTop} data-nav-tone="light" />
            </div>

            <motion.div
                className={`container-md ${styles.content}`}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
            >
                <div className={styles.titleWrap}>
                    <motion.h2 id="regulatory-statement-title" variants={rise}>
                        Regulatory Statement
                    </motion.h2>
                </div>

                <div className={styles.columns}>
                    <motion.p className={styles.lead} variants={rise} custom={1}>
                        FIFO Markets Financial Ltd is a registered and authorised international financial brokerage.
                        We operate under strict regulatory standards designed to ensure operational integrity, market fairness, and robust risk management.
                    </motion.p>

                    <motion.p className={styles.sub} variants={rise} custom={2}>
                        Client funds are held in segregated tier-1 accounts, completely isolated from company operating capital.
                        Our financial reporting adheres to high-governance transparency standards for maximum client peace of mind.
                    </motion.p>

                    <motion.div className={styles.actions} variants={rise} custom={3}>
                        <Button text="Open an Account" className={styles.cta} />
                        <div className={styles.links}>
                            <Link href="/forex">Compare Account Types</Link>
                            <Link href="/contact">Talk to Us</Link>
                        </div>
                    </motion.div>
                </div>
            </motion.div>
        </section>
    );
}
