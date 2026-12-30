import React from 'react';
import AccountTypeBanner from './accountTypeBanner';
import AccountTypePlan from './accountTypePlan';
import FullComparison from './fullComparison';
import HowToStart from './howToStart';
import FlexibleFunding from './flexibleFunding';
import VisionSection from '../company/visionSection';

export default function AccountType() {
    return (
        <main>
            {/* 1. Hero Banner */}
            <AccountTypeBanner />

            {/* 2. Three Ways to Trade - Account Plans */}
            <AccountTypePlan />

            {/* 3. Full Comparison Matrix */}
            <FullComparison />

            {/* 4. How to Get Started Interactive Flow */}
            <HowToStart />

            {/* 5. Fast, Flexible Funding Table */}
            <FlexibleFunding />

            {/* 6. Your Vision. Our Execution. */}
            <VisionSection />
        </main>
    );
}
