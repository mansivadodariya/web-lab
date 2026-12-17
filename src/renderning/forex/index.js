import { Geist } from 'next/font/google';
import Reveal from '@/renderning/home/reveal';
import ForexBanner from './forexBanner';
import ContentSection from './contentSection';
import WhatIsTrading from './whatIsTrading';
import WhyTradeForex from './whyTradeForex';
import BestPlatforms from './bestPlatforms';
import InstrumentsPricing from './instrumentsPricing';
import HowToStart from './howToStart';
import VisionSection from './visionSection';
import styles from './forex.module.scss';

const geist = Geist({ subsets: ['latin'], variable: '--font-forex', display: 'swap' });

export default function Forex() {
    return (
        <main className={`${styles.forex} ${geist.variable}`}>
            <ForexBanner />
            <div className={styles.body}>
                <Reveal className={styles.surface}><ContentSection /></Reveal>
                <Reveal className={styles.surface}><WhatIsTrading /></Reveal>
                <Reveal className={`${styles.surface} ${styles.dark}`}><WhyTradeForex /></Reveal>
                <Reveal className={`${styles.surface} ${styles.dark}`}><BestPlatforms /></Reveal>
                <Reveal className={styles.surface}><InstrumentsPricing /></Reveal>
                <Reveal className={styles.surface}><HowToStart /></Reveal>
                <Reveal className={styles.surface}><VisionSection /></Reveal>
            </div>
        </main>
    );
}
