'use client';

import React from 'react';
import BlogHero from './blogHero';
import BlogList from './blogList';
import Newsletter from './newsletter';
import VisionSection from '../company/visionSection';

export default function BlogRendering() {
    return (
        <main>
            {/* 1. Blog Hero Banner with 3D Book Graphic */}
            <BlogHero />

            {/* 2. Interactive Blog List, Category Filters, Featured Split & Grid */}
            <BlogList />

            {/* 3. Obsidian Dark Newsletter Signup Strip */}
            <Newsletter />

            {/* 4. Vision Section - Your Vision. Our Execution */}
            <VisionSection />
        </main>
    );
}
