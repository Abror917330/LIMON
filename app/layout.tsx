import './globals.css'
import { Inter } from 'next/font/google'
import type { Metadata, Viewport } from 'next'

const inter = Inter({ subsets: ['latin', 'cyrillic'] })

// 1. Ilova haqida ma'lumot (Meta teglar)
export const metadata: Metadata = {
  title: 'Limon Shop — Свежие продукты у вас дома',
  description: 'Заказывайте свежие овощи и фрукты онлайн',
  manifest: '/manifest.json', // Manifest fayliga bog'lanish
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Limon',
  },
  icons: {
    apple: '/apple-touch-icon.png', // iPhone uchun ikonka
  },
}

// 2. Ekran va rang sozlamalari (Viewport)
export const viewport: Viewport = {
  themeColor: '#FACC15', // Brauzer tepadagi qismini limon rangiga bo'yaydi
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false, // Foydalanuvchi ekranni kattalashtirib yubormasligi uchun
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru">
      <head>
        {/* iPhone Safari uchun qo'shimcha belgi */}
        <meta name="apple-mobile-web-app-capable" content="yes" />
      </head>
      <body className={`${inter.className} bg-[#f8fafc] text-slate-900 select-none`}>
        {/* select-none klassi foydalanuvchi matnlarni xato bosib ko'chirib olmasligi uchun (ilova kabi bo'ladi) */}
        {children}
      </body>
    </html>
  )
}