import type { Metadata } from 'next';
import { Bebas_Neue, Outfit, JetBrains_Mono } from 'next/font/google';
import { HEADLINE, SITE_URL } from '@/lib/constants';
import './globals.css';

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  adjustFontFallback: false,
  fallback: ['Condensed fallback', 'Heading fallback', 'sans-serif'],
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
  adjustFontFallback: false,
  fallback: ['monospace'],
});

const title = `Youssef Hajjari — ${HEADLINE}`;
const description =
  'Youssef Hajjari is a Full-Stack & Mobile Developer in Casablanca, Morocco. Explore his work with React, React Native, Next.js, TypeScript, Node.js, and NestJS.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: '%s | Youssef Hajjari' },
  description,
  authors: [{ name: 'Youssef Hajjari', url: SITE_URL }],
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: 'Youssef Hajjari',
    title,
    description,
    images: [
      { url: '/og.webp', width: 1200, height: 630, alt: title },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [{ url: '/og.webp', alt: title }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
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
      <head>
        <script dangerouslySetInnerHTML={{ __html: `
          try {
            if (localStorage.getItem('yh-theme') === 'light') document.documentElement.dataset.theme = 'light';
          } catch {}
        ` }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
