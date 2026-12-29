'use client';

import React from 'react';
import { MotionConfig } from 'framer-motion';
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
            {/* 1. Hero - watch movement with turning gears */}
            <IntroducingHero />

            <MotionConfig reducedMotion="user">
                {/* 2. Earnings calculator - steel watch dial */}
                <ExpectedMonthly />

                {/* 3. Three pillars - objects on one lit stage */}
                <ThreePillars />

                {/* 4. How it works - podium with two steps on each side */}
                <HowItWorks />

                {/* 5. Rebate structure - metal plates, ECN in gold */}
                <RebateStructure />

                {/* 6. Why partner with FIFO Markets */}
                <WhyPartner />
            </MotionConfig>

            {/* 7. Vision section */}
            <VisionSection />
        </main>
    );
}
