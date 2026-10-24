import MarketPage from '@/renderning/marketPage';

export const metadata = {
    title: 'Trade Precious Metals | Gold & Silver Bullion Trading | FIFO Markets',
    description: 'Trade Gold (XAU/USD), Silver, Platinum, and Palladium with institutional spreads from 0.1 pips, deep bullion liquidity, and up to 1:200 leverage on FIFO Markets.',
};

export default function MetalsRoute() {
    return <MarketPage marketKey="metals" />;
}
