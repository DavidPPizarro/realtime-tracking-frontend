import type { SessionApiPort } from '@/shared/application/ports/session-api.port'
import { ApiError } from '@/shared/domain/api-error'
import type { Location, Session } from '@/shared/domain/session.types'
import type { DemoEvent, EdgeCase } from '../../domain/demo-event.types'
import { DEMO_POINTS, DEMO_TIMING } from '../../domain/demo-route.constants'

export type EdgeCaseContext = {
    session: Session | null
    lastLocation: Location | null
    completedCount: number
}

const INACCURATE_METERS = 120

// Sends a deliberately bad position and translates the engine answer into a demo event
export async function sendEdgeCase(
    sessionApi: SessionApiPort,
    edgeCase: EdgeCase,
    { session, lastLocation, completedCount }: EdgeCaseContext,
): Promise<DemoEvent> {
    try {
        // A throwaway session that is never started, so the running demo is not affected
        const target = edgeCase === 'notStarted'
            ? await sessionApi.create(DEMO_POINTS.map(({ latitude, longitude, radiusMeters }) => ({ latitude, longitude, radiusMeters })))
            : session
        if (!target) return { type: 'error', code: 'NO_SESSION' }

        const checkpoints = [...target.checkpoints].sort((first, second) => first.sequence - second.sequence)
        const laterCheckpoint = checkpoints[completedCount + 1]
        const coordinate = (edgeCase === 'outOfOrder' && laterCheckpoint) || lastLocation || checkpoints[0]

        const location = {
            latitude: coordinate.latitude,
            longitude: coordinate.longitude,
            accuracy: edgeCase === 'inaccurate' ? INACCURATE_METERS : DEMO_TIMING.accuracyMeters,
            timestamp: edgeCase === 'stale' && lastLocation ? lastLocation.timestamp - 1 : Date.now(),
        }
        const result = await sessionApi.recordLocation(target.id, location)

        if (!result.accepted) return { type: 'rejected', reason: result.reason ?? 'unknown' }
        if (result.completedCheckpoint) return { type: 'completed', sequence: result.completedCheckpoint.sequence }
        if (edgeCase === 'outOfOrder' && laterCheckpoint) return { type: 'outOfOrder', sequence: laterCheckpoint.sequence }

        return { type: 'accepted', latitude: location.latitude, longitude: location.longitude, accuracy: location.accuracy }
    } catch (cause) {
        return { type: 'error', code: cause instanceof ApiError ? (cause.code ?? String(cause.status)) : 'NETWORK_ERROR' }
    }
}
