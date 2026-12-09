const articleRedirects = [
];

/** @type {import('next').NextConfig} */
const nextConfig = { async redirects() { return articleRedirects; }, output: 'standalone', images: { unoptimized: true, formats: ['image/avif', 'image/webp'] } };
export default nextConfig;
