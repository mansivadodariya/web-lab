import React from 'react';
import Hero from './hero';
import Overview from './overview';
import Explainer from './explainer';
import WhyTrade from './whyTrade';
import Platforms from './platforms';
import Pricing from './pricing';
import HowToStart from './howToStart';
import VisionSection from '@/renderning/company/visionSection';

// What makes each market page its own: the 3D object, accent colour and two section layouts.
export const MARKET_LOOKS = {
    forex: { accent: '#7fb0ff', why: 'bento', pricing: 'cards', alt: 'Glass euro, dollar, pound and yen coins in gold, silver, blue and copper' },
    metals: { accent: '#f0c766', why: 'list', pricing: 'bars', alt: 'Golden glass bar resting on three clear glass bars' },
    indices: { accent: '#7fb0ff', why: 'steps', pricing: 'columns', alt: 'Six rising glass columns, the tallest one gold' },
    commodities: { accent: '#f0a27a', why: 'split', pricing: 'tiles', alt: 'Blue and clear glass oil barrels with a copper coil, coffee beans and spilled crude oil' },
    stock: { accent: '#f0c766', why: 'ledger', pricing: 'board', alt: 'Glass split-flap exchange board listing AAPL, NVDA, TSLA, MSFT, AMZN and GOOGL' },
};

export default function MarketRedesign({ data }) {
    const look = MARKET_LOOKS[data.slug];
    const images = `/assets/images/marketPages/${data.slug}`;
    const name = data.marketName || `${data.title.replace('Trade ', '')} ${data.highlight.replace(' with FIFO Markets.', '')}`;

    return (
        <main style={{ '--accent': look.accent }}>
            <Hero data={data} image={`${images}-glass.webp`} alt={look.alt} />
            <Overview overview={data.overview} />
            <Explainer data={data.whatIsTrading} image={`${images}-glass-object.webp`} />
            <WhyTrade name={name} layout={look.why} header={data.whyHeader} cards={data.whyTrade} cta={data.whyCta} />
            <Platforms name={name} text={data.platformText} checklist={data.platformChecklist} />
            <Pricing layout={look.pricing} columns={data.pricingColumns} rows={data.pricing} tradingHours={data.tradingHours} />
            <HowToStart steps={data.howToStart} image={`${images}-glass-object.webp`} />
            <VisionSection image={{ src: `${images}-glass-object.webp`, width: 1500, height: 1000, zoom: 1.3 }} />
        </main>
    );
}
