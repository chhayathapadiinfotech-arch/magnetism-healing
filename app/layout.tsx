import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Instrument_Serif, Manrope } from 'next/font/google'
import './globals.css'

const instrument = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument',
})

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-manrope',
})

export const metadata: Metadata = {
  title: 'Sacred Energy Vastu | Magnetism Healing & The Ultimate Javanese Magnetism',
  description:
    'Authentic Magnetism Healing and the timeless discipline of Javanese Magnetism. 1-on-1 sessions, energy resets and signature training — online and in Greater Noida.',
  generator: 'v0.app',
  icons: {
    icon: '/images/emblem.png',
    apple: '/images/emblem.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#072214',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${instrument.variable} ${manrope.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
