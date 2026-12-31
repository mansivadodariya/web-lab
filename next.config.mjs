/** @type {import('next').NextConfig} */
const nextConfig = {
  // 90 keeps the 3D renders on the market pages crisp
  images: { qualities: [75, 90] },
  // Browsers keep the hero's pictures for a year without asking again: a changed picture needs a
  // new file name. Not in development, where it would hide edits
  async headers() {
    if (process.env.NODE_ENV !== 'production') return [];
    return [
      {
        source: '/assets/images/hero/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ];
  },
};

export default nextConfig;
