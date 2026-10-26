import MarketPage from '@/renderning/marketPage';

export const metadata = {
    title: 'Trade Global Indices | S&P 500, NASDAQ, DAX 40 | FIFO Markets',
    description: 'Join the world of indices trading. Trade S&P 500, NASDAQ, FTSE 100, and DAX 40 with competitive spreads, 1000+ advanced tools, and up to 1:500 leverage on FIFO Markets.',
};

export default function IndicesRoute() {
    return <MarketPage marketKey="indices" />;
}
