import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import QueryProvider from '@/providers/QueryProvider';
import TawkToChat from '@/components/TawkToChat';
import CookieConsent from '@/components/CookieConsent';
import GoogleAnalytics from '@/components/GoogleAnalytics';

const inter = Inter({ subsets: ['latin'] });

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://ritemconsulting.com';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Ritem Consulting — Career, Training & Recruitment Experts | London',
    template: '%s | Ritem Consulting',
  },
  description:
    'London-based HR consultancy specialising in career consultancy, corporate training, and staff recruitment. 500+ clients. 98% satisfaction. 15+ years experience.',
  keywords: [
    'career consultancy London',
    'corporate training UK',
    'staff recruitment London',
    'HR consulting',
    'career coaching',
    'executive recruitment',
    'leadership development',
  ],
  authors: [{ name: 'Ritem Consulting Ltd' }],
  creator: 'Ritem Consulting Ltd',
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    url: SITE_URL,
    siteName: 'Ritem Consulting',
    title: 'Ritem Consulting — Career, Training & Recruitment Experts | London',
    description:
      'London-based HR consultancy specialising in career consultancy, corporate training, and staff recruitment.',
    images: [{ url: '/og-default.png', width: 1200, height: 630, alt: 'Ritem Consulting' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ritem Consulting — Career, Training & Recruitment Experts',
    description: 'London-based HR consultancy. Career coaching, corporate training, and staff recruitment.',
    images: ['/og-default.png'],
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
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <GoogleAnalytics />
        <QueryProvider>
          <Header />
          <main>{children}</main>
          <TawkToChat />
          <CookieConsent />
          <Footer />
        </QueryProvider>
      </body>
    </html>
  );
}