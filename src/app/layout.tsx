import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Aniket Verma | AI Engineer & Developer Portfolio',
  description:
    'Portfolio of Aniket Verma — AI Engineer specializing in NLP, Computer Vision, Machine Learning, and Full-Stack Development.',
  keywords: ['Aniket Verma', 'AI Engineer', 'Machine Learning', 'NLP', 'Computer Vision', 'Full Stack Developer', 'Portfolio'],
  authors: [{ name: 'Aniket Verma' }],
  icons: {
    icon: '/favicon.svg',
  },
  openGraph: {
    title: 'Aniket Verma | AI Engineer & Developer Portfolio',
    description: 'Specializing in NLP, Computer Vision & Machine Learning solutions.',
    type: 'website',
    url: 'https://github.com/masterharry9889/My_portfoilio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aniket Verma | AI Engineer',
    description: 'AI Engineer & Developer Portfolio showcasing intelligent builds and open-source systems.',
    creator: '@HniketVerm1408',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>{children}</body>
    </html>
  )
}
