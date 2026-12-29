'use client'

import type { SessionApiPort } from '@/shared/application/ports/session-api.port'
import { createContext, useContext } from 'react'

export const SessionApiContext = createContext<SessionApiPort | null>(null)

export function useSessionApi(): SessionApiPort {
    const sessionApi = useContext(SessionApiContext)

    if (!sessionApi) {
        throw new Error('SessionApiContext is missing')
    }

    return sessionApi
}