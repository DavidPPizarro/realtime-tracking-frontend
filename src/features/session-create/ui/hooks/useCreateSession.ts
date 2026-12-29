"use client"

import type { NewCheckpoint } from "@/shared/domain/session.types"
import { useState } from "react"
import { isValidRoute } from "../../domain/checkpoint.rules"
import { routes } from "@/shared/config/routes"
import { useSessionApi } from "@/shared/ui/session-api.context"
import { useRouter } from "next/navigation"

export function useCreateSession() {
    const sessionApi = useSessionApi()
    const router = useRouter()
    const [isPending, setIsPending] = useState(false)
    const [error, setError] = useState<string | null>(null)

    async function submit(checkpoints: NewCheckpoint[]) {
        if (!isValidRoute(checkpoints)) {
            setError('Revisa las coordenadas y el radio de cada punto.')
            return
        }

        setIsPending(true)
        setError(null)

        try {
            const session = await sessionApi.create(checkpoints)
            router.push(routes.session(session.id))
        } catch {
            setError('No se pudo crear la sesión. Prueba de nuevo.')
            setIsPending(false)
        }
    }

    return { submit, isPending, error }
}