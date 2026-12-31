import type { Metadata } from 'next'
import { DemoConsolePage } from '@/features/demo/ui/pages/DemoConsolePage'

export const metadata: Metadata = {
    title: 'Demo en vivo',
    robots: { index: false, follow: false },
}

export default function Page() {
    return <DemoConsolePage />
}
