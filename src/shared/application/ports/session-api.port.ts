import type { NewCheckpoint, Session } from '../../domain/session.types'

export interface SessionApiPort {
    create(checkpoints: NewCheckpoint[]): Promise<Session>
    start(sessionId: string): Promise<Session>
    findById(sessionId: string): Promise<Session>
}