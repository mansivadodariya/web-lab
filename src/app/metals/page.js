import MarketPage from '@/renderning/marketPage';

export const metadata = {
    title: 'Trade Precious Metals | Gold & Silver Bullion Trading | FIFO Markets',
    description: 'Join the world of metal trading. Trade Gold, Silver, Platinum and Palladium with competitive spreads, 1000+ advanced tools, and up to 1:500 leverage on FIFO Markets.',
};

export default function MetalsRoute() {
    return <MarketPage marketKey="metals" />;
}
