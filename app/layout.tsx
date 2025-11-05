import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Video Editing Service - WhatsApp Bot',
  description: 'Get instant quotes and information about our video editing services',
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
