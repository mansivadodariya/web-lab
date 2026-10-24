'use client';

import React from 'react';
import CompanyHero from './companyHero';
import OurStory from './ourStory';
import WhyYumePrime from './whyYumePrime';
import OurValues from './ourValues';
import RegulatoryStatement from './regulatoryStatement';
import VisionSection from './visionSection';

export default function Company() {
    return (
        <main>
            {/* 1. Hero Section with 3D Dream vector and prime precision statement */}
            <CompanyHero />

            {/* 2. Our Story - Origin, Japanese 'Yume' definition, transparency, and multi-asset overview */}
            <OurStory />

            {/* 3. Why FIFO Markets - Sticky sidebar and 01-07 numbered timeline features */}
            <WhyYumePrime />

            {/* 4. Our Values - 4-Card 3D Vector Grid (Precision, Security, Transparency, Longevity) */}
            <OurValues />

            {/* 5. Regulatory Statement - Compliance, tier-1 segregated accounts, legal links, 3D visual */}
            <RegulatoryStatement />

            {/* 6. Vision Section - Your vision. Our execution. Dual CTA and 3D floating coin */}
            <VisionSection />
        </main>
    );
}
