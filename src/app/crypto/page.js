import MarketPage from '@/renderning/marketPage';

export const metadata = {
    title: 'Trade Leading Cryptocurrencies | Bitcoin, Ethereum 24/7 | FIFO Markets',
    description: 'Trade Bitcoin (BTC), Ethereum (ETH), Solana, and leading crypto CFDs 24/7 with leverage up to 1:50, zero wallet custody risk, and deep liquidity on FIFO Markets.',
};

export default function CryptoRoute() {
    return <MarketPage marketKey="crypto" />;
}
