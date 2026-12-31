import type { SessionApiPort } from "@/shared/application/ports/session-api.port";
import type { Location, LocationResult, NewCheckpoint, Session } from "@/shared/domain/session.types";
import { getJson, postJson } from "./http-client";

export class HttpSessionApiAdapter implements SessionApiPort {
    async create(checkpoints: NewCheckpoint[]): Promise<Session> {
        return postJson<Session>('/sessions', {
            checkpoints: checkpoints.map(({ latitude, longitude, radiusMeters }, index) => ({
                latitude,
                longitude,
                radiusMeters,
                sequence: index + 1,
            }))
        })
    }

    async start(sessionId: string): Promise<Session> {
        return postJson<Session>(`/sessions/${sessionId}/start`, {})
    }

    async finish(sessionId: string): Promise<Session> {
        return postJson<Session>(`/sessions/${sessionId}/finish`, {})
    }

    async findById(sessionId: string): Promise<Session> {
        return getJson<Session>(`/sessions/${sessionId}`)
    }

    async recordLocation(sessionId: string, location: Location): Promise<LocationResult> {
        return postJson<LocationResult>(`/sessions/${sessionId}/locations`, location )
    }
}
