'use client';

import { useEffect } from 'react';

// Endless CSS animations (pulsing dots, tickers, slow background loops) keep the browser drawing
// even when nobody can see them. This stops them while their section is off screen and starts
// them again, from where they were, as the section comes back. Renders nothing.
const ROOTS = 'section, footer';

const endless = (animation) =>
    typeof CSSAnimation !== 'undefined' &&
    animation instanceof CSSAnimation &&
    animation.effect?.getComputedTiming().iterations === Infinity;

export default function PauseOffscreen() {
    useEffect(() => {
        if (!('IntersectionObserver' in window) || !Element.prototype.getAnimations) return;

        const stopped = new Map(); // section -> the animations stopped in it

        const resume = (section) => {
            stopped.get(section)?.forEach((animation) => {
                try {
                    animation.play();
                } catch {
                    // its element is gone
                }
            });
            stopped.delete(section);
        };

        const views = new IntersectionObserver(
            (entries) => {
                entries.forEach(({ target, isIntersecting }) => {
                    if (isIntersecting) return resume(target);
                    // only those that are running: one the page has paused on purpose stays its own
                    const running = target
                        .getAnimations({ subtree: true })
                        .filter((animation) => animation.playState === 'running' && endless(animation));
                    running.forEach((animation) => animation.pause());
                    stopped.set(target, [...(stopped.get(target) || []), ...running]);
                });
            },
            { rootMargin: '120px 0px' }, // running again just before the section shows
        );

        // sections arrive with every page; observing one twice does nothing
        let frame = 0;
        const watch = () => {
            frame = 0;
            document.querySelectorAll(ROOTS).forEach((section) => views.observe(section));
        };
        watch();
        const pages = new MutationObserver((records) => {
            if (frame) return;
            if (records.some((record) => [...record.addedNodes].some((node) => node.nodeType === 1))) {
                frame = requestAnimationFrame(watch);
            }
        });
        pages.observe(document.body, { childList: true, subtree: true });

        return () => {
            cancelAnimationFrame(frame);
            pages.disconnect();
            views.disconnect();
            [...stopped.keys()].forEach(resume);
        };
    }, []);

    return null;
}
