import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Dizi AI - Premium AI Platform',
  description: 'Premium AI platform with 50+ powerful models. Generate code, design UI, and automate tasks with intelligent routing.',
  generator: 'Dizi AI',
  applicationName: 'Dizi AI',
  keywords: 'AI, code generation, Groq, OpenRouter, model routing, AI platform',
  authors: [{ name: 'Dizi AI' }],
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
  openGraph: {
    title: 'Dizi AI - Premium AI Platform',
    description: 'Premium AI platform with 50+ models for code generation, design, and automation',
    type: 'website',
    url: 'https://dizi-ai.onrender.com',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f8fafc' },
    { media: '(prefers-color-scheme: dark)', color: '#0f172a' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-black dark">
      <body className="antialiased bg-black text-slate-50">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
