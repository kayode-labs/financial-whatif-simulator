import { Inter, Outfit } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

const outfit = Outfit({ 
  subsets: ['latin'],
  variable: '--font-outfit',
  weight: ['400', '600', '800'],
})

export const metadata = {
  title: 'AI Financial What-If Simulator',
  description: 'Explore financial scenarios with AI-powered simulations. Analyze savings, debt, investments, and purchases with interactive visualizations.',
  keywords: ['finance', 'calculator', 'AI', 'savings', 'investment', 'debt'],
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${outfit.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}
