'use client';

import React, { Children, useEffect, useRef, useState } from 'react';
import classNames from 'classnames';
import { motion } from 'framer-motion';
import styles from './swipeDeck.module.scss';

const Chevron = ({ back }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={back ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
    </svg>
);

/**
 * A row of cards that becomes a swipe deck on screens too small to show them all.
 * With enough room it is only a wrapper, and `trackClassName` lays the cards out (a grid, say).
 *
 * labels     name of each card. Shown as tabs with `tabs`, otherwise read out for the dots
 * tabs       pill tabs above the cards instead of dots below them
 * until      'roomy': a deck on everything but large desktops; 'tablet': only on phones; 'always'
 * footer     anything that shares the line with the dots
 * tone       'light' or 'dark', the section behind it
 * How many cards show at once is the CSS variable --deck-per, set by the section; --deck-gap is the gap.
 * Children may use `hidden` / `visible` variants: they start when the deck comes into view.
 */
export default function SwipeDeck({ children, labels, name, tabs = false, until = 'roomy', tone = 'light', footer, className, trackClassName }) {
    const cards = Children.toArray(children);
    const viewRef = useRef(null);
    const trackRef = useRef(null);
    const drag = useRef({ on: false, moved: 0 });
    const [at, setAt] = useState(0); // the first card showing
    const [per, setPer] = useState(1);

    useEffect(() => {
        const view = viewRef.current;
        const read = () => setPer(Math.max(1, parseInt(getComputedStyle(view).getPropertyValue('--deck-per'), 10) || 1));
        const sizes = new ResizeObserver(read);
        sizes.observe(view);
        return () => sizes.disconnect();
    }, []);

    const last = Math.max(0, cards.length - per);
    const now = Math.min(at, last);
    const pages = tabs ? cards.length : Math.ceil(cards.length / per);
    const page = tabs ? now : Math.ceil(now / per);
    const go = (index) => setAt(Math.min(last, Math.max(0, index)));

    const isDeck = () => getComputedStyle(trackRef.current).display === 'flex';
    const pull = (px) => trackRef.current.style.setProperty('--deck-drag', `${px}px`);

    const onPanStart = (event) => {
        // the mouse has the buttons, and keeps selecting text
        drag.current = { on: event.pointerType !== 'mouse' && isDeck(), moved: 0 };
        if (drag.current.on) trackRef.current.classList.add(styles.dragging);
    };
    const onPan = (_, { offset }) => {
        if (!drag.current.on) return;
        const past = (now === 0 && offset.x > 0) || (now === last && offset.x < 0);
        drag.current.moved = Math.abs(offset.x);
        pull(past ? offset.x * 0.25 : offset.x);
    };
    const onPanEnd = (_, { offset, velocity }) => {
        if (!drag.current.on) return;
        drag.current.on = false;
        trackRef.current.classList.remove(styles.dragging);
        pull(0);
        const throwX = offset.x + velocity.x * 0.15;
        if (Math.abs(throwX) > 50) go(now + (throwX < 0 ? per : -per));
    };

    // Tabbing to a link on a card that is off to the side brings the card in
    const onFocus = (event) => {
        if (!isDeck() || !event.target.matches(':focus-visible')) return;
        const index = [...trackRef.current.children].findIndex((card) => card.contains(event.target));
        if (index >= 0 && (index < now || index >= now + per)) go(index);
    };

    const pick = (index) => (
        <button
            key={index}
            type="button"
            className={classNames(tabs ? styles.tab : styles.dot, index === page && styles.current)}
            aria-label={tabs ? undefined : `Show ${labels?.[index * per] ?? index + 1}`}
            aria-current={index === page || undefined}
            onClick={() => go(tabs ? index : index * per)}
        >
            {tabs ? labels[index] : <span />}
        </button>
    );
    const picks = Array.from({ length: pages }, (_, index) => pick(index));

    return (
        <motion.div
            className={classNames(styles.deck, styles[until], styles[tone], className)}
            role="group"
            aria-label={name}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
        >
            {tabs && <div className={styles.tabs}>{picks}</div>}
            <motion.div
                ref={viewRef}
                className={styles.view}
                onPanStart={onPanStart}
                onPan={onPan}
                onPanEnd={onPanEnd}
                onFocus={onFocus}
                onClickCapture={(event) => {
                    if (drag.current.moved > 6) event.preventDefault(); // that was a swipe, not a tap
                    drag.current.moved = 0;
                }}
            >
                <div ref={trackRef} className={classNames(styles.track, trackClassName)} style={{ '--deck-at': now }}>
                    {cards}
                </div>
            </motion.div>
            {!tabs && (
                <div data-deck-footer>
                    <div className={styles.controls}>
                        <button type="button" className={styles.arrow} aria-label="Previous" disabled={now === 0} onClick={() => go(now - per)}>
                            <Chevron back />
                        </button>
                        {picks}
                        <button type="button" className={styles.arrow} aria-label="Next" disabled={now === last} onClick={() => go(now + per)}>
                            <Chevron />
                        </button>
                    </div>
                    {footer}
                </div>
            )}
        </motion.div>
    );
}
