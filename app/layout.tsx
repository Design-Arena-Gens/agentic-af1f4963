import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Idées Business La Réunion 974',
  description: 'Découvrez des opportunités d\'affaires rentables et adaptées au marché réunionnais',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  )
}
