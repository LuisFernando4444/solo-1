import type { Metadata } from 'next'
import { Orbitron, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _orbitron = Orbitron({ subsets: ["latin"], variable: '--font-orbitron' });
const _inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Solo Leveling - Arise from the Shadows',
  description: 'Enter the world of Solo Leveling. Follow Sung Jin-Woo on his journey from the weakest hunter to the Shadow Monarch.',
  generator: 'v0.app',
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
    <html lang="pt-BR" className="dark">
      <body className={`font-sans antialiased ${_orbitron.variable}`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
