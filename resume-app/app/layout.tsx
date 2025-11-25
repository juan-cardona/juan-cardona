import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Juan Jose Cardona | Data & Analytics Manager',
  description: 'Data & Analytics Manager in Grupo Bimbo\'s Global Internal Audit department with 6.5+ years delivering audit analytics, risk indicators, and self-serve AI and Analytics tooling at global scale.',
  icons: {
    icon: '/favicon.ico',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        />
      </head>
      <body className="bg-gray-50 text-gray-800 font-sans antialiased selection:bg-primary selection:text-white">
        {children}
      </body>
    </html>
  )
}
