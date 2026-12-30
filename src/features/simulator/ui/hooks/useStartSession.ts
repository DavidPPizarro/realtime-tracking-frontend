"use client"

import { ApiError } from "@/shared/domain/api-error"
import { SessionStatus } from "@/shared/domain/session.types"
import { useSessionApi } from "@/shared/ui/session-api.context"
import { useState } from "react"

export function useStartSession(sessionId: string, initialStatus?: SessionStatus) {
    const sessionApi = useSessionApi()
    const [startedStatus, setStartedStatus] = useState<SessionStatus | null>(null)
    const [isPending, setIsPending] = useState(false)
    const [error, setError] = useState<string | null>(null)

    async function start() {
        setIsPending(true)
        setError(null)

        try {
            const session = await sessionApi.start(sessionId)
            setStartedStatus(session.status)
        } catch (cause) {
            const isConflict = cause instanceof ApiError && cause.status === 409 
            setError(isConflict ? 'La sesión ya fue iniciada o finalizada.' : 'No se pudo iniciar la sesión.')
        } finally {
            setIsPending(false)
        }
    }

    const status = startedStatus ?? initialStatus

    return { start, status, isPending, error }
}