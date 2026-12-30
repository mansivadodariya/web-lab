'use client';

import React from 'react';
import { MARKETS_DATA } from './marketData';
import MarketRedesign, { MARKET_LOOKS } from './redesign';
import MarketHeroBanner from './marketHeroBanner';
import MarketContentSection from './contentSection';
import MarketWhatIsTrading from './whatIsTrading';
import MarketWhyTrade from './whyTrade';
import MarketBestPlatforms from './bestPlatforms';
import MarketInstrumentsPricing from './instrumentsPricing';
import HowToStart from '@/renderning/forex/howToStart';
import VisionSection from '@/renderning/company/visionSection';

export default function MarketPage({ marketKey }) {
    const data = MARKETS_DATA[marketKey];

    if (!data) {
        return (
            <div style={{ padding: '160px 20px', textAlign: 'center', color: '#fff' }}>
                Market data not found.
            </div>
        );
    }

    // Crypto has no new design yet and keeps the sections below
    if (MARKET_LOOKS[marketKey]) return <MarketRedesign data={data} />;

    return (
        <main>
            {/* 1. 3D Animated Hero Banner in Dark Mode */}
            <MarketHeroBanner
                badge={data.badge}
                title={data.title}
                highlight={data.highlight}
                description={data.description}
                image3d={data.image3d}
                imageAlt={data.imageAlt}
                stats={data.stats}
                floatingCards={data.floatingCards}
            />

            {/* 2. Overview & Market Stats */}
            <MarketContentSection overview={data.overview} />

            {/* 3. What is Trading? */}
            <MarketWhatIsTrading data={data.whatIsTrading} />

            {/* 4. Why Trade with FIFO Markets */}
            <MarketWhyTrade
                marketName={data.marketName || (data.title.replace('Trade ', '') + ' ' + data.highlight.replace(' with FIFO Markets.', ''))}
                cards={data.whyTrade}
            />

            {/* 5. Best Platforms to Trade */}
            <MarketBestPlatforms
                marketName={data.marketName || (data.title.replace('Trade ', '') + ' ' + data.highlight.replace(' with FIFO Markets.', ''))}
            />

            {/* 6. Instruments & Pricing */}
            <MarketInstrumentsPricing
                pricingData={data.pricing}
                tradingHours={data.tradingHours}
            />

            {/* 7. How to Start Trading */}
            <HowToStart steps={data.howToStart} />

            {/* 8. Your Vision. Our Execution. */}
            <VisionSection image={{ src: '/assets/images/crypto_3d_transparent.png', width: 1024, height: 1024 }} />
        </main>
    );
}
