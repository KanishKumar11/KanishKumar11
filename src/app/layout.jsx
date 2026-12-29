import Shell from "@/components/shell/Shell";
import { themeScript } from "@/components/shell/theme";
import { enhancedProjects } from "@/lib/projects-seo";
import "../styles/globals.css";
import { Bricolage_Grotesque, Hanken_Grotesk, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import NextTopLoader from "nextjs-toploader";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
});

const body = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-body",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-code",
});

// Small index for search, the explorer and the stack panel
const projectIndex = enhancedProjects.map(({ slug, title, type, technologies }) => ({
  slug, title, type, tech: technologies,
}));

export const metadata = {
  metadataBase: new URL('https://kanishkumar.in'),
  title: {
    default: "Kanish Kumar - Full-Stack Developer",
    template: "%s | Kanish Kumar - Full-Stack Developer"
  },
  description: "Full-stack developer specializing in mobile app development, web applications, WordPress sites, and AI integration. Expert in React Native, Next.js, and modern web technologies.",
  keywords: [
    "full-stack developer",
    "React Native developer",
    "Next.js developer",
    "WordPress developer",
    "mobile app development",
    "web application development",
    "AI integration",
    "freelance developer",
    "SaaS development",
    "custom website development"
  ],
  authors: [{ name: "Kanish Kumar", url: "https://kanishkumar.in" }],
  creator: "Kanish Kumar",
  publisher: "Kanish Kumar",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://kanishkumar.in",
    title: "Kanish Kumar - Full-Stack Developer",
    description: "Full-stack developer specializing in mobile app development, web applications, WordPress sites, and AI integration. Expert in React Native, Next.js, and modern web technologies.",
    siteName: "Kanish Kumar Portfolio",
    images: [
      {
        url: "/images/og/default-og.jpg",
        width: 1200,
        height: 630,
        alt: "Kanish Kumar - Full-Stack Developer Portfolio",
      }
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kanish Kumar - Full-Stack Developer",
    description: "Full-stack developer specializing in mobile app development, web applications, WordPress sites, and AI integration.",
    creator: "@Kanishkumar_11",
    images: ["/images/og/default-og.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <meta name="keywords" content={metadata.keywords} />
        <meta name="author" content="Kanish Kumar" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />

        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* dns-prefetch (not preconnect) for GA: resolves DNS cheaply without opening a connection that would compete with critical requests */}
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />

        {/* Structured Data for Organization */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              "name": "Kanish Kumar",
              "url": "https://kanishkumar.in",
              "sameAs": [
                "https://twitter.com/Kanishkumar_11",
                "https://github.com/KanishKumar11",
                "https://linkedin.com/in/kanishkumar11"
              ],
              "jobTitle": "Full-Stack Developer",
              "worksFor": {
                "@type": "Organization",
                "name": "Freelance"
              },
              "knowsAbout": [
                "React Native Development",
                "Next.js Development",
                "WordPress Development",
                "Mobile App Development",
                "Web Application Development",
                "AI Integration"
              ],
              "description": "Full-stack developer specializing in mobile app development, web applications, WordPress sites, and AI integration."
            })
          }}
        />
      </head>
      <body className={`${display.variable} ${body.variable} ${jetbrainsMono.variable} font-mont bg-transparent text-ide-text`}>
        <NextTopLoader color="var(--ide-button)" showSpinner={false} />
        <Shell projects={projectIndex}>{children}</Shell>


        {/* Google Analytics - lazyOnload keeps it off the critical path (loads during browser idle, after the page is interactive) */}
        <Script
          id="google-analytics-src"
          src="https://www.googletagmanager.com/gtag/js?id=G-C9GH2PH67D"
          strategy="lazyOnload"
        />
        <Script id="google-analytics" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-C9GH2PH67D');
          `}
        </Script>
      </body>
    </html>
  );
}
