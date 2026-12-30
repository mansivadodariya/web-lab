import React, { Suspense } from 'react'
import HeroBanner from './herobanner'
import WhyFifoMarkets from './whyFxlyf'
import MarketOverview from './marketOverview'
import LogoShowcase from './logoShowcase'
import OneEcosystem from './oneEcosystem'
import StepsToAutomated from './stepsToAutomated'
import PoweredTrading from './poweredTrading'
import TerminalSection from './terminalSection'
import Faq from './faq'
import styles from './home.module.scss'

export default function Homepage() {

    return (
        <div className={styles.home}>
            <HeroBanner />
            {/* A boundary of their own: the hero becomes live first, the sections below it after */}
            <Suspense>
                <WhyFifoMarkets />
                <MarketOverview />
                <LogoShowcase />
                {/* <OneEcosystem /> */}
                <StepsToAutomated />
                <PoweredTrading />
                <TerminalSection />
                <Faq />
            </Suspense>
        </div>
    )
}
