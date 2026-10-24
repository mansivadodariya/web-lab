import MarketPage from '@/renderning/marketPage';

export const metadata = {
    title: 'Trade Global Indices | S&P 500, NASDAQ, DAX 40 | FIFO Markets',
    description: 'Trade top global stock indices including US500, NAS100, US30, and GER40 with 0 commission, tight spreads, and instant execution on FIFO Markets.',
};

export default function IndicesRoute() {
    return <MarketPage marketKey="indices" />;
}
