/** @type {import('next').NextConfig} */
const config = {
  async redirects() {
    return [{ source: '/projects/cablechaos', destination: '/projects/office-reset', permanent: true }];
  },
  async rewrites() {
    return [
      { source: '/avenor/api/:path*', destination: 'https://avenor-api-2xj8.onrender.com/api/:path*' },
      { source: '/avenor', destination: 'https://avenor-ai-pink.vercel.app/avenor/' },
      { source: '/avenor/:path((?!api(?:/|$)).*)', destination: 'https://avenor-ai-pink.vercel.app/avenor/:path' },
    ];
  },
  async headers() {
    return [{ source: '/avenor/api/:path*', headers: [
      { key: 'Cache-Control', value: 'private, no-store' },
      { key: 'X-Frame-Options', value: 'DENY' },
    ] }];
  },
};
export default config;
