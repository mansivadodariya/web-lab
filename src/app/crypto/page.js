import MarketPage from '@/renderning/marketPage';

export const metadata = {
    title: 'Trade Leading Cryptocurrencies | Bitcoin, Ethereum 24/7 | FIFO Markets',
    description: 'Your easy start to crypto trading. Trade Bitcoin, Ethereum, Litecoin, and 100+ cryptocurrencies 24/7 with zero extra fees and up to 1:50 leverage on FIFO Markets.',
};

export default function CryptoRoute() {
    return <MarketPage marketKey="crypto" />
}
