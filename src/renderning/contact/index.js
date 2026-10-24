'use client';

import React from 'react';
import ContactHero from './contactHero';
import OtherWays from './otherWays';
import VisionSection from '../company/visionSection';

export default function Contact() {
    return (
        <main>
            {/* 1. Contact Hero with 2-Column Form and Headline */}
            <ContactHero />

            {/* 2. Other Ways to Reach Us - 6 Contact Method Cards */}
            <OtherWays />

            {/* 3. Vision Section - Your Vision. Our Execution. with 3D Coin Medallion */}
            <VisionSection />
        </main>
    );
}
