'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Button from '@/components/button';
import styles from '../home.module.scss';

const previews = [
    {
        symbol: 'EUR/USD', name: 'Euro / US Dollar', decimals: 4,
        axis: ['1.0920', '1.0880', '1.0840', '1.0800'],
        points: [19, 27, 23, 42, 37, 45, 29, 36, 45, 41, 52, 54, 45, 57, 66, 62, 81, 72, 79, 67, 71, 83, 76, 86, 81, 92],
    },
    {
        symbol: 'XAU/USD', name: 'Gold / US Dollar', decimals: 2,
        axis: ['2,440.00', '2,420.00', '2,400.00', '2,380.00'],
        points: [55, 64, 53, 47, 39, 43, 37, 29, 39, 36, 53, 51, 60, 72, 64, 79, 84, 73, 82, 69, 57, 65, 59, 74, 82, 76],
    },
    {
        symbol: 'US500', name: 'US 500 Index', decimals: 2,
        axis: ['5,640.00', '5,600.00', '5,560.00', '5,520.00'],
        points: [74, 79, 67, 61, 71, 75, 65, 59, 42, 51, 39, 31, 30, 38, 50, 41, 55, 61, 68, 61, 63, 73, 78, 67, 77, 85],
    },
];

export default function MarketPreview() {
    const [selected, setSelected] = useState(0);
    const reduceMotion = useReducedMotion();
    const { symbol, name, axis, points, decimals } = previews[selected];
    const [maximum, , , minimum] = axis.map((value) => Number(value.replaceAll(',', '')));
    const price = minimum + (maximum - minimum) * points.at(-1) / 100;
    const quote = price.toLocaleString('en-US', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
    });

    return (
        <div className={styles.preview}>
            <div className={styles.previewHeader}>
                <strong>Market preview</strong>
                <span>Illustrative data</span>
            </div>
            <div className={styles.previewBody}>
                <div className={styles.instruments} role="group" aria-label="Preview instrument">
                    {previews.map((item, index) => (
                        <Button
                            key={item.symbol}
                            unstyled
                            onClick={() => setSelected(index)}
                            aria-pressed={selected === index}
                        >
                            {item.symbol}
                        </Button>
                    ))}
                </div>
                <div className={styles.quote} aria-live="polite">
                    <div><strong>{symbol}</strong><span>{name}</span></div>
                    <strong>{quote}</strong>
                </div>
                <motion.div
                    key={symbol}
                    className={styles.chart}
                    aria-hidden="true"
                    initial={reduceMotion ? false : { opacity: 0.65 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: reduceMotion ? 0 : 0.26 }}
                >
                    <div className={styles.plot}>
                        {points.slice(1).map((close, index) => {
                            const open = points[index];
                            const low = Math.min(open, close);
                            const height = Math.abs(close - open);

                            return (
                                <motion.i
                                    key={index}
                                    className={close >= open ? styles.up : styles.down}
                                    style={{ '--low': `${low}%`, '--height': `${height}%` }}
                                    initial={reduceMotion ? false : { scaleY: 0.25 }}
                                    animate={{ scaleY: 1 }}
                                    transition={{ duration: reduceMotion ? 0 : 0.28, delay: reduceMotion ? 0 : index * 0.012 }}
                                />
                            );
                        })}
                    </div>
                    <div className={styles.axis}>{axis.map((value) => <span key={value}>{value}</span>)}</div>
                </motion.div>
                <div className={styles.chartTimes} aria-hidden="true"><span>09:00</span><span>11:00</span><span>13:00</span><span>15:00</span></div>
            </div>
        </div>
    );
}
