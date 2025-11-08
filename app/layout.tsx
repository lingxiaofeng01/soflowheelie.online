import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL('https://www.soflowheelie.online'),
  title: 'SoFlo Wheelie Life - Free Online Motorcycle Wheelie Game | Play Now',
  description: 'Play SoFlo Wheelie Life, the ultimate free online motorcycle wheelie game! Master realistic physics, perform epic stunts, and challenge yourself in this addictive browser-based bike game. No download required - start playing now!',
  keywords: 'SoFlo Wheelie Life, wheelie game, motorcycle game, bike stunt game, online wheelie game, free motorcycle game, browser game, Scratch game, wheelie challenge, bike balance game',
  authors: [{ name: 'LucasTheSigmaMogger' }],
  creator: 'LucasTheSigmaMogger',
  publisher: 'SoFlo Wheelie Life',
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
  openGraph: {
    title: 'SoFlo Wheelie Life - Free Online Motorcycle Wheelie Game',
    description: 'Master the ultimate motorcycle wheelie challenge! Play SoFlo Wheelie Life free in your browser. Realistic physics, epic stunts, and endless fun await!',
    url: 'https://www.soflowheelie.online',
    siteName: 'SoFlo Wheelie Life',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: 'https://www.soflowheelie.online/soflo-wheelie-life.webp',
        width: 1200,
        height: 630,
        alt: 'SoFlo Wheelie Life - Motorcycle Wheelie Game',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SoFlo Wheelie Life - Free Online Motorcycle Wheelie Game',
    description: 'Master the ultimate motorcycle wheelie challenge! Play free in your browser.',
    images: ['https://www.soflowheelie.online/soflo-wheelie-life.webp'],
    creator: '@SoFloWheelie',
  },
  alternates: {
    canonical: 'https://www.soflowheelie.online',
  },
  verification: {
    google: 'your-google-verification-code',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="canonical" href="https://www.soflowheelie.online" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <meta name="theme-color" content="#10b981" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="format-detection" content="telephone=no" />

        {/* Structured Data - Game Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'VideoGame',
              name: 'SoFlo Wheelie Life',
              description: 'Free online motorcycle wheelie game with realistic physics. Master wheelies, perform stunts, and challenge yourself in this browser-based bike game.',
              url: 'https://www.soflowheelie.online',
              image: 'https://www.soflowheelie.online/soflo-wheelie-life.webp',
              author: {
                '@type': 'Person',
                name: 'LucasTheSigmaMogger',
              },
              publisher: {
                '@type': 'Organization',
                name: 'SoFlo Wheelie Life',
              },
              genre: 'Sports, Racing, Stunt',
              gamePlatform: ['Web Browser', 'Desktop', 'Mobile'],
              applicationCategory: 'Game',
              operatingSystem: 'Any',
              offers: {
                '@type': 'Offer',
                price: '0',
                priceCurrency: 'USD',
                availability: 'https://schema.org/InStock',
              },
              aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: '4.8',
                ratingCount: '147',
                bestRating: '5',
                worstRating: '1',
              },
              interactionStatistic: {
                '@type': 'InteractionCounter',
                interactionType: 'https://schema.org/PlayAction',
                userInteractionCount: '3591',
              },
            }),
          }}
        />

        {/* Breadcrumb Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'BreadcrumbList',
              itemListElement: [
                {
                  '@type': 'ListItem',
                  position: 1,
                  name: 'Home',
                  item: 'https://www.soflowheelie.online',
                },
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: 'SoFlo Wheelie Life Game',
                  item: 'https://www.soflowheelie.online',
                },
              ],
            }),
          }}
        />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
