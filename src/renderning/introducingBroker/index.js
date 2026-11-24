'use client';

import React from 'react';
import IntroducingHero from './introducingHero';
import ThreePillars from './threePillars';
import HowItWorks from './howitWorks';
import RebateStructure from './rebateStructure';
import WhyPartner from './whyPartner';
import VisionSection from '../company/visionSection';
import ExpectedMonthly from './expectedMonthly';

export default function IntroducingBroker() {
    return (
        <main>
            {/* 1. Introducing Hero - Dark Obsidian Hero with 3D Rebate Medallion */}
            <IntroducingHero />
            <ExpectedMonthly />
            {/* 2. Three Pillars - 3 Interactive Feature Cards with 3D Graphics */}
            <ThreePillars />

            {/* 3. How It Works - 4-Step Apply-Share-Trade-Earn Flow + 3D Rewards Podium */}
            <HowItWorks />

            {/* 4. Rebate Structure - Standard, Plus & Pro Comparison with Live Payout Strip */}
            <RebateStructure />

            {/* 5. Why Partner with FIFO Markets - 2x2 Feature Grid with 3D Graphics */}
            <WhyPartner />

            {/* 6. Vision Section - Your Vision. Our Execution with 3D Medallion */}
            <VisionSection />
        </main>
    );
}
