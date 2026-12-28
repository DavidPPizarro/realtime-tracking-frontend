import type { Metadata } from 'next'
import { SimulatorPage } from '@/features/simulator/ui/pages/SimulatorPage'

export const metadata: Metadata = {
    title: 'Simulador',
    robots: { index: false, follow: false },
}

export default async function Page({ params }: { params: Promise<{ sessionId: string }> }) {
    const { sessionId } = await params

    return <SimulatorPage sessionId={sessionId} />
}
