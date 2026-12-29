import type { SessionApiPort } from '@/shared/application/ports/session-api.port'
import type { NewCheckpoint, Session } from '@/shared/domain/session.types'
import { isValidRoute } from '../../domain/checkpoint.rules'

export async function createSession(sessionApi: SessionApiPort, checkpoints: NewCheckpoint[]): Promise<Session> {
    if (!isValidRoute(checkpoints)) {
        throw new Error('Invalid route')
    }

    return sessionApi.create(checkpoints)
}