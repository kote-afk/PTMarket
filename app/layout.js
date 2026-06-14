import { Space_Grotesk } from 'next/font/google'
import './globals.css'
import Navbar from './components/Navbar'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
})

export const metadata = {
  title: 'PTMarket — маркетплейс модов для пенспиннинга',
  description: 'Покупайте и продавайте авторские моды напрямую между спиннерами',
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