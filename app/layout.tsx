import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "CheKab | Pádel pa' la vida - Tienda Online de Palas de Pádel",
  description: "Tienda online de palas de pádel en México. Compra palas nuevas o intercambia tu pala actual con nuestro programa De Mano en Mano. NOX, Adidas, Bullpadel, HEAD y más.",
  keywords: ["pádel", "palas de pádel", "tienda de pádel", "intercambio palas", "CheKab", "pádel México"],
}

export const viewport: Viewport = {
  themeColor: '#1a1f2e',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
