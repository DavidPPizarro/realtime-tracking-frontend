import type { Metadata } from 'next'
import { ConsolePage } from '@/features/operator-console/ui/pages/ConsolePage'

export const metadata: Metadata = {
    title: 'Consola del operador',
    robots: { index: false, follow: false },
}

export default function Page() {
    return <ConsolePage />
}
