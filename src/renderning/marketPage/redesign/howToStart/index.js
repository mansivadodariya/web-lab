'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './howToStart.module.scss';
import Button from '@/components/button';
import { FOREX_DATA } from '../../forexData';
import { openApp, rise } from '../motion';

export default function HowToStart({ steps = FOREX_DATA.howToStart, image }) {
    const [activeStepIndex, setActiveStepIndex] = useState(0);
    const activeStep = steps[activeStepIndex];
    const panelRef = useRef(null);

    // Below 1025px the panel sits under the list, so bring it into view when a step is tapped
    const selectStep = (index) => {
        setActiveStepIndex(index);
        if (window.matchMedia('(max-width: 1024px)').matches) {
            panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    };

    return (
        <section className={styles.howToStart} data-nav-tone="light">
            <div className="container-md">
                <div className={styles.sectionHeader}>
                    <motion.h2 {...rise()}>
                        How to Start <br />
                        Trading with FIFO Markets
                    </motion.h2>
                    <Button text="Start Trading" onClick={openApp('register')} />
                </div>

                <div className={styles.layout}>
                    <ol className={styles.steps}>
                        {steps.map((s, index) => (
                            <motion.li key={s.step} {...rise(index * 0.08, 22)}>
                                <button
                                    type="button"
                                    className={index === activeStepIndex ? styles.active : ''}
                                    aria-pressed={index === activeStepIndex}
                                    aria-controls="start-step-panel"
                                    onClick={() => selectStep(index)}
                                >
                                    <span className={styles.number}>{s.step}</span>
                                    <span className={styles.stepText}>
                                        <strong>{s.title}</strong>
                                        <span>{s.desc}</span>
                                    </span>
                                </button>
                            </motion.li>
                        ))}
                    </ol>

                    <motion.div
                        id="start-step-panel"
                        ref={panelRef}
                        className={styles.stage}
                        aria-live="polite"
                        {...rise(0, 34)}
                    >
                        <Image
                            className={styles.object}
                            src={image}
                            alt=""
                            width={1500}
                            height={1000}
                            quality={90}
                            sizes="560px"
                        />

                        <AnimatePresence mode="wait" initial={false}>
                            <motion.div
                                key={activeStep.step}
                                className={styles.stageContent}
                                initial={{ opacity: 0, y: 14 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.3 }}
                            >
                                <div>
                                    <h3>{activeStep.headline}</h3>
                                    <p>{activeStep.subtext}</p>
                                </div>

                                <div className={styles.lower}>
                                    <div className={styles.window}>
                                        <div className={styles.windowTitle}>FIFO Markets Terminal • {activeStep.mockupData.title}</div>
                                        {[
                                            [activeStep.mockupData.field1, 'Active'],
                                            [activeStep.mockupData.field2, 'Verified'],
                                            [activeStep.mockupData.field3, 'Live'],
                                        ].map(([field, status]) => (
                                            <div key={field} className={styles.windowRow}>
                                                <span>{field}</span>
                                                <b>{status}</b>
                                            </div>
                                        ))}
                                    </div>
                                    <ul className={styles.badges}>
                                        {activeStep.badges.map((badge) => (
                                            <li key={badge}>{badge}</li>
                                        ))}
                                    </ul>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
