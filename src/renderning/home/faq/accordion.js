'use client';

import { useId, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Button from '@/components/button';
import styles from '../home.module.scss';

export default function Accordion({ questions }) {
    const [openIndex, setOpenIndex] = useState(0);
    const id = useId();
    const reduceMotion = useReducedMotion();

    return (
        <div className={styles.faqList}>
            {questions.map(([question, answer], index) => {
                const open = index === openIndex;
                const triggerId = `${id}-trigger-${index}`;
                const panelId = `${id}-panel-${index}`;

                return (
                    <div key={question} className={styles.faqItem} data-open={open}>
                        <h3>
                            <Button
                                unstyled
                                className={styles.faqTrigger}
                                id={triggerId}
                                aria-expanded={open}
                                aria-controls={panelId}
                                onClick={() => setOpenIndex((current) => current === index ? null : index)}
                            >
                                {question}
                                <motion.span
                                    className={styles.faqIcon}
                                    aria-hidden="true"
                                    initial={false}
                                    animate={{ rotate: open ? 45 : 0 }}
                                    transition={{ duration: reduceMotion ? 0 : 0.22 }}
                                >
                                    +
                                </motion.span>
                            </Button>
                        </h3>
                        <motion.div
                            className={styles.faqPanel}
                            id={panelId}
                            role="region"
                            aria-labelledby={triggerId}
                            aria-hidden={!open}
                            inert={!open}
                            initial={false}
                            animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
                            transition={{ duration: reduceMotion ? 0 : 0.33, ease: [0.25, 0.8, 0.25, 1] }}
                        >
                            <p>{answer}</p>
                        </motion.div>
                    </div>
                );
            })}
        </div>
    );
}
