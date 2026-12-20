import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Favour Mbata | Web Developer & Designer',
  description:
    'Favour Mbata is a freelance web developer and designer based in Nigeria, creating modern, responsive, and engaging websites for businesses and individuals.',
  keywords: [
    'web developer Nigeria',
    'web designer Nigeria',
    'freelance web developer',
    'Next.js developer',
    'React developer',
    'Favour Mbata',
    'portfolio website',
  ],
  openGraph: {
    title: 'Favour Mbata | Web Developer & Designer',
    description:
      'Modern, functional, and engaging websites for businesses and individuals.',
    type: 'website',
    locale: 'en_NG',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;0,9..40,800;1,9..40,400&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
