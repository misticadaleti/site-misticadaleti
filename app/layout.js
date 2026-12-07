import './globals.css'
import { Cormorant_Garamond, Nunito } from 'next/font/google'

const titulo = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '700'],
  variable: '--font-titulo',
})
const corpo = Nunito({ subsets: ['latin'], variable: '--font-corpo' })

export const metadata = {
  title: 'Mística da Leti | Baralho Cigano e tiragens',
  description:
    'Tiragens de Baralho Cigano com acolhimento, explicações detalhadas e áudios. Atendimento por TikTok, Instagram e WhatsApp.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={`${titulo.variable} ${corpo.variable}`}>
      <body>{children}</body>
    </html>
  )
}
