'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import type { Location, Session } from '@/shared/domain/session.types'
import { useSessionApi } from '@/shared/ui/session-api.context'
import { runDemo } from '../../application/use-cases/run-demo.use-case'
import { sendEdgeCase } from '../../application/use-cases/send-edge-case.use-case'
import type { DemoEvent, EdgeCase } from '../../domain/demo-event.types'
import { DEMO_POINTS } from '../../domain/demo-route.constants'

export type DemoLogEntry = DemoEvent & { id: number; elapsedSeconds: number }

export function useDemoRun() {
    const sessionApi = useSessionApi()
    const [session, setSession] = useState<Session | null>(null)
    const [position, setPosition] = useState<Location | null>(null)
    const [entries, setEntries] = useState<DemoLogEntry[]>([])
    const [phase, setPhase] = useState<'running' | 'done' | 'error'>('running')
    const startedAt = useRef(0)
    const nextId = useRef(0)

    const addEntry = useCallback((event: DemoEvent) => {
        startedAt.current ||= Date.now()
        const elapsedSeconds = Math.round((Date.now() - startedAt.current) / 1000)
        const entry = { ...event, id: nextId.current++, elapsedSeconds }

        setEntries((current) => [entry, ...current])
    }, [])

    useEffect(() => {
        const controller = new AbortController()

        runDemo(sessionApi, { onSession: setSession, onPosition: setPosition, onEvent: addEntry }, controller.signal)
            .then(() => { if (!controller.signal.aborted) setPhase('done') })
            .catch(() => { if (!controller.signal.aborted) setPhase('error') })

        return () => controller.abort()
    }, [sessionApi, addEntry])

    const completed = entries.flatMap((entry) => (entry.type === 'completed' ? [entry.sequence] : []))

    async function sendCase(edgeCase: EdgeCase) {
        const context = { session, lastLocation: position, completedCount: completed.length }
        addEntry(await sendEdgeCase(sessionApi, edgeCase, context))
    }

    const isLive = phase === 'running' && session !== null
    const availableCases: Record<EdgeCase, boolean> = {
        inaccurate: isLive,
        stale: isLive && position !== null,
        outOfOrder: isLive && position !== null && DEMO_POINTS.length - completed.length >= 2,
        notStarted: true,
    }

    return { position, entries, completed, phase, availableCases, sendCase }
}
