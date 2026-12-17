import HeroBanner from './herobanner';
import WhyFifoMarkets from './whyFxlyf';
import { Geist } from 'next/font/google';
import MarketOverview from './marketOverview';
import OneEcosystem from './oneEcosystem';
import StepsToAutomated from './stepsToAutomated';
import PoweredTrading from './poweredTrading';
import TerminalSection from './terminalSection';
import Faq from './faq';
import styles from './home.module.scss';

const geist = Geist({
    subsets: ['latin'],
    variable: '--font-home',
    display: 'swap',
});

export default function Homepage() {
    return (
        <main className={`${styles.home} ${geist.variable}`}>
            <HeroBanner />
            <MarketOverview />
            <WhyFifoMarkets />
            <OneEcosystem />
            <StepsToAutomated />
            <PoweredTrading />
            <TerminalSection />
            <Faq />
        </main>
    );
}
