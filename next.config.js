/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  async redirects() {
    // UNextDoor used to have three pages for one product
    const merged = ['unextdoor-ai-language-mobile-app', 'unextdoor-wordpress-landing-page'].map((slug) => ({
      source: `/projects/${slug}`,
      destination: '/projects/unextdoor-ai-language-tutor',
      permanent: true,
    }));
    // Serve the site from one hostname so search engines don't index copies
    const hosts = ['kanishkumar.netlify.app', 'www.kanishkumar.in'].map((host) => ({
      source: '/:path*',
      has: [{ type: 'host', value: host }],
      destination: 'https://kanishkumar.in/:path*',
      permanent: true,
    }));
    return [...hosts, ...merged];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
};

module.exports = nextConfig;
