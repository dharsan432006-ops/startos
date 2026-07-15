import type { Metadata } from 'next'
import { Providers } from '@/providers'
import '@/styles/globals.css'

export const metadata: Metadata = {
  title: 'StartOS — AI Operating System for Modern Startups',
  description:
    'The all-in-one AI platform that powers your startup — from ideation to IPO. ForecastIQ, PitchDoctor, Market Analyzer, and 20+ AI tools.',
  keywords: [
    'startup',
    'AI',
    'forecasting',
    'pitch deck',
    'market analysis',
    'investor finder',
    'SaaS',
  ],
  openGraph: {
    title: 'StartOS — AI Operating System for Modern Startups',
    description:
      'The all-in-one AI platform that powers your startup — from ideation to IPO.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <head>
        <script dangerouslySetInnerHTML={{
          __html: `(function(){try{var t=localStorage.getItem('theme');if(t==='light'){document.documentElement.classList.remove('dark')}else{document.documentElement.classList.add('dark')}}catch(e){}})()`
        }} />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
