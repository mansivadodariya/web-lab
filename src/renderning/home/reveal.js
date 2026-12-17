'use client';

import { motion, useReducedMotion } from 'framer-motion';

export default function Reveal({ as = 'div', className, children, delay = 0, onLoad = false }) {
    const reduceMotion = useReducedMotion();
    const Element = motion[as];
    const entrance = reduceMotion ? undefined : { opacity: [0.65, 1], y: [16, 0] };

    return (
        <Element
            className={className}
            initial={onLoad && !reduceMotion ? { opacity: 0.86, y: 12 } : false}
            animate={onLoad ? { opacity: 1, y: 0 } : undefined}
            whileInView={onLoad ? undefined : entrance}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: reduceMotion ? 0 : 0.48, delay: reduceMotion ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
        >
            {children}
        </Element>
    );
}
