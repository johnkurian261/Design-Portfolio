import type { Metadata, Viewport } from 'next';
import { Archivo, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/providers/ThemeProvider';

// One family, two widths: Archivo's width axis carries the whole hierarchy.
const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-archivo',
  display: 'swap',
});

// Mono only where the material is code: the Morse readout.
const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-jbmono',
  display: 'swap',
});

const SITE = 'https://portfolio-kurian.vercel.app';
const DESCRIPTION =
  'John Kurian, a fourth-year data science student in Kerala. Logos, posters, AI animation, CAD, and Blinkly, a web app that reads eye blinks as Morse code.';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ecece7' },
    { media: '(prefers-color-scheme: dark)', color: '#121211' },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: 'John Kurian — design, data and side projects',
  description: DESCRIPTION,
  keywords: ['John Kurian', 'Blinkly', 'Morse code', 'logo design', 'Telei', 'KSRTC', 'data science', 'Kerala'],
  authors: [{ name: 'John Kurian' }],
  alternates: { canonical: '/' },
  openGraph: {
    title: 'John Kurian',
    description: DESCRIPTION,
    url: SITE,
    siteName: 'John Kurian',
    type: 'website',
    locale: 'en_IN',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'John Kurian, with his name in Morse code' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'John Kurian',
    description: DESCRIPTION,
    images: ['/og.png'],
  },
  formatDetection: { telephone: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${archivo.variable} ${mono.variable}`}>
      <body>
        <ThemeProvider attribute="data-theme" defaultTheme="light" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
