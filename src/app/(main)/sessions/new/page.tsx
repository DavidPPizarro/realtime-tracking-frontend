import type { Metadata } from 'next'
import { CreateSessionPage } from '@/features/session-create/ui/pages/CreateSessionPage'

export const metadata: Metadata = {
    title: 'Crear sesión',
}

export default function Page() {
    return <CreateSessionPage />
}
