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
            {/* A boundary of their own: the hero becomes live first, the sections below it after.
                The sections reach the page in a later piece of the HTML; until then the fallback
                holds their place, or the footer would show right under the hero and jump down */}
            <Suspense fallback={<div className={styles.pending} aria-hidden="true" />}>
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
