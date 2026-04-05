import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Mistborn Dashboard — Sazed Status',
  description: 'Status dashboard for the Mistborn crew',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen">{children}</body>
    </html>
  )
}
