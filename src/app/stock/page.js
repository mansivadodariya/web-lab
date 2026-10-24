import MarketPage from '@/renderning/marketPage';

export const metadata = {
    title: 'Trade Global Stock CFDs | Apple, Nvidia, Tesla, Microsoft | FIFO Markets',
    description: 'Trade 500+ top US and European stock CFDs with zero commission, flexible leverage up to 1:20, and dividend adjustments credited directly on FIFO Markets.',
};

export default function StockRoute() {
    return <MarketPage marketKey="stock" />;
}
