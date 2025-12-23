import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Lecture Notes Q&A',
  description: 'Ask questions about your lecture notes using AI',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-white">
        {children}
      </body>
    </html>
  )
}
