import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'GitChangelog — Generate Changelogs with Business Impact',
  description: 'Analyze git commits and generate customer-facing changelogs highlighting the business value of every change. Built for product managers and developer relations.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="1903e656-a169-4cd1-b7fa-87d938b0bed2"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
