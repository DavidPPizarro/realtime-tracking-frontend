'use client'

import type { ReactNode } from 'react'
import type { SessionApiPort } from '@/shared/application/ports/session-api.port'
import { HttpSessionApiAdapter } from '@/shared/infrastructure/http/http-session-api.adapter'
import { SessionApiContext } from '@/shared/ui/session-api.context'

const sessionApi: SessionApiPort = new HttpSessionApiAdapter()

export function Providers({ children }: { children: ReactNode }) {
    return <SessionApiContext value={sessionApi}>{children}</SessionApiContext>
}
