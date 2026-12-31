import type { SessionApiPort } from '@/shared/application/ports/session-api.port'
import type { Location, Session } from '@/shared/domain/session.types'
import type { DemoEvent } from '../../domain/demo-event.types'
import { buildDemoPath } from '../../domain/demo-path'
import { DEMO_POINTS, DEMO_TIMING } from '../../domain/demo-route.constants'

export type DemoListeners = {
    onSession: (session: Session) => void
    onPosition: (location: Location) => void
    onEvent: (event: DemoEvent) => void
}

const wait = (milliseconds: number) => new Promise((resolve) => setTimeout(resolve, milliseconds))

export async function runDemo(sessionApi: SessionApiPort, listeners: DemoListeners, signal: AbortSignal) {
    // The delay lets an immediate unmount cancel the run before a session is created
    await wait(DEMO_TIMING.startDelayMs)
    if (signal.aborted) return

    const session = await sessionApi.create(
        DEMO_POINTS.map(({ latitude, longitude, radiusMeters }) => ({ latitude, longitude, radiusMeters })),
    )
    if (signal.aborted) return
    listeners.onSession(session)

    await sessionApi.start(session.id)
    if (signal.aborted) return
    listeners.onEvent({ type: 'started' })

    const checkpoints = [...session.checkpoints].sort((first, second) => first.sequence - second.sequence)

    for (const coordinate of buildDemoPath(checkpoints, DEMO_TIMING.stepsPerSegment)) {
        await wait(DEMO_TIMING.sampleIntervalMs)
        if (signal.aborted) return

        const location = { ...coordinate, accuracy: DEMO_TIMING.accuracyMeters, timestamp: Date.now() }
        const result = await sessionApi.recordLocation(session.id, location)
        if (signal.aborted) return
        listeners.onPosition(location)

        if (!result.accepted) {
            listeners.onEvent({ type: 'rejected', reason: result.reason ?? 'unknown' })
        } else if (result.completedCheckpoint) {
            listeners.onEvent({ type: 'completed', sequence: result.completedCheckpoint.sequence })
        } else {
            listeners.onEvent({ type: 'accepted', latitude: location.latitude, longitude: location.longitude, accuracy: location.accuracy })
        }
    }

    await sessionApi.finish(session.id)
    if (signal.aborted) return
    listeners.onEvent({ type: 'finished' })
}
