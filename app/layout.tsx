import type { Metadata } from 'next';
import { Bebas_Neue, Outfit, JetBrains_Mono } from 'next/font/google';
import { ReactLenis } from 'lenis/react';
import { SITE_URL } from '@/lib/constants';
import './globals.css';

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Youssef Hajjari — Full Stack JavaScript Developer',
    template: '%s | Youssef Hajjari',
  },
  description:
    'Self-taught Full Stack JavaScript developer from Casablanca. Specializing in React, Next.js, Node.js, TypeScript and GraphQL. Open to new opportunities.',
  keywords: [
    'Youssef Hajjari',
    'Yusfuu',
    'Full Stack Developer',
    'JavaScript Developer',
    'TypeScript',
    'React',
    'Next.js',
    'Node.js',
    'GraphQL',
    'Casablanca',
    'Morocco',
  ],
  authors: [{ name: 'Youssef Hajjari', url: SITE_URL }],
  creator: 'Youssef Hajjari',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: 'Youssef Hajjari',
    title: 'Youssef Hajjari — Full Stack JavaScript Developer',
    description:
      'Self-taught Full Stack developer from Casablanca building scalable web apps.',
    images: [
      { url: '/og.webp', width: 1200, height: 630, alt: 'Youssef Hajjari' },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Youssef Hajjari — Full Stack JavaScript Developer',
    description: 'Self-taught Full Stack developer from Casablanca.',
    creator: '@Yosufuu',
    images: ['/og.webp'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  alternates: { canonical: SITE_URL },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      suppressHydrationWarning
      lang='en'
      data-theme='dark'
      className={`${bebasNeue.variable} ${outfit.variable} ${jetbrainsMono.variable}`}>
      <body suppressHydrationWarning>
        <ReactLenis
          root
          options={{ lerp: 0.1, smoothWheel: true, syncTouch: false }}>
          {children}
        </ReactLenis>
      </body>
    </html>
  );
}
