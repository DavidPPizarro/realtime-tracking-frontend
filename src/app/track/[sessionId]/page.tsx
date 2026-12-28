import type { Metadata } from 'next'
import { TrackingPage } from '@/features/tracking-view/ui/pages/TrackingPage'

export const metadata: Metadata = {
    title: 'Seguimiento de tu recorrido',
    robots: { index: false, follow: false },
}

export default async function Page({ params }: { params: Promise<{ sessionId: string }> }) {
    const { sessionId } = await params

    return <TrackingPage sessionId={sessionId} />
}
