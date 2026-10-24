import React from 'react';

export const MARKETS_DATA = {
    metals: {
        slug: 'metals',
        badge: 'PRECIOUS METALS LIQUIDITY',
        title: 'Trade Precious',
        highlight: 'Metals with FIFO Markets.',
        description: 'Trade Gold, Silver, Platinum and Palladium with raw institutional spreads, deep bullion liquidity, and zero restrictions on algorithmic hedging strategies.',
        image3d: '/assets/images/metals_3d_transparent.png',
        imageAlt: '3D Gold & Silver Bullion Trading Visual',
        stats: [
            { value: '0.1', unit: 'pips', label: 'Gold Raw Spread' },
            { value: '1:200', unit: '', label: 'Max Leverage' },
            { value: '< 12', unit: 'ms', label: 'Execution Speed' },
        ],
        floatingCards: [
            {
                position: 'topLeft',
                icon: '🥇',
                title: 'XAU / USD (Gold)',
                value: '2,648.50',
                change: '+1.24%',
                isUp: true,
            },
            {
                position: 'bottomRight',
                icon: '⚡',
                title: 'Instant STP Execution',
                value: '0.10 Pips',
                badge: 'LIVE',
            },
            {
                position: 'bottomLeft',
                pulse: true,
                text: 'XAG / USD: $31.85 (+2.1%)',
            },
        ],
        overview: {
            statement: 'Precious metals are world-renowned safe-haven assets and hedges against inflation. FIFO Markets provides direct access to deep global bullion liquidity with raw spreads and millisecond execution.',
            stats: [
                { value: '$250B+', label: 'Daily Precious Metals Flow' },
                { value: '0.10 pips', label: 'Gold Spot Spread From' },
                { value: '99.98%', label: 'STP Fill Ratio Without Requotes' },
            ],
        },
        whatIsTrading: {
            title: 'What is',
            highlight: 'Metals trading?',
            description: 'Precious metals trading involves speculating on the price movements of physical gold (XAU), silver (XAG), platinum (XPT), and palladium (XPD) quoted against the US Dollar. Traders use metals to diversify portfolios, preserve wealth during macro volatility, and capitalize on high daily liquidity.',
            baseAsset: { symbol: 'XAU 🥇', label: 'Gold Spot' },
            quoteAsset: { symbol: 'USD $', label: 'US Dollar' },
            specs: {
                hours: '23 Hours / 5 Days',
                settlement: 'T+0 Instant CFD',
            },
        },
        whyTrade: [
            {
                title: 'Institutional Bullion Spreads',
                desc: 'Raw pricing directly aggregated from top-tier bullion banks starting from 0.10 pips on Gold.',
                stat: '0.10 Pips on Gold',
            },
            {
                title: 'Safe Haven & Inflation Hedge',
                desc: 'Protect capital during geopolitical uncertainty and hedge against currency devaluation.',
                stat: 'Macro Safe Haven',
            },
            {
                title: 'Up to 1:200 Leverage',
                desc: 'Maximize market exposure with flexible margin requirements suited for both scalpers and swing traders.',
                stat: '1:200 Margin Power',
            },
            {
                title: 'Full Hedging & EA Automation',
                desc: 'Deploy custom Expert Advisors, grid trading, and algorithmic hedging with zero restrictions.',
                stat: '100% Algorithmic Ready',
            },
            {
                title: 'Instant Microsecond Execution',
                desc: 'Equinix NY4 & LD4 cross-connected execution ensuring rapid order routing with no dealing desk intervention.',
                stat: '< 12ms Latency',
            },
            {
                title: 'Swap-Free Shariah Accounts',
                desc: 'Hold positions overnight without incurring interest or rollover penalties on designated tiers.',
                stat: 'Swap-Free Available',
            },
        ],
        pricing: [
            { category: 'Gold', examples: 'XAU/USD', spread: '0.10 Pips*', leverage: 'Up to 1:200' },
            { category: 'Silver', examples: 'XAG/USD', spread: '1.20 Pips', leverage: 'Up to 1:100' },
            { category: 'Platinum', examples: 'XPT/USD', spread: '2.50 Pips', leverage: 'Up to 1:50' },
            { category: 'Palladium', examples: 'XPD/USD', spread: '4.00 Pips', leverage: 'Up to 1:50' },
        ],
        tradingHours: '23 hours a day, Monday–Friday (server time GMT+3 / GMT+2 DST with 1h daily rollover).',
    },

    indices: {
        slug: 'indices',
        badge: 'GLOBAL BENCHMARK INDICES',
        title: 'Trade Global',
        highlight: 'Indices with FIFO Markets.',
        description: 'Trade US500, NASDAQ, Dow Jones, DAX40 and global benchmark indices with ultra-low latency, 0 commission, and deep market depth.',
        image3d: '/assets/images/indices_3d_transparent.png',
        imageAlt: '3D Stock Indices Holographic Chart',
        stats: [
            { value: '0.4', unit: 'pts', label: 'US500 Spread' },
            { value: '1:200', unit: '', label: 'Index Leverage' },
            { value: '$0', unit: '', label: 'Stock Commission' },
        ],
        floatingCards: [
            {
                position: 'topLeft',
                icon: '📊',
                title: 'US500 (S&P 500)',
                value: '5,842.10',
                change: '+1.12%',
                isUp: true,
            },
            {
                position: 'bottomRight',
                icon: '⚡',
                title: 'Zero Commission',
                value: '0.40 Pts',
                badge: 'LIVE',
            },
            {
                position: 'bottomLeft',
                pulse: true,
                text: 'NAS100: 20,410.80 (+1.85%)',
            },
        ],
        overview: {
            statement: 'Trade entire national economies and industry sectors with a single position. FIFO Markets offers index CFDs with tight spreads, high leverage, and zero individual stock-picking risk.',
            stats: [
                { value: '$50T+', label: 'Global Market Cap Tracked' },
                { value: '0.4 pts', label: 'US500 Spread From' },
                { value: '24/5', label: 'Continuous Futures Hours' },
            ],
        },
        whatIsTrading: {
            title: 'What is',
            highlight: 'Indices trading?',
            description: 'An index represents a weighted basket of top publicly traded companies from a specific market (e.g. S&P 500 tracks the 500 largest US firms, while NASDAQ 100 tracks top tech innovators). Trading index CFDs allows you to take bullish (Buy) or bearish (Sell) positions on overall market sentiment without purchasing individual equities.',
            baseAsset: { symbol: 'US500 📈', label: 'Index Basket' },
            quoteAsset: { symbol: 'USD $', label: 'Settlement Currency' },
            specs: {
                hours: '24 Hours / 5 Days',
                settlement: 'Cash Settled CFD',
            },
        },
        whyTrade: [
            {
                title: 'Zero Stock-Picking Risk',
                desc: 'Diversify across hundreds of top companies instantly without exposure to single-company earnings risk.',
                stat: 'Sector Diversification',
            },
            {
                title: 'Trade Both Bull & Bear Trends',
                desc: 'Profit from market downturns just as easily as rallies with seamless one-click Short selling.',
                stat: 'Long & Short Power',
            },
            {
                title: 'Zero Commission Trading',
                desc: 'Trade major US and European indices with zero ticket commissions and institutional spreads.',
                stat: '$0 Commission',
            },
            {
                title: 'Extended Trading Hours',
                desc: 'Access pre-market and after-hours liquidity to react instantly to macroeconomic data announcements.',
                stat: '24/5 Market Access',
            },
            {
                title: 'High Leverage Efficiency',
                desc: 'Deploy up to 1:200 leverage to maximize portfolio efficiency with minimal initial margin required.',
                stat: 'Up to 1:200 Leverage',
            },
            {
                title: 'Ultra-Fast Index Execution',
                desc: 'Sub-millisecond order routing ensures tight fills even during high-volatility CPI and NFP news events.',
                stat: '< 15ms Execution',
            },
        ],
        pricing: [
            { category: 'US500', examples: 'S&P 500 Index', spread: '0.4 Pts*', leverage: 'Up to 1:200' },
            { category: 'NAS100', examples: 'Nasdaq 100 Tech', spread: '0.8 Pts', leverage: 'Up to 1:200' },
            { category: 'US30', examples: 'Dow Jones Industrial', spread: '1.5 Pts', leverage: 'Up to 1:200' },
            { category: 'GER40', examples: 'Germany DAX 40', spread: '0.9 Pts', leverage: 'Up to 1:200' },
            { category: 'UK100', examples: 'FTSE 100 London', spread: '1.0 Pts', leverage: 'Up to 1:100' },
            { category: 'JP225', examples: 'Nikkei 225 Tokyo', spread: '4.0 Pts', leverage: 'Up to 1:100' },
        ],
        tradingHours: '24 hours a day, Monday–Friday (matching US, European, and Asian exchange sessions).',
    },

    crypto: {
        slug: 'crypto',
        badge: '24/7 DIGITAL ASSET LIQUIDITY',
        title: 'Trade Leading',
        highlight: 'Crypto with FIFO Markets.',
        description: 'Trade Bitcoin, Ethereum, Solana, and top altcoins 24/7 with leverage up to 1:50, zero crypto wallet custody risk, and institutional grade execution.',
        image3d: '/assets/images/crypto_3d_transparent.png',
        imageAlt: '3D Crypto Coins Basket Visual',
        stats: [
            { value: '24/7', unit: '', label: 'Weekend Trading' },
            { value: '1:50', unit: '', label: 'Crypto Leverage' },
            { value: '$0', unit: '', label: 'Wallet Management' },
        ],
        floatingCards: [
            {
                position: 'topLeft',
                icon: '₿',
                title: 'BTC / USD (Bitcoin)',
                value: '$68,450.00',
                change: '+4.15%',
                isUp: true,
            },
            {
                position: 'bottomRight',
                icon: '⚡',
                title: 'Instant Execution',
                value: 'Zero Slippage',
                badge: '24/7 LIVE',
            },
            {
                position: 'bottomLeft',
                pulse: true,
                text: 'ETH / USD: $2,642.50 (+3.8%)',
            },
        ],
        overview: {
            statement: 'Capitalize on crypto market volatility around the clock without managing private keys or crypto wallets. Trade both bullish and bearish moves with instant CFD settlement and deep liquidity.',
            stats: [
                { value: '$120B+', label: 'Daily Global Crypto Volume' },
                { value: '100+', label: 'Crypto CFD Pairs Available' },
                { value: '24/7/365', label: 'Continuous Trading Non-Stop' },
            ],
        },
        whatIsTrading: {
            title: 'What is',
            highlight: 'Crypto CFD trading?',
            description: 'Crypto CFD trading allows you to speculate on price fluctuations of major cryptocurrencies against the US Dollar or Euro without owning the underlying coin. This eliminates concerns over exchange hacks, cold wallet loss, or blockchain transfer delays while giving you access to institutional leverage.',
            baseAsset: { symbol: 'BTC ₿', label: 'Cryptocurrency' },
            quoteAsset: { symbol: 'USD $', label: 'Fiat Settlement' },
            specs: {
                hours: '24 Hours / 7 Days Non-Stop',
                settlement: 'Instant USD / USDT',
            },
        },
        whyTrade: [
            {
                title: 'Zero Wallet or Custody Risk',
                desc: 'No cold storage keys, hardware wallets, or unsafe crypto exchanges. Trade in a secure, regulated broker ecosystem.',
                stat: 'Bank-Grade Security',
            },
            {
                title: 'True 24/7 Weekend Trading',
                desc: 'The crypto market never sleeps. Trade Saturday, Sunday, and holidays with continuous live execution.',
                stat: '365 Days Access',
            },
            {
                title: 'Profit in Both Market Cycles',
                desc: 'Go Long in bull markets or Short in bear markets seamlessly with standard one-click order execution.',
                stat: 'Long / Short Ready',
            },
            {
                title: 'Up to 1:50 Leverage',
                desc: 'Magnify your crypto position sizing without having to deposit full contract values.',
                stat: '1:50 Crypto Power',
            },
            {
                title: 'Institutional Grade Liquidity',
                desc: 'Aggregated feeds from global Tier-1 crypto liquidity providers eliminate wide spreads and flash slippage.',
                stat: 'Deep Order Books',
            },
            {
                title: 'Automated EA & Bot Compatibility',
                desc: 'Connect MetaTrader 5 Expert Advisors or Python trading algorithms to trade digital assets 24/7.',
                stat: 'Full Bot Automation',
            },
        ],
        pricing: [
            { category: 'Bitcoin', examples: 'BTC/USD', spread: '$12.0*', leverage: 'Up to 1:50' },
            { category: 'Ethereum', examples: 'ETH/USD', spread: '$1.50', leverage: 'Up to 1:50' },
            { category: 'Solana', examples: 'SOL/USD', spread: '$0.15', leverage: 'Up to 1:20' },
            { category: 'Ripple', examples: 'XRP/USD', spread: '$0.002', leverage: 'Up to 1:20' },
            { category: 'Binance Coin', examples: 'BNB/USD', spread: '$0.60', leverage: 'Up to 1:20' },
            { category: 'Cardano', examples: 'ADA/USD', spread: '$0.001', leverage: 'Up to 1:20' },
        ],
        tradingHours: '24 hours a day, 7 days a week, 365 days a year without market closures.',
    },

    commodities: {
        slug: 'commodities',
        badge: 'ENERGY & AGRI MARKETS',
        title: 'Trade Global',
        highlight: 'Commodities with FIFO Markets.',
        description: 'Trade Brent Crude Oil, WTI, Natural Gas, and agricultural commodities with tight spreads, high liquidity, and no physical delivery obligations.',
        image3d: '/assets/images/commodities_3d_transparent.png',
        imageAlt: '3D Commodities Oil and Gold Pedestal Visual',
        stats: [
            { value: '0.03', unit: 'pts', label: 'Crude Oil Spread' },
            { value: '1:100', unit: '', label: 'Commodity Leverage' },
            { value: '15+', unit: '', label: 'Energy & Agri Contracts' },
        ],
        floatingCards: [
            {
                position: 'topLeft',
                icon: '🛢️',
                title: 'BRENT CRUDE OIL',
                value: '$78.60',
                change: '+1.45%',
                isUp: true,
            },
            {
                position: 'bottomRight',
                icon: '⚡',
                title: 'Instant Execution',
                value: '0.03 Pts',
                badge: 'LIVE',
            },
            {
                position: 'bottomLeft',
                pulse: true,
                text: 'NATURAL GAS: $2.48 (-0.8%)',
            },
        ],
        overview: {
            statement: 'Diversify your trading portfolio across energy, agriculture, and raw industrial materials. Benefit from geopolitical macro trends and seasonal commodity cycles with transparent pricing.',
            stats: [
                { value: '$4.5T+', label: 'Annual Commodity Trade Flow' },
                { value: '0.03 pts', label: 'Brent Raw Spread From' },
                { value: '1:100', label: 'Flexible Energy Margin' },
            ],
        },
        whatIsTrading: {
            title: 'What is',
            highlight: 'Commodities trading?',
            description: 'Commodities trading enables speculation on foundational natural resources that power the global economy, including Energy (Crude Oil, Natural Gas), Agriculture (Coffee, Sugar, Wheat), and Base Metals (Copper). Commodity CFDs let you trade price fluctuations directly without handling physical barrels or cargo.',
            baseAsset: { symbol: 'BRENT 🛢️', label: 'Crude Oil' },
            quoteAsset: { symbol: 'USD $', label: 'Petrodollar' },
            specs: {
                hours: '23 Hours / 5 Days',
                settlement: 'Cash Settled CFD',
            },
        },
        whyTrade: [
            {
                title: 'Direct Macro Correlation',
                desc: 'Commodities respond directly to geopolitical events, OPEC decisions, and global inflation trends.',
                stat: 'High Macro Beta',
            },
            {
                title: 'No Physical Delivery Hassles',
                desc: 'Settle in cash automatically with zero storage costs, tanker fees, or physical rollover hassles.',
                stat: '100% Cash Settled',
            },
            {
                title: 'Competitive Energy Spreads',
                desc: 'Trade Brent and WTI Crude Oil with raw spreads starting from just 0.03 points.',
                stat: '0.03 Pts Spreads',
            },
            {
                title: 'Up to 1:100 Leverage',
                desc: 'Access significant purchasing power across major commodity contracts with modest margin deposits.',
                stat: '1:100 Margin Power',
            },
            {
                title: 'Portfolio Diversification',
                desc: 'Commodities frequently move inversely to traditional equities, offering prime hedging opportunities.',
                stat: 'Uncorrelated Alpha',
            },
            {
                title: 'Automated Trading & Charting',
                desc: 'Deploy custom technical trading indicators and algorithms across all MT5 commodity charts.',
                stat: 'MT5 Algo Ready',
            },
        ],
        pricing: [
            { category: 'US Oil', examples: 'WTI Light Sweet Crude', spread: '0.03 Pts*', leverage: 'Up to 1:100' },
            { category: 'UK Oil', examples: 'Brent Crude Oil', spread: '0.03 Pts', leverage: 'Up to 1:100' },
            { category: 'Natural Gas', examples: 'Henry Hub Gas', spread: '0.008 Pts', leverage: 'Up to 1:50' },
            { category: 'Copper', examples: 'High Grade Copper', spread: '0.002 Pts', leverage: 'Up to 1:50' },
            { category: 'Coffee', examples: 'Arabica Coffee', spread: '0.25 Pts', leverage: 'Up to 1:20' },
            { category: 'Sugar', examples: 'Raw Sugar No. 11', spread: '0.04 Pts', leverage: 'Up to 1:20' },
        ],
        tradingHours: 'Sunday 23:00 to Friday 21:45 GMT (energy & agricultural exchange trading sessions).',
    },

    stock: {
        slug: 'stock',
        badge: 'US, EU & ASIAN SHARES',
        title: 'Trade Global Stock',
        highlight: 'CFDs with FIFO Markets.',
        description: 'Access 500+ leading multinational company stocks including Apple, Nvidia, Microsoft, Tesla, and Amazon with leverage, dividend adjustments, and zero stamp duty.',
        image3d: '/assets/images/stock_3d_transparent.png',
        imageAlt: '3D Blue Chip Tech Stocks Keys Visual',
        stats: [
            { value: '0.0', unit: 'comm', label: 'Zero Commission' },
            { value: '1:20', unit: '', label: 'Equity Leverage' },
            { value: '500+', unit: '', label: 'Top Global Shares' },
        ],
        floatingCards: [
            {
                position: 'topLeft',
                icon: '🍎',
                title: 'AAPL (Apple Inc.)',
                value: '$234.80',
                change: '+1.64%',
                isUp: true,
            },
            {
                position: 'bottomRight',
                icon: '⚡',
                title: 'Zero Stamp Duty',
                value: '$0.02 Spread',
                badge: 'LIVE',
            },
            {
                position: 'bottomLeft',
                pulse: true,
                text: 'NVDA: $138.50 (+3.42%)',
            },
        ],
        overview: {
            statement: 'Trade the world\'s most innovative tech giants and blue-chip enterprises with institutional execution and flexible leverage. Profit from quarterly earnings, product releases, and macroeconomic corporate cycles.',
            stats: [
                { value: '500+', label: 'Global Mega-Cap Shares' },
                { value: '1:20', label: 'Equity Margin Leverage' },
                { value: '$0', label: 'Minimum Deposit Required' },
            ],
        },
        whatIsTrading: {
            title: 'What is',
            highlight: 'Stock CFD trading?',
            description: 'Stock CFDs (Contracts for Difference) allow you to speculate on the real-time share price of publicly traded enterprises without owning physical stock certificates. This enables effortless Long (Buy) and Short (Sell) positions, fractional share trading, and margin leverage with zero stamp duty taxes.',
            baseAsset: { symbol: 'AAPL 💻', label: 'Apple Equity' },
            quoteAsset: { symbol: 'USD $', label: 'US Dollar' },
            specs: {
                hours: 'US & EU Market Sessions',
                settlement: 'Instant Cash CFD',
            },
        },
        whyTrade: [
            {
                title: 'Go Long or Short Easily',
                desc: 'Profit when stocks fall as easily as when they rise. Short sell overvalued companies with a single click.',
                stat: 'Two-Way Trading',
            },
            {
                title: 'Leverage on Blue-Chips',
                desc: 'Trade top US equities with up to 1:20 leverage, freeing up trading capital for other market opportunities.',
                stat: '1:20 Margin Power',
            },
            {
                title: 'Dividend Adjustments Included',
                desc: 'Long positions receive cash dividend credits directly to their trading balance upon corporate ex-dates.',
                stat: 'Dividend Credited',
            },
            {
                title: 'Zero Stamp Duty Taxes',
                desc: 'Because you trade CFDs rather than physical certificates, UK/EU stamp duty and transfer taxes are 0%.',
                stat: '0% Stamp Duty',
            },
            {
                title: 'Top US, European & Asian Names',
                desc: 'Trade Wall Street giants like Nvidia, Apple, Microsoft, Amazon, Tesla, alongside leading European blue chips.',
                stat: '500+ Top Stocks',
            },
            {
                title: 'Earnings Season Opportunities',
                desc: 'Trade the volatility around quarterly earnings announcements with lightning-fast execution speed.',
                stat: 'Sub-15ms Fills',
            },
        ],
        pricing: [
            { category: 'Apple Inc.', examples: 'AAPL (NASDAQ)', spread: '$0.02*', leverage: 'Up to 1:20' },
            { category: 'NVIDIA Corp', examples: 'NVDA (NASDAQ)', spread: '$0.03', leverage: 'Up to 1:20' },
            { category: 'Tesla Inc.', examples: 'TSLA (NASDAQ)', spread: '$0.05', leverage: 'Up to 1:20' },
            { category: 'Microsoft', examples: 'MSFT (NASDAQ)', spread: '$0.04', leverage: 'Up to 1:20' },
            { category: 'Amazon.com', examples: 'AMZN (NASDAQ)', spread: '$0.03', leverage: 'Up to 1:20' },
            { category: 'Alphabet / Google', examples: 'GOOGL (NASDAQ)', spread: '$0.03', leverage: 'Up to 1:20' },
        ],
        tradingHours: 'US Market Hours (16:30 - 23:00 GMT+2) & European Market sessions (09:00 - 17:30 GMT+2).',
    },
};
