import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
const inter = Inter({ subsets: ['latin'], display: 'swap' });

import './globals.css'
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { siteUrl, siteDescription } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'Alexandru Cojescu | Portfolio', template: '%s | Alexandru Cojescu' },
  description: siteDescription,
  robots: process.env.VERCEL_ENV === 'preview' ? { index: false, follow: false } : { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org", "@type": "Person", name: "Alexandru Cojescu",
          url: siteUrl, description: siteDescription,
          sameAs: ["https://github.com/AlexCojescu", "https://www.linkedin.com/in/alexandrucojsecu/"],
        }).replace(/</g, '\\u003c') }} />
        <Navbar />
        <main id="main-content" tabIndex={-1} className="relative overflow-hidden">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
