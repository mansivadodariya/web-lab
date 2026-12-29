'use client';

import React, { useEffect, useRef, useState } from 'react';
import classNames from 'classnames';
import {
    AnimatePresence,
    motion,
    useInView,
    useReducedMotion,
    useSpring,
    useTransform,
} from 'framer-motion';
import SectionHeader from '@/components/sectionHeader';
import Platform from './platform';
import styles from './ourValues.module.scss';

// The images are trimmed to the object, so every one stands on the same floor line.
// `size` is the object's height as a share of the tallest one.
const VALUES_DATA = [
    {
        title: 'Precision',
        desc: 'Every published number is a commitment, not a marketing range',
        image: '/assets/images/company/value-precision.webp',
        width: 545,
        height: 671,
        size: 0.96,
        tag: 'Absolute Accuracy',
    },
    {
        title: 'Security',
        desc: 'Segregated funds and strong account security as a baseline, not a premium feature',
        image: '/assets/images/company/value-security.webp',
        width: 639,
        height: 795,
        size: 1,
        tag: 'Tier-1 Protection',
    },
    {
        title: 'Transparency',
        desc: 'No condition buried in fine print',
        image: '/assets/images/company/value-transparency.webp',
        width: 699,
        height: 751,
        size: 0.94,
        tag: 'Zero Hidden Fees',
    },
    {
        title: 'Longevity',
        desc: 'We’d rather keep traders for years than chase quick sign-ups',
        image: '/assets/images/company/value-longevity.webp',
        width: 728,
        height: 780,
        size: 0.97,
        tag: 'Sustainable Partnerships',
    },
];

const COUNT = VALUES_DATA.length;
const EASE = [0.16, 1, 0.3, 1];

/** One object on the orbit. `turn` counts quarter turns; the object at angle 0 is in front. */
function OrbitObject({ item, index, turn, onSelect }) {
    const angle = (t) => ((index - t) / COUNT) * Math.PI * 2;
    // 1 in front, 0.5 at the sides, 0 at the back
    const depth = (t) => (Math.cos(angle(t)) + 1) / 2;

    const transform = useTransform(turn, (t) => {
        const d = depth(t);
        const x = Math.sin(angle(t)).toFixed(4);
        const back = ((d - 1) * 120).toFixed(3); // platform units
        const scale = (0.18 + d * 0.82).toFixed(4);
        return `translate(calc(-50% + ${x} * var(--orbit)), calc(${back} * var(--u))) scale(${scale})`;
    });
    const opacity = useTransform(turn, (t) => Math.min(1, Math.max(0, (depth(t) - 0.2) / 0.28)).toFixed(3));
    const zIndex = useTransform(turn, (t) => 2 + Math.round(depth(t) * 10));
    const pointerEvents = useTransform(turn, (t) => (depth(t) > 0.35 ? 'auto' : 'none'));

    return (
        <motion.div
            className={styles.object}
            style={{ transform, opacity, zIndex, pointerEvents, '--size': item.size }}
            onTap={onSelect}
        >
            <img
                src={item.image}
                alt=""
                width={item.width}
                height={item.height}
                draggable={false}
                decoding="async"
            />
        </motion.div>
    );
}

export default function OurValues() {
    const showcaseRef = useRef(null);
    const inView = useInView(showcaseRef, { amount: 0.35 });
    const reduceMotion = useReducedMotion();

    // unbounded, so the ring always keeps turning the short way round
    const [turn, setTurn] = useState(0);
    // the tour stops for good once the visitor takes over
    const [touring, setTouring] = useState(true);
    const active = ((turn % COUNT) + COUNT) % COUNT;

    const spin = useSpring(0, { stiffness: 62, damping: 17, mass: 1 });

    useEffect(() => {
        if (reduceMotion) spin.jump(turn);
        else spin.set(turn);
    }, [turn, reduceMotion, spin]);

    const step = (by) => {
        setTouring(false);
        setTurn((t) => t + by);
    };

    const select = (index) => {
        const ahead = (index - active + COUNT) % COUNT;
        step(ahead > COUNT / 2 ? ahead - COUNT : ahead);
    };

    const value = VALUES_DATA[active];

    return (
        <section className={styles.ourValues} aria-labelledby="our-values-title">
            <div className="container-md">
                <SectionHeader
                    id="our-values-title"
                    className={styles.header}
                    badge="Foundational Pillars"
                    title="Our"
                    highlight="Values"
                />
            </div>

            <div
                ref={showcaseRef}
                className={classNames(styles.showcase, {
                    [styles.touring]: touring && !reduceMotion,
                    [styles.running]: inView,
                })}
            >
                <motion.div
                    className={styles.stage}
                    aria-hidden="true"
                    onPanEnd={(_, { offset }) => {
                        if (Math.abs(offset.x) > 45 && Math.abs(offset.x) > Math.abs(offset.y)) {
                            step(offset.x < 0 ? 1 : -1);
                        }
                    }}
                >
                    <AnimatePresence initial={false}>
                        <motion.div
                            key={value.title}
                            className={styles.word}
                            initial={{ opacity: 0, y: reduceMotion ? 0 : 70 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: reduceMotion ? 0 : -50 }}
                            transition={{ duration: 0.8, ease: EASE }}
                        >
                            {value.title}
                        </motion.div>
                    </AnimatePresence>

                    <Platform className={styles.platform} turn={spin} quarters={COUNT} />

                    {VALUES_DATA.map((item, index) => (
                        <OrbitObject
                            key={item.title}
                            item={item}
                            index={index}
                            turn={spin}
                            onSelect={() => index !== active && select(index)}
                        />
                    ))}
                </motion.div>

                <div className="container-md">
                    <ul className={styles.rail}>
                        {VALUES_DATA.map((item, index) => (
                            <li
                                key={item.title}
                                className={classNames(styles.value, { [styles.active]: index === active })}
                            >
                                <span className={styles.track} aria-hidden="true">
                                    <span
                                        className={styles.progress}
                                        onAnimationEnd={() => setTurn((t) => t + 1)}
                                    />
                                </span>
                                <span className={styles.tag}>{item.tag}</span>
                                <h3>
                                    <button
                                        type="button"
                                        aria-pressed={index === active}
                                        onClick={() => select(index)}
                                    >
                                        {item.title}
                                    </button>
                                </h3>
                                <p>{item.desc}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
