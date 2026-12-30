'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import styles from './explainer.module.scss';
import { rise } from '../motion';

// The data stores an emoji after some symbols, e.g. "XAU 🥇"
const plain = (symbol) => symbol.replace(/\p{Extended_Pictographic}|\uFE0F/gu, '').trim();

export default function Explainer({ data, image }) {
    const { title, highlight, description, baseAsset, quoteAsset, specs, tag = 'Institutional Spread' } = data;

    return (
        <section className={styles.explainer} data-nav-tone="light">
            <div className={`container-md ${styles.grid}`}>
                <motion.div className={styles.picture} aria-hidden="true" {...rise(0, 50)}>
                    <Image src={image} alt="" width={1500} height={1000} quality={90} sizes="(max-width: 1024px) 100vw, 820px" />
                </motion.div>

                <motion.div {...rise(0.1)}>
                    <h2>
                        {title} <br />
                        {highlight}
                    </h2>
                    <p className={styles.text}>{description}</p>

                    <div className={styles.pair}>
                        <div>
                            <b>{plain(baseAsset.symbol)}</b>
                            <span>{baseAsset.label}</span>
                        </div>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M17 3l4 4-4 4M21 7H3M7 21l-4-4 4-4M3 17h18" />
                        </svg>
                        <div>
                            <b>{plain(quoteAsset.symbol)}</b>
                            <span>{quoteAsset.label}</span>
                        </div>
                        <em>{tag}</em>
                    </div>

                    <dl className={styles.specs}>
                        <div>
                            <dt>Market</dt>
                            <dd>{specs.hours}</dd>
                        </div>
                        <div>
                            <dt>Settlement</dt>
                            <dd>{specs.settlement}</dd>
                        </div>
                    </dl>
                </motion.div>
            </div>
        </section>
    );
}
