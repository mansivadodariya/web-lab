/** @type {import('next').NextConfig} */
const nextConfig = {
  // 90 keeps the 3D renders on the market pages crisp
  images: { qualities: [75, 90] },
};

export default nextConfig;
