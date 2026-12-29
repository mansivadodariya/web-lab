import React from 'react'
import HeroBanner from './herobanner'
import WhyFifoMarkets from './whyFxlyf'
import MarketOverview from './marketOverview'
import LogoShowcase from './logoShowcase'
import OneEcosystem from './oneEcosystem'
import StepsToAutomated from './stepsToAutomated'
import PoweredTrading from './poweredTrading'
import TerminalSection from './terminalSection'
import Faq from './faq'

export default function Homepage() {

    return (
        <div>
            <HeroBanner />
            <WhyFifoMarkets />
            <MarketOverview />
            <LogoShowcase />
            {/* <OneEcosystem /> */}
            <StepsToAutomated />
            <PoweredTrading />
            <TerminalSection />
            <Faq />
        </div>
    )
}
