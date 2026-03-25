import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter'
})

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: '--font-playfair'
})

export const metadata: Metadata = {
  title: 'Trattoria Cadorna dal 1947 | Cucina Romana Tradizionale a Roma',
  description: 'Dal 1947, trattoria storica romana nel cuore di Roma. Specialità romane e laziali: carbonara, cacio e pepe, amatriciana. Via Raffaele Cadorna, 12 - Prenota ora.',
  keywords: 'trattoria romana roma, cucina romana centro roma, ristorante tipico romano roma, trattoria vicino via veneto, carbonara roma, cacio e pepe roma',
  openGraph: {
    title: 'Trattoria Cadorna dal 1947 | Cucina Romana Tradizionale',
    description: 'Dal 1947, la cucina romana fatta come si deve. Trattoria storica nel cuore di Roma.',
    locale: 'it_IT',
    type: 'website',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="it" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
