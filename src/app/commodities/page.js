import MarketPage from '@/renderning/marketPage';

export const metadata = {
    title: 'Trade Global Commodities | Brent, Crude Oil, Natural Gas | FIFO Markets',
    description: 'Trade Energy and Agricultural commodities including Brent Crude, WTI, Natural Gas, and Sugar with raw spreads, zero physical delivery, and up to 1:100 leverage on FIFO Markets.',
};

export default function CommoditiesRoute() {
    return <MarketPage marketKey="commodities" />;
}
