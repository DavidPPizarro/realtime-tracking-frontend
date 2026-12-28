import type { Metadata } from 'next'
import { SessionCreatedPage } from '@/features/session-create/ui/pages/SessionCreatedPage'

export const metadata: Metadata = {
    title: 'Sesión creada',
    robots: { index: false, follow: false },
}

export default async function Page({ params }: { params: Promise<{ sessionId: string }> }) {
    const { sessionId } = await params

    return <SessionCreatedPage sessionId={sessionId} />
}
