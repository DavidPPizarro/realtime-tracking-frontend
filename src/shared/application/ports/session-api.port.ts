import type { LocationResult, NewCheckpoint, Session, Location } from '../../domain/session.types'

export interface SessionApiPort {
    create(checkpoints: NewCheckpoint[]): Promise<Session>
    start(sessionId: string): Promise<Session>
    finish(sessionId: string): Promise<Session>
    findById(sessionId: string): Promise<Session>
    recordLocation(sessionId: string, location: Location): Promise<LocationResult>
}