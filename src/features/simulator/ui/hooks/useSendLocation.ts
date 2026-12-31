'use client'

import { ApiError } from "@/shared/domain/api-error"
import type { Location, LocationResult } from "@/shared/domain/session.types"
import { useSessionApi } from "@/shared/ui/session-api.context"
import { useState } from "react"

export type EngineResponse = {
    id: number
    time: string
    location: Location
    result: LocationResult | null
    errorCode: string | null
}

export function useSendLocation(sessionId: string) {
    const sessionApi = useSessionApi()
    const [responses, setResponses] = useState<EngineResponse[]>([])

    async function send(latitude: number, longitude: number) {
        const location: Location = { latitude, longitude, accuracy: 5, timestamp: Date.now() }
        const entry = { id: location.timestamp, time: new Date().toLocaleTimeString(), location }

        try {
            const result = await sessionApi.recordLocation(sessionId, location)
            setResponses((current) => [{ ...entry, result, errorCode: null }, ...current])
        } catch (cause) {
            const errorCode = cause instanceof ApiError ? (cause.code ?? String(cause.status)) : 'NETWORK_ERROR'
            setResponses((current) => [{ ...entry, result: null, errorCode }, ...current])
        }
    }

    return { send, responses }
}