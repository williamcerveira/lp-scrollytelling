import React from "react"
import type { Metadata, Viewport } from 'next'
import { Tenor_Sans, Lato } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const tenorSans = Tenor_Sans({
  subsets: ["latin"],
  weight: '400',
  variable: '--font-tenor',
  display: 'swap',
})

const lato = Lato({
  subsets: ["latin"],
  weight: ['300', '400', '700'],
  variable: '--font-lato',
  display: 'swap',
})



export const metadata: Metadata = {
  title: 'Doce Encanto | Confeitaria Artesanal',
  description: 'Doces finos, bolos festivos e brownies artesanais feitos com amor e ingredientes nobres. Transformamos momentos especiais em memórias inesquecíveis.',
  keywords: ['confeitaria', 'doces finos', 'bolos', 'brownies', 'artesanal', 'festa', 'casamento'],
  authors: [{ name: 'Doce Encanto' }],
  openGraph: {
    title: 'Doce Encanto | Confeitaria Artesanal',
    description: 'Doces finos, bolos festivos e brownies artesanais feitos com amor e ingredientes nobres.',
    type: 'website',
    locale: 'pt_BR',
  },
  generator: 'v0.app'
}

export const viewport: Viewport = {
  themeColor: '#f2efe9',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${tenorSans.variable} ${lato.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
