import { Space_Grotesk } from 'next/font/google'
import './globals.css'
import Navbar from './components/Navbar'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
})

export const metadata = {
  title: 'PTMarket — маркетплейс модов для пенспиннинга',
  description: 'Свободная площадка для купли-продажи модов и номодов для пенспиннинга',
}

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body className={spaceGrotesk.className}>
        <Navbar />
        {children}
      </body>
    </html>
  )
}