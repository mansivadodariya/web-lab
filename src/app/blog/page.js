import BlogRendering from '@/renderning/blog';

export const metadata = {
    title: 'FIFO Markets Insights — Market Analysis, Forex Guides & Trading Strategies',
    description: 'Markets move on information. Explore daily technical analysis, institutional forex trading strategies, risk management frameworks, and platform insights from FIFO Markets.',
};

export default function BlogPage() {
    return (
        <div>
            <BlogRendering />
        </div>
    );
}
