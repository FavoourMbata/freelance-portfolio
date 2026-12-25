import type { Metadata, Viewport } from 'next'
import MotionProvider from '@/components/MotionProvider'
import { SITE } from '@/lib/portfolio'
import './globals.css'

export const viewport: Viewport = {
  themeColor: '#09090b',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.brand} | ${SITE.role}`,
    template: `%s | ${SITE.brand}`,
  },
  description:
    'Favour Mbata is a freelance web designer and developer building modern, responsive, and high-converting websites with React, Next.js, and TypeScript.',
  keywords: [
    'Favour Mbata',
    'Favour Ugo Mbata',
    'web designer',
    'web developer',
    'freelance web developer',
    'Next.js developer',
    'React developer',
    'Tailwind CSS developer',
    'web developer Nigeria',
    'portfolio website',
  ],
  authors: [{ name: SITE.fullName, url: SITE.url }],
  creator: SITE.fullName,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: `${SITE.brand} | ${SITE.role}`,
    description: SITE.tagline,
    url: SITE.url,
    siteName: SITE.brand,
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE.brand} | ${SITE.role}`,
    description: SITE.tagline,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: SITE.fullName,
  alternateName: SITE.brand,
  jobTitle: SITE.role,
  url: SITE.url,
  description: SITE.description,
  sameAs: [
    SITE.githubUrl,
    SITE.linkedinUrl,
    SITE.facebookUrl,
    SITE.instagramUrl,
  ],
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'NG',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* Non-blocking in dev when offline; loads real fonts when online */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#09090b] font-sans text-[#f5f3f7] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-violet-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  )
}
