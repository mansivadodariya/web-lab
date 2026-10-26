import MarketPage from '@/renderning/marketPage';

export const metadata = {
    title: 'Trade Global Commodities | Brent, Crude Oil, Natural Gas | FIFO Markets',
    description: 'Welcome to global commodity markets. Trade Brent Crude, WTI, Natural Gas, and soft commodities with tight spreads, real-time data, and up to 1:100 leverage on FIFO Markets.',
};

export default function CommoditiesRoute() {
    return <MarketPage marketKey="commodities" />;
}
