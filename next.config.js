// Smaller projects that no longer have a page, sent to the closest page that still exists
const retiredProjects = {
  '/projects/web-application-development': [
    'zlaark-digital-agency',
    'zlaark-testimonials-platform',
    'zlaark-expense-manager-app',
    'dual-front-e-commerce-platform',
  ],
  '/projects/custom-website-development': [
    'hypeworx-digital-agency',
    'electric-marshmallow',
    'mybezu-ai-platform',
    'the-devops-story',
    'inovact-social-platform',
    'lincify-media-agency',
    'tax-by-akaram-consultancy',
  ],
  '/projects/wordpress-development': [
    'shivmani-creations-e-commerce',
    'best-diet-health-nutrition',
    'dentist-pitampura',
    'shivai-telerad-medical-services',
    'lincify-digital-agency',
    'lancerx-freelancing-platform',
    'fenkmat-news-portal',
    'gupta-s-tutorial-education-platform',
    'yohr-consultancy-hr-services',
  ],
  '/projects': [
    'modern-web3-metaverse-landing-page',
    'modern-bank-landing-page',
    'eduweb-e-learning-platform',
    'interactive-resume-website',
    'sudoku-game-application',
    'portfolio-website-design',
  ],
};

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
    const retired = Object.entries(retiredProjects).flatMap(([destination, slugs]) =>
      slugs.map((slug) => ({ source: `/projects/${slug}`, destination, permanent: true })));
    // Serve the site from one hostname so search engines don't index copies
    const hosts = ['kanishkumar.netlify.app', 'www.kanishkumar.in'].map((host) => ({
      source: '/:path*',
      has: [{ type: 'host', value: host }],
      destination: 'https://kanishkumar.in/:path*',
      permanent: true,
    }));
    return [...hosts, ...merged, ...retired];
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
