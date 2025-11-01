import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Timestamp Formatter',
  description: 'Add line breaks before timestamps in text files',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
