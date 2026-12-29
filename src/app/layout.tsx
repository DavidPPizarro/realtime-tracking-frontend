import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import type { ReactNode } from 'react'
import '@/index.css'
import { siteUrl } from '@/shared/config/site'
import { Providers } from './providers'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const jetBrainsMono = JetBrains_Mono({ subsets: ['latin'], weight: '500', variable: '--font-jetbrains' })

export const metadata: Metadata = {
    metadataBase: new URL(siteUrl),
    title: { default: 'Tracking: seguimiento en tiempo real con puntos de control', template: '%s · Tracking' },
    description: 'Motor de código abierto para seguir un recorrido en vivo: definí puntos de control, compartí el enlace y recibí un webhook firmado cuando se completa cada uno.',
    icons: { icon: '/favicon.svg' },
}

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="es" className={`${inter.variable} ${jetBrainsMono.variable}`}>
            <body><Providers>{children}</Providers></body>
        </html>
    )
}
