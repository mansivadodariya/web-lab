const ease = [0.16, 1, 0.3, 1];

// Fade-and-rise used by every section below the hero
export const rise = (delay = 0, y = 28) => ({
    initial: { opacity: 0, y },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '0px 0px -40px 0px' },
    transition: { duration: 0.75, delay, ease },
});

export const openApp = (path) => () => window.open(`https://app.fifomarkets.com/${path}`, '_blank');
