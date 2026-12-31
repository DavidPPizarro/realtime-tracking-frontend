import type { Metadata } from 'next'
import { DemoStartPage } from '@/features/demo/ui/pages/DemoStartPage'

export const metadata: Metadata = {
    title: 'Demo',
}

export default function Page() {
    return <DemoStartPage />
}
