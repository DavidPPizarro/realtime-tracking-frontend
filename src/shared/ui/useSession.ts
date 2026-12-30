'use client'

import { useEffect, useState } from "react";
import { useSessionApi } from "./session-api.context";
import type { Session } from "../domain/session.types";

export function useSession(sessionId: string) {
    const sessionApi = useSessionApi()
    const [session, setSession] = useState<Session | null>(null)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        let isCurrent = true

        sessionApi
            .findById(sessionId)
            .then((found) => { if (isCurrent) setSession(found) })
            .catch(() => { if (isCurrent) setError('No se pudo cargar la sesión.') })

        return () => { isCurrent = false }
    }, [sessionApi, sessionId])

    return { session, error }
}