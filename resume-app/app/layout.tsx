import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Mog Bistro | Modern Asian Cuisine in Mexico City',
  description: 'Experience authentic Asian cuisine with a modern twist at Mog Bistro in Mexico City. Featuring Thai, Japanese, Korean fusion dishes and more. Make your reservation today!',
  keywords: 'asian restaurant, mexico city, thai food, sushi, korean bbq, asian fusion, mog bistro, restaurant cdmx',
  openGraph: {
    title: 'Mog Bistro | Modern Asian Cuisine',
    description: 'Experience the perfect fusion of traditional Asian flavors with contemporary culinary artistry',
    type: 'website',
  },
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
      <body className="bg-white text-gray-900 font-sans antialiased selection:bg-primary selection:text-white">
        {children}
      </body>
    </html>
  )
}
