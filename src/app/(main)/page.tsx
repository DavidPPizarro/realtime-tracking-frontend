import type { Metadata } from 'next'
import { HomePage } from '@/features/landing/ui/pages/HomePage'

export const metadata: Metadata = {
    alternates: { canonical: '/' },
    openGraph: { type: 'website', locale: 'es_PE', url: '/', siteName: 'Tracking' },
}

export default function Page() {
    return <HomePage />
}
