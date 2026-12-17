import Image from 'next/image';
import Link from 'next/link';
import { Arrow, SectionHeading } from '../ui';
import styles from '../home.module.scss';
import Reveal from '../reveal';

const markets = [
    { title: 'Forex', description: 'Major, minor and selected exotic currency pairs.', slug: 'forex', image: 'forex_3d_transparent.png' },
    { title: 'Indices', description: 'Follow the performance of leading stock markets.', slug: 'indices', image: 'indices_3d_transparent.png' },
    { title: 'Commodities', description: 'Explore energy and agricultural markets.', slug: 'commodities', image: 'commodities_3d_transparent.png' },
    { title: 'Stocks', description: 'Take positions on global companies across sectors.', slug: 'stocks', image: 'stock_3d_transparent.png' },
    { title: 'Metals', description: 'Trade precious metals including gold and silver.', slug: 'metals', image: 'metals_3d_transparent.png' },
    { title: 'ETFs', description: 'Get exposure to baskets of assets in a single trade.', slug: 'etfs', image: 'ETFs.png', cover: true },
];

export default function MarketOverview() {
    return (
        <section className={styles.section} id="markets" aria-labelledby="markets-title">
            <div className={styles.wrap}>
                <SectionHeading id="markets-title" label="THE MARKETS" title="Find your next market.">
                    Explore instruments across six asset classes and choose where you want to trade.
                </SectionHeading>
                <div className={styles.marketGrid}>
                    {markets.map(({ title, description, slug, image, cover }, index) => (
                        <Reveal key={slug} delay={(index % 3) * 0.07}>
                            <Link href={`/${slug}`} className={styles.marketCard}>
                                <div className={styles.marketText}>
                                    <h3>{title}</h3>
                                    <p>{description}</p>
                                    <span className={styles.roundArrow}><Arrow diagonal /></span>
                                </div>
                                <div className={`${styles.marketArt} ${cover ? styles.marketCover : ''}`}>
                                    <Image src={`/assets/images/${image}`} alt="" fill sizes="(max-width: 380px) 112px, (max-width: 560px) 130px, 145px" />
                                </div>
                            </Link>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
