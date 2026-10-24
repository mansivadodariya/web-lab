import React from 'react';
import ForexBanner from './forexBanner';
import ContentSection from './contentSection';
import WhatIsTrading from './whatIsTrading';
import WhyTradeForex from './whyTradeForex';
import BestPlatforms from './bestPlatforms';
import InstrumentsPricing from './instrumentsPricing';
import HowToStart from './howToStart';
import VisionSection from './visionSection';

export default function Forex() {
    return (
        <main>
          
            <ForexBanner />

            {/* 2. Overview & Market Stats */}
            <ContentSection />

            {/* 3. What is Forex Trading? */}
            <WhatIsTrading />

            {/* 4. Why Trade Forex with FIFO Markets */}
            <WhyTradeForex />

            {/* 5. Best Platforms to Trade Forex */}
            <BestPlatforms />

            {/* 6. Instruments & Pricing */}
            <InstrumentsPricing />

            {/* 7. How to Start Trading with FIFO Markets */}
            <HowToStart />

            {/* 8. Your Vision. Our Execution. */}
            <VisionSection />
        </main>
    );
}
